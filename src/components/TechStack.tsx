import { motion } from 'framer-motion';
import { techStacks } from '../data/data';

export function TechStack() {
  return (
    <section id="stack" className="py-32 px-6">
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
            02 / TECH STACK
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            기술 스택
          </h2>
        </motion.div>

        {/* Stack Groups */}
        <div className="space-y-10">
          {techStacks.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: gi * 0.08 }}
              className="flex flex-col sm:flex-row sm:items-start gap-4"
            >
              {/* Label */}
              <div className="sm:w-36 shrink-0">
                <span className="font-mono text-xs font-semibold tracking-widest text-white/40">
                  {group.label.toUpperCase()}
                </span>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-3">
                {group.items.map((item, ii) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: gi * 0.08 + ii * 0.04 }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="relative font-mono text-sm px-4 py-2 rounded-lg cursor-default select-none text-white/75"
                    style={{ background: 'rgba(255,255,255,0.05)' }}
                  >
                    {/* Accent dot */}
                    <span
                      className="absolute top-1.5 right-1.5 w-1 h-1 rounded-full opacity-60"
                      style={{ background: group.accent }}
                    />
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
