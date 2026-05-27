import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { PortfolioItem } from '../data/data';
import { projects } from '../data/data';
import { useModalDispatch } from '../context/ModalContext';

// ─── Icons ────────────────────────────────────────────────────────────────────
function GithubIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="w-3.5 h-3.5 opacity-30 group-hover:opacity-100 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-white/60"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  );
}

// ─── Link Icons with tooltip ──────────────────────────────────────────────────
function LinkIcons({ item }: { item: PortfolioItem }) {
  if (!item.links || item.links.length === 0) return null;

  const iconColor: Record<string, string> = {
    github: '#ffffff',
    website: item.accent,
    youtube: '#ff0000',
  };

  return (
    <div className="flex items-center gap-1.5">
      {item.links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          onClick={(e) => e.stopPropagation()}
          target="_blank"
          rel="noopener noreferrer"
          className="relative group/link flex items-center justify-center w-7 h-7 rounded-lg transition-all duration-200 hover:scale-110"
          style={{ background: 'rgba(255,255,255,0.07)', color: iconColor[link.type] ?? '#ffffff' }}
          aria-label={link.label}
        >
          {link.type === 'github' && <GithubIcon />}
          {link.type === 'website' && <ExternalLinkIcon />}
          {link.type === 'youtube' && <YoutubeIcon />}

          {/* Tooltip */}
          <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-[10px] font-mono whitespace-nowrap rounded bg-black/90 text-white/80 opacity-0 group-hover/link:opacity-100 transition-opacity duration-150 z-50">
            {link.label}
            <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black/90" />
          </span>
        </a>
      ))}
    </div>
  );
}

// ─── Individual Card ──────────────────────────────────────────────────────────
const ProjectCard = memo(function ProjectCard({
  item,
  className = '',
  delay = 0,
  featured = false,
}: {
  item: PortfolioItem;
  className?: string;
  delay?: number;
  featured?: boolean;
}) {
  const { open } = useModalDispatch();
  const isTeam = item.category === 'team-project';

  return (
    <motion.button
      data-cursor
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.18, ease: 'easeOut' } }}
      onClick={() => open(item.id)}
      className={`group relative overflow-hidden rounded-2xl text-left ${className}`}
      style={{ background: 'rgba(255,255,255,0.03)', cursor: 'pointer' }}
    >
      <div className="relative z-10 p-6 h-full flex flex-col">
        {featured ? (
          /* ── Featured (wide) layout ── */
          <div className="flex gap-8 h-full">
            {/* Left */}
            <div className="flex-1 flex flex-col min-w-0">
              {item.award && (
                <span
                  className="inline-block self-start font-mono text-[10px] font-bold px-2 py-0.5 rounded mb-3 text-white/60"
                  style={{ background: 'rgba(255,255,255,0.07)' }}
                >
                  🏆 {item.award}
                </span>
              )}
              <h3 className="text-2xl font-black leading-tight mb-1 text-white/90">
                {item.title}
              </h3>
              <p className="text-white/45 text-xs mb-3">{item.subtitle}</p>

              <p className="text-base text-white/70 leading-relaxed">
                {item.description}
              </p>

              {item.bullets && item.bullets.length > 0 && (
                <ul className="mt-3 space-y-2 flex-1">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-white/55">
                      <span
                        className="mt-[5px] shrink-0 w-1.5 h-1.5 rounded-full"
                        style={{ background: item.accent }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex items-center gap-3 flex-wrap">
                {item.period && (
                  <span className="font-mono text-[10px] text-white/35">{item.period}</span>
                )}
                <LinkIcons item={item} />
              </div>
            </div>

            {/* Right: TEAM/SOLO + tags + arrow */}
            <div className="flex flex-col justify-between items-end shrink-0 w-36">
              <span
                className="font-mono text-[10px] px-2 py-0.5 rounded text-white/55"
                style={{ background: 'rgba(255,255,255,0.07)' }}
              >
                {isTeam ? 'TEAM' : 'SOLO'}
              </span>

              <div className="flex flex-col items-end gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] px-2.5 py-1 rounded text-white/50"
                    style={{ background: 'rgba(255,255,255,0.05)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <ArrowIcon />
            </div>
          </div>
        ) : (
          /* ── Standard layout ── */
          <>
            {/* Header */}
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                {item.award && (
                  <span
                    className="inline-block font-mono text-[10px] font-bold px-2 py-0.5 rounded mb-2 text-white/60"
                    style={{ background: 'rgba(255,255,255,0.07)' }}
                  >
                    🏆 {item.award}
                  </span>
                )}
                <h3 className="text-lg font-black leading-tight text-white/90">
                  {item.title}
                </h3>
                <p className="text-white/45 text-xs mt-0.5">{item.subtitle}</p>
              </div>
              <span
                className="font-mono text-[10px] px-2 py-0.5 rounded text-white/55 shrink-0"
                style={{ background: 'rgba(255,255,255,0.07)' }}
              >
                {isTeam ? 'TEAM' : 'SOLO'}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-white/70 leading-relaxed">{item.description}</p>

            {/* Bullets */}
            {item.bullets && item.bullets.length > 0 && (
              <ul className="mt-2.5 space-y-1.5 flex-1">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-white/55">
                    <span
                      className="mt-[5px] shrink-0 w-1 h-1 rounded-full"
                      style={{ background: item.accent }}
                    />
                    {b}
                  </li>
                ))}
              </ul>
            )}

            {/* Footer */}
            <div className="mt-auto pt-3 flex items-end justify-between gap-2">
              <div className="flex flex-col gap-2">
                <LinkIcons item={item} />
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-0.5 rounded text-white/50"
                      style={{ background: 'rgba(255,255,255,0.05)' }}
                    >
                      {tag}
                    </span>
                  ))}
                  {item.tags.length > 3 && (
                    <span className="font-mono text-[10px] text-white/35">
                      +{item.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {item.period && (
                  <span className="font-mono text-[10px] text-white/35">{item.period}</span>
                )}
                <ArrowIcon />
              </div>
            </div>
          </>
        )}
      </div>
    </motion.button>
  );
});

