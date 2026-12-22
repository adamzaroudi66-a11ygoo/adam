import type { Language } from '../utils/agriculture';
import { CASE_STUDIES, COPY, IMAGES } from '../data/content';
import { useRevealOnScroll } from '../hooks/useMotion';
import { ResilientImage } from './ResilientImage';

interface ResultsSectionProps {
  lang: Language;
}

export function ResultsSection({ lang }: ResultsSectionProps) {
  const { ref, visible } = useRevealOnScroll<HTMLElement>(0.1);
  const t = COPY[lang].results;

  return (
    <section id="results" ref={ref} className="py-20 md:py-28 bg-[#F5F3EE]">
      <div
        className={`max-w-[1260px] mx-auto px-5 md:px-10 reveal-block ${visible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl pb-8 border-b border-[#C9C5B9]">
          <p className="font-mono text-xs text-[#1B5E3C] tracking-wide">{t.kicker}</p>
          <h2
            className="mt-2 font-display text-3xl sm:text-[42px] font-normal tracking-tight text-[#141D17] leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            {t.heading}
          </h2>
        </div>

        {/* Balanced documentary split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-14 border-b border-[#C9C5B9]">
          <div className="lg:col-span-6 overflow-hidden border border-[#C9C5B9] bg-[#E5E2D9]">
            <ResilientImage
              src={IMAGES.agronomyField}
              alt={
                lang === 'fr'
                  ? 'Agronome inspectant des feuilles d’agrumes avec une sonde d’humidité à Kénitra'
                  : 'Agronomist inspecting citrus leaves with a handheld soil moisture probe near Kénitra'
              }
              className="w-full h-full min-h-[300px] object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#141D17]">
                {t.fieldCaptionTitle}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#4A544D] max-w-xl">
                {t.fieldCaptionBody}
              </p>
            </div>

            <blockquote className="mt-10 pt-8 border-t border-[#C9C5B9]">
              <p className="font-display italic text-xl sm:text-[23px] leading-[1.35] text-[#141D17]">
                “{t.testimonialQuote}”
              </p>
              <footer className="mt-5">
                <p className="text-sm font-semibold text-[#141D17]">{t.testimonialName}</p>
                <p className="text-xs text-[#5A645D]">{t.testimonialRole}</p>
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Open editorial ledger for case studies (replaces generic 3-box SaaS cards) */}
        <div className="divide-y divide-[#C9C5B9] border-b border-[#C9C5B9]">
          {CASE_STUDIES.map((cs, index) => (
            <article
              key={cs.id}
              className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-baseline"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-[11px] text-[#5A645D] tabular-nums">
                  0{index + 1} <span aria-hidden="true" className="mx-1.5">·</span>{' '}
                  {lang === 'fr' ? cs.locationFr : cs.locationEn}
                </p>
                <p className="mt-2 font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#1B5E3C] tabular-nums">
                  {lang === 'fr' ? cs.metricFr : cs.metricEn}
                </p>
                <p className="mt-0.5 text-xs text-[#5A645D]">
                  {lang === 'fr' ? cs.subMetricFr : cs.subMetricEn}
                </p>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-2xl font-normal text-[#141D17] leading-snug">
                  {lang === 'fr' ? cs.titleFr : cs.titleEn}
                </h3>
              </div>

              <p className="md:col-span-5 text-[15px] leading-relaxed text-[#4A544D]">
                {lang === 'fr' ? cs.summaryFr : cs.summaryEn}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
