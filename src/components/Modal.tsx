import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { useModal } from '../context/ModalContext';
import { ModalContentRenderer } from './ModalContentRenderer';

export function Modal() {
  const { activeId, close } = useModal();
  const scrollRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // ESC key to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  // Reset scroll when modal changes
  useEffect(() => {
    setScrollProgress(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [activeId]);

  // Lenis smooth scroll for modal content
  useEffect(() => {
    if (!activeId) return;

    const el = scrollRef.current;
    if (!el) return;

    const lenis = new Lenis({
      wrapper: el,
      content: el.firstElementChild as HTMLElement,
      duration: 1.2,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.2,
      touchMultiplier: 1.5,
      overscroll: false,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ({ progress }: { progress: number }) => {
      setScrollProgress(progress);
    });

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [activeId]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (lenisRef.current || !el) return;
    const max = el.scrollHeight - el.clientHeight;
    setScrollProgress(max > 0 ? Math.min(el.scrollTop / max, 1) : 0);
  };

  // Render modal as a portal to `document.body` so fixed positioning is always
  // relative to the viewport (avoids ancestor transform issues).
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {activeId && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={close}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md"
          />

          {/* Panel wrapper — use flex centering to avoid transform conflicts with Framer Motion */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center px-4">
            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[1100px] md:w-[900px] lg:w-[1100px] max-h-[92vh] flex flex-col rounded-2xl overflow-hidden"
              style={{
                background:
                  'linear-gradient(135deg, rgba(14,14,28,0.97) 0%, rgba(10,10,20,0.98) 100%)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow:
                  '0 8px 30px rgba(2,6,23,0.6), 0 0 0 1px rgba(0,229,255,0.04)',
              }}
          >
            {/* Header bar */}
            <div
              className="shrink-0 flex items-center justify-between px-7 py-5"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="flex items-center gap-3">
                {/* Traffic lights — red is functional */}
                <button
                  onClick={close}
                  data-cursor
                  aria-label="닫기"
                  className="w-3 h-3 rounded-full bg-red-500/70 hover:bg-red-500 transition-colors duration-150"
                />
                <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
                <span className="w-3 h-3 rounded-full bg-green-400/70" />
              </div>
              <button
                onClick={close}
                data-cursor
                className="text-white/30 hover:text-white transition-colors duration-200"
                aria-label="닫기"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Scroll progress bar */}
            <div className="shrink-0 h-[2px]" style={{ background: 'rgba(255,255,255,0.04)' }}>
              <div
                style={{
                  width: `${scrollProgress * 100}%`,
                  height: '100%',
                  background: 'linear-gradient(to right, #00e5ff, #8b5cf6)',
                  transition: 'width 120ms linear',
                }}
              />
            </div>

            {/* Scrollable content */}
            <div className="flex-1 relative min-h-0">
              {/* Top fade when scrolled */}
              {scrollProgress > 0 && (
                <div
                  className="absolute top-0 inset-x-0 h-6 pointer-events-none"
                  style={{ background: 'linear-gradient(to bottom, rgba(10,10,20,0.9), transparent)' }}
                />
              )}

              <div
                ref={scrollRef}
                onScroll={handleScroll}
                data-lenis-prevent
                className="overflow-hidden"
                style={{
                  maxHeight: 'calc(92vh - 140px)',
                }}
              >
                <div className="px-8 pb-14 pt-8" style={{ paddingBottom: 'calc(3.5rem + env(safe-area-inset-bottom))' }}>
                  <ModalContentRenderer id={activeId} />
                </div>
              </div>
              {/* Bottom fade hint */}
                <div
                  className="absolute bottom-0 inset-x-0 h-20 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,20,0.96), transparent)' }}
                />
                </div>
              </motion.div>
            </div>
          </>
      )}
    </AnimatePresence>,
    document.body
  );
}

// ─── Utility sub-components for ModalContentRenderer ─────────────────────────
// (import and use these inside ModalContentRenderer.tsx)

export function MSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-8">
      <h3 className="text-base font-bold text-white/90 mb-3 flex items-center gap-2">
        <span
          className="inline-block w-1 h-4 rounded-full"
          style={{ background: '#00e5ff' }}
        />
        {title}
      </h3>
      <div className="text-base text-white/75 leading-relaxed space-y-3">
        {children}
      </div>
    </div>
  );
}

