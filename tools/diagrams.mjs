// 프로젝트별 아키텍처 · 유저 플로우 그림을 만든다.
// 입력: tools/diagrams.json  (프로젝트 코드를 읽고 정리한 구조 · 흐름)
// 실행: node tools/diagrams.mjs [프로젝트 id ...]   — 개발 서버 없이 Chrome 으로 바로 그린다
//       playwright-core 가 필요하다. 다른 곳에 설치돼 있으면 PW_CORE=<그 폴더의 index.mjs 주소> 로 알려 준다.
// 출력: public/projects/<id>/arch.webp, flow.webp
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { GI, GCOL } from './icons.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const req = createRequire(path.join(root, 'package.json'));
const sharp = req('sharp');
const SI = req('simple-icons'); // 기술 로고(CC0). ic: '<slug>' 이면 로고, 'g:<이름>' 이면 아래 기본 아이콘
const spec = JSON.parse(fs.readFileSync(path.join(root, 'tools', 'diagrams.json'), 'utf8'));
const only = process.argv.slice(2);
const ARCH2 = JSON.parse(fs.readFileSync(path.join(root, 'tools', 'arch.json'), 'utf8')); // 여기 있는 프로젝트는 아키텍처를 건너뛴다
const W = 1600, H = 660; // 그림 칸(가로로 긴 영역)에 맞춘 비율

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// 프로젝트마다 따로 진행한 작업이라는 느낌이 나도록, 그 앱의 색 · 분위기를 따라 테마를 따로 둔다.
// v: CSS 변수, c: 모양 변형(zones 칸 배경 · bar 왼쪽 띠 · brutal 굵은 테두리 · ticket 점선 · soft 그림자 · card 오프셋 그림자 · term 터미널)
const THEMES = {
  agent: { c: 'dots', v: { bg: '#f6f7f9', fg: '#16181d', sub: '#5b6170', mut: '#8a90a0', line: '#d3d8e0', card: '#ffffff', acc: '#ff4b4b', ink: '#ffffff', edge: '#b0b7c4', mine: '#16181d', mbg: '#ffffff', mink: '#ffffff', zone: 'transparent', r: '10px', bw: '1.5px', sh: '0 1px 3px rgba(20,24,32,.08)', hf: "'Noto Sans KR'" } },
  safescan: { c: 'term', v: { bg: '#071a1c', fg: '#d8f3ea', sub: '#86aba1', mut: '#4f8074', line: '#1f4a44', card: '#0b2528', acc: '#3ddc97', ink: '#04140f', edge: '#2f6157', mine: '#3ddc97', mbg: '#0d302b', mink: '#04140f', zone: 'transparent', r: '2px', bw: '1px', sh: 'none', hf: "Consolas,'Noto Sans KR'" } },
  attune: { c: 'soft', v: { bg: '#fbf6f1', fg: '#3b2f2a', sub: '#8a7468', mut: '#b39c8e', line: '#efe2d8', card: '#ffffff', acc: '#e2725b', ink: '#ffffff', edge: '#dcc6b8', mine: '#e2725b', mbg: '#fff4ef', mink: '#ffffff', zone: 'transparent', r: '22px', bw: '1.5px', sh: '0 8px 22px rgba(140,90,60,.10)', hf: "'Noto Serif KR'" } },
  codin: { c: 'zones bar', v: { bg: '#ffffff', fg: '#111827', sub: '#6b7280', mut: '#2f6bff', line: '#e3e7ee', card: '#ffffff', acc: '#2f6bff', ink: '#ffffff', edge: '#c3c9d4', mine: '#2f6bff', mbg: '#f3f7ff', mink: '#ffffff', zone: '#f3f6fc', r: '10px', bw: '1px', sh: '0 1px 2px rgba(17,24,39,.06)', hf: "'Noto Sans KR'" } },
  yappa: { c: 'brutal', v: { bg: '#eeedff', fg: '#17153a', sub: '#55528a', mut: '#6c4dff', line: '#17153a', card: '#ffffff', acc: '#6c4dff', ink: '#ffffff', edge: '#9a94d4', mine: '#ffcf3f', mbg: '#fff7da', mink: '#17153a', zone: 'transparent', r: '14px', bw: '3px', sh: '5px 5px 0 #17153a', hf: "'Noto Sans KR'" } },
  hangeoleum: { c: 'zones', v: { bg: '#f5f8f1', fg: '#24301f', sub: '#66755c', mut: '#5f7d52', line: '#d5e1c9', card: '#fffefb', acc: '#4f8a3c', ink: '#ffffff', edge: '#b4c5a5', mine: '#4f8a3c', mbg: '#f0f7e8', mink: '#ffffff', zone: '#e8f0df', r: '16px', bw: '1.5px', sh: 'none', hf: "'Noto Serif KR'" } },
  meal: { c: 'ticket', v: { bg: '#fff8ef', fg: '#3a2412', sub: '#8a6a4f', mut: '#c2701f', line: '#dcb58b', card: '#fffdf9', acc: '#f07c1d', ink: '#ffffff', edge: '#dcb88f', mine: '#f07c1d', mbg: '#fff1e2', mink: '#ffffff', zone: 'transparent', r: '6px', bw: '2px', sh: 'none', hf: "'Noto Sans KR'" } },
  libqr: { c: 'card', v: { bg: '#f7f8fb', fg: '#14213d', sub: '#5c6782', mut: '#14213d', line: '#14213d', card: '#ffffff', acc: '#14213d', ink: '#ffffff', edge: '#a9b2c7', mine: '#e63946', mbg: '#ffffff', mink: '#ffffff', zone: 'transparent', r: '0px', bw: '1.5px', sh: '5px 5px 0 #dfe3ec', hf: "'Noto Serif KR'" } },
  halu: { c: 'zones', v: { bg: '#111214', fg: '#f1f1f1', sub: '#9aa0a6', mut: '#ffb547', line: '#2b2e33', card: '#1a1b1e', acc: '#ffb547', ink: '#1a1200', edge: '#45484e', mine: '#ffb547', mbg: '#1f1c15', mink: '#1a1200', zone: '#16171a', r: '12px', bw: '1px', sh: 'none', hf: "'Noto Sans KR'" } },
};
// 그림형(흰 바탕 · 큰 로고 · 색 묶음 상자) — 아키텍처 그림에 쓴다. 흐름선 색만 프로젝트 색을 따른다
const PIC_ACC = { safescan: '#12a86b', halu: '#e8890c', libqr: '#1d3a8a', agent: '#e5484d' };
const picTheme = (id) => { const t = THEMES[id] ?? THEMES.halu; return { c: 'pic zones', v: { ...t.v, bg: '#ffffff', fg: '#1d2433', sub: '#6b7280', mut: '#374151', line: '#e5e7eb', card: '#ffffff', edge: '#8a93a3', acc: PIC_ACC[id] ?? t.v.acc, ink: '#ffffff', zone: '#f5f7fa', r: '14px', sh: 'none', hf: "'Noto Sans KR'" } }; };
const themeOf = (id, kind) => kind === 'arch' ? picTheme(id) : (THEMES[id] ?? THEMES.halu);
const themeStyle = (t) => Object.entries(t.v).map(([k, v]) => `--${k}:${v}`).join(';');

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{width:${W}px;height:${H}px;background:var(--bg);color:var(--fg);font-family:'Noto Sans KR','Malgun Gothic',sans-serif;position:relative;overflow:hidden}
body.dots{background-image:radial-gradient(#d9dde4 1.3px,transparent 1.3px);background-size:24px 24px}
body.term{background-image:repeating-linear-gradient(0deg,rgba(61,220,151,.04) 0 1px,transparent 1px 4px)}
.hd{position:absolute;left:56px;right:56px;top:38px;display:flex;align-items:baseline;gap:20px}
.hd .k{font:700 17px/1 Consolas,monospace;color:var(--acc);letter-spacing:.08em}
.hd h1{font-family:var(--hf);font-size:34px;font-weight:800;letter-spacing:-.01em}
.hd p{font-size:20px;color:var(--sub);margin-left:auto;text-align:right}
svg.e{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
.cols,.fl,.hd,.who,.steps{z-index:1}
/* 아키텍처 */
.cols{position:absolute;left:56px;right:56px;top:104px;bottom:66px;display:flex;gap:92px}
.zones .cols{gap:72px}
.col{flex:1;display:flex;flex-direction:column;min-width:0}
.zones .col{background:transparent;border-radius:calc(var(--r) + 6px);padding:12px 12px 14px}
.col h2{font:700 16px/1 Consolas,'Noto Sans KR',monospace;color:var(--mut);letter-spacing:.06em;text-transform:uppercase;padding-bottom:11px;border-bottom:1px solid var(--line);margin-bottom:14px}
.zones .col h2{border-bottom:0;margin-bottom:6px;padding:4px 4px 6px}
.term .col h2::before{content:'// '}
.brutal .col h2{border-bottom:3px solid var(--fg)}
.col .ns{flex:1;display:flex;flex-direction:column;justify-content:center;gap:14px}
.n{border:var(--bw) solid var(--line);background:var(--card);border-radius:var(--r);padding:10px 14px 10px 10px;position:relative;box-shadow:var(--sh);display:flex;align-items:center;gap:12px}
.n .tx{min-width:0;flex:1}
.ic{flex:none;width:50px;height:50px;border-radius:calc(var(--r) * .6 + 4px);background:#fff;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(20,24,32,.10)}
.ic svg{width:30px;height:30px}
.brutal .ic{box-shadow:inset 0 0 0 2px var(--fg)}
.soft .n{border-color:transparent}
.ticket .n{border-style:dashed}
.bar .n{border-left:5px solid var(--edge)}
.term .n{border-left:3px solid var(--line)}
.n b{display:block;font-size:22px;font-weight:700;line-height:1.2;white-space:nowrap}
.n span{display:block;font-size:15.5px;color:var(--sub);margin-top:4px;line-height:1.3;word-break:keep-all}
.n.me{border-color:var(--mine);background:var(--mbg)}
.soft .n.me{border-color:var(--mine)}
.bar .n.me,.term .n.me{border-left-color:var(--mine)}
.colme h2::after{content:'직접 개발';margin-left:10px;font:700 12px/1 'Noto Sans KR',sans-serif;background:var(--mine);color:var(--mink);padding:4px 8px;border-radius:999px;letter-spacing:0;vertical-align:1px;text-transform:none}
.colme .n.me::after{display:none}
.n.me::after{content:'직접 개발';position:absolute;top:-12px;right:12px;font:700 13px/1 'Noto Sans KR',sans-serif;background:var(--mine);color:var(--mink);padding:5px 9px;border-radius:999px;letter-spacing:.02em}
.brutal .n.me::after,.card .n.me::after{border-radius:3px}
.card .n.me::after{content:'직접 개발';background:none;color:var(--mine);border:2px solid var(--mine);transform:rotate(-4deg);top:-14px}
.steps{position:absolute;left:56px;right:56px;bottom:22px;display:flex;align-items:center;gap:10px;font-size:20px;color:var(--fg);white-space:nowrap}
.steps.many{font-size:17px;gap:7px}
.steps em{font-style:normal;font-size:16px;color:var(--mut);margin-right:6px;font-weight:700}
.steps span{display:inline-flex;align-items:center;gap:7px}
.steps i{font-style:normal;color:var(--edge)}
.steps u{text-decoration:none;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--acc);color:var(--ink);font:700 15px/1 Consolas,monospace}
/* 유저 플로우 */
.fl{position:absolute;left:56px;right:56px;top:160px;display:flex;gap:46px}
.st{flex:1;min-width:0;border:var(--bw) solid var(--line);background:var(--card);border-radius:var(--r);padding:18px 18px 20px;position:relative;box-shadow:var(--sh)}
.soft .st{border-color:transparent}
.ticket .st{border-style:dashed}
.st .no{font:700 18px/1 Consolas,monospace;color:var(--acc)}
.st b{display:block;font-size:30px;font-weight:700;margin-top:14px;line-height:1.2;word-break:keep-all}
.st span{display:block;font-size:22px;color:var(--sub);margin-top:12px;line-height:1.4;word-break:keep-all}
.fl.many{gap:34px}.fl.many .st b{font-size:26px}.fl.many .st span{font-size:20px}
.st.br{border-style:dashed;border-color:var(--edge);background:transparent;box-shadow:none}
.st.br .no{color:var(--sub)}
.who{position:absolute;left:56px;top:112px;font-size:19px;color:var(--sub)}
.who em{font-style:normal;color:var(--fg);font-weight:700}
/* 그림형 */
.pic .cols{gap:84px;top:44px;bottom:44px;left:64px;right:64px}
.pic .col{padding:12px 10px 10px}
.pic .col h2{font:800 22px/1 'Noto Sans KR',sans-serif;letter-spacing:0;text-transform:none;color:var(--zt,#374151);border:0;margin:0;padding:2px 6px 4px}
.pic .col .ns{gap:26px}
.pic .n{background:transparent;border:0;box-shadow:none;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:2px 6px;align-self:center;max-width:300px}
.pic .n .tx{flex:none}
.pic .ic{width:92px;height:92px;border-radius:24px;background:#fff;box-shadow:0 1px 2px rgba(16,24,40,.06),inset 0 0 0 1px rgba(16,24,40,.10)}
.pic .ic svg{width:54px;height:54px}
.pic .n b{font-size:22px;font-weight:600;color:#374151;white-space:nowrap}
.pic .n span{font-size:13.5px;margin-top:2px;white-space:nowrap}

.pic .n.me::after{content:none}
.pic .colme h2::after{content:none}
.pic .lgd{position:absolute;right:56px;bottom:24px;font-size:15px;color:#6b7280;display:flex;align-items:center;gap:8px}
.pic .lgd i{width:18px;height:18px;border-radius:5px;background:#fff;box-shadow:0 0 0 3px #ffd43b}
`;


function icon(ic, id) {
  if (!ic) return '';
  if (ic.startsWith('g:')) {
    const k = ic.slice(2), col = (id === 'openai' ? '#10A37F' : GCOL[k]) ?? 'var(--acc)';
    return `<i class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${GI[k] ?? ''}</svg></i>`;
  }
  const o = SI['si' + ic[0].toUpperCase() + ic.slice(1)];
  if (!o) { console.log('  ! 로고 없음:', ic); return ''; }
  const h = parseInt(o.hex, 16), lum = (0.299 * (h >> 16) + 0.587 * ((h >> 8) & 255) + 0.114 * (h & 255)) / 255;
  return `<i class="ic"><svg viewBox="0 0 24 24"><path fill="#${lum > 0.85 ? '333333' : o.hex}" d="${o.path}"/></svg></i>`;
}

function archHtml(id, a) {
  const cols = a.columns.map((c, ci) => `<div class="col${c.nodes.every((n) => n.mine) ? ' colme' : ''}" data-c="${ci}"><h2>${esc(c.name)}</h2><div class="ns">${
    c.nodes.map((n) => `<div class="n${n.mine ? ' me' : ''}" data-id="${esc(n.id)}">${icon(n.ic, n.id)}<div class="tx"><b>${esc(n.t)}</b></div></div>`).join('')
  }</div></div>`).join('');
  return `<div class="cols">${cols}</div>`; // 깔끔하게: 아이콘과 이름, 묶음, 선만 남긴다
  // eslint-disable-next-line no-unreachable
  const anyStep = false;
  return `<div class="hd"><span class="k">ARCHITECTURE</span><h1>${esc(a.title)}</h1><p>${esc(a.sub ?? '')}</p></div>
<div class="cols">${cols}</div>${a.columns.some((c) => c.nodes.some((n) => n.mine) && !c.nodes.every((n) => n.mine)) ? '<div class="lgd"><i></i>직접 개발</div>' : ''}${anyStep ? `<div class="steps${(a.edges ?? []).filter((e) => e.step).length > 6 ? ' many' : ''}"><em>주요 흐름</em>${(a.edges ?? []).filter((e) => e.step).sort((p, q) => p.step - q.step).map((e) => `<span><u>${e.step}</u>${esc(e.st ?? e.label ?? '')}</span>`).join('<i>→</i>')}</div>` : ''}`;
}

function flowHtml(id, f) {
  const steps = f.steps.map((s, i) => `<div class="st" data-i="${i}"><div class="no">${String(i + 1).padStart(2, '0')}</div><b>${esc(s.t)}</b><span>${esc(s.s)}</span></div>`).join('');
  return `<div class="hd"><span class="k">USER FLOW</span><h1>${esc(f.title)}</h1></div>
<div class="who">사용자 · <em>${esc(f.who ?? '')}</em></div>
<div class="fl${f.steps.length > 6 ? ' many' : ''}">${steps}</div>`;
}

// 그린 뒤 위치를 재서 화살표를 붙인다. 화살표는 상자 뒤로 지나가고, 한 변에 여러 개가 붙으면 상대편 높이 순서로 나눠 꽂는다.
const EDGES = (edges) => `(() => {
  const E = ${JSON.stringify(edges)};
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg'); svg.setAttribute('class', 'e');
  const V = (k) => getComputedStyle(document.body).getPropertyValue('--' + k).trim();
  const C = { acc: V('acc'), ink: V('ink'), edge: V('edge'), bg: V('bg'), sub: V('sub') };
  svg.innerHTML = '<defs><marker id="m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + C.edge + '"/></marker><marker id="s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + C.acc + '"/></marker></defs>';
  const el = (id) => document.querySelector('[data-id="' + id + '"]');
  const R = [];
  for (const e of E) {
    const a = el(e.from), b = el(e.to);
    if (!a || !b) { console.log('missing', e.from, e.to); continue; }
    const A = a.getBoundingClientRect(), B = b.getBoundingClientRect();
    const ca = +a.closest('.col').dataset.c, cb = +b.closest('.col').dataset.c;
    const same = ca === cb, fw = ca < cb;
    R.push({ e, A, B, ca, cb, same, sa: same || fw ? 'R' : 'L', sb: same || !fw ? 'R' : 'L' });
  }
  const ports = {};
  R.forEach((r, i) => { (ports[r.e.from + r.sa] ||= []).push({ i, end: 'a', y: r.B.top + r.B.height / 2 }); (ports[r.e.to + r.sb] ||= []).push({ i, end: 'b', y: r.A.top + r.A.height / 2 }); });
  for (const k in ports) { const L = ports[k].sort((p, q) => p.y - q.y); L.forEach((p, j) => { R[p.i][p.end + 'f'] = (j + 1) / (L.length + 1); }); }
  const placed = [], boxes = [...document.querySelectorAll('.n')].map((n) => n.getBoundingClientRect());
  document.body.prepend(svg);
  // 칸 배경은 선보다 뒤에 깐다 — 칸을 지나는 선이 가려지지 않게
  if (document.body.classList.contains('zones')) for (const c of document.querySelectorAll('.col')) {
    const q = c.getBoundingClientRect(), z = document.createElementNS(ns, 'rect');
    z.setAttribute('x', q.left); z.setAttribute('y', q.top); z.setAttribute('width', q.width); z.setAttribute('height', q.height);
    z.setAttribute('rx', parseFloat(V('r')) + 6); z.setAttribute('fill', V('zone'));
    if (document.body.classList.contains('pic')) { // 묶음마다 다른 옅은 색 — 예시 그림처럼
      const P = [['#eef4ff', '#c9dafc', '#2f5fd0'], ['#fff4e8', '#f6d3a8', '#b55a00'], ['#ebf7f0', '#bfe5cc', '#1f7a45'], ['#f4f0ff', '#dacffb', '#6a43d6']];
      const k = P[+c.dataset.c % P.length]; z.setAttribute('fill', k[0]); z.setAttribute('stroke', k[1]); z.setAttribute('stroke-width', '1.5');
      c.querySelector('h2').style.color = k[2];
    }
    svg.appendChild(z);
  }
  // 주요 흐름(번호가 붙은 선)은 맨 위에 그린다
  R.sort((p, q) => (p.e.step ? 1 : 0) - (q.e.step ? 1 : 0));
  for (const r of R) {
    const { A, B } = r; let d, lx, ly;
    const ya = A.top + A.height * r.af, yb = B.top + B.height * r.bf;
    if (r.same) {
      const x = Math.max(A.right, B.right) + 26;
      d = 'M' + A.right + ',' + ya + ' H' + x + ' V' + yb + ' H' + (B.right + 3);
      lx = x + 4; ly = (ya + yb) / 2 + 20;
    } else if (Math.abs(r.ca - r.cb) > 1) {
      // 칸을 건너뛴다: 가운데 칸들의 상자 사이 빈 줄(또는 맨 아래)로 돌아간다
      const lo = Math.min(r.ca, r.cb), hi = Math.max(r.ca, r.cb);
      const mid = [...document.querySelectorAll('.col')].slice(lo + 1, hi).map((c) => [...c.querySelectorAll('.n')].map((n) => n.getBoundingClientRect()));
      const cand = [];
      mid.forEach((L) => { for (let i = 0; i <= L.length; i++) { const top = i ? L[i - 1].bottom : L[0].top - 60, bot = i < L.length ? L[i].top : L[L.length - 1].bottom + 60; cand.push((top + bot) / 2); } });
      const free = (y) => mid.every((L) => L.every((n) => y < n.top - 4 || y > n.bottom + 4));
      const want = (ya + yb) / 2;
      const lane = cand.filter(free).sort((p, q) => Math.abs(p - want) - Math.abs(q - want))[0] ?? want;
      const xa = r.sa === 'R' ? A.right : A.left, xb = r.sb === 'L' ? B.left - 3 : B.right + 3;
      const g = r.sa === 'R' ? 1 : -1;
      const x1 = xa + g * 40, x2 = xb - g * 40;
      d = 'M' + xa + ',' + ya + ' H' + x1 + ' V' + lane + ' H' + x2 + ' V' + yb + ' H' + xb;
      lx = (x1 + x2) / 2; ly = lane;
    } else {
      const xa = r.sa === 'R' ? A.right : A.left, xb = r.sb === 'L' ? B.left - 3 : B.right + 3;
      const mx = (xa + xb) / 2;
      d = 'M' + xa + ',' + ya + ' C' + mx + ',' + ya + ' ' + mx + ',' + yb + ' ' + xb + ',' + yb;
      lx = mx; ly = (ya + yb) / 2;
    }
    const p = document.createElementNS(ns, 'path');
    const main = !!r.e.step;
    p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', main ? C.acc : C.edge); p.setAttribute('stroke-width', '2.2');
    if (r.e.dash) p.setAttribute('stroke-dasharray', '7 6');
    p.setAttribute('marker-end', main ? 'url(#s)' : 'url(#m)'); svg.appendChild(p);
    if (main && false) { // 번호 동그라미: 같은 칸 안 선은 꺾이는 세로 구간 가운데, 나머지는 이름 왼쪽
      const g = document.createElementNS(ns, 'g');
      const c = document.createElementNS(ns, 'circle'); c.setAttribute('r', '15'); c.setAttribute('fill', C.acc); c.setAttribute('stroke', C.bg); c.setAttribute('stroke-width', '3');
      const n = document.createElementNS(ns, 'text'); n.setAttribute('text-anchor', 'middle'); n.setAttribute('font-size', '17'); n.setAttribute('font-weight', '700'); n.setAttribute('fill', C.ink); n.setAttribute('font-family', 'Consolas,monospace'); n.textContent = r.e.step;
      g.appendChild(c); g.appendChild(n); r.badge = g;
    }
    if (r.badge) { // 번호는 선 한가운데. 이름은 그림 아래 '주요 흐름' 줄에 적는다
      const L = p.getTotalLength(), pt = p.getPointAtLength(r.same ? L / 2 : L * (r.sa === 'L' ? 0.62 : 0.38)); // 오가는 선 두 개가 나란하면 번호가 겹치지 않게 앞뒤로 비킨다
      r.badge.querySelector('circle').setAttribute('cx', pt.x); r.badge.querySelector('circle').setAttribute('cy', pt.y);
      r.badge.querySelector('text').setAttribute('x', pt.x); r.badge.querySelector('text').setAttribute('y', pt.y + 6);
      svg.appendChild(r.badge);
    }
    if (false && r.e.label && !r.same && !main) { // 같은 칸 안 화살표는 이름 없이 — 오른쪽 여백이 좁다
      const t = document.createElementNS(ns, 'text');
      t.setAttribute('x', lx + (r.badge ? 17 : 0)); t.setAttribute('y', ly - 8); t.setAttribute('text-anchor', 'middle');
      t.setAttribute('font-size', main ? '19' : '16'); t.setAttribute('font-weight', main ? '600' : '400'); t.setAttribute('fill', C.sub); t.setAttribute('paint-order', 'stroke');
      t.setAttribute('stroke', C.bg); t.setAttribute('stroke-width', '7'); t.setAttribute('stroke-linejoin', 'round'); t.textContent = r.e.label; svg.appendChild(t);
      // 이미 놓인 이름이나 상자와 겹치면 위아래로 비켜 놓는다
      const hit = (b) => placed.some((q) => b.x < q.x + q.width + 4 && q.x < b.x + b.width + 4 && b.y < q.y + q.height && q.y < b.y + b.height)
        || boxes.some((q) => b.x < q.right && q.left < b.x + b.width && b.y < q.bottom && q.top < b.y + b.height);
      const y0 = +t.getAttribute('y');
      const wide = (b) => r.badge ? { x: b.x - 36, y: Math.min(b.y, b.y + b.height / 2 - 16), width: b.width + 36, height: Math.max(b.height, 32) } : b;
      let ok = false;
      for (const dy of [0, 22, -22, 44, -44, 66, -66]) { t.setAttribute('y', y0 + dy); if (!hit(wide(t.getBBox()))) { ok = true; break; } }
      if (!ok) { t.remove(); continue; } // 빈자리가 없으면 상자에 가려지느니 이름을 뺀다
      const bb = t.getBBox(); placed.push(wide(bb));
      if (r.badge) {
        const bx = bb.x - 18, by = bb.y + bb.height / 2;
        r.badge.querySelector('circle').setAttribute('cx', bx); r.badge.querySelector('circle').setAttribute('cy', by);
        r.badge.querySelector('text').setAttribute('x', bx); r.badge.querySelector('text').setAttribute('y', by + 6);
        svg.appendChild(r.badge);
      }
    }
  }
})()`;

const FLOW_ARROWS = (branch) => `(() => {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg'); svg.setAttribute('class', 'e');
  const V = (k) => getComputedStyle(document.body).getPropertyValue('--' + k).trim();
  const ACC = V('acc'), EDGE = V('edge');
  svg.innerHTML = '<defs><marker id="m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + ACC + '"/></marker><marker id="g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + EDGE + '"/></marker></defs>';
  const st = [...document.querySelectorAll('.fl .st')];
  // 단계 높이를 맞춘다
  const h = Math.max(...st.map((s) => s.getBoundingClientRect().height)); st.forEach((s) => s.style.height = h + 'px');
  const line = (d, m, dash) => { const p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', m === 'm' ? ACC : EDGE); p.setAttribute('stroke-width', '2.5'); if (dash) p.setAttribute('stroke-dasharray', '7 6'); p.setAttribute('marker-end', 'url(#' + m + ')'); svg.appendChild(p); };
  for (let i = 0; i < st.length - 1; i++) {
    const A = st[i].getBoundingClientRect(), B = st[i + 1].getBoundingClientRect(), y = A.top + 44;
    line('M' + (A.right + 4) + ',' + y + ' H' + (B.left - 4), 'm');
  }
  const br = ${JSON.stringify(branch ?? null)};
  if (br) {
    const s = st[br.at].getBoundingClientRect();
    const el = document.createElement('div'); el.className = 'st br';
    el.innerHTML = '<div class="no">' + (br.label || '예외') + '</div><b></b><span></span>';
    el.querySelector('b').textContent = br.t; el.querySelector('span').textContent = br.s;
    const w = Math.max(s.width * 1.6, 380);
    let left = s.left + s.width / 2 - w / 2; left = Math.max(56, Math.min(left, ${W} - 56 - w));
    Object.assign(el.style, { position: 'absolute', left: left + 'px', top: (s.bottom + 52) + 'px', width: w + 'px' });
    const bh = el.getBoundingClientRect().height; if (s.bottom + 52 + bh > ${H} - 24) el.style.top = (${H} - 24 - bh) + 'px';
    document.body.appendChild(el);
    const B = el.getBoundingClientRect(), x = s.left + s.width / 2;
    line('M' + x + ',' + (s.bottom + 4) + ' V' + (B.top - 4), 'g', true);
    if (br.back != null) {
      const T = st[br.back].getBoundingClientRect(), tx = T.left + T.width / 2;
      const y = B.top + B.height / 2;
      const fromX = tx > B.right ? B.right : B.left;
      line('M' + fromX + ',' + y + ' H' + tx + ' V' + (T.bottom + 4), 'g', true);
    }
  }
  document.body.appendChild(svg);
})()`;

const { chromium } = await import(process.env.PW_CORE ?? 'playwright-core');
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1.5 });
page.on('console', (m) => console.log('  ', m.text()));
for (const [id, d] of Object.entries(spec)) {
  if (id.startsWith('_') || (only.length && !only.includes(id))) continue;
  const out = path.join(root, 'public', 'projects', d.dir ?? id);
  fs.mkdirSync(out, { recursive: true });
  for (const kind of ['arch', 'flow']) {
    if (kind === 'arch' && ARCH2[id]) continue; // 아키텍처는 tools/arch.mjs 가 그린다
    const A = d.arch.clean ?? d.arch; // 사이트 그림은 간단판으로
    const body = kind === 'arch' ? archHtml(id, A) : flowHtml(id, d.flow);
    await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body class="${themeOf(id, kind).c}" style="${themeStyle(themeOf(id, kind))}">${body}</body></html>`);
    await page.evaluate(kind === 'arch' ? EDGES(A.edges ?? []) : FLOW_ARROWS(d.flow.branch));
    const over = await page.evaluate(() => [...document.querySelectorAll('.n,.st,.hd')].filter((e) => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().bottom > innerHeight).map((e) => e.textContent.slice(0, 20)));
    if (over.length) console.log(`  ! ${id}/${kind} 넘침:`, over.join(' | '));
    const png = await page.screenshot();
    await sharp(png).webp({ quality: 90 }).toFile(path.join(out, `${kind}.webp`));
    console.log(`${id}/${kind}.webp`);
  }
}
await b.close();
