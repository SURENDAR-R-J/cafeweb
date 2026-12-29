import { useEffect, useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Phone, X } from 'lucide-react';
import { ASSETS, CAFE_INFO } from '../data/cafeData';

interface VisitDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function VisitDrawer({ open, onClose }: VisitDrawerProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'address' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const copyValue = async (field: 'phone' | 'address', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1600);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="visit-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0402]/72 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-[#D9B98C]/20 bg-[#1B0E08] text-[#F6EFE5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#D9B98C]/15 px-6 py-5">
          <div>
            <p className="text-xs font-medium text-[#D9B98C]">{CAFE_INFO.category}</p>
            <h2
              id="visit-drawer-title"
              className="mt-0.5 font-display text-xl font-semibold tracking-[0.04em] text-[#FBF7F1] sm:text-2xl"
            >
              Visit Harusaki Coffee
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close visit drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B98C]/25 bg-[#24130B] text-[#F6EFE5] transition-colors hover:bg-[#3C2214]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="cafe-scroll flex-1 space-y-6 overflow-y-auto px-6 py-5">
          <div className="relative overflow-hidden rounded-xl border border-[#D9B98C]/25 bg-[#120805]">
            <img
              src={ASSETS.latteArtPour}
              alt="Freshly poured rosetta latte inside Harusaki Coffee"
              referrerPolicy="no-referrer"
              className="h-48 w-full object-cover object-[50%_58%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120805]/85 via-[#120805]/25 to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 text-[#FBF7F1]">
              <p className="font-display text-lg font-semibold leading-tight">
                Peelamedu · Avinashi Road
              </p>
              <p className="mt-0.5 text-xs text-[#D9B98C]">
                First floor, right above Dominos Pizza
              </p>
            </div>
          </div>

          <div className="space-y-5 divide-y divide-[#D9B98C]/12">
            <div className="flex items-start justify-between gap-3 pt-1">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D9B98C]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#FBF7F1]">Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#CBB397]">
                    {CAFE_INFO.addressLine1}
                    <br />
                    {CAFE_INFO.addressLine2}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue('address', CAFE_INFO.fullAddress)}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-[#D9B98C]/30 px-3 text-xs font-medium text-[#F6EFE5] transition-colors hover:bg-[#3C2214]"
              >
                {copiedField === 'address' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D9B98C]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#D9B98C]" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex items-start justify-between gap-3 pt-5">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D9B98C]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#FBF7F1]">Phone &amp; Orders</h3>
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="mt-1 block font-sans text-lg font-semibold tabular-nums text-[#D9B98C] hover:underline"
                  >
                    {CAFE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue('phone', CAFE_INFO.phoneDisplay)}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-[#D9B98C]/30 px-3 text-xs font-medium text-[#F6EFE5] transition-colors hover:bg-[#3C2214]"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D9B98C]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#D9B98C]" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex items-start gap-3 pt-5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D9B98C]" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-[#FBF7F1]">Hours</h3>
                <p className="mt-1 text-sm text-[#CBB397]">{CAFE_INFO.hours}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-[#D9B98C]/20 bg-[#140A05] px-6 py-4">
          <a
            href={CAFE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D9B98C]/40 bg-[#3C2214] px-5 py-2.5 text-sm font-medium text-[#FBF7F1] transition-colors hover:bg-[#4B2B1A] whitespace-nowrap"
          >
            Open in Google Maps
            <ExternalLink className="h-4 w-4 text-[#D9B98C]" aria-hidden="true" />
          </a>
          <a
            href={CAFE_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D9B98C]/25 bg-[#24130B] px-4 py-2.5 text-sm font-medium text-[#F6EFE5] transition-colors hover:bg-[#3C2214] whitespace-nowrap"
          >
            <Phone className="h-4 w-4 text-[#D9B98C]" aria-hidden="true" />
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
}
