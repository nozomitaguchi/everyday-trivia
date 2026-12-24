// 場面の図 food72：いちご（きほんの話と、つぶつぶの話）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, person, add } = window.AHA_SCENE;
  const f1 = v => +v.toFixed(1);
  // ---- いちごの部品 ----
  const lf = r => `<g transform="rotate(${r})"><path d="M0 0C-7 -2 -14 -8 -15 -14L-18 -17L-16 -21L-17 -26L-13 -28L-11 -33L-6 -33L0 -37L6 -33L11 -33L13 -28L17 -26L16 -21L18 -17L15 -14C14 -8 7 -2 0 0Z" fill="#5f9f6a"/><path d="M0 0C7 -2 14 -8 15 -14L18 -17L16 -21L17 -26L13 -28L11 -33L6 -33L0 -37Z" fill="#4a8758"/><path d="M0 -2V-31M0 -10l-9 -7M0 -10l9 -7M0 -19l-8 -6M0 -19l8 -6" stroke="#86b98a" stroke-width="1.200" fill="none"/></g>`;
  const BODY = 'M0 0C12 -5 22 1 21 13C19 28 8 38 0 41C-8 38 -19 28 -21 13C-22 1 -12 -5 0 0Z';
  const SIDE = 'M15 -1Q22 3 21 13C19 28 8 38 0 41Q-5 39 -9 35C10 32 18 18 15 -1Z';
  const HETA = 'M0 -6C-3 -3 -12 -6 -17 0C-10 0 -9 4 -7 7Q-3 3 0 8Q3 3 7 7C9 4 10 0 17 0C12 -6 3 -3 0 -6Z';
  const heta = `<path d="M-1.500 -4Q-1 -10 3 -13L5.500 -11.500Q2 -8 2 -4Z" fill="#6fa876"/><path d="${HETA}" fill="#4a8758"/><path d="M0 -6C3 -3 12 -6 17 0C10 0 9 4 7 7Q3 3 0 8Z" fill="#3d7049"/>`;
  const PTS = [[-8, 9], [1, 11], [10, 9], [-15, 13], [-5, 18], [5, 19], [14, 17], [-10, 26], [0, 27], [9, 26], [1, 35]];
  // 小さい いちご（へたの つけねが 0,0。高さ 41）
  const fruit = (c = '#d2503f', d = '#b03c30', s = '#f0cf73', h = '#eb9a8b') => `<path d="${BODY}" fill="${c}"/><path d="${SIDE}" fill="${d}"/><path d="M-16 6Q-18 12 -15 19" stroke="${h}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="${PTS.map(([a, b]) => `M${a} ${b - 0.8}v1.600`).join('')}" stroke="${s}" stroke-width="2.200" stroke-linecap="round"/>${heta}`;
  const G = (x, y, s, r, inner) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${inner}</g>`;
  const berry = (x, y, s, r = 0) => G(x, y, s, r, fruit());
  const green = (x, y, s, r = 0) => G(x, y, s, r, fruit('#bfd08e', '#9db56c', '#7d9448', '#dde6b8'));
  // 大きい いちご：つぶを 丸みに そって ならべる
  const ach = (x, y, r = 0, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${f1(s * 10) / 10})"><path d="M0 -1.900C1.300 -1 1.500 1.500 0 1.900C-1.500 1.500 -1.300 -1 0 -1.900Z" fill="#c9962f"/><path d="M-.2 -1.700C-1.400 -.5 -1.400 1.200 -.3 1.600C.4 .8 .4 -.8 -.2 -1.700Z" fill="#f2d587"/></g>`;
  const hw = y => { let x = 0; for (let t = 0; t <= 1; t += 0.02) { const u = 1 - t, Y = 13 * u * u * u + 84 * u * u * t + 114 * u * t * t + 41 * t * t * t; if (y < 13) return 17; if (Y <= y) x = 21 * u * u * u + 57 * u * u * t + 24 * u * t * t; } return x * 0.93; };
  const BIG = [];
  for (let j = 0; j < 7; j++) { const y = 7 + j * 4.7, w = hw(y), n = Math.max(1, Math.round(w / 3.6)); for (let i = 0; i < n; i++) { const a = ((i + (j % 2 ? 0.7 : 0.35)) / n * 2 - 1) * 1.15; BIG.push([w * Math.sin(a), y + 1.5 * Math.cos(a) - 1, -a * 0.3]); } }
  const seg = (l, k = 0, m = 0) => BIG.map(([a, b, c]) => `M${f1(a + k - l * c)} ${f1(b - l + m)}l${f1(2 * l * c)} ${f1(2 * l)}`).join('');
  const big = (x, y, s, r = 0) => G(x, y, s, r, `<path d="${BODY}" fill="#d2503f"/><path d="${SIDE}" fill="#b03c30"/><path d="M-17 5Q-19 11 -16.500 18" stroke="#eb9a8b" stroke-width="2.200" fill="none" stroke-linecap="round"/><g stroke-linecap="round"><path d="${seg(0.8, 0.1, 0.4)}" stroke="#a03327" stroke-width="3.200"/><path d="${seg(0.8)}" stroke="#c9962f" stroke-width="2.300"/><path d="${seg(0.6, -0.4, -0.1)}" stroke="#f2d587" stroke-width="1.100"/></g>${heta}`);
  // たてに切った いちご。つぶは 外がわの ふちに つく
  const cub = (p, t) => { const u = 1 - t; const q = k => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]; return [q(0), q(1)]; };
  const C1 = [[0, 0], [12, -5], [22, 1], [21, 13]], C2 = [[21, 13], [19, 28], [8, 38], [0, 41]];
  const RIM = [[C1, 0.72], [C1, 0.97], [C2, 0.2], [C2, 0.4], [C2, 0.6], [C2, 0.8]].map(([c, t]) => { const a = cub(c, t - 0.02), b = cub(c, t + 0.02), p = cub(c, t); return [p[0], p[1], Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI - 90]; });
  const rim = s => RIM.map(([a, b, r]) => ach(a, b, r, s) + ach(-a, b, -r, s)).join('');
  const cut = (x, y, s, r = 0, more = '') => G(x, y, s, r, `<path d="${BODY}" fill="#c4473a"/><path transform="translate(0 1.700) scale(.9 .905)" d="${BODY}" fill="#e98f80"/><path transform="translate(0 4) scale(.72 .75)" d="${BODY}" fill="#f2b5a6"/><path d="${RIM.map(([a, b]) => `M${f1(a * 0.22)} ${f1(12 + (b - 12) * 0.5)}L${f1(a * 0.86)} ${f1(12 + (b - 12) * 0.9)}M${f1(-a * 0.22)} ${f1(12 + (b - 12) * 0.5)}L${f1(-a * 0.86)} ${f1(12 + (b - 12) * 0.9)}`).join('')}" stroke="#fbe0d6" stroke-width=".7"/><path d="M0 5C5 4 6 10 5 16C4 23 2 28 0 31C-2 28 -4 23 -5 16C-6 10 -5 4 0 5Z" fill="#fdf0e6"/>${more}${rim(1.2)}${heta}`);
  const flo = (x, y, s = 1) => G(x, y, s, 0, `${[36, 108, 180, 252, 324].map(r => `<path d="M-3 -6L0 -15L3 -6Z" transform="rotate(${r})" fill="#5f9f6a"/>`).join('')}${[0, 72, 144, 216, 288].map(r => `<ellipse cy="-9" rx="6.600" ry="7.500" transform="rotate(${r})" fill="${r > 100 && r < 200 ? '#e4e3d8' : WHITE}"/>`).join('')}<circle r="5" fill="#e5b844"/><circle cx="-1.300" cy="-1.300" r="2" fill="#f2d376"/>`);
  // かぶ。k は 部品：l 葉、b 株、f 実、w 花
  const U = (n, k, x, y, s = 1, r = 0) => `<use href="#${n}-${k}" transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})"/>`;
  const defs = (n, more = '') => `<defs><g id="${n}-l">${lf(-68)}${lf(68)}${lf(0)}</g><g id="${n}-b"><path d="M0 0Q-16 -22 -32 -24M0 0Q16 -22 32 -24M0 0Q-6 -28 -17 -40M0 0Q6 -28 17 -40M0 0V-42" stroke="#7fae72" stroke-width="3" fill="none" stroke-linecap="round"/>${U(n, 'l', -32, -22, 0.55, -62)}${U(n, 'l', 32, -22, 0.55, 62)}${U(n, 'l', 0, -42, 0.62)}${U(n, 'l', -17, -36, 0.62, -28)}${U(n, 'l', 17, -36, 0.62, 28)}<path d="M-6 3Q-7 -6 -3 -10H3Q7 -6 6 3Q0 6 -6 3Z" fill="#7fae72"/></g>${more}</defs>`;
  const defF = n => `<g id="${n}-f">${fruit()}</g>`;
  // ---- ほかの くだもの（まんなかが 0,0、半径 15 くらい） ----
  const apple = (x, y, s) => G(x, y, s, 0, `<path d="M0 -10C8 -16 17 -10 16 1C15 11 8 16 0 14C-8 16 -15 11 -16 1C-17 -10 -8 -16 0 -10Z" fill="#cf4f3f"/><path d="M9 -13C16 -11 17 -4 16 1C15 11 8 16 0 14C10 10 14 -2 9 -13Z" fill="#aa3a30"/><path d="M0 -9Q0 -15 3 -19" stroke="#7a5638" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-10 -5Q-12 0 -10 5" stroke="#eda293" stroke-width="3" fill="none" stroke-linecap="round"/>`);
  const peach = (x, y, s) => G(x, y, s, 0, `<path d="M0 -15C10 -14 16 -6 16 2C15 11 8 15 0 15C-8 15 -15 11 -16 2C-16 -6 -8 -12 0 -15Z" fill="#f2b9a8"/><path d="M0 -15C10 -14 16 -6 16 2C15 11 8 15 0 15C12 8 10 -6 0 -15Z" fill="#e08f86"/><path d="M0 -15Q-7 0 -1 14" stroke="#d98a80" stroke-width="1.500" fill="none"/><path d="M1 -14Q9 -22 17 -17Q10 -11 1 -14Z" fill="#6fa86f"/>`);
  const pear = (x, y, s) => G(x, y, s, 0, `<path d="M0 -19C6 -19 6 -11 8 -5C10 0 15 3 14 8C13 14 7 16 0 16S-13 14 -14 8C-15 3 -10 0 -8 -5C-6 -11 -6 -19 0 -19Z" fill="#c9cf78"/><path d="M2 -19C6 -18 6 -11 8 -5C10 0 15 3 14 8C13 14 7 16 0 16C10 10 6 -8 2 -19Z" fill="#a6ae55"/><path d="M0 -18Q0 -23 3 -26" stroke="#7a5638" stroke-width="2" fill="none" stroke-linecap="round"/>`);
  const mikan = (x, y, s) => G(x, y, s, 0, `<ellipse rx="15" ry="12.500" fill="#eb9a3c"/><path d="M8 -10.500Q15 -7 15 0C15 7 8 12.500 0 12.500Q-4 12.500 -7 11Q12 9 8 -10.500Z" fill="#cc7a26"/><path d="M0 -8l-4 -2 3 -1.500 -1 -2 3 1 3 -2 0 3 3 1.500 -4 .5z" fill="#4a8758"/><path d="M-10 -4Q-11 0 -9 3" stroke="#f8cb8a" stroke-width="2.500" fill="none" stroke-linecap="round"/>`);
  const grapes = (x, y, s) => G(x, y, s, 0, `<path d="M0 -12V-20M-5 -20H6" stroke="#8a6a45" stroke-width="2.200" stroke-linecap="round"/>${[[-10, -9], [0, -10], [10, -9], [-6, -1], [5, -1], [-1, 7], [8, 5], [2, 14]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="5.800" fill="${[2, 4, 6, 7].includes(i) ? '#6b5a9a' : '#8573b4'}"/><circle cx="${a - 2}" cy="${b - 2}" r="1.500" fill="#cdc3e6"/>`).join('')}`);
  const melon = (x, y, s) => G(x, y, s, 0, `<path d="M-1 -15V-21M-7 -21H6" stroke="#6f9a55" stroke-width="3" stroke-linecap="round"/><circle r="16" fill="#a9c47c"/><path d="M8 -14A16 16 0 0 1 -8 14C6 12 14 -2 8 -14Z" fill="#86a65c"/><path d="M-12 -10Q-4 -4 -12 10M-4 -15Q6 -2 -4 15M7 -14Q13 0 7 14M-15 -4Q0 -10 15 -4M-15 5Q0 0 15 5" stroke="#dbe6b9" stroke-width="1.200" fill="none"/>`);
  const suika = (x, y, s) => G(x, y, s, 0, `<circle r="18" fill="#5c9a58"/><path d="M-11 -14Q-18 0 -11 14M0 -18Q-5 -8 0 0T0 18M11 -14Q18 0 11 14" stroke="#2f5f3d" stroke-width="3.600" fill="none"/><path d="M9 -15.500A18 18 0 0 1 -9 15.500C8 14 16 -2 9 -15.500Z" fill="#1f4a30" opacity=".25"/>`);
  const banana = (x, y, s, c = '#e8c24a', d = '#c99b2c', r = 0) => G(x, y, s, r, `<path d="M-30 -14C-26 8 -4 20 26 8L30 4L27 2C8 6 -12 0 -23 -16L-25 -21L-30 -20Z" fill="${c}"/><path d="M-30 -14C-26 8 -4 20 26 8L30 4C6 14 -20 4 -28 -17Z" fill="${d}"/><path d="M-30 -20L-25 -21L-26 -25H-30ZM27 2L30 4L33 2L30 0Z" fill="#7a5a38"/>`);
  const crate = (x, y, w, h, c = '#c99a68', d = '#a87a4c') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><path d="M${x} ${f1(y + h / 2)}h${w}" stroke="${d}" stroke-width="2"/><path d="M${x + w - 6} ${y}h4q2 0 2 2v${h - 4}q0 2 -2 2h-4z" fill="${d}"/>`;
  const ridge = (y, h, c = '#a87d55', d = '#c69c70') => `<path d="M0 ${y}Q160 ${y - 10} 320 ${y}V${h}H0Z" fill="${c}"/><path d="M0 ${y}Q160 ${y - 10} 320 ${y}V${y + 7}Q160 ${y - 3} 0 ${y + 7}Z" fill="${d}"/>`;
  const P = (x, y, s, o, more = '') => person(x, y, s, o) + (more ? G(x, y, s, 0, more) : '');
  const arm = (d, c) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" fill="none"/>`;
  const say = (cx, cy, s, tx, ty, size = 13) => { const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : 1), 0) * size + 18; return `<g class="lb"><path d="M${cx - 6} ${cy + 6}L${tx} ${ty}L${cx + 7} ${cy + 6}Z" fill="${WHITE}"/><rect x="${f1(cx - w / 2)}" y="${cy - 13}" width="${f1(w)}" height="26" rx="12" fill="${WHITE}"/>${T(cx, cy + size * 0.35, s, size, '', 'middle', 700)}</g>`; };
  // 線の ない 名札（数字は せまく 数える）
  const tl = (x, y, s, size = 12) => { const w = f1([...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /\d/.test(c) ? 0.62 : 1), 0) * size + 16); return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(x, f1(y + size * 0.36), s, size)}</g>`; };

  // ---------- いちねん ----------
  {
    const n = 'sbb-season';
    const q = (x, y, sky, g, g2, art, a, b) => `<g transform="translate(${x} ${y})"><rect width="160" height="120" fill="${sky}"/><path d="M0 82Q80 74 160 82V120H0Z" fill="${g}"/><path d="M0 98Q80 92 160 98V120H0Z" fill="${g2}"/>${art}</g>${tl(x + (x ? 134 : 27), y + 17, a, 13)}${tl(x + 80, y + 107, b)}`;
    const p = (s = 0.88, y = 88) => U(n, 'b', 80, y, s);
    add(n, '320 240', 'いちごの いちねん。あき すずしく ひが みじかく なると はなの もとが できる。ふゆは やすみ、はるに はなが さいて みが なる。なつは はなが つかない', `${defs(n, defF(n))}
      ${q(0, 0, '#f3dcd6', '#b58c62', '#9a7450', `${p()}${flo(66, 62, 0.75)}${flo(97, 60, 0.75)}${U(n, 'f', 52, 78, 0.5, 10)}${U(n, 'f', 110, 78, 0.5, -10)}`, 'はる', 'はなと み')}
      ${q(160, 0, '#bfe0e8', '#b98f5f', '#9f784e', `${sun(28, 24, 11)}${cloud(74, 17, 0.6)}${p()}`, 'なつ', 'はなは つかない')}
      ${q(0, 120, '#c9d6e2', '#e9eff2', '#d3dde3', `<path d="M18 50h.1M42 38h.1M62 20h.1M106 26h.1M126 44h.1M146 20h.1M24 74h.1M136 72h.1M88 12h.1" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>${p(0.55, 90)}<path d="M62 60Q80 46 98 60Q90 57 80 58T62 60Z" fill="${WHITE}"/><path d="M52 91Q80 82 108 91Q80 97 52 91Z" fill="${WHITE}"/>`, 'ふゆ', 'やすむ')}
      ${q(160, 120, '#f0d3a4', '#a67c52', '#8d6743', `${p()}<path d="M22 40l6 3 -2 6 -6 -2zM136 52l6 -2 1 6 -6 2zM46 20l5 3 -3 5 -5 -3z" fill="#d07a45"/><circle cx="80" cy="82" r="9" fill="#f6f0d0"/><path d="M80 74C85 77 86 84 80 89C74 84 75 77 80 74Z" fill="#9cc47c"/><path d="M80 74C85 77 86 84 80 89Z" fill="#7aa85c"/>`, 'あき', 'はなの もと')}
      <path d="M160 0V240M0 120H320" stroke="${WHITE}" stroke-width="4"/>
      <circle cx="160" cy="120" r="25" fill="${WHITE}"/><path d="M146 114A15 15 0 0 1 172 110" stroke="#e09d62" stroke-width="5" fill="none"/><path d="M178 116L166 113L175 103Z" fill="#e09d62"/><path d="M174 126A15 15 0 0 1 148 130" stroke="#e09d62" stroke-width="5" fill="none"/><path d="M142 124L154 127L145 137Z" fill="#e09d62"/>`);
  }

  // ---------- ひが みじかく なる ----------
  {
    const n = 'sbb-shortday', W = 184;
    const strip = (y, d, g, g2, sx) => `<rect y="${y}" width="${d}" height="78" fill="#cfe6ec"/><rect x="${d}" y="${y}" width="${f1(W - d)}" height="78" fill="#4f5d80"/>${sun(sx, y + 25, 12)}<path d="M${W - 17} ${y + 16}a10 10 0 1 0 6 16a12 12 0 0 1 -6 -16z" fill="#f2e3a8"/><path d="M0 ${y + 54}Q90 ${y + 46} ${W} ${y + 54}V${y + 78}H0Z" fill="${g}"/><path d="M${d} ${y + 50}Q150 ${y + 50} ${W} ${y + 54}V${y + 78}H${d}Z" fill="${g2}"/>`;
    add(n, '320 214', 'あきに、ひるが みじかく なって、きおんが さがると、かぶの なかで はなの もとが できる', `${defs(n)}
      ${bg(214, '#f0d9b4')}${strip(0, 138, '#8fb583', '#5f8268', 66)}${strip(78, 87.4, '#c99a5e', '#8a6a55', 42)}
      <path d="M0 78H184" stroke="${WHITE}" stroke-width="4"/>
      <path d="M184 106Q250 96 320 106V214H184Z" fill="#a87d55"/><path d="M0 156H184V214H0Z" fill="#8f6946"/><path d="M184 168Q250 160 320 168V214H184Z" fill="#8f6946"/><path d="M184 0V156" stroke="${WHITE}" stroke-width="4"/>
      <path d="M254 116Q244 136 232 146M257 118Q256 142 250 156M263 118Q266 142 270 156M266 116Q276 136 288 144" stroke="#dcc49c" stroke-width="2.200" fill="none" stroke-linecap="round"/>
      ${U(n, 'b', 260, 104, 1.08)}<path d="M242 124Q240 100 250 90H270Q280 100 278 124Q260 134 242 124Z" fill="#7fae72"/><path d="M270 90Q280 100 278 124Q270 128 262 128Q274 110 266 90Z" fill="#5f8f58"/>
      <circle cx="260" cy="110" r="12.500" fill="#f6f0d0"/><path d="M260 100C267 104 268 113 260 120C252 113 253 104 260 100Z" fill="#a9cf86"/><path d="M260 100C267 104 268 113 260 120Z" fill="#83b062"/><path d="M260 104Q257 111 260 117" stroke="${WHITE}" stroke-width="1.500" fill="none"/>
      <path d="M200 18q10 -7 20 0t20 0M272 14q8 -6 16 0t16 0" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M194 40l7 3 -2 7 -7 -2zM306 34l6 -2 1 6 -6 2z" fill="#d07a45"/>
      ${arrow(224, 140, 90, 34, '#e09d62', 9)}
      ${tl(76, 64, 'なつ：ひるが ながい')}${tl(78, 142, 'あき：ひるが みじかい')}
      ${tl(92, 186, 'すずしい ＋ みじかい ひ', 13)}${tag(262, 186, 'はなの もと', 260, 119, 13)}`);
  }

  // ---------- とれる つき ----------
  {
    const n = 'sbb-shun', x = i => 8 + i * 25.33 + 12.67;
    const row = (y, on) => Array.from({ length: 12 }, (_, i) => U(n, 'b', f1(x(i)), y, 0.3) + (on.includes(i + 1) ? U(n, 'f', f1(x(i) - 5), y - 3, 0.36, 8) + U(n, 'f', f1(x(i) + 5), y - 6, 0.36, -8) : '')).join('') + `<g class="lb">${Array.from({ length: 12 }, (_, i) => T(f1(x(i)), y + 30, i + 1, 12, on.includes(i + 1) ? '#8e2f25' : INK, 'middle', on.includes(i + 1) ? 700 : '')).join('')}</g>`;
    const mark = (a, b, y) => `<rect x="${f1(8 + (a - 1) * 25.33)}" y="${y}" width="${f1((b - a + 1) * 25.33)}" height="60" rx="7" fill="#f2b5a6"/>`;
    add(n, '320 246', 'いちごが とれる つき。1960ねんだいまでは 5〜6がつ。いまは ハウスで 11がつごろから 5がつごろまで', `${defs(n, defF(n))}
      ${bg(246, '#cfe6ec')}${sun(286, 24, 11)}${cloud(206, 24, 0.7)}<path d="M0 48Q90 32 180 44T320 42V116H0Z" fill="#a9c79a"/><rect y="66" width="320" height="42" fill="#c69c70"/>${mark(5, 6, 44)}<path d="M0 74H320V84H0Z" fill="#a87d55"/>
      ${row(74, [5, 6])}
      <rect y="108" width="320" height="138" fill="#b9cfae"/><path d="M4 218V154Q4 128 40 128H280Q316 128 316 154V218Z" fill="#e6f1f3"/>${mark(1, 5, 154)}${mark(11, 12, 154)}
      <path d="M4 184H316V194H4Z" fill="#a87d55"/>${row(184, [1, 2, 3, 4, 5, 11, 12])}
      <path d="M4 218V154Q4 128 40 128H280Q316 128 316 154V218M59 128V150M110 128V150M160 128V150M211 128V150M262 128V150M4 150H316" stroke="#8fa9b2" stroke-width="3" fill="none"/>
      ${tl(70, 18, 'むかし（はたけ）', 13)}${tl(66, 118, 'いま（ハウス）', 13)}
      <rect y="220" width="320" height="26" fill="#d9c08f"/>${T(160, 238, '1960ねんだいまでは はるから はつなつ', 13)}`);
  }

  // ---------- のうりんすいさんしょうの わけかた ----------
  {
    const n = 'sbb-veg';
    const tr = (x, y, s, c, d, f) => G(x, y, s, 0, `<path d="M-5 0Q-3 -20 -4 -34H4Q3 -20 6 0Z" fill="#8a6449"/><path d="M1 -34H4Q3 -20 6 0H1Z" fill="#6d4c36"/><circle cx="-11" cy="-46" r="16" fill="${c}"/><circle cx="12" cy="-45" r="16" fill="${d}"/><circle cx="0" cy="-60" r="17" fill="${c}"/>${f}`);
    const dots = (a, c, h) => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.800" fill="${c}"/><circle cx="${x - 1.4}" cy="${y - 1.4}" r="1.500" fill="${h}"/>`).join('');
    const A = [[-14, -44], [2, -63], [14, -47], [-4, -52]];
    const kuri = A.map(([x, y]) => `<path d="M${x} ${y - 7}l2 3 4 -1 -1 4 3 2 -4 2 0 4 -4 -2 -4 2 0 -4 -4 -2 3 -2 -1 -4 4 1z" fill="#c9b45c"/><circle cx="${x}" cy="${y + 0.5}" r="2.800" fill="#8a4f2e"/>`).join('');
    add(n, '320 224', 'のうりんすいさんしょうの わけかた。2ねん いじょう そだてる き や くさの み は くだもの（かじゅ）。メロン・いちご・スイカは やさい（かじつてき やさい）', `${defs(n, defF(n))}
      ${bg(224, '#f3e0c2')}<rect x="160" width="160" height="224" fill="#d5e8e6"/><path d="M0 100Q80 84 160 96V224H0Z" fill="#b7c48a"/><path d="M160 96Q240 84 320 100V224H160Z" fill="#a9c79a"/><path d="M0 150Q80 142 160 150V224H0Z" fill="#9aae6d"/><path d="M160 132H320V224H160Z" fill="#a87d55"/><path d="M160 132Q240 124 320 132V140Q240 132 160 140Z" fill="#c69c70"/>
      ${[30, 80, 130].map(x => shadow(x, 151, 22, 4)).join('')}${tr(30, 152, 1.05, '#6f9f5c', '#557f48', kuri)}${tr(80, 150, 1.05, '#7fae72', '#5f8f58', dots(A, '#cfd77c', '#eef0c0'))}${tr(130, 152, 1.05, '#5f9f6a', '#4a8758', dots(A, '#eb9a3c', '#f8cb8a'))}
      ${U(n, 'b', 240, 142, 0.72)}${U(n, 'f', 226, 132, 0.58, 10)}${U(n, 'f', 255, 132, 0.58, -10)}
      <path d="M168 152Q184 132 206 150M274 152Q296 132 316 150" stroke="#7fae72" stroke-width="3" fill="none"/>${shadow(188, 156, 18, 4)}${melon(188, 142, 0.95)}${shadow(293, 158, 20, 4)}${suika(293, 141, 1)}
      <rect x="158" width="4" height="196" fill="${WHITE}"/>
      ${tl(80, 20, 'くだもの（かじゅ）', 13)}${tl(240, 20, 'やさい', 13)}${tl(80, 174, 'クリ・ウメ・みかん')}${tl(240, 174, 'メロン・いちご・スイカ', 11.5)}
      <rect y="194" width="320" height="30" fill="#8fb07c"/>${T(160, 214, 'やさいの なかの「かじつてき やさい」', 13)}`);
  }

  // ---------- き か くさ か ----------
  {
    const n = 'sbb-tree-grass';
    add(n, '320 232', 'えんげいがくでは、きの みは くだもの、くさの みは やさい。みかんは きの み、いちごは くさの み', `${defs(n, defF(n))}
      ${bg(232, '#cfe6ec')}${cloud(276, 62, 0.9)}<path d="M0 134Q100 104 200 124T320 118V232H0Z" fill="#a9c79a"/><path d="M0 172Q160 160 320 172V232H0Z" fill="#a87d55"/><path d="M0 172Q160 160 320 172V179Q160 167 0 179Z" fill="#8fb07c"/>
      <path d="M72 176Q50 188 38 200M80 178Q76 194 80 204M92 176Q112 186 122 198" stroke="#8a6449" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M68 180Q76 140 70 104L84 98L98 102Q90 140 98 180Q84 186 68 180Z" fill="#96694a"/><path d="M98 102Q90 140 98 180Q92 183 86 183Q88 140 86 114Z" fill="#74503a"/>
      <circle cx="44" cy="92" r="28" fill="#5f9f6a"/><circle cx="122" cy="92" r="29" fill="#4a8758"/><circle cx="82" cy="72" r="36" fill="#5f9f6a"/><path d="M108 47A36 36 0 0 1 82 108Q112 84 108 47Z" fill="#4a8758"/><circle cx="70" cy="60" r="16" fill="#7fb585" opacity=".6"/>
      ${[[40, 96], [64, 74], [92, 58], [96, 90], [124, 84], [70, 104], [128, 106]].map(([x, y]) => mikan(x, y, 0.55)).join('')}
      ${P(146, 184, 1.05, { top: '#e5b844', long: true, arm: `${arm('M6 -21.500L9 -13.500', '#e5b844')}${arm('M-6 -21.500L-10 -29', '#e5b844')}` })}
      <path d="M232 176Q226 190 216 198M240 178V204M248 176Q254 190 264 198" stroke="#dcc49c" stroke-width="2.200" fill="none" stroke-linecap="round"/>${U(n, 'b', 240, 172, 1)}${flo(256, 150, 0.7)}${U(n, 'f', 222, 156, 0.6, 12)}${U(n, 'f', 272, 158, 0.6, -12)}
      ${tl(160, 18, 'わける めじるしは「き か くさ か」', 13)}${tl(82, 214, 'きの み → くだもの')}${tl(240, 214, 'くさの み → やさい')}`);
  }

  // ---------- よびなの ひょう ----------
  {
    const n = 'sbb-table';
    const row = (y, c, d, art, a, b) => `<rect y="${y}" width="320" height="66" fill="${c}"/><rect y="${y + 50}" width="320" height="16" fill="${d}"/>${art}${tl(208, y + 17, a)}<g class="lb">${T(208, y + 43, b, 16, '', 'middle', 700)}</g>`;
    add(n, '320 228', 'いちごの よびなは みかたで かわる。しょくぶつとしては たねんそう、のうりんすいさんしょうでは やさい、うりばでは くだもの', `${defs(n, defF(n))}
      ${row(0, '#d3e4cc', '#a87d55', `${U(n, 'b', 54, 52, 0.8)}${flo(66, 36, 0.55)}${U(n, 'f', 38, 42, 0.42, 10)}`, 'しょくぶつとして', 'たねんそう（くさ）')}
      ${row(66, '#cfe2ea', '#8fb07c', `${U(n, 'f', 36, 84, 0.72, 6)}${U(n, 'f', 70, 84, 0.72, -6)}${U(n, 'f', 53, 82, 0.76)}${crate(16, 100, 76, 26)}`, 'のうりんすいさんしょう', 'やさい')}
      ${row(132, '#f3dcc6', '#b98a63', `<path d="M10 140H98V148H10Z" fill="#c9634e"/><path d="M10 148q7.300 9 14.700 0t14.700 0 14.700 0 14.700 0 14.700 0 14.500 0z" fill="${WHITE}"/>${shadow(54, 188, 38, 4)}${U(n, 'f', 34, 166, 0.45)}${U(n, 'f', 54, 164, 0.5)}${U(n, 'f', 74, 166, 0.45)}<path d="M18 172H90L84 188H24Z" fill="#dcecf0"/><path d="M76 172H90L84 188H72Z" fill="#b5d0d8"/>`, 'うりば・たべかた', 'くだもの')}
      <path d="M0 66H320M0 132H320" stroke="${WHITE}" stroke-width="3"/>
      <rect y="198" width="320" height="30" fill="#e0b96a"/>${T(160, 218, 'みかたで よびなが かわる', 14)}`);
  }

  // ---------- ふたつの よびかた ----------
  {
    const n = 'sbb-two-names';
    add(n, '320 226', 'ひとつの いちごに、はたけでは「やさい」、おみせでは「くだもの」の ふたつの よびかた', `${defs(n)}
      ${bg(226, '#cfe6ec')}<path d="M0 98Q80 80 160 92V226H0Z" fill="#a9c79a"/><path d="M0 142Q80 132 160 142V226H0Z" fill="#a87d55"/>${U(n, 'b', 20, 146, 0.5)}${U(n, 'b', 108, 142, 0.45)}
      <rect x="160" width="160" height="226" fill="#f3dcc6"/><path d="M196 86H320V94H196Z" fill="#a87a4c"/>${mikan(210, 79, 0.6)}${mikan(228, 79, 0.6)}${apple(290, 76, 0.6)}${apple(309, 76, 0.6)}<rect x="160" y="142" width="160" height="84" fill="#c99a68"/><rect x="160" y="142" width="160" height="8" fill="#ddb78b"/>
      ${P(60, 186, 1.9, { top: '#6a98bd', bottom: '#5a5f70' }, '<path d="M-14 -36Q0 -33 14 -36Q10 -39 7 -39Q6 -46 0 -46T-7 -39Q-10 -39 -14 -36Z" fill="#e3c57e"/><path d="M7 -39Q6 -46 0 -46Q5 -42 4 -38Z" fill="#c4a45c"/>')}
      ${P(260, 186, 1.9, { top: '#c9634e', bottom: '#5a5f70', long: true }, '<path d="M-5 -20H5L6 -8H-6Z" fill="#fffdf8"/>')}
      <rect x="158" width="4" height="190" fill="${WHITE}"/><circle cx="160" cy="128" r="46" fill="#f7e6c4"/>${big(160, 104, 1.45)}
      ${say(60, 62, 'やさい', 62, 96, 15)}${say(262, 52, 'くだもの', 260, 98, 15)}
      ${tl(50, 18, 'はたけでは')}${tl(270, 19, 'おみせでは')}
      <rect y="192" width="320" height="34" fill="#e0b96a"/>${T(160, 214, 'どちらも まちがいでは ない', 14)}`);
  }

  // ---------- みの あつまり ----------
  {
    const n = 'sbb-aggregate';
    add(n, '320 224', 'いちご 1こは、つぶ（み）が 200から 300ほど あつまった もの。あかい ところは はなの つけね', `
      ${bg(224, '#8fb3a6')}<path d="M0 60H320M0 124H320M0 188H320M64 0V224M224 0V224" stroke="#a3c2b7" stroke-width="10"/>
      ${shadow(84, 186, 74, 10)}<ellipse cx="82" cy="170" rx="74" ry="20" fill="${WHITE}"/><ellipse cx="82" cy="168" rx="55" ry="13" fill="#e2e8e6"/>${big(82, 42, 3.1)}
      <path d="M176 34H312V166H176Z" fill="#6f9488" opacity=".5"/><path d="M174 30H310V162H174Z" fill="#fbf4e2"/>
      <g fill="none" stroke-linecap="round"><path d="${Array.from({ length: 10 }, (_, i) => `M187 ${43 + i * 11.8}h110`).join('')}" stroke="#b98a2e" stroke-width="3.800" stroke-dasharray="0 4.583"/></g>
      ${arrow(171, 108, 90, 20, '#e09d62', 9)}
      ${tl(240, 182, 'つぶ ＝ み', 14)}${tl(240, 207, '200〜300こ くらい', 13)}${tag(74, 207, 'はなの つけね', 77.5, 120.5, 13)}`);
  }

  // ---------- くだものの ふたつの なかま ----------
  {
    const n = 'sbb-climacteric';
    const puff = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-9 -9 9 -15 0 -25S9 -41 0 -48" stroke="#8573b4" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    add(n, '320 224', 'くだものの ふたつの なかま。じゅくす ときに いきが ふえて エチレンを だす なかま（りんご・もも）と、ふえない なかま（みかん・ぶどう・いちご）', `<defs>${defF(n)}</defs>
      ${bg(224, '#eadcc3')}<rect x="160" width="160" height="224" fill="#cfdfe6"/><rect y="148" width="320" height="76" fill="#b98a63"/><rect y="148" width="320" height="9" fill="#d3aa80"/>
      ${puff(34, 104, 0.75)}${puff(58, 98, 0.9)}${puff(80, 104, 0.7)}${puff(104, 98, 0.9)}${puff(126, 104, 0.75)}
      ${shadow(80, 166, 66, 6)}${apple(38, 126, 1)}${peach(122, 126, 1)}${peach(97, 124, 1)}${apple(64, 122, 1.1)}<path d="M14 134H146L136 166H24Z" fill="#d9b278"/><path d="M128 134H146L136 166H116Z" fill="#b98f54"/><path d="M17 144H143M20 155H140" stroke="#b98f54" stroke-width="2"/>
      ${shadow(240, 166, 66, 6)}${mikan(192, 126, 1)}${mikan(208, 116, 0.9)}${grapes(240, 114, 1.05)}${U(n, 'f', 272, 102, 0.8, 6)}${U(n, 'f', 292, 108, 0.75, -8)}<path d="M174 134H306L296 166H184Z" fill="#d9b278"/><path d="M288 134H306L296 166H276Z" fill="#b98f54"/><path d="M177 144H303M180 155H300" stroke="#b98f54" stroke-width="2"/>
      <rect x="158" width="4" height="224" fill="${WHITE}"/>
      ${tl(80, 18, 'いきが ふえる', 13)}${tl(80, 41, 'エチレンを だす', 13)}${tl(240, 18, 'いきは ふえない', 13)}
      ${tl(80, 193, 'りんご・もも', 13)}${tl(240, 193, 'みかん・ぶどう・いちご', 11.5)}`);
  }

  // ---------- あとで あまく なる？ ----------
  {
    const n = 'sbb-nostarch';
    const bunch = (x, y, c, d) => `${shadow(x, y + 22, 36, 4)}${banana(x + 2, y - 6, 0.95, c, d, -6)}${banana(x, y + 4, 1, c, d)}`;
    add(n, '320 246', 'バナナは みどりの うちに とって、あとで エチレンで あまく する。いちごは あとで とうに かわる でんぷんが ほとんど ないので、あかく じゅくしてから とる', `${defs(n, defF(n))}
      ${bg(246, '#dbe3d6')}<path d="M0 78H320V108H0Z" fill="#c99a68"/><path d="M0 78H320V84H0Z" fill="#ddb78b"/>
      <rect x="190" width="130" height="78" fill="#f3dfa8"/><path d="M190 0V78" stroke="${WHITE}" stroke-width="4"/>
      ${bunch(74, 56, '#9cbb62', '#7a9a45')}${bunch(256, 56, '#ecc84e', '#cb9d2e')}${arrow(184, 52, 90, 46, '#e09d62', 9)}
      <path d="M0 108H320V246H0Z" fill="#cfe6ec"/><path d="M0 142Q160 126 320 142V246H0Z" fill="#a9c79a"/>${ridge(182, 246)}
      ${U(n, 'b', 100, 192, 0.88)}${green(62, 170, 0.72, 8)}${U(n, 'f', 132, 166, 0.8, -8)}
      ${P(204, 214, 1.55, { top: '#e5b844', bottom: '#4f6f8c', arm: `${arm('M6 -21.500L9 -13.500', '#e5b844')}${arm('M-6 -21.500L-16 -20', '#e5b844')}<circle cx="-18.500" cy="-20" r="2.200" fill="#f3cfae"/><circle cx="9.300" cy="-12" r="1.800" fill="#f3cfae"/>` })}<path d="M158 180Q152 164 141 158" stroke="#7fae72" stroke-width="2.500" fill="none"/>
      ${U(n, 'f', 164, 176, 0.62)}
      ${tl(74, 94, 'バナナ：みどりで とる')}${tl(256, 94, 'あとで あまく')}
      ${tl(160, 122, 'いちご：あかく なってから とる')}
      <rect y="218" width="320" height="28" fill="#e0b96a"/>${T(160, 237, 'あまく なる もと（でんぷん）が ほとんど ない', 13)}`);
  }

  // ---------- とれた りょう ----------
  {
    const n = 'sbb-harvest', K = 288 / 156600;
    const bar = (y, v, s, c, d, id) => { const w = f1(v * K); return `<clipPath id="${n}-${id}"><rect x="16" y="${y - 24}" width="${w}" height="60"/></clipPath>${shadow(16 + w / 2, y + 27, w / 2, 4)}<g clip-path="url(#${n}-${id})">${Array.from({ length: 17 }, (_, i) => U(n, 'f', 24 + i * 17.5, y - 10 + (i % 2) * 3, 0.5, i % 2 ? 8 : -8)).join('')}</g><rect x="16" y="${y}" width="${w}" height="27" fill="${c}"/><path d="M16 ${y + 20}h${w}v7h-${w}z" fill="${d}"/><g class="lb">${T(16 + w / 2, y + 15.5, s, 15, '#fffdf8', 'middle', 700)}</g>`; };
    add(n, '320 246', '2024ねんの にっぽんの いちご。はたけの ひろさ 4700ヘクタール、とれた りょう 15まん6600トン、だした りょう 14まん5400トン', `<defs>${defF(n)}<g id="${n}-t"><path d="M-12 0Q-14 -9 -7 -10Q-6 -17 0 -16Q7 -17 7 -10Q14 -9 12 0Z" fill="#5f9f6a"/><path d="M3 -16Q7 -16 7 -10Q14 -9 12 0H2Q8 -6 3 -16Z" fill="#4a8758"/><circle cx="-5" cy="-3" r="2.600" fill="#d2503f"/><circle cx="6" cy="-4" r="2.600" fill="#d2503f"/></g></defs>
      ${bg(246, '#cfe6ec')}<path d="M0 30Q90 14 180 26T320 22V246H0Z" fill="#a9c79a"/><path d="M0 174H320V246H0Z" fill="#a87d55"/><path d="M0 174H320V180H0Z" fill="#c69c70"/><path d="M0 214H320V246H0Z" fill="#8f6946"/>
      ${Array.from({ length: 12 }, (_, i) => U(n, 't', 14 + i * 26.5, 196, 0.9)).join('')}
      ${bar(56, 156600, '15まん6600トン', '#b9803f', '#96642c', 'a')}${bar(135, 145400, '14まん5400トン', '#5e86a0', '#48697f', 'b')}
      ${tl(62, 17, 'とれた りょう', 13)}${tl(92, 100, 'おみせへ だした りょう', 13)}
      ${tl(160, 222, 'はたけ 4700ヘクタール（2024ねん）', 13)}`);
  }

  // ---------- とちぎ ----------
  {
    const n = 'sbb-tochigi', W = 288, w = f1(W * 25700 / 156600);
    const tk = Array.from({ length: 57 }, (_, i) => f1(19 + i * 5.036));
    add(n, '320 226', 'とちぎけんは 1968ねんから 2024ねんまで 57ねん つづけて いちごの とれる りょう にっぽんいち。2024ねんは 2まん5700トン', `<defs>${defF(n)}<clipPath id="${n}-a"><rect x="16" y="20" width="${w}" height="60"/></clipPath><clipPath id="${n}-c"><rect x="${16 + w}" y="20" width="${f1(W - w)}" height="60"/></clipPath></defs>
      ${bg(226, '#dbe8dc')}<path d="M0 118L42 74L70 100L104 62L150 106L196 78L240 108L284 84L320 106V150H0Z" fill="#a9bfb9"/><path d="M0 136Q160 108 320 136V226H0Z" fill="#a9c79a"/><rect y="156" width="320" height="70" fill="#a87d55"/><rect y="156" width="320" height="6" fill="#c69c70"/>
      <g clip-path="url(#${n}-c)" opacity=".38">${Array.from({ length: 15 }, (_, i) => U(n, 'f', 60 + i * 17.5, 42 + (i % 2) * 3, 0.5)).join('')}</g><g clip-path="url(#${n}-a)">${[24, 41, 58].map((x, i) => U(n, 'f', x, 42 + (i % 2) * 3, 0.5)).join('')}</g>
      <rect x="16" y="52" width="${W}" height="24" fill="#d8c8a6"/><rect x="16" y="52" width="${w}" height="24" fill="#c9503f"/><path d="M16 71H${16 + w}V76H16Z" fill="#a63c30"/><path d="M${16 + w} 71H304V76H${16 + w}Z" fill="#b9a67e"/>
      ${tag(84, 20, 'とちぎ', 40, 62, 13)}${tl(160, 96, 'ぜんこく 15まん6600トンの うち 2まん5700トン', 12)}
      <path d="${tk.map(x => `M${x} 157V145`).join('')}" stroke="#4a8758" stroke-width="2.600" stroke-linecap="round"/><path d="${tk.map(x => `M${x} 144h.1`).join('')}" stroke="#d2503f" stroke-width="4.200" stroke-linecap="round"/>
      <g class="lb">${T(16, 178, '1968', 13, '#fffdf8', 'start', 700)}${T(304, 178, '2024', 13, '#fffdf8', 'end', 700)}</g><path d="M58 173.500H258" stroke="#e8cfa8" stroke-width="2.500"/><path d="M262 173.500l-9 -5v10z" fill="#e8cfa8"/>
      ${tl(160, 203, '57ねん つづけて にっぽんいち', 14)}`);
  }

  // ---------- ビタミンC ----------
  {
    const n = 'sbb-vitc';
    add(n, '320 222', 'いちごの ビタミンCは 100グラムに 62ミリグラム。1にち 10から 11つぶで 1にちぶん。みかんや グレープフルーツの やく 2ばい', `<defs>${defF(n)}</defs>
      ${bg(222, '#e6cfa6')}<path d="M0 0H320V108H0Z" fill="#9fbfc9"/><path d="M0 108H320V114H0Z" fill="#7fa3af"/><path d="M0 24H320M0 84H320M40 0V108M160 0V108M280 0V108" stroke="#b3cfd7" stroke-width="7"/>
      ${shadow(160, 80, 150, 12)}<ellipse cx="160" cy="66" rx="152" ry="26" fill="${WHITE}"/><ellipse cx="160" cy="64" rx="136" ry="18" fill="#e3e9e8"/>
      ${Array.from({ length: 11 }, (_, i) => (i === 10 ? '<g opacity=".55">' : '') + U(n, 'f', f1(33 + i * 25.4), 46, 0.56) + (i === 10 ? '</g>' : '')).join('')}
      ${tl(160, 19, '10〜11つぶで 1にちぶんの ビタミンC', 13)}
      ${G(34, 134, 0.72, 0, fruit())}${mikan(34, 190, 1)}
      <rect x="64" y="134" width="240" height="28" rx="5" fill="#d2503f"/><path d="M64 154H304V157Q304 162 299 162H69Q64 162 64 157Z" fill="#b03c30"/><rect x="64" y="176" width="120" height="28" rx="5" fill="#eb9a3c"/><path d="M64 196H184V199Q184 204 179 204H69Q64 204 64 199Z" fill="#cc7a26"/><path d="M184 164V210" stroke="${INK}" stroke-width="1.500" stroke-dasharray="4 3"/>
      <g class="lb">${T(74, 152, 'いちご', 13, '#fffdf8', 'start', 700)}${T(294, 152, '100グラムに 62ミリグラム', 12, '#fffdf8', 'end', 700)}${T(124, 194, 'みかん', 13, '#fffdf8', 'middle', 700)}</g>${tl(252, 190, 'みかんの やく 2ばい', 12)}`);
  }

  // ---------- みてみよう：どっちの うりば ----------
  {
    const n = 'sbb-look-shelf';
    const nasu = (x, y) => `<path d="M${x - 6} ${y - 10}Q${x - 11} ${y + 12} ${x} ${y + 13}T${x + 6} ${y - 10}Z" fill="#6b5a8a"/><path d="M${x + 6} ${y - 10}Q${x + 11} ${y + 12} ${x} ${y + 13}Q${x + 5} ${y} ${x + 2} ${y - 10}Z" fill="#4f4270"/><path d="M${x - 7} ${y - 9}Q${x} ${y - 17} ${x + 7} ${y - 9}L${x} ${y - 6}Z" fill="#5f9f6a"/>`;
    const nin = (x, y) => `<path d="M${x - 6} ${y - 8}H${x + 6}Q${x + 4} ${y + 10} ${x} ${y + 15}Q${x - 4} ${y + 10} ${x - 6} ${y - 8}Z" fill="#e58a3c"/><path d="M${x} ${y - 8}l-6 -9M${x} ${y - 8}v-11M${x} ${y - 8}l6 -9" stroke="#5f9f6a" stroke-width="2.500" stroke-linecap="round"/>`;
    const cab = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="#a9cf8a"/><path d="M${x + 7} ${y - 13}A15 15 0 0 1 ${x - 6} ${y + 14}Q${x + 9} ${y + 4} ${x + 7} ${y - 13}Z" fill="#83b062"/><path d="M${x - 8} ${y - 8}Q${x} ${y} ${x - 4} ${y + 10}M${x + 3} ${y - 10}Q${x + 2} ${y} ${x + 8} ${y + 5}" stroke="#d9ebc0" stroke-width="1.800" fill="none"/>`;
    const sh = (x, c, d) => `<rect x="${x}" y="40" width="140" height="138" fill="#eef0ea"/><rect x="${x}" y="8" width="140" height="28" rx="4" fill="${c}"/><rect x="${x}" y="31" width="140" height="5" fill="${d}"/><path d="M${x} 94h140v12h-140zM${x} 150h140v28h-140z" fill="${c}"/><path d="M${x} 102h140v4h-140zM${x} 158h140v4h-140z" fill="${d}"/>`;
    add(n, '320 236', 'みてみよう。スーパーで、いちごが やさいの うりばと くだものの うりば、どちらに あるか、よそうしてから みる', `<defs>${defF(n)}</defs>
      ${room(236, 178, '#d9d2c4', '#c9b594')}${sh(10, '#5f9f7f', '#4a8468')}${sh(170, '#e09d62', '#bf7d45')}
      ${cab(32, 80)}${cab(62, 80)}${nasu(90, 81)}${nasu(108, 81)}${nasu(126, 81)}${nin(28, 135)}${nin(46, 135)}${nin(64, 135)}
      ${apple(192, 80, 0.95)}${apple(224, 80, 0.95)}${mikan(256, 82, 0.9)}${mikan(284, 82, 0.9)}${grapes(292, 132, 0.95)}${banana(262, 140, 0.68)}
      <g class="lb">${T(80, 27, 'やさい', 15, '#fffdf8', 'middle', 700)}${T(240, 27, 'くだもの', 15, '#fffdf8', 'middle', 700)}</g>
      ${shadow(160, 222, 22, 4)}${P(160, 222, 1.7, { top: '#6a98bd', long: true, hair: '#6b4a35' })}
      <circle cx="160" cy="122" r="26" fill="${WHITE}"/><circle cx="161" cy="151" r="3" fill="${WHITE}"/>${U(n, 'f', 152, 108, 0.75)}<g class="lb">${T(175, 131, '？', 19, '#b8503c', 'middle', 700)}</g>
      ${tl(248, 210, 'いちごは どっち？', 14)}`);
  }

  // ---------- みてみよう：ラベル ----------
  {
    const n = 'sbb-look-label';
    add(n, '320 226', 'みてみよう。いちごの パックの ラベルで、どこの けんで とれたかを みる', `<defs>${defF(n)}</defs>
      ${bg(226, '#d5e3e6')}<path d="M0 34H320V44H0Z" fill="#b5c8cd"/>${[30, 66, 102].map(x => U(n, 'f', x, 10, 0.55)).join('')}<path d="M12 20H120L114 34H18Z" fill="${WHITE}" opacity=".85"/>${[218, 254, 290].map(x => U(n, 'f', x, 10, 0.55)).join('')}<path d="M200 20H308L302 34H206Z" fill="${WHITE}" opacity=".85"/>
      <rect y="150" width="320" height="76" fill="#c99a68"/><rect y="150" width="320" height="9" fill="#ddb78b"/>
      ${shadow(122, 178, 104, 9)}${[42, 82, 122, 162, 202].map((x, i) => U(n, 'f', x, 62 + (i % 2) * 4, 1, i % 2 ? 6 : -5)).join('')}${[62, 102, 142, 182].map((x, i) => U(n, 'f', x, 82, 1.05, i % 2 ? 8 : -6)).join('')}
      <path d="M14 98H230L214 178H30Z" fill="#e9f4f6" opacity=".72"/><path d="M196 98H230L214 178H188Z" fill="#a9c9d3" opacity=".6"/><path d="M10 94H234V101H10Z" fill="${WHITE}"/><path d="M28 108L38 168" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
      <path d="M124 112H206V160H124Z" fill="#fbf0cf"/><path d="M124 112H206V120H124Z" fill="#5f9f7f"/><g class="lb">${T(165, 145, '○○けん', 18, '', 'middle', 700)}</g>
      ${P(278, 222, 2.5, { top: '#e5b844', legs: false, hair: '#5a4334', arm: `${arm('M6 -21.500L9 -13.500', '#e5b844')}${arm('M-6 -21L-13 -17L-22 -23', '#e5b844')}<path d="M-23 -24L-28 -28" stroke="#f3cfae" stroke-width="3" stroke-linecap="round"/><circle cx="-23" cy="-24" r="2.400" fill="#f3cfae"/>` })}
      <rect y="190" width="320" height="36" fill="#e0b96a"/>${T(160, 213, 'どこの けん？ なんかい いって くらべる', 14)}`);
  }

  // ---------- みてみよう：2つの れつ ----------
  {
    const n = 'sbb-look-fruits';
    const bin = (x, y, a) => `${a}<path d="M${x - 58} ${y}H${x + 58}L${x + 52} ${y + 18}H${x - 52}Z" fill="#b9845a"/><path d="M${x + 44} ${y}H${x + 58}L${x + 52} ${y + 18}H${x + 38}Z" fill="#96663f"/><path d="M${x - 56} ${y + 8}H${x + 56}" stroke="#96663f" stroke-width="1.800"/>`;
    const r3 = (f, x, y, s, g = 30) => [-1, 0, 1].map(i => f(x + i * g, y, s)).join('');
    const eth = x => `<path d="M${x} 36q-6 6 0 12t0 12" stroke="#8573b4" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
    add(n, '320 250', 'みてみよう。くだものうりばで、じゅくす ときに エチレンを だす なかま（りんご・もも・ようなし）と、ださない なかま（いちご・ぶどう・みかん）を、2つの れつに わけて みる', `<defs>${defF(n)}</defs>
      ${bg(250, '#f0e0c8')}<path d="M8 34H152V212H8Z" fill="#dccbe0"/><path d="M168 34H312V212H168Z" fill="#cfe0dc"/>
      ${eth(18)}${eth(142)}
      ${bin(80, 74, r3(apple, 80, 62, 0.95, 32))}${bin(80, 130, r3(peach, 80, 118, 0.95, 32))}${bin(80, 188, r3(pear, 80, 177, 1, 32))}
      ${bin(240, 74, [-36, -12, 12, 36].map((d, i) => U(n, 'f', 240 + d, 49, 0.75, i % 2 ? 6 : -6)).join(''))}${bin(240, 130, r3(grapes, 240, 114, 0.95, 32))}${bin(240, 188, r3(mikan, 240, 178, 1, 32))}
      <path d="M160 28V212" stroke="#b07f58" stroke-width="2.500" stroke-dasharray="6 5"/>
      <rect y="212" width="320" height="38" fill="#c3a27c"/>
      ${tl(80, 18, 'エチレンを だす', 13)}${tl(240, 18, 'ださない', 13)}${tl(80, 230, 'りんご・もも・ようなし', 11.5)}${tl(240, 230, 'いちご・ぶどう・みかん', 11.5)}`);
  }

  // ---------- つぶ 1つが み ----------
  add('sb-achene-fruit', '320 226', 'いちごの つぶつぶ ひとつ ひとつが、ほんとうの「み」。なまえは そうか', `
    ${room(226, 126, '#dbe6dc', '#d3ab7e')}<path d="M0 196H320V226H0Z" fill="#b98a63"/>
    ${P(42, 196, 2.3, { top: '#6a98bd', legs: false, long: true, hair: '#6b4a35' })}<path d="M0 158H320V196H0Z" fill="#d3ab7e"/><path d="M0 158H320V164H0Z" fill="#e6c69e"/>
    ${shadow(130, 180, 42, 6)}${big(130, 74, 2.55)}
    <ellipse cx="252" cy="172" rx="56" ry="12" fill="#5e86a0"/><ellipse cx="252" cy="169" rx="56" ry="12" fill="#a9cbdc"/><ellipse cx="252" cy="169" rx="40" ry="8" fill="#c9e0ea"/>
    <path d="M184 122Q214 92 232 118" stroke="#e09d62" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M240 128L224 120L236 110Z" fill="#e09d62"/>
    <g transform="translate(252 142)"><path d="M0 -26C16 -13 18 18 0 25C-18 18 -16 -13 0 -26Z" fill="#c9962f"/><path d="M-2 -24C-17 -8 -16 16 -4 22C6 10 6 -10 -2 -24Z" fill="#eccb6c"/><path d="M-9 -4Q-10 4 -7 10" stroke="#fbeeb8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0 -25Q4 -34 10 -35" stroke="#a87a35" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    ${say(72, 26, 'つぶつぶは たね？', 52, 92, 13)}
    ${tl(240, 28, 'つぶ 1つ ＝ み 1つ', 14)}${tl(240, 54, 'なまえは「そうか」', 13)}`);

  // ---------- つぶの なか ----------
  add('sb-inside', '320 240', 'つぶを わった だんめん。そとは かたい かわ。なかに たねが 1つ。たねの なかに めの あかちゃん', `
    ${bg(240, '#e6ddc6')}<path d="M0 150Q46 150 62 178Q100 206 140 178Q156 148 320 158V240H0Z" fill="#d2503f"/><path d="M0 178Q50 176 70 200Q104 218 136 200Q160 174 320 182V240H0Z" fill="#b03c30"/><path d="M12 158Q34 156 48 168" stroke="#eb9a8b" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M100 20Q106 8 118 6" stroke="#96702a" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M100 16C146 44 160 134 140 168C130 188 114 196 100 197C86 196 70 188 60 168C40 134 54 44 100 16Z" fill="#c9962f"/><path d="M100 16C146 44 160 134 140 168C130 188 114 196 100 197C140 160 140 66 100 16Z" fill="#a87722"/>
    <path d="M100 34C133 56 145 132 129 162C121 176 110 181 100 182C90 181 79 176 71 162C55 132 67 56 100 34Z" fill="#8a5f2a"/><path d="M100 39C129 60 141 132 126 160C119 172 109 177 100 178C91 177 81 172 74 160C59 132 71 60 100 39Z" fill="#f1e2bd"/>
    <path d="M100 52C104 58 106 66 107 74C126 88 132 134 120 154C115 164 107 168 100 169C93 168 85 164 80 154C68 134 74 88 93 74C94 66 96 58 100 52Z" fill="#a9cf86"/><path d="M100 52C104 58 106 66 107 74C126 88 132 134 120 154C115 164 107 168 100 169Z" fill="#83b062"/><path d="M100 78V168" stroke="#e6f2cf" stroke-width="2.200"/><path d="M84 98Q78 120 84 140" stroke="#cfe6b4" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${tag(244, 34, 'そとの かたい かわ', 133, 58, 13)}${tl(244, 56, '（みの かべ）')}
    ${tag(244, 94, 'たね 1つ', 130, 118, 13)}
    ${tag(244, 128, 'めの あかちゃん', 112, 142, 13)}${tl(244, 150, '（はい）')}
    ${big(38, 24, 0.95)}<circle cx="39" cy="43" r="5" fill="none" stroke="${WHITE}" stroke-width="2"/><path d="M44 42L66 66" stroke="${WHITE}" stroke-width="2"/>
    ${tl(172, 220, 'つぶの なか（おおきく した え）', 13)}`);

  // ---------- めしべから つぶへ ----------
  {
    const pis = (x, y, s, c = '#cfe0a0', d = '#a9c47c') => G(x, y, s, 0, `<path d="M4 -12C14 -20 10 -40 14 -56" stroke="${d}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="14.500" cy="-59" rx="6" ry="4" fill="#e8d36c"/><path d="M0 -34C13 -30 15 -6 0 0C-15 -6 -13 -30 0 -34Z" fill="${c}"/><path d="M0 -34C13 -30 15 -6 0 0C8 -10 7 -26 0 -34Z" fill="${d}"/>`);
    add('sb-pistil-to-achene', '320 226', 'めしべ 1ぽんの ねもとが そだって、つぶ 1つに なる。なかには たねの もと（はいしゅ）が 1つ', `
      ${bg(226, '#e9efdc')}<rect x="160" width="160" height="226" fill="#f6e0d2"/>
      <path d="M0 168Q80 132 160 168V226H0Z" fill="#b5cf86"/><path d="M0 188Q80 156 160 188V226H0Z" fill="#94b566"/>
      <path d="M160 160Q190 136 206 148Q240 178 274 148Q290 136 320 160V226H160Z" fill="#d2503f"/><path d="M160 186Q190 164 210 174Q240 192 270 174Q290 164 320 186V226H160Z" fill="#b03c30"/>
      ${pis(22, 162, 0.72)}${pis(140, 163, 0.72)}${pis(48, 154, 0.8)}${pis(118, 154, 0.8)}
      ${pis(82, 158, 1.75)}<ellipse cx="82" cy="129" rx="12" ry="16" fill="#eef4d6"/><ellipse cx="82" cy="131" rx="7" ry="9" fill="${WHITE}"/><ellipse cx="82" cy="131" rx="5" ry="7" fill="#8fc07a"/>
      <path d="M240 96Q258 84 256 62" stroke="#a87a35" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M240 88C268 102 270 152 240 166C210 152 212 102 240 88Z" fill="#c9962f"/><path d="M240 88C268 102 270 152 240 166C258 146 258 108 240 88Z" fill="#a87722"/><path d="M240 99C259 110 260 146 240 157C220 146 221 110 240 99Z" fill="#8a5f2a"/><path d="M240 103C255 113 256 144 240 153C224 144 225 113 240 103Z" fill="#f1e2bd"/><path d="M240 111C251 119 252 141 240 148C228 141 229 119 240 111Z" fill="#8fc07a"/><path d="M240 114V146" stroke="#e6f2cf" stroke-width="1.600"/>
      ${arrow(200, 104, 90, 42, '#e09d62', 10)}
      ${tag(56, 26, 'めしべ 1ぽん', 106, 66, 13)}${tag(82, 206, 'たねの もと 1つ', 82, 132, 13)}${tag(270, 26, 'つぶ 1つ', 250, 100, 13)}${tag(240, 206, 'なかに たね 1つ', 240, 136, 13)}`);
  }

  // ---------- はな ----------
  {
    const n = 'sb-flower', c = [122, 112];
    const pist = Array.from({ length: 150 }, (_, i) => { const r = 2.15 * Math.sqrt(i + 0.5), a = i * 2.39996; return `M${f1(c[0] + r * Math.cos(a))} ${f1(c[1] + r * Math.sin(a))}h.1`; }).join('');
    const st = Array.from({ length: 20 }, (_, i) => { const a = i * Math.PI / 10, r = i % 2 ? 46 : 40; return [Math.cos(a), Math.sin(a), r]; });
    add(n, '320 240', 'いちごの はな。まんなかの みどりの もりあがりに、めしべが すうひゃっぽん ならぶ。まわりに おしべ', `${defs(n)}
      ${bg(240, '#86ad7c')}<path d="M0 190Q160 170 320 190V240H0Z" fill="#6f9767"/>
      ${U(n, 'l', 30, 214, 2, -52)}${U(n, 'l', 228, 206, 2, 58)}${U(n, 'l', 30, 26, 1.7, -40)}${U(n, 'l', 268, 76, 1.8, 30)}
      <ellipse cx="128" cy="124" rx="98" ry="96" fill="#2f5a3a" opacity=".25"/>
      ${[36, 108, 180, 252, 324].map(r => `<path transform="translate(${c}) rotate(${r})" d="M-14 -50L0 -100L14 -50Z" fill="#4a8758"/>`).join('')}
      ${[0, 72, 144, 216, 288].map(r => `<g transform="translate(${c}) rotate(${r})"><path d="M0 -22C-28 -28 -46 -50 -40 -76C-34 -98 34 -98 40 -76C46 -50 28 -28 0 -22Z" fill="${r > 100 && r < 200 ? '#eeece2' : WHITE}"/><path d="M0 -30V-62M-9 -32Q-18 -48 -20 -62M9 -32Q18 -48 20 -62" stroke="#dcdccf" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M36.400 -81.900Q39.500 -79 40 -76C46 -50 28 -28 0 -22C24 -36 36 -58 36.400 -81.900Z" fill="#dddccf"/></g>`).join('')}
      <path d="${st.map(([a, b, r]) => `M${f1(c[0] + a * 26)} ${f1(c[1] + b * 26)}L${f1(c[0] + a * r)} ${f1(c[1] + b * r)}`).join('')}" stroke="#e6dfa8" stroke-width="2.200"/><path d="${st.map(([a, b, r]) => `M${f1(c[0] + a * r - b * 2)} ${f1(c[1] + b * r + a * 2)}l${f1(b * 4)} ${f1(-a * 4)}`).join('')}" stroke="#d99a2e" stroke-width="7" stroke-linecap="round"/>
      <circle cx="${c[0]}" cy="${c[1]}" r="30" fill="#7da84f"/><circle cx="${c[0] - 2}" cy="${c[1] - 2}" r="27" fill="#98bf66"/><path d="${pist}" stroke="#dfe89a" stroke-width="3.200" stroke-linecap="round"/>
      ${tag(258, 60, 'めしべが', 134, 104, 13)}${tl(258, 82, 'すうひゃっぽん', 13)}${tag(258, 158, 'おしべ（かふん）', 158.400, 138.500, 13)}${tl(122, 224, 'いちごの はな', 13)}`);
  }

  // ---------- かふん ----------
  {
    const pi = (x, y, r, s = 1) => G(x, y, s, r, `<path d="M4 -10C10 -18 6 -32 8 -44" stroke="#a9c47c" stroke-width="3.500" fill="none" stroke-linecap="round"/><ellipse cx="8" cy="-46" rx="5" ry="3.500" fill="#e8d36c"/><ellipse cx="0" cy="-10" rx="9" ry="12" fill="#cfe0a0"/><path d="M3 -21.500Q9 -18 9 -10T0 2Q7 -8 3 -21.500Z" fill="#a9c47c"/>`);
    const anther = (x, y, s, r) => G(x, y, s, r, `<path d="M-13 0Q-14 -20 -5 -22Q0 -20 0 -14Q0 -20 5 -22Q14 -20 13 0Q14 14 5 15Q0 13 0 8Q0 13 -5 15Q-14 14 -13 0Z" fill="#dfa53a"/><path d="M0 -14Q0 -20 5 -22Q14 -20 13 0Q14 14 5 15Q0 13 0 8Z" fill="#bf8426"/>`);
    add('sb-pollen', '320 236', 'かふんが めしべに つくと、なかの たねの もとが じゅせい する。たいてい おなじ はなの かふん', `
      ${bg(236, '#a9c7a0')}<path d="M-20 225C-50 70 0 -20 70 10C110 30 120 110 116 225Z" fill="#eeece2"/><path d="M340 225C370 70 320 -20 250 10C210 30 200 110 204 225Z" fill="#e2e0d4"/><path d="M160 180C90 150 80 30 160 -12C240 30 230 150 160 180Z" fill="${WHITE}"/><path d="M160 20V120M136 40Q126 80 138 120M184 40Q194 80 182 120" stroke="#e6e5da" stroke-width="3" fill="none"/>
      <path d="M52 200Q40 130 46 76M276 200Q296 140 291 74" stroke="#dcd79a" stroke-width="6" fill="none" stroke-linecap="round"/>${anther(46, 66, 1.5, 6)}${anther(291, 66, 1.05, -4)}
      <path d="M0 214Q60 196 84 172Q160 130 236 172Q262 196 320 214V236H0Z" fill="#94b566"/><path d="M0 226Q70 214 100 186Q160 156 220 186Q250 214 320 226V236H0Z" fill="#7c9e52"/>
      ${pi(100, 170, -26, 0.85)}${pi(122, 160, -14, 0.9)}${pi(200, 162, 14, 0.66)}${pi(222, 171, 24, 0.7)}
      <path d="M168 126C178 108 166 86 170 66" stroke="#a9c47c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M160 104C188 110 190 156 162 164C134 156 134 110 160 104Z" fill="#cfe0a0"/><path d="M164 104C188 110 190 156 162 164C180 148 180 116 164 104Z" fill="#a9c47c"/><ellipse cx="160" cy="137" rx="17" ry="20" fill="#eef4d6"/><ellipse cx="160" cy="139" rx="11" ry="13" fill="#8fc07a"/><ellipse cx="156" cy="134" rx="4" ry="5" fill="#cbe5b4"/>
      <ellipse cx="170" cy="62" rx="12" ry="7" fill="#e8d36c"/>
      <path d="M72 58Q112 22 152 46" stroke="#e09d62" stroke-width="4" fill="none" stroke-dasharray="1 8" stroke-linecap="round"/>${[[164, 54], [172, 52], [179, 57], [84, 42], [106, 32], [130, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#d98a2e"/><circle cx="${x - 1.3}" cy="${y - 1.3}" r="1.600" fill="#f6cf86"/>`).join('')}<path d="M164 45L152 51L150 38Z" fill="#d07f35"/>
      ${tag(240, 28, 'かふんが つく', 180, 56, 13)}${tag(262, 102, 'たねの もとが', 164, 141, 13)}${tl(262, 124, 'じゅせい', 13)}
      ${tl(160, 218, 'たいてい おなじ はなの かふん', 13)}`);
  }

  // ---------- あかい ところ ----------
  add('sb-receptacle', '320 236', 'たてに きった いちご。あかくて あまい ところは、はなの つけねが ふくらんだ もの。つぶは その そとがわに ついて いる', `
    ${bg(236, '#9fbdb5')}<path d="M0 70H320M0 170H320M250 0V236" stroke="#b1cbc4" stroke-width="9"/>
    <rect x="12" y="24" width="252" height="184" rx="12" fill="#8a6a4a" opacity=".35"/><rect x="8" y="16" width="252" height="186" rx="12" fill="#dcb888"/><path d="M8 188H260V190Q260 202 248 202H20Q8 202 8 190Z" fill="#b98f60"/><path d="M24 48H240M22 98H246M30 152H230" stroke="#cfa874" stroke-width="2"/>
    ${shadow(96, 184, 60, 8, 0.2)}${cut(92, 46, 3.35)}
    ${tag(238, 66, 'あまい ところ', 128, 88, 13)}${tl(238, 90, 'はなの つけね', 13)}${tl(238, 112, '（かたく）', 13)}
    ${tag(238, 154, 'つぶ ＝ み', 138.500, 141.200, 13)}
    ${tl(92, 219, 'たてに きると', 13)}`);

  // ---------- つぶの かず ----------
  {
    const n = 'sb-count';
    add(n, '320 246', 'つぶの かず。とちおとめ では、1この いちごに へいきん およそ 450こ', `<defs>${defF(n)}</defs>
      ${bg(246, '#a8c2cf')}<rect y="184" width="320" height="62" fill="#8aa7b6"/>
      ${shadow(74, 164, 48, 7)}${big(74, 40, 2.8)}
      <path d="M144 88H304V174H144Z" fill="#6f8fa0" opacity=".5"/><path d="M142 84H302V170H142Z" fill="#fbf4e2"/><path d="${Array.from({ length: 15 }, (_, i) => `M150.500 ${f1(91.5 + i * 5.1)}h143`).join('')}" stroke="#b98a2e" stroke-width="2.900" stroke-linecap="round" stroke-dasharray="0 4.931" fill="none"/>
      ${Array.from({ length: 10 }, (_, i) => U(n, 'f', f1(24 + i * 30.2), 194, 0.42)).join('')}
      ${tl(222, 20, 'とちおとめ 1こに', 13)}<g class="lb"><rect x="152" y="34" width="140" height="29" rx="14" fill="#c9503f"/>${T(222, 55, 'およそ 450こ', 18, '#fffdf8', 'middle', 700)}</g>
      ${tl(82, 231, 'ぜんぶ かぞえると…', 13)}${tl(236, 231, '（10この へいきん）', 13)}`);
  }

  // ---------- おおきく なれ ----------
  {
    const n = 'sb-auxin', X = 104, Y = 50, S = 3;
    const at = i => { const [a, b] = RIM[i]; return [X + a * S, Y + b * S]; };
    const sig = [0, 2, 4].flatMap(i => { const [x, y] = at(i), tx = X + (x - X) * 0.42, ty = 104 + (y - 104) * 0.5; return [[x, y, tx, ty], [2 * X - x, y, 2 * X - tx, ty]]; });
    add(n, '320 244', 'つぶの なかの そだつ たねが「おおきく なれ」の あいず（オーキシン）を だし、まわりの あかい ところが ふくらむ', `${defs(n)}
      ${bg(244, '#d5e6e0')}<path d="M0 158Q160 140 320 158V244H0Z" fill="#a9c79a"/><path d="M0 198Q160 186 320 198V244H0Z" fill="#a87d55"/><path d="M0 198Q160 186 320 198V206Q160 194 0 206Z" fill="#c69c70"/>
      <path d="M110 12Q150 -10 200 4" stroke="#7fae72" stroke-width="5" fill="none"/>${U(n, 'l', 18, 34, 1.1, -30)}${U(n, 'l', 214, 8, 1, 60)}
      ${shadow(104, 208, 62, 7)}<path transform="translate(${X} ${Y - 9}) scale(3.500)" d="${BODY}" fill="#d2503f" opacity=".28"/>
      ${cut(X, Y, S)}
      <g fill="none" stroke="#7a63b0" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6.500">${sig.map(([x, y, a, b]) => `<path d="M${f1(x + (a - x) * 0.18)} ${f1(y + (b - y) * 0.18)}L${f1(a)} ${f1(b)}"/>`).join('')}</g>${sig.map(([x, y, a, b]) => `<path transform="translate(${f1(a)} ${f1(b)}) rotate(${f1(Math.atan2(b - y, a - x) * 180 / Math.PI)})" d="M7 0L-3 -6V6Z" fill="#7a63b0"/>`).join('')}
      ${arrow(6, 106, 270, 15, '#e09d62', 8)}${arrow(203, 106, 90, 15, '#e09d62', 8)}
      ${tag(104, 226, 'ぷくっ', null, null, 14)}
      ${tag(254, 62, 'つぶの なかの', f1(at(0)[0]), f1(at(0)[1]), 13)}${tl(254, 84, 'たねから', 13)}
      <g class="lb"><rect x="194" y="118" width="122" height="28" rx="13" fill="#7a63b0"/>${T(255, 137, '「おおきく なれ」', 14, '#fffdf8', 'middle', 700)}</g>${tl(254, 162, 'の あいず', 13)}${tl(254, 184, '（オーキシン）', 13)}`);
  }
})();
