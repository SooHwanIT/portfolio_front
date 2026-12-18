import { Fragment } from 'react';

/** 글 속 **강조** 부분을 강조색으로 보여 준다. 표시는 data.ts 문장 안에 ** 로 적는다. */
export function Hl({ t }: { t: string }) {
  const parts = t.split(/\*\*(.+?)\*\*/g);
  return <>{parts.map((s, i) => (i % 2 ? <b key={i} className="hl">{s}</b> : <Fragment key={i}>{s}</Fragment>))}</>;
}

/** 강조 표시(**)를 뺀 맨 글 — alt 글 · 키(key) 등에 쓴다 */
export const plain = (t: string) => t.replace(/\*\*/g, '');
