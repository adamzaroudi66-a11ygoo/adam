import { useEffect } from 'react';
import { Check, Plus, X } from 'lucide-react';
import type { CatalogItem, Language } from '../utils/agriculture';
import { COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  item: CatalogItem | null;
  lang: Language;
  isSelected: boolean;
  onClose: () => void;
  onToggleQuote: (id: string) => void;
}

export function ProductModal({
  item,
  lang,
  isSelected,
  onClose,
  onToggleQuote,
}: ProductModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const t = COPY[lang].modal;
  const name = lang === 'fr' ? item.nameFr : item.nameEn;
  const description = lang === 'fr' ? item.descriptionFr : item.descriptionEn;
  const availability = lang === 'fr' ? item.availabilityFr : item.availabilityEn;
  const priceUnit = lang === 'fr' ? item.priceUnitFr : item.priceUnitEn;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111A14]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#F5F3EE] border border-[#C9C5B9] animate-modal-enter"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#C9C5B9]">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#5A645D] tabular-nums">
              {item.sku} <span aria-hidden="true">·</span> {item.specBadge}
            </p>
            <h3
              id="product-modal-title"
              className="mt-0.5 font-display text-2xl font-normal tracking-tight text-[#141D17]"
            >
              {name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex items-center justify-center w-9 h-9 border border-[#C9C5B9] text-[#141D17] hover:bg-[#EBE8E0] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {item.image && (
          <div className="aspect-[21/9] max-h-[240px] w-full overflow-hidden bg-[#E5E2D9] border-b border-[#C9C5B9]">
            <ResilientImage
              src={item.image}
              alt={name}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        )}

        <div className="px-6 py-5 space-y-4">
          <p className="text-sm leading-relaxed text-[#3B463E]">{description}</p>

          <div>
            <h4 className="font-mono text-[11px] text-[#5A645D] pb-1.5 border-b border-[#C9C5B9]">
              {t.specsHeading}
            </h4>
            <dl className="divide-y divide-[#D6D2C7]">
              {item.specs.map((spec) => (
                <div
                  key={spec.labelEn}
                  className="py-2 flex items-center justify-between gap-4 text-sm"
                >
                  <dt className="text-[#4A544D]">
                    {lang === 'fr' ? spec.labelFr : spec.labelEn}
                  </dt>
                  <dd className="font-mono text-xs sm:text-sm text-[#141D17] tabular-nums text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
              <div className="py-2 flex items-center justify-between gap-4 text-sm">
                <dt className="text-[#4A544D]">{t.availability}</dt>
                <dd className="font-medium text-[#1B5E3C] text-right">{availability}</dd>
              </div>
            </dl>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#C9C5B9]">
            <p className="text-sm text-[#5A645D]">{priceUnit}</p>
            <button
              type="button"
              onClick={() => onToggleQuote(item.id)}
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
                isSelected
                  ? 'bg-[#1B5E3C] text-white hover:bg-[#14482E]'
                  : 'bg-[#141D17] text-[#FAF9F6] hover:bg-[#1B5E3C]'
              }`}
            >
              {isSelected ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{t.addedBtn}</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>{t.addBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
