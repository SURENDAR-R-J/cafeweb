import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { ASSETS, COFFEE_SWATCHES } from '../data/cafeData';

interface TexturesDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function TexturesDrawer({ open, onClose }: TexturesDrawerProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="textures-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0402]/72 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-[#D9B98C]/20 bg-[#1B0E08] text-[#F6EFE5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#D9B98C]/15 px-6 py-5">
          <div>
            <p className="text-xs font-medium text-[#D9B98C]">
              Branding &amp; Surface Craft
            </p>
            <h2
              id="textures-drawer-title"
              className="mt-0.5 font-display text-xl font-semibold tracking-[0.04em] text-[#FBF7F1] sm:text-2xl"
            >
              Real Coffee Textures
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close textures drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B98C]/25 bg-[#24130B] text-[#F6EFE5] transition-colors hover:bg-[#3C2214]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="cafe-scroll flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {/* Full-bleed Macro Crema Strip */}
          <div>
            <div className="overflow-hidden rounded-xl border border-[#D9B98C]/25 bg-[#120805]">
              <img
                src={ASSETS.cremaTexture}
                alt="Macro overhead view of freshly pulled artisan espresso crema swirls"
                referrerPolicy="no-referrer"
                className="h-44 w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-[13px] leading-relaxed text-[#CBB397]">
              Every color in the Harusaki Coffee palette is sampled directly from real
              espresso extraction — deep roasted bean oils, velvet mocha mid-tones, and
              golden hazelnut crema foam.
            </p>
          </div>

          {/* Swatches */}
          <div>
            <h3 className="font-display text-lg font-medium text-[#FBF7F1]">
              Roast Color Swatches
            </h3>
            <p className="mt-0.5 text-xs text-[#D9B98C]/85">
              Click any coffee tone to copy its exact hex value.
            </p>

            <div className="mt-3 divide-y divide-[#D9B98C]/12 border-t border-[#D9B98C]/12">
              {COFFEE_SWATCHES.map((swatch) => {
                const isCopied = copiedHex === swatch.hex;
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => copyHex(swatch.hex)}
                    className="flex w-full items-center gap-4 rounded-lg px-1 py-3 text-left transition-colors hover:bg-[#24130B]"
                  >
                    <span
                      className="h-12 w-12 shrink-0 rounded-lg border border-[#D9B98C]/30 shadow-inner"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-base font-medium text-[#FBF7F1]">
                          {swatch.name}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-[#D9B98C]">
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#FBF7F1]" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              {swatch.hex}
                            </>
                          )}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[#E8D9C5]/90">{swatch.role}</p>
                      <p className="text-xs text-[#CBB397]">{swatch.note}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Secondary Texture Pairs */}
          <div>
            <h3 className="font-display text-lg font-medium text-[#FBF7F1]">
              Paired Cafe Materials
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="overflow-hidden rounded-xl border border-[#D9B98C]/20 bg-[#24130B]">
                <img
                  src={ASSETS.espressoExtraction}
                  alt="Syrupy bottomless espresso extraction texture"
                  referrerPolicy="no-referrer"
                  className="h-32 w-full object-cover"
                />
                <div className="p-3">
                  <p className="text-xs font-semibold text-[#FBF7F1]">Tiger-Stripe Crema</p>
                  <p className="mt-0.5 text-[11px] text-[#CBB397]">
                    Glossy amber &amp; roast oil striations
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-[#D9B98C]/20 bg-[#24130B]">
                <img
                  src={ASSETS.nutellaBrownie}
                  alt="Crackled dark cocoa brownie and demitasse espresso texture"
                  referrerPolicy="no-referrer"
                  className="h-32 w-full object-cover"
                />
                <div className="p-3">
                  <p className="text-xs font-semibold text-[#FBF7F1]">Dutch Cocoa &amp; Stone</p>
                  <p className="mt-0.5 text-[11px] text-[#CBB397]">
                    Crackled crust &amp; matte ceramic finish
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
