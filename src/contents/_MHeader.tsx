import type { JSX } from 'react';
import { MBadge, MTag } from '../components/Modal';

export function MHeader({
  title,
  subtitle,
  period,
  award,
  accent: _accent = '#818cf8',
  tags = [],
}: {
  title: string;
  subtitle: string;
  period?: string;
  award?: string;
  accent?: string;
  tags?: string[];
}): JSX.Element {
  return (
    <div className="mb-6 pb-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
        <div>
          {award && <MBadge accent="#f59e0b">{award}</MBadge>}
          <h2 className="text-3xl md:text-4xl font-extrabold mt-2 text-white/95">
            {title}
          </h2>
          <p className="text-white/55 mt-2 text-[15px] max-w-[60ch]">{subtitle}</p>
        </div>
        {period && (
          <span className="font-mono text-xs text-white/30 mt-1 shrink-0">{period}</span>
        )}
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {tags.map((t) => (
            <MTag key={t}>{t}</MTag>
          ))}
        </div>
      )}
    </div>
  );
}
