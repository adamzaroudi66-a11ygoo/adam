import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin, Phone, Clock, X } from 'lucide-react';
import {
  formatQuoteReference,
  validateQuoteForm,
  type CropId,
  type Language,
  type QuoteFormErrors,
  type SavedInquiry,
} from '../utils/agriculture';
import { CATALOG_ITEMS, COPY, CROP_PROTOCOLS } from '../data/content';
import { useRevealOnScroll } from '../hooks/useMotion';

interface ContactSectionProps {
  lang: Language;
  selectedQuoteIds: string[];
  onRemoveQuoteItem: (id: string) => void;
  onClearQuoteItems: () => void;
  prefill: { crop?: CropId; hectares?: string; note?: string; stamp: number } | null;
  inquiries: SavedInquiry[];
  onSaveInquiry: (inquiry: SavedInquiry) => void;
}

const COMMUNES = [
  'Kénitra',
  'Mnasra',
  'Sidi Yahya El Gharb',
  'Sidi Slimane',
  'Souk El Arbaa',
  'Moulay Bousselham',
  'Mechra Bel Ksiri',
];

export function ContactSection({
  lang,
  selectedQuoteIds,
  onRemoveQuoteItem,
  onClearQuoteItems,
  prefill,
  inquiries,
  onSaveInquiry,
}: ContactSectionProps) {
  const { ref, visible } = useRevealOnScroll<HTMLElement>(0.1);
  const t = COPY[lang].contact;

  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [municipality, setMunicipality] = useState('Kénitra');
  const [hectares, setHectares] = useState('');
  const [primaryCrop, setPrimaryCrop] = useState<CropId>('citrus');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.crop) setPrimaryCrop(prefill.crop);
    if (prefill.hectares) setHectares(prefill.hectares);
    if (prefill.note) setNotes(prefill.note);
    setSubmittedRef(null);
  }, [prefill]);

  const attachedItems = CATALOG_ITEMS.filter((item) => selectedQuoteIds.includes(item.id));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateQuoteForm(
      { fullName, contact, municipality, hectares, primaryCrop, notes },
      lang
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const reference = formatQuoteReference(inquiries.length + 1, 2026);
    const entry: SavedInquiry = {
      reference,
      createdAt: new Date().toISOString().slice(0, 10),
      fullName: fullName.trim(),
      contact: contact.trim(),
      municipality,
      hectares: Number(hectares),
      primaryCrop,
      selectedItems: attachedItems.map((item) => (lang === 'fr' ? item.nameFr : item.nameEn)),
      notes: notes.trim(),
    };

    onSaveInquiry(entry);
    setSubmittedRef(reference);
    setFullName('');
    setContact('');
    setHectares('');
    setNotes('');
    onClearQuoteItems();
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 md:py-28 bg-[#FAF9F6] border-t border-[#C9C5B9]"
    >
      <div
        className={`max-w-[1260px] mx-auto px-5 md:px-10 reveal-block ${visible ? 'is-visible' : ''}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left column: Depot details & saved inquiries */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="font-mono text-xs text-[#1B5E3C] tracking-wide">{t.kicker}</p>
              <h2
                className="mt-2 font-display text-3xl sm:text-[40px] font-normal tracking-tight text-[#141D17] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {t.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4A544D]">{t.subheading}</p>

              <dl className="mt-8 space-y-5 pt-6 border-t border-[#C9C5B9]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#1B5E3C] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#5A645D]">{t.addressLabel}</dt>
                    <dd className="mt-0.5 text-sm text-[#141D17]">
                      Zone Industrielle Bir Rami Est, Route de Sidi Yahya, Kénitra 14000
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#1B5E3C] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#5A645D]">{t.phoneLabel}</dt>
                    <dd className="mt-0.5 font-mono text-sm text-[#141D17] tabular-nums">
                      +212 5 37 38 42 10 · contact@adamagricole.ma
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#1B5E3C] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#5A645D]">{t.hoursLabel}</dt>
                    <dd className="mt-0.5 text-sm text-[#141D17]">{t.hoursValue}</dd>
                  </div>
                </div>
              </dl>
            </div>

            {inquiries.length > 0 && (
              <div className="pt-6 border-t border-[#C9C5B9]">
                <h3 className="font-mono text-[11px] text-[#5A645D]">{t.recentTitle}</h3>
                <ul className="mt-3 divide-y divide-[#D6D2C7]">
                  {inquiries.slice(0, 3).map((inq) => (
                    <li key={inq.reference} className="py-3 flex items-baseline justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-[#1B5E3C] tabular-nums">
                          {inq.reference}
                        </p>
                        <p className="text-sm text-[#141D17] truncate">
                          {inq.fullName} · {inq.municipality} ({inq.hectares} ha)
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#5A645D] tabular-nums shrink-0">
                        {inq.createdAt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right column: Validated Quote Form */}
          <div className="lg:col-span-7 bg-[#F5F3EE] border border-[#C9C5B9] p-6 sm:p-9">
            {submittedRef ? (
              <div className="py-10 text-center animate-modal-enter" role="status">
                <CheckCircle2 className="w-10 h-10 text-[#1B5E3C] mx-auto" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-normal text-[#141D17]">
                  {t.successTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A544D] max-w-md mx-auto">
                  {t.successBody(submittedRef)}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="mt-6 px-5 py-2.5 text-xs font-medium text-[#FAF9F6] bg-[#141D17] hover:bg-[#1B5E3C] transition-colors cursor-pointer"
                >
                  {t.newRequestBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Attached catalog items */}
                <div className="pb-4 border-b border-[#C9C5B9]">
                  <p className="text-xs font-medium text-[#4F5A52]">{t.selectedLabel}</p>
                  {attachedItems.length === 0 ? (
                    <p className="mt-1.5 text-xs text-[#6B766E]">{t.noSelected}</p>
                  ) : (
                    <ul className="mt-2.5 divide-y divide-[#E7E4DB]">
                      {attachedItems.map((item) => (
                        <li
                          key={item.id}
                          className="py-2 flex items-center justify-between gap-3 text-sm"
                        >
                          <span className="text-[#141D17]">
                            <span className="font-mono text-xs text-[#4F5A52]">{item.sku}</span>
                            <span aria-hidden="true" className="mx-2 text-[#9AA098]">
                              ·
                            </span>
                            <span>{lang === 'fr' ? item.nameFr : item.nameEn}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveQuoteItem(item.id)}
                            aria-label={`${t.removeItem} ${lang === 'fr' ? item.nameFr : item.nameEn}`}
                            className="inline-flex items-center gap-1 text-xs text-[#4F5A52] hover:text-[#141D17] cursor-pointer shrink-0"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.removeItem}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-medium text-[#141D17] mb-1.5"
                    >
                      {t.fullName}
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={fullName}
                      onChange={(event) => {
                        setFullName(event.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder={t.fullNamePlaceholder}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'quote-name-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] text-[#141D17] border border-[#C9C5B9] focus:border-[#1B5E3C]"
                    />
                    {errors.fullName && (
                      <p id="quote-name-error" className="mt-1 text-xs text-[#9B2C2C]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-contact"
                      className="block text-xs font-medium text-[#141D17] mb-1.5"
                    >
                      {t.contactField}
                    </label>
                    <input
                      id="quote-contact"
                      type="text"
                      value={contact}
                      onChange={(event) => {
                        setContact(event.target.value);
                        if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                      }}
                      placeholder={t.contactPlaceholder}
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? 'quote-contact-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] text-[#141D17] border border-[#C9C5B9] focus:border-[#1B5E3C]"
                    />
                    {errors.contact && (
                      <p id="quote-contact-error" className="mt-1 text-xs text-[#9B2C2C]">
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="quote-commune"
                      className="block text-xs font-medium text-[#141D17] mb-1.5"
                    >
                      {t.municipality}
                    </label>
                    <select
                      id="quote-commune"
                      value={municipality}
                      onChange={(event) => setMunicipality(event.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] text-[#141D17] border border-[#C9C5B9] focus:border-[#1B5E3C]"
                    >
                      {COMMUNES.map((zone) => (
                        <option key={zone} value={zone}>
                          {zone}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-hectares"
                      className="block text-xs font-medium text-[#141D17] mb-1.5"
                    >
                      {t.hectares}
                    </label>
                    <input
                      id="quote-hectares"
                      type="number"
                      min="0.1"
                      max="5000"
                      step="0.1"
                      value={hectares}
                      onChange={(event) => {
                        setHectares(event.target.value);
                        if (errors.hectares) setErrors((prev) => ({ ...prev, hectares: undefined }));
                      }}
                      placeholder="12"
                      aria-invalid={Boolean(errors.hectares)}
                      aria-describedby={errors.hectares ? 'quote-hectares-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#FAF9F6] text-[#141D17] border border-[#C9C5B9] focus:border-[#1B5E3C]"
                    />
                    {errors.hectares && (
                      <p id="quote-hectares-error" className="mt-1 text-xs text-[#9B2C2C]">
                        {errors.hectares}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-crop"
                      className="block text-xs font-medium text-[#141D17] mb-1.5"
                    >
                      {t.primaryCrop}
                    </label>
                    <select
                      id="quote-crop"
                      value={primaryCrop}
                      onChange={(event) => setPrimaryCrop(event.target.value as CropId)}
                      className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] text-[#141D17] border border-[#C9C5B9] focus:border-[#1B5E3C]"
                    >
                      {CROP_PROTOCOLS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {lang === 'fr' ? c.nameFr : c.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-xs font-medium text-[#141D17] mb-1.5"
                  >
                    {t.notes}
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] text-[#141D17] border border-[#C9C5B9] focus:border-[#1B5E3C]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 text-xs font-medium tracking-wide text-[#FAF9F6] bg-[#141D17] hover:bg-[#1B5E3C] transition-colors cursor-pointer"
                >
                  {t.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
