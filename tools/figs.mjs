// 図の描きかえ（FIGURES.md）の道具。Node だけで動く。
//   node tools/figs.mjs status                 分野ごとの進みぐあい
//   node tools/figs.mjs todo <分野> [face|base|first|all] [件数]   まだの図：名前・置いてあるファイル・alt
//   node tools/figs.mjs show <図の名前>...      いまの図の alt・box・SVG と、使っている記事
//   node tools/figs.mjs check <duet|claude>    担当の外の図を書いていないか、名前がかぶっていないか、重さ、字の大きさ
//   node tools/figs.mjs sheet <out.html> <名前>...   並べて見るページ（Chrome があれば同じ名前の .png も撮る）
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CORE = createRequire(import.meta.url)('../assets/core.js');
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
// 担当。FIGURES.md の表と同じにする（2026-12-26 から、duet だった分野の残りも claude が描く）
const OWNER = { home: 'claude', food: 'claude', town: 'claude', vehicles: 'claude', 'living-things': 'claude', sky: 'claude', body: 'claude' };
// 担当を分ける前（2026-12-22）に描いた図。担当の外でもよい
const BEFORE_SPLIT = new Set(['thunder-basics', 'sneeze-reflex', 'cat-basics', 'cover-turtle']);
const fileOwner = f => (/^figures-zz-duet-/.test(f) ? 'duet' : 'claude');

// ---------- 図を読む（build.mjs と同じ順） ----------
const F = {}, from = {}, clash = [];
const ctx = { window: { AHA_FIGURES: F } };
vm.createContext(ctx);
{
  const listed = [...read('index.html').matchAll(/<script src="assets\/(figures-[^"]+\.js)"><\/script>/g)].map(m => m[1]);
  const all = fs.readdirSync(path.join(ROOT, 'assets')).filter(f => /^figures-.*\.js$/.test(f)).sort();
  for (const f of [...listed.filter(f => all.includes(f)), ...all.filter(f => !listed.includes(f))]) {
    const before = { ...F };
    try { vm.runInContext(read(`assets/${f}`), ctx, { filename: f }); } catch (e) { console.error(`読めない: ${f}: ${e.message}`); process.exitCode = 1; }
    for (const k of Object.keys(F)) if (F[k] !== before[k]) {
      if (/^figures-zz-/.test(f) && /^figures-zz-/.test(from[k] || '')) clash.push([k, from[k], f]);
      from[k] = f;
    }
  }
}

// ---------- 「もの」と、その図 ----------
const idx = CORE.parseIndex(read('README.md'));
const items = [...idx.items.values()];
const use = {};   // 図の名前 -> 使っている記事
const owner = {}; // 図の名前 -> 最初に使う「もの」
const base = {};  // もの -> きほんの図
for (const it of items) {
  base[it.id] = CORE.itemFigName(it, n => !!F[n]);
  owner[`cover-${it.id}`] = it;
  for (const e of it.entries) {
    let md = '';
    try { md = read(`trivia/${e.slug}.md`); } catch { /* まだない記事 */ }
    for (const n of [e.slug, ...[...md.matchAll(/\{\{fig:([\w-]+)\}\}/g)].map(m => m[1])]) {
      if (!F[n]) continue;
      (use[n] ||= new Set()).add(`trivia/${e.slug}.md`);
      owner[n] ||= it;
    }
  }
}
const catOf = it => it.cat.id;
const cats = [...new Set(items.map(catOf))];
const done = n => !!(F[n] && F[n].scene);
const lists = c => {
  const its = items.filter(i => catOf(i) === c).sort((a, b) => b.entries.length - a.entries.length);
  const face = its.map(i => `cover-${i.id}`);
  // きほんの図が別の分野のものなら、持ち主の側で数える
  const b = [...new Set(its.map(i => base[i.id]).filter(n => n && catOf(owner[n]) === c))];
  const bs = new Set(b);
  const rest = its.flatMap(i => Object.keys(owner).filter(n => owner[n] === i && !n.startsWith('cover-') && !bs.has(n)));
  // 各話のいちばん上に出る図（記事と同じ名前）を先に
  const slugs = new Set(its.flatMap(i => i.entries.map(e => e.slug)));
  const first = rest.filter(n => slugs.has(n));
  return { face, base: b, first, all: [...first, ...rest.filter(n => !slugs.has(n))] };
};

