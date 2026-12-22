import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../utils/agriculture';
import { COPY } from '../data/content';

interface HeaderProps {
  lang: Language;
  quoteCount: number;
  scrollProgress: number;
  isPrivacyView: boolean;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onJumpToQuote: () => void;
}

export function Header({
  lang,
  quoteCount,
  scrollProgress,
  isPrivacyView,
  onNavigateHome,
  onNavigateSection,
  onJumpToQuote,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = COPY[lang].nav;

  const links = [
    { id: 'solutions', label: t.solutions },
    { id: 'catalog', label: t.catalog },
    { id: 'gharb', label: t.gharb },
    { id: 'results', label: t.results },
    { id: 'contact', label: t.contact },
  ];

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5F3EE]/95 backdrop-blur-sm border-b border-[#C9C5B9]">
      {/* Scroll progress hairline (compositor scaleX only) */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-[#1B5E3C] origin-left pointer-events-none"
        style={{ transform: `scaleX(${isPrivacyView ? 0 : scrollProgress})` }}
      />

      <div className="max-w-[1260px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigateHome();
          }}
          className="font-display text-xl font-semibold tracking-tight text-[#141D17] whitespace-nowrap shrink-0"
        >
          Adam Agricole
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A544D]">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className="nav-link-underline hover:text-[#141D17] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToQuote}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wide text-[#F5F3EE] bg-[#141D17] hover:bg-[#1B5E3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.cta}</span>
            {quoteCount > 0 && (
              <span className="font-mono text-xs tabular-nums opacity-85">({quoteCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#C9C5B9] text-[#141D17] hover:bg-[#EBE8E0] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#C9C5B9] bg-[#F5F3EE] px-5 py-4 space-y-1 animate-tab-fade"
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className="block py-3 text-base font-medium text-[#141D17] border-b border-[#D6D2C7] last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onJumpToQuote();
            }}
            className="mt-3 w-full py-3 px-4 text-sm font-medium text-[#F5F3EE] bg-[#141D17] hover:bg-[#1B5E3C] transition-colors cursor-pointer"
          >
            {t.cta}
            {quoteCount > 0 ? ` (${quoteCount})` : ''}
          </button>
        </nav>
      )}
    </header>
  );
}
