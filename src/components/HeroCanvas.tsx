import { useEffect, useRef } from 'react';

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let currentX = 0.5;
    let currentY = 0.5;
    let frameId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;

      ctx.clearRect(0, 0, w, h);

      const shiftX = (currentX - 0.5) * 28;
      const shiftY = (currentY - 0.5) * 18;

      const glow = ctx.createRadialGradient(
        w * 0.72 + shiftX,
        h * 0.24 + shiftY,
        20,
        w * 0.72 + shiftX,
        h * 0.24 + shiftY,
        Math.max(w, h) * 0.68,
      );
      glow.addColorStop(0, 'rgba(212, 180, 123, 0.16)');
      glow.addColorStop(0.42, 'rgba(42, 72, 58, 0.22)');
      glow.addColorStop(1, 'rgba(19, 34, 28, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const lowerGlow = ctx.createRadialGradient(
        w * 0.22 - shiftX * 0.6,
        h * 0.88 - shiftY * 0.5,
        10,
        w * 0.22 - shiftX * 0.6,
        h * 0.88 - shiftY * 0.5,
        Math.max(w, h) * 0.55,
      );
      lowerGlow.addColorStop(0, 'rgba(212, 180, 123, 0.1)');
      lowerGlow.addColorStop(1, 'rgba(19, 34, 28, 0)');
      ctx.fillStyle = lowerGlow;
      ctx.fillRect(0, 0, w, h);

      const horizonY = h * 0.78;
      ctx.strokeStyle = 'rgba(212, 180, 123, 0.24)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(w, horizonY);
      ctx.stroke();

      const archCount = w < 640 ? 3 : 5;
      const span = Math.min(w * 0.88, 1200);
      const startX = (w - span) / 2 + shiftX * 0.35;
      const archW = span / archCount;
      const archRadius = archW * 0.42;
      const springY = horizonY - Math.min(h * 0.17, 136);

      ctx.strokeStyle = 'rgba(212, 180, 123, 0.2)';
      ctx.lineWidth = 1;
      for (let i = 0; i < archCount; i++) {
        const cx = startX + archW * i + archW / 2;
        ctx.beginPath();
        ctx.moveTo(cx - archRadius, horizonY);
        ctx.lineTo(cx - archRadius, springY);
        ctx.arc(cx, springY, archRadius, Math.PI, 0, false);
        ctx.lineTo(cx + archRadius, horizonY);
        ctx.stroke();
      }

      const cxOrbit = w * 0.78 + shiftX * 0.8;
      const cyOrbit = h * 0.34 + shiftY * 0.8;
      const outerR = Math.min(w, h) * 0.33;

      ctx.strokeStyle = 'rgba(212, 180, 123, 0.2)';
      ctx.beginPath();
      ctx.arc(cxOrbit, cyOrbit, outerR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(245, 242, 235, 0.11)';
      ctx.beginPath();
      ctx.arc(cxOrbit, cyOrbit, outerR * 0.68, 0, Math.PI * 2);
      ctx.stroke();
    };

    const tick = () => {
      currentX += (pointerX - currentX) * 0.06;
      currentY += (pointerY - currentY) * 0.06;
      draw();
      if (Math.abs(pointerX - currentX) > 0.001 || Math.abs(pointerY - currentY) > 0.001) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        frameId = 0;
      }
    };

    const handleMove = (event: PointerEvent) => {
      if (reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      pointerY = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      if (!frameId) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handleMove, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