const [cmd, ...a] = process.argv.slice(2);
if (cmd === 'status') {
  console.log('分野\t担当\tものの顔\tきほんの図\t残りの図\t（そのうち各話の1枚目）');
  for (const c of cats) { const L = lists(c); console.log([c, OWNER[c] || '？', ...['face', 'base', 'all', 'first'].map(k => `${L[k].filter(done).length}/${L[k].length}`)].join('\t')); }
} else if (cmd === 'todo') {
  const [c, kind = 'face', n = '20'] = a;
  if (!cats.includes(c)) { console.error(`分野は ${cats.join(' ')}`); process.exit(1); }
  for (const k of lists(c)[kind].filter(x => !done(x)).slice(0, Number(n))) {
    const it = owner[k];
    console.log(`${k}\t${it.name}\t${from[k] || '（新しく描く）'}\t${F[k]?.alt || ''}`);
  }
} else if (cmd === 'show') {
  for (const n of a) console.log(`== ${n}（${owner[n] ? `${owner[n].name}・${catOf(owner[n])}` : '記事で使っていない'}）\n記事: ${[...(use[n] || [])].join(' ')}\nファイル: ${from[n]}\nalt: ${F[n]?.alt}\nbox: ${F[n]?.box || '0 0 320 200'}\n${F[n]?.svg || ''}\n`);
} else if (cmd === 'check') {
  const me = a[0];
  if (!['duet', 'claude'].includes(me)) { console.error('check のあとに duet か claude'); process.exit(1); }
  if (me === 'duet') { console.log('duet の担当は 2026-12-26 に終わり、残りは claude が描いている。新しい図は描かない（FIGURES.md）'); process.exit(1); }
  let bad = 0, n = 0;
  const ng = m => { bad++; console.log(`NG ${m}`); };
  for (const [k, f, g] of clash) ng(`${k} が ${f} と ${g} の両方にある`);
  for (const [k, f] of Object.entries(from)) {
    if (!/^figures-zz-/.test(f) || fileOwner(f) !== me) continue;
    n++;
    const it = owner[k];
    if (!it) { ng(`${k}（${f}）はどの記事でも使っていない名前`); continue; }
    if (OWNER[catOf(it)] !== me && !BEFORE_SPLIT.has(k)) ng(`${k}（${f}）は ${catOf(it)} の図で、担当は ${OWNER[catOf(it)]}`);
    if (!F[k].alt) ng(`${k} に alt がない`);
    if (/NaN|undefined|null/.test(F[k].svg)) ng(`${k} の SVG に NaN か undefined がある`);
    if (/<(image|foreignObject|script)\b|https?:/.test(F[k].svg)) ng(`${k} に画像か外部のリンクがある`);
    const kb = F[k].svg.length / 1024;
    const max = /-(history|making|hist-people)$/.test(k) ? 18 : 12; // れきしと つくりかたは コマが多い
    if (kb > max) ng(`${k} が重い（${kb.toFixed(1)}KB。めやす 6KB、上限 ${max}KB）`);
    const small = [...F[k].svg.matchAll(/font-size:([\d.]+)px/g)].map(m => Number(m[1])).filter(v => v < 11);
    if (small.length) ng(`${k} の字が小さい（${Math.min(...small)}px。11 以上に）`);
  }
  console.log(bad ? `${bad} 件を直す` : `OK（${n} 枚）`);
  if (bad) process.exitCode = 1;
} else if (cmd === 'sheet') {
  const [out, ...names] = a;
  const cols = Number(process.env.COLS) || 4, css = path.join(ROOT, 'assets/style.css');
  const cells = names.map(n => (F[n] ? `<div><small>${n} ${(F[n].svg.length / 1024).toFixed(1)}KB</small><figure class="fig"><svg${F[n].scene ? ' class="scene"' : ''} viewBox="${F[n].box || '0 0 320 200'}">${CORE.figSvg(F[n].svg)}</svg></figure></div>` : `<div>${n} はない</div>`)).join('');
  fs.writeFileSync(out, `<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="file://${css}"><style>body{background:#fffaf0;margin:10px;display:grid;grid-template-columns:repeat(${cols},400px);gap:10px;align-items:start}.fig{margin:0!important}</style>${cells}`);
  const chrome = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(p => fs.existsSync(p));
  if (chrome) {
    const png = path.resolve(out.replace(/\.html$/, '') + '.png');
    execFileSync(chrome, ['--headless', '--no-sandbox', '--allow-file-access-from-files', '--hide-scrollbars', '--force-device-scale-factor=1.4', `--window-size=${cols * 410 + 10},${Math.ceil(names.length / cols) * (Number(process.env.ROW) || 440) + 20}`, `--screenshot=${png}`, `file://${path.resolve(out)}`], { stdio: 'ignore', timeout: 60000 });
    console.log(png);
  } else console.log(`${out}（Chrome が見つからないので、ブラウザで開いて見る）`);
} else console.log('status / todo / show / check / sheet のどれか（使い方はこのファイルの先頭）');
