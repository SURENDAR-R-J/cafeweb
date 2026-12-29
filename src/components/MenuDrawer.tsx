import { useEffect, useState } from 'react';
import { Check, Copy, Minus, Phone, Plus, Trash2, X } from 'lucide-react';
import {
  CAFE_INFO,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../data/cafeData';

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
  tray: Record<string, number>;
  onUpdateQty: (id: string, delta: number) => void;
  onClearTray: () => void;
}

const CATEGORIES: MenuCategory[] = [
  'All',
  'Coffee & Espresso',
  'Waffles',
  'Brownies & Cakes',
  'Savories',
];

export function MenuDrawer({
  open,
  onClose,
  tray,
  onUpdateQty,
  onClearTray,
}: MenuDrawerProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const filtered =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const trayItems = MENU_ITEMS.filter((item) => (tray[item.id] || 0) > 0);
  const totalCount = trayItems.reduce((sum, item) => sum + (tray[item.id] || 0), 0);
  const totalPrice = trayItems.reduce(
    (sum, item) => sum + (tray[item.id] || 0) * item.price,
    0
  );

  const buildOrderMessage = () => {
    const lines = trayItems.map(
      (item) => `${tray[item.id]}x ${item.name} (₹${tray[item.id] * item.price})`
    );
    return `Hi Harusaki Coffee, I'd like to pre-order for pickup at Peelamedu:\n${lines.join('\n')}\nTotal: ₹${totalPrice}`;
  };

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0402]/72 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-[#D9B98C]/20 bg-[#1B0E08] text-[#F6EFE5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#D9B98C]/15 px-6 py-5">
          <div>
            <p className="text-xs font-medium text-[#D9B98C]">
              Peelamedu · {CAFE_INFO.hours}
            </p>
            <h2
              id="menu-drawer-title"
              className="mt-0.5 font-display text-xl font-semibold tracking-[0.05em] text-[#FBF7F1] sm:text-2xl"
            >
              Cafe Menu
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B98C]/25 bg-[#24130B] text-[#F6EFE5] transition-colors hover:bg-[#3C2214]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-[#D9B98C]/12 bg-[#140A05] px-6 py-3">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border border-[#D9B98C]/40 bg-[#3C2214] text-[#FBF7F1]'
                    : 'text-[#CBB397] hover:bg-[#24130B] hover:text-[#F6EFE5]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu List */}
        <div className="cafe-scroll flex-1 overflow-y-auto px-6 py-4">
          <div className="divide-y divide-[#D9B98C]/12">
            {filtered.map((item: MenuItem) => {
              const qty = tray[item.id] || 0;
              return (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 py-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="font-sans text-[15px] font-semibold text-[#FBF7F1] sm:text-[16px]">
                        {item.name}
                      </h3>
                      {item.signature && (
                        <span className="text-[11px] font-medium text-[#C98A54]">
                          · House Favorite
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#CBB397]">
                      {item.note}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold tabular-nums text-[#D9B98C]">
                      ₹{item.price}
                    </p>
                  </div>

                  <div className="shrink-0 pt-1">
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="inline-flex h-8 items-center gap-1 rounded-full border border-[#D9B98C]/35 px-3 text-xs font-medium text-[#F6EFE5] transition-colors hover:bg-[#3C2214] whitespace-nowrap"
                      >
                        <Plus className="h-3.5 w-3.5 text-[#D9B98C]" aria-hidden="true" />
                        Add
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#D9B98C]/40 bg-[#3C2214] px-2 py-1 text-[#FBF7F1]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#4B2B1A]"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-[16px] text-center text-xs font-semibold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Add one more ${item.name}`}
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#4B2B1A]"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pre-Order Tray Summary */}
        <div className="border-t border-[#D9B98C]/20 bg-[#140A05] px-6 py-4">
          {trayItems.length === 0 ? (
            <div className="flex items-center justify-between text-xs text-[#CBB397]">
              <span>Select items to build a quick pickup tray.</span>
              <a
                href={CAFE_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#F6EFE5] hover:text-[#D9B98C] whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5 text-[#D9B98C]" aria-hidden="true" />
                {CAFE_INFO.phoneDisplay}
              </a>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm text-[#CBB397]">
                  <span className="font-semibold tabular-nums text-[#FBF7F1]">
                    {totalCount} {totalCount === 1 ? 'item' : 'items'}
                  </span>
                  <span className="mx-2 text-[#D9B98C]/40" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-sans text-lg font-semibold tabular-nums text-[#D9B98C]">
                    ₹{totalPrice}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClearTray}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#CBB397] hover:text-[#FBF7F1]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`${CAFE_INFO.whatsappHref}?text=${encodeURIComponent(buildOrderMessage())}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-[#D9B98C]/40 bg-[#3C2214] px-4 py-2.5 text-sm font-medium text-[#FBF7F1] transition-colors hover:bg-[#4B2B1A] whitespace-nowrap"
                >
                  Send via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopyOrder}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D9B98C]/25 bg-[#24130B] px-4 py-2.5 text-sm font-medium text-[#F6EFE5] transition-colors hover:bg-[#3C2214] whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#D9B98C]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#D9B98C]" aria-hidden="true" />
                      Copy Order
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
