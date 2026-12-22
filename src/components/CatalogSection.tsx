import { useState } from 'react';
import { ArrowUpRight, Check, Plus, Search, X } from 'lucide-react';
import {
  filterCatalogItems,
  type CatalogCategory,
  type CatalogItem,
  type Language,
} from '../utils/agriculture';
import { CATALOG_ITEMS, COPY } from '../data/content';
import { useRevealOnScroll } from '../hooks/useMotion';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  lang: Language;
  selectedQuoteIds: string[];
  onToggleQuote: (id: string) => void;
  onSelectProduct: (item: CatalogItem) => void;
}

export function CatalogSection({
  lang,
  selectedQuoteIds,
  onToggleQuote,
  onSelectProduct,
}: CatalogSectionProps) {
  const [category, setCategory] = useState<CatalogCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { ref: sectionRef, visible } = useRevealOnScroll<HTMLElement>(0.08);
  const t = COPY[lang].catalog;

  const filtered = filterCatalogItems(CATALOG_ITEMS, category, searchQuery);
  const featuredItems = filtered.filter((item) => Boolean(item.image));
  const specOnlyItems = filtered.filter((item) => !item.image);

  const handleReset = () => {
    setCategory('all');
    setSearchQuery('');
  };

  return (
    <section
      id="catalog"
      ref={sectionRef}
      className="py-20 md:py-28 bg-[#FAF9F6] border-y border-[#C9C5B9]"
    >
      <div
        className={`max-w-[1260px] mx-auto px-5 md:px-10 reveal-block ${visible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#C9C5B9]">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#1B5E3C] tracking-wide">{t.kicker}</p>
            <h2
              className="mt-2 font-display text-3xl sm:text-[42px] font-normal tracking-tight text-[#141D17] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              {t.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4A544D] max-w-xl">
              {t.subheading}
            </p>
          </div>
          <p className="font-mono text-xs text-[#4A544D] tabular-nums whitespace-nowrap shrink-0">
            {t.resultsCount(filtered.length)}
          </p>
        </div>

        {/* Underline editorial category tabs + minimal search */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-[#D6D2C7]">
          <div
            role="tablist"
            aria-label={t.kicker}
            className="flex flex-wrap items-center gap-6"
          >
            {t.filters.map((filter) => {
              const active = category === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(filter.id)}
                  className={`relative pb-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-[1px] ${
                    active
                      ? 'border-[#141D17] text-[#141D17]'
                      : 'border-transparent text-[#5A645D] hover:text-[#141D17]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 pb-3 lg:pb-2.5">
            <Search
              className="w-4 h-4 text-[#6A736C] absolute left-0 top-1/2 -translate-y-1/2 -mt-1.5 lg:-mt-1 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full pl-6 pr-7 py-1.5 text-sm bg-transparent text-[#141D17] placeholder:text-[#6A736C] border-b border-transparent focus:border-[#1B5E3C] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-0 top-1/2 -translate-y-1/2 -mt-1.5 lg:-mt-1 text-[#6A736C] hover:text-[#141D17] p-1 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Empty state */}
        {filtered.length === 0 ? (
          <div className="mt-12 py-16 px-6 text-center border border-[#C9C5B9] bg-[#F5F3EE]">
            <h3 className="font-display text-2xl font-normal text-[#141D17]">{t.emptyTitle}</h3>
            <p className="mt-2 text-sm text-[#4A544D]">{t.emptyBody}</p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 px-5 py-2.5 text-xs font-medium text-[#F5F3EE] bg-[#141D17] hover:bg-[#1B5E3C] transition-colors cursor-pointer"
            >
              {t.clearFilters}
            </button>
          </div>
        ) : (
          <div key={`${category}-${searchQuery}`} className="mt-12 space-y-14 animate-tab-fade">
            {/* Gallery photography grid */}
            {featuredItems.length > 0 && (
              <div
                className={
                  featuredItems.length === 1
                    ? 'grid grid-cols-1 gap-10'
                    : 'grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14'
                }
              >
                {featuredItems.map((item) => {
                  const isAdded = selectedQuoteIds.includes(item.id);
                  const name = lang === 'fr' ? item.nameFr : item.nameEn;
                  const summary = lang === 'fr' ? item.summaryFr : item.summaryEn;
                  const priceUnit = lang === 'fr' ? item.priceUnitFr : item.priceUnitEn;
                  const singleLayout = featuredItems.length === 1;

                  return (
                    <article
                      key={item.id}
                      className={`group ${
                        singleLayout
                          ? 'grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch border-b border-[#C9C5B9] pb-10'
                          : 'flex flex-col border-b border-[#C9C5B9] pb-7'
                      }`}
                    >
                      <div
                        className={`w-full overflow-hidden bg-[#E5E2D9] border border-[#D6D2C7] ${
                          singleLayout
                            ? 'md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[340px]'
                            : 'aspect-[4/3]'
                        }`}
                      >
                        <ResilientImage
                          src={item.image!}
                          alt={name}
                          className="w-full h-full object-cover media-zoom"
                        />
                      </div>

                      <div
                        className={`flex flex-col flex-1 ${
                          singleLayout ? 'md:col-span-6 justify-between py-1' : 'pt-5'
                        }`}
                      >
                        <div>
                          <p className="font-mono text-[11px] text-[#5A645D] tabular-nums">
                            {item.sku} <span aria-hidden="true" className="mx-1.5">·</span> {item.specBadge}
                          </p>
                          <h3 className="mt-2 font-display text-2xl sm:text-[27px] font-normal tracking-tight text-[#141D17] leading-snug">
                            {name}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#4A544D]">
                            {summary}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#E2DFD6] flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs text-[#5A645D]">{priceUnit}</span>

                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => onSelectProduct(item)}
                              className="inline-flex items-center gap-1 py-2 text-xs font-medium text-[#141D17] border-b border-[#C9C5B9] hover:border-[#141D17] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <span>{t.viewSpecs}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleQuote(item.id)}
                              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                isAdded
                                  ? 'bg-[#1B5E3C] text-white hover:bg-[#14482E]'
                                  : 'bg-[#141D17] text-[#FAF9F6] hover:bg-[#1B5E3C]'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>{t.addedToQuote}</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>{t.addToQuote}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Secondary stocked references — trade ledger */}
            {specOnlyItems.length > 0 && (
              <div>
                <p className="font-mono text-[11px] text-[#5A645D] pb-3 border-b border-[#C9C5B9]">
                  {lang === 'fr' ? 'Autres références en stock à Kénitra' : 'Additional Kénitra depot stock'}
                </p>
                <div className="divide-y divide-[#D6D2C7]">
                  {specOnlyItems.map((item) => {
                    const isAdded = selectedQuoteIds.includes(item.id);
                    const name = lang === 'fr' ? item.nameFr : item.nameEn;
                    const summary = lang === 'fr' ? item.summaryFr : item.summaryEn;
                    const priceUnit = lang === 'fr' ? item.priceUnitFr : item.priceUnitEn;

                    return (
                      <article
                        key={item.id}
                        className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
                      >
                        <div className="max-w-xl">
                          <p className="font-mono text-[11px] text-[#5A645D] tabular-nums">
                            {item.sku} <span aria-hidden="true" className="mx-1.5">·</span> {item.specBadge}{' '}
                            <span aria-hidden="true" className="mx-1.5">·</span> {priceUnit}
                          </p>
                          <h3 className="mt-1.5 font-display text-xl font-normal text-[#141D17]">
                            {name}
                          </h3>
                          <p className="mt-1 text-sm text-[#4A544D]">{summary}</p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(item)}
                            className="inline-flex items-center gap-1 py-2 text-xs font-medium text-[#141D17] border-b border-[#C9C5B9] hover:border-[#141D17] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{t.viewSpecs}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleQuote(item.id)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isAdded
                                ? 'bg-[#1B5E3C] text-white hover:bg-[#14482E]'
                                : 'bg-[#141D17] text-[#FAF9F6] hover:bg-[#1B5E3C]'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.addedToQuote}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.addToQuote}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