export function MTag({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-block font-mono text-xs px-3 py-1 rounded mr-2 mb-2"
      style={{
        background: 'rgba(0,229,255,0.06)',
        border: '1px solid rgba(0,229,255,0.14)',
        color: 'rgba(0,229,255,0.95)',
      }}
    >
      {children}
    </span>
  );
}

export function MCode({ children, lang }: { children: ReactNode; lang?: string }) {
  return (
    <div
      className="my-4 rounded-lg overflow-hidden"
      style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.25)' }}
    >
      {/* Code block header */}
      <div
        className="flex items-center gap-2 px-4 py-2"
        style={{
          background: 'rgba(255,255,255,0.03)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <span className="w-2 h-2 rounded-full bg-red-500/40" />
        <span className="w-2 h-2 rounded-full bg-yellow-400/40" />
        <span className="w-2 h-2 rounded-full bg-green-400/40" />
        {lang && (
          <span className="ml-auto font-mono text-[10px] text-white/20">{lang}</span>
        )}
      </div>
      <pre
        className="font-mono text-sm leading-relaxed overflow-x-auto p-4"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))',
          color: 'rgba(0,229,255,0.9)',
        }}
      >
        {children}
      </pre>
    </div>
  );
}

export function MImage({ src, alt, caption }: { src: string; alt?: string; caption?: string }) {
  return (
    <div className="my-6">
      <img
        src={src}
        alt={alt || ''}
        className="w-full max-h-[60vh] object-contain rounded-lg border-[1px]"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      />
      {caption && (
        <p className="text-center text-white/35 text-xs mt-2 italic">{caption}</p>
      )}
    </div>
  );
}

export function MImageRow({ images }: { images: { src: string; alt?: string; caption?: string }[] }) {
  const cols = images.length === 2 ? 'grid-cols-2' : images.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
  return (
    <div className={`my-6 grid ${cols} gap-3`}>
      {images.map((img, i) => (
        <div key={i}>
          <img
            src={img.src}
            alt={img.alt || ''}
            className="w-full rounded-lg border-[1px] object-cover"
            style={{ borderColor: 'rgba(255,255,255,0.06)', maxHeight: '280px', objectFit: 'cover' }}
          />
          {img.caption && (
            <p className="text-center text-white/35 text-xs mt-1 italic">{img.caption}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export function MTable({
  rows,
}: {
  rows: [string, string][];
}) {
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm" style={{ borderCollapse: 'separate', borderSpacing: 0 }}>
        <tbody>
          {rows.map(([k, v], i) => (
            <tr
              key={i}
              className={i % 2 === 0 ? 'bg-white/[0.02]' : ''}
            >
              <td
                className="font-mono text-sm py-3 pr-4 w-40 whitespace-nowrap"
                style={{ color: 'rgba(0,229,255,0.65)', fontWeight: 600 }}
              >
                {k}
              </td>
              <td className="text-white/75 py-3 text-sm">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function MQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote
      className="my-4 pl-5 pr-4 py-3 italic text-white/65 rounded-r-lg text-sm leading-relaxed"
      style={{
        borderLeft: '2px solid rgba(0,229,255,0.5)',
        background: 'rgba(0,229,255,0.04)',
      }}
    >
      {children}
    </blockquote>
  );
}

export function MBadge({
  children,
  accent = '#8b5cf6',
}: {
  children: ReactNode;
  accent?: string;
}) {
  return (
    <span
      className="inline-block font-bold text-sm px-3 py-1 rounded-full mr-2"
      style={{ background: `${accent}18`, color: accent, border: `1px solid ${accent}30` }}
    >
      {children}
    </span>
  );
}
