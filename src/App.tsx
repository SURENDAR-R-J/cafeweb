import { useCallback, useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { AmbientCremaCanvas } from './components/AmbientCremaCanvas';
import { CurvedRibbonCarousel } from './components/CurvedRibbonCarousel';
import { MenuDrawer } from './components/MenuDrawer';
import { SpotlightModal } from './components/SpotlightModal';
import { TexturesDrawer } from './components/TexturesDrawer';
import { VisitDrawer } from './components/VisitDrawer';
import {
  CAFE_INFO,
  MENU_ITEMS,
  RIBBON_CARDS,
  type RibbonCardItem,
} from './data/cafeData';

type ActiveDrawer = 'menu' | 'textures' | 'visit' | null;

const TRAY_STORAGE_KEY = 'secret_confections_tray_v1';

/** Maps ribbon card clicks to the closest menu item id so "Add to Tray" works seamlessly. */
function findMatchingMenuId(card: RibbonCardItem): string {
  const titleLower = card.title.toLowerCase();
  if (titleLower.includes('rosetta') || titleLower.includes('latte')) return 'm2';
  if (titleLower.includes('espresso pull') || titleLower.includes('french roast')) return 'm1';
  if (titleLower.includes('waffle')) return 'm6';
  if (titleLower.includes('brownie')) return 'm9';
  if (titleLower.includes('cold brew')) return 'm3';
  if (titleLower.includes('crema')) return 'm1';
  return MENU_ITEMS[0].id;
}

export default function App() {
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer>(null);
  const [selectedCard, setSelectedCard] = useState<RibbonCardItem | null>(null);
  const [tray, setTray] = useState<Record<string, number>>(() => {
    try {
      const saved = window.localStorage.getItem(TRAY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(TRAY_STORAGE_KEY, JSON.stringify(tray));
    } catch {
      // Ignore storage quota errors
    }
  }, [tray]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setTray((prev) => {
      const nextQty = Math.max(0, (prev[id] || 0) + delta);
      if (nextQty === 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: nextQty };
    });
  }, []);

  const handleClearTray = useCallback(() => {
    setTray({});
  }, []);

  const handleOrderFromSpotlight = useCallback(
    (card: RibbonCardItem) => {
      const menuId = findMatchingMenuId(card);
      handleUpdateQty(menuId, 1);
      showToast(`Added ${card.title} to your pickup tray`);
    },
    [handleUpdateQty, showToast]
  );

  const trayCount = Object.values(tray).reduce((sum, q) => sum + q, 0);

  return (
    <div className="relative min-h-[100svh] w-full overflow-x-clip bg-[#120805] text-[#F6EFE5]">
      {/* Layer 1: Real macro espresso crema texture with slow Ken Burns drift */}
      <div
        aria-hidden="true"
        className="crema-backdrop pointer-events-none fixed inset-0 z-0 opacity-[0.42]"
      />
      {/* Layer 2: Chiaroscuro tungsten spotlight & deep roasted edge vignette */}
      <div
        aria-hidden="true"
        className="cinema-vignette pointer-events-none fixed inset-0 z-[1]"
      />
      {/* Layer 3: Diagonal golden-hour window ray cutting across the espresso stage */}
      <div
        aria-hidden="true"
        className="cinema-light-beam pointer-events-none fixed inset-0 z-[1]"
      />
      {/* Layer 4: Volumetric rising coffee steam plumes & golden-hour dust motes */}
      <AmbientCremaCanvas />
      {/* Layer 5: Ultra-fine 35mm film grain */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-[3]"
      />

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-h-[100svh] flex-col justify-between">
        {/* Top Bar Contract: strictly 3 zones — Wordmark | Nav Links | 1 Primary Action */}
        <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 border-b border-[#D9B98C]/12 px-5 py-3.5 sm:gap-8 md:px-10 md:py-5">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveDrawer(null);
              setSelectedCard(null);
            }}
            className="brand-wordmark inline-flex flex-col items-start whitespace-nowrap shrink-0 px-2 py-1 text-[27px] leading-[1.18] tracking-[0.01em] transition-transform duration-200 hover:scale-[1.03] sm:text-[33px] md:text-[38px]"
          >
            {CAFE_INFO.name}
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm font-medium text-[#CBB397] md:flex"
          >
            <button
              type="button"
              onClick={() => setActiveDrawer('menu')}
              className="transition-colors hover:text-[#F6EFE5] whitespace-nowrap shrink-0"
            >
              Menu{trayCount > 0 ? ` (${trayCount})` : ''}
            </button>
            <button
              type="button"
              onClick={() => setActiveDrawer('textures')}
              className="transition-colors hover:text-[#F6EFE5] whitespace-nowrap shrink-0"
            >
              Textures
            </button>
            <button
              type="button"
              onClick={() => setActiveDrawer('visit')}
              className="transition-colors hover:text-[#F6EFE5] whitespace-nowrap shrink-0"
            >
              Visit
            </button>
            <button
              type="button"
              onClick={() => setSelectedCard(RIBBON_CARDS[0])}
              className="transition-colors hover:text-[#F6EFE5] whitespace-nowrap shrink-0"
            >
              Gallery
            </button>
          </nav>

          {/* Zone 3: Single primary action */}
          <a
            href={CAFE_INFO.phoneHref}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#D9B98C]/35 bg-[#3C2214]/90 px-4 text-xs font-medium text-[#FBF7F1] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9B98C]/70 hover:bg-[#4B2B1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B98C] whitespace-nowrap shrink-0 md:px-5 md:text-sm"
          >
            <Phone className="h-3.5 w-3.5 text-[#D9B98C]" aria-hidden="true" />
            Call Café
          </a>
        </header>

        {/* Hero Copy Block */}
        <main id="top" className="flex flex-1 flex-col items-center justify-center pt-2 md:pt-4">
          <div className="relative mx-auto w-full max-w-[1440px] px-6 text-center">
            {/* Unboxed metadata kicker — zero static pills */}
            <p
              className="animate-cinema-in text-xs font-medium tracking-wide text-[#D9B98C] md:text-sm"
              style={{ animationDelay: '60ms' }}
            >
              <span>Peelamedu, Coimbatore</span>
              <span className="mx-2 text-[#D9B98C]/50" aria-hidden="true">
                ·
              </span>
              <span>Above Dominos, Avinashi Rd</span>
              <span className="mx-2 hidden text-[#D9B98C]/50 sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline">{CAFE_INFO.hours}</span>
            </p>

            {/* Display Headline: sculpted Cinzel + unclipped Great Vibes crema-gold script */}
            <h1
              className="animate-cinema-in mx-auto mt-3 max-w-4xl px-2 text-center"
              style={{ animationDelay: '160ms' }}
            >
              <span
                className="block font-display font-semibold uppercase tracking-[0.14em] text-[#FBF7F1] sm:tracking-[0.18em]"
                style={{
                  fontSize: 'clamp(1.65rem, 3.8vw, 3.1rem)',
                  lineHeight: 1.2,
                  textShadow: '0 8px 34px rgba(10, 4, 2, 0.78)',
                }}
              >
                Roasted Deep
              </span>
              <span
                className="heading-gold-script -mt-1 inline-block px-5 py-1.5 font-normal sm:-mt-2 sm:px-7"
                style={{
                  fontSize: 'clamp(2.9rem, 6.8vw, 5.4rem)',
                  lineHeight: 1.08,
                }}
              >
                Crafted to Linger
              </span>
            </h1>

            {/* Subtle editorial diamond-rule ornament below headline */}
            <div
              aria-hidden="true"
              className="animate-cinema-in mx-auto mt-1 flex items-center justify-center gap-3"
              style={{ animationDelay: '220ms' }}
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D9B98C]/65 sm:w-16 md:w-24" />
              <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 fill-[#D9B98C]/90">
                <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2Z" />
              </svg>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D9B98C]/65 sm:w-16 md:w-24" />
            </div>

            <p
              className="animate-cinema-in mx-auto mt-2.5 max-w-xl text-[14px] leading-relaxed text-[#D4BE9E] sm:text-[15px] md:text-[16px]"
              style={{ animationDelay: '280ms' }}
            >
              Velvety tiger-striped espresso, hand-poured micro-foam, crisp Belgian waffles, and
              molten brownies made fresh daily at{' '}
              <span className="font-brand inline-block px-1 text-[23px] leading-none text-[#EBD2AB] align-[-2px] tracking-[0.01em] sm:text-[26px]">
                {CAFE_INFO.name}
              </span>
              .
            </p>

            {/* Hand-drawn golden crema annotation & curved arrow */}
            <div aria-hidden="true" className="pointer-events-none hidden lg:block">
              <svg
                viewBox="0 0 40 26"
                className="animate-doodle absolute left-[17%] top-[48%] h-7 w-10 fill-none stroke-[#D9B98C]/85"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path className="doodle-path" d="M3 24C8 17 13 10 21 2M14 25C19 18 25 11 33 3" />
              </svg>
              <p className="font-hand absolute right-[10%] top-[24%] origin-top-left rotate-[11deg] text-left text-[30px] font-semibold leading-[0.88] text-[#D9B98C]">
                Drag to
                <br />
                explore pours
              </p>
              <svg
                viewBox="0 0 130 70"
                className="animate-doodle absolute right-[11%] top-[56%] h-14 w-28 fill-none stroke-[#D9B98C]/85"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  className="doodle-path"
                  d="M6 8C54 3 108 10 116 32C122 48 104 61 86 66"
                />
                <path className="doodle-path" d="M94 54 85 66 101 69" />
              </svg>
            </div>
          </div>

          {/* Signature Curved 3D-Perspective Coffee Ribbon Carousel */}
          <div
            className="animate-cinema-in mt-5 w-full md:mt-7"
            style={{ animationDelay: '380ms' }}
          >
            <CurvedRibbonCarousel
              items={RIBBON_CARDS}
              onSelectItem={(item) => setSelectedCard(item)}
            />
          </div>

          {/* Iconic Dashed Crema CTA Ring with Warm Spotlight Halo */}
          <div
            className="animate-cinema-in relative mt-5 flex flex-col items-center md:mt-7"
            style={{ animationDelay: '520ms' }}
          >
            <div className="relative flex items-center justify-center">
              <div className="rounded-full border-[1.5px] border-dashed border-[#D9B98C]/60 p-2">
                <button
                  type="button"
                  onClick={() => setActiveDrawer('menu')}
                  className="cta-glow inline-flex h-[54px] min-w-[188px] items-center justify-center rounded-full bg-gradient-to-b from-[#4B2B1A] to-[#301A0F] px-8 text-[17px] font-medium text-[#FBF7F1] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#5D3620] hover:to-[#3C2214] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B98C] whitespace-nowrap"
                >
                  {trayCount > 0 ? `View Tray (${trayCount})` : 'Explore Menu'}
                </button>
              </div>

              {/* Tiny sketched note next to CTA */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:flex absolute left-[calc(100%+18px)] top-1/2 -translate-y-1/2 items-center gap-2"
              >
                <svg
                  viewBox="0 0 56 34"
                  className="animate-doodle h-7 w-12 fill-none stroke-[#D9B98C]/85"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path className="doodle-path" d="M52 8C42 22 25 28 6 20" />
                  <path className="doodle-path" d="M16 12 5 20 16 29" />
                </svg>
                <span className="font-hand whitespace-nowrap -rotate-6 text-[26px] font-semibold leading-none text-[#D9B98C]">
                  Brewed fresh
                </span>
              </div>
            </div>

            {/* Quiet mobile nav links */}
            <div className="mt-4 flex items-center gap-5 text-xs font-medium text-[#D4BE9E] md:hidden">
              <button
                type="button"
                onClick={() => setActiveDrawer('textures')}
                className="underline underline-offset-4"
              >
                Textures
              </button>
              <button
                type="button"
                onClick={() => setActiveDrawer('visit')}
                className="underline underline-offset-4"
              >
                Directions
              </button>
              <a href={CAFE_INFO.phoneHref} className="tabular-nums underline underline-offset-4">
                {CAFE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </main>

        {/* Quiet Single-Line Footer */}
        <footer className="mx-auto mt-6 flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 border-t border-[#D9B98C]/12 px-6 py-4 text-xs text-[#CBB397] md:px-10">
          <button
            type="button"
            onClick={() => setActiveDrawer('visit')}
            className="text-left transition-colors hover:text-[#F6EFE5]"
          >
            {CAFE_INFO.fullAddress}
          </button>
          <div className="flex items-center gap-4 whitespace-nowrap">
            <a
              href={CAFE_INFO.phoneHref}
              className="font-medium tabular-nums text-[#F6EFE5] transition-colors hover:text-[#D9B98C]"
            >
              {CAFE_INFO.phoneDisplay}
            </a>
            <span className="text-[#D9B98C]/40" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => setActiveDrawer('textures')}
              className="transition-colors hover:text-[#F6EFE5]"
            >
              Coffee Palette
            </button>
          </div>
        </footer>
      </div>

      {/* Modals & Drawers */}
      <SpotlightModal
        item={selectedCard}
        onClose={() => setSelectedCard(null)}
        onOrderItem={handleOrderFromSpotlight}
      />
      <MenuDrawer
        open={activeDrawer === 'menu'}
        onClose={() => setActiveDrawer(null)}
        tray={tray}
        onUpdateQty={handleUpdateQty}
        onClearTray={handleClearTray}
      />
      <TexturesDrawer
        open={activeDrawer === 'textures'}
        onClose={() => setActiveDrawer(null)}
      />
      <VisitDrawer
        open={activeDrawer === 'visit'}
        onClose={() => setActiveDrawer(null)}
      />

      {/* Quiet Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-[#D9B98C]/35 bg-[#24130B] px-5 py-2.5 text-xs font-medium text-[#FBF7F1] shadow-2xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
