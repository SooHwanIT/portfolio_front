import './Awards.css';
import { useState } from 'react';
import { AnimatePresence, motion, useTransform } from 'framer-motion';
import { awards } from '../data';
import { useStageTilt } from '../components/stageTilt';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * 03 수상 — 오른쪽: 전체 목록(클릭 선택) · 왼쪽: 선택한 상의 상세
 * 상 이름을 크게 세우는 "기념비" 타이포는 왼쪽 상세의 머리로 유지한다.
 */
export function Awards() {
  const [sel, setSel] = useState(0); // 맨 위(가장 최근 · 1등)부터
  const a = awards[sel];
  const tilt = useStageTilt();
  const wordX = useTransform(tilt.x, [-1, 1], [-6, 6]);
  const listX = useTransform(tilt.x, [-1, 1], [3, -3]);
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="aw">
      {/* ── 왼쪽: 상세 ── */}
      <div className="aw-detail-wrap">
        <AnimatePresence initial={false}>
          <motion.div
            key={a.title}
            className="aw-detail"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.32, ease: EASE, opacity: { duration: 0.2 } }}
          >
            <div className="aw-top">
              <div className="aw-text">
                <div className="eyebrow">
                  {a.year}
                </div>
                <motion.div className={`aw-word${a.prize === '대상' || a.prize === '1등' ? ' top' : ''}`} style={{ x: wordX }}>
                  {a.prize}
                </motion.div>
                <h2 className="aw-title">{a.title}</h2>
                <dl className="aw-meta">
                  {a.host && (
                    <>
                      <dt>주최</dt>
                      <dd>{a.host}</dd>
                    </>
                  )}
                  <dt>{a.role ? '역할' : '비고'}</dt>
                  <dd className={a.role ? 'role' : undefined}>{a.role ?? a.note}</dd>
                </dl>
                <ul className="points aw-desc">
                  {a.desc.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>

              <figure className="aw-fig">
                {a.image ? (
                  <img src={encodeURI(a.image)} alt={a.imageCaption ?? a.title} />
                ) : (
                  <div className="aw-fig-none">
                    <span>NO PHOTO</span>
                    <span>{a.short}</span>
                  </div>
                )}
                <figcaption>{a.image ? a.imageCaption : '사진 없음'} · {a.short} · {a.year}</figcaption>
              </figure>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── 오른쪽: 전체 목록 ── */}
      <motion.div className="aw-list" style={{ x: listX }}>
        <div className="eyebrow">수상 {awards.length}회 · {awards[awards.length - 1].year} – {awards[0].year}</div>
        <ul className="aw-rows">
          {awards.map((it, i) => (
            <li key={it.title}>
              <motion.button
                className={`aw-row${i === sel ? ' on' : ''}${it.prize === '대상' || it.prize === '1등' ? ' grand' : ''}`}
                onClick={() => setSel(i)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4, ease: EASE }}
              >
                <span className="aw-prize">{it.prize}</span>
                <span className="aw-year">{it.year}</span>
                <span className="aw-row-text">
                  {/* 목록은 짧은 이름 한 줄 — 정식 대회명은 왼쪽 상세에 */}
                  <span className="aw-row-title">{it.short}</span>
                  <span className="aw-row-note">{it.note}</span>
                </span>
              </motion.button>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
