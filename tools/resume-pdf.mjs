// 제출용 이력서 PDF 를 만든다 — 사이트(?view=resume)에 없는 전화번호 · 사진을 이때만 넣는다.
// 번호는 docs/private.json { "phone": "..." }, 사진은 docs/photo.jpg (3:4). 둘 다 git 에 올리지 않는다.
// 쓰는 법: 개발 서버(npm run dev, 5180)를 띄운 뒤  node tools/resume-pdf.mjs
//         직무별 제출용: node tools/resume-pdf.mjs <이름>  → docs/resume/<이름>.json 으로 기본판을 덮어써서 만든다
//         playwright-core 가 다른 곳에 있으면 PW_CORE=<그 폴더의 index.mjs 주소>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const priv = path.join(root, 'docs', 'private.json');
const phone = fs.existsSync(priv) ? JSON.parse(fs.readFileSync(priv, 'utf8')).phone : '';
if (!phone) console.log('  ! docs/private.json 에 phone 이 없어 번호 없이 만든다');

const variant = process.argv[2] ?? '';
const over = variant ? JSON.parse(fs.readFileSync(path.join(root, 'docs', 'resume', variant + '.json'), 'utf8')) : null;

const { chromium } = await import(process.env.PW_CORE ?? 'playwright-core');
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const p = await b.newPage();
if (over) await p.addInitScript((o) => { window.__RESUME__ = o; }, over);
await p.goto((process.env.URL ?? 'http://localhost:5180') + '/?view=resume');
await p.waitForSelector('.rv-contact');
await p.waitForTimeout(1500);
const photoPath = path.join(root, 'docs', 'photo.jpg');
const photo = fs.existsSync(photoPath) ? 'data:image/jpeg;base64,' + fs.readFileSync(photoPath).toString('base64') : '';
if (!photo) console.log('  ! docs/photo.jpg 가 없어 사진 없이 만든다');
await p.evaluate(async ([tel, src]) => {
  if (tel) document.querySelector('.rv-tel').textContent = tel;
  if (src) { const img = new Image(); img.src = src; img.alt = ''; document.querySelector('.rv-photo').append(img); await img.decode(); }
}, [phone, photo]);
const out = path.join(root, 'docs', `최수환_이력서${variant && '_' + variant}.pdf`);
const pdf = await p.pdf({ path: out, preferCSSPageSize: true, format: 'A4' });
console.log(out, '·', (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length, '쪽');
await b.close();
