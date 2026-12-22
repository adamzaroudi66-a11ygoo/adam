import { ArrowRight } from 'lucide-react';
import type { Language } from '../utils/agriculture';
import { COPY, IMAGES } from '../data/content';
import { useCountUp, usePrefersReducedMotion, useRevealOnScroll } from '../hooks/useMotion';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  scrollY: number;
  onChangeLang: (lang: Language) => void;
  onExploreCatalog: () => void;
  onBookVisit: () => void;
}

function MetricCell({
  value,
  suffix,
  label,
  context,
  active,
  lang,
}: {
  value: number;
  suffix: string;
  label: string;
  context: string;
  active: boolean;
  lang: Language;
}) {
  const animated = useCountUp(value, active, 900);
  return (
    <div className="py-5 md:py-0 md:px-7 first:pt-0 first:md:pl-0 last:pb-0 last:md:pr-0">
      <p className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#141D17] tabular-nums">
        {animated.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US')}
        {suffix}
      </p>
      <p className="mt-1.5 text-sm font-medium text-[#141D17]">{label}</p>
      <p className="mt-0.5 text-xs text-[#5A645D]">{context}</p>
    </div>
  );
}

export function HeroSection({
  lang,
  scrollY,
  onChangeLang,
  onExploreCatalog,
  onBookVisit,
}: HeroSectionProps) {
  const t = COPY[lang].hero;
  const reducedMotion = usePrefersReducedMotion();
  const { ref: statsRef, visible: statsVisible } = useRevealOnScroll<HTMLDivElement>(0.2);

  const clampedScroll = Math.min(scrollY, 900);
  const parallaxY = reducedMotion ? 0 : clampedScroll * 0.14;
  const parallaxScale = reducedMotion ? 1 : 1 + clampedScroll * 0.00018;

  return (
    <section id="top" className="relative bg-[#F5F3EE]">
      {/* Architectural editorial hero frame */}
      <div className="relative min-h-[560px] lg:min-h-[670px] w-full overflow-hidden bg-[#141D17] flex items-end">
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `translate3d(0, ${parallaxY}px, 0) scale(${parallaxScale})`,
          }}
        >
          <ResilientImage
            src={IMAGES.heroOrchard}
            alt={
              lang === 'fr'
                ? 'Vergers d’agrumes irrigués dans la plaine du Gharb près de Kénitra au lever du soleil'
                : 'Irrigated citrus orchards stretching across the Gharb plain near Kénitra at sunrise'
            }
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
        </div>

        {/* Deep measured contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C140F]/92 via-[#0C140F]/50 to-[#0C140F]/22"
        />

        <div className="relative z-10 w-full max-w-[1260px] mx-auto px-5 md:px-10 pt-24 pb-12 md:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-white/20 animate-hero-rise">
            <p className="font-mono text-[11px] sm:text-xs text-[#E4E7E0] tracking-wide">
              {t.location} <span aria-hidden="true" className="mx-2 opacity-60">·</span> 34°15′N 06°35′W
            </p>

            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center gap-2 font-mono text-xs"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-1 py-0.5 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'text-white font-medium underline underline-offset-4 decoration-[#C49844]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                EN
              </button>
              <span aria-hidden="true" className="text-white/40">/</span>
              <button
                type="button"
                onClick={() => onChangeLang('fr')}
                className={`px-1 py-0.5 transition-colors cursor-pointer ${
                  lang === 'fr'
                    ? 'text-white font-medium underline underline-offset-4 decoration-[#C49844]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                FR
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1
                className="animate-hero-rise-delay-1 font-display font-normal text-[#FAF9F6] tracking-[-0.025em] leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.7vw, 4.25rem)',
                  textWrap: 'balance',
                }}
              >
                {lang === 'fr' ? (
                  <>
                    Irrigation, plants certifiés et intrants conçus pour{' '}
                    <em className="italic font-normal text-[#E7D8B1]">le Gharb</em>.
                  </>
                ) : (
                  <>
                    Irrigation, nursery stock, and crop inputs built for{' '}
                    <em className="italic font-normal text-[#E7D8B1]">the Gharb</em>.
                  </>
                )}
              </h1>
            </div>

            <div className="lg:col-span-4 animate-hero-rise-delay-2">
              <p className="text-[15px] leading-[1.65] text-[#E4E7E0]">{t.subhead}</p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreCatalog}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium tracking-wide text-[#141D17] bg-[#FAF9F6] hover:bg-[#E7D8B1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onBookVisit}
                  className="inline-flex items-center py-2 text-xs font-medium text-white border-b border-white/50 hover:border-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.secondaryCta}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width architectural ledger metrics strip */}
      <div ref={statsRef} className="border-b border-[#C9C5B9] bg-[#FAF9F6]">
        <div className="max-w-[1260px] mx-auto px-5 md:px-10 py-9 md:py-11">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 md:divide-x divide-[#D6D2C7]">
            {t.stats.map((stat) => (
              <MetricCell
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                context={stat.context}
                active={statsVisible}
                lang={lang}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Regional service corridor band — grounds the brand in real Kénitra geography */}
      <div className="border-b border-[#D6D2C7] bg-[#EBE8E0]">
        <div className="max-w-[1260px] mx-auto px-5 md:px-10 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#3E4841]">
          <span className="font-display italic text-sm text-[#141D17]">
            {lang === 'fr' ? 'Zones livrées chaque jour depuis Bir Rami Est' : 'Daily dispatch from Bir Rami Est'}
          </span>
          <p className="font-mono tracking-tight">
            Mnasra <span aria-hidden="true" className="mx-1.5 text-[#8A877B]">·</span> Sidi Yahya El Gharb{' '}
            <span aria-hidden="true" className="mx-1.5 text-[#8A877B]">·</span> Sidi Slimane{' '}
            <span aria-hidden="true" className="mx-1.5 text-[#8A877B]">·</span> Souk El Arbaa{' '}
            <span aria-hidden="true" className="mx-1.5 text-[#8A877B]">·</span> Moulay Bousselham
          </p>
        </div>
      </div>
    </section>
  );
}
