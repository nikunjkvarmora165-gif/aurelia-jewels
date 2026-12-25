import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import {
  FAQ_ITEMS,
  JOURNAL_ARTICLES,
  type JournalArticle,
} from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { JewelryImage } from './JewelryImage';

interface JournalAndFaqProps {
  onReadArticle: (article: JournalArticle) => void;
}

export function JournalAndFaq({ onReadArticle }: JournalAndFaqProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      id="journal"
      ref={sectionRef}
      className="bg-[#0B0907] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Journal Row */}
        <div
          className={`reveal-item ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#F4EFE6]/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.2em] text-[#D1AD62] uppercase">
                From the Journal
              </p>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] font-normal text-[#F4EFE6]">
                Buying Guides &amp; Gemology Notes
              </h2>
            </div>
            <p className="max-w-sm text-[13.5px] leading-relaxed text-[#C5B9A5]">
              Clear, practical advice from our Mumbai gemologists before you
              invest in gold, diamonds, or bridal heirlooms.
            </p>
          </div>

          <div className={`reveal-stagger ${isVisible ? 'is-visible' : ''} mt-10 grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8`}>
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#F4EFE6]/10 bg-[#13100C] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#D1AD62]/45 sm:p-3.5"
              >
                <button
                  type="button"
                  onClick={() => onReadArticle(article)}
                  className="image-glint relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl bg-[#0E0B08]"
                  aria-label={`Read article: ${article.title}`}
                >
                  <JewelryImage
                    src={article.image}
                    alt={article.imageAlt}
                    title={article.title}
                    objectPosition="center 35%"
                    className="group-hover:scale-[1.05]"
                  />
                </button>

                <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2.5 sm:px-3 sm:pt-5 sm:pb-3">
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

                  <h3 className="font-display mt-3 text-[23px] leading-[1.2] font-normal text-[#F4EFE6]">
                    <button
                      type="button"
                      onClick={() => onReadArticle(article)}
                      className="cursor-pointer text-left transition-colors hover:text-[#E8CF93]"
                    >
                      {article.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#C5B9A5]">
                    {article.excerpt}
                  </p>

                  <button
                    type="button"
                    onClick={() => onReadArticle(article)}
                    className="mt-auto inline-flex cursor-pointer items-center gap-1.5 pt-5 text-[12.5px] font-medium text-[#E8CF93] transition-colors hover:text-[#F4EFE6]"
                  >
                    <span>Read Guide</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Hairline divider */}
        <div className="hairline-gold my-20 h-px w-full" aria-hidden="true" />

        {/* Questions Answered Accordion */}
        <div
          id="faqs"
          className="grid gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-4">
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#D1AD62] uppercase">
              Client Care
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,3vw,2.75rem)] leading-[1.1] font-normal text-[#F4EFE6]">
              Questions, Answered
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#C5B9A5]">
              Everything you need to know about BIS hallmarking, natural diamond
              certification, transparent pricing, and insured delivery across
              India.
            </p>
          </div>

          <div className="divide-y divide-[#F4EFE6]/12 border-y border-[#F4EFE6]/12 lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#E8CF93]"
                  >
                    <span className="font-display text-[21px] leading-snug text-[#F4EFE6] sm:text-[23px]">
                      {item.question}
                    </span>
                    <span
                      className="shrink-0 text-[#D1AD62]"
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="animate-panel pb-6 pr-8 text-[14.5px] leading-[1.72] text-[#C5B9A5]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
