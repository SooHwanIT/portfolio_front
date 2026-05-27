import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryPhotos } from '../data/data';

const INTERVAL = 5000;

const CATEGORY_ACCENT: Record<string, string> = {
  '수상':      '#f59e0b',
  '한걸음':    '#f59e0b',
  'Attune':    '#8b5cf6',
  '도서관 QR': '#3b82f6',
  'Relia':     '#a78bfa',
  'Haluta':    '#ec4899',
  'etyvota':   '#f97316',
  'GDG':       '#10b981',
  '멘토링':    '#10b981',
  '학회':      '#00e5ff',
};

const slideVariants = {
  enter: (d: number) => ({ x: d > 0 ? '4%' : '-4%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d > 0 ? '-4%' : '4%', opacity: 0 }),
};

export function PhotoGallery() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dir, setDir] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((idx: number, direction: number) => {
    setDir(direction);
    setCurrent(idx);
  }, []);

  const next = useCallback(() => {
    setDir(1);
    setCurrent((c) => (c + 1) % galleryPhotos.length);
  }, []);

  const prev = useCallback(() => {
    setDir(-1);
    setCurrent((c) => (c - 1 + galleryPhotos.length) % galleryPhotos.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(next, INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, next]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [next, prev]);

  // Preload adjacent images so slide transitions are instant
  useEffect(() => {
    const preload = (src: string) => { new Image().src = src; };
    preload(galleryPhotos[(current + 1) % galleryPhotos.length].src);
    preload(galleryPhotos[(current - 1 + galleryPhotos.length) % galleryPhotos.length].src);
  }, [current]);

  const photo = galleryPhotos[current];
  const accent = CATEGORY_ACCENT[photo.category] ?? '#00e5ff';

  return (
    <section id="gallery" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
           <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            <span className="font-mono font-normal text-accent-cyan mr-3">07</span>포토 갤러리
          </h2>
        </motion.div>

        {/* Slideshow */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(8,8,18,0.95)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Top accent line */}
          <div
            className="absolute top-0 inset-x-0 h-px z-10"
            style={{ background: `linear-gradient(to right, ${accent}, transparent 60%)` }}
          />

          {/* Progress bar */}
          <AnimatePresence>
            {!paused && (
              <motion.div
                key={`prog-${current}`}
                className="absolute top-0 left-0 h-px z-20"
                style={{ background: accent, opacity: 0.7 }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: INTERVAL / 1000, ease: 'linear' }}
              />
            )}
          </AnimatePresence>

          {/* Image area — 16:9 */}
          <div
            className="relative cursor-pointer select-none"
            style={{ paddingBottom: '56.25%' }}
            onClick={next}
            title="클릭하면 다음 사진으로"
          >
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={current}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center"
                style={{ padding: '16px' }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1600}
                  height={900}
                  className="max-w-full max-h-full rounded-lg"
                  style={{ objectFit: 'contain', maxHeight: '100%' }}
                  loading="lazy"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>

            {/* Arrow buttons */}
            <button
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              style={{ background: 'rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.1)' }}
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="이전 사진"
            >
              <svg className="w-4 h-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              style={{ background: 'rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.1)' }}
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="다음 사진"
            >
              <svg className="w-4 h-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Caption bar */}
          <div
            className="px-6 py-4 flex items-center justify-between gap-4"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`cat-${current}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="font-mono text-[10px] px-2 py-0.5 rounded shrink-0"
                  style={{ background: `${accent}18`, color: accent, border: `1px solid ${accent}30` }}
                >
                  {photo.category}
                </motion.span>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.p
                  key={`cap-${current}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25, delay: 0.05 }}
                  className="text-white/55 text-sm truncate"
                >
                  {photo.caption}
                </motion.p>
              </AnimatePresence>
            </div>
            <span className="font-mono text-xs text-white/20 shrink-0">
              {String(current + 1).padStart(2, '0')} / {String(galleryPhotos.length).padStart(2, '0')}
            </span>
          </div>
        </motion.div>

        {/* Dot navigation */}
        <div className="flex justify-center gap-1.5 mt-5 flex-wrap px-4">
          {galleryPhotos.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > current ? 1 : -1)}
              aria-label={`${i + 1}번째 사진`}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? '18px' : '6px',
                height: '6px',
                background: i === current ? accent : 'rgba(255,255,255,0.18)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
