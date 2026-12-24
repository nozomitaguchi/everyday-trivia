// 場面の図 food74：いちごの れきし（sbh）と「いちびこ」（sbw）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, sun, person, add } = window.AHA_SCENE;
  const f1 = v => +v.toFixed(1);
  const lf = r => `<g transform="rotate(${r})"><path d="M0 0C-7 -2 -14 -8 -15 -14L-18 -17L-16 -21L-17 -26L-13 -28L-11 -33L-6 -33L0 -37L6 -33L11 -33L13 -28L17 -26L16 -21L18 -17L15 -14C14 -8 7 -2 0 0Z" fill="#5f9f6a"/><path d="M0 0C7 -2 14 -8 15 -14L18 -17L16 -21L17 -26L13 -28L11 -33L6 -33L0 -37Z" fill="#4a8758"/><path d="M0 -2V-31M0 -10l-9 -7M0 -10l9 -7M0 -19l-8 -6M0 -19l8 -6" stroke="#86b98a" stroke-width="1.200" fill="none"/></g>`;
  const BODY = 'M0 0C12 -5 22 1 21 13C19 28 8 38 0 41C-8 38 -19 28 -21 13C-22 1 -12 -5 0 0Z';
  const SIDE = 'M15 -1Q22 3 21 13C19 28 8 38 0 41Q-5 39 -9 35C10 32 18 18 15 -1Z';
  const HETA = 'M0 -6C-3 -3 -12 -6 -17 0C-10 0 -9 4 -7 7Q-3 3 0 8Q3 3 7 7C9 4 10 0 17 0C12 -6 3 -3 0 -6Z';
  const heta = `<path d="M-1.500 -4Q-1 -10 3 -13L5.500 -11.500Q2 -8 2 -4Z" fill="#6fa876"/><path d="${HETA}" fill="#4a8758"/><path d="M0 -6C3 -3 12 -6 17 0C10 0 9 4 7 7Q3 3 0 8Z" fill="#3d7049"/>`;
  const PTS = [[-8, 9], [1, 11], [10, 9], [-15, 13], [-5, 18], [5, 19], [14, 17], [-10, 26], [0, 27], [9, 26], [1, 35]];
  const fruit = (c = '#d2503f', d = '#b03c30', s = '#f0cf73', h = '#eb9a8b') => `<path d="${BODY}" fill="${c}"/><path d="${SIDE}" fill="${d}"/><path d="M-16 6Q-18 12 -15 19" stroke="${h}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="${PTS.map(([a, b]) => `M${a} ${b - 0.8}v1.600`).join('')}" stroke="${s}" stroke-width="2.200" stroke-linecap="round"/>${heta}`;
  const G = (x, y, s, r, inner) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${inner}</g>`;
  const U = (n, k, x, y, s = 1, r = 0) => `<use href="#${n}-${k}" transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})"/>`;
  const defs = (n, more = '') => `<defs><g id="${n}-q">${lf(0)}</g><g id="${n}-l">${U(n, 'q', 0, 0, 1, -68)}${U(n, 'q', 0, 0, 1, 68)}${U(n, 'q', 0, 0)}</g><g id="${n}-b"><path d="M0 0Q-16 -22 -32 -24M0 0Q16 -22 32 -24M0 0Q-6 -28 -17 -40M0 0Q6 -28 17 -40M0 0V-42" stroke="#7fae72" stroke-width="3" fill="none" stroke-linecap="round"/>${U(n, 'l', -32, -22, 0.55, -62)}${U(n, 'l', 32, -22, 0.55, 62)}${U(n, 'l', 0, -42, 0.62)}${U(n, 'l', -17, -36, 0.62, -28)}${U(n, 'l', 17, -36, 0.62, 28)}<path d="M-6 3Q-7 -6 -3 -10H3Q7 -6 6 3Q0 6 -6 3Z" fill="#7fae72"/></g>${more}</defs>`;
  const defF = n => `<g id="${n}-f">${fruit()}</g>`;
  const say = (cx, cy, s, tx, ty, size = 13) => { const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : 1), 0) * size + 18; return `<g class="lb"><path d="M${cx - 6} ${cy + 6}L${tx} ${ty}L${cx + 7} ${cy + 6}Z" fill="${WHITE}"/><rect x="${f1(cx - w / 2)}" y="${cy - 13}" width="${f1(w)}" height="26" rx="12" fill="${WHITE}"/>${T(cx, cy + size * 0.35, s, size, '', 'middle', 700)}</g>`; };
  const tl = (x, y, s, size = 12) => { const w = f1([...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /\d/.test(c) ? 0.62 : 1), 0) * size + 16); return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(x, f1(y + size * 0.36), s, size)}</g>`; };
  const arm = (d, c) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" fill="none"/>`;
  const flo = (x, y, s = 1) => G(x, y, s, 0, `${[36, 108, 180, 252, 324].map(r => `<path d="M-3 -6L0 -15L3 -6Z" transform="rotate(${r})" fill="#5f9f6a"/>`).join('')}${[0, 72, 144, 216, 288].map(r => `<ellipse cy="-9" rx="6.600" ry="7.500" transform="rotate(${r})" fill="${r > 100 && r < 200 ? '#e4e3d8' : WHITE}"/>`).join('')}<circle r="5" fill="#e5b844"/><circle cx="-1.300" cy="-1.300" r="2" fill="#f2d376"/>`);
  // 線つきの 名札（数字は せまく 数える）
  const tg = (x, y, s, tx, ty, size = 12) => `<g class="lb"><path d="M${x} ${y}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/></g>${tl(x, y, s, size)}`;
  // ---- 人（時代と 国に あわせた 服） ----
  const shoes = '<path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="#3a3833" stroke-width="2.800" stroke-linecap="round"/>';
  const who = (x, y, s, o, under, over) => G(x, y, s, 0, under + person(0, 0, 1, { legs: false, ...o }) + over);
  const tricorn = (c = '#4b4038', d = '#6b5a4c') => `<path d="M-8 -37Q-7 -44 0 -44T8 -37Z" fill="${d}"/><path d="M-13 -39Q-8 -36 0 -40Q8 -36 13 -39Q9 -33.500 0 -34.500T-13 -39Z" fill="${c}"/>`;
  // 18せいきの フランス：ひざまでの ズボン、しろい くつした、ながい うわぎ
  const french = (x, y, s, c, d, o = {}, more = '', hat = tricorn()) => who(x, y, s, { top: c, hair: '#7a5a3c', ...o }, `<path d="M-3.400 -8V-2M3.400 -8V-2" stroke="#f1ece0" stroke-width="3.300"/>${shoes}<path d="M-5.600 -14H5.600L5.400 -6.500H1L0 -10L-1 -6.500H-5.400Z" fill="#8a7458"/><path d="M-9 -29Q-11 -24 -7 -23M9 -29Q11 -24 7 -23" stroke="${o.hair || '#7a5a3c'}" stroke-width="3" fill="none" stroke-linecap="round"/>`, `<path d="M-7 -14L-9 -5Q-5 -4 -2.500 -5L-1.500 -14Z" fill="${c}"/><path d="M7 -14L9 -5Q5 -4 2.500 -5L1.500 -14Z" fill="${d}"/><path d="M-2.600 -23.500H2.600L2.200 -10H-2.200Z" fill="#f0dfb8"/><path d="M0 -18h.1M0 -14.500h.1M0 -11.500h.1" stroke="#b08a4a" stroke-width="1.300" stroke-linecap="round"/><path d="M-3 -24H3L1.500 -18H-1.500Z" fill="${WHITE}"/>${hat}${more}`);
  const apron = `<path d="M-5 -19H5L6.500 -6H-6.500Z" fill="#e9dfc6"/>`;
  const straw = `<path d="M-14 -36Q0 -33 14 -36Q10 -39 7 -39Q6 -46 0 -46T-7 -39Q-10 -39 -14 -36Z" fill="#e3c57e"/><path d="M7 -39Q6 -46 0 -46Q5 -42 4 -38Z" fill="#c4a45c"/>`;
  // 1368ねんの にわし：ずきんと チュニック
  const medieval = (x, y, s, o = {}, more = '') => who(x, y, s, { top: '#7f9a62', ...o }, `<path d="M-3 -9V-2M3 -9V-2" stroke="#8a5a48" stroke-width="3.600"/>${shoes}`, `<path d="M-7 -15H7L8.500 -7H-8.500Z" fill="#7f9a62"/><path d="M2 -15H7L8.500 -7H4Z" fill="#647d4a"/><path d="M-7.500 -14.500H7.500" stroke="#6b4a35" stroke-width="2"/><path fill-rule="evenodd" d="M0 -42.500C9 -42.500 12 -34 10 -25Q11 -21 9 -19.500Q0 -16.500 -9 -19.500Q-11 -21 -10 -25C-12 -34 -9 -42.500 0 -42.500ZM0 -37.500A7 7 0 0 0 0 -23.500A7 7 0 0 0 0 -37.500Z" fill="#b8604a"/><path d="M6 -39.500C11 -35 11.500 -30 10 -25Q11 -21 9 -19.500L4 -18.500Q9 -29 6 -39.500Z" fill="#984a38"/>${more}`);
  // きもの。mage は ちょんまげ
  const kimono = (x, y, s, c, d, o = {}, more = '', mage = true) => who(x, y, s, { top: c, hair: '#3d3632', ...o }, `<path d="M-4.500 -1.500h3M1.500 -1.500h3" stroke="#b98a50" stroke-width="2.600" stroke-linecap="round"/>`, `<path d="M-7 -13H7L7.500 -2.500H-7.500Z" fill="${c}"/><path d="M1 -13H7L7.500 -2.500H3Z" fill="${d}"/><path d="M-3 -24L1 -17L3 -24" stroke="${WHITE}" stroke-width="1.600" fill="none"/><path d="M-7.200 -14.500H7.200" stroke="#3f4a5c" stroke-width="3"/>${mage ? '<path d="M-4.500 -40.300Q0 -42.500 4.500 -40.300L3.600 -35H-3.600Z" fill="#f3cfae"/><path d="M-1.700 -44.500Q0 -46 1.700 -44.500L1.300 -39.500H-1.300Z" fill="#3d3632"/>' : ''}${more}`);
  // めいじの せびろ
  const suit = (x, y, s, o = {}, more = '') => who(x, y, s, { top: '#4d5a6b', hair: '#3d3632', ...o }, `<path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="#5f6672"/>${shoes}`, `<path d="M-7 -14L-7.800 -8H-.5L0 -14L.5 -8H7.800L7 -14Z" fill="#4d5a6b"/><path d="M-2.800 -24H2.800L0 -16Z" fill="${WHITE}"/><path d="M-1 -23.500H1L.6 -18L0 -17L-.6 -18Z" fill="#a8483c"/><path d="M-3 -28.900Q-1.500 -29.900 0 -29.100Q1.500 -29.900 3 -28.900" stroke="#3d3632" stroke-width="1.300" fill="none" stroke-linecap="round"/>${more}`);
  // 3ぼんマストの ふね。まえは みぎ、(x, y) は すいめん
  const sail = (x, y, w, h) => `<path d="M${x - w} ${y}H${x + w}Q${x + w + 5} ${y + h / 2} ${x + w} ${y + h}H${x - w}Q${x - w + 5} ${y + h / 2} ${x - w} ${y}Z" fill="${WHITE}"/><path d="M${x + w * 0.35} ${y}H${x + w}Q${x + w + 5} ${y + h / 2} ${x + w} ${y + h}H${x + w * 0.35}Q${x + w * 0.35 + 5} ${y + h / 2} ${x + w * 0.35} ${y}Z" fill="#dfd9c8"/>`;
  const ship = (x, y, s, flag = '', flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-28 -14V-62M2 -12V-76M31 -12V-64M44 -14L68 -26M-44 -20V-44" stroke="#7a5638" stroke-width="2.600" stroke-linecap="round"/>${flag}<path d="M34 -60L65 -25L36 -20Z" fill="#eee8d8"/>${sail(-28, -56, 9, 13)}${sail(-28, -40, 11, 17)}${sail(2, -70, 10, 15)}${sail(2, -52, 14, 28)}${sail(31, -58, 9, 13)}${sail(31, -42, 11, 20)}<path d="M-50 -24L-46 0Q-44 7 -34 7H34Q46 4 54 -16L40 -13H-28L-32 -20Z" fill="#a8744a"/><path d="M-47 -5L-46 0Q-44 7 -34 7H34Q44 5 50 -6Q0 2 -47 -5Z" fill="#7d5434"/><path d="M-46 -14Q0 -6 50 -11" stroke="#e5c27a" stroke-width="2" fill="none"/></g>`;
  const wave = (x, y, w = 26) => `<path d="M${x} ${y}q${w / 4} -4 ${w / 2} 0t${w / 2} 0" stroke="#e6f3f6" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const cap = (y, h, s, c = '#e0b96a', size = 13) => `<rect y="${y}" width="320" height="${h}" fill="${c}"/>${T(160, y + h / 2 + size * 0.36, s, size)}`;
  // ---- ちず：けいど・いどの ならびから かく ----
  const NA = [-125, 72, -82, 70, -82, 67, -87, 64, -94, 60, -92, 57, -82, 55, -80, 51, -79, 55, -77, 57, -78, 62, -70, 61, -66, 58, -62, 57, -56, 52, -60, 50, -66, 50, -70, 47, -65, 48.5, -61, 46, -65, 43.5, -67, 45, -70, 43.5, -70, 41.5, -74, 40.5, -76, 37, -76, 35, -81, 31.5, -80, 27, -81, 25, -83, 29, -89, 30, -94, 29.5, -97, 27, -97, 22, -95, 18, -91, 19, -90, 21, -87, 21, -88, 16, -83, 15, -83, 10, -78, 9, -80, 7.5, -85, 10, -92, 14.5, -105, 20, -110, 24, -114, 31, -110, 23, -118, 34, -124, 40];
  const SA = [-78, 9, -72, 12, -62, 10.5, -51, 4, -50, 0, -44, -2.5, -35, -5.5, -35, -9, -39, -13, -39, -18, -42, -23, -48, -25.5, -49, -29, -54, -34.5, -58, -34.5, -57, -37, -62, -39, -65, -42, -65, -45, -68, -50, -68.5, -53, -65, -55, -70, -55.5, -74, -52, -75, -47, -74, -42, -73.5, -37, -71.5, -30, -70.3, -18, -76, -14, -81, -6, -80, -3, -80, 1, -77.5, 4, -78, 8];
  const EU = [60, 72, 20, 71, 14, 67, 6, 62, 5, 59, 8, 58, 11, 59, 12, 56, 13, 55.5, 16, 56.5, 19, 60, 18, 62, 22, 66, 25, 65, 21, 61, 23, 59.8, 28, 60, 24, 59, 24, 57, 21, 57, 20, 54.5, 14, 54, 11, 54, 10, 57.5, 8, 57, 8.5, 54, 5, 53, 3, 51, 0, 49.5, -1.5, 49.5, -2, 48.7, -4.7, 48.5, -4.3, 47.8, -2, 47, -1.2, 45.5, -1.5, 43.5, -8, 43.7, -9, 42, -9.3, 38.7, -8.9, 37, -6, 36.8, -5.5, 36, -2, 36.8, 0, 38.7, 0, 40, 3, 42, 4, 43.5, 6, 43, 8, 44.3, 10, 44, 12, 42, 16, 38, 17, 39, 18.5, 40, 14, 42.5, 12.5, 44.5, 14, 45, 19, 42, 22, 37, 24, 38, 24, 40.5, 27, 41, 27, 37, 36, 36.5, 35, 31, 60, 31];
  const AF = [-6, 35.8, -2, 35, 10, 37.3, 11, 34, 20, 31, 20, 33, 32, 31, 35, 27, 43, 12, 51, 12, 40, -5, 40, -16, 35, -24, 32, -29, 27, -34, 18, -34.5, 12, -17, 13, -6, 9, 0, 9, 4.5, 4, 6.3, -4, 5.3, -8, 4.3, -13, 8.5, -17, 14.5, -16.5, 20, -14, 26, -10, 30, -9, 32.5];
  const GB = [-5.5, 50, -3, 51.3, -5, 52, -3, 54, -5, 55.5, -5, 58.5, -2, 57.5, -2, 55.5, 0, 53.5, 1.5, 52.7, 1, 51.2];
  const IE = [-10, 52, -6, 52.2, -6, 54.5, -8, 55.3, -10, 54], IS = [-24, 65, -22, 66, -15, 66, -14, 64.5, -20, 63.5], GL = [-55, 73, -53, 66, -48, 61, -43, 60, -40, 65, -25, 69, -25, 73], CU = [-85, 22, -80, 23, -74, 20, -78, 20], NF = [-59, 48, -56, 51.5, -53, 47], FR = [-1.9, 43.3, -1.2, 44.6, -1.1, 45.6, -1.2, 46.2, -2.1, 46.9, -2.5, 47.4, -3.5, 47.7, -4.3, 47.8, -4.7, 48, -4.2, 48.15, -4.6, 48.25, -4.2, 48.33, -4.8, 48.38, -4.7, 48.6, -3.6, 48.75, -3, 48.85, -2.6, 48.5, -1.9, 48.7, -1.5, 48.6, -1.6, 49.2, -1.9, 49.7, -1.3, 49.7, -1.1, 49.35, 0.1, 49.4, 0.2, 49.7, 1.5, 50.1, 1.6, 50.9, 2.5, 51.1, 4.2, 50, 6, 49.5, 8.2, 49, 7.6, 47.6, 6.1, 46.5, 7, 45.9, 7, 44.2, 7.5, 43.8, 6.5, 43.2, 5.3, 43.3, 4, 43.5, 3.1, 43.1, 3.1, 42.5, 0.7, 42.7];
  const proj = (lon, lat, kx, ky) => a => { let p = ''; for (let i = 0; i < a.length; i += 2) p += `${i ? 'L' : 'M'}${f1((a[i] - lon) * kx)} ${f1((lat - a[i + 1]) * ky)}`; return p + 'Z'; };
  const land = (d, c = '#d9c795', e = '#a9cddb') => `<path d="${d}" fill="${c}" stroke="${e}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"/>`;
  const tree2 = (x, y, h, w = 14) => `<path d="M${x - w / 2} ${y}Q${x - w / 3} ${y - h / 2} ${x - w / 3} ${y - h}H${x + w / 3}Q${x + w / 3} ${y - h / 2} ${x + w / 2} ${y}Z" fill="#8a6449"/><path d="M${x + 1} ${y - h}H${x + w / 3}Q${x + w / 3} ${y - h / 2} ${x + w / 2} ${y}H${x + 3}Z" fill="#6d4c36"/>`;
  const pot = (n, x, y, s, f = '', c = '#c07a50', d = '#9c5c38') => G(x, y, s, 0, `${U(n, 'b', 0, -20, 0.72)}${f}<path d="M-15 -20H15L11 0H-11Z" fill="${c}"/><path d="M6 -20H15L11 0H4Z" fill="${d}"/><path d="M-17 -24H17V-18H-17Z" fill="${c}"/><path d="M7 -24H17V-18H7Z" fill="${d}"/>`);
  const pack = (n, x, y, s, name = '') => G(x, y, s, 0, `${shadow(0, 1, 44, 5)}${[-27, -9, 9, 27].map((a, i) => U(n, 'f', a, -46 + (i % 2) * 3, 0.62, i % 2 ? 6 : -6)).join('')}${[-18, 0, 18].map((a, i) => U(n, 'f', a, -34, 0.66, i * 5 - 5)).join('')}<path d="M-42 -26H42L35 0H-35Z" fill="#e9f4f6" opacity=".72"/><path d="M28 -26H42L35 0H24Z" fill="#a9c9d3" opacity=".6"/><path d="M-44 -29H44V-24H-44Z" fill="${WHITE}"/>`) + (name ? `<path d="M${x - 40} ${y - 21}H${x + 40}V${y - 1}H${x - 40}Z" fill="#f6e3a8"/><path d="M${x - 40} ${y - 21}H${x + 40}V${y - 18}H${x - 40}Z" fill="#c9503f"/><g class="lb">${T(x, y - 5, name, name === '？' ? 15 : 12, '', 'middle', 700)}</g>` : '');

  // ---------- ローマの ほん ----------
  {
    const n = 'sbh-rome';
    add(n, '320 224', 'こだい ローマの しじんや はくぶつがくしゃが、もりの ちいさな いちご（フラガ）を ほんの すこし かきのこした', `${defs(n, defF(n))}
      ${bg(224, '#cfe3e2')}<path d="M0 104Q90 74 180 96T320 84V224H0Z" fill="#a9c29a"/><path d="M176 0H320V130Q250 116 176 134Z" fill="#6f9767"/><path d="M176 0H320V40Q300 58 282 44Q262 62 244 46Q222 62 206 44Q190 54 176 42Z" fill="#4f7d57"/>${tree2(206, 146, 110)}${tree2(252, 138, 100, 11)}${tree2(302, 148, 112, 16)}
      <path d="M170 142Q250 122 320 138V224H170Z" fill="#8fb07c"/><path d="M170 170Q250 156 320 166V224H170Z" fill="#7c9e6a"/>
      ${U(n, 'b', 232, 172, 0.72)}${U(n, 'b', 286, 176, 0.78)}${[[214, 156, 9], [248, 158, -9], [268, 162, 9], [303, 160, -9], [286, 168, 3]].map(([x, y, r]) => U(n, 'f', x, y, 0.3, r)).join('')}
      <path d="M0 0H184V16H0Z" fill="#efe6d2"/><path d="M0 11H184V16H0Z" fill="#d3c6aa"/><path d="M6 16H30V194H6ZM156 16H180V194H156Z" fill="#efe6d2"/><path d="M23 16H30V194H23ZM173 16H180V194H173Z" fill="#cfc2a6"/><path d="M12 22V190M18 22V190M162 22V190M168 22V190" stroke="#ddd2ba" stroke-width="2"/>
      ${G(58, 184, 2, 0, person(0, 0, 1, { legs: false, top: '#f3ecdc', hair: '#6b4a35', arm: '<path d="M6 -21L12 -14" stroke="#f3ecdc" stroke-width="3.600" stroke-linecap="round"/><circle cx="13" cy="-13.500" r="2" fill="#f3cfae"/>' }) + '<path d="M-7.500 -20Q-6 -24 -2 -24Q4 -16 8 -12H-7Z" fill="#c9634e"/><path d="M-2 -24Q4 -16 8 -12H3Q-2 -17 -5 -23.800Z" fill="#a84a3a"/><path d="M-8.500 -35l3 -2.500M-6 -38l3.500 -1.500M8.500 -35l-3 -2.500M6 -38l-3.500 -1.500" stroke="#5f9f6a" stroke-width="2.400" stroke-linecap="round"/>')}
      <path d="M0 158H190V194H0Z" fill="#b98a63"/><path d="M0 158H190V165H0Z" fill="#d3aa80"/>
      <path d="M92 70H164V156H92Z" fill="#f0dca6"/><path d="M152 70H164V156H152Z" fill="#dcc388"/><path d="M101 86h50M101 97h42M101 127h48M101 138h36" stroke="#b39561" stroke-width="2.200" stroke-linecap="round"/><path d="M88 64H168V74H88ZM88 150H168V160H88Z" fill="#a8744a"/><path d="M88 70H168V74H88ZM88 156H168V160H88Z" fill="#7d5434"/><path d="M84 158L98 122" stroke="#8a6449" stroke-width="2.400" stroke-linecap="round"/>
      <g class="lb">${T(126, 117, 'フラガ', 14, '#a83c2e', 'middle', 700)}</g>
      ${tl(126, 46, 'ローマの ほん', 13)}${tl(252, 112, 'もりの いちご', 13)}${cap(194, 30, 'ほんの すこし かかれた だけ', '#d9b98c', 14)}`);
  }

  // ---------- ルーヴルの にわ ----------
  {
    const n = 'sbh-louvre';
    const tw = (x, w, h, r) => `<path d="M${x} ${100 - h}h${w}V104h-${w}z" fill="#ece0c6"/><path d="M${f1(x + w * 0.62)} ${100 - h}H${x + w}V104H${f1(x + w * 0.62)}Z" fill="#cdbd9c"/><path d="M${x - 3} ${100 - h}L${x + w / 2} ${100 - h - r}L${x + w + 3} ${100 - h}Z" fill="#71859a"/><path d="M${x + w / 2} ${100 - h - r}L${x + w + 3} ${100 - h}H${f1(x + w * 0.62)}Z" fill="#566a80"/><path d="M${x + w / 2 - 1} ${108 - h}v9" stroke="#7a6a55" stroke-width="3" stroke-linecap="round"/>`;
    let rows = '';
    [[126, 0.24, 15], [141, 0.31, 19], [160, 0.4, 25], [183, 0.52, 34]].forEach(([y, s, g], j) => { rows += `<path d="M0 ${y - 1}H320V${y + 4 + j}H0Z" fill="#8f6946"/>`; for (let x = (j % 2) * g / 2 + 3; x < 320; x += g) if (j < 3 || x < 40 || x > 118) rows += U(n, 'b', f1(x), y, s); });
    add(n, '320 224', '1368ねん、フランスの おうさまの にわしが、パリの ルーヴルの にわに もりの いちごを 1200かぶ うえた', `${defs(n, defF(n))}
      ${bg(224, '#cfe6ec')}${cloud(296, 50, 0.7)}${cloud(118, 22, 0.6)}<path d="M0 88Q160 76 320 88V112H0Z" fill="#8fb07c"/>
      <path d="M60 60H262V104H60Z" fill="#e2d5b8"/><path d="M60 60v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h10v5H60z" fill="#e2d5b8"/><path d="M60 94H262V104H60Z" fill="#c7b793"/>
      ${tw(138, 42, 66, 26)}${tw(46, 26, 48, 28)}${tw(250, 26, 48, 28)}${tw(96, 20, 44, 22)}${tw(204, 20, 44, 22)}<path d="M150 104V88Q159 76 168 88V104Z" fill="#7a5638"/>
      <path d="M0 104H320V194H0Z" fill="#b08358"/>${rows}
      ${medieval(80, 190, 1.75, { arm: `${arm('M-6 -21L-10 -13', '#7f9a62')}${arm('M6 -21L15 -17', '#7f9a62')}<circle cx="17" cy="-16.500" r="2" fill="#f3cfae"/><circle cx="-10.300" cy="-12" r="1.900" fill="#f3cfae"/><path d="M-10.500 -14V-1" stroke="#8a6449" stroke-width="1.600"/><path d="M-13 -3h5l-1 5h-3z" fill="#8d979c"/>` }, U(n, 'b', 18, -17, 0.24))}
      ${tl(48, 17, '1368ねん', 14)}${cap(194, 30, 'ルーヴルの にわに 1200かぶ', '#d9b98c', 14)}`);
  }

  // ---------- 1500ねんだいの にわ ----------
  {
    const n = 'sbh-wild';
    const bed = x => `<path d="M${x} 150H${x + 136}V180H${x}Z" fill="#a8764c"/><path d="M${x} 160h136M${x} 170h136" stroke="#8a5c38" stroke-width="2"/><path d="M${[0, 1, 2, 3, 4, 5].map(i => `${x + 6 + i * 25} 144V184`).join('M')}" stroke="#7a5030" stroke-width="5" stroke-linecap="round"/>`;
    const puff = (x, y, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C-8 -8 8 -14 0 -23S7 -36 0 -42" stroke="#b28ac0" stroke-width="3.600" fill="none" stroke-linecap="round"/>`;
    add(n, '320 224', '1500ねんだいの おわりに にわで そだてて いたのは、もりの いちごと、ムスクのような かおりの いちごの 2つ。どちらも いまの いちごの おやでは ない', `<defs><g id="${n}-m">${fruit('#a83f4c', '#84303f', '#e6c07a', '#d88f96')}</g></defs>${defs(n, defF(n))}
      ${bg(224, '#d6e6df')}<path d="M0 52H320V130H0Z" fill="#cdb591"/><path d="M0 52H320V59H0Z" fill="#e4d2b0"/><path d="M0 76H320M0 98H320M30 59V76M96 59V76M162 59V76M228 59V76M294 59V76M62 76V98M128 76V98M194 76V98M260 76V98M30 98V122M96 98V122M228 98V122M294 98V122" stroke="#b99f79" stroke-width="2"/><path d="M0 122Q160 112 320 122V224H0Z" fill="#9dbb84"/><path d="M148 224L154 118H166L172 224Z" fill="#dcc7a0"/>
      ${U(n, 'b', 50, 150, 1)}${U(n, 'b', 106, 150, 0.9)}${[[32, 128, 8], [66, 130, -8], [92, 126, 10], [120, 132, -6], [80, 138, 0]].map(([x, y, r]) => U(n, 'f', x, y, 0.42, r)).join('')}
      ${U(n, 'b', 218, 150, 1.05)}${U(n, 'b', 272, 150, 1)}${[[200, 122, 8], [234, 126, -8], [258, 122, 10], [288, 126, -6]].map(([x, y, r]) => U(n, 'm', x, y, 0.55, r)).join('')}
      ${puff(214, 88, -8)}${puff(246, 92, 4)}${puff(278, 88, 10)}
      ${bed(10)}${bed(174)}${tl(160, 20, '1500ねんだいの おわりの にわ', 13)}
      ${tl(78, 167, 'もりの いちご', 13)}${tl(242, 167, 'かおりの いちご', 13)}${cap(194, 30, 'どちらも いまの いちごの おやでは ない', '#d9b98c')}`);
  }

  // ---------- バージニアいちごが わたる ----------
  {
    const n = 'sbh-virginiana', q = proj(-102, 66, 2.6, 3.7);
    add(n, '320 220', 'きた アメリカの バージニアいちごが、1600ねんだいの はじめに ヨーロッパへ わたった', `<defs><g id="${n}-f">${fruit()}</g></defs>
      ${bg(220, '#8fbccd')}${land([NA, EU, AF, GB, IE, IS, GL, CU, NF].map(q).join(''))}<path d="${[NA, EU, AF, GB, IE, IS, GL, CU, NF].map(q).join('')}" fill="#d9c795"/>
      ${[[104, 44], [150, 158], [190, 172], [118, 134], [208, 128]].map(([x, y]) => wave(x, y)).join('')}
      <path d="M72 104Q150 64 240 66" stroke="#e8894e" stroke-width="5" fill="none" stroke-dasharray="1 10" stroke-linecap="round"/><path d="M256 66L240 57V75Z" fill="#d9713a"/>
      ${ship(158, 122, 0.62)}${wave(126, 128, 60)}
      ${U(n, 'f', 38, 95, 0.6, -12)}${U(n, 'f', 58, 95, 0.6, 8)}
      ${tl(66, 70, 'バージニアいちご', 12)}${tl(56, 136, 'きた アメリカ', 13)}${tl(274, 88, 'ヨーロッパ', 13)}
      ${cap(192, 28, '1600ねんだいの はじめに わたった')}`);
  }

  // ---------- フレジエ ----------
  {
    const n = 'sbh-frezier';
    add(n, '320 252', 'フランスの ぐんの じょうほうぶの ぎじゅつしゃ フレジエ。しょうにんの ふりを して スペインの とりでを しらべ、チリで みの おおきな チリいちごを あつめた', `${defs(n, defF(n))}
      ${bg(252, '#cfe6ec')}<path d="M0 92L34 48L60 74L98 26L136 72L166 44L204 84L244 34L286 78L320 50V120H0Z" fill="#9db1b8"/><path d="M98 26L120 53L108 50L98 58L88 48L80 49ZM34 48L48 62L36 58L25 60ZM244 34L262 53L250 52L240 58L232 50ZM166 44L180 58L166 55L156 54Z" fill="${WHITE}"/><path d="M0 98Q160 82 320 98V170H0Z" fill="#8fbccd"/>${wave(20, 116)}${wave(150, 112)}${wave(60, 128)}
      <path d="M176 134Q240 106 320 116V222H150Z" fill="#c9b27e"/>
      <path d="M200 128L206 88H306L312 128Z" fill="#d9c8a2"/><path d="M262 88H306L312 128H266Z" fill="#b8a57c"/><path d="M206 88v-7h11v7h9v-7h11v7h9v-7h11v7h9v-7h11v7h9v-7h11v7h9v-7h1v9H206z" fill="#d9c8a2"/><path d="M186 132L192 92H216L222 132Z" fill="#e6d7b4"/><path d="M206 92H216L222 132H210Z" fill="#c2b088"/><path d="M190 92v-6h7v6h5v-6h7v6h5v-6h5v8H190z" fill="#e6d7b4"/><path d="M238 128V112Q247 100 256 112V128Z" fill="#6b4a35"/><path d="M226 83l-20 -5M294 83l20 -5" stroke="#4a4f52" stroke-width="4.500" stroke-linecap="round"/>
      <path d="M0 160Q160 136 320 158V222H0Z" fill="#b9a268"/><path d="M0 184Q160 166 320 182V222H0Z" fill="#a68e56"/>
      ${U(n, 'b', 200, 188, 0.95)}${U(n, 'b', 284, 190, 1)}${U(n, 'b', 244, 194, 0.85)}${[[184, 162, 8], [218, 164, -8], [266, 164, 10], [300, 166, -8], [242, 170, 0]].map(([x, y, r]) => U(n, 'f', x, y, 0.78, r)).join('')}
      ${shadow(72, 202, 34, 4)}${french(72, 202, 2.5, '#6a7f98', '#4f6379', { arm: `${arm('M-6 -21L-9 -14L-3 -12', '#6a7f98')}${arm('M6 -21L11 -15', '#4f6379')}` }, `<path d="M-6 -17L3 -19L5 -10L-4 -8Z" fill="#fbf4e2"/><path d="M-4 -14.500l6 -1.300M-3.500 -11.500l5 -1.100" stroke="#8a7458" stroke-width="1"/><circle cx="-4" cy="-10.500" r="1.900" fill="#f3cfae"/><path d="M11 -14Q12 -17 15 -17T19 -14" stroke="#8a6449" stroke-width="1.500" fill="none"/>${U(n, 'f', 13, -16, 0.16)}${U(n, 'f', 17, -16, 0.16)}<path d="M9 -13H21L19.500 -5H10.500Z" fill="#c99a5c"/><path d="M16 -13H21L19.500 -5H15.500Z" fill="#a67a42"/><circle cx="12" cy="-13.500" r="1.900" fill="#f3cfae"/>`)}
      ${tl(72, 82, 'フレジエ', 13)}${tl(256, 58, 'とりで', 13)}${tl(244, 209, 'チリいちご', 13)}
      ${cap(222, 30, 'しょうにんの ふりを して しらべた', '#d9b98c', 14)}`);
  }

  // ---------- こうかい ----------
  {
    const n = 'sbh-voyage', q = proj(-118, 60, 2.05, 2.05), P = (a, b) => [f1((a + 118) * 2.05), f1((60 - b) * 2.05)], all = [NA, SA, EU, AF, GB, IE, CU].map(q).join('');
    const c = P(-73.3, -37), b = P(-38.5, -13), z = P(-28, 38.5), m = P(5.4, 43), dot = (p, r = 5) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="#c9402f" stroke="${WHITE}" stroke-width="2"/>`;
    const L = [[-76, -40], [-79, -50], [-74, -58], [-64, -57.5], [-56, -46], [-40, -30], [-34, -20]].map(p => P(...p));
    const L2 = [[-30, -8], [-29, 5], [-38, 22]].map(p => P(...p));
    add(n, '320 272', '1714ねん 2がつ 19にち チリの コンセプシオンを でて、ブラジルと アゾレスに よって、8がつ 17にちに フランスの マルセイユに ついた。いきて いた かぶは 5つ', `${defs(n)}
      ${bg(272, '#8fbccd')}${land(all)}<path d="${all}" fill="#d9c795"/>
      ${wave(20, 150)}${wave(30, 90)}${wave(130, 76)}${wave(196, 206)}
      <path d="M${c}L${L.map(p => p.join(' ')).join('L')}L${b}L${L2.map(p => p.join(' ')).join('L')}L${z}L${P(-12, 36)}L${P(-5.5, 35.9)}L${P(0, 37.7)}L${m}" stroke="#d9713a" stroke-width="3" fill="none" stroke-dasharray="6 4" stroke-linejoin="round"/>
      <path d="M156 186l-3 12 -8 -9zM181 118l6 11h-12z" fill="#c9402f"/>${dot(c)}${dot(b, 4)}${dot(z, 4)}${dot(m)}
      ${ship(186, 90, 0.42)}
      ${tg(65, 180, 'チリ 2がつ 19にち', c[0], c[1], 12)}${tg(82, 126, 'ブラジル', b[0], b[1], 12)}${tg(120, 38, 'アゾレス', z[0], z[1], 12)}${tg(242, 15, 'フランス 8がつ 17にち', m[0], m[1], 12)}${tl(41, 14, '1714ねん', 13)}
      <path d="M0 242H320V272H0Z" fill="#a87a4c"/>${[176, 206, 236, 266, 296].map(x => pot(n, x, 262, 0.5)).join('')}
      ${tl(80, 257, 'いきて いた かぶ 5つ', 12)}`);
  }

  // ---------- めかぶ ----------
  const bloom = (x, y, s, male) => { const st = Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, r = i % 2 ? 46 : 40; return [Math.cos(a), Math.sin(a), r]; }); const ps = Array.from({ length: 70 }, (_, i) => { const r = 3.1 * Math.sqrt(i + 0.5), a = i * 2.39996; return `M${f1(r * Math.cos(a))} ${f1(r * Math.sin(a))}h.1`; }).join('');
    return G(x, y, s, 0, `${[36, 108, 180, 252, 324].map(r => `<path transform="rotate(${r})" d="M-14 -50L0 -96L14 -50Z" fill="#4a8758"/>`).join('')}${[0, 72, 144, 216, 288].map(r => `<g transform="rotate(${r})"><path d="M0 -22C-28 -28 -46 -50 -40 -76C-34 -98 34 -98 40 -76C46 -50 28 -28 0 -22Z" fill="${r > 100 && r < 200 ? '#e9e7dc' : WHITE}"/><path d="M36 -82Q46 -50 0 -22C24 -36 34 -58 36 -82Z" fill="#d8d7ca"/><path d="M0 -36V-62" stroke="#dcdccf" stroke-width="2"/></g>`).join('')}${male ? `<path d="${st.map(([a, b, r]) => `M${f1(a * 26)} ${f1(b * 26)}L${f1(a * r)} ${f1(b * r)}`).join('')}" stroke="#e6dfa8" stroke-width="2.200"/><path d="${st.map(([a, b, r]) => `M${f1(a * r - b * 2)} ${f1(b * r + a * 2)}l${f1(b * 4)} ${f1(-a * 4)}`).join('')}" stroke="#d99a2e" stroke-width="7.500" stroke-linecap="round"/>` : ''}<circle r="${male ? 24 : 31}" fill="#7da84f"/><circle cx="-2" cy="-2" r="${male ? 21 : 28}" fill="#98bf66"/><path d="${ps}" ${male ? 'transform="scale(.8)"' : ''} stroke="#dfe89a" stroke-width="3.400" stroke-linecap="round"/>`); };
  const pollen = a => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#d98a2e"/><circle cx="${x - 1.3}" cy="${y - 1.3}" r="1.600" fill="#f6cf86"/>`).join('');
  {
    const n = 'sbh-female';
    add(n, '320 232', '5つの かぶは めしべ だけで かふんを つくらない「めかぶ」。ほかの いちごの かふんが つかないと みが ならない', `<defs><g id="${n}-l">${lf(-68)}${lf(68)}${lf(0)}</g></defs>
      ${bg(232, '#86ad7c')}<path d="M0 176Q160 158 320 176V232H0Z" fill="#6f9767"/>${U(n, 'l', 20, 190, 1.7, -40)}${U(n, 'l', 158, 200, 1.6, 10)}${U(n, 'l', 306, 186, 1.6, 40)}${U(n, 'l', 164, 52, 1.2, -10)}
      ${bloom(80, 106, 0.76, false)}${bloom(254, 102, 0.62, true)}
      <path d="M212 78Q164 46 122 82" stroke="#e8894e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M110 94L114 74L130 88Z" fill="#d9713a"/>${pollen([[190, 78], [174, 86], [158, 80], [142, 92], [178, 70]])}
      ${tl(72, 19, 'めかぶの はな', 13)}${tl(256, 19, 'ほかの いちご', 13)}${tl(84, 186, 'めしべ だけ。かふんが ない', 11.5)}${tl(256, 186, 'かふんが ある', 11.5)}
      ${cap(204, 28, 'かふんを もらわないと みが ならない', '#e0b96a')}`);
  }

  // ---------- ブレスト ----------
  {
    const n = 'sbh-brest', q = proj(-13.2, 51.8, 13.7, 19.5), g = q([-9.3, 43, -8, 43.7, -1.9, 43.4, 0, 47, 2.5, 51.1, 4, 51.7, 5, 53, 14, 53, 14, 44, 9, 44.4, 7.5, 43.8, 5, 46, 2, 44, 3.1, 42.5, 3.2, 41.8, 2, 41, 0, 39, -9, 39]) + q([-5.7, 50.1, -3.6, 50.2, -2, 50.6, 1.4, 51.2, 1, 52, 1.7, 53, -5, 53, -5, 51.7, -3, 51.4, -5, 50.6]) + q([8.6, 42.4, 9.4, 43, 9.5, 42, 9.2, 41.4]);
    add(n, '320 228', 'チリいちごが しょうばいとして そだったのは、フランスの ブルターニュの ブレストの まわり（プルガステル）だけ', `${defs(n, defF(n))}<defs><clipPath id="${n}-c"><circle cx="54" cy="134" r="46"/></clipPath></defs>
      ${bg(228, '#8fbccd')}${land(g + q(FR))}<path d="${g}" fill="#c3c7a4"/><path d="${q(FR)}" fill="#ecd9a0" stroke="${WHITE}" stroke-width="1.500"/>
      ${wave(16, 60)}${wave(120, 146)}${wave(262, 172)}
      <circle cx="${f1((13.2 - 4.35) * 13.7)}" cy="${f1((51.8 - 48.36) * 19.5)}" r="8" fill="none" stroke="#c9402f" stroke-width="2.500"/><path d="M114 71L86 100" stroke="${WHITE}" stroke-width="3"/>
      <circle cx="54" cy="134" r="49" fill="${WHITE}"/><g clip-path="url(#${n}-c)"><rect y="84" width="110" height="100" fill="#cfe6ec"/><path d="M0 120H110V140H0Z" fill="#6fa6bd"/><path d="M62 124L80 118L110 114V140H54Z" fill="#8fb07c"/><path d="M80 118v-9l8 -5 8 5v8z" fill="#efe6d2"/><path d="M77 109l11 -8 11 8z" fill="#5f7284"/><path d="M0 138Q50 130 110 136V190H0Z" fill="#a87d55"/>${U(n, 'b', 30, 162, 0.7)}${U(n, 'b', 78, 162, 0.7)}${U(n, 'f', 20, 146, 0.5, 8)}${U(n, 'f', 42, 148, 0.5, -8)}${U(n, 'f', 68, 146, 0.5, 8)}${U(n, 'f', 90, 148, 0.5, -8)}</g>
      ${tag(74, 40, 'ブレスト', 121.2, 67.1, 13)}${T(208, 106, 'フランス', 18, '#6b5836', 'middle', 700)}
      ${cap(200, 28, 'しょうばいに なったのは この まわり だけ')}`);
  }

  // ---------- かけあわせ ----------
  {
    const n = 'sbh-hybrid';
    add(n, '320 262', 'チリいちごの はなに、ちかくの バージニアいちごの かふんが ついて、おもいがけず かけあわせの いちごが うまれた。にわしが おおきい みを えらんだ', `${defs(n, defF(n))}
      ${bg(262, '#cfe6ec')}<path d="M0 62Q90 46 180 56T320 50V132H0Z" fill="#a9c79a"/><path d="M0 60h320v12H0z" fill="#d6b98c" opacity=".7"/><path d="M0 116Q160 106 320 116V136H0Z" fill="#a87d55"/>
      ${U(n, 'b', 74, 118, 1.3)}${flo(94, 76, 1.15)}${U(n, 'f', 46, 90, 0.85, 10)}
      ${U(n, 'b', 254, 118, 1)}${flo(238, 82, 0.95)}${U(n, 'f', 274, 98, 0.48, -10)}
      <path d="M222 72Q166 38 122 62" stroke="#e8894e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M108 70L118 52L127 70Z" fill="#d9713a"/>${pollen([[204, 74], [186, 66], [168, 72], [150, 64], [134, 76]])}
      <path d="M0 134H320V262H0Z" fill="#b7cf9c"/><path d="M0 216Q160 204 320 216V262H0Z" fill="#a87d55"/>
      ${arrow(138, 162, 180, 22, '#d9713a', 11)}
      ${french(66, 240, 2.1, '#8a9a6a', '#6d7d50', { arm: `${arm('M-6 -21L-9 -13', '#8a9a6a')}${arm('M6 -21L15 -21', '#6d7d50')}<circle cx="-9.500" cy="-12" r="1.900" fill="#f3cfae"/>` }, `${apron}${U(n, 'f', 21, -33, 0.42)}<circle cx="17" cy="-20.500" r="2.100" fill="#f3cfae"/>`, straw)}
      ${shadow(180, 236, 32, 5)}${U(n, 'f', 180, 168, 1.6)}${U(n, 'f', 132, 208, 0.55, 14)}${U(n, 'f', 256, 208, 0.55, -14)}${U(n, 'f', 282, 210, 0.5, 10)}
      ${tl(74, 17, 'チリいちご', 13)}${tl(254, 17, 'バージニア', 13)}${tl(265, 172, 'いまの いちご', 13)}${tl(236, 248, 'おおきい みを えらんだ', 12)}`);
  }

  // ---------- デュシェーヌ ----------
  {
    const n = 'sbh-duchesne';
    add(n, '320 236', '1766ねん、19さいの デュシェーヌが ほん『いちごの はくぶつし』で、あたらしい いちごは 2つの いちごの かけあわせだと みぬいた', `${defs(n, defF(n))}
      ${bg(236, '#dfe3cf')}<path d="M0 0H26V160H0ZM118 0H126V160H118Z" fill="#cfd5bb"/><path d="M34 18Q72 -4 110 18V120H34Z" fill="#c3a67c"/><path d="M39 22Q72 2 105 22V115H39Z" fill="#cfe6ec"/><path d="M39 84Q72 74 105 84V115H39Z" fill="#a9c79a"/><path d="M52 90l6 -26 6 26zM82 90l6 -26 6 26z" fill="#4a8758"/><path d="M72 8V115M39 60H105" stroke="#c3a67c" stroke-width="3"/>
      ${french(70, 203, 2.3, '#8f83bf', '#6f649f', { hair: '#a8794a', arm: `${arm('M-6 -21L-9 -14', '#8f83bf')}${arm('M6 -21L13 -17', '#6f649f')}<circle cx="15" cy="-16.500" r="2" fill="#f3cfae"/>` }, '', '')}
      <path d="M134 14H304Q314 14 314 24V88Q314 98 304 98H134Q124 98 124 88V24Q124 14 134 14Z" fill="${WHITE}"/><circle cx="112" cy="104" r="6" fill="${WHITE}"/><circle cx="100" cy="114" r="3.500" fill="${WHITE}"/>
      ${U(n, 'f', 150, 32, 0.88)}${U(n, 'f', 200, 40, 0.55)}${U(n, 'f', 270, 30, 1.15)}<path d="M174 53v12M168 59h12" stroke="#d9713a" stroke-width="3.500" stroke-linecap="round"/>${arrow(242, 58, 90, 18, '#d9713a', 8)}<g class="lb">${T(150, 86, 'チリ', 11.5)}${T(202, 86, 'バージニア', 11.5)}${T(270, 92, 'あたらしい', 11.5)}</g>
      <path d="M0 170H320V206H0Z" fill="#b98a63"/><path d="M0 170H320V177H0Z" fill="#d3aa80"/>
      <path d="M138 176L144 118Q176 110 206 122Q236 110 268 118L274 176Q240 168 206 178Q172 168 138 176Z" fill="#7d4c34"/><path d="M144 170L149 116Q178 108 206 120V174Q176 164 144 170Z" fill="#fbf0d4"/><path d="M268 170L263 116Q234 108 206 120V174Q236 164 268 170Z" fill="#eedfba"/>
      <g class="lb">${T(177, 138, 'いちごの', 12, '', 'middle', 700)}${T(177, 155, 'はくぶつし', 11.5, '', 'middle', 700)}</g>${U(n, 'b', 236, 160, 0.52)}${U(n, 'f', 225, 148, 0.34, 8)}${U(n, 'f', 247, 148, 0.34, -8)}
      <path d="M288 170V160H304V170Z" fill="#4b5668"/><path d="M296 160Q300 136 312 126Q312 142 298 160Z" fill="#efe9da"/>
      ${tl(66, 191, 'デュシェーヌ 19さい', 11.5)}${cap(206, 30, '1766ねん、かけあわせだと みぬいた', '#e0b96a', 14)}`);
  }

  // ---------- アナナス ----------
  {
    const n = 'sbh-pineapple';
    const lat = []; for (let i = -5; i < 6; i++) lat.push(`M${i * 14 - 40} -50L${i * 14 + 40} 50M${i * 14 + 40} -50L${i * 14 - 40} 50`);
    add(n, '320 226', 'がくめい アナナッサは パイナップル（アナナス）の こと。かおりや あじ、かたちが にて いたから', `<defs>${defF(n)}<clipPath id="${n}-c"><path d="M0 -46C24 -46 32 -22 30 4C28 30 18 46 0 46S-28 30 -30 4C-32 -22 -24 -46 0 -46Z"/></clipPath></defs>
      ${bg(226, '#d8dfc6')}<path d="M0 0H12V146H0ZM60 0H84V146H60ZM132 0H156V146H132ZM204 0H228V146H204ZM276 0H300V146H276Z" fill="#cfd8ba"/><path d="M0 146H320V226H0Z" fill="#b98a63"/><path d="M0 146H320V154H0Z" fill="#d3aa80"/>
      ${[[34, 66], [142, 66], [192, 66], [290, 66]].map(([x, y], i) => `<path transform="translate(${x} ${y})" d="M0 0C-7 -7 7 -12 0 -20S6 -31 0 -36" stroke="#e0a54a" stroke-width="3.600" fill="none" stroke-linecap="round"/>`).join('')}
      ${shadow(88, 162, 42, 6)}${U(n, 'f', 88, 62, 2.4)}
      ${shadow(238, 166, 42, 6)}<path d="M238 82Q212 78 200 56Q222 60 232 72Q218 52 220 34Q234 46 237 62Q234 42 240 24Q248 44 243 62Q246 46 260 36Q260 54 247 72Q258 60 278 58Q264 80 238 82Z" fill="#5f9f6a"/><path d="M240 24Q248 44 243 62Q246 46 260 36Q260 54 247 72Q258 60 278 58Q264 80 238 82Q244 54 240 24Z" fill="#4a8758"/>
      <g transform="translate(238 122)"><g clip-path="url(#${n}-c)"><rect x="-34" y="-48" width="68" height="96" fill="#dfa640"/><path d="M12 -48H34V48H-4Q24 10 12 -48Z" fill="#bd8128"/><path d="${lat.join('')}" stroke="#a8702a" stroke-width="2" fill="none"/><path d="M-20 -26Q-26 -6 -22 14" stroke="#f4d38a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g></g>
      <path d="M152 108h22M152 118h22" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
      ${tl(88, 180, 'がくめい アナナッサ', 13)}${tl(238, 180, 'アナナス', 13)}
      ${cap(196, 30, 'かおり・あじ・かたちが にて いたから', '#e0b96a', 13.5)}`);
  }

  // ---------- スパイの はなし ----------
  {
    const n = 'sbh-spy';
    add(n, '320 232', 'スパイが もちかえった いちご、と いう はなしは、ほぼ ほんとう。フレジエは ぐんの じょうほうぶで、しょうにんの ふりを して とりでを しらべた', `<defs>${defF(n)}</defs>
      ${bg(232, '#5b6a86')}<path d="M126 20a11 11 0 1 0 8 18a13 13 0 0 1 -8 -18z" fill="#f2e3a8"/><path d="M20 32h.1M52 46h.1M94 30h.1M14 74h.1M146 70h.1" stroke="#f2e3a8" stroke-width="3" stroke-linecap="round"/><path d="M0 142Q80 126 160 142V204H0Z" fill="#445069"/><path d="M0 166Q80 156 160 166V204H0Z" fill="#374259"/>
      ${french(80, 172, 2.3, '#3f4658', '#333949', { arm: `${arm('M6 -21L13 -16', '#4d5569')}` }, `<path d="M-8 -23Q0 -26 8 -23L12 -3Q4 -8 2 -12L-1 -3Q-8 0 -13 -3Z" fill="#7a4454"/><path d="M8 -23L12 -3Q4 -8 2 -12L0 -23Z" fill="#5f3341"/>${U(n, 'f', 18, -29, 0.36)}<circle cx="15" cy="-15.500" r="2.200" fill="#f3cfae"/>`)}
      <rect x="160" width="160" height="204" fill="#e6d6b2"/><path d="M160 150H320V204H160Z" fill="#b98a63"/><path d="M160 150H320V157H160Z" fill="#d3aa80"/>
      ${french(200, 178, 2, '#6a7f98', '#4f6379', { arm: `${arm('M-6 -21L-9 -14', '#6a7f98')}${arm('M6 -21L13 -18', '#4f6379')}<circle cx="15" cy="-17.500" r="2" fill="#f3cfae"/>` })}<path d="M160 150H320V204H160Z" fill="#b98a63"/><path d="M160 150H320V157H160Z" fill="#d3aa80"/>
      <path d="M232 72L308 68L312 146L236 150Z" fill="#c4ad7c"/><path d="M228 68L304 64L308 142L232 146Z" fill="#fbf0d4"/><path d="M243 83L259 85Q268 89 277 85L293 82L291 98Q287 107 292 116L294 129L278 127Q269 123 260 128L245 131L246 115Q250 106 246 98Z" fill="#b9cfd6"/><path d="M250 89L261 91Q268 94 275 91L286 89L284 99Q281 107 285 115L287 122L277 121Q269 117 261 121L252 124L252 114Q256 106 252 99Z" fill="#d9a36a"/><path d="M262 100h13v12h-13z" fill="#f3dcb4"/><path d="M241 78h12M282 74h14M243 134h16M284 131h12" stroke="#8a7458" stroke-width="2" stroke-linecap="round"/><path d="M284 118L306 84" stroke="#8a6449" stroke-width="3" stroke-linecap="round"/>
      <rect x="158" width="4" height="204" fill="${WHITE}"/>
      ${tl(38, 18, 'はなし', 13)}${tl(198, 18, 'きろく', 13)}${tl(80, 188, 'スパイが もちかえった', 12)}${tl(240, 171, 'じょうほうぶの', 12)}${tl(240, 191, 'ぎじゅつしゃ', 12)}
      ${cap(204, 28, 'ほぼ ほんとうの はなし', '#e0b96a', 14)}`);
  }

  // ---------- ひとたち ----------
  {
    const n = 'sbh-people', W = 320 / 3, cells = [
      ['1368ねん', 'にわし', '1200かぶ', '#cfe6ec', '#8fb07c', `<path d="M14 100V44l10 -16 10 16v56zM76 100V44l10 -16 10 16v56z" fill="#d8cbb0"/><path d="M12 46l12 -22 12 22zM74 46l12 -22 12 22z" fill="#71859a"/>${U(n, 'b', 20, 108, 0.42)}${U(n, 'b', 88, 108, 0.42)}`, medieval(53, 110, 1.6)],
      ['1714ねん', 'フレジエ', 'チリから', '#a9cddb', '#6fa6bd', '<path d="M38 80V44M58 80V36M76 80V44M82 80l16 -8" stroke="#7a5638" stroke-width="2"/><path d="M31 48h14q4 13 0 26h-14q4 -13 0 -26zM50 40h17q4 17 0 34h-17q4 -17 0 -34zM70 48h13q4 13 0 26h-13q4 -13 0 -26z" fill="#fffdf8"/><path d="M25 73L28 88Q30 93 36 93H76Q86 92 90 79L80 80H40L37 74Z" fill="#a8744a"/><path d="M27 85Q30 93 36 93H76Q84 92 88 84Q56 90 27 85Z" fill="#7d5434"/>', french(53, 110, 1.6, '#6a7f98', '#4f6379')],
      ['1766ねん', 'デュシェーヌ', 'みぬく', '#dfe3cf', '#b98a63', `<path d="M8 36H34V96H8ZM74 36H100V96H74Z" fill="#a87a4c"/><path d="M11 40h4v22h-4zM17 42h4v20h-4zM24 40h5v22h-5zM12 70h5v22h-5zM20 72h4v20h-4zM77 40h5v22h-5zM85 42h4v20h-4zM92 40h4v22h-4zM79 70h4v22h-4zM87 72h5v20h-5z" fill="#d98a5c"/>`, french(53, 110, 1.6, '#8f83bf', '#6f649f', { hair: '#a8794a', arm: `${arm('M-6 -21L-9 -14', '#8f83bf')}${arm('M6 -21L10 -16', '#6f649f')}` }, `<path d="M7 -22H18V-8H7Z" fill="#a8483c"/><path d="M16 -22H18V-8H16Z" fill="#f3e6c6"/><circle cx="11" cy="-13" r="1.900" fill="#f3cfae"/>`, '')],
      ['1900ねんごろ', 'ふくば', 'ふくば いちご', '#cfe6e2', '#a9b98c', `<path d="M8 100V52L53 22L98 52V100Z" fill="#e6f3f3"/><path d="M8 100V52L53 22L98 52V100M8 52H98M30 38V100M53 22V100M76 38V100M8 76H98" stroke="#8fb0b4" stroke-width="2" fill="none"/>`, suit(53, 110, 1.6) + U(n, 'p', 84, 112, 0.65) + U(n, 'f', 78, 92, 0.28) + U(n, 'f', 90, 92, 0.28)],
      ['1901ねん', 'かわしま', 'いしがき', '#cfe6ec', '#b09a72', `<path d="M0 104L14 40H94L107 104Z" fill="#a9aaa2"/><path d="M12 54H97M8 72H102M4 90H106M34 40L30 54M60 40V54M80 40L84 54M22 54L18 72M48 54V72M74 54L78 72M34 72L30 90M66 72L68 90M90 72L94 90" stroke="#80837c" stroke-width="2.500"/>${U(n, 'b', 20, 74, 0.35)}${U(n, 'b', 88, 74, 0.35)}${U(n, 'f', 14, 68, 0.28)}${U(n, 'f', 94, 68, 0.28)}`, G(53, 110, 1.6, 0, `<path d="M-3 -12V-2M3 -12V-2" stroke="#3f4f68" stroke-width="4"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="#b98a50" stroke-width="2.800" stroke-linecap="round"/>${person(0, 0, 1, { legs: false, top: '#4f6f8c', hair: '#3d3632' })}<path d="M-7 -14H7L7.600 -7H-7.600Z" fill="#4f6f8c"/><path d="M-3 -24L0 -17L3 -24M0 -17V-7" stroke="${WHITE}" stroke-width="1.500" fill="none"/><path d="M-7 -14H7" stroke="#2f3f54" stroke-width="2.200"/><path d="M-14 -35L0 -45L14 -35Q0 -32 -14 -35Z" fill="#e3c57e"/><path d="M0 -45L14 -35Q8 -33.500 4 -33.600Z" fill="#c4a45c"/>`)],
      ['1985・1996', 'とちぎけん', 'ふゆの ひんしゅ', '#dfe9ee', '#c3cdd2', `<path d="M6 70H100V76H6Z" fill="#b5c3ca"/>${U(n, 'p', 22, 70, 0.6)}${U(n, 'p', 85, 70, 0.6)}`, person(53, 110, 1.6, { top: '#f6f3ea', bottom: '#5a5f70', hair: '#4a3a30' }) + G(53, 110, 1.6, 0, `<path d="M-7 -13H-1V-6H-7.600ZM7 -13H1V-6H7.600Z" fill="#f6f3ea"/><path d="M-2 -24L0 -19L2 -24Z" fill="#6a98bd"/><path d="M0 -19V-6" stroke="#cfcabb" stroke-width="1"/>`) + U(n, 'f', 68, 84, 0.42)]];
    const HAIR = 'M-8.700 -30.500C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.700 -30.500C7.600 -34 5 -35.400 1.500 -35.200C-2 -35 -6.600 -34.500 -8.700 -30.500Z', face = person(0, 0, 1).match(/<circle cx="-3" cy="-30.400".*(?=<\/g>)/)[0], body = '<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z"', hand = '<circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>', head = '<circle cy="-31" r="8.400" fill="#f3cfae"/>', feet = shoes;
    // おなじ 部品は 1かいだけ かく（かるく する ため）
    const FX = fruit().replace(/<path d="M-16 6Q[^>]*>/, '').replace(/<path d="M-?\d+ [\d.]+v1[^>]*>/, '<path d="M-8 9v2M4 11v2M-14 16v2M0 19v2M12 17v2M-7 27v2M7 28v2" stroke="#f0cf73" stroke-width="2.600" stroke-linecap="round"/>');
    const leafy = '<path d="M0 0Q-16 -22 -30 -24M0 0Q16 -22 30 -24M0 0V-40" stroke="#7fae72" stroke-width="3.500" fill="none"/><path id="' + n + '-q" d="M0 -22C-14 -28 -16 -46 0 -58C16 -46 14 -28 0 -22Z"/><path d="M0 -22C16 -28 16 -46 0 -58Z" fill="#4a8758"/>' + [-62, 62, -30, 30].map(a => `<use href="#${n}-q" transform="rotate(${a})"${a > 0 ? ' fill="#4a8758"' : ''}/>`).join('');
    const FL = '<path d="M-3.400 -8V-2M3.400 -8V-2" stroke="#f1ece0" stroke-width="3.300"/>' + feet + '<path d="M-5.600 -14H5.600L5.400 -6.500H1L0 -10L-1 -6.500H-5.400Z" fill="#8a7458"/>', FV = `<path d="M-2.600 -23.500H2.600L2.200 -10H-2.200Z" fill="#f0dfb8"/><path d="M0 -18h.1M0 -14.500h.1M0 -11.500h.1" stroke="#b08a4a" stroke-width="1.300" stroke-linecap="round"/><path d="M-3 -24H3L1.500 -18H-1.500Z" fill="${WHITE}"/>`;
    const slim = t => t.split(FL).join(`<use href="#${n}-l"/>`).split(FV).join(`<use href="#${n}-v"/>`).replace(/<circle cy="-31" r="8.400" fill="#f3cfae"\/><path d="M-8.700[^>]*fill="(#\w+)"\/>/g, `<use href="#${n}-h" fill="$1"/>`).split(face).join('').split(body).join(`<use href="#${n}-t"`).split(hand).join(`<use href="#${n}-a"/>`).split(feet).join(`<use href="#${n}-s"/>`).split('<g transform="translate(0 0) scale(1)">').join('<g>');
    const parts = `<defs><g id="${n}-f">${FX}</g><g id="${n}-b" fill="#5f9f6a">${leafy}</g><g id="${n}-p">${pot(n, 0, 0, 1)}</g><g id="${n}-l">${FL}</g><g id="${n}-v">${FV}</g>${body.replace('<path', `<path id="${n}-t"`)}/><g id="${n}-a">${hand}</g><g id="${n}-h">${head}<path d="${HAIR}"/>${face}</g><g id="${n}-s">${feet}</g></defs>`;
    add(n, '320 316', 'いちごを いまの かたちに した ひとたち。1368ねん にわし、1714ねん フレジエ、1766ねん デュシェーヌ、1900ねんごろ ふくば はやと、1901ねん かわしま つねきち、1985・1996ねん とちぎけんの けんきゅうしゃ', `${parts}
      ${cells.map(([y, a, b, c, g, back, p], i) => `<g transform="translate(${f1((i % 3) * W)} ${i < 3 ? 0 : 158})"><rect width="107" height="158" fill="${c}"/><path d="M0 94H107V158H0Z" fill="${g}"/>${slim(back + p)}</g>`).join('')}<path d="M0 118H320V158H0ZM0 276H320V316H0Z" fill="#e8cb95"/><g class="lb"><path d="${cells.map((c, i) => { const w = c[0].length * 7 + 6; return `M${f1((i % 3) * W + W / 2 - w / 2)} ${i < 3 ? 14 : 172}h${w}`; }).join('')}" stroke="${WHITE}" stroke-width="20" stroke-linecap="round"/>${cells.map(([y, a, b], i) => { const Y = i < 3 ? 0 : 158; return `${T(f1((i % 3) * W + W / 2), Y + 134, a, [...a].length > 8 ? 11.5 : 13, '', 'middle', 700)}${T(f1((i % 3) * W + W / 2), Y + 151, b, 12)}${T(f1((i % 3) * W + W / 2), Y + 18, y, 12)}`; }).join('')}</g>
      <path d="M106.700 0V316M213.300 0V316M0 158H320" stroke="${WHITE}" stroke-width="3"/>`);
  }

  // ---------- ながさき ----------
  {
    const n = 'sbh-nagasaki';
    const house = (x, y, w) => `<path d="M${x} ${y - 13}h${w}v13h-${w}z" fill="#efe6d2"/><path d="M${x + 4} ${y - 10}h5v10h-5zM${x + w - 11} ${y - 10}h6v6h-6z" fill="#7a5a42"/><path d="M${x - 4} ${y - 12}L${x + 4} ${y - 22}H${x + w - 4}L${x + w + 4} ${y - 12}Z" fill="#6a7580"/>`;
    add(n, '320 236', 'えどじだいの おわり（1830ねんだいと いわれる）、オランダの ふねで ながさきへ。はじめは みて たのしむ しょくぶつ', `${defs(n, defF(n))}
      ${bg(236, '#d6e6e4')}<path d="M0 84Q40 40 84 60Q124 28 168 62Q214 26 256 52Q290 36 320 54V130H0Z" fill="#9dbb94"/><path d="M0 96Q60 66 120 88Q200 58 320 84V130H0Z" fill="#7fa37a"/>
      ${house(196, 102, 26)}${house(232, 98, 30)}${house(272, 102, 28)}${house(214, 116, 30)}${house(254, 116, 34)}<path d="M186 114H320V126H186Z" fill="#b7ad96"/>
      <path d="M0 116H190L200 122H320V206H0Z" fill="#7fb3c6"/>${wave(140, 138)}${wave(10, 164)}${wave(108, 160)}
      ${ship(80, 142, 1.12, `<path d="M-44 -46H-64V-42H-44Z" fill="#b8402f"/><path d="M-44 -42H-64V-38H-44Z" fill="${WHITE}"/><path d="M-44 -38H-64V-34H-44Z" fill="#3f5f94"/>`)}${wave(24, 152, 110)}
      <path d="M160 206L176 164H320V206Z" fill="#c9b594"/><path d="M160 206L176 164H182L168 206Z" fill="#a08c6c"/><path d="M176 164H320V169H176Z" fill="#dccaaa"/>
      ${kimono(208, 202, 1.75, '#7d8fae', '#62739a', { arm: `${arm('M-6 -21L-8.500 -14', '#7d8fae')}${arm('M6 -21L12 -23', '#62739a')}<circle cx="14" cy="-23.500" r="2" fill="#f3cfae"/>` })}
      ${kimono(298, 202, 1.6, '#c98a7c', '#ab6c60', { hair: '#3d3632' }, '<circle cx="0" cy="-42" r="4.500" fill="#3d3632"/><path d="M-6 -40L6 -44" stroke="#e5b844" stroke-width="1.300"/>', false)}
      <path d="M236 184H272V189H236ZM240 189H244V202H240ZM264 189H268V202H264Z" fill="#8a5c3c"/>${pot(n, 254, 184, 0.95, U(n, 'f', -10, -32, 0.42, 6) + U(n, 'f', 11, -31, 0.42, -6), '#6f8fa8', '#54738c')}
      ${tl(86, 18, 'えどじだいの おわり', 13)}${tl(262, 66, 'ながさき', 13)}${tl(76, 176, 'オランダの ふね', 13)}
      ${cap(206, 30, 'はじめは みて たのしむ しょくぶつ', '#d9b98c', 14)}`);
  }

  // ---------- めいじ ----------
  {
    const n = 'sbh-meiji';
    const sick = (x, y, s) => G(x, y, s, 0, `<path d="M0 0Q-10 -24 -28 -10M0 0Q10 -24 28 -8M0 0Q-2 -26 -12 -26M0 0Q4 -28 14 -24" stroke="#b9a05c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-28 -12Q-40 -8 -38 6Q-26 4 -24 -8ZM28 -10Q40 -6 36 8Q24 4 24 -8Z" fill="#b98f4a"/><path d="M-12 -28Q-26 -26 -24 -14Q-12 -14 -9 -24ZM14 -26Q28 -24 25 -12Q13 -14 11 -23Z" fill="#c9b060"/>`);
    add(n, '320 236', 'めいじじだいに がいこくの ひんしゅが はいり、1900ねんごろ うる ための さいばいが はじまった。アメリカの ひんしゅは きこうに あわなかった', `${defs(n, defF(n))}
      ${bg(236, '#c3cdd2')}<path d="M0 86Q60 66 130 82V206H0Z" fill="#a3b094"/>${cloud(32, 60, 0.8, '#e3e7e6')}${cloud(92, 52, 0.7, '#d7dddd')}<path d="M0 120H130V206H0Z" fill="#9c7a58"/><path d="M0 120H130V127H0Z" fill="#b5946e"/>${sick(34, 158, 0.8)}${sick(94, 156, 0.8)}${sick(64, 184, 0.95)}
      <rect x="130" width="190" height="206" fill="#cfe6ec"/><path d="M130 84Q220 56 320 80V206H130Z" fill="#a9c79a"/>${sun(296, 50, 11)}
      <path d="M150 94v-14l22 -16 22 16v14z" fill="#d6b98c"/><path d="M144 82L158 58H186L200 82Z" fill="#a8895a"/><path d="M172 58H186L200 82H180Z" fill="#8a6d42"/>
      <path d="M130 104H320V206H130Z" fill="#a87d55"/><path d="M130 104H320V110H130ZM130 146H320V152H130Z" fill="#c69c70"/>
      ${[158, 194, 230, 266, 302].map((x, i) => U(n, 'b', x, 128, 0.6) + (i < 4 ? U(n, 'f', x - 9, 118, 0.36, 6) : '') + U(n, 'f', x + 9, 119, 0.36, -6)).join('')}
      ${[168, 200, 288].map(x => U(n, 'b', x, 186, 0.8) + U(n, 'f', x - 13, 172, 0.5, 8) + U(n, 'f', x + 13, 173, 0.5, -8)).join('')}
      ${kimono(240, 198, 1.95, '#5f7f9a', '#48667f', { arm: `${arm('M-6 -21L-10 -14L-5 -12', '#5f7f9a')}${arm('M6 -21L10 -14L5 -12', '#48667f')}` }, `${[-5, 0, 5].map(x => U(n, 'f', x, -17, 0.2)).join('')}<path d="M-10 -13H10L8 -6H-8Z" fill="#c99a5c"/><path d="M3 -13H10L8 -6H3Z" fill="#a67a42"/><path d="M-9 -9.500H9" stroke="#a67a42" stroke-width="1"/><path d="M-14 -35L0 -45L14 -35Q0 -32 -14 -35Z" fill="#e3c57e"/><path d="M0 -45L14 -35Q8 -33.500 4 -33.600Z" fill="#c4a45c"/>`, false)}
      <rect x="128" width="4" height="206" fill="${WHITE}"/>
      ${tl(64, 18, 'めいじの はじめ', 12)}${tl(64, 104, 'アメリカの ひんしゅ', 11.5)}${tl(226, 18, '1900ねんごろ', 13)}
      <path d="M0 206H130V236H0Z" fill="#c9b08c"/><path d="M130 206H320V236H130Z" fill="#e0b96a"/>${T(64, 226, 'あわなかった', 13)}${T(226, 226, 'うる ための はたけ', 14)}<path d="M130 206V236" stroke="${WHITE}" stroke-width="4"/>`);
  }

  // ---------- ふくば ----------
  {
    const n = 'sbh-fukuba';
    add(n, '320 240', 'ふくば はやとが しんじゅくぎょえんで、フランスの ひんしゅ ゼネラル・シャンジーを えらんで そだて、にっぽん はじめての ひんしゅ「ふくば」を つくった', `${defs(n, defF(n))}
      ${bg(240, '#b9d3c6')}<circle cx="40" cy="96" r="34" fill="#7fa886"/><circle cx="96" cy="104" r="28" fill="#92b896"/><circle cx="288" cy="94" r="36" fill="#7fa886"/><circle cx="226" cy="106" r="28" fill="#92b896"/>
      <path d="M0 40L160 -14L320 40V130H0Z" fill="#e8f4f2" opacity=".55"/><path d="M0 40L160 -14L320 40M0 72H320M0 104H320M40 26V140M80 13V140M120 0V140M160 -14V140M200 0V140M240 13V140M280 26V140" stroke="${WHITE}" stroke-width="3" fill="none"/>
      <path d="M0 176H320V210H0Z" fill="#c9bfa4"/>
      ${suit(160, 202, 2.5, { arm: `${arm('M-6 -21L-14 -18', '#4d5a6b')}${arm('M6 -21L14 -18', '#4d5a6b')}<circle cx="-16" cy="-17.500" r="2" fill="#f3cfae"/><circle cx="16" cy="-17.500" r="2" fill="#f3cfae"/>` })}
      <path d="M0 158H122V168H0ZM198 158H320V168H198Z" fill="#c99a68"/><path d="M0 164H122V168H0ZM198 164H320V168H198ZM10 168H18V206H10ZM104 168H112V206H104ZM208 168H216V206H208ZM302 168H310V206H302Z" fill="#a07448"/>
      ${pot(n, 30, 158, 1, U(n, 'f', -9, -32, 0.36, 6))}${pot(n, 82, 158, 1, U(n, 'f', 10, -32, 0.36, -6))}
      ${pot(n, 238, 158, 1.1, U(n, 'f', -12, -36, 0.6, 6) + U(n, 'f', 10, -36, 0.6, -6))}${pot(n, 288, 158, 1.1, U(n, 'f', -10, -36, 0.6, 6) + U(n, 'f', 12, -36, 0.6, -6))}
      ${arrow(202, 128, 90, 12, '#d9713a', 8)}${arrow(134, 128, 90, 12, '#d9713a', 8)}
      ${tl(67, 60, 'フランスの ひんしゅ', 11.5)}${tl(67, 82, 'シャンジー', 12)}${tl(262, 82, '「ふくば」', 13)}${tl(160, 20, 'しんじゅくぎょえん', 13)}${tl(62, 187, 'えらんで そだてる', 11.5)}${tl(257, 187, 'にっぽん はじめて', 11.5)}
      ${cap(210, 30, '1900ねんごろ（しりょうで ちがう）', '#e0b96a', 14)}`);
  }

  // ---------- ぎょえんから ぜんこくへ ----------
  {
    const n = 'sbh-goen';
    const kid = (x, y, name) => `${U(n, 'b', x, y, 0.66)}${U(n, 'f', x - 12, y - 14, 0.46, 8)}${U(n, 'f', x + 12, y - 14, 0.46, -8)}${tl(x, y + 13, name, 12)}`;
    add(n, '320 246', 'ふくばは はじめ こうしつに さしあげる いちごで そとに だされなかった。たいしょうじだいに ぜんこくへ。とちおとめや あまおうも ふくばを もとに うまれた', `${defs(n, defF(n))}
      ${bg(246, '#c5dcc8')}<path d="M0 60Q60 40 124 58V214H0Z" fill="#7fa886"/><path d="M8 150V74L62 40L116 74V150Z" fill="#e8f4f2"/><path d="M8 150V74L62 40L116 74V150M8 74H116M35 57V150M62 40V150M89 57V150M8 112H116" stroke="#9fbcb8" stroke-width="2.500" fill="none"/><path d="M0 150H124V214H0Z" fill="#a9b98c"/>
      <path d="M16 146H108V152H16Z" fill="#8f3a30"/><path d="M22 152H102L96 168H28Z" fill="#a8483c"/><path d="M80 152H102L96 168H78Z" fill="#84332a"/>${U(n, 'f', 40, 116, 0.86, 6)}${U(n, 'f', 84, 116, 0.86, -6)}${U(n, 'f', 62, 112, 1)}
      <rect x="124" width="196" height="214" fill="#cfe6ec"/><path d="M124 54Q220 34 320 52V214H124Z" fill="#a9c79a"/><path d="M124 76H320V214H124Z" fill="#a87d55"/><path d="M124 76H320V82H124ZM124 144H320V150H124Z" fill="#c69c70"/>
      ${kid(190, 114, 'とちおとめ')}${kid(276, 114, 'あまおう')}${kid(190, 180, 'にょほう')}${kid(276, 180, 'とよのか')}
      <path d="M112 132H140M140 98V166M140 98H150M140 166H150" stroke="#e8894e" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M160 98L148 90V106ZM160 166L148 158V174Z" fill="#d9713a"/>
      <path d="M124 0V120M124 144V214" stroke="${WHITE}" stroke-width="4"/>
      ${tl(62, 20, 'ふくば', 14)}${tl(222, 20, 'たいしょうじだいに ぜんこくへ', 12)}
      <path d="M0 214H124V246H0Z" fill="#d9b98c"/><path d="M124 214H320V246H124Z" fill="#e0b96a"/>${T(62, 227, 'はじめは', 12)}${T(62, 242, 'そとに ださない', 12)}${T(222, 235, 'ふくばを もとに うまれた', 13)}`);
  }

  // ---------- いしがき いちご ----------
  {
    const n = 'sbh-ishigaki';
    const cs = ['#b9bab0', '#a9aca4', '#c4c3b6', '#9fa39c'], sg = [[], [], [], []];
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) sg[(i * 3 + j) % 4].push([129 - j * 9 + i * 38 + (j % 2) * 17, 44 + j * 25]);
    const st = sg.map((a, i) => `<path d="${a.map(([x, y]) => `M${x} ${y}h19`).join('')}" stroke="${cs[i]}" stroke-width="20" stroke-linecap="round"/>`).join('') + `<path d="${sg.flat().map(([x, y]) => `M${x} ${y + 7.5}h19`).join('')}" stroke="#858981" stroke-width="3" stroke-linecap="round"/>`;
    const w = (x, y) => U(n, 'b', x, y, 0.55, -8) + U(n, 'f', x - 11, y - 6, 0.46, 8) + U(n, 'f', x + 7, y - 2, 0.46, -4);
    add(n, '320 236', 'くのうの いしがき いちご。いしがきの すきまに ついた かぶが、はたけの かぶより はやく みを つけた。1901ねんに いしがきの あいだに うえて ひろまった', `${defs(n, defF(n))}
      ${bg(236, '#cfe6ec')}${sun(34, 56, 12)}<path d="M0 104H130V136H0Z" fill="#7fb3c6"/>${wave(8, 116)}${wave(48, 124)}<path d="M122 34Q220 -2 320 14V60H110Z" fill="#8fb07c"/>
      <path d="M118 30H320V190H60Z" fill="#7d7566"/><g>${st}</g>
      ${w(160, 82)}${w(212, 82)}${w(264, 82)}${w(302, 107)}${w(186, 132)}${w(238, 132)}${w(290, 157)}
      <path d="M0 134H84L66 190H320V206H0Z" fill="#a87d55"/><path d="M0 134H84L82 140H0Z" fill="#c69c70"/><path d="M0 184H320V206H0Z" fill="#96704a"/>
      ${U(n, 'b', 20, 166, 0.55)}${U(n, 'b', 54, 166, 0.55)}${U(n, 'b', 26, 196, 0.62)}${U(n, 'b', 68, 198, 0.62)}${flo(33, 180, 0.45)}${flo(60, 182, 0.45)}${flo(26, 154, 0.4)}
      ${G(132, 202, 1.85, 0, `<path d="M-3 -12V-2M3 -12V-2" stroke="#3f4f68" stroke-width="4"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="#b98a50" stroke-width="2.800" stroke-linecap="round"/>${person(0, 0, 1, { legs: false, top: '#4f6f8c', hair: '#3d3632', arm: `${arm('M-6 -21L-9 -14', '#4f6f8c')}${arm('M6 -21L14 -25', '#4f6f8c')}<circle cx="-9.300" cy="-12.500" r="1.900" fill="#f3cfae"/><circle cx="16" cy="-25.800" r="1.900" fill="#f3cfae"/>` })}<path d="M-7 -14H7L7.600 -7H-7.600Z" fill="#4f6f8c"/><path d="M-3 -24L0 -17L3 -24M0 -17V-7" stroke="${WHITE}" stroke-width="1.500" fill="none"/><path d="M-7 -14H7" stroke="#2f3f54" stroke-width="2.200"/><path d="M-14 -35L0 -45L14 -35Q0 -32 -14 -35Z" fill="#e3c57e"/><path d="M0 -45L14 -35Q8 -33.500 4 -33.600Z" fill="#c4a45c"/>`)}
      ${tl(48, 18, '1901ねん', 14)}${tag(228, 20, 'いしがきの すきま', 188, 82, 13)}${tl(36, 118, 'はたけ', 13)}
      ${cap(206, 30, 'いしがきは はたけより はやく みが なった', '#d9b98c')}`);
  }

  // ---------- とちぎ 1968 ----------
  {
    const n = 'sbh-tochigi1968';
    const cr = (x, y) => `${[7, 19, 31].map(a => U(n, 'f', x + a, y - 7, 0.36)).join('')}<path d="M${x} ${y}h38v15h-38z" fill="#cfa070"/><path d="M${x + 30} ${y}h8v15h-8zM${x} ${y + 6}h38v2h-38z" fill="#a87a4c"/>`;
    add(n, '320 236', 'とちぎけんでは 1955ねんごろから ほんかくてきに つくりはじめ、1968ねんに 1まん3300トンで はじめて にっぽんいちに なった', `${defs(n, defF(n))}
      ${bg(236, '#cfe6ec')}${cloud(92, 40, 0.8)}<path d="M0 98L44 58L76 84L114 46L158 90L206 62L250 92L292 68L320 88V140H0Z" fill="#a9bfb9"/><path d="M0 116Q160 96 320 110V206H0Z" fill="#a9c79a"/>
      <path d="M0 146Q60 138 118 144L104 206H0Z" fill="#a87d55"/><path d="M0 146Q60 138 118 144L116 151Q60 145 0 153Z" fill="#c69c70"/>${U(n, 'b', 26, 168, 0.55)}${U(n, 'b', 62, 168, 0.55)}${U(n, 'b', 40, 194, 0.7)}${U(n, 'b', 84, 194, 0.65)}${U(n, 'f', 31, 182, 0.36, 6)}${U(n, 'f', 74, 184, 0.36, -4)}
      ${person(116, 200, 1.35, { top: '#6a98bd', bottom: '#5a5f70' })}${G(116, 200, 1.35, 0, straw)}
      <path d="M150 206L164 150H320V206Z" fill="#c9b594"/><path d="M164 150H320V155H164Z" fill="#dccaaa"/>${shadow(238, 198, 78, 5)}
      ${[[242, 106], [222, 126], [262, 126], [202, 146], [242, 146], [282, 146], [182, 166], [222, 166], [262, 166]].map(([x, y]) => cr(x - 20 + 0, y + 16)).join('')}
      <path d="M212 76L204 104L216 98L222 108L226 78ZM232 76L240 104L228 98L222 108L218 78Z" fill="#c9503f"/><circle cx="222" cy="66" r="21" fill="#d9a53a"/><circle cx="222" cy="66" r="17" fill="#f2d376"/><g class="lb">${T(222, 73.500, '1', 21, '#8a5a1e', 'middle', 700)}</g>
      <path d="M118 112Q140 92 158 92" stroke="#e8894e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M172 92L157 83V101Z" fill="#d9713a"/>
      ${tl(66, 114, '1955ねんごろから', 12)}${tl(142, 66, '1968ねん', 14)}${tl(222, 26, 'はじめて にっぽんいち', 13)}
      ${cap(206, 30, '1968ねん 1まん3300トン', '#e0b96a', 15)}`);
  }

  // ---------- ビニール ----------
  {
    const n = 'sbh-vinyl';
    add(n, '320 240', 'しょうわ 30ねんだいに ビニールの トンネルで はやく そだてる さいばいが ふえた。1960ねんだいまで 5〜6がつだった いちごが、ねんまつに とれるように', `${defs(n, defF(n))}
      ${bg(240, '#c9d6e2')}<path d="M0 84L50 40L90 74L140 34L190 80L250 44L320 84V120H0Z" fill="#9fb2c2"/><path d="M50 40L66 54L52 52L38 55ZM140 34L158 50L142 47L124 50ZM250 44L268 54L252 54L234 57Z" fill="${WHITE}"/><path d="M0 104Q160 88 320 104V210H0Z" fill="#e6edf0"/>
      <path d="M0 210L30 150H140L160 210Z" fill="#a87d55"/>
      ${[[52, 172, 0.5], [82, 172, 0.5], [112, 172, 0.5]].map(([x, y, s]) => U(n, 'b', x, y, s)).join('')}${[[48, 196, 0.62], [84, 198, 0.62], [120, 196, 0.62]].map(([x, y, s]) => U(n, 'b', x, y, s) + U(n, 'f', x - 9, y - 11, 0.4, 6) + U(n, 'f', x + 10, y - 11, 0.4, -6)).join('')}
      <path d="M12 206Q14 134 46 130H120Q150 134 154 206Q130 210 84 210T12 206Z" fill="#eef8fa" opacity=".42"/><path d="M12 206Q18 140 84 140T154 206M24 178Q32 134 84 134T142 178M34 158Q46 129 84 129T132 158" stroke="${WHITE}" stroke-width="3" fill="none"/><path d="M30 168Q38 146 58 143" stroke="${WHITE}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/>
      <path d="M172 210V122Q176 84 240 80Q304 84 308 122V210Z" fill="#eef6f3"/><path d="M172 180H308V210H172Z" fill="#a87d55"/><path d="M172 176H308V182H172Z" fill="#8a6038"/>
      ${[204, 277].map(x => U(n, 'b', x, 178, 0.64) + U(n, 'f', x - 11, 164, 0.45, 6) + U(n, 'f', x + 11, 164, 0.45, -6)).join('')}
      ${person(241, 206, 1.6, { top: '#c9634e', bottom: '#4f6f8c', long: true, arm: `${arm('M-6 -21L-10 -14L-5 -12', '#c9634e')}${arm('M6 -21L10 -14L5 -12', '#c9634e')}` })}${[232, 241, 250].map(x => U(n, 'f', x, 178, 0.32)).join('')}<path d="M226 185H256L253 197H229Z" fill="#c99a5c"/><path d="M246 185H256L253 197H246Z" fill="#a67a42"/>
      <path d="M172 210V122Q176 84 240 80Q304 84 308 122V210M172 122H308M206 87V122M240 80V122M274 87V122" stroke="#8fa9b2" stroke-width="3" fill="none"/>
      <path d="M16 30h.1M70 22h.1M104 54h.1M24 74h.1M164 62h.1M196 50h.1M300 40h.1M312 74h.1M160 112h.1M12 122h.1" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
      ${tl(84, 112, 'ビニールの トンネル', 13)}${tl(240, 107, 'おんしつ', 13)}${tl(76, 18, 'むかしは 5〜6がつ', 13)}${arrow(182, 18, 90, 20, '#d9713a', 8)}${tl(248, 18, 'ねんまつに とれる', 13)}
      ${cap(210, 30, 'ふゆにも とれるように なった', '#e0b96a', 14)}`);
  }

  // ---------- ひんしゅの うつりかわり ----------
  {
    const n = 'sbh-varieties', v = [['1960ねん', 'ほうこうわせ'], ['1985ねん', 'にょほう'], ['1996ねん', 'とちおとめ'], ['2014ねん', 'スカイベリー']];
    add(n, '320 236', 'ひんしゅの うつりかわり。ほうこうわせ（1960ねん）、にょほう（1985ねん）、とちおとめ（1996ねん）、スカイベリー（2014ねん）。クリスマスケーキに まにあう ように', `${defs(n, defF(n))}
      ${bg(236, '#d9e3e6')}<path d="M0 0H320V72H0Z" fill="#4f6a80"/><path d="M0 60Q80 44 160 58T320 52V76H0Z" fill="#dfe8ec"/><path d="M18 18h.1M52 36h.1M86 14h.1M108 44h.1M212 40h.1M238 16h.1M276 36h.1M304 14h.1" stroke="${WHITE}" stroke-width="4.500" stroke-linecap="round"/><path d="M34 60l14 -34 14 34zM262 58l13 -32 13 32z" fill="#5f8f78"/><path d="M48 26l14 34H50zM275 26l13 32H277z" fill="#47705d"/>
      <path d="M0 74H320V80H0Z" fill="${WHITE}"/>
      ${shadow(160, 78, 46, 5)}<path d="M120 46H200V74Q160 84 120 74Z" fill="${WHITE}"/><path d="M180 46H200V74Q190 77 180 78Z" fill="#dcd6c8"/><path d="M120 58H200V64H120Z" fill="#e59a8c"/><ellipse cx="160" cy="46" rx="40" ry="8" fill="#f3efe4"/>${[132, 146, 160, 174, 188].map((x, i) => U(n, 'f', x, 24 + (i % 2) * 3, 0.52)).join('')}
      <path d="M0 80H320V166H0Z" fill="#a9c79a"/><path d="M0 146H320V166H0Z" fill="#a87d55"/><path d="M0 146H320V151H0Z" fill="#c69c70"/>
      ${v.map(([y, a], i) => `${U(n, 'b', 40 + i * 80, 150, 0.95)}${U(n, 'f', 27 + i * 80, 122, 0.62, 8)}${U(n, 'f', 54 + i * 80, 124, 0.62, -8)}`).join('')}
      <path d="M0 166H320V206H0Z" fill="#e8d2a8"/><path d="M80 166V206M160 166V206M240 166V206" stroke="${WHITE}" stroke-width="2.500"/>${v.map(([y, a], i) => `<g class="lb">${T(40 + i * 80, 182, y, 13, '#a83c2e', 'middle', 700)}${T(40 + i * 80, 199, a, 11.8)}</g>`).join('')}
      ${[80, 160, 240].map(x => `<path d="M${x - 4} 90L${x + 5} 98L${x - 4} 106Z" fill="#d9713a"/>`).join('')}
      ${cap(206, 30, 'クリスマスに まにあう ひんしゅへ', '#e0b96a', 14)}`);
  }

  // ---------- みてみよう：ひんしゅ ----------
  {
    const n = 'sbh-look-variety';
    add(n, '320 236', 'みてみよう。いちごの パックで ひんしゅの なまえを みて、なんしゅるい あるか かぞえる', `<defs>${defF(n)}</defs>
      ${bg(236, '#e6ded0')}<path d="M0 0H320V20H0Z" fill="#c9634e"/><path d="M0 20q10 13 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0z" fill="${WHITE}"/>
      <path d="M0 118H320V130H0Z" fill="#c99a68"/><path d="M0 126H320V132H0Z" fill="#a07448"/><path d="M0 132H320V206H0Z" fill="#d8c8aa"/>
      ${pack(n, 56, 116, 1.08, 'とちおとめ')}${pack(n, 160, 116, 1.08, 'あまおう')}${pack(n, 264, 116, 1.08, '？')}
      ${G(66, 226, 2.1, 0, person(0, 0, 1, { top: '#6a98bd', arm: `${arm('M-6 -21L-9 -14', '#6a98bd')}${arm('M6 -21L13 -28', '#6a98bd')}<path d="M13.500 -29L16 -33" stroke="#f3cfae" stroke-width="2.200" stroke-linecap="round"/><circle cx="13.500" cy="-29" r="2.200" fill="#f3cfae"/>` }))}
      ${say(204, 168, 'なんしゅるい あるかな？', 204, 170, 13)}
      <path class="lb" d="M126 160L106 172L126 175Z" fill="${WHITE}"/>${cap(206, 30, 'なまえを みて かぞえよう', '#e0b96a', 14)}`);
  }

  // ---------- みてみよう：ケーキと はる ----------
  {
    const n = 'sbh-look-cake';
    add(n, '320 230', 'みてみよう。クリスマスケーキの いちごと、はるの おみせの いちご。1960ねんだいまでは いちごは はるから はつなつの くだもの', `<defs>${defF(n)}</defs>
      ${bg(230, '#ead9c4')}<rect x="20" y="36" width="58" height="64" fill="${WHITE}"/><rect x="24" y="40" width="50" height="56" fill="#4f6a80"/><path d="M24 84Q48 74 74 84V96H24Z" fill="#dfe8ec"/><path d="M34 52h.1M58 48h.1M44 66h.1M66 68h.1M32 76h.1" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><path d="M49 40V96M24 66H74" stroke="${WHITE}" stroke-width="3"/>
      <path d="M124 48l26 58h-52z" fill="#5f8f78"/><path d="M124 48l26 58h-22z" fill="#47705d"/><path d="M124 40l3 6 6 1 -4 4 1 6 -6 -3 -6 3 1 -6 -4 -4 6 -1z" fill="#e5b844"/><path d="M116 78h.1M130 90h.1M112 96h.1M126 68h.1" stroke="#d2503f" stroke-width="6" stroke-linecap="round"/>
      <path d="M0 152H160V200H0Z" fill="#a8483c"/><path d="M0 152H160V159H0Z" fill="#c4685a"/>
      ${shadow(80, 172, 60, 7)}<ellipse cx="80" cy="168" rx="60" ry="9" fill="${WHITE}"/><path d="M34 122H126V162Q80 174 34 162Z" fill="#fdf7ea"/><path d="M104 122H126V162Q116 165 104 167Z" fill="#dfd6c2"/><path d="M34 140Q80 148 126 140V146Q80 154 34 146Z" fill="#e59a8c"/><ellipse cx="80" cy="122" rx="46" ry="9" fill="#f3ecdc"/>${[46, 63, 80, 97, 114].map((x, i) => U(n, 'f', x, 96 + (i % 2) * 4, 0.62)).join('')}
      <rect x="160" width="160" height="200" fill="#cfe6ec"/><path d="M160 86Q240 70 320 86V200H160Z" fill="#a9c79a"/><path d="M296 108Q300 66 288 40" stroke="#8a6449" stroke-width="7" fill="none"/>${[[270, 48, 17], [296, 40, 18], [312, 58, 17], [286, 62, 15]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? '#e6aebc' : '#f2c9d2'}"/>`).join('')}<path d="M256 82l4 2 -3 3zM280 92l4 2 -3 3zM306 98l4 1 -2 4z" fill="#f2c9d2"/>
      <path d="M172 96H178V160H172ZM252 96H258V160H252Z" fill="#a07448"/><path d="M170 76H266L274 100H164Z" fill="#6f9f7f"/><path d="M188 76H206L202 100H182ZM224 76H244L250 100H222Z" fill="${WHITE}"/><path d="M164 100H274" stroke="#4f7d5f" stroke-width="3"/>
      ${pack(n, 196, 152, 0.6)}${pack(n, 244, 152, 0.6)}${person(292, 184, 1.45, { top: '#e5b844', long: true })}<path d="M166 152H268V186H166Z" fill="#c99a68"/><path d="M166 152H268V158H166Z" fill="#ddb78b"/>
      <rect x="158" width="4" height="200" fill="${WHITE}"/>
      ${tl(80, 19, 'ふゆの ケーキ', 13)}${tl(214, 19, 'はるの おみせ', 13)}
      ${cap(200, 30, '1960ねんだいまで はる〜はつなつの くだもの', '#e0b96a')}`);
  }

  // ---------- いちびこ ----------
  {
    const n = 'sbw-ichibiko', k = [['伊', 'い'], ['致', 'ち'], ['寐', 'び'], ['姑', 'こ']];
    add(n, '320 236', '720ねんの『にほんしょき』に「いちびこ」と よみが ついて いる。「いちご」の ふるい よびな', `<defs>${defF(n)}</defs>
      ${bg(236, '#e3d2ae')}<path d="M0 0H320V16H0Z" fill="#a8623f"/><path d="M0 12H320V16H0Z" fill="#854a2e"/><path d="M196 16H308V122H196Z" fill="#cfe3dc"/><path d="M196 96Q240 66 280 86T308 82V122H196Z" fill="#9dbb84"/><path d="M190 16H198V206H190ZM306 16H314V206H306Z" fill="#a8623f"/><path d="M195 16H198V206H195ZM311 16H314V206H311Z" fill="#854a2e"/><path d="M198 116H306V122H198Z" fill="#a8623f"/>
      <path d="M0 170H320V206H0Z" fill="#c39a66"/><path d="M0 170H320V176H0Z" fill="#d8b482"/>
      ${G(252, 202, 2.5, 0, `<path d="M-7 -22H7Q16 -12 17 -1H-17Q-16 -12 -7 -22Z" fill="#8a4a5a"/><path d="M7 -22Q16 -12 17 -1H6Q8 -12 2 -22Z" fill="#6d3646"/>${person(0, 0, 1, { legs: false, top: '#8a4a5a', hair: '#3d3632', arm: '<path d="M0 0" />' })}<path d="M-12 -20Q-18 -10 -14 -8Q-6 -8 -4 -14ZM10 -20Q18 -10 13 -8Q6 -8 4 -14Z" fill="#a05c6c"/><path d="M-4 -24L0 -19L4 -24" stroke="#f3ecdc" stroke-width="1.800" fill="none"/><path d="M-8.500 -35Q0 -39 8.500 -35L7.500 -41Q0 -44 -7.500 -41Z" fill="#33302e"/><path d="M-4 -42Q-4 -49 0 -49T4 -42Z" fill="#33302e"/><circle cx="-13" cy="-8.500" r="1.900" fill="#f3cfae"/><path d="M-13 -5L-15 -17" stroke="#7a5638" stroke-width="1.300" stroke-linecap="round"/>`)}
      <path d="M204 182H308V190H204Z" fill="#7a5038"/><path d="M210 190H217V204H210ZM295 190H302V204H295Z" fill="#5f3c28"/><path d="M262 182v-5h16v5z" fill="#4a4f52"/><path d="M206 180H248V183H206Z" fill="#fbf0d4"/>
      <path d="M22 34H168V160H22Z" fill="#f6e7c0"/><path d="M150 34H168V160H150Z" fill="#e6d2a0"/><path d="M36 48V146M52 48V146M148 48V134" stroke="#cdb684" stroke-width="3" stroke-dasharray="9 4"/>
      <path d="M12 28H24V166H12ZM166 28H178V166H166Z" fill="#8f5a3c"/><path d="M19 28H24V166H19ZM173 28H178V166H173Z" fill="#6d4028"/>
      <g class="lb">${k.map(([a, b], i) => T(88, 64 + i * 27, a, 23, '', 'middle', 700) + T(122, 63 + i * 27, b, 19, '#a83c2e', 'middle', 700)).join('')}</g>
      ${tl(94, 188, 'にほんしょき（720ねん）', 13)}
      ${U(n, 'f', 222, 32, 0.72, -8)}${tl(270, 48, 'いちご', 14)}
      ${cap(206, 30, '「いちびこ」は いちごの ふるい よびな', '#d9b98c', 13.5)}`);
  }

})();