// ─── Bento Grid Layout ────────────────────────────────────────────────────────
export function BentoGrid() {
  const teamProjects = useMemo(() => projects.filter((p) => p.category === 'team-project'), []);
  const soloProjects = useMemo(() => projects.filter((p) => p.category === 'solo-project'), []);

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            <span className="font-mono font-normal text-accent-cyan mr-3">04</span>프로젝트
          </h2>
        </motion.div>

        {/* ── 팀 프로젝트 ── */}
        <div className="mb-6">
          <p className="font-mono text-xs text-white/40 tracking-widest mb-5 uppercase">
            Team Projects
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ProjectCard
              item={teamProjects[0]}
              className="md:col-span-2 min-h-[220px]"
              delay={0}
              featured
            />
            <div className="grid grid-cols-1 gap-4">
              <ProjectCard item={teamProjects[1]} delay={0.06} />
              <ProjectCard item={teamProjects[2]} delay={0.12} />
            </div>
          </div>
        </div>

        {/* ── 개인 / 출시 프로젝트 ── */}
        <div>
          <p className="font-mono text-xs text-white/40 tracking-widest mb-5 uppercase">
            Solo &amp; Released Projects
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <ProjectCard
              item={soloProjects[0]}
              className="md:col-span-1 min-h-[180px]"
              delay={0.08}
            />
            <ProjectCard item={soloProjects[1]} delay={0.12} />
            <ProjectCard item={soloProjects[2]} delay={0.16} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ProjectCard item={soloProjects[3]} delay={0.1} />
            <ProjectCard item={soloProjects[4]} delay={0.14} />
            <ProjectCard
              item={soloProjects[5]}
              className="md:col-span-1"
              delay={0.18}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
