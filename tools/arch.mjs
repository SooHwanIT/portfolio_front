// 프로젝트별 아키텍처 그림 — 칸에 끼워 맞추지 않고, 프로젝트마다 자리를 직접 잡아 그린다.
// 입력: tools/arch.json   { "<id>": { dir, nodes, groups, edges } }
//   node : { id, t, ic | ics:[...], x, y }            x, y = 아이콘 가운데 (그림 1600×660 기준)
//   group: { label, ic?, mark?, x1, y1, x2, y2, color, right?, solid? }  점선 묶음(서버 · 클라우드 등). mark = 오른쪽 위 작은 로고, right = 이름을 오른쪽에
//   edge : { from, to, via?:[[x,y]...], dash?, color?, both?, label?, cut? }   cut = 끊긴 길(빨간 ✕)
//   theme: { bg, fg, edge, dark }  프로젝트 분위기에 맞춘 바탕 · 글자 · 선 색
//          from · to 는 노드 id 또는 [x, y]. 노드 id 뒤에 .l .r .t .b 를 붙이면 그 면에서 나간다
// 실행: node tools/arch.mjs [id ...]   (playwright-core 가 다른 곳에 있으면 PW_CORE=<index.mjs 주소>)
// 출력: public/projects/<dir>/arch.webp
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { GI, GCOL } from './icons.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const req = createRequire(path.join(root, 'package.json'));
const sharp = req('sharp');
const SI = req('simple-icons');
const spec = JSON.parse(fs.readFileSync(path.join(root, 'tools', 'arch.json'), 'utf8'));
const only = process.argv.slice(2);
const W = 1600, H = 660;
const IC = 64; // 로고 크기
const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

let DARK = false;
function logo(ic, size = IC, col) {
  if (ic.startsWith('g:')) {
    const k = ic.slice(2);
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${col ?? GCOL[k] ?? (DARK ? '#d7dbe2' : '#3f4654')}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${GI[k] ?? ''}</svg>`;
  }
  const o = SI['si' + ic[0].toUpperCase() + ic.slice(1)];
  if (!o) { console.log('  ! 로고 없음:', ic); return ''; }
  const h = parseInt(o.hex, 16), lum = (0.299 * (h >> 16) + 0.587 * ((h >> 8) & 255) + 0.114 * (h & 255)) / 255;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path fill="${col ?? '#' + (DARK ? (lum < 0.3 ? 'e5e7eb' : o.hex) : (lum > 0.85 ? '333333' : o.hex))}" d="${o.path}"/></svg>`;
}

// 노드가 차지하는 상자: 로고 + 아래 이름
const box = (n) => ({ l: n.x - IC / 2 - 10, r: n.x + IC / 2 + 10, t: n.y - IC / 2 - 10, b: n.y + IC / 2 + 40 });
function end(ref, toward, N) {
  if (Array.isArray(ref)) return ref;
  const [id, side0] = ref.split('.');
  const n = N[id]; if (!n) throw new Error('노드 없음: ' + id);
  const B = box(n);
  let side = side0;
  if (!side) { const dx = toward[0] - n.x, dy = toward[1] - n.y; side = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'b' : 't'); }
  return { l: [B.l, n.y], r: [B.r, n.y], t: [n.x, B.t], b: [n.x, B.b] }[side];
}

