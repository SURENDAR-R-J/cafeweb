import { useEffect, useRef } from 'react';

interface SteamPuff {
  x: number;
  y: number;
  rx: number;
  ry: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

interface GoldenDust {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  twinklePhase: number;
}

/**
 * Volumetric rising coffee steam plumes and drifting golden-hour espresso motes
 * with subtle pointer parallax. Respects prefers-reduced-motion.
 */
export function AmbientCremaCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const puffs: SteamPuff[] = [];
    const motes: GoldenDust[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      const isMobile = width < 768;
      const puffCount = isMobile ? 8 : 14;
      const moteCount = isMobile ? 24 : 52;
      puffs.length = 0;
      motes.length = 0;
      for (let i = 0; i < puffCount; i++) {
        puffs.push({
          x: Math.random() * width,
          y: Math.random() * height,
          rx: (isMobile ? 90 : 120) + Math.random() * (isMobile ? 120 : 190),
          ry: (isMobile ? 70 : 90) + Math.random() * (isMobile ? 90 : 130),
          vx: (Math.random() - 0.5) * 0.14,
          vy: -0.18 - Math.random() * 0.24,
          alpha: 0.028 + Math.random() * 0.042,
          phase: Math.random() * Math.PI * 2,
        });
      }
      for (let i = 0; i < moteCount; i++) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + Math.random() * 1.9,
          vx: 0.05 + (Math.random() - 0.45) * 0.18,
          vy: -0.1 - Math.random() * 0.26,
          alpha: 0.16 + Math.random() * 0.34,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const handleResize = () => {
      const prevWidth = width;
      resize();
      if (Math.abs(width - prevWidth) > 120) {
        seed();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.tx = (e.clientX / Math.max(1, width) - 0.5) * 28;
      pointer.ty = (e.clientY / Math.max(1, height) - 0.5) * 18;
    };

    resize();
    seed();
    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let t = 0;
    const draw = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }
      t += 0.01;
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;

      ctx.clearRect(0, 0, width, height);

      // Soft rising espresso steam plumes
      for (const p of puffs) {
        p.x += p.vx + Math.sin(t + p.phase) * 0.18;
        p.y += p.vy;

        if (p.y < -p.ry * 1.5) {
          p.y = height + p.ry;
          p.x = Math.random() * width;
        }
        if (p.x < -p.rx) p.x = width + p.rx;
        if (p.x > width + p.rx) p.x = -p.rx;

        const px = p.x - pointer.x * 0.45;
        const py = p.y - pointer.y * 0.45;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, p.rx);
        grad.addColorStop(0, `rgba(217, 185, 140, ${p.alpha.toFixed(4)})`);
        grad.addColorStop(0.5, `rgba(156, 98, 57, ${(p.alpha * 0.45).toFixed(4)})`);
        grad.addColorStop(1, 'rgba(18, 8, 5, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(px, py, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp drifting golden-hour coffee dust caught in the beam
      for (const m of motes) {
        m.x += m.vx + Math.sin(t * 1.4 + m.twinklePhase) * 0.08;
        m.y += m.vy;

        if (m.y < -12) {
          m.y = height + 12;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;

        const twinkle = 0.6 + 0.4 * Math.sin(t * 2.2 + m.twinklePhase);
        const mx = m.x - pointer.x;
        const my = m.y - pointer.y;
        const g = ctx.createRadialGradient(mx, my, 0, mx, my, m.r * 2.8);
        g.addColorStop(0, `rgba(246, 224, 188, ${(m.alpha * twinkle).toFixed(3)})`);
        g.addColorStop(0.45, `rgba(201, 138, 84, ${(m.alpha * twinkle * 0.42).toFixed(3)})`);
        g.addColorStop(1, 'rgba(201, 138, 84, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mx, my, m.r * 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2]"
    />
  );
}
