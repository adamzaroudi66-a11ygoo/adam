import { useState } from 'react';
import { Download, X } from 'lucide-react';
import type { Language } from '../utils/agriculture';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  lang: Language;
  variant?: 'footer' | 'panel';
}

export function PWAInstallButton({ lang, variant = 'footer' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const label = lang === 'fr' ? 'Installer l’application' : 'Install App';
  const iosLabel = lang === 'fr' ? 'Installer sur iPhone' : 'Install on iOS';

  const baseClass =
    variant === 'footer'
      ? 'inline-flex items-center gap-1.5 text-xs text-[#D8DDD9] hover:text-white transition-colors underline underline-offset-4 decoration-white/30 hover:decoration-white cursor-pointer whitespace-nowrap shrink-0'
      : 'inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#141D17] border border-[#C9C5B9] hover:bg-[#141D17] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0';

  if (isInstallable) {
    return (
      <button type="button" onClick={install} className={baseClass}>
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setShowGuide(true)} className={baseClass}>
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{isIOS ? iosLabel : label}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111A14]/70"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md bg-[#F5F3EE] text-[#141D17] border border-[#C9C5B9] p-7 animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D6D2C7]">
              <h3 id="pwa-install-title" className="font-display text-2xl font-medium">
                {lang === 'fr' ? 'Installer Adam Agricole' : 'Install Adam Agricole'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={lang === 'fr' ? 'Fermer' : 'Close'}
                className="p-1.5 text-[#4F5A52] hover:text-[#141D17] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3B463E] list-decimal list-inside">
                <li>
                  {lang === 'fr'
                    ? 'Touchez le bouton Partager dans la barre Safari.'
                    : 'Tap the Share button in the Safari toolbar.'}
                </li>
                <li>
                  {lang === 'fr'
                    ? 'Faites défiler et choisissez « Sur l’écran d’accueil ».'
                    : 'Scroll down and select “Add to Home Screen”.'}
                </li>
                <li>
                  {lang === 'fr'
                    ? 'Confirmez pour ouvrir le catalogue hors ligne.'
                    : 'Confirm to launch the catalog anytime, even offline.'}
                </li>
              </ol>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-[#3B463E]">
                {lang === 'fr'
                  ? 'Dans Chrome, Edge ou Brave, ouvrez le menu du navigateur et choisissez « Installer Adam Agricole » (ou l’icône d’installation dans la barre d’adresse) pour un accès rapide hors ligne.'
                  : 'In Chrome, Edge, or Brave, open the browser menu and select “Install Adam Agricole” (or click the install icon in your address bar) for instant offline access.'}
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full py-2.5 text-sm font-medium text-white bg-[#141D17] hover:bg-[#1B5E3C] transition-colors cursor-pointer"
            >
              {lang === 'fr' ? 'Compris' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
