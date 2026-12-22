import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  calculateIrrigationEstimate,
  getCropSeasonProtocol,
  type CropId,
  type Language,
  type SoilType,
} from '../utils/agriculture';
import { COPY, CROP_PROTOCOLS, MONTHS_EN, MONTHS_FR } from '../data/content';
import { useRevealOnScroll } from '../hooks/useMotion';

interface GharbAgronomySectionProps {
  lang: Language;
  onApplyEstimate: (crop: CropId, hectares: string, note: string) => void;
}

export function GharbAgronomySection({ lang, onApplyEstimate }: GharbAgronomySectionProps) {
  const [selectedCrop, setSelectedCrop] = useState<CropId>('citrus');
  const [estHectares, setEstHectares] = useState('12');
  const [soil, setSoil] = useState<SoilType>('loam');
  const { ref, visible } = useRevealOnScroll<HTMLElement>(0.1);

  const t = COPY[lang].gharb;
  const months = lang === 'fr' ? MONTHS_FR : MONTHS_EN;
  const protocol = getCropSeasonProtocol(CROP_PROTOCOLS, selectedCrop);
  const parsedHectares = Number(estHectares) > 0 ? Number(estHectares) : 1;
  const estimate = calculateIrrigationEstimate(selectedCrop, parsedHectares, soil);

  const intensityClass = (intensity: 'low' | 'medium' | 'high') => {
    if (intensity === 'high') return 'bg-[#3C9A67]';
    if (intensity === 'medium') return 'bg-[#C49844]';
    return 'bg-[#6A7D70]';
  };

  const handleApply = () => {
    const cropLabel = lang === 'fr' ? protocol.nameFr : protocol.nameEn;
    const soilLabel = t.soils[soil];
    const summaryNote =
      lang === 'fr'
        ? `Estimation irrigation (${cropLabel}, ${parsedHectares} ha, sol ${soilLabel}) : ~${estimate.dailyM3} m³/j en pointe, ${estimate.annualSavingsM3.toLocaleString('fr-FR')} m³/an économisés.`
        : `Irrigation estimate (${cropLabel}, ${parsedHectares} ha, ${soilLabel} soil): ~${estimate.dailyM3} m³/day peak, ${estimate.annualSavingsM3.toLocaleString('en-US')} m³/yr saved.`;
    onApplyEstimate(selectedCrop, String(parsedHectares), summaryNote);
  };

  return (
    <section
      id="gharb"
      ref={ref}
      className="py-20 md:py-28 bg-[#111A14] text-[#F2F3EF]"
    >
      <div
        className={`max-w-[1260px] mx-auto px-5 md:px-10 reveal-block ${visible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/15">
          <div className="max-w-2xl pb-8">
            <p className="font-mono text-xs text-[#C49844] tracking-wide">{t.kicker}</p>
            <h2
              className="mt-2 font-display text-3xl sm:text-[42px] font-normal tracking-tight text-white leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              {t.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#C4CCC6]">{t.subheading}</p>
          </div>

          <div
            role="tablist"
            aria-label={t.cropField}
            className="flex flex-wrap items-center gap-6"
          >
            {CROP_PROTOCOLS.map((crop) => {
              const active = selectedCrop === crop.id;
              return (
                <button
                  key={crop.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCrop(crop.id)}
                  className={`pb-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-[1px] ${
                    active
                      ? 'border-[#C49844] text-white'
                      : 'border-transparent text-[#9AA89F] hover:text-white'
                  }`}
                >
                  {lang === 'fr' ? crop.nameFr : crop.nameEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural open split: 12-month animated chart + estimator */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div
            key={protocol.id}
            className="lg:col-span-7 flex flex-col justify-between animate-tab-fade"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-white/12">
                <h3 className="font-display text-3xl font-normal text-white">
                  {lang === 'fr' ? protocol.nameFr : protocol.nameEn}
                </h3>
                <p className="font-mono text-xs text-[#B5C0B8]">
                  {lang === 'fr' ? protocol.zoneFr : protocol.zoneEn}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-6 pb-6 border-b border-white/12">
                <div>
                  <p className="text-xs text-[#9AA89F]">{t.waterLabel}</p>
                  <p className="mt-1 font-mono text-base sm:text-lg text-white tabular-nums">
                    {protocol.waterDemandM3HaYear.toLocaleString(
                      lang === 'fr' ? 'fr-FR' : 'en-US'
                    )}{' '}
                    m³
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#9AA89F]">{t.efficiencyLabel}</p>
                  <p className="mt-1 font-mono text-base sm:text-lg text-[#7FC49B] tabular-nums">
                    {protocol.dripEfficiencyPct}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#9AA89F]">{t.peakLabel}</p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-white">
                    {lang === 'fr' ? protocol.peakMonthFr : protocol.peakMonthEn}
                  </p>
                </div>
              </div>

              {/* 12-Month Calendar Bars */}
              <div className="mt-7">
                <div className="hidden sm:grid grid-cols-12 gap-1 text-[11px] font-mono text-[#8B9990] mb-4">
                  {months.map((m) => (
                    <span key={m} className="text-center">
                      {m}
                    </span>
                  ))}
                </div>

                <div className="space-y-5">
                  {protocol.phases.map((phase) => {
                    const leftPct = (phase.startMonth / 12) * 100;
                    const widthPct = (phase.durationMonths / 12) * 100;
                    return (
                      <div key={phase.labelEn}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                          <span className="text-sm font-medium text-white">
                            {lang === 'fr' ? phase.labelFr : phase.labelEn}
                          </span>
                          <span className="text-xs text-[#A7B4AB]">
                            {lang === 'fr' ? phase.noteFr : phase.noteEn}
                          </span>
                        </div>
                        <div className="relative h-2 w-full bg-white/10 overflow-hidden">
                          <div
                            className={`absolute top-0 bottom-0 animate-bar-grow ${intensityClass(
                              phase.intensity
                            )}`}
                            style={{
                              left: `${leftPct}%`,
                              width: `${widthPct}%`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-6 text-xs text-[#B5C0B8]">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3.5 h-1.5 bg-[#6A7D70]" aria-hidden="true" />
                    {t.intensityLegend.low}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3.5 h-1.5 bg-[#C49844]" aria-hidden="true" />
                    {t.intensityLegend.medium}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3.5 h-1.5 bg-[#3C9A67]" aria-hidden="true" />
                    {t.intensityLegend.high}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/12">
              <p className="font-mono text-[11px] text-[#C49844]">{t.bundleLabel}</p>
              <p className="mt-1.5 text-sm text-[#EDF0EB]">
                {lang === 'fr' ? protocol.recommendedStockFr : protocol.recommendedStockEn}
              </p>
            </div>
          </div>

          {/* Interactive Plot Water Estimator */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-white/18 bg-[#16211A] p-7 sm:p-8">
            <div>
              <h3 className="font-display text-2xl font-normal text-white">
                {t.estimatorTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#B5C0B8]">{t.estimatorSub}</p>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="estimator-hectares"
                    className="flex items-center justify-between text-xs font-medium text-[#C4CCC6] mb-2"
                  >
                    <span>{t.hectaresField}</span>
                    <span className="font-mono text-white tabular-nums">{parsedHectares} ha</span>
                  </label>
                  <input
                    id="estimator-hectares"
                    type="number"
                    min="0.5"
                    max="2000"
                    step="0.5"
                    value={estHectares}
                    onChange={(event) => setEstHectares(event.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#111A14] text-white border border-white/20 focus:border-[#C49844]"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#C4CCC6] mb-2">
                    {t.soilField}
                  </span>
                  <div className="grid grid-cols-3 border border-white/20 divide-x divide-white/20">
                    {(['sandy', 'loam', 'clay'] as SoilType[]).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSoil(s)}
                        className={`py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                          soil === s
                            ? 'bg-[#FAF9F6] text-[#111A14]'
                            : 'bg-transparent text-[#B5C0B8] hover:text-white'
                        }`}
                      >
                        {t.soils[s]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <dl className="mt-7 divide-y divide-white/12 border-y border-white/12">
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-xs sm:text-sm text-[#B5C0B8]">{t.estDaily}</dt>
                  <dd className="font-mono text-sm text-white tabular-nums">
                    {estimate.dailyM3.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US')} m³ /{' '}
                    {lang === 'fr' ? 'jour' : 'day'}
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-xs sm:text-sm text-[#B5C0B8]">{t.estAnnual}</dt>
                  <dd className="font-mono text-sm text-white tabular-nums">
                    {estimate.annualM3.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US')} m³
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-xs sm:text-sm text-[#B5C0B8]">{t.estSavings}</dt>
                  <dd className="font-mono text-sm font-medium text-[#7FC49B] tabular-nums">
                    {estimate.annualSavingsM3.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US')} m³
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-xs sm:text-sm text-[#B5C0B8]">{t.estLines}</dt>
                  <dd className="font-mono text-sm text-white tabular-nums">
                    {(estimate.recommendedLinesPerHa * parsedHectares).toLocaleString(
                      lang === 'fr' ? 'fr-FR' : 'en-US'
                    )}{' '}
                    m
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={handleApply}
              className="mt-7 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium tracking-wide text-[#111A14] bg-[#FAF9F6] hover:bg-[#E7D8B1] transition-colors cursor-pointer"
            >
              <span>{t.estApplyBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
