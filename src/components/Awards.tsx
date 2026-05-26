import { motion } from 'framer-motion';
import { awards } from '../data/data';
import { useModal } from '../context/ModalContext';

const AWARD_EMOJI: Record<string, string> = {
  '대상': '🥇',
  '동상': '🥉',
  '우수상': '🏅',
};

export function Awards() {
  const { open } = useModal();

  return (
    <section id="awards" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-8"
        >
          <p className="font-mono text-xs text-accent-cyan tracking-[0.3em] mb-3">
            03 / AWARDS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            수상 내역
          </h2>
        </motion.div>

        <div className="relative">
          {/* Right fade — indicates horizontal scroll on mobile */}
          <div
            className="absolute right-0 top-0 bottom-1 w-16 pointer-events-none z-10 md:hidden"
            style={{
              background: 'linear-gradient(to left, rgba(2,6,23,1), transparent)',
            }}
          />
        <div className="flex gap-3 overflow-x-auto pb-1">
          {awards.map((award, i) => (
            <motion.button
              key={award.id}
              data-cursor
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -3, scale: 1.02 }}
              onClick={() => {
                const modalId = award.id.includes('CodiN_award')
                  ? '01_CodiN'
                  : award.id.includes('한걸음_award')
                  ? '02_한걸음'
                  : award.id.includes('코드페스티벌')
                  ? '17_해커톤기타활동'
                  : award.id;
                open(modalId);
              }}
              className="flex-1 min-w-[180px] text-left group relative overflow-hidden rounded-xl p-4 cursor-pointer transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              {/* Top row: emoji + badge + year */}
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-lg">
                  {AWARD_EMOJI[award.title] ?? '🏆'}
                </span>
                <span
                  className="font-mono text-xs font-bold tracking-wider px-2 py-0.5 rounded-full text-white/70"
                  style={{ background: 'rgba(255,255,255,0.07)' }}
                >
                  {award.title}
                </span>
                <span className="ml-auto font-mono text-[10px] text-white/30">
                  {award.period}
                </span>
              </div>

              <h3 className="text-xs font-semibold text-white/85 leading-snug mb-2.5">
                {award.subtitle}
              </h3>

              {/* Tags */}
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
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
