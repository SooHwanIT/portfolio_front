import { useRef, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

interface Props {
  color: string;
}

export default function SectionGlowPulse({ color }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.2, once: false });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start({
        scale: [0.6, 1.5, 0.6],
        opacity: [0, 0.4, 0],
        transition: {
          duration: 3,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'loop',
        },
      });
    } else {
      controls.stop();
      controls.set({ scale: 0.6, opacity: 0 });
    }
  }, [isInView, controls]);

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none" style={{ zIndex: -1 }}>
      <motion.div
        animate={controls}
        initial={{ scale: 0.6, opacity: 0 }}
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 35%, ${color} 0%, transparent 65%)`,
          willChange: 'transform, opacity',
        }}
      />
    </div>
  );
}
