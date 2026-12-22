import { ArrowLeft, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { Language } from '../utils/agriculture';

interface PrivacyPolicyPageProps {
  lang: Language;
  savedCount: number;
  onChangeLang: (lang: Language) => void;
  onBack: () => void;
  onClearLocalData: () => void;
}

const SECTIONS = {
  en: {
    kicker: 'Legal Notice · Moroccan Law No. 09-08',
    title: 'Privacy Policy',
    updated: 'Last updated: December 22, 2026',
    intro:
      'Adam Agricole Kenitra operates this catalog and quote preparation website with a minimal-data approach. We respect the privacy of growers, distributors, and visitors in accordance with Moroccan Law No. 09-08 on the protection of individuals with regard to the processing of personal data (CNDP).',
    back: 'Back to catalog',
    clearTitle: 'Your local browser data',
    clearBody: (n: number) =>
      n > 0
        ? `This browser currently holds ${n} saved quote ${n === 1 ? 'entry' : 'entries'} and your selected catalog items.`
        : 'No quote history is currently stored on this device.',
    clearBtn: 'Clear saved data on this device',
    clearedMsg: 'Local quote history and attached items have been cleared from this device.',
    blocks: [
      {
        num: '01.',
        heading: 'Data controller & contact',
        body: 'Adam Agricole Kenitra, Zone Industrielle Bir Rami Est, Route de Sidi Yahya, Kénitra 14000, Morocco. For any question regarding personal data or access requests, email contact@adamagricole.ma or call +212 5 37 38 42 10 during depot hours (Monday to Saturday, 08:00 – 18:30).',
      },
      {
        num: '02.',
        heading: 'What information you enter',
        body: 'When you prepare a quote request on this site, you may optionally enter your full name, phone number or email address, commune or agricultural zone, farm surface area in hectares, primary crop, and project notes. No account registration or payment card information is requested.',
      },
      {
        num: '03.',
        heading: 'Where information is stored',
        body: 'In this static web edition, your attached catalog items and submitted quote reference history are saved exclusively inside your browser’s local storage (localStorage). Nothing is transmitted to advertising networks, data brokers, or third-party tracking analytics.',
      },
      {
        num: '04.',
        heading: 'Cookies & offline caching',
        body: 'We do not set advertising or cross-site tracking cookies. When you install or browse the site as a Progressive Web App, a service worker caches static assets (stylesheets, images, and fonts) locally on your device strictly to improve speed and offline availability in rural areas.',
      },
      {
        num: '05.',
        heading: 'Purpose & retention',
        body: 'Any contact details you choose to share directly with our Kénitra commercial desk by phone, email, or in person are used solely to prepare itemized quotes, schedule agronomy field visits, and coordinate deliveries across the Gharb plain. We retain commercial correspondence only for the duration required by Moroccan accounting and warranty regulations.',
      },
      {
        num: '06.',
        heading: 'Your rights under Law 09-08',
        body: 'Under Moroccan Law No. 09-08, you have the right to access, rectify, oppose, or request deletion of your personal data held by our office. You can wipe local browser records immediately using the button below, or contact our Kénitra depot for records exchanged directly with our staff.',
      },
    ],
  },
  fr: {
    kicker: 'Mentions légales · Loi marocaine n° 09-08',
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : 22 décembre 2026',
    intro:
      'Adam Agricole Kenitra exploite ce site catalogue et de préparation de devis selon un principe de collecte minimale. Nous respectons la vie privée des agriculteurs, partenaires et visiteurs conformément à la loi marocaine n° 09-08 relative à la protection des données à caractère personnel (CNDP).',
    back: 'Retour au catalogue',
    clearTitle: 'Vos données enregistrées localement',
    clearBody: (n: number) =>
      n > 0
        ? `Ce navigateur conserve actuellement ${n} ${n > 1 ? 'demandes enregistrées' : 'demande enregistrée'} ainsi que vos articles sélectionnés.`
        : 'Aucun historique de devis n’est actuellement enregistré sur cet appareil.',
    clearBtn: 'Effacer les données locales sur cet appareil',
    clearedMsg: 'L’historique local et les articles sélectionnés ont été supprimés de cet appareil.',
    blocks: [
      {
        num: '01.',
        heading: 'Responsable du traitement & contact',
        body: 'Adam Agricole Kenitra, Zone Industrielle Bir Rami Est, Route de Sidi Yahya, Kénitra 14000, Maroc. Pour toute demande relative à vos données personnelles, écrivez à contact@adamagricole.ma ou appelez le +212 5 37 38 42 10 (lundi au samedi, 08:00 – 18:30).',
      },
      {
        num: '02.',
        heading: 'Informations saisies',
        body: 'Lorsque vous préparez une demande de devis, vous pouvez renseigner votre nom complet, téléphone ou e-mail, commune, superficie en hectares, culture principale et précisions techniques. Aucun compte obligatoire ni donnée bancaire n’est demandé.',
      },
      {
        num: '03.',
        heading: 'Lieu de stockage des données',
        body: 'Dans cette édition web statique, votre sélection d’articles et votre historique de références sont stockés uniquement dans la mémoire locale de votre navigateur (localStorage). Aucune donnée n’est vendue ni transmise à des réseaux publicitaires ou traceurs tiers.',
      },
      {
        num: '04.',
        heading: 'Cookies & cache hors ligne',
        body: 'Nous n’utilisons aucun cookie publicitaire ou de suivi inter-sites. Lorsque vous utilisez l’application installable (PWA), un service worker met en cache les ressources statiques (styles, images, polices) localement afin de garantir un accès rapide et hors ligne en zone rurale.',
      },
      {
        num: '05.',
        heading: 'Finalité & durée de conservation',
        body: 'Les coordonnées transmises directement à notre service commercial par téléphone, e-mail ou au dépôt servent exclusivement à établir vos devis, planifier les visites agronomiques et organiser les livraisons dans la plaine du Gharb. Les dossiers commerciaux sont conservés selon les obligations comptables et de garantie en vigueur au Maroc.',
      },
      {
        num: '06.',
        heading: 'Vos droits (Loi 09-08)',
        body: 'Conformément à la loi n° 09-08, vous disposez d’un droit d’accès, de rectification, d’opposition et de suppression concernant vos données. Vous pouvez effacer instantanément les données enregistrées dans ce navigateur via le bouton ci-dessous, ou contacter notre agence de Kénitra pour tout échange direct.',
      },
    ],
  },
} as const;

export function PrivacyPolicyPage({
  lang,
  savedCount,
  onChangeLang,
  onBack,
  onClearLocalData,
}: PrivacyPolicyPageProps) {
  const [cleared, setCleared] = useState(false);
  const t = SECTIONS[lang];

  const handleClear = () => {
    onClearLocalData();
    setCleared(true);
  };

  return (
    <article className="bg-[#F5F3EE] text-[#141D17] py-14 md:py-20">
      <div className="max-w-[920px] mx-auto px-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#C9C5B9]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#141D17] hover:text-[#1B5E3C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.back}</span>
          </button>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center gap-2 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`cursor-pointer ${
                lang === 'en' ? 'text-[#141D17] font-medium underline underline-offset-4' : 'text-[#5C665E] hover:text-[#141D17]'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-[#9E9B90]">/</span>
            <button
              type="button"
              onClick={() => onChangeLang('fr')}
              className={`cursor-pointer ${
                lang === 'fr' ? 'text-[#141D17] font-medium underline underline-offset-4' : 'text-[#5C665E] hover:text-[#141D17]'
              }`}
            >
              FR
            </button>
          </div>
        </div>

        <header className="pt-10 pb-10 border-b border-[#C9C5B9]">
          <p className="font-mono text-xs text-[#1B5E3C] tracking-wide">{t.kicker}</p>
          <h1
            className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#141D17] leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            {t.title}
          </h1>
          <p className="mt-3 font-mono text-xs text-[#5C665E]">{t.updated}</p>
          <p className="mt-6 text-base leading-[1.7] text-[#3B463E] max-w-2xl">{t.intro}</p>
        </header>

        <div className="divide-y divide-[#D6D2C7]">
          {t.blocks.map((block) => (
            <section
              key={block.num}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
            >
              <div className="md:col-span-4">
                <span className="font-mono text-xs text-[#1B5E3C] tabular-nums">{block.num}</span>
                <h2 className="mt-1 font-display text-xl font-medium text-[#141D17]">
                  {block.heading}
                </h2>
              </div>
              <p className="md:col-span-8 text-[15px] leading-[1.7] text-[#3B463E]">{block.body}</p>
            </section>
          ))}
        </div>

        {/* Interactive local data management panel */}
        <section className="mt-10 p-6 sm:p-8 bg-[#EBE8E0] border border-[#C9C5B9]">
          <h2 className="font-display text-xl font-medium text-[#141D17]">{t.clearTitle}</h2>
          <p className="mt-2 text-sm text-[#3B463E]">{t.clearBody(savedCount)}</p>

          {cleared ? (
            <p className="mt-4 text-sm font-medium text-[#1B5E3C]" role="status">
              {t.clearedMsg}
            </p>
          ) : (
            <button
              type="button"
              onClick={handleClear}
              disabled={savedCount === 0}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#141D17] text-[#141D17] hover:bg-[#141D17] hover:text-white disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.clearBtn}</span>
            </button>
          )}
        </section>
      </div>
    </article>
  );
}
