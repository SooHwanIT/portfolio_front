import { motion } from 'framer-motion';
import { experiences } from '../data/data';
import { useModal } from '../context/ModalContext';

export function Timeline() {
  const { open } = useModal();

  return (
    <section id="experience" className="py-32 px-6">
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
            05 / RESEARCH & EXPERIENCE
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">연구 & 대외활동</h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-4 md:left-8 top-0 bottom-0 w-px"
            style={{
              background:
                'linear-gradient(to bottom, transparent, rgba(0,229,255,0.3) 10%, rgba(0,229,255,0.15) 90%, transparent)',
            }}
          />

          <div className="space-y-6">
            {experiences.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-16 md:pl-24"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-2.5 md:left-6 top-6 w-3 h-3 rounded-full border-2 transition-all duration-300"
                  style={{
                    background: '#00e5ff',
                    borderColor: '#00e5ff',
                    boxShadow: '0 0 12px rgba(0,229,255,0.4)',
                  }}
                />

                {/* Card */}
                <button
                  data-cursor
                  onClick={() => open(item.id)}
                  className="group w-full text-left rounded-2xl p-5 transition-all duration-300 hover:scale-[1.01]"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                >
                  <div className="relative flex flex-col sm:flex-row sm:items-start gap-3">
                    {/* Left */}
                    <div className="flex-1">
                      {/* Category badge */}
                      <span
                        className="inline-block font-mono text-[10px] font-semibold px-2 py-0.5 rounded mb-2 tracking-wider uppercase text-white/55"
                        style={{ background: 'rgba(255,255,255,0.07)' }}
                      >
                        {item.category === 'research' ? 'Research' : 'Activity'}
                      </span>

                      <h3 className="text-base font-bold mb-1 text-white/85">
                        {item.title}
                      </h3>
                      <p className="text-white/40 text-xs mb-2">{item.subtitle}</p>
                      <p className="text-white/65 text-sm leading-relaxed">
                        {item.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] px-2 py-0.5 rounded text-white/45"
                            style={{ background: 'rgba(255,255,255,0.05)' }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right */}
                    <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end gap-3">
                      {item.period && (
                        <span className="font-mono text-xs text-white/35">{item.period}</span>
                      )}
                      <svg
                        className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 group-hover:translate-x-0 text-white/50"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M7 17L17 7M17 7H7M17 7v10" />
                      </svg>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
