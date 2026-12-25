import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import type { JournalArticle, PolicyDocument } from '../data/catalog';
import { JewelryImage } from './JewelryImage';

interface ReaderModalProps {
  article: JournalArticle | null;
  policy: PolicyDocument | null;
  onClose: () => void;
}

export function ReaderModal({ article, policy, onClose }: ReaderModalProps) {
  const isOpen = Boolean(article || policy);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={article?.title ?? policy?.title ?? 'Details'}
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="animate-modal relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D1AD62]/30 bg-[#100D0A] p-6 text-[#F4EFE6] shadow-2xl shadow-black/60 sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reader"
          className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#C5B9A5] hover:bg-[#1B1712] hover:text-[#F4EFE6]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {article && (
          <article>
            <p className="text-[12px] text-[#C5B9A5]">
              <span className="text-[#D1AD62]">{article.category}</span>
              <span aria-hidden="true" className="mx-2 text-[#D1AD62]/50">
                ·
              </span>
              <span>{article.date}</span>
              <span aria-hidden="true" className="mx-2 text-[#D1AD62]/50">
                ·
              </span>
              <span>{article.readTime}</span>
            </p>
            <h2 className="font-display mt-3 pr-8 text-[32px] leading-[1.12] font-normal sm:text-[36px]">
              {article.title}
            </h2>

            <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#F4EFE6]/10 bg-[#0B0907]">
              <JewelryImage
                src={article.image}
                alt={article.imageAlt}
                title={article.title}
                objectPosition="center 30%"
              />
            </div>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.78] text-[#C5B9A5]">
              {article.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-7 border-t border-[#F4EFE6]/12 pt-6">
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#D1AD62] uppercase">
                Key Takeaways
              </p>
              <ul className="mt-3 space-y-2.5 text-[14px] text-[#F4EFE6]/90">
                {article.keyTakeaways.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D1AD62]"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        )}

        {policy && !article && (
          <div>
            <p className="text-[12px] tracking-[0.14em] text-[#D1AD62] uppercase">
              {policy.updated}
            </p>
            <h2 className="font-display mt-2 pr-8 text-[32px] leading-[1.12] font-normal">
              {policy.title}
            </h2>
            <div className="mt-6 space-y-6">
              {policy.sections.map((section) => (
                <div
                  key={section.heading}
                  className="border-t border-[#F4EFE6]/10 pt-5"
                >
                  <h3 className="font-display text-[22px] text-[#E8CF93]">
                    {section.heading}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.72] text-[#C5B9A5]">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