function html(d) {
  const T = { bg: '#ffffff', fg: '#1f2430', edge: '#4b5563', dark: false, ...(d.theme ?? {}) };
  DARK = T.dark;
  const N = Object.fromEntries(d.nodes.map((n) => [n.id, n]));
  const groups = (d.groups ?? []).map((g) => {
    const c = g.color ?? '#f59e0b';
    return `<rect x="${g.x1}" y="${g.y1}" width="${g.x2 - g.x1}" height="${g.y2 - g.y1}" rx="22" fill="${g.fill ?? c + (T.dark ? '1c' : '12')}" stroke="${c}" stroke-width="3" ${g.solid ? '' : 'stroke-dasharray="14 10"'}/>`;
  }).join('');
  const glabels = (d.groups ?? []).map((g) => {
    const c = g.color ?? '#f59e0b';
    return `<div class="gl" style="${g.right ? `right:${W - g.x2 + 22}px` : `left:${g.x1 + 22}px`};top:${g.y1 + 14}px;color:${g.tc ?? c}">${g.ic ? logo(g.ic, 40) : ''}<span>${esc(g.label)}</span></div>${g.mark ? `<div class="gm" style="left:${g.x2 - 62}px;top:${g.y1 + 12}px">${logo(g.mark, 44)}</div>` : ''}`;
  }).join('');
  const edges = (d.edges ?? []).map((e) => {
    const via = e.via ?? [];
    const fromRef = Array.isArray(e.from) ? e.from : e.from, toRef = e.to;
    const toPt = Array.isArray(toRef) ? toRef : [N[toRef.split('.')[0]].x, N[toRef.split('.')[0]].y];
    const fromPt = Array.isArray(fromRef) ? fromRef : [N[fromRef.split('.')[0]].x, N[fromRef.split('.')[0]].y];
    const a = end(fromRef, via[0] ?? toPt, N), b = end(toRef, via.at(-1) ?? fromPt, N);
    const pts = [a, ...via, b];
    const c = e.color ?? T.edge;
    // 이름 · ✕ 는 가장 긴 구간 가운데에
    let k = 0, best = -1; for (let i = 0; i < pts.length - 1; i++) { const L = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); if (L > best) { best = L; k = i; } }
    const mx = (pts[k][0] + pts[k + 1][0]) / 2, my = (pts[k][1] + pts[k + 1][1]) / 2;
    const deco = (e.cut ? `<g stroke="#e5484d" stroke-width="5" stroke-linecap="round"><path d="M${mx - 13},${my - 13} L${mx + 13},${my + 13} M${mx + 13},${my - 13} L${mx - 13},${my + 13}"/></g>` : '')
      + (e.label ? `<text x="${mx + (e.lx ?? 0)}" y="${my + (e.ly ?? -14)}" text-anchor="middle" font-size="18" font-weight="700" fill="${e.lc ?? c}" paint-order="stroke" stroke="${T.bg}" stroke-width="8" stroke-linejoin="round">${esc(e.label)}</text>` : '');
    const m = `m${c.replace('#', '')}`;
    return `<defs><marker id="${m}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker></defs>`
      + `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" ${e.dash ? 'stroke-dasharray="12 9"' : ''} marker-end="url(#${m})" ${e.both ? `marker-start="url(#${m})"` : ''}/>` + deco;
  }).join('');
  const nodes = d.nodes.map((n) => {
    const ics = n.ics ?? [n.ic];
    const sz = ics.length > 1 ? 54 : IC;
    return `<div class="n" style="left:${n.x}px;top:${n.y}px"><div class="lg" style="height:${IC}px">${ics.map((ic) => logo(ic, sz, n.col)).join('')}</div><b${n.tc ? ` style="color:${n.tc}"` : ''}>${esc(n.t)}</b></div>`;
  }).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:${W}px;height:${H}px;background:${T.bg};font-family:'Pretendard Variable',Pretendard,'Noto Sans KR','Malgun Gothic',sans-serif;position:relative;overflow:hidden;color:${T.fg}}
svg.e{position:absolute;inset:0}
.n{position:absolute;transform:translate(-50%,-${IC / 2}px);display:flex;flex-direction:column;align-items:center;gap:8px;white-space:nowrap}
.lg{display:flex;align-items:center;gap:10px}
.n b{font-size:21px;font-weight:700;letter-spacing:-.01em}
.gl{position:absolute;display:flex;align-items:center;gap:10px;font-size:22px;font-weight:800}
.gm{position:absolute}
</style></head><body><svg class="e" width="${W}" height="${H}">${groups}${edges}</svg>${glabels}${nodes}</body></html>`;
}

const { chromium } = await import(process.env.PW_CORE ?? 'playwright-core');
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1.5 });
for (const [id, d] of Object.entries(spec)) {
  if (id.startsWith('_') || (only.length && !only.includes(id))) continue;
  await page.setContent(html(d));
  await page.evaluate(() => document.fonts.ready);
  // 이름이 그림 밖으로 나가거나 서로 겹치면 알린다
  const warn = await page.evaluate(() => {
    const r = [...document.querySelectorAll('.n b')].map((e) => [e.textContent, e.getBoundingClientRect()]);
    const out = r.filter(([, q]) => q.left < 0 || q.right > innerWidth || q.bottom > innerHeight).map(([t]) => t + ' 밖');
    for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) { const [s, p] = r[i], [t, q] = r[j]; if (p.left < q.right && q.left < p.right && p.top < q.bottom && q.top < p.bottom) out.push(s + '·' + t + ' 겹침'); }
    return out;
  });
  if (warn.length) console.log('  !', id, warn.join(', '));
  const out = path.join(root, 'public', 'projects', d.dir ?? id, 'arch.webp');
  await sharp(await page.screenshot()).webp({ quality: 90 }).toFile(out);
  console.log(path.relative(root, out));
}
await b.close();
