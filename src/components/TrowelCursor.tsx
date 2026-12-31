import React, { useEffect, useRef } from 'react';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export const TrowelCursor: React.FC = () => {
  const trowelRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Only activate on fine pointer devices (desktop/laptop mice & trackpads)
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastX = -100;
    let velocityTilt = 0;
    let isHovering = false;
    let isClicking = false;
    let isVisible = false;

    const sparks: Spark[] = [];
    const sparkColors = ['#FEBF03', '#0B2D86', '#1EA1F2', '#CBD5E1'];

    const spawnSparks = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 1.6 + Math.random() * 2.8;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          size: 2.5 + Math.random() * 3,
          alpha: 1,
          color: sparkColors[i % sparkColors.length],
        });
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      isVisible = true;
      const dx = e.clientX - lastX;
      lastX = mouseX;
      mouseX = e.clientX;
      mouseY = e.clientY;
      velocityTilt = Math.max(-22, Math.min(22, dx * 0.9));

      const target = e.target as HTMLElement | null;
      isHovering = Boolean(
        target?.closest('a, button, select, input, textarea, [role="button"], canvas')
      );
    };

    const onMouseDown = (e: MouseEvent) => {
      isClicking = true;
      spawnSparks(e.clientX, e.clientY, 8);
    };

    const onMouseUp = () => {
      isClicking = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);

    let rafId = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);

      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      velocityTilt *= 0.85;

      if (trowelRef.current) {
        if (!isVisible) {
          trowelRef.current.style.opacity = '0';
        } else {
          trowelRef.current.style.opacity = '1';
          const scale = isClicking ? 0.84 : isHovering ? 1.15 : 1;
          const baseTilt = isClicking ? -24 : isHovering ? -10 : 0;
          trowelRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) rotate(${
            baseTilt + velocityTilt
          }deg) scale(${scale})`;
        }
      }

      if (ringRef.current) {
        if (!isVisible) {
          ringRef.current.style.opacity = '0';
        } else {
          ringRef.current.style.opacity = isHovering ? '0.9' : '0.45';
          const ringScale = isClicking ? 0.7 : isHovering ? 1.45 : 1;
          ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${
            ringY - 18
          }px, 0) scale(${ringScale})`;
          ringRef.current.style.borderColor = isHovering ? '#FEBF03' : '#1EA1F2';
        }
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.vy += 0.14;
          s.x += s.vx;
          s.y += s.vy;
          s.alpha -= 0.038;
          if (s.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.color;
          ctx.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);
        }
        ctx.globalAlpha = 1;
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998] hidden md:block"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border-2 border-brand-sky pointer-events-none z-[9998] transition-opacity duration-150 hidden md:block"
        style={{ opacity: 0 }}
      />
      <div
        ref={trowelRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] origin-top-left transition-opacity duration-150 hidden md:block"
        style={{ opacity: 0 }}
      >
        <svg width="34" height="34" viewBox="0 0 32 32" className="drop-shadow-md">
          <defs>
            <linearGradient id="trowelBladeLive" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F1F5F9" />
              <stop offset="55%" stopColor="#CFDCE9" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
            <linearGradient id="trowelHandleLive" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEBF03" />
              <stop offset="100%" stopColor="#E59819" />
            </linearGradient>
          </defs>
          <path
            d="M2.5 2.5 C10 2.5 18.5 7.5 19.5 13.5 C20 16.5 17 19.5 14 19.5 C7.8 18.5 2.5 10.5 2.5 2.5 Z"
            fill="url(#trowelBladeLive)"
            stroke="#0B2D86"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M3.4 3.4 C9.5 4.4 15.5 8.5 16.5 13.8 C14 12.2 8.5 7.8 3.4 3.4 Z"
            fill="#FFFFFF"
            opacity="0.7"
          />
          <path d="M16.5 16.5 L21 21" stroke="#64748B" strokeWidth="2.8" strokeLinecap="round" />
          <path
            d="M20.2 20.2 L28.2 28.2"
            stroke="url(#trowelHandleLive)"
            strokeWidth="5.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  );
};
