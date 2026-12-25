import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CATALOG,
  type CategoryId,
  type JewelleryCategoryId,
  type JournalArticle,
  type MainCollectionId,
  type PolicyDocument,
  type Product,
} from './data/catalog';
import { type CartItem } from './utils/commerce';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BespokeSetBuilder } from './components/BespokeSetBuilder';
import { RoyalMuseSection } from './components/RoyalMuseSection';
import { ShowroomDirectory } from './components/ShowroomDirectory';
import { MainCollectionsSection } from './components/MainCollectionsSection';
import { ShowroomView } from './components/ShowroomView';
import { ProductDetailView } from './components/ProductDetailView';
import { AtelierSection } from './components/AtelierSection';
import { JournalAndFaq } from './components/JournalAndFaq';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { AppointmentModal } from './components/AppointmentModal';
import { ReaderModal } from './components/ReaderModal';

const BAG_STORAGE_KEY = 'aurelia_bag_v1';
const WISHLIST_STORAGE_KEY = 'aurelia_wishlist_v1';

type AppRoute =
  | { view: 'home' }
  | {
      view: 'showroom';
      category: 'all' | JewelleryCategoryId | 'saved';
      subcategory: string;
      collection: 'all' | MainCollectionId;
    }
  | { view: 'product'; slug: string };

function readStoredJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function parseHashRoute(): AppRoute {
  if (typeof window === 'undefined') return { view: 'home' };
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === 'home' || raw === 'top') return { view: 'home' };
  if (raw === 'showroom') {
    return {
      view: 'showroom',
      category: 'all',
      subcategory: 'all',
      collection: 'all',
    };
  }
  if (raw.startsWith('category/')) {
    const parts = raw.slice('category/'.length).split('/');
    const cat = decodeURIComponent(parts[0]) as JewelleryCategoryId | 'saved';
    const sub = parts[1] ? decodeURIComponent(parts[1]) : 'all';
    return {
      view: 'showroom',
      category: cat,
      subcategory: sub,
      collection: 'all',
    };
  }
  if (raw.startsWith('collection/')) {
    const col = decodeURIComponent(
      raw.slice('collection/'.length)
    ) as MainCollectionId;
    return {
      view: 'showroom',
      category: 'all',
      subcategory: 'all',
      collection: col,
    };
  }
  if (raw.startsWith('product/')) {
    const slug = decodeURIComponent(raw.slice('product/'.length));
    return { view: 'product', slug };
  }
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());

  const [bagItems, setBagItems] = useState<CartItem[]>(() =>
    readStoredJson<CartItem[]>(BAG_STORAGE_KEY, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStoredJson<string[]>(WISHLIST_STORAGE_KEY, [])
  );

  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(
    null
  );
  const [activePolicy, setActivePolicy] = useState<PolicyDocument | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigateHome = useCallback(() => {
    setRoute({ view: 'home' });
    if (window.location.hash) {
      window.history.pushState(null, '', '#home');
    }
  }, []);

  const navigateShowroom = useCallback(() => {
    setRoute({
      view: 'showroom',
      category: 'all',
      subcategory: 'all',
      collection: 'all',
    });
    window.location.hash = 'showroom';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateCategory = useCallback(
    (categoryId: JewelleryCategoryId | 'saved', subcategory?: string) => {
      const sub = subcategory ?? 'all';
      setRoute({
        view: 'showroom',
        category: categoryId,
        subcategory: sub,
        collection: 'all',
      });
      window.location.hash =
        sub && sub !== 'all'
          ? `category/${encodeURIComponent(categoryId)}/${encodeURIComponent(sub)}`
          : `category/${encodeURIComponent(categoryId)}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const navigateCollection = useCallback((collectionId: MainCollectionId) => {
    setRoute({
      view: 'showroom',
      category: 'all',
      subcategory: 'all',
      collection: collectionId,
    });
    window.location.hash = `collection/${encodeURIComponent(collectionId)}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateProductPage = useCallback((product: Product) => {
    setModalProduct(null);
    setRoute({ view: 'product', slug: product.slug });
    window.location.hash = `product/${encodeURIComponent(product.slug)}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeProductPage = useMemo(() => {
    if (route.view !== 'product') return null;
    return CATALOG.find((item) => item.slug === route.slug) ?? CATALOG[0];
  }, [route]);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [bagItems]
  );

  const handleAddToBag = (product: Product, variant?: string) => {
    const chosenVariant = variant ?? product.variants[0] ?? 'Standard';
    setBagItems((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === product.id && item.variant === chosenVariant
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [
        ...prev,
        { productId: product.id, variant: chosenVariant, quantity: 1 },
      ];
    });
    setToastMessage(`Added ${product.name} to your bag.`);
  };

  const handleAddEnsembleToBag = (products: Product[]) => {
    if (!products.length) return;
    setBagItems((prev) => {
      const next = [...prev];
      for (const product of products) {
        const chosenVariant = product.variants[0] ?? 'Standard';
        const idx = next.findIndex(
          (item) => item.productId === product.id && item.variant === chosenVariant
        );
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ productId: product.id, variant: chosenVariant, quantity: 1 });
        }
      }
      return next;
    });
    setToastMessage(`Added complete ${products.length}-piece set to your bag.`);
    setBagOpen(true);
  };

  const handleUpdateQuantity = (
    productId: string,
    variant: string,
    delta: number
  ) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variant: string) => {
    setBagItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variant === variant)
      )
    );
  };

  const handleToggleSave = (productId: string) => {
    const product = CATALOG.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (product) {
        setToastMessage(
          exists
            ? `Removed ${product.name} from wishlist.`
            : `Saved ${product.name} to wishlist.`
        );
      }
      return exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
    });
  };

  const handleLegacyCategoryNav = (category: CategoryId) => {
    if (category === 'bridal' || category === 'wedding') {
      navigateCollection('bridal-collection');
      return;
    }
    if (category === 'groom') {
      navigateCollection('mens-jewellery');
      return;
    }
    if (category === 'gold') {
      navigateCollection('gold-jewellery');
      return;
    }
    if (category === 'diamond') {
      navigateCollection('diamond-jewellery');
      return;
    }
    if (category === 'silver') {
      navigateCollection('silver-jewellery');
      return;
    }
    if (category === 'saved') {
      navigateCategory('saved');
      return;
    }
    navigateShowroom();
  };

  return (
    <div className="min-h-screen bg-[#0B0907] text-[#F4EFE6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#D1AD62] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0B0907]"
      >
        Skip to content
      </a>

      <Header
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onGoHome={navigateHome}
        onOpenShowroom={navigateShowroom}
        onOpenShowroomCategory={(cat) => navigateCategory(cat)}
        onNavigateCategory={handleLegacyCategoryNav}
        onOpenAppointment={() => setAppointmentOpen(true)}
      />

      <main id="main-content">
        {route.view === 'home' && (
          <>
            <Hero
              onExploreCollections={navigateShowroom}
              onOpenVault={() => {
                document
                  .getElementById('bespoke-vault')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            <BespokeSetBuilder
              catalog={CATALOG}
              onAddEnsembleToBag={handleAddEnsembleToBag}
              onViewProductDetails={navigateProductPage}
              onOpenFullShowroom={navigateShowroom}
            />

            <ShowroomDirectory
              catalog={CATALOG}
              onOpenCategory={(cat, sub) => navigateCategory(cat, sub)}
              onOpenFullShowroom={navigateShowroom}
            />

            <RoyalMuseSection
              catalog={CATALOG}
              onViewProductDetails={navigateProductPage}
              onAddToBag={(product) => handleAddToBag(product)}
              onOpenCollection={navigateCollection}
              onOpenAppointment={() => setAppointmentOpen(true)}
            />

            <MainCollectionsSection
              catalog={CATALOG}
              onOpenCollection={navigateCollection}
            />

            <AtelierSection onOpenAppointment={() => setAppointmentOpen(true)} />

            <JournalAndFaq
              onReadArticle={(article) => {
                setActivePolicy(null);
                setActiveArticle(article);
              }}
            />
          </>
        )}

        {route.view === 'showroom' && (
          <ShowroomView
            catalog={CATALOG}
            wishlistIds={wishlistIds}
            initialCategory={route.category}
            initialSubcategory={route.subcategory}
            initialCollection={route.collection}
            onBackHome={navigateHome}
            onToggleSave={handleToggleSave}
            onViewDetails={navigateProductPage}
            onAddToBag={(product) => handleAddToBag(product)}
          />
        )}

        {route.view === 'product' && activeProductPage && (
          <ProductDetailView
            product={activeProductPage}
            catalog={CATALOG}
            wishlistIds={wishlistIds}
            isSaved={wishlistIds.includes(activeProductPage.id)}
            onBack={navigateShowroom}
            onOpenCategory={(cat, sub) => navigateCategory(cat, sub)}
            onToggleSave={handleToggleSave}
            onAddToBag={(product, variant) => handleAddToBag(product, variant)}
            onViewDetails={navigateProductPage}
            onBookViewing={() => setAppointmentOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigateCategory={handleLegacyCategoryNav}
        onOpenShowroomCategory={(cat) => navigateCategory(cat)}
        onOpenShowroomCollection={navigateCollection}
        onOpenPolicy={(policy) => {
          setActiveArticle(null);
          setActivePolicy(policy);
        }}
        onOpenAppointment={() => setAppointmentOpen(true)}
      />

      <ProductDetailModal
        product={modalProduct}
        isSaved={modalProduct ? wishlistIds.includes(modalProduct.id) : false}
        onClose={() => setModalProduct(null)}
        onToggleSave={handleToggleSave}
        onAddToBag={(product, variant) => handleAddToBag(product, variant)}
        onBookViewing={() => setAppointmentOpen(true)}
      />

      <CartDrawer
        open={bagOpen}
        items={bagItems}
        catalog={CATALOG}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />

      <AppointmentModal
        open={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
      />

      <ReaderModal
        article={activeArticle}
        policy={activePolicy}
        onClose={() => {
          setActiveArticle(null);
          setActivePolicy(null);
        }}
      />

      {/* Subtle transient feedback toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-modal fixed right-5 bottom-5 z-50 rounded-xl border border-[#D1AD62]/50 bg-[#13100C]/95 px-5 py-3 text-[13px] text-[#F4EFE6] shadow-2xl backdrop-blur-md"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
