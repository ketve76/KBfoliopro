import React, { useEffect, useRef } from 'react';

/**
 * Global ambient micro-effects:
 * 1. Top 2px luminous cyan-to-indigo reading progress bar.
 * 2. Ultra-subtle spring-interpolated cursor aura (desktop fine pointers only).
 */
const AmbientEffects: React.FC = () => {
  const progressRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScroll = () => {
      if (!progressRef.current) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      progressRef.current.style.transform = `scaleX(${progress})`;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    const target = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.25 };
    const current = { x: target.x, y: target.y };
    let visible = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible && auraRef.current) {
        visible = true;
        auraRef.current.style.opacity = '1';
      }
    };

    const onLeave = () => {
      visible = false;
      if (auraRef.current) auraRef.current.style.opacity = '0';
    };

    const loop = () => {
      current.x += (target.x - current.x) * 0.11;
      current.y += (target.y - current.y) * 0.11;
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${current.x - 240}px, ${current.y - 240}px, 0)`;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Top 2px luminous scroll progress indicator */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 inset-x-0 h-[2px] z-[70] pointer-events-none bg-transparent"
      >
        <div
          ref={progressRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-full w-full origin-left bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
        />
      </div>

      {/* Soft cursor aura behind glass surfaces */}
      <div
        ref={auraRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="no-print fixed top-0 left-0 w-[480px] h-[480px] rounded-full pointer-events-none z-0 transition-opacity duration-500 hidden lg:block bg-[radial-gradient(circle,rgba(56,189,248,0.085)_0%,rgba(99,102,241,0.045)_40%,transparent_72%)]"
      />
    </>
  );
};

export default AmbientEffects;
