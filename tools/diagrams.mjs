// 프로젝트별 아키텍처 · 유저 플로우 그림을 만든다.
// 입력: tools/diagrams.json  (프로젝트 코드를 읽고 정리한 구조 · 흐름)
// 실행: node tools/diagrams.mjs [프로젝트 id ...]   — 개발 서버 없이 Chrome 으로 바로 그린다
//       playwright-core 가 필요하다. 다른 곳에 설치돼 있으면 PW_CORE=<그 폴더의 index.mjs 주소> 로 알려 준다.
// 출력: public/projects/<id>/arch.webp, flow.webp
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sharp = createRequire(path.join(root, 'package.json'))('sharp');
const spec = JSON.parse(fs.readFileSync(path.join(root, 'tools', 'diagrams.json'), 'utf8'));
const only = process.argv.slice(2);
const W = 1600, H = 620; // 그림 칸(가로로 긴 영역)에 맞춘 비율

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{width:${W}px;height:${H}px;background:#141519;color:#ececec;font-family:'Pretendard Variable',Pretendard,'Malgun Gothic','Apple SD Gothic Neo',sans-serif;position:relative;overflow:hidden}
.hd{position:absolute;left:56px;right:56px;top:40px;display:flex;align-items:baseline;gap:22px}
.hd .k{font:600 20px/1 Consolas,monospace;color:#e8ff47;letter-spacing:.04em}
.hd h1{font-size:34px;font-weight:700;letter-spacing:-.01em}
.hd p{font-size:21px;color:#979ca6;margin-left:auto;text-align:right}
.lg{position:absolute;right:56px;bottom:26px;font-size:18px;color:#979ca6;display:flex;gap:8px;align-items:center}
.lg i{display:inline-block;width:18px;height:12px;border:2px solid #e8ff47;background:rgba(232,255,71,.12)}
svg.e{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
.cols,.fl,.hd,.who,.lg{z-index:1}
/* 아키텍처 */
.cols{position:absolute;left:56px;right:56px;top:112px;bottom:66px;display:flex;gap:128px}
.col{flex:1;display:flex;flex-direction:column;min-width:0}
.col h2{background:#141519;font:600 17px/1 Consolas,'Malgun Gothic',monospace;color:#979ca6;letter-spacing:.06em;text-transform:uppercase;padding-bottom:12px;border-bottom:1px solid #33363f;margin-bottom:16px}
.col .ns{flex:1;display:flex;flex-direction:column;justify-content:center;gap:16px}
.n{border:1.5px solid #3a3e48;background:#1b1d23;border-radius:6px;padding:14px 18px;position:relative}
.n b{display:block;font-size:24px;font-weight:700;line-height:1.2;white-space:nowrap}
.n span{display:block;font-size:18px;white-space:nowrap;color:#b4b8c1;margin-top:6px;line-height:1.3}
.n.me{border:2px solid #e8ff47;background:#22241b}
/* 유저 플로우 */
.fl{position:absolute;left:56px;right:56px;top:160px;display:flex;gap:46px}
.st{flex:1;min-width:0;border:1.5px solid #3a3e48;background:#1b1d23;border-radius:6px;padding:18px 18px 20px;position:relative}
.st .no{font:700 18px/1 Consolas,monospace;color:#e8ff47}
.st b{display:block;font-size:30px;font-weight:700;margin-top:14px;line-height:1.2}
.st span{display:block;font-size:22px;color:#b4b8c1;margin-top:12px;line-height:1.4;word-break:keep-all}
.fl.many{gap:34px}.fl.many .st b{font-size:26px}.fl.many .st span{font-size:20px}
.st.br{border-style:dashed;border-color:#6b7080;background:#17181d}
.st.br .no{color:#979ca6}
.who{position:absolute;left:56px;top:112px;font-size:19px;color:#979ca6}
.who em{font-style:normal;color:#ececec;font-weight:600}
`;

function archHtml(id, a) {
  const cols = a.columns.map((c, ci) => `<div class="col" data-c="${ci}"><h2>${esc(c.name)}</h2><div class="ns">${
    c.nodes.map((n) => `<div class="n${n.mine ? ' me' : ''}" data-id="${esc(n.id)}"><b>${esc(n.t)}</b>${n.s ? `<span>${esc(n.s)}</span>` : ''}</div>`).join('')
  }</div></div>`).join('');
  const anyMine = a.columns.some((c) => c.nodes.some((n) => n.mine));
  return `<div class="hd"><span class="k">ARCHITECTURE</span><h1>${esc(a.title)}</h1><p>${esc(a.sub ?? '')}</p></div>
<div class="cols">${cols}</div>${anyMine ? '<div class="lg"><i></i>직접 개발</div>' : ''}`;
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
  svg.innerHTML = '<defs><marker id="m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#8a8f9a"/></marker></defs>';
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
    p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', '#8a8f9a'); p.setAttribute('stroke-width', '2');
    if (r.e.dash) p.setAttribute('stroke-dasharray', '7 6');
    p.setAttribute('marker-end', 'url(#m)'); svg.appendChild(p);
    if (r.e.label && !r.same) { // 같은 칸 안 화살표는 이름 없이 — 오른쪽 여백이 좁다
      const t = document.createElementNS(ns, 'text');
      t.setAttribute('x', lx); t.setAttribute('y', ly - 8); t.setAttribute('text-anchor', r.same ? 'start' : 'middle');
      t.setAttribute('font-size', '17'); t.setAttribute('fill', '#d4d7dd'); t.setAttribute('paint-order', 'stroke');
      t.setAttribute('stroke', '#141519'); t.setAttribute('stroke-width', '7'); t.setAttribute('stroke-linejoin', 'round'); t.textContent = r.e.label; svg.appendChild(t);
      // 이미 놓인 이름이나 상자와 겹치면 위아래로 비켜 놓는다
      const hit = (b) => placed.some((q) => b.x < q.x + q.width + 4 && q.x < b.x + b.width + 4 && b.y < q.y + q.height && q.y < b.y + b.height)
        || boxes.some((q) => b.x < q.right && q.left < b.x + b.width && b.y < q.bottom && q.top < b.y + b.height);
      const y0 = +t.getAttribute('y');
      for (const dy of [0, 20, -20, 40, -40, 60, -60]) { t.setAttribute('y', y0 + dy); if (!hit(t.getBBox())) break; }
      placed.push(t.getBBox());
    }
  }
})()`;

const FLOW_ARROWS = (branch) => `(() => {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg'); svg.setAttribute('class', 'e');
  svg.innerHTML = '<defs><marker id="m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e8ff47"/></marker><marker id="g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#8a8f9a"/></marker></defs>';
  const st = [...document.querySelectorAll('.fl .st')];
  // 단계 높이를 맞춘다
  const h = Math.max(...st.map((s) => s.getBoundingClientRect().height)); st.forEach((s) => s.style.height = h + 'px');
  const line = (d, m, dash) => { const p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', m === 'm' ? '#e8ff47' : '#8a8f9a'); p.setAttribute('stroke-width', '2.5'); if (dash) p.setAttribute('stroke-dasharray', '7 6'); p.setAttribute('marker-end', 'url(#' + m + ')'); svg.appendChild(p); };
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
    const body = kind === 'arch' ? archHtml(id, d.arch) : flowHtml(id, d.flow);
    await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`);
    await page.evaluate(kind === 'arch' ? EDGES(d.arch.edges ?? []) : FLOW_ARROWS(d.flow.branch));
    const over = await page.evaluate(() => [...document.querySelectorAll('.n,.st,.hd')].filter((e) => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().bottom > innerHeight).map((e) => e.textContent.slice(0, 20)));
    if (over.length) console.log(`  ! ${id}/${kind} 넘침:`, over.join(' | '));
    const png = await page.screenshot();
    await sharp(png).webp({ quality: 90 }).toFile(path.join(out, `${kind}.webp`));
    console.log(`${id}/${kind}.webp`);
  }
}
await b.close();
