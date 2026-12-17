// 캡스톤 상담 에이전트 정답률 그림을 실제 기록에서 만든다.
// 입력: capstone_team1 저장소의 runs/scoreboard.md (평가 러너가 자동으로 갱신하는 표)
// 실행: node tools/capstone-figures.mjs <capstone_team1 경로>
// 출력: public/projects/agent/score.svg  (구조 · 흐름 그림은 tools/diagrams.mjs)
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

console.log('ok', rows.length, 'versions');
