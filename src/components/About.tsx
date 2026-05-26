import { motion } from 'framer-motion';
import { profile } from '../data/data';

export function About() {
  const contactItems = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'Tel', value: profile.tel, href: `tel:${profile.tel.replace(/-/g, '')}` },
    { label: 'Location', value: profile.location, href: null },
  ];

  return (
    <section id="about" className="py-32 px-6">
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
            01 / ABOUT
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">소개</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Tagline + description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="text-2xl md:text-3xl font-bold leading-relaxed mb-8"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.5) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              "{profile.tagline}"
            </p>

            <p className="text-white/50 leading-loose text-base">
              프론트엔드 개발에서 시작해 AI 통합, 블록체인 연구까지 넓혀온 인천대학교
              컴퓨터공학부 재학생입니다. 사용자에게 닿는 인터페이스를 만드는 것에 집중하면서도,
              그 뒤를 받치는 기술의 원리를 이해하려 노력합니다.
            </p>
          </motion.div>

          {/* Right: Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-4"
          >
            {/* Education */}
            <div
              className="rounded-2xl p-5"
              style={{
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <p className="font-mono text-xs text-accent-cyan tracking-widest mb-3 uppercase">
                Education
              </p>
              <div className="space-y-3">
                {profile.education.map((edu) => (
                  <div key={edu.school} className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white/85">{edu.school}</p>
                      <p className="text-xs text-white/35 mt-0.5">
                        {edu.status}
                        {'gpa' in edu && edu.gpa ? ` · GPA ${edu.gpa}` : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div
              className="rounded-2xl p-5"
              style={{
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <p className="font-mono text-xs text-accent-cyan tracking-widest mb-3 uppercase">
                Contact
              </p>
              <div className="space-y-2">
                {contactItems.map((c) =>
                  c.href ? (
                    <a
                      key={c.label}
                      href={c.href}
                      data-cursor
                      className="flex items-center gap-3 group"
                    >
                      <span className="font-mono text-xs text-white/30 w-16">{c.label}</span>
                      <span className="text-sm text-white/60 group-hover:text-white transition-colors">
                        {c.value}
                      </span>
                    </a>
                  ) : (
                    <div key={c.label} className="flex items-center gap-3">
                      <span className="font-mono text-xs text-white/30 w-16">{c.label}</span>
                      <span className="text-sm text-white/60">{c.value}</span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
