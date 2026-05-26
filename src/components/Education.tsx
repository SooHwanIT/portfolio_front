import { motion } from 'framer-motion';
import { educationMentoring } from '../data/data';
import { useModal } from '../context/ModalContext';

export function Education() {
  const { open } = useModal();

  return (
    <section id="education" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="font-mono text-xs text-accent-cyan tracking-[0.3em] mb-3">
            06 / EDUCATION & MENTORING
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">교육 & 멘토링</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educationMentoring.map((item, i) => (
            <motion.button
              key={item.id}
              data-cursor
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => open(item.id)}
              className="group relative overflow-hidden rounded-2xl p-6 text-left transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(10,10,20,0.9) 100%)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              {/* Top gradient accent */}
              <div
                className="absolute top-0 inset-x-0 h-0.5 opacity-40 group-hover:opacity-80 transition-opacity"
                style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.2), transparent 70%)' }}
              />

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{
                  background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.04), transparent 70%)',
                }}
              />

              <div className="relative z-10">
                {/* Icon placeholder */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-lg"
                  style={{ background: `${item.accent}15` }}
                >
                  {item.category === 'education' && i === 0 && '🏫'}
                  {item.category === 'education' && i === 1 && '🎓'}
                  {item.category === 'education' && i === 2 && '📢'}
                </div>

                <h3
                  className="text-base font-black mb-1 text-white/90"
                >
                  {item.title}
                </h3>
                <p className="text-white/40 text-xs mb-3">{item.subtitle}</p>

                {item.period && (
                  <p className="font-mono text-xs text-white/25 mb-3">{item.period}</p>
                )}

                <p className="text-sm text-white/55 leading-relaxed">{item.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-0.5 rounded text-white/30"
                      style={{ background: 'rgba(255,255,255,0.04)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Arrow */}
              <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <svg
                  className="w-4 h-4 text-white/50"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
