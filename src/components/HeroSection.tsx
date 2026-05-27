import { lazy, Suspense, useEffect, useState, memo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { profile } from '../data/data';

const AuroraCanvas = lazy(() => import('./AuroraCanvas'));

// ─── Text Reveal ──────────────────────────────────────────────────────────────
const CHARS = '최수환'.split('');

const CharReveal = memo(function CharReveal({
  char,
  delay,
  skipAnim,
}: {
  char: string;
  delay: number;
  skipAnim: boolean;
}) {
  return (
    <motion.span
      initial={skipAnim ? { opacity: 0 } : { opacity: 0, y: 60, rotateX: -90 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={
        skipAnim
          ? { duration: 0.3 }
          : { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }
      }
      className="inline-block"
      style={{ transformOrigin: 'bottom center' }}
    >
      {char}
    </motion.span>
  );
});

// ─── Hero Section ─────────────────────────────────────────────────────────────
export function HeroSection() {
  const [ready, setReady] = useState(false);
  const prefersReducedMotion = useReducedMotion() ?? false;

  // WebGL only on fine-pointer (desktop/mouse) devices without reduced-motion preference
  const showWebGL =
    !prefersReducedMotion &&
    typeof window !== 'undefined' &&
    !window.matchMedia('(pointer: coarse)').matches;

  useEffect(() => {
    const t = setTimeout(() => setReady(true), prefersReducedMotion ? 0 : 200);
    return () => clearTimeout(t);
  }, [prefersReducedMotion]);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const rm = prefersReducedMotion;

  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* ── Background: WebGL aurora (desktop) or static gradient (mobile / reduced-motion) ── */}
      <div className="absolute inset-0 z-0">
        {showWebGL ? (
          // Lazy-loaded so the ~500 KB Three.js chunk is never downloaded on mobile
          <Suspense fallback={null}>
            <AuroraCanvas />
          </Suspense>
        ) : (
          <div
            className="w-full h-full"
            style={{
              background:
                'radial-gradient(ellipse at 30% 50%, rgba(8,15,55,1) 0%, rgba(2,6,23,1) 60%), radial-gradient(ellipse at 70% 30%, rgba(30,10,60,0.6) 0%, transparent 50%)',
            }}
          />
        )}
      </div>

      {/* ── Noise Texture Overlay ── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
          backgroundSize: '200px 200px',
          mixBlendMode: 'overlay',
        }}
      />

      {/* ── Content ── */}
      <AnimatePresence>
        {ready && (
          <div className="relative z-10 text-center px-6 select-none">
            {/* Role label */}
            <motion.p
              initial={rm ? { opacity: 0 } : { opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.35em' }}
              transition={rm ? { duration: 0.3 } : { duration: 1, delay: 0.2 }}
              className="font-mono text-xs md:text-sm text-accent-cyan mb-6 tracking-[0.35em] uppercase"
            >
              {profile.role}
            </motion.p>

            {/* Name — character reveal */}
            <div
              className="text-7xl md:text-9xl lg:text-[11rem] font-black leading-none mb-4 tracking-tighter"
              style={{ perspective: '600px' }}
            >
              {CHARS.map((ch, i) => (
                <CharReveal
                  key={ch + i}
                  char={ch}
                  delay={0.5 + i * 0.12}
                  skipAnim={rm}
                />
              ))}
            </div>

            {/* English name slide-in */}
            <motion.h2
              initial={rm ? { opacity: 0 } : { opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={rm ? { duration: 0.3 } : { duration: 0.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-lg md:text-2xl font-medium text-white/30 tracking-[0.2em] mb-10"
            >
              {profile.nameEn.toUpperCase()}
            </motion.h2>

            {/* Tagline */}
            <motion.p
              initial={rm ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={rm ? { duration: 0.3 } : { duration: 0.8, delay: 1.25 }}
              className="text-sm md:text-base text-white/55 max-w-sm md:max-w-lg mx-auto leading-relaxed mb-12"
            >
              {profile.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={rm ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={rm ? { duration: 0.3 } : { duration: 0.7, delay: 1.45 }}
              className="flex items-center justify-center gap-4"
            >
              <button
                onClick={scrollToAbout}
                data-cursor
                className="group relative px-7 py-3 rounded-full font-mono text-sm font-semibold overflow-hidden transition-all duration-300"
                style={{
                  background: 'rgba(129,140,248,0.1)',
                  border: '1px solid rgba(129,140,248,0.4)',
                  color: '#818cf8',
                }}
              >
                <span className="relative z-10">포트폴리오 보기</span>
                <span
                  className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                  style={{ background: 'rgba(129,140,248,0.18)' }}
                />
              </button>

              <a
                href={`mailto:${profile.email}`}
                data-cursor
                className="px-7 py-3 rounded-full font-mono text-sm font-semibold text-white/50 hover:text-white transition-colors duration-300"
                style={{ border: '1px solid rgba(255,255,255,0.12)' }}
              >
                Contact
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Scroll Hint ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={rm ? { duration: 0.3 } : { delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={rm ? {} : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-12"
          style={{
            background:
              'linear-gradient(to bottom, rgba(129,140,248,0.7), transparent)',
          }}
        />
        <span className="font-mono text-[10px] tracking-[0.3em] text-white/25 uppercase">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
