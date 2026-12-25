# Aurelia Jewels — Image Slot Guide & Deployment Notes

All product data, image slots, and art direction prompts are managed in a single structured file: `src/data/catalog.ts`.

## Swapping Studio Photography

Each entry in `CATALOG` defines an `imageSlot`, `image`, and `artDirection` note. Replace the image path in `src/data/catalog.ts` once your real product photographs are placed inside `src/assets/images/` (recommended: WebP or JPEG, under 300 KB each, 4:3 aspect ratio for catalog pieces and 3:4 for the hero portrait).

| Slot ID | Location / Product | Recommended Ratio | Visual Direction |
| --- | --- | --- | --- |
| `HERO_01_BRIDAL_PORTRAIT` | Hero split portrait | 3:4 | Indian bride in oxblood silk wearing 22K kundan choker & pearl rani haar in warm palace shadow |
| `ATELIER_01_EMERALD_PARURE` | Atelier showcase | 4:3 | Emerald & diamond drop necklace set on matte obsidian bust with dramatic spotlight |
| `PROD_01_RANI_HAAR` | Rani Haar Bridal Necklace Set | 4:3 | Close-up of layered pearl rani haar with ruby teardrop accents on dark raw silk |
| `PROD_02_TEMPLE_NECKLACE` | Lakshmi Temple Gold Necklace | 4:3 | Antique 22K temple haar and jhumkas on dark travertine stone |
| `PROD_03_SOLITAIRE_RING` | Solitaire Diamond Engagement Ring | 4:3 | Cushion-cut solitaire in 18K gold with white gold claws on charcoal velvet |
| `PROD_04_KUNDAN_CHANDBALI` | Kundan Bridal Chandbali Earrings | 4:3 | Polki chandbalis with emerald teardrops and pearl fringe on antique bronze stand |
| `PROD_05_EMERALD_PARURE` | Emerald Diamond Drop Necklace Set | 4:3 | Zambian emerald & diamond articulated collar on dark basalt bust |
| `PROD_06_ETERNITY_BAND` | Pavé Diamond Eternity Band | 4:3 | Macro shot of slim French-pavé diamond band in 18K yellow gold on dark velvet |
| `PROD_07_GOLD_JHUMKA` | Antique Temple Jhumka Earrings | 4:3 | Hand-granulated 22K bell jhumkas with ruby studs and gold droplets |
| `PROD_08_SILVER_CUFF` | Sculpted Twisted Silver Cuff | 4:3 | Hand-twisted 925 sterling silver cuff on cool dark slate |
| `PROD_09_SILVER_SET` | Filigree Ring & Layered Chain Set | 4:3 | Layered sterling chain, disc pendant, filigree ring, and anklet on dark slate |
| `PROD_10_GROOM_KANTHA_KALGI` | Royal Groom Kantha & Kalgi Set | 4:3 | 22K antique gold polki kalgi turban ornament and emerald pearl kantha necklace |
| `PROD_11_GROOM_BROOCH` | Maharaja Emerald Brooch & Cufflinks | 4:3 | Zambian emerald & gold sherwani brooch with matching cufflinks |
| `PROD_12_GROOM_KADA_SET` | Heritage Groom Kada & Signet Set | 4:3 | Hand-engraved 22K gold men's kada with square solitaire signet ring |
| `PROD_13_BRIDAL_BANGLES` | Bridal Kundan Bangles & Kada Set | 4:3 | Stack of 4 ruby, polki & pearl-edged bridal bangles on dark oxblood velvet |
| `PROD_14_MANGALSUTRA` | Black Bead Diamond Mangalsutra | 4:3 | Double-strand black-bead gold mangalsutra with marquise diamond floral pendant |
| `PROD_15_WEDDING_SUITE` | Eternal Vows Bride & Groom Suite | 4:3 | Matched bride & groom ceremonial parure arranged on antique bronze tray |

## Running Locally

```bash
npm install
npm run dev
```

Run the unit tests for INR pricing, filtering, cart aggregation, and validation:

```bash
npx tsx --test src/utils/commerce.test.ts
```

## Publishing to GitHub Pages

1. Build the production bundle with `npm run build` (outputs to `dist/`).
2. If deploying to a project subpath (`https://<username>.github.io/aurelia-jewels/`), set `base: '/aurelia-jewels/'` in `vite.config.ts` and use relative image paths (`./src/assets/images/...` or Vite static ES imports).
3. Push the repository to GitHub and configure **Settings → Pages → GitHub Actions** using the standard Vite static build workflow uploading `./dist`.
