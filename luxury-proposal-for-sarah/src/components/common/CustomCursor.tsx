import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });

      // Check if target is clickable
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.tagName === 'INPUT' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button')
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    let animationFrame: number;
    const updateTrail = () => {
      setTrailPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.15,
        y: prev.y + (pos.y - prev.y) * 0.15,
      }));
      animationFrame = requestAnimationFrame(updateTrail);
    };

    animationFrame = requestAnimationFrame(updateTrail);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, [pos.x, pos.y]);

  return (
    <>
      {/* Inner glowing dot */}
      <div
        className="fixed pointer-events-none z-50 w-3 h-3 rounded-full bg-[#f4a261] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_12px_#f4a261] transition-transform duration-75 hidden md:block"
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />
      {/* Outer smooth trail ring */}
      <div
        className={`fixed pointer-events-none z-50 rounded-full border border-[#e8a598]/60 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hidden md:block ${
          isPointer
            ? 'w-12 h-12 bg-[#f4a261]/15 border-[#f4a261] scale-125'
            : 'w-8 h-8 scale-100'
        }`}
        style={{ left: `${trailPos.x}px`, top: `${trailPos.y}px` }}
      />
    </>
  );
};
