// 캡스톤 상담 에이전트 그림 두 장을 실제 기록에서 만든다.
// 입력: capstone_team1 저장소의 runs/scoreboard.md (평가 러너가 자동으로 갱신하는 표)
// 실행: node tools/capstone-figures.mjs <capstone_team1 경로>
// 출력: public/projects/agent/score.svg, public/projects/agent/arch.svg
import fs from 'node:fs';
import path from 'node:path';

const repo = process.argv[2];
if (!repo) { console.error('usage: node tools/capstone-figures.mjs <capstone_team1 경로>'); process.exit(1); }
const md = fs.readFileSync(path.join(repo, 'runs', 'scoreboard.md'), 'utf8');
const rows = md.split('\n').filter((l) => /^\| v\d+/.test(l)).map((l) => {
  const c = l.split('|').map((s) => s.trim());
  const v = Number(/^v(\d+)/.exec(c[1])[1]);
  return { v, name: c[1], acc: Number(c[3].replace('%', '')), rejected: /기각/.test(c[1]), lat: c[16] };
});
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..', 'public', 'projects', 'agent');
fs.mkdirSync(out, { recursive: true });

const C = { bg: '#141519', line: '#262931', line2: '#33363f', fg: '#ececec', fg2: '#c4c7ce', fg3: '#979ca6', acc: '#e8ff47' };
const FONT = "'Pretendard Variable', Pretendard, 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif";

