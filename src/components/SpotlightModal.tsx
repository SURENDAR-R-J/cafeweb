import { useEffect } from 'react';
import { Phone, Plus, X } from 'lucide-react';
import { CAFE_INFO, type RibbonCardItem } from '../data/cafeData';

interface SpotlightModalProps {
  item: RibbonCardItem | null;
  onClose: () => void;
  onOrderItem: (item: RibbonCardItem) => void;
}

export function SpotlightModal({ item, onClose, onOrderItem }: SpotlightModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="spotlight-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0402]/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-3xl overflow-hidden rounded-2xl border border-[#D9B98C]/25 bg-[#1B0E08] text-[#F6EFE5] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close spotlight"
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B98C]/30 bg-[#120805]/80 text-[#FBF7F1] backdrop-blur-sm transition-colors hover:bg-[#3C2214] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B98C]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative h-72 w-full overflow-hidden bg-[#120805] md:h-full md:min-h-[430px]">
          <img
            src={item.image}
            alt={item.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
            style={{
              objectPosition: item.objectPosition,
              transform: item.imageScale ? `scale(${item.imageScale})` : undefined,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120805]/85 via-transparent to-transparent"
          />
          <p className="absolute bottom-4 left-4 text-xs font-medium text-[#D9B98C]">
            {item.roastOrBake}
          </p>
        </div>

        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <p className="text-xs font-medium text-[#D9B98C]">
              {item.category} · Harusaki Coffee
            </p>
            <h2
              id="spotlight-title"
              className="mt-2 font-display text-xl font-semibold leading-snug tracking-[0.04em] text-[#FBF7F1] md:text-2xl"
            >
              {item.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#D4BE9E]">{item.subtitle}</p>

            <p className="mt-4 font-sans text-xl font-semibold tabular-nums text-[#D9B98C]">
              ₹{item.price}
            </p>

            <div className="mt-6 space-y-4 border-t border-[#D9B98C]/15 pt-5 text-sm">
              <div>
                <h3 className="font-semibold text-[#F6EFE5]">Artisan Texture</h3>
                <p className="mt-1 leading-relaxed text-[#CBB397]">{item.textureNote}</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#F6EFE5]">Tasting Notes</h3>
                <p className="mt-1 leading-relaxed text-[#CBB397]">{item.tastingNotes}</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#F6EFE5]">Cafe Pairing</h3>
                <p className="mt-1 leading-relaxed text-[#CBB397]">{item.pairing}</p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onOrderItem(item);
                onClose();
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D9B98C]/35 bg-[#3C2214] px-5 py-2.5 text-sm font-medium text-[#FBF7F1] transition-colors hover:border-[#D9B98C]/70 hover:bg-[#4B2B1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B98C] whitespace-nowrap"
            >
              <Plus className="h-4 w-4 text-[#D9B98C]" aria-hidden="true" />
              Add to Tray
            </button>
            <a
              href={CAFE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D9B98C]/25 bg-[#24130B] px-4 py-2.5 text-sm font-medium text-[#F6EFE5] transition-colors hover:bg-[#3C2214] whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-[#D9B98C]" aria-hidden="true" />
              Call Café
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
