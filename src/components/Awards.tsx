import { useRef, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import { awards } from '../data/data';
import { useModalDispatch } from '../context/ModalContext';

const AWARD_EMOJI: Record<string, string> = {
  '대상': '🥇',
  '동상': '🥉',
  '우수상': '🏅',
};

const doubled = [...awards, ...awards];
const ITEM_GAP = 12;

type Award = typeof awards[0];

const AwardCard = memo(function AwardCard({
  award,
  open,
}: {
  award: Award;
  open: (id: string) => void;
}) {
  const modalId = award.id.includes('CodiN_award')
    ? '01_CodiN'
    : award.id.includes('한걸음_award')
    ? '02_한걸음'
    : award.id.includes('코드페스티벌')
    ? '17_해커톤기타활동'
    : award.id;

  return (
    <motion.button
      data-cursor
      whileHover={{ y: -3, scale: 1.02, transition: { duration: 0.15, ease: 'easeOut' } }}
      onClick={() => open(modalId)}
      className="flex-none min-w-[180px] mr-3 text-left group relative overflow-hidden rounded-xl p-4 cursor-pointer transition-all duration-300"
      style={{ background: 'rgba(255,255,255,0.03)' }}
    >
      <div className="flex items-center gap-2 mb-2.5">
        <span className="text-lg">{AWARD_EMOJI[award.title] ?? '🏆'}</span>
        <span
          className="font-mono text-xs font-bold tracking-wider px-2 py-0.5 rounded-full text-white/70"
          style={{ background: 'rgba(255,255,255,0.07)' }}
        >
          {award.title}
        </span>
        <span className="ml-auto font-mono text-[10px] text-white/30">{award.period}</span>
      </div>

      <h3 className="text-xs font-semibold text-white/85 leading-snug mb-2.5">
        {award.subtitle}
      </h3>

      <div className="flex flex-wrap gap-1">
        {award.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[9px] px-1.5 py-0.5 rounded text-white/45"
            style={{ background: 'rgba(255,255,255,0.05)' }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.button>
  );
});

export function Awards() {
  const { open } = useModalDispatch();
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const items = Array.from(track.children) as HTMLElement[];
    let width = 0;
    for (let i = 0; i < awards.length; i++) {
      width += items[i].offsetWidth + ITEM_GAP;
    }
    track.style.setProperty('--marquee-width', `${width}px`);
  }, []);

  return (
    <section id="awards" className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            <span className="font-mono font-normal text-accent-cyan mr-3">03</span>수상 내역
          </h2>
        </motion.div>

        <div className="relative overflow-hidden">
          <div
            className="absolute left-0 top-0 bottom-1 w-16 pointer-events-none z-10"
            style={{ background: 'linear-gradient(to right, rgba(2,6,23,1), transparent)' }}
          />
          <div
            className="absolute right-0 top-0 bottom-1 w-16 pointer-events-none z-10"
            style={{ background: 'linear-gradient(to left, rgba(2,6,23,1), transparent)' }}
          />

          <div ref={trackRef} className="awards-track flex pb-1">
            {doubled.map((award, i) => (
              <AwardCard key={i} award={award} open={open} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