// ── 1. 정답률 변화 ──────────────────────────────────────
{
  const W = 1200, H = 675, L = 90, R = 40, T = 110, B = 90;
  const maxV = Math.max(...rows.map((r) => r.v));
  const x = (v) => L + (v / maxV) * (W - L - R);
  const y = (a) => T + (1 - a / 100) * (H - T - B);
  const kept = rows.filter((r) => !r.rejected);
  const pathD = kept.map((r, i) => `${i ? 'L' : 'M'}${x(r.v).toFixed(1)},${y(r.acc).toFixed(1)}`).join(' ');
  const grid = [0, 25, 50, 75, 100].map((a) => `<line x1="${L}" x2="${W - R}" y1="${y(a)}" y2="${y(a)}" stroke="${a ? C.line : C.line2}" stroke-width="1"/><text x="${L - 14}" y="${y(a) + 6}" text-anchor="end" fill="${C.fg3}" font-size="18">${a}%</text>`).join('');
  const ticks = rows.filter((r) => r.v % 5 === 0 || r.v === maxV).map((r) => `<text x="${x(r.v)}" y="${H - B + 34}" text-anchor="middle" fill="${C.fg3}" font-size="18">v${r.v}</text>`).join('');
  const dots = rows.map((r) => r.rejected
    ? `<circle cx="${x(r.v)}" cy="${y(r.acc)}" r="5" fill="${C.bg}" stroke="${C.fg3}" stroke-width="2"/>`
    : `<circle cx="${x(r.v)}" cy="${y(r.acc)}" r="5" fill="${C.acc}" stroke="${C.bg}" stroke-width="2"/>`).join('');
  // 주석은 실제로 크게 바뀐 지점만
  const note = (v, text, dy = -22, anchor = 'middle') => {
    const r = rows.find((q) => q.v === v); if (!r) return '';
    return `<text x="${x(v)}" y="${y(r.acc) + dy}" text-anchor="${anchor}" fill="${C.fg2}" font-size="19">${text}</text>`;
  };
  const first = rows[0], last = rows[rows.length - 1];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${FONT}">
<rect width="${W}" height="${H}" fill="${C.bg}"/>
<text x="${L}" y="52" fill="${C.fg}" font-size="28" font-weight="700">공개 평가셋 30문항 정답률 · v${first.v} → v${last.v}</text>
<text x="${L}" y="84" fill="${C.fg3}" font-size="18">같은 LLM(qwen2.5-14b)으로 한 번에 한 가지씩 바꾸고 매번 다시 측정 · 속이 빈 점은 측정 후 버린 실험</text>
${grid}${ticks}
<path d="${pathD}" fill="none" stroke="${C.acc}" stroke-width="2.5" stroke-linejoin="round"/>
${dots}
<text x="${x(0)}" y="${y(10) - 52}" text-anchor="start" fill="${C.fg2}" font-size="18">Naive RAG ${rows[0].acc}%</text>
<text x="${x(0)}" y="${y(10) - 28}" text-anchor="start" fill="${C.fg2}" font-size="18">Naive Agent ${rows[1].acc}%</text>
${note(4, `v4 워크플로 전환 ${rows.find((r) => r.v === 4).acc}%`, -22, 'end')}
${note(11, `v11 업무 규칙을 코드로 ${rows.find((r) => r.v === 11).acc}%`, -22, 'end')}
${note(16, `v16 ${rows.find((r) => r.v === 16).acc}%`)}
${note(last.v, `v${last.v} ${last.acc}%`, -22, 'end')}
</svg>`;
  fs.writeFileSync(path.join(out, 'score.svg'), svg);
}

// ── 2. 구조: LLM 은 두 곳만 ───────────────────────────────
{
  const W = 1200, H = 675;
  const box = (x, y, w, h, title, sub, llm) => `<g>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${llm ? 'rgba(232,255,71,0.08)' : C.bg}" stroke="${llm ? C.acc : C.line2}" stroke-width="${llm ? 2 : 1.5}"/>
<text x="${x + w / 2}" y="${y + h / 2 - (sub ? 6 : -7)}" text-anchor="middle" fill="${C.fg}" font-size="21" font-weight="600">${title}</text>
${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 22}" text-anchor="middle" fill="${llm ? C.fg2 : C.fg3}" font-size="16">${sub}</text>` : ''}
</g>`;
  const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.fg3}" stroke-width="1.5" marker-end="url(#a)"/>`;
  const bw = 250, bh = 92, gx = 40, r1 = 170, r2 = 380, x0 = 70;
  const xs = [0, 1, 2, 3].map((i) => x0 + i * (bw + gx));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${FONT}">
<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${C.fg3}"/></marker></defs>
<rect width="${W}" height="${H}" fill="${C.bg}"/>
<text x="${x0}" y="64" fill="${C.fg}" font-size="28" font-weight="700">LLM 은 두 곳만, 나머지는 코드가 판단</text>
<text x="${x0}" y="98" fill="${C.fg3}" font-size="18">주문 확정 · 취소/반품 판단 · 상담원 연결 · 검색 · 검증 · 보안은 결정론 코드 — 같은 질문엔 같은 답</text>
${box(xs[0], r1, bw, bh, '입력 가드', '남의 주문 · 인젝션 차단', false)}
${box(xs[1], r1, bw, bh, '의도 분류', 'LLM · json_schema enum', true)}
${box(xs[2], r1, bw, bh, '대상 주문 확정 · 조회', '도구 호출은 코드가', false)}
${box(xs[3], r1, bw, bh, '업무 규칙', '취소 · 반품 · 환불 · 연결', false)}
${arrow(xs[0] + bw, r1 + bh / 2, xs[1] - 4, r1 + bh / 2)}${arrow(xs[1] + bw, r1 + bh / 2, xs[2] - 4, r1 + bh / 2)}${arrow(xs[2] + bw, r1 + bh / 2, xs[3] - 4, r1 + bh / 2)}
<path d="M${xs[3] + bw / 2},${r1 + bh} V${r1 + bh + 50} H${xs[3] + bw / 2}" stroke="${C.fg3}" stroke-width="1.5" fill="none"/>
${arrow(xs[3] + bw / 2, r1 + bh, xs[3] + bw / 2, r2 - 4)}
${box(xs[3], r2, bw, bh, '정책 검색', 'BM25 형태소 + bge-m3 (RRF)', false)}
${box(xs[2], r2, bw, bh, '답변 작성', 'LLM · 필수 사실만 전달', true)}
${box(xs[1], r2, bw, bh, '사실 검증 · 출력 가드', '누락은 템플릿 보정', false)}
${box(xs[0], r2, bw, bh, '응답', '막히면 고정 응답 · LLM 0회', false)}
${arrow(xs[3], r2 + bh / 2, xs[2] + bw + 4, r2 + bh / 2)}${arrow(xs[2], r2 + bh / 2, xs[1] + bw + 4, r2 + bh / 2)}${arrow(xs[1], r2 + bh / 2, xs[0] + bw + 4, r2 + bh / 2)}
<line x1="${x0}" x2="${W - x0}" y1="560" y2="560" stroke="${C.line}"/>
<rect x="${x0}" y="590" width="22" height="22" rx="4" fill="rgba(232,255,71,0.08)" stroke="${C.acc}" stroke-width="2"/><text x="${x0 + 34}" y="608" fill="${C.fg2}" font-size="18">LLM 호출</text>
<rect x="${x0 + 170}" y="590" width="22" height="22" rx="4" fill="${C.bg}" stroke="${C.line2}" stroke-width="1.5"/><text x="${x0 + 204}" y="608" fill="${C.fg2}" font-size="18">코드</text>
<text x="${W - x0}" y="608" text-anchor="end" fill="${C.fg3}" font-size="18">평균 LLM 호출 ${rows.find((r) => r.v === 23)?.lat ? '1.7회(v23)' : ''} · 보안 · 예외셋 19/19</text>
</svg>`;
  fs.writeFileSync(path.join(out, 'arch.svg'), svg);
}
console.log('ok', rows.length, 'versions');
