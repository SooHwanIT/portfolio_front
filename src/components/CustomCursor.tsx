import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Touch / coarse-pointer devices have no custom cursor
function CursorInner() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 300, damping: 28, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 300, damping: 28, mass: 0.5 });

  const isHoveringRef = useRef(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 20);
      cursorY.set(e.clientY - 20);
      dotX.set(e.clientX - 4);
      dotY.set(e.clientY - 4);
    };

    const handleEnter = () => {
      isHoveringRef.current = true;
      if (cursorRef.current) {
        cursorRef.current.style.transform += ' scale(1.8)';
        cursorRef.current.style.mixBlendMode = 'normal';
        cursorRef.current.style.background = 'rgba(0,229,255,0.15)';
        cursorRef.current.style.border = '1px solid rgba(0,229,255,0.6)';
      }
    };

    const handleLeave = () => {
      isHoveringRef.current = false;
      if (cursorRef.current) {
        cursorRef.current.style.background = 'transparent';
        cursorRef.current.style.border = '1.5px solid rgba(255,255,255,0.9)';
        cursorRef.current.style.mixBlendMode = 'difference';
      }
    };

    window.addEventListener('mousemove', moveCursor);

    const interactables = document.querySelectorAll('a, button, [data-cursor]');
    interactables.forEach((el) => {
      el.addEventListener('mouseenter', handleEnter);
      el.addEventListener('mouseleave', handleLeave);
    });

    const observer = new MutationObserver(() => {
      const els = document.querySelectorAll('a, button, [data-cursor]');
      els.forEach((el) => {
        el.removeEventListener('mouseenter', handleEnter);
        el.removeEventListener('mouseleave', handleLeave);
        el.addEventListener('mouseenter', handleEnter);
        el.addEventListener('mouseleave', handleLeave);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      observer.disconnect();
    };
  }, [cursorX, cursorY, dotX, dotY]);

  return (
    <>
      {/* Outer ring */}
      <motion.div
        ref={cursorRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] w-10 h-10 rounded-full border-[1.5px] border-white/90"
        style={{
          x: springX,
          y: springY,
          mixBlendMode: 'difference',
          transition: 'background 0.2s, border 0.2s',
        }}
      />
      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] w-2 h-2 rounded-full bg-white"
        style={{
          x: dotX,
          y: dotY,
          mixBlendMode: 'difference',
        }}
      />
    </>
  );
}

export function CustomCursor() {
  const isFinePointer =
    typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
  if (!isFinePointer) return null;
  return <CursorInner />;
}
