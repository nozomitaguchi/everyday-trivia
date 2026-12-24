// 場面の図 food73：いちご（つぶの じっけんと、さきっぽの あまさの話）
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
  const ridge = (y, h, c = '#a87d55', d = '#c69c70') => `<path d="M0 ${y}Q160 ${y - 10} 320 ${y}V${h}H0Z" fill="${c}"/><path d="M0 ${y}Q160 ${y - 10} 320 ${y}V${y + 7}Q160 ${y - 3} 0 ${y + 7}Z" fill="${d}"/>`;
  const P = (x, y, s, o, more = '') => person(x, y, s, o) + (more ? G(x, y, s, 0, more) : '');
  const arm = (d, c) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" fill="none"/>`;
  const say = (cx, cy, s, tx, ty, size = 13) => { const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : 1), 0) * size + 18; return `<g class="lb"><path d="M${cx - 6} ${cy + 6}L${tx} ${ty}L${cx + 7} ${cy + 6}Z" fill="${WHITE}"/><rect x="${f1(cx - w / 2)}" y="${cy - 13}" width="${f1(w)}" height="26" rx="12" fill="${WHITE}"/>${T(cx, cy + size * 0.35, s, size, '', 'middle', 700)}</g>`; };
  // 線の ない 名札（数字は せまく 数える）
  const tl = (x, y, s, size = 12) => { const w = f1([...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /\d/.test(c) ? 0.62 : 1), 0) * size + 16); return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(x, f1(y + size * 0.36), s, size)}</g>`; };

  // ---- ここから この ファイルの 部品 ----
  const cap = (h, s, c = '#e0b96a', size = 13, bh = 28) => `<rect y="${h - bh}" width="320" height="${bh}" fill="${c}"/>${T(160, h - bh / 2 + size * 0.36, s, size)}`;
  // すきな いろ・つぶの いちご
  const B = (x, y, s, o = {}, r = 0) => { const { c = '#d2503f', d = '#b03c30', h = '#eb9a8b', p = PTS, e = '#f0cf73', cal = 1, more = '' } = o; return G(x, y, s, r, `<path d="${BODY}" fill="${c}"/><path d="${SIDE}" fill="${d}"${o.op ? ` opacity="${o.op}"` : ''}/><path d="M-16 6Q-18 12 -15 19" stroke="${h}" stroke-width="3" fill="none" stroke-linecap="round"/>${more}${p.length ? `<path d="${p.map(([a, b]) => `M${a} ${f1(b - 0.8)}v1.600`).join('')}" stroke="${e}" stroke-width="2.400" stroke-linecap="round"/>` : ''}${cal ? heta : ''}`); };
  const GR = { c: '#c6d696', d: '#a3ba73', h: '#e3ebc0', e: '#a88431' };
  const WH = { c: '#f6efdc', d: '#ddd3b8', h: '#fffdf8', e: '#c9a24a' };
  const half = (() => { const a = []; for (const [c, t0] of [[C1, 0.45], [C2, 0]]) for (let t = t0; t <= 1; t += 0.01) a.push(cub(c, t)); return y => a.reduce((m, p) => (Math.abs(p[1] - y) < Math.abs(m[1] - y) ? p : m))[0]; })();
  // 4つに わけた いちご。k=0 へたがわ … 3 さき
  const CUTS = [0, 10, 20, 30, 41], SC = [['#e59c8a', '#cb7a69', '#f6cfc2'], ['#dd7c69', '#c05f4e', '#f3bfb0'], ['#d2604e', '#b24638', '#efae9e'], ['#c43f31', '#9e2f25', '#e99585']];
  const sl = k => { const y0 = CUTS[k], y1 = CUTS[k + 1], w0 = half(y0), w1 = k === 3 ? 0 : half(y1), ys = [0.25, 0.5, 0.75].map(t => y0 + (y1 - y0) * t); const R = ys.map(y => `L${f1(half(y))} ${f1(y)}`).join(''), Lf = [...ys].reverse().map(y => `L${f1(-half(y))} ${f1(y)}`).join(''), e = w1 * 0.16;
    const top = k ? `M${f1(-w0)} ${y0}L${f1(w0)} ${y0}` : `M${f1(-w0)} 0Q-12 -4 0 0Q12 -4 ${f1(w0)} 0`;
    return `<path d="${top}${R}L${f1(w1)} ${y1}Q0 ${f1(y1 + 2 * e)} ${f1(-w1)} ${y1}${Lf}Z" fill="${SC[k][0]}"/><path d="M${f1(w0)} ${y0}${R}L${f1(w1)} ${y1}Q${f1(w1 * 0.7)} ${f1(y1 + e)} ${f1(w1 * 0.45)} ${f1(y1 + e)}Q${f1(w0 * 0.72)} ${f1((y0 + y1) / 2 + 2)} ${f1(w0 * 0.68)} ${y0}Z" fill="${SC[k][1]}"/>${k ? `<ellipse cy="${y0}" rx="${f1(w0)}" ry="${f1(w0 * 0.16)}" fill="${SC[k][2]}"/><ellipse cy="${y0}" rx="${f1(w0 * 0.3)}" ry="${f1(w0 * 0.07)}" fill="#fdf0e6"/>` : ''}<path d="${PTS.filter(([, b]) => b - 2 > y0 + (k ? 1 : 0) && b < y1 + 1).map(([a, b]) => `M${a} ${f1(b - 0.3)}v1.400`).join('')}" stroke="#f0cf73" stroke-width="1.800" stroke-linecap="round"/>${k ? '' : heta}`; };
  // ハウスの たかい たな。うえから 実が さがる
  const house = (n, h, c = '#dcebe6') => `${bg(h, c)}<path d="M40 0V${h}M160 0V${h}M280 0V${h}M0 92H320" stroke="${WHITE}" stroke-width="4" opacity=".8"/>${[16, 62, 108, 212, 258, 304].map((x, i) => U(n, 'l', x, 16, 0.62, i % 2 ? 24 : -24)).join('')}<rect y="8" width="320" height="22" fill="#e9e2d2"/><rect y="22" width="320" height="8" fill="#c9bfa8"/>`;
  const stalk = (x, y0, x1, y1) => `<path d="M${x} ${y0}Q${f1(x1 + 2)} ${f1((y0 + y1) / 2)} ${x1} ${y1}" stroke="#7fae72" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const cream = (c, d) => `<path d="M-19 9C-19 1 -9 -1 0 2C9 -1 19 1 19 9C19 14 17 18 15 22C13 27 11 24 9 28C6 34 3 30 0 36C-3 32 -6 34 -9 28C-12 26 -13 26 -15 22C-17 18 -19 14 -19 9Z" fill="${c}"/><path d="M12 1C18 2 19 6 19 9C19 14 17 18 15 22C13 27 11 24 9 28C6 34 3 30 0 36Q14 20 12 1Z" fill="${d}"/><path d="M-13 8Q-14 13 -11 18M-4 9Q-5 18 -3 25" stroke="${WHITE}" stroke-width="2" fill="none" stroke-linecap="round"/>`;

  // ---------- つぶを ぜんぶ とる ----------
  {
    const n = 'sb-remove-all';
    const col = (x, a) => `${stalk(x + 14, 0, x + 3, 62)}${a}`;
    add(n, '320 214', 'まだ ちいさい いちごの つぶを ぜんぶ とると、あかい ところは それいじょう おおきく ならない', `${defs(n)}
      ${bg(214, '#cfe3dd')}<path d="M0 116Q80 100 160 112T320 108V214H0Z" fill="#a9c79a"/><path d="M0 144H320V214H0Z" fill="#a87d55"/><path d="M0 144H320V151H0Z" fill="#c69c70"/>
      ${U(n, 'l', 92, 6, 0.8, 150)}${U(n, 'l', 206, 4, 0.8, 200)}
      ${col(50, B(50, 72, 1.25, GR))}
      ${col(158, B(158, 72, 1.25, { ...GR, p: PTS.slice(6), more: `<path d="${PTS.slice(0, 6).map(([a, b]) => `M${a} ${b}h.1`).join('')}" stroke="#9fb46c" stroke-width="2.600" stroke-linecap="round"/>` }))}
      <path d="M160 93L181 76L186 82L168 97Z" fill="#dfe6e8"/><path d="M160 93L168 97L186 82L183.500 79Z" fill="#a9b8bf"/><path d="M180 74L204 56Q210 54 211 60L188 85Z" fill="#8a6449"/>
      ${shadow(158, 151, 32, 4)}<ellipse cx="158" cy="146" rx="31" ry="6.500" fill="${WHITE}"/><ellipse cx="158" cy="145" rx="23" ry="4" fill="#dfe6e4"/>${[[146, 143], [155, 145], [164, 143], [171, 145], [158, 141]].map(([a, b], i) => ach(a, b, 60 + i * 25, 1.3)).join('')}<path d="M142 121v5M150 130v4" stroke="#c9962f" stroke-width="2.600" stroke-linecap="round"/>
      <path transform="translate(266 58) scale(2)" d="${BODY}" fill="#ee9c88" opacity=".45"/><path transform="translate(266 58) scale(2)" d="${BODY}" fill="none" stroke="#b8503c" stroke-width="1" stroke-dasharray="2.500 2.500"/>
      ${col(266, B(266, 72, 1.25, { ...GR, p: [] }))}
      ${arrow(118, 98, 90, 18, '#e09d62', 9)}${arrow(218, 98, 90, 12, '#e09d62', 9)}
      ${tl(54, 170, 'じゅふん して', 12.5)}${tl(54, 194, '4にち', 12.5)}${tl(158, 170, 'つぶを ぜんぶ', 12.5)}${tl(158, 194, 'とる', 12.5)}${tl(264, 170, 'おおきく', 12.5)}${tl(264, 194, 'ならない', 12.5)}`);
  }

  // ---------- のこした つぶの まわり ----------
  {
    const dish = x => `${shadow(x, 144, 46, 7)}<ellipse cx="${x}" cy="138" rx="45" ry="10" fill="${WHITE}"/><ellipse cx="${x}" cy="137" rx="33" ry="6" fill="#d9e2e0"/>`;
    const s1 = B(54, 76, 1.45, { ...GR, p: [], more: '<path d="M4 9C12 4 22 9 22 17C22 25 12 28 5 24C-1 20 -1 13 4 9Z" fill="#d2503f"/><path d="M17 8Q22 12 22 17C22 25 12 28 5 24Q18 22 17 8Z" fill="#b03c30"/><path d="M4 14Q5 11 8 10.500" stroke="#eb9a8b" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M11 15v3" stroke="#f0cf73" stroke-width="3.400" stroke-linecap="round"/>' });
    add('sb-shapes', '320 214', 'つぶを すこし だけ のこすと、のこした つぶの まわり だけ ふくらむ。1つぶ なら そこ だけ、たての わ なら ぺったんこ、よこの わ なら ずんぐり', `
      ${room(214, 106, '#c9dbe2', '#b98a63')}<path d="M0 162H320V214H0Z" fill="#a0744f"/>
      ${dish(54)}${dish(160)}${dish(266)}${s1}
      <g transform="translate(160 62) scale(1.850)"><g transform="scale(.42 1)"><path d="${BODY}" fill="#d2503f"/><path d="${SIDE}" fill="#b03c30"/><path d="M-14 6Q-16 12 -13 19" stroke="#eb9a8b" stroke-width="3.500" fill="none" stroke-linecap="round"/></g><path d="${[8.5, 13.5, 18.5, 23.5, 28.5, 33.5].map(y => `M0 ${y}v1.500`).join('')}" stroke="#f0cf73" stroke-width="2.200" stroke-linecap="round"/><g transform="scale(.6 .9)">${heta}</g></g>
      <g transform="translate(266 85) scale(1.850)"><g transform="scale(1.120 .68)"><path d="${BODY}" fill="#d2503f"/><path d="${SIDE}" fill="#b03c30"/><path d="M-16 6Q-18 12 -15 19" stroke="#eb9a8b" stroke-width="2.800" fill="none" stroke-linecap="round"/></g><path d="${[-19, -12.5, -6.3, 0, 6.3, 12.5, 19].map(x => `M${x} ${f1(13.5 - x * x * 0.008)}v1.500`).join('')}" stroke="#f0cf73" stroke-width="2.200" stroke-linecap="round"/><g transform="scale(.9 .75)">${heta}</g></g>
      ${tl(54, 24, 'つぶ 1つ', 13)}${tl(160, 24, 'たての わ', 13)}${tl(266, 24, 'よこの わ', 13)}
      ${tl(54, 188, 'そこ だけ', 13)}${tl(160, 188, 'ぺったんこ', 13)}${tl(266, 188, 'ずんぐり', 13)}`);
  }

  // ---------- つぶの かずと おもさ ----------
  {
    const D = [[13, 220], [29, 611], [39, 590], [92, 1665], [117, 2500], [123, 1721], [127, 2715], [131, 2299]];
    const X = v => f1(58 + v * 1.72), Y = v => f1(188 - v * 0.05);
    add('sb-weight', '320 244', 'じゅせい した つぶが おおい いちご ほど、あかい ところが おもい。8この いちごを しらべた けっか', `
      ${bg(244, '#dfe8dc')}<rect x="58" y="34" width="254" height="154" fill="#f3f0dc"/><rect y="188" width="320" height="56" fill="#b98a63"/><rect y="188" width="320" height="5" fill="#d3aa80"/>
      <path d="${[1000, 2000, 3000].map(v => `M58 ${Y(v)}H312`).join('')}${[50, 100].map(v => `M${X(v)} 38V188`).join('')}" stroke="#cfd3bd" stroke-width="1.500"/><path d="M58 188L${X(140)} ${Y(2520)}" stroke="#e09d62" stroke-width="5" stroke-linecap="round" opacity=".6"/>
      <path d="M58 34V188" stroke="#8a7a69" stroke-width="2"/>
      ${D.map(([a, b]) => { const s = f1(10 * (0.15 + 0.4 * Math.cbrt(b / 2715))) / 10; return B(X(a), f1(Y(b) - 19 * s), s, { p: PTS.filter((_, i) => i % 2) }); }).join('')}
      <g class="lb">${[0, 1000, 2000, 3000].map(v => T(52, Y(v) + (v ? 4.5 : -2), v, 12, '', 'end')).join('')}${[0, 50, 100].map(v => T(X(v), 207, v, 12, '#fffdf8')).join('')}</g>
      ${tl(182, 17, 'あかい ところの おもさ（ミリグラム）', 12)}${tl(176, 226, 'じゅせい した つぶの かず', 13)}${ach(68, 226, 12, 4)}${B(28, 6, 0.55)}`);
  }

  // ---------- くすりを ぬる ----------
  {
    const n = 'sb-paste';
    const jar = (x, y, c, d) => `${shadow(x, y + 15, 17, 3)}<path d="M${x - 14} ${y - 8}H${x + 14}V${y + 11}Q${x + 14} ${y + 15} ${x + 10} ${y + 15}H${x - 10}Q${x - 14} ${y + 15} ${x - 14} ${y + 11}Z" fill="${c}"/><path d="M${x + 5} ${y - 8}H${x + 14}V${y + 11}Q${x + 14} ${y + 15} ${x + 10} ${y + 15}H${x + 5}Z" fill="${d}"/><ellipse cx="${x}" cy="${y - 8}" rx="14" ry="4.500" fill="${WHITE}"/><ellipse cx="${x}" cy="${y - 8}" rx="10.500" ry="3" fill="${c}"/>`;
    add(n, '320 250', 'つぶを とって、かわりに あいずの くすり（オーキシンの なかま）を まぜた クリームを ぬると、ふつうに そだって あかく なった。クリーム だけ では そだたない', `${defs(n)}
      <rect width="160" height="250" fill="#d6e2e4"/><rect x="160" width="160" height="250" fill="#ddd6ea"/><path d="M0 74H320V82H0Z" fill="#a87a4c"/><path d="M0 74H320V77H0Z" fill="#c99a68"/><path d="M0 196H320V222H0Z" fill="#a87d55"/><path d="M0 196H320V202H0Z" fill="#c69c70"/>
      ${stalk(70, 0, 63, 16)}${stalk(224, 0, 217, 16)}${B(60, 24, 1.1, { ...GR, p: [], more: cream('#f4ecd6', '#ddd0ae') })}${B(214, 24, 1.1, { ...GR, p: [], more: cream('#b3a2d6', '#8f7cbb') })}
      ${jar(124, 59, '#f0e6cb', '#d6c8a2')}${jar(282, 59, '#a896cf', '#8573b4')}
      ${arrow(80, 130, 180, 12, '#e09d62', 9)}${arrow(240, 130, 180, 12, '#e09d62', 9)}
      ${tl(80, 98, 'クリーム だけ', 13)}${tl(240, 98, 'あいずの くすり いり', 12)}
      ${shadow(80, 199, 24, 4)}${shadow(240, 202, 32, 4.5)}${B(80, 150, 1.1, { ...GR, p: [] })}<path d="M118 158L134 174M134 158L118 174" stroke="#b8503c" stroke-width="5" stroke-linecap="round"/>
      ${B(240, 149, 1.3, { p: [] })}<path d="M160 0V222" stroke="${WHITE}" stroke-width="4"/>
      ${cap(250, 'つぶの かわりに ぬって みた')}`);
  }

  // ---------- ゆがんだ いちご ----------
  {
    const n = 'sb-misshapen';
    add(n, '320 238', 'じゅせい しなかった つぶの まわりは ふくらまず、いちごが ゆがむ', `${defs(n)}
      ${house(n, 238)}<rect y="184" width="320" height="54" fill="#8fb07c"/>
      ${stalk(92, 28, 88, 50)}${stalk(232, 28, 244, 50)}${big(80, 72, 2.3)}
      <g transform="translate(236 72) scale(2.300)"><path d="M0 0C12 -5 22 1 21 13C19 28 12 38 5 41C0 40 0 34 -3 30C-7 25 -8 22 -9 18C-13 15 -15 9 -13 4C-10 -2 -5 -2 0 0Z" fill="#d2503f"/><path d="M15 -1Q22 3 21 13C19 28 12 38 5 41Q3 40 1.500 37C12 32 18 18 15 -1Z" fill="#b03c30"/><path d="M-13 4C-15 9 -13 15 -9 18C-8 22 -7 25 -3 30C0 34 0 40 5 41Q2 30 -2 24Q-8 14 -8 3Z" fill="#d98f72"/><g stroke-linecap="round"><path d="M-2 10v1M5 9v1M12 9v1M-1 17v1M7 16v1M15 16v1M4 23v1M12 23v1M7 30v1M13 30v1M8 36v1" stroke="#f0cf73" stroke-width="2.200"/><path d="M-11.500 7v.6M-9.500 11v.6M-11 14v.6M-7.500 16.500v.6M-6.500 21v.6M-4 25v.6M-1.500 29v.6M1 34v.6" stroke="#e9e0c4" stroke-width="1.500"/></g><g transform="scale(.85)">${heta}</g></g>
      ${tag(170, 160, 'ぺちゃんこ', 219, 122, 13)}
      ${tl(80, 206, 'ぜんぶ じゅせい', 13)}${tl(236, 200, 'じゅせい しなかった', 12.5)}${tl(236, 223, 'ところは ふくらまない', 12.5)}`);
  }

  // ---------- つぶを まく ----------
  {
    const n = 'sb-sprout';
    const pot = (x, y, w, h) => `${shadow(x, y + h, w * 0.6, 4)}<path d="M${x - w / 2} ${y}H${x + w / 2}L${x + w / 2 - 6} ${y + h}H${x - w / 2 + 6}Z" fill="#c07f58"/><path d="M${x + w / 4} ${y}H${x + w / 2}L${x + w / 2 - 6} ${y + h}H${x + w / 4 - 3}Z" fill="#9c6242"/><rect x="${x - w / 2 - 3}" y="${y - 4}" width="${w + 6}" height="9" rx="2" fill="#d39870"/><ellipse cx="${x}" cy="${y - 3}" rx="${w / 2 - 2}" ry="4" fill="#6f5036"/>`;
    add(n, '320 220', 'みせの いちごの つぶを まいても めは でる。でも そだった いちごは、もとの いちごとは ちがう せいしつに なる', `${defs(n)}
      ${bg(220, '#efe0c9')}<rect x="8" y="10" width="304" height="136" rx="4" fill="${WHITE}"/><rect x="15" y="17" width="290" height="124" fill="#cfe6ec"/>${cloud(150, 40, 0.8)}<path d="M15 112Q100 94 180 106T305 100V141H15Z" fill="#a9c79a"/><path d="M107 17V141M213 17V141" stroke="${WHITE}" stroke-width="6"/>
      <rect y="146" width="320" height="74" fill="#b98a63"/><rect y="146" width="320" height="9" fill="#d9b48a"/>
      ${shadow(54, 158, 38, 5)}${berry(38, 116, 0.9, 8)}${berry(70, 116, 0.9, -8)}${berry(54, 112, 1)}<path d="M14 134H94L87 160H21Z" fill="#e9f4f6" opacity=".7"/><path d="M12 131H96V136H12Z" fill="${WHITE}"/>
      ${pot(160, 126, 54, 34)}<path d="M160 122Q158 108 160 96" stroke="#7fae72" stroke-width="3" fill="none"/><path d="M160 97C150 98 143 93 142 86C152 84 159 89 160 97Z" fill="#8fc07a"/><path d="M160 97C170 98 177 93 178 86C168 84 161 89 160 97Z" fill="#6fa35c"/>
      ${pot(266, 128, 60, 32)}${U(n, 'b', 266, 126, 0.82)}
      <path d="M252 118Q238 120 238 128M282 118Q294 120 294 130" stroke="#7fae72" stroke-width="2.500" fill="none"/>${G(238, 129, 0.8, 4, `<g transform="scale(1.050 .72)"><path d="${BODY}" fill="#e88f74"/><path d="${SIDE}" fill="#cf6f58"/></g><path d="M-10 9v1M0 9v1M10 9v1M-6 17v1M5 17v1M0 24v1" stroke="#f6dc94" stroke-width="2.200" stroke-linecap="round"/>${heta}`)}${G(294, 131, 0.7, -4, `<g transform="scale(1.050 .72)"><path d="${BODY}" fill="#e88f74"/><path d="${SIDE}" fill="#cf6f58"/></g><path d="M-10 9v1M0 9v1M10 9v1M-6 17v1M5 17v1M0 24v1" stroke="#f6dc94" stroke-width="2.200" stroke-linecap="round"/>${heta}`)}
      ${arrow(126, 100, 90, 16, '#e09d62', 8)}${arrow(218, 100, 90, 16, '#e09d62', 8)}
      ${tl(54, 180, 'みせの いちご', 12.5)}${tl(160, 180, 'めが でる', 12.5)}${tl(262, 180, 'もとの いちごと', 12)}${tl(262, 203, 'ちがう いちご', 12.5)}`);
  }

  // ---------- ランナー ----------
  {
    const n = 'sb-runner';
    const root = (x, y, s) => G(x, y, s, 0, '<path d="M-4 0Q-8 12 -18 18M0 0V24M4 0Q8 12 18 18M-2 0Q-5 14 -8 22M2 0Q5 14 8 22" stroke="#e6cfa8" stroke-width="1.800" fill="none" stroke-linecap="round"/>');
    add(n, '320 226', 'はたけの いちごは、おやの かぶから のびる つる（ランナー）の さきに できる こどもの かぶで ふやす。こどもは おやと おなじ', `${defs(n, defF(n))}
      ${bg(226, '#cfe6ec')}${sun(290, 26, 12)}${cloud(222, 30, 0.8)}<path d="M0 104Q90 84 180 98T320 92V226H0Z" fill="#a9c79a"/><path d="M0 144H320V226H0Z" fill="#a87d55"/><path d="M0 144H320V151H0Z" fill="#c69c70"/><path d="M0 192H320V226H0Z" fill="#8f6946"/>
      ${root(66, 148, 1.2)}${root(200, 147, 0.8)}${root(282, 147, 0.65)}
      <path d="M72 140C100 92 170 92 198 142M202 142C220 108 262 108 281 143" stroke="#c0705a" stroke-width="3.500" fill="none" stroke-linecap="round"/>
      ${U(n, 'b', 66, 146, 1.2)}${flo(82, 118, 0.6)}${U(n, 'f', 36, 124, 0.55, 8)}${U(n, 'b', 200, 146, 0.62)}${U(n, 'b', 282, 146, 0.48)}
      ${tag(150, 52, 'ランナー', 140, 104.5, 13)}${tl(66, 208, 'おやの かぶ', 13)}${tl(216, 184, 'こどもの かぶ', 13)}${tl(216, 208, '（おやと おなじ）', 13)}`);
  }

  // ---------- よつぼし ----------
  {
    const n = 'sb-yotsuboshi';
    add(n, '320 232', 'たねから そだてる ための いちごも ある（よつぼし、2017ねんに とうろく）。たねで ふやすと、おやの かぶから びょうきや むしが うつりにくい', `<defs><g id="${n}-s"><path d="M0 0Q-1 -8 0 -13" stroke="#7fae72" stroke-width="2.400" fill="none"/><path d="M0 -12C-6 -11 -10 -14 -11 -18C-5 -20 -1 -17 0 -12Z" fill="#8fc07a"/><path d="M0 -12C6 -11 10 -14 11 -18C5 -20 1 -17 0 -12Z" fill="#6fa35c"/></g></defs>
      ${bg(232, '#dcebe6')}<path d="M0 60Q160 -30 320 60M60 0V110M160 0V110M260 0V110" stroke="${WHITE}" stroke-width="4" fill="none" opacity=".85"/><path d="M0 108H320V232H0Z" fill="#b7c9a6"/>
      ${shadow(108, 176, 104, 7)}<path d="M20 98H190L204 172H6Z" fill="#5f6b70"/><path d="M6 172H204V178H6Z" fill="#474f54"/>
      ${[0, 1, 2].map(r => { const y = 104 + r * 22, w = 158 + r * 13, x0 = 105 - w / 2; return Array.from({ length: 6 }, (_, i) => { const cw = w / 6; return `<rect x="${f1(x0 + i * cw + 1.5)}" y="${y}" width="${f1(cw - 3)}" height="17" rx="2" fill="#7a5638"/>`; }).join('') + Array.from({ length: 6 }, (_, i) => `<use href="#${n}-s" transform="translate(${f1(x0 + (i + 0.5) * w / 6)} ${y + 11}) scale(${f1(10 + r) / 10})"/>`).join(''); }).join('')}
      ${shadow(262, 174, 36, 5)}${big(262, 91, 1.95)}
      ${tl(105, 72, 'たねから いっせいに', 13)}${tl(246, 24, 'よつぼし', 15)}${tl(246, 48, '2017ねんに とうろく', 11.5)}
      ${cap(232, 'たねで ふやす ための いちご', '#e0b96a', 14)}`);
  }

  // ---------- みてみよう：つぶの かず ----------
  add('sb-look-count', '320 226', 'みてみよう。いちごの つぶを めで みて、ちいさい いちごと おおきい いちごで、つぶの かずや ならびかたを くらべる', `
    ${room(226, 120, '#e8d9e0', '#d3ab7e')}<rect x="12" y="14" width="56" height="58" rx="3" fill="${WHITE}"/><rect x="17" y="19" width="46" height="48" fill="#cfe6ec"/><path d="M40 19V67M17 43H63" stroke="${WHITE}" stroke-width="3"/>
    ${P(160, 158, 2.4, { top: '#5f9f7f', legs: false, long: true, hair: '#6b4a35' })}<path d="M0 134H320V226H0Z" fill="#d3ab7e"/><path d="M0 134H320V141H0Z" fill="#e6c69e"/>
    ${shadow(74, 164, 36, 6)}${B(74, 104, 1.4, { p: [[-8, 11], [2, 12], [11, 10], [-14, 18], [-3, 20], [7, 20], [-7, 28], [3, 29]], e: '#f2d587' })}${shadow(248, 170, 56, 8)}${big(248, 60, 2.6)}
    ${tl(74, 184, 'ちいさい', 13)}${tl(248, 186, 'おおきい', 13)}
    ${cap(226, 'つぶの かずは どっちが おおい？', '#e0b96a', 14)}`);

  // ---------- みてみよう：きって みる ----------
  add('sb-look-cut', '320 240', 'みてみよう。おとなに たてに きって もらい、ふちに ならぶ つぶを みる', `
    ${bg(240, '#d5e3e6')}<path d="M0 30H320M0 76H320M70 0V110M170 0V110M270 0V110" stroke="${WHITE}" stroke-width="3" opacity=".7"/>
    ${P(278, 138, 2.6, { top: '#6a98bd', legs: false, hair: '#4a3a30' }, '<path d="M-5 -20H5L6 -8H-6Z" fill="#fffdf8"/>')}${P(172, 146, 1.9, { top: '#e5b844', legs: false, hair: '#6b4a35' })}
    <path d="M0 112H320V240H0Z" fill="#c99a68"/><path d="M0 112H320V119H0Z" fill="#ddb78b"/>
    <path d="M14 126H190L202 200H2Z" fill="#e6c69e"/><path d="M2 200H202V207H2Z" fill="#b98f60"/>
    ${shadow(84, 192, 58, 7)}${cut(82, 66, 2.95)}
    <path d="M230 142H284Q292 146 284 151H230Z" fill="#dfe6e8"/><path d="M230 147H289Q288 150 284 151H230Z" fill="#a9b8bf"/><rect x="206" y="141" width="28" height="11" rx="4" fill="#5a4334"/>
    ${tag(258, 174, 'ふちに ならぶ', 125.200, 154.500, 13)}${tl(258, 197, 'つぶを みる', 13)}
    ${cap(240, 'きるのは おとな。ほうちょうは さわらない', '#e0b96a', 13)}`);

  // ---------- じゅくす じゅんばん ----------
  {
    const n = 'sbt-ripen-order';
    const gr = (id, a, b) => `<linearGradient id="${n}-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="${a}" stop-color="#f6efdc"/><stop offset="${b}" stop-color="#d2503f"/></linearGradient>`;
    const xs = [40, 116, 198, 280], ss = [1.1, 1.35, 1.5, 1.6];
    add(n, '320 216', 'いちごが じゅくす じゅんばん。みどり → しろ → さきっぽから あかく → ぜんぶ あか', `${defs(n, gr('g', 0.42, 0.68))}
      ${bg(216, '#cfe6ec')}<path d="M0 110Q90 90 180 104T320 98V216H0Z" fill="#a9c79a"/><path d="M0 158H320V216H0Z" fill="#a87d55"/><path d="M0 158H320V164H0Z" fill="#c69c70"/>
      <path d="M0 18Q160 34 320 14" stroke="#7fae72" stroke-width="6" fill="none"/>${xs.map((x, i) => stalk(x + 9, 20, x + 3.5 * ss[i], 66 - 9 * ss[i])).join('')}${U(n, 'l', 80, 20, 0.8, 160)}${U(n, 'l', 160, 24, 0.8, 200)}${U(n, 'l', 240, 20, 0.8, 170)}
      ${B(40, 66, 1.1, GR)}${B(116, 66, 1.35, WH)}${B(198, 66, 1.5, { c: `url(#${n}-g)`, d: '#7a3a20', op: 0.18, h: '#fffdf8', e: '#d9ad4c' })}${B(280, 66, 1.6)}
      ${next(74, 92)}${next(152, 92)}${next(236, 92)}
      ${tl(40, 152, 'みどり', 13)}${tl(116, 152, 'しろ', 13)}${tl(198, 152, 'さきから', 13)}${tl(280, 152, 'あか', 13)}
      ${tl(160, 190, 'さきっぽから じゅくす', 14)}`);
  }

  // ---------- 4つに わけた とうど ----------
  {
    const N = ['へたがわ', '3ばんめ', '2ばんめ', 'さき'], V = [7.0, 7.8, 8.6, 10.0], S = 2.9, gap = 9, X = 72, Y = 42;
    const mid = k => Y + S * (CUTS[k] + CUTS[k + 1]) / 2 + gap * k;
    add('sbt-brix', '320 240', 'べにほっぺを さき（1）から へたがわ（4）まで 4つに わけた とうど。10.0、8.6、7.8、7.0', `
      ${bg(240, '#a9c5bd')}<path d="M0 60H320M0 150H320M250 0V212" stroke="#bbd2cb" stroke-width="8"/><rect x="6" y="14" width="132" height="192" rx="12" fill="#e2c094"/><path d="M6 194H138Q138 206 126 206H18Q6 206 6 194Z" fill="#b98f60"/><path d="M20 90H124M24 172H120" stroke="#d3ac7a" stroke-width="2"/>
      ${shadow(74, 190, 30, 5)}${[3, 2, 1, 0].map(k => G(X, Y + gap * k, S, 0, sl(k))).join('')}
      ${[0, 1, 2, 3].map(k => { const y = f1(mid(k) + 2), w = V[k] * 11.5; return `<rect x="146" y="${y - 9}" width="${f1(w)}" height="24" rx="3" fill="${SC[k][0]}"/><path d="M146 ${y + 9}H${146 + w}V${y + 12}Q${146 + w} ${y + 15} ${143 + w} ${y + 15}H149Q146 ${y + 15} 146 ${y + 12}Z" fill="${SC[k][1]}"/><g class="lb">${T(154, y + 8, N[k], 12.5, k > 1 ? '#fffdf8' : '', 'start')}${T(f1(152 + w), y + 9.500, V[k].toFixed(1), 16, '', 'start', 700)}</g>`; }).join('')}
      ${tl(228, 22, 'べにほっぺの とうど', 13)}
      ${cap(240, 'とうど（あまさの めやす）')}`);
  }

  // ---------- 1リットルの とう ----------
  {
    const K = 1.45, base = 178;
    const jar = (x, v, k, id) => { const h = v * K, y = f1(base - h); return `${shadow(x, 184, 50, 6)}<rect x="${x - 40}" y="40" width="80" height="142" rx="8" fill="#eaf5f7" opacity=".85"/><path d="M${x - 35} ${y}H${x + 35}V${base - 4}Q${x + 35} ${base} ${x + 31} ${base}H${x - 31}Q${x - 35} ${base} ${x - 35} ${base - 4}Z" fill="${WHITE}"/><path d="M${x + 18} ${y}H${x + 35}V${base - 4}Q${x + 35} ${base} ${x + 31} ${base}H${x + 18}Z" fill="#e2dccf"/><path d="${Array.from({ length: Math.floor((h - 46) / 9) }, (_, r) => `M${x - 28 + (r % 2) * 5} ${base - 52 - r * 9}h52`).join('')}" stroke="#cfc6b4" stroke-width="2.200" stroke-dasharray="0 10" stroke-linecap="round"/><path d="M${x - 40} 48Q${x - 40} 40 ${x - 32} 40H${x + 32}Q${x + 40} 40 ${x + 40} 48V174Q${x + 40} 182 ${x + 32} 182H${x - 32}Q${x - 40} 182 ${x - 40} 174Z" fill="none" stroke="#9fbfcb" stroke-width="4"/><path d="M${x - 44} 40H${x + 44}" stroke="#9fbfcb" stroke-width="6" stroke-linecap="round"/><g class="lb">${T(x, base - 27, v, 21, '', 'middle', 700)}${T(x, base - 10, 'グラム', 13)}</g>`; };
    add('sbt-sugar', '320 250', 'しるの 1リットルに とけて いる とうの りょう。さきは 82.8グラム、へたがわは 52.2グラム', `
      ${room(250, 130, '#f0dcc8', '#c99a68')}<path d="M0 130H320V138H0Z" fill="#ddb78b"/>
      ${jar(104, 82.8)}${jar(250, 52.2)}
      ${G(32, 132, 1.3, 0, sl(3))}${G(180, 158, 1.05, 0, sl(0))}
      ${tl(104, 18, 'さき', 14)}${tl(250, 18, 'へたがわ', 14)}
      <path d="M0 190H320V222H0Z" fill="#b5845a"/>${tl(160, 206, 'とけて いる とう', 13)}
      ${cap(250, 'しる 1リットルの なかを くらべる')}`);
  }

  // ---------- すっぱさは おなじ ----------
  {
    const A = [9.3, 9.1, 9.3, 10.9], Q = [10.9, 9.5, 8.5, 6.5], xs = [148, 194, 240, 286], K = 6, Y1 = 92, Y2 = 188;
    const lemon = (x, y, s) => G(x, y, s, 0, '<circle r="16" fill="#e5b844"/><circle r="13.500" fill="#fbf0c4"/><path d="M0 -2L-5 -11Q0 -13.500 5 -11ZM2 -1L7 -10Q12 -7 12 -2ZM2 1L12 2Q12 8 7 10ZM0 2L5 11Q0 13.500 -5 11ZM-2 1L-7 10Q-12 7 -12 2ZM-2 -1L-12 -2Q-12 -8 -7 -10Z" fill="#f0cb5a"/>');
    const bars = (v, y, c, d) => v.map((a, i) => { const h = f1(a * K); return `<rect x="${xs[i] - 15}" y="${f1(y - h)}" width="30" height="${h}" rx="2" fill="${c}"/><rect x="${xs[i] + 6}" y="${f1(y - h)}" width="9" height="${h}" fill="${d}"/>`; }).join('');
    add('sbt-acid', '320 250', 'すっぱさの もと（ゆうきさん）は、さきも へたがわも ほぼ おなじ。だから あまさ÷すっぱさは さきが 10.9、へたがわが 6.5', `
      ${bg(250, '#d8e6df')}<path d="M0 ${Y1}H320V${Y1 + 8}H0Z" fill="#c99a68"/><path d="M0 ${Y1 + 6}H320V${Y1 + 10}H0Z" fill="#a87a4c"/><rect y="${Y1 + 10}" width="320" height="${Y2 - Y1}" fill="#f0dfcf"/><path d="M0 ${Y2}H320V250H0Z" fill="#c99a68"/><path d="M0 ${Y2}H320V${Y2 + 6}H0Z" fill="#ddb78b"/>
      ${bars(A, Y1, '#e5b844', '#c4952b')}${bars(Q, Y2, '#d2503f', '#a63c30')}
      ${lemon(62, 70, 1.2)}${berry(62, 146, 0.85)}
      ${tl(62, 14, 'すっぱさの もと', 13)}${tl(62, 36, 'どこも ほぼ おなじ', 11.5)}
      ${tl(62, 119, 'あまさ÷すっぱさ', 12.5)}
      <g class="lb">${T(148, Y2 - 46, '10.9', 12.5, '#fffdf8', 'middle', 700)}${T(286, Y2 - 20, '6.5', 13, '#fffdf8', 'middle', 700)}</g>
      ${xs.map((x, i) => G(x, [184, 189, 197, 208][i], 0.95, 0, sl(3 - i))).join('')}
      ${tl(148, 236, 'さき', 13)}${tl(286, 236, 'へた', 13)}${tl(62, 212, 'さきが おおきい', 12.5)}`);
  }

  // ---------- ひょう ----------
  {
    const R = [['さき', '10.0', '10.9'], ['2ばんめ', '8.6', '9.5'], ['3ばんめ', '7.8', '8.5'], ['へたがわ', '7.0', '6.5']], C = ['#eeb0a0', '#f1c0b2', '#f4d0c4', '#f6ded4'];
    add('sbt-table', '320 236', 'ひょう。さき、2ばんめ、3ばんめ、へたがわ の じゅんに、とうどと あまさ÷すっぱさが ちいさく なる', `
      ${bg(236, '#8fb3a6')}<path d="M10 14H314V230H10Z" fill="#6f9488" opacity=".5"/><rect x="6" y="8" width="308" height="218" rx="6" fill="#d98472"/>
      ${R.map(([a, b, c], i) => { const y = 42 + i * 46, k = 3 - i; return `<rect x="6" y="${y}" width="308" height="44" fill="${C[i]}"/><circle cx="34" cy="${y + 22}" r="19" fill="${WHITE}"/>${G(34, f1(y + 23 - 1.05 * (CUTS[k] + CUTS[k + 1]) / 2 + (k ? 0 : 3)), 1.05, 0, sl(k))}<g class="lb">${T(62, y + 27, a, 14, '', 'start', 700)}${T(166, y + 29, b, 19, '', 'middle', 700)}${T(258, y + 29, c, 19, '', 'middle', 700)}</g>`; }).join('')}
      <path d="M130 42V224M202 42V224" stroke="${WHITE}" stroke-width="2.500"/>
      ${tl(166, 25, 'とうど', 13)}${tl(256, 25, 'あまさ÷すっぱさ', 11.5)}${tl(66, 25, 'ばしょ', 13)}`);
  }

  // ---------- ひかりで はかる ----------
  {
    const n = 'sbt-sensor';
    const cup = x => `<path d="M${x - 24} 150H${x + 24}L${x + 17} 164H${x - 17}Z" fill="#5e86a0"/><path d="M${x + 10} 150H${x + 24}L${x + 17} 164H${x + 6}Z" fill="#48697f"/>`;
    add(n, '320 230', 'きらずに ひかりで とうどを はかる きかい。いちご ぜんたいと いちばん よく あう まんなかを はかる', `<defs>${defF(n)}</defs>
      ${room(230, 176, '#dde6e6', '#a9b3b2')}
      <path d="M104 26H216V62H104Z" fill="#7f97a4"/><path d="M190 26H216V62H190Z" fill="#647c89"/><path d="M96 26H112V164H96ZM208 26H224V164H208Z" fill="#94a9b4"/><path d="M106 26H112V164H106ZM218 26H224V164H218Z" fill="#738994"/><path d="M90 16H230V30H90Z" fill="#647c89"/><path d="M146 62H174L170 70H150Z" fill="#4a5a64"/><circle cx="200" cy="50" r="4" fill="#8fc07a"/>
      ${cup(44)}${cup(160)}${cup(276)}${U(n, 'f', 44, 100, 1.3)}${berry(160, 92, 1.5)}${U(n, 'f', 276, 100, 1.3)}
      <path d="M151 70H169L172 124H148Z" fill="#ffe89a" opacity=".62"/><circle cx="160" cy="124" r="12" fill="#ffe89a" opacity=".55"/><circle cx="160" cy="124" r="12" fill="none" stroke="${WHITE}" stroke-width="2.500"/>
      <rect y="164" width="320" height="12" fill="#4a5a64"/><path d="M0 164H320V167H0Z" fill="#6f818b"/>${[20, 90, 160, 230, 300].map(x => `<circle cx="${x}" cy="182" r="8" fill="#6f818b"/><circle cx="${x}" cy="182" r="3" fill="#c3cdd2"/>`).join('')}<path d="M0 190H320V194H0Z" fill="#4a5a64"/>${arrow(258, 90, 90, 20, '#e09d62', 7)}
      ${tag(270, 58, 'ひかり', 166, 82, 13)}${tag(48, 66, 'まんなか', 153, 122, 13)}
      ${cap(230, 'まんなかを はかると ただしく でやすい', '#e0b96a', 13, 32)}`);
  }

  // ---------- まだ わからない ----------
  {
    const pt = [[-1, 38], [2, 36], [-3, 35], [0, 33.5], [4, 33], [-5, 32], [2, 31], [-2, 30], [6, 30], [-7, 28], [4, 27.500], [0, 27], [-4, 25], [8, 25], [-9, 22], [5, 22], [0, 20], [11, 18], [-6, 17], [3, 13], [-12, 12]];
    add('sbt-unknown', '320 232', 'なぜ さきっぽに とうが あつまるのかは、まだ わかって いない', `
      ${bg(232, '#cfdbe4')}<path d="M8 14H104V22H8ZM8 62H104V70H8Z" fill="#a9bccb"/><path d="M18 62V34h14V62zM38 62V42h12V62zM56 62V30h10V62zM72 62V40h18V62z" fill="#8aa7b6"/><path d="M32 62V34h-5V62zM50 62V42h-4V62zM90 62V40h-6V62z" fill="#6f8fa0"/>
      ${P(246, 170, 2.9, { top: '#fffdf8', legs: false, hair: '#5a4334', mouth: 'M-1.800 -27H1.800', arm: `${arm('M6 -21.500L9 -13.500', '#e6e2d8')}${arm('M-6 -21L-13 -15L-19 -19', '#e6e2d8')}<circle cx="-20" cy="-20" r="2.200" fill="#f3cfae"/>` }, '<path d="M-3 -24L0 -19L3 -24Z" fill="#6a98bd"/><path d="M0 -19V-12" stroke="#d5d0c3" stroke-width=".8"/>')}
      <path d="M0 150H320V232H0Z" fill="#b98a63"/><path d="M0 150H320V157H0Z" fill="#d9b48a"/>
      ${shadow(118, 180, 52, 7)}<path d="M66 178H170L160 186H76Z" fill="#8aa7b6"/>${G(118, 62, 2.8, 0, `<path d="${BODY}" fill="#d2503f"/><path transform="translate(0 1.700) scale(.9 .905)" d="${BODY}" fill="#e98f80"/><path d="${pt.map(([a, b]) => `M${a - 0.9} ${b - 0.9}h1.800v1.800h-1.800z`).join('')}" fill="${WHITE}"/>${heta}`)}
      <path d="M160 134L190 112" stroke="#7a5638" stroke-width="7" stroke-linecap="round"/><circle cx="133" cy="148" r="29" fill="#fffdf8" opacity=".22"/><circle cx="133" cy="148" r="29" fill="none" stroke="#5f6b70" stroke-width="5"/>
      <g class="lb"><circle cx="190" cy="34" r="20" fill="${WHITE}"/>${T(190, 44, '？', 27, '#b8503c', 'middle', 700)}</g>
      ${tag(46, 120, 'とう', 107.200, 141.200, 13)}
      ${tl(160, 195, 'なぜ さきに あつまる？', 13)}${tl(160, 216, 'しらべて いる とちゅう', 12)}`);
  }

  // ---------- あかい いろの もと ----------
  {
    const n = 'sbt-pigment';
    const cell = (x, y, c, d, k) => `<path transform="translate(${x} ${y})" d="M-15 -14Q0 -19 16 -14Q20 0 15 15Q0 19 -16 14Q-19 0 -15 -14Z" fill="#f3c0b2"/><path transform="translate(${x} ${y})" d="M-11 -10Q0 -14 12 -10Q15 0 11 11Q0 14 -12 10Q-14 0 -11 -10Z" fill="${c}"/><path transform="translate(${x} ${y})" d="M-6 -5h.1M4 -6h.1M8 2h.1M-7 4h.1M1 6h.1" stroke="${d}" stroke-width="4" stroke-linecap="round"/>`;
    add(n, '320 230', 'いちごの あかは アントシアニンと いう いろの もと。いちばん おおいのは ペラルゴニジン 3 グルコシド', `<defs><clipPath id="${n}-c"><circle cx="228" cy="84" r="58"/></clipPath></defs>
      ${bg(230, '#c5d9d2')}<path d="M0 126H320V230H0Z" fill="#b98a63"/><path d="M0 126H320V134H0Z" fill="#d9b48a"/>
      ${shadow(78, 166, 56, 8)}<ellipse cx="78" cy="160" rx="62" ry="12" fill="${WHITE}"/><ellipse cx="78" cy="158" rx="46" ry="7" fill="#dfe6e4"/>${big(78, 42, 2.75)}
      <circle cx="98" cy="112" r="10" fill="#fffdf8" opacity=".3"/><path d="M104 103L191 38.700M106 118L195 131.700" stroke="${WHITE}" stroke-width="2.500"/><circle cx="98" cy="112" r="11" fill="none" stroke="${WHITE}" stroke-width="3"/>
      <circle cx="228" cy="84" r="64" fill="${WHITE}"/><g clip-path="url(#${n}-c)"><circle cx="228" cy="84" r="58" fill="#f8d9cf"/>${[[190, 44], [226, 40], [262, 46], [172, 82], [209, 78], [246, 80], [282, 84], [190, 118], [228, 116], [264, 120]].map(([x, y], i) => cell(x, y, i % 3 ? '#d2503f' : '#dc6a57', i % 3 ? '#9e2f25' : '#b03c30')).join('')}</g>
      ${tl(228, 160, 'アントシアニン', 13)}${tl(228, 182, '（いろの もと）', 12)}
      ${tl(56, 211, 'おおいのは', 12.5)}${tl(208, 211, 'ペラルゴニジン 3 グルコシド', 12.5)}`);
  }

  // ---------- しろい いちご ----------
  {
    const n = 'sbt-white';
    const sw = (x, on) => `<path d="M${x - 4} 66h8v60h-8z" fill="#8a7a69"/><rect x="${x - 40}" y="30" width="80" height="42" rx="8" fill="#6f8fa0"/><path d="M${x - 40} 62H${x + 40}V64Q${x + 40} 72 ${x + 32} 72H${x - 32}Q${x - 40} 72 ${x - 40} 64Z" fill="#54707f"/>${on ? `<rect x="${x - 27}" y="37" width="54" height="24" rx="12" fill="#5fae7a"/><circle cx="${x + 15}" cy="49" r="10" fill="${WHITE}"/>` : `<rect x="${x - 27}" y="37" width="54" height="24" rx="12" fill="#a9a393"/><circle cx="${x - 15}" cy="49" r="10" fill="#e6e1d3"/><path d="M${x + 6} 28L${x - 2} 40L${x + 8} 48L${x - 1} 58L${x + 5} 74" stroke="#3f5562" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M${x + 44} 34l7 -5M${x + 46} 44h8" stroke="#b8503c" stroke-width="3" stroke-linecap="round"/>`}`;
    const side = (x, on) => `${U(n, 'b', x - 30, 160, 0.72)}${stalk(x - 26, 150, x + 34, 122)}${sw(x, on)}`;
    add(n, '320 250', 'いろを つくれ と めいれいする スイッチの いでんし。スイッチが はたらくと あかい み、こわれると しろい み', `${defs(n)}
      ${bg(250, '#cfe6ec')}<rect x="160" width="160" height="250" fill="#dcdfe8"/><path d="M0 118Q160 98 320 118V250H0Z" fill="#a9c79a"/><path d="M0 156H320V250H0Z" fill="#a87d55"/><path d="M0 156H320V163H0Z" fill="#c69c70"/>
      ${side(74, true)}${side(234, false)}
      ${B(116, 128, 1.45)}${B(276, 128, 1.45, WH)}<path d="M160 0V222" stroke="${WHITE}" stroke-width="4"/>
      ${arrow(98, 112, 145, 22, '#5fae7a', 7)}
      ${tl(78, 15, 'スイッチ オン', 13)}${tl(240, 15, 'スイッチが こわれる', 12)}${tl(48, 204, 'あかい み', 13)}${tl(208, 204, 'しろい み', 13)}
      ${cap(250, 'いろを つくれ の めいれい（マイブ・テン）')}`);
  }

  // ---------- ひかず ----------
  {
    const n = 'sbt-days', K = 3.5, X = 100;
    const row = (y, c, d, art, m, t, v, a, b) => { const w = v * K; return `<rect y="${y}" width="320" height="62" fill="${c}"/><rect y="${y + 46}" width="320" height="16" fill="${d}"/>${art}<rect x="${X}" y="${y + 20}" width="${w}" height="22" fill="${a}"/><rect x="${X}" y="${y + 36}" width="${w}" height="6" fill="${b}"/><g class="lb">${T(X + w / 2, y + 36, `${v}にち`, 14.5, '#fffdf8', 'middle', 700)}</g>${flo(X - 9, y + 31, 0.9)}${U(n, 'f', X + w + 13, y + 15, 0.78)}${tl(40, y + 17, m, 13)}${tl(40, y + 41, t, 13)}`; };
    add(n, '320 214', 'さがほのかの はなが さいてから とれるまでの ひかず。12がつ げじゅんは 52にち、5がつは 21にち、6がつは 18にち', `<defs>${defF(n)}</defs>
      ${row(0, '#c5d4e2', '#eef2f3', `<path d="M120 10h.1M160 14h.1M204 8h.1M246 12h.1M300 8h.1M312 32h.1M80 8h.1" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>`, '12がつ', '10.5ど', 52, '#5e86a0', '#48697f')}
      ${row(62, '#d6e8d0', '#9fc08a', `${cloud(270, 84, 0.8)}`, '5がつ', '20.3ど', 21, '#5f9f6a', '#4a8758')}
      ${row(124, '#f6e2b0', '#b5bf72', `${sun(284, 150, 12)}`, '6がつ', '23.3ど', 18, '#d07f35', '#a9642a')}
      <path d="M0 62H320M0 124H320" stroke="${WHITE}" stroke-width="3"/>
      ${cap(214, 'はなが さいてから とれるまで', '#d9b07a', 13.5)}`);
  }

  // ---------- あたたかさの ちょきん ----------
  {
    const n = 'sbt-heatsum';
    const lay = Array.from({ length: 9 }, (_, i) => { const y = 168 - i * 11.5; return `<rect x="129" y="${f1(y - 10.5)}" width="62" height="10.500" rx="3" fill="${i % 2 ? '#e9a35c' : '#e09250'}"/><path d="M178 ${f1(y - 10.5)}h10q3 0 3 3v4.500q0 3 -3 3h-10z" fill="#c07536"/>`; }).join('');
    add(n, '320 236', 'まいにちの へいきん きおんから 7どを ひいた ぶんを たして いくと、やく 245どで じゅくす。あたたかさの ちょきん', `${defs(n)}
      ${room(236, 150, '#dcebe6', '#b98a63')}<path d="M0 34Q160 -24 320 34M100 0V146M214 0V146" stroke="${WHITE}" stroke-width="4" fill="none"/>
      <rect x="22" y="30" width="44" height="152" rx="10" fill="#f3e6cb"/><path d="M56 30Q66 30 66 40V172Q66 182 56 182Z" fill="#dcc79c"/><rect x="38" y="40" width="12" height="118" rx="6" fill="${WHITE}"/><rect x="40" y="70" width="8" height="44" fill="#e09250"/><rect x="40" y="114" width="8" height="46" fill="#b8bfc0"/><circle cx="44" cy="164" r="11" fill="#b8bfc0"/><path d="M28 114H60" stroke="#5e86a0" stroke-width="3"/>
      ${shadow(160, 178, 42, 6)}<path d="M124 54H196V168Q196 176 188 176H132Q124 176 124 168Z" fill="#f2f8f8" opacity=".8"/>${lay}<path d="M124 54V168Q124 176 132 176H188Q196 176 196 168V54" stroke="#9fbfcb" stroke-width="4" fill="none"/><path d="M119 54H201" stroke="#9fbfcb" stroke-width="6" stroke-linecap="round"/>
      <path d="M118 65H202" stroke="#b8503c" stroke-width="2.500" stroke-dasharray="5 3"/>
      ${arrow(114, 92, 90, 32, '#e09250', 9)}${arrow(229, 110, 90, 18, '#e09d62', 9)}
      ${shadow(274, 170, 32, 5)}${stalk(288, 0, 280, 66)}${U(n, 'l', 290, 4, 0.9, 200)}${B(274, 86, 1.95)}
      ${tag(92, 130, '7ど', 54, 114, 13)}${tl(160, 28, 'やく 245ど', 13)}
      ${tl(160, 192, 'あたたかさの ちょきん', 12)}
      ${cap(236, '7どより うえの ぶんを まいにち たす')}`);
  }

  // ---------- たべる じゅんばん ----------
  add('sbt-eat-order', '320 234', 'へたを きって まんなかから たべはじめると、さいごに いちばん あまい さきが のこる', `
    ${room(234, 112, '#f3ddd0', '#c99a68')}<path d="M196 0H308V60H196Z" fill="${WHITE}"/><path d="M202 0H302V54H202Z" fill="#cfe6ec"/><path d="M252 0V54" stroke="${WHITE}" stroke-width="5"/>
    ${P(254, 158, 2.7, { top: '#6a98bd', legs: false, mouth: 'M-2.200 -27.800Q0 -24.500 2.200 -27.800' })}<path d="M0 128H320V206H0Z" fill="#c99a68"/><path d="M0 128H320V135H0Z" fill="#ddb78b"/>
    ${shadow(100, 192, 82, 9)}<ellipse cx="100" cy="184" rx="84" ry="16" fill="#8fb3c4"/><ellipse cx="100" cy="181" rx="84" ry="15" fill="#c3dbe6"/><ellipse cx="100" cy="181" rx="62" ry="9" fill="#dcebf1"/>
    ${G(100, 46, 3.2, 0, [3, 2, 1].map(k => sl(k)).join('').replace(/<ellipse cy="(20|30)"[^>]*>/g, ''))}
    ${G(80, 34, 2.4, -14, sl(0))}<path d="M20 78H34M166 78H180" stroke="#5f6b70" stroke-width="3" stroke-dasharray="6 4"/>
    ${num(100, 104, 1)}${num(100, 157, 2)}
    ${tag(182, 26, 'へたを きる', 115, 38, 13)}${tag(210, 148, 'まんなか', 142, 112, 13)}${tag(238, 178, 'さき（さいご）', 122, 150, 13)}
    ${cap(234, 'さいごの ひとくちが あまい', '#e0b96a', 14)}`);

  // ---------- みてみよう：いろ ----------
  {
    const n = 'sbt-look-color';
    add(n, '320 232', 'みてみよう。いちごの しろっぽさや みどりが のこって いるのは、さきと へたの どっちがわか、よそうしてから みる', `<defs><linearGradient id="${n}-g" x1="0" y1="0" x2="0" y2="1"><stop offset=".16" stop-color="#e9ecc8"/><stop offset=".48" stop-color="#d2503f"/></linearGradient></defs>
      ${bg(232, '#9fc0cf')}<path d="M0 0H320V22H0Z" fill="#8aafc0"/><path d="M12 30H190L200 200H2Z" fill="#6f98ab" opacity=".5"/><path d="M10 26H190L196 192H4Z" fill="#e9f4f6"/><path d="M20 36H180L185 182H15Z" fill="#cfe2e8"/>
      ${[[42, 40, -10], [158, 40, 12], [40, 128, -6], [160, 130, 8]].map(([x, y, r]) => B(x, y + 6, 1.05, { c: `url(#${n}-g)`, d: '#7a3a20', op: 0.16, p: PTS.slice(0, 11) }, r)).join('')}
      ${shadow(100, 168, 46, 6)}${B(100, 56, 2.6, { c: `url(#${n}-g)`, d: '#7a3a20', op: 0.16, h: '#fffdf8' })}
      ${P(262, 206, 2.9, { top: '#e5b844', legs: false, long: true, hair: '#5a4334' })}
      ${tag(252, 32, 'へたがわ？', 142, 76, 13)}${tag(238, 184, 'さきがわ？', 106, 152, 13)}
      ${cap(232, 'しろが のこるのは どっち？', '#e0b96a', 14)}`);
  }

  // ---------- みてみよう：あじ ----------
  {
    const pl = x => `${shadow(x, 144, 62, 9)}<ellipse cx="${x}" cy="134" rx="62" ry="15" fill="#c98f7c"/><ellipse cx="${x}" cy="131" rx="62" ry="15" fill="#f1cabb"/><ellipse cx="${x}" cy="131" rx="46" ry="9" fill="#f8e0d6"/>`;
    add('sbt-look-taste', '320 246', 'みてみよう。おとなに たてに はんぶんに きって もらい、さきから たべた ほうと、へたから たべた ほうで、さいごの ひとくちを くらべる', `
      ${bg(246, '#b7cdbb')}<path d="M0 100H320V246H0Z" fill="#d3ab7e"/><path d="M0 100H320V107H0Z" fill="#e6c69e"/>
      ${pl(80)}${pl(240)}${cut(80, 48, 2.1)}${cut(240, 48, 2.1)}
      ${arrow(24, 58, 0, 62, '#e09d62', 9)}${arrow(296, 128, 180, 62, '#e09d62', 9)}
      ${num(80, 140, 1)}${num(240, 34, 1)}
      ${tl(160, 14, 'ほうちょうは おとなが つかう', 13)}
      ${tl(80, 168, 'さきから たべる', 13)}${tl(240, 168, 'へたから たべる', 13)}
      <path d="M0 184H320V218H0Z" fill="#c4966a"/>${P(160, 214, 1.5, { top: '#5f9f7f', legs: false, long: true, hair: '#6b4a35' })}
      ${cap(246, 'さいごの ひとくちを くらべる', '#e0b96a', 14)}`);
  }
})();
