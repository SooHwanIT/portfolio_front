// public/ 안의 사진을 webp 로 바꾸고 data.ts 의 경로를 같이 고친다.
// - 대상: public/projects, public/activities, public/awards 의 png/jpg/jpeg
// - 가로 1600px 넘으면 줄이고, webp 품질 82. 원본은 지운다(git 이력에 남아 있다).
// - og.png, favicon.svg 는 건드리지 않는다.
// 실행: node tools/optimize-images.mjs
import sharp from 'sharp';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[1], '..', '..');
const dirs = ['projects', 'activities', 'awards'].map((d) => path.join(root, 'public', d));
const dataPath = path.join(root, 'src', 'data.ts');

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(png|jpe?g)$/i.test(e.name)) out.push(p);
  }
  return out;
}

let data = await fs.readFile(dataPath, 'utf8');
let before = 0, after = 0, n = 0;
for (const dir of dirs) {
  for (const file of await walk(dir)) {
    const st = await fs.stat(file);
    const webp = file.replace(/\.(png|jpe?g)$/i, '.webp');
    const img = sharp(file);
    const meta = await img.metadata();
    const pipeline = meta.width > 1600 ? img.resize({ width: 1600 }) : img;
    await pipeline.webp({ quality: 82 }).toFile(webp);
    const st2 = await fs.stat(webp);
    before += st.size; after += st2.size; n++;
    // data.ts 경로 치환: '/projects/..../이름.png' → '.webp'
    const rel = '/' + path.relative(path.join(root, 'public'), file).split(path.sep).join('/');
    const relWebp = rel.replace(/\.(png|jpe?g)$/i, '.webp');
    if (data.includes(rel)) data = data.split(rel).join(relWebp);
    else console.warn('data.ts 에 없음:', rel);
    await fs.unlink(file);
    console.log(`${(st.size / 1024).toFixed(0)}KB → ${(st2.size / 1024).toFixed(0)}KB  ${rel}`);
  }
}
await fs.writeFile(dataPath, data);
console.log(`\n${n} files: ${(before / 1048576).toFixed(1)}MB → ${(after / 1048576).toFixed(1)}MB`);
