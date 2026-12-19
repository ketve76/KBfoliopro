import React, { useEffect, useRef } from 'react';

/**
 * Precision interactive dot-matrix field for the Hero backdrop.
 * Dots remain whisper-subtle until illuminated gently by pointer proximity,
 * creating a refined 2026 Linear/Stripe tactile canvas without obstructing copy.
 */
const HeroDotField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const spacing = 34;
    const mouse = { x: -9999, y: -9999, active: false };
    let rafId = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= -120 && mouse.x <= width + 120 && mouse.y >= -120 && mouse.y <= height + 120;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const radius = 190;
      const radiusSq = radius * radius;
      time += 0.012;

      for (let y = spacing * 0.5; y < height; y += spacing) {
        // Gentle radial fade near bottom edge
        const verticalFade = Math.max(0, 1 - Math.pow(y / height, 1.8));
        for (let x = spacing * 0.5; x < width; x += spacing) {
          let alpha = (0.09 + 0.03 * Math.sin(time + x * 0.015 + y * 0.015)) * verticalFade;
          let dotSize = 1.05;
          let isLit = false;

          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusSq) {
              const strength = 1 - Math.sqrt(distSq) / radius;
              alpha = Math.min(0.82, alpha + strength * 0.68);
              dotSize = 1.05 + strength * 1.45;
              isLit = true;
            }
          }

          if (alpha < 0.015) continue;
          ctx.beginPath();
          ctx.arc(x, y, dotSize, 0, Math.PI * 2);
          ctx.fillStyle = isLit
            ? `rgba(125, 211, 252, ${alpha.toFixed(3)})`
            : `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none opacity-85"
    />
  );
};

export default HeroDotField;
