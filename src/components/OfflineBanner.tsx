import { WifiOff } from 'lucide-react';
import type { Language } from '../utils/agriculture';
import { useOnlineStatus } from '../hooks/usePWAInstall';

export function OfflineBanner({ lang }: { lang: Language }) {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 px-4 py-2.5 bg-[#141D17] text-[#F5F3EE] border border-[#C49844] text-xs font-medium"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#C49844]" aria-hidden="true" />
      <span>
        {lang === 'fr'
          ? 'Mode hors ligne — contenu mis en cache'
          : 'Offline mode — showing cached catalog'}
      </span>
    </div>
  );
}
