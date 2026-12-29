import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import type { RibbonCardItem } from '../data/cafeData';

interface CurvedRibbonCarouselProps {
  items: RibbonCardItem[];
  onSelectItem: (item: RibbonCardItem) => void;
}

/**
 * Generates a rounded quadrilateral SVG path string for clip-path, matching the curved
 * 3D-perspective ribbon aesthetic while giving cards razor-sharp anti-aliased edges.
 */
function roundedQuadPath(points: [number, number][], radius: number): string {
  let d = '';
  const n = points.length;
  for (let i = 0; i <= n; i++) {
    const c = points[i % n];
    const a = points[(i + n - 1) % n];
    const b = points[(i + 1) % n];
    const la = Math.hypot(a[0] - c[0], a[1] - c[1]) || 1;
    const lb = Math.hypot(b[0] - c[0], b[1] - c[1]) || 1;
    const k = Math.min(radius, la / 2, lb / 2);
    const p1x = c[0] + ((a[0] - c[0]) / la) * k;
    const p1y = c[1] + ((a[1] - c[1]) / la) * k;
    const p2x = c[0] + ((b[0] - c[0]) / lb) * k;
    const p2y = c[1] + ((b[1] - c[1]) / lb) * k;
    d += `${i ? 'L' : 'M'}${p1x.toFixed(1)} ${p1y.toFixed(1)}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;
  }
  return `path("${d}Z")`;
}

export function CurvedRibbonCarousel({ items, onSelectItem }: CurvedRibbonCarouselProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const glintRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const offsetRef = useRef(0);
  const velRef = useRef(0);
  const dragRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    x: number;
    t: number;
    moved: number;
    axis: 'none' | 'x' | 'y';
  } | null>(null);
  const lastDragMovedRef = useRef(0);
  const pausedRef = useRef(false);
  const lastTRef = useRef<number | null>(null);
  const hoveredIdxRef = useRef<number | null>(null);
  const failedImagesRef = useRef<Record<string, boolean>>({});

  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  const nudgeBy = useCallback((deltaPx: number) => {
    velRef.current += deltaPx;
  }, []);

  useEffect(() => {
    const mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 820px)');
    let rafId = 0;

    const SPEED = 38; // deliberate slow-cinema pan speed

    const onVisibilityChange = () => {
      if (document.hidden) {
        lastTRef.current = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const render = (now: number) => {
      const wrap = wrapRef.current;
      if (wrap && !document.hidden) {
        const dt =
          lastTRef.current == null
            ? 0
            : Math.max(0, Math.min(0.06, (now - lastTRef.current) / 1000));
        lastTRef.current = now;

        const rect = wrap.getBoundingClientRect();
        const isMobile = mobileQuery.matches;
        const u = isMobile
          ? Math.max(0.7, Math.min(0.95, rect.width / 470))
          : Math.max(0.68, Math.min(1.12, rect.width / 1440));
        const cx = rect.width / 2;
        const span = isMobile ? rect.width * 0.72 : 700 * u;
        const isActivelyDraggingX = dragRef.current?.axis === 'x';

        if (!isActivelyDraggingX) {
          if (Math.abs(velRef.current) > 0.6) {
            offsetRef.current += velRef.current * dt;
            velRef.current *= Math.pow(0.06, dt);
          } else {
            velRef.current = 0;
          }
          if (!pausedRef.current && !mediaReduced.matches) {
            const hoverSlow = hoveredIdxRef.current !== null ? 0.16 : 1;
            offsetRef.current += SPEED * u * dt * hoverSlow;
          }
        }

        const N = items.length;
        const pitch = (isMobile ? 204 : 216) * u;
        const totalLength = pitch * N;
        const baseCy = rect.height * 0.5;

        const heightAt = (x: number) => {
          const q = Math.min(1.25, Math.abs(x - cx) / Math.max(1, span));
          return (isMobile ? 240 + 68 * Math.pow(q, 2.2) : 278 + 94 * Math.pow(q, 2.35)) * u;
        };

        for (let i = 0; i < N; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;

          const raw = ((i * pitch - offsetRef.current) % totalLength + totalLength) % totalLength;
          const xLinear = raw - totalLength / 2 + cx;
          const tt = xLinear - cx;
          const x = cx + tt * (1 + (isMobile ? 0.065 : 0.088) * (tt / span) * (tt / span));
          const normDist = Math.min(1.3, Math.abs(x - cx) / Math.max(1, span));

          const W = ((isMobile ? 168 : 182) + (isMobile ? 32 : 46) * normDist * normDist) * u;
          const xl = x - W / 2;
          const xr = x + W / 2;
          const hl = heightAt(xl);
          const hr = heightAt(xr);
          const hm = Math.max(hl, hr);
          const yc = baseCy - (isMobile ? 10 : 14) * normDist * normDist * u;

          const isHovered = !isMobile && hoveredIdxRef.current === i;
          const hoverLift = isHovered ? -12 * u : 0;
          const zIndex = isHovered ? 50 : Math.round(30 - normDist * 18);

          // Cinema depth-of-field brightness falloff (skip blur on mobile for 60fps smoothness)
          const brightness = isHovered ? 1.08 : Math.max(0.58, 1.04 - normDist * 0.34);
          const contrast = isHovered ? 1.08 : 1.04;
          const blurPx = isMobile || isHovered ? 0 : Math.max(0, (normDist - 0.72) * 2.2);

          el.style.width = `${W.toFixed(1)}px`;
          el.style.height = `${hm.toFixed(1)}px`;
          el.style.zIndex = String(zIndex);
          el.style.transform = `translate3d(${xl.toFixed(2)}px, ${(yc - hm / 2 + hoverLift).toFixed(2)}px, 0) scale(${isHovered ? 1.04 : 1})`;
          el.style.filter = `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(3)})${blurPx > 0.1 ? ` blur(${blurPx.toFixed(2)}px)` : ''}`;
          el.style.clipPath = roundedQuadPath(
            [
              [0, (hm - hl) / 2],
              [W, (hm - hr) / 2],
              [W, (hm + hr) / 2],
              [0, (hm + hl) / 2],
            ],
            14 * u
          );

          // Dramatic chiaroscuro curve shading
          const shade = shadeRefs.current[i];
          if (shade) {
            const sideOpacity = Math.min(0.5, normDist * 0.4);
            const direction = x < cx ? 'to right' : 'to left';
            shade.style.background = `linear-gradient(${direction}, rgba(10, 4, 2, ${sideOpacity.toFixed(3)}), rgba(10, 4, 2, 0) 68%)`;
          }

          // Sweeping golden crema specular glint as cards glide through the center spotlight
          const glint = glintRefs.current[i];
          if (glint) {
            const glintStrength = Math.max(0, 1 - normDist * 1.45) * 0.22;
            const glintPos = 50 - (tt / Math.max(1, span)) * 65;
            glint.style.background = `linear-gradient(112deg, transparent ${(glintPos - 26).toFixed(1)}%, rgba(246, 224, 188, ${glintStrength.toFixed(3)}) ${glintPos.toFixed(1)}%, transparent ${(glintPos + 24).toFixed(1)}%)`;
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [items.length]);

  // Global pointer tracking ensures smooth momentum even when dragging quickly off the carousel
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || e.pointerId !== drag.id) return;

      const totalDx = e.clientX - drag.startX;
      const totalDy = e.clientY - drag.startY;
      if (drag.axis === 'none') {
        if (Math.hypot(totalDx, totalDy) < 5) return;
        drag.axis = Math.abs(totalDx) >= Math.abs(totalDy) ? 'x' : 'y';
        if (drag.axis === 'x') {
          setIsDragging(true);
        }
      }
      if (drag.axis !== 'x') return;

      const dx = e.clientX - drag.x;
      const now = performance.now();
      const dtt = Math.max(1, now - drag.t);
      offsetRef.current -= dx;
      velRef.current = (-dx / dtt) * 900;
      drag.x = e.clientX;
      drag.t = now;
      drag.moved += Math.abs(dx);
    };

    const onEnd = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || e.pointerId !== drag.id) return;
      lastDragMovedRef.current = drag.moved;
      dragRef.current = null;
      setIsDragging(false);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onEnd);
      window.removeEventListener('pointercancel', onEnd);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    hoveredIdxRef.current = null;
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      t: performance.now(),
      moved: 0,
      axis: e.pointerType === 'mouse' ? 'x' : 'none',
    };
    lastDragMovedRef.current = 0;
    velRef.current = 0;
    if (e.pointerType === 'mouse') {
      setIsDragging(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nudgeBy(-420);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nudgeBy(420);
    } else if (e.key === ' ') {
      e.preventDefault();
      setIsPaused((prev) => !prev);
    }
  };

  const markImageFailed = (id: string) => {
    if (failedImagesRef.current[id]) return;
    failedImagesRef.current[id] = true;
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="relative w-full">
      {/* Subtle cinema edge fades so cards emerge softly from roasted darkness */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-40 w-8 bg-gradient-to-r from-[#120805] to-transparent sm:w-20 md:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-40 w-8 bg-gradient-to-l from-[#120805] to-transparent sm:w-20 md:w-28"
      />

      <div
        ref={wrapRef}
        role="region"
        aria-label="Artisan coffee and confection 3D ribbon — drag or use arrows to browse"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        className={`relative w-full overflow-hidden select-none touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B98C]/40 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ height: 'clamp(250px, 37vh, 405px)' }}
      >
        {items.map((item, idx) => {
          const isFailed = failedImages[item.id];
          return (
            <button
              key={item.id}
              type="button"
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
                  hoveredIdxRef.current = idx;
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  hoveredIdxRef.current = null;
                }
              }}
              onClick={() => {
                if (lastDragMovedRef.current > 10) return;
                hoveredIdxRef.current = null;
                onSelectItem(item);
              }}
              aria-label={`Inspect ${item.title} — ₹${item.price}`}
              className="group absolute left-0 top-0 overflow-hidden bg-[#24130B] text-left will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B98C]"
            >
              {isFailed ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#3C2214] via-[#24130B] to-[#120805] p-4 text-center text-[#F6EFE5]">
                  <Sparkles className="mb-2 h-6 w-6 text-[#D9B98C]" aria-hidden="true" />
                  <span className="font-display text-base font-medium leading-tight">
                    {item.title}
                  </span>
                </div>
              ) : (
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={() => markImageFailed(item.id)}
                  className="pointer-events-none h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{
                    objectPosition: item.objectPosition,
                    transform: item.imageScale ? `scale(${item.imageScale})` : undefined,
                  }}
                />
              )}

              {/* Sweeping warm spotlight specular glint */}
              <span
                ref={(el) => {
                  glintRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-screen"
              />

              {/* Subtle 3D curved depth shading */}
              <span
                ref={(el) => {
                  shadeRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              />

              {/* Soft inner warm hairline bevel */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 border border-[#D9B98C]/20"
              />

              {/* Measured bottom caption scrim */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120805]/92 via-[#120805]/22 to-transparent transition-opacity duration-300"
              />

              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-2.5 text-[#FBF7F1] sm:p-3.5">
                <span className="text-[10px] font-medium tracking-wide text-[#D9B98C] sm:text-[11px]">
                  {item.category}
                </span>
                <span className="font-display text-[13px] font-semibold leading-tight text-[#FBF7F1] sm:text-[15px]">
                  {item.title}
                </span>
                <span className="mt-1 flex items-center justify-between text-[10px] text-[#E8D9C5]/85 sm:text-[11px]">
                  <span className="tabular-nums font-medium">₹{item.price}</span>
                  <span className="text-[#D9B98C] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    Inspect
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Quiet playback controls in dark bronze */}
      <div className="mt-2.5 flex items-center justify-center gap-2.5 text-[#D9B98C]">
        <button
          type="button"
          onClick={() => nudgeBy(-440)}
          aria-label="Scroll ribbon left"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B98C]/25 bg-[#1B0E08]/75 text-[#E8D9C5] backdrop-blur-sm transition-colors hover:border-[#D9B98C]/55 hover:bg-[#3C2214] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B98C]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={isPaused ? 'Resume 3D ribbon rotation' : 'Pause 3D ribbon rotation'}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D9B98C]/25 bg-[#1B0E08]/75 px-4 text-xs font-medium text-[#E8D9C5] backdrop-blur-sm transition-colors hover:border-[#D9B98C]/55 hover:bg-[#3C2214] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B98C] whitespace-nowrap"
        >
          {isPaused ? (
            <>
              <Play className="h-3 w-3 fill-current text-[#D9B98C]" aria-hidden="true" />
              Play
            </>
          ) : (
            <>
              <Pause className="h-3 w-3 fill-current text-[#D9B98C]" aria-hidden="true" />
              Pause
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => nudgeBy(440)}
          aria-label="Scroll ribbon right"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B98C]/25 bg-[#1B0E08]/75 text-[#E8D9C5] backdrop-blur-sm transition-colors hover:border-[#D9B98C]/55 hover:bg-[#3C2214] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B98C]"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
