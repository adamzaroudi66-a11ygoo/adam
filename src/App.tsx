import { useEffect, useState } from 'react';
import type { CatalogItem, CropId, Language, SavedInquiry } from './utils/agriculture';
import { COPY } from './data/content';
import { useRevealOnScroll, useScrollProgress } from './hooks/useMotion';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { GharbAgronomySection } from './components/GharbAgronomySection';
import { ResultsSection } from './components/ResultsSection';
import { ContactSection } from './components/ContactSection';
import { ProductModal } from './components/ProductModal';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineBanner } from './components/OfflineBanner';

const STORAGE_INQUIRIES_KEY = 'adam_agricole_inquiries_v1';
const STORAGE_QUOTE_KEY = 'adam_agricole_quote_ids_v1';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [view, setView] = useState<'home' | 'privacy'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#privacy' ? 'privacy' : 'home'
  );
  const [selectedQuoteIds, setSelectedQuoteIds] = useState<string[]>(() =>
    typeof window === 'undefined' ? [] : readStoredJson<string[]>(STORAGE_QUOTE_KEY, [])
  );
  const [inquiries, setInquiries] = useState<SavedInquiry[]>(() =>
    typeof window === 'undefined' ? [] : readStoredJson<SavedInquiry[]>(STORAGE_INQUIRIES_KEY, [])
  );
  const [activeProduct, setActiveProduct] = useState<CatalogItem | null>(null);
  const [prefill, setPrefill] = useState<{
    crop?: CropId;
    hectares?: string;
    note?: string;
    stamp: number;
  } | null>(null);

  const { progress, scrollY } = useScrollProgress();
  const { ref: capRef, visible: capVisible } = useRevealOnScroll<HTMLElement>(0.1);
  const capCopy = COPY[lang].capabilities;
  const navCopy = COPY[lang].nav;
  const footerCopy = COPY[lang].footer;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#privacy') {
        setView('privacy');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setView('home');
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_QUOTE_KEY, JSON.stringify(selectedQuoteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedQuoteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiries]);

  const navigateHome = () => {
    setView('home');
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    if (view !== 'home') {
      setView('home');
      window.history.pushState(null, '', `#${id}`);
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openPrivacy = () => {
    setView('privacy');
    window.location.hash = '#privacy';
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleQuote = (id: string) => {
    setSelectedQuoteIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const handleApplyEstimate = (crop: CropId, hectares: string, note: string) => {
    setPrefill({ crop, hectares, note, stamp: Date.now() });
    scrollToSection('contact');
  };

  const handleSaveInquiry = (inquiry: SavedInquiry) => {
    setInquiries((prev) => [inquiry, ...prev].slice(0, 10));
  };

  const handleClearLocalData = () => {
    setInquiries([]);
    setSelectedQuoteIds([]);
    try {
      window.localStorage.removeItem(STORAGE_INQUIRIES_KEY);
      window.localStorage.removeItem(STORAGE_QUOTE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F3EE] text-[#141D17]">
      <Header
        lang={lang}
        quoteCount={selectedQuoteIds.length}
        scrollProgress={progress}
        isPrivacyView={view === 'privacy'}
        onNavigateHome={navigateHome}
        onNavigateSection={scrollToSection}
        onJumpToQuote={() => scrollToSection('contact')}
      />

      <main className="flex-1">
        {view === 'privacy' ? (
          <PrivacyPolicyPage
            lang={lang}
            savedCount={inquiries.length + selectedQuoteIds.length}
            onChangeLang={setLang}
            onBack={navigateHome}
            onClearLocalData={handleClearLocalData}
          />
        ) : (
          <>
            <HeroSection
              lang={lang}
              scrollY={scrollY}
              onChangeLang={setLang}
              onExploreCatalog={() => scrollToSection('catalog')}
              onBookVisit={() => scrollToSection('contact')}
            />

            {/* Core Capabilities — Editorial hairline grid */}
            <section id="solutions" ref={capRef} className="py-20 md:py-28 bg-[#F5F3EE]">
              <div
                className={`max-w-[1260px] mx-auto px-5 md:px-10 reveal-block ${
                  capVisible ? 'is-visible' : ''
                }`}
              >
                <div className="max-w-2xl">
                  <p className="font-mono text-xs text-[#1B5E3C] tracking-wide">{capCopy.kicker}</p>
                  <h2
                    className="mt-2 font-display text-3xl sm:text-[42px] font-normal tracking-tight text-[#141D17] leading-[1.1]"
                    style={{ textWrap: 'balance' }}
                  >
                    {capCopy.heading}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#4A544D]">
                    {capCopy.subheading}
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 border-t border-[#C9C5B9]">
                  {capCopy.items.map((item, idx) => (
                    <div
                      key={item.num}
                      className={`py-9 md:py-11 border-b border-[#C9C5B9] flex flex-col justify-between ${
                        idx % 2 === 0 ? 'md:pr-12 md:border-r' : 'md:pl-12'
                      }`}
                    >
                      <div>
                        <span className="font-mono text-xs text-[#1B5E3C] tabular-nums">
                          {item.num}
                        </span>
                        <h3 className="mt-2.5 font-display text-2xl sm:text-[26px] font-normal tracking-tight text-[#141D17]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-[1.65] text-[#4A544D]">
                          {item.body}
                        </p>
                      </div>
                      <p className="mt-6 font-mono text-xs text-[#141D17] tabular-nums">
                        {item.metric}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <CatalogSection
              lang={lang}
              selectedQuoteIds={selectedQuoteIds}
              onToggleQuote={handleToggleQuote}
              onSelectProduct={setActiveProduct}
            />

            <GharbAgronomySection lang={lang} onApplyEstimate={handleApplyEstimate} />

            <ResultsSection lang={lang} />

            <ContactSection
              lang={lang}
              selectedQuoteIds={selectedQuoteIds}
              onRemoveQuoteItem={(id) =>
                setSelectedQuoteIds((prev) => prev.filter((itemId) => itemId !== id))
              }
              onClearQuoteItems={() => setSelectedQuoteIds([])}
              prefill={prefill}
              inquiries={inquiries}
              onSaveInquiry={handleSaveInquiry}
            />
          </>
        )}
      </main>

      <footer className="bg-[#111A14] text-[#D8DDD9] border-t border-white/12">
        <div className="max-w-[1260px] mx-auto px-5 md:px-10 py-14">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-white/12">
            <div className="flex items-start gap-4 max-w-sm">
              {/* Engraved geometric Adam Agricole monogram seal */}
              <svg
                viewBox="0 0 64 64"
                className="w-11 h-11 shrink-0 mt-0.5"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="60" height="60" fill="none" stroke="#C49844" strokeWidth="1.5" />
                <path
                  d="M32 14 L46 50 M32 14 L18 50 M23 38 L41 38"
                  fill="none"
                  stroke="#F5F3EE"
                  strokeWidth="3"
                  strokeLinecap="square"
                />
                <polygon points="32,20 39,29 32,33 25,29" fill="#3C9A67" />
              </svg>
              <div>
                <p className="font-display text-xl font-normal text-white">Adam Agricole Kenitra</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A7B4AB]">{footerCopy.tagline}</p>
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end gap-5">
              <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
                <a
                  href="#solutions"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('solutions');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {navCopy.solutions}
                </a>
                <a
                  href="#catalog"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('catalog');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {navCopy.catalog}
                </a>
                <a
                  href="#gharb"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('gharb');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {navCopy.gharb}
                </a>
                <a
                  href="#results"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('results');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {navCopy.results}
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {navCopy.contact}
                </a>
              </nav>

              <div className="flex flex-wrap items-center gap-5">
                <PWAInstallButton lang={lang} variant="footer" />
                <a
                  href="#privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    openPrivacy();
                  }}
                  className="text-xs text-[#D8DDD9] hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
                >
                  {lang === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy'}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9AA89F]">
            <p>{footerCopy.location}</p>
            <div className="flex flex-wrap items-center gap-4">
              <p>{footerCopy.copyright}</p>
              <div className="inline-flex items-center gap-2 font-mono">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`transition-colors cursor-pointer ${
                    lang === 'en' ? 'text-white font-medium' : 'hover:text-white'
                  }`}
                >
                  EN
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setLang('fr')}
                  className={`transition-colors cursor-pointer ${
                    lang === 'fr' ? 'text-white font-medium' : 'hover:text-white'
                  }`}
                >
                  FR
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <ProductModal
        item={activeProduct}
        lang={lang}
        isSelected={activeProduct ? selectedQuoteIds.includes(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onToggleQuote={handleToggleQuote}
      />

      <OfflineBanner lang={lang} />
    </div>
  );
}
