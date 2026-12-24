// 場面の図 food75：いちごの ことば（sbw）と たまごの きほん（eb）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, person, add } = window.AHA_SCENE;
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
  const tl = (x, y, s, size = 12) => { const w = f1([...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /\d/.test(c) ? 0.62 : 1), 0) * size + 16); return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(x, f1(y + size * 0.36), s, size)}</g>`; };
  const arm = (d, c) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" fill="none"/>`;
  const tg = (x, y, s, tx, ty, size = 12) => `<g class="lb"><path d="M${x} ${y}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/></g>${tl(x, y, s, size)}`;
  const sail = (x, y, w, h) => `<path d="M${x - w} ${y}H${x + w}Q${x + w + 5} ${y + h / 2} ${x + w} ${y + h}H${x - w}Q${x - w + 5} ${y + h / 2} ${x - w} ${y}Z" fill="${WHITE}"/><path d="M${x + w * 0.35} ${y}H${x + w}Q${x + w + 5} ${y + h / 2} ${x + w} ${y + h}H${x + w * 0.35}Q${x + w * 0.35 + 5} ${y + h / 2} ${x + w * 0.35} ${y}Z" fill="#dfd9c8"/>`;
  const ship = (x, y, s, flag = '', flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-28 -14V-62M2 -12V-76M31 -12V-64M44 -14L68 -26M-44 -20V-44" stroke="#7a5638" stroke-width="2.600" stroke-linecap="round"/>${flag}<path d="M34 -60L65 -25L36 -20Z" fill="#eee8d8"/>${sail(-28, -56, 9, 13)}${sail(-28, -40, 11, 17)}${sail(2, -70, 10, 15)}${sail(2, -52, 14, 28)}${sail(31, -58, 9, 13)}${sail(31, -42, 11, 20)}<path d="M-50 -24L-46 0Q-44 7 -34 7H34Q46 4 54 -16L40 -13H-28L-32 -20Z" fill="#a8744a"/><path d="M-47 -5L-46 0Q-44 7 -34 7H34Q44 5 50 -6Q0 2 -47 -5Z" fill="#7d5434"/><path d="M-46 -14Q0 -6 50 -11" stroke="#e5c27a" stroke-width="2" fill="none"/></g>`;
  const wave = (x, y, w = 26) => `<path d="M${x} ${y}q${w / 4} -4 ${w / 2} 0t${w / 2} 0" stroke="#e6f3f6" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const cap = (y, h, s, c = '#e0b96a', size = 13) => `<rect y="${y}" width="320" height="${h}" fill="${c}"/>${T(160, y + h / 2 + size * 0.36, s, size)}`;
  const pot = (n, x, y, s, f = '', c = '#c07a50', d = '#9c5c38') => G(x, y, s, 0, `${U(n, 'b', 0, -20, 0.72)}${f}<path d="M-15 -20H15L11 0H-11Z" fill="${c}"/><path d="M6 -20H15L11 0H4Z" fill="${d}"/><path d="M-17 -24H17V-18H-17Z" fill="${c}"/><path d="M7 -24H17V-18H7Z" fill="${d}"/>`);
  // キイチゴ：つぶの あつまり。(0, 0) が へたの ところ、たかさ 約 40
  const kii = `<path d="M-13 4Q0 -5 13 4Q15 20 0 34Q-15 20 -13 4Z" fill="#a8432c"/>${[[-10, 7], [0, 5], [10, 7], [-13, 15], [-4.500, 14], [4.500, 14], [13, 15], [-9, 23], [0, 23], [9, 23], [-4.500, 31], [4.500, 31]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="5.300" fill="${a > 6 || b > 30 ? '#c4543a' : '#de7350'}"/><circle cx="${a - 1.600}" cy="${b - 1.800}" r="1.500" fill="#f3b196"/>`).join('')}<path d="M-1 -9H1.500L1 0L13 -2L6 4L3 9L0 4L-4 9L-6 4L-13 -1L-1 0Z" fill="#5f9f6a"/>`;
  // ヘビイチゴ：まるい あかい み、つぶも あかい、うしろに おおきな がく
  const hebi = `<path d="M0 -8L5 1L17 -2L12 8L20 15L-20 15L-12 8L-17 -2L-5 1Z" fill="#5f9f6a"/><circle cy="16" r="14" fill="#cf4238"/><path d="M8 4.500A14 14 0 0 1 -6 28.700Q12 24 8 4.500Z" fill="#a8302b"/><path d="${[[-7, 8], [0, 6], [7, 9], [-10, 15], [-3, 14], [4, 15], [11, 17], [-7, 22], [0, 22], [7, 23], [0, 28]].map(([a, b]) => `M${a} ${b}h.1`).join('')}" stroke="#f08a78" stroke-width="3" stroke-linecap="round"/><path d="M-1 -8Q-2 -2 -7 1Q0 5 7 1Q2 -2 1 -8Z" fill="#4a8758"/>`;
  const defK = n => `<g id="${n}-k">${kii}</g><g id="${n}-h">${hebi}</g>`;
  const book = (x, y, w, h, c, d) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.500" fill="${c}"/><path d="M${x + w - 6} ${y}h6v${h}h-6z" fill="${d}"/><path d="M${x + 4} ${y + 1}v${h - 2}" stroke="#f3ecdc" stroke-width="1.300" stroke-dasharray="4 3"/>`;

  // ---------- わみょうしょう：3つの ほん ----------
  {
    const n = 'sbw-wamyosho', k = [['にほんしょき', '伊致寐姑', 'いちびこ'], ['しんせんじきょう', '一比古', 'いちびこ'], ['わみょうしょう', '伊知古', 'いちご']];
    add(n, '320 226', '「いちびこ」から「いちご」へ。しんせんじきょうでは「いちびこ」、わみょうるいじゅしょうでは「いちご」と かかれて いる', `<defs>${defF(n)}</defs>
      ${bg(226, '#d8c39a')}<path d="M0 0H320V12H0Z" fill="#8f5a3c"/><path d="M106 12V150M213 12V150" stroke="#c4ab7c" stroke-width="3"/><path d="M0 146H320V226H0Z" fill="#a9b07a"/><path d="M0 146H320V150H0ZM0 192H320V196H0Z" fill="#5f6f4c"/>
      ${k.map(([a, b, c], i) => { const x = 54 + i * 106; return `${shadow(x, 161, 42, 5)}<path d="M${x - 33} 38H${x + 33}V152H${x - 33}Z" fill="#f6e7c0"/><path d="M${x + 24} 38H${x + 33}V152H${x + 24}Z" fill="#e2cc98"/><path d="M${x - 24} 50V140M${x - 15} 50V${128 - i * 12}" stroke="#cdb684" stroke-width="2.600" stroke-dasharray="7 4"/><path d="M${x - 38} 32H${x + 38}V41H${x - 38}ZM${x - 38} 150H${x + 38}V159H${x - 38}Z" fill="#a8623f"/><path d="M${x - 38} 38H${x + 38}V41H${x - 38}ZM${x - 38} 156H${x + 38}V159H${x - 38}Z" fill="#7a432b"/><g class="lb">${[...b].map((q, j) => T(x + 5, 67 + j * 24, q, 21, '', 'middle', 700)).join('')}</g><g class="lb">${T(x, 27, a, 12, '', 'middle', 700)}</g>${tl(x, 178, c, 15)}`; }).join('')}
      <path d="M103 88L112 95L103 102ZM209 88L218 95L209 102Z" fill="#c9503f"/>${U(n, 'f', 298, 134, 0.5, 8)}
      ${cap(198, 28, '「いちびこ」から「いちご」へ', '#d9b98c', 14)}`);
  }

  // ---------- ひょう ----------
  {
    const n = 'sbw-table', k = [['にほんしょき', '720ねん', '伊致寐姑', 'いちびこ', '#7f5a78', '#614259'], ['しんせんじきょう', '', '一比古', 'いちびこ', '#4f7a78', '#3a5e5c'], ['わみょうしょう', '931〜938ねんごろ', '伊知古', 'いちご', '#b8604a', '#934735']];
    add(n, '320 222', 'ひょう。にほんしょき（720ねん）は いちびこ、しんせんじきょうも いちびこ、わみょうるいじゅしょう（931〜938ねんごろ）は いちご', `<defs>${defF(n)}</defs>
      ${bg(222, '#b98a63')}<path d="M0 0H8V194H0ZM312 0H320V194H312Z" fill="#7d5434"/>
      ${k.map(([a, y, b, c, p, q], i) => { const t = 6 + i * 63; return `<path d="M8 ${t}H312V${t + 54}H8Z" fill="${i % 2 ? '#efdcb4' : '#f4e6c6'}"/><path d="M8 ${t}H312V${t + 4}H8Z" fill="#cbb286"/><path d="M8 ${t + 54}H312V${t + 63}H8Z" fill="#a8744a"/><path d="M8 ${t + 59}H312V${t + 63}H8Z" fill="#7d5434"/>${book(15, t + 13, 19, 41, p, q)}${book(35, t + 17, 11, 37, p, q)}<g class="lb">${T(54, t + (y ? 27 : 35), a, 12.3, '', 'start', 700)}${y ? T(54, t + 44, y, 11.5, '', 'start') : ''}${T(202, t + 38, b, 17, '', 'middle', 700)}${T(276, t + 37, c, 15, '#a83c2e', 'middle', 700)}</g>`; }).join('')}
      <path d="M160 10V60M160 73V123M160 136V186M244 10V60M244 73V123M244 136V186" stroke="#d3bd90" stroke-width="1.500"/>
      ${cap(194, 28, 'じだいが あとに なるほど「いちご」', '#d9b98c', 13.5)}`);
  }

  // ---------- 苺の じ ----------
  {
    const n = 'sbw-kanji';
    const run = (a, b, y, h) => `<path d="M${a} ${y}Q${(a + b) / 2} ${y - h} ${b} ${y}" stroke="#c98a6a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    add(n, '320 224', 'かんじの「苺」は くさかんむりに「母」。こどもの かぶを どんどん うむからと いう せつが ある（せつは いろいろ）', `${defs(n, `<clipPath id="${n}-t"><path d="M0 0H140V65.500H0Z"/></clipPath><clipPath id="${n}-u"><path d="M0 65.500H140V160H0Z"/></clipPath>`)}
      ${bg(224, '#cfe6ec')}${cloud(276, 30, 0.8)}<path d="M0 104Q160 82 320 104V150H0Z" fill="#a9c79a"/><path d="M0 146Q160 138 320 146V196H0Z" fill="#a87d55"/><path d="M0 146Q160 138 320 146V152Q160 144 0 152Z" fill="#c69c70"/><path d="M20 172h26M150 184h30M232 180h22M286 170h16" stroke="#8f6643" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 120H38V168H30ZM102 120H110V168H102Z" fill="#7d5434"/><path d="M12 24H128V136H12Z" fill="#a8744a"/><path d="M17 29H123V131H17Z" fill="#f6e7c0"/>
      <g class="lb" clip-path="url(#${n}-t)">${T(70, 114, '苺', 88, '#4a8758', 'middle', 700)}</g><g class="lb" clip-path="url(#${n}-u)">${T(70, 114, '苺', 88, '#b8483a', 'middle', 700)}</g>
      ${tl(70, 20, 'くさかんむり', 13)}${tl(70, 148, 'はは', 14)}
      ${run(184, 248, 147, 34)}${run(248, 296, 147, 24)}${U(n, 'b', 182, 150, 1.05)}${U(n, 'b', 248, 150, 0.56)}${U(n, 'b', 297, 150, 0.36)}
      ${tl(182, 74, 'おやの かぶ', 12)}${tl(266, 96, 'こどもの かぶ', 12)}
      ${cap(196, 28, 'こどもの かぶを うむから？（せつは いろいろ）', '#d9b98c', 12.5)}`);
  }

  // ---------- みんな いちご ----------
  {
    const n = 'sbw-kinds';
    add(n, '320 232', 'むかしの「いちご」は、キイチゴや ヘビイチゴなど のやまの ちいさな み を まとめた よびな。いまの あかい いちごは オランダイチゴ', `${defs(n, defF(n) + defK(n))}
      ${bg(232, '#cfe6ec')}<path d="M0 78L44 40L84 70L132 28L190 78L214 66V200H0Z" fill="#8fae94"/><path d="M0 104Q100 80 214 102V204H0Z" fill="#7c9e6a"/><path d="M0 156Q100 142 214 156V204H0Z" fill="#678a58"/>
      <path d="M50 168Q54 110 30 74M50 168Q58 112 82 78" stroke="#8a6449" stroke-width="4" fill="none" stroke-linecap="round"/>${U(n, 'l', 28, 80, 0.6, -30)}${U(n, 'l', 84, 82, 0.6, 30)}${U(n, 'l', 55, 104, 0.6, -4)}${U(n, 'k', 34, 108, 0.82)}${U(n, 'k', 74, 112, 0.82)}
      ${[[132, -20], [184, 20]].map(([x, r]) => `<path d="M158 172Q${x} 168 ${x} 152" stroke="#7fae72" stroke-width="2.500" fill="none"/>${U(n, 'l', x, 154, 0.46, r)}`).join('')}<path d="M146 172Q142 140 144 126M170 172Q174 146 172 132" stroke="#7fae72" stroke-width="2.500" fill="none"/>${U(n, 'h', 144, 122, 0.8)}${U(n, 'h', 173, 129, 0.8)}
      <path d="M214 0H320V204H214Z" fill="#cfe6ec"/><path d="M214 0H320V46H214Z" fill="#cfe6ec"/><path d="M214 100Q270 88 320 100V204H214Z" fill="#a9c79a"/><path d="M214 162H320V204H214Z" fill="#a87d55"/><path d="M214 162H320V168H214Z" fill="#c69c70"/>${U(n, 'b', 268, 166, 1.1)}${U(n, 'f', 246, 128, 0.82, 8)}${U(n, 'f', 286, 128, 0.82, -6)}<path d="M212 0H216V204H212Z" fill="${WHITE}"/>
      ${tl(106, 18, 'むかしの いちご（のやま）', 12)}${tl(268, 18, 'いまの いちご', 12)}
      ${tl(52, 188, 'キイチゴ', 13)}${tl(158, 188, 'ヘビイチゴ', 13)}${tl(268, 188, 'オランダイチゴ', 12)}
      ${cap(204, 28, 'みんな「いちご」', '#e0b96a', 15)}`);
  }

  // ---------- まくらのそうし ----------
  {
    const n = 'sbw-makura';
    add(n, '320 232', 'まくらのそうし に「とても かわいい おさなごが いちごなどを たべて いる」と ある。この いちごは いまの あかい いちごでは ない', `<defs>${defK(n)}</defs>
      ${bg(232, '#cfe0d6')}<path d="M0 90Q60 62 130 86T230 80V160H0Z" fill="#9dbb84"/><path d="M34 100Q40 70 34 40" stroke="#7a5638" stroke-width="7" fill="none"/><path d="M4 56Q8 38 30 42Q50 34 66 50Q50 60 34 56Q18 64 4 56ZM10 36Q18 20 36 26Q52 26 54 38Q34 44 10 36Z" fill="#5f8f68"/>
      <path d="M0 0H320V14H0Z" fill="#8f5a3c"/><path d="M14 14H204V32H14Z" fill="#d9c07c"/><path d="M14 20H204M14 26H204" stroke="#b99c56" stroke-width="1.500"/><path d="M14 29H204V34H14Z" fill="#7f5a78"/><path d="M200 14H212V160H200Z" fill="#a8623f"/><path d="M208 14H212V160H208Z" fill="#854a2e"/>
      <path d="M212 14H320V160H212Z" fill="#ead9b4"/><path d="M0 154H320V204H0Z" fill="#c39a66"/><path d="M0 154H320V160H0ZM0 178H320V181H0Z" fill="#a87d4c"/>
      <path d="M224 26H312V146H224Z" fill="#fbf0d4"/><path d="M220 20H316V28H220ZM220 144H316V152H220Z" fill="#8f5a3c"/>
      <g class="lb">${T(268, 48, 'まくらのそうし', 11.8, '#8a5a1e', 'middle', 700)}${T(268, 76, 'ちごの、', 15, '', 'middle', 700)}${T(268, 100, 'いちごなど', 15, '', 'middle', 700)}${T(268, 124, 'くひたる', 15, '', 'middle', 700)}</g>
      ${shadow(112, 194, 44, 6)}${G(112, 196, 2.9, 0, `<path d="M-6 -20H6Q15 -10 14 -1H-14Q-15 -10 -6 -20Z" fill="#d98a7a"/><path d="M6 -20Q15 -10 14 -1H5Q7 -12 2 -20Z" fill="#b96a5c"/>${person(0, 0, 1, { legs: false, top: '#d98a7a', hair: '#3d3632', arm: '<path d="M0 0"/>', mouth: 'M-1.500 -27.500Q0 -25.500 1.500 -27.500Z' })}<path d="M-9 -33Q-11.500 -26 -9 -23L-6.500 -25Q-8 -29 -7 -33ZM9 -33Q11.500 -26 9 -23L6.500 -25Q8 -29 7 -33Z" fill="#3d3632"/><path d="M-4 -24L0 -18L4 -24" stroke="#f3ecdc" stroke-width="1.800" fill="none"/><path d="M-6 -21Q-14 -14 -9 -10L-3 -12ZM6 -21Q16 -20 11 -26L6 -24Z" fill="#e6a090"/><circle cx="8.300" cy="-26" r="2" fill="#f3cfae"/>${U(n, 'k', 5.200, -28, 0.14)}<circle cx="-4.500" cy="-10.500" r="2" fill="#f3cfae"/>`)}
      ${[[34, 168], [48, 166], [62, 168], [41, 160], [55, 160]].map(([x, y]) => U(n, 'k', x, y - 6, 0.44)).join('')}<path d="M22 174H74Q70 192 58 192H38Q26 192 22 174Z" fill="#7a432b"/><path d="M58 174H74Q70 192 58 192H52Q60 186 58 174Z" fill="#5a2f1e"/>
      ${tg(88, 54, 'へいあんじだいの いちご', 43, 166, 12)}
      ${cap(204, 28, 'いまの あかい いちごでは ない', '#d9b98c', 14)}`);
  }

  // ---------- オランダイチゴ ----------
  {
    const n = 'sbw-oranda';
    add(n, '320 228', 'いまの あかい いちごは、えどじだいの おわりに ヨーロッパの ふねで きたので「オランダイチゴ」', `${defs(n, defF(n))}
      ${bg(228, '#cfe6ec')}${cloud(40, 46, 0.7)}<path d="M150 98Q200 60 250 74T320 62V120H150Z" fill="#8fb07c"/><path d="M0 98H320V200H0Z" fill="#8fbccd"/><path d="M0 98H320V110H0Z" fill="#a9d0dc"/>${wave(8, 160)}${wave(110, 172)}${wave(150, 118)}${wave(60, 184)}
      ${ship(86, 146, 1.16)}${wave(34, 156, 50)}${wave(92, 158, 44)}
      <path d="M212 82H304V126H212Z" fill="#efe6d2"/><path d="M286 82H304V126H286Z" fill="#d3c6aa"/><path d="M212 108H304V126H212Z" fill="#5f6672"/><path d="M200 84L218 60H296L316 84Z" fill="#6a7480"/><path d="M200 84H316V88H200ZM218 60H296V64H218Z" fill="#4d5560"/><path d="M246 94H268V126H246Z" fill="#7a5638"/>
      <path d="M186 124H320V200H174Z" fill="#c9b27e"/><path d="M186 124H320V130H185Z" fill="#dcc99a"/><path d="M174 200L186 124L192 124L182 200Z" fill="#9a8558"/>
      ${shadow(246, 190, 44, 5)}${U(n, 'b', 246, 172, 1.02)}${U(n, 'f', 224, 136, 0.8, 10)}${U(n, 'f', 262, 138, 0.8, -8)}<path d="M212 164H280L274 190H218Z" fill="#b98a5c"/><path d="M262 164H280L274 190H258Z" fill="#936a42"/><path d="M214 172H278M216 181H276" stroke="#936a42" stroke-width="2"/>
      <path d="M152 134H170" stroke="#e8894e" stroke-width="6" stroke-linecap="round"/><path d="M184 134L168 124V144Z" fill="#d9713a"/>
      ${tl(86, 184, 'ヨーロッパの ふね', 13)}${tl(243, 24, 'えどじだいの おわり', 13)}${tl(248, 48, 'オランダイチゴ', 14)}
      ${cap(200, 28, 'ふねで きたから「オランダイチゴ」', '#e0b96a', 13.5)}`);
  }

  // わらの たば。(0, 0) は まんなかの した
  const sheaf = `<path d="M-20 0L-9 -36L-22 -78L-13 -74L-9 -82L-3 -76L2 -84L7 -76L13 -80L15 -73L23 -76L9 -36L20 0Z" fill="#dfb95c"/><path d="M4 0L4 -36L10 -78L13 -80L15 -73L23 -76L9 -36L20 0Z" fill="#bd9540"/><path d="M-13 -2L-5 -36L-15 -72M-5 -2L-2 -36L-5 -76M5 -2L2 -36L4 -76" stroke="#f3dc96" stroke-width="1.800" fill="none"/><path d="M-11 -41H11V-32H-11Z" fill="#a8623f"/>`;
  const plus = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="${WHITE}"/><path d="M${x - 6} ${y}H${x + 6}M${x} ${y - 6}V${y + 6}" stroke="#c9503f" stroke-width="3.500" stroke-linecap="round"/>`;
  const eq = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="${WHITE}"/><path d="M${x - 6} ${y - 3}H${x + 6}M${x - 6} ${y + 3.5}H${x + 6}" stroke="#c9503f" stroke-width="3.200" stroke-linecap="round"/>`;
  // ---------- ストロベリー ----------
  {
    const n = 'sbw-straw', b = (x, y, r = 8.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#6f68a8"/><path d="M${x + 3} ${y - r + 0.8}A${r} ${r} 0 0 1 ${x - 3} ${y + r - 0.6}Q${x + 6} ${y + 3} ${x + 3} ${y - r + 0.8}Z" fill="#524b87"/><circle cx="${x - 2.5}" cy="${y - 3}" r="2" fill="#b3addb"/>`;
    add(n, '320 214', 'えいごの ストロベリーは、ふるい えいごの「わら」と「ベリー」を あわせた ことば。12せいきより まえから つかわれて いる', `<defs>${defF(n)}</defs>
      ${bg(214, '#b98a63')}<path d="M40 0V130M80 0V130M120 0V130M160 0V130M200 0V130M240 0V130M280 0V130" stroke="#a5764f" stroke-width="2.500"/><path d="M0 0H320V10H0Z" fill="#8a5c38"/>
      <path d="M0 124H320V186H0Z" fill="#dbb988"/><path d="M0 124H320V130H0Z" fill="#ecd2a6"/>
      ${shadow(58, 138, 32, 5)}<g transform="translate(58 138)">${sheaf}</g>
      ${shadow(160, 137, 34, 5)}${[[140, 104], [156, 101], [172, 102], [184, 107], [148, 92], [165, 90], [178, 95]].map(([x, y]) => b(x, y)).join('')}<path d="M126 108H196Q192 137 172 137H150Q130 137 126 108Z" fill="#e9f0ee"/><path d="M178 108H196Q192 137 172 137H162Q180 130 178 108Z" fill="#b9cbca"/>
      ${shadow(264, 138, 32, 5)}${G(264, 72, 1.6, 6, fruit())}
      ${plus(108, 100)}${eq(213, 100)}
      ${tl(64, 160, 'わら（ストロー）', 12)}${tl(161, 160, 'ベリー', 13)}${tl(262, 160, 'ストロベリー', 13)}
      ${tl(160, 28, 'ふるい えいごの ことば', 13)}
      ${cap(186, 28, '12せいきより まえから つかわれて いる', '#e0b96a')}`);
  }

  // ---------- つぶと わらくず ----------
  {
    const n = 'sbw-achene', s = [[62, 92, 12], [94, 80, 0], [126, 90, -14], [46, 122, 14], [80, 114, 4], [112, 116, -6], [66, 146, 10], [98, 148, -2], [130, 140, -14], [84, 170, 4]];
    add(n, '320 224', 'なぜ「わら」？ ひょうめんの つぶが わらくずの ように みえるから、と いう せつ', `${bg(224, '#a9c79a')}<path d="M0 0H320V60Q160 40 0 62Z" fill="#8fb07c"/><path d="M0 176Q160 160 320 172V196H0Z" fill="#a87d55"/>
      ${shadow(92, 190, 60, 7)}${G(90, 50, 3.35, 0, `<path d="${BODY}" fill="#d2503f"/><path d="${SIDE}" fill="#b03c30"/><path d="M-16 6Q-18 12 -15 19" stroke="#eb9a8b" stroke-width="2" fill="none" stroke-linecap="round"/>`)}${s.map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cy="1.500" rx="5.500" ry="8.500" fill="#962f27"/><ellipse rx="4" ry="7" fill="#e5bf5e"/><path d="M0 -7A4 7 0 0 1 0 7Q3 0 0 -7Z" fill="#bd9540"/></g>`).join('')}${G(90, 48, 3.1, 0, heta)}
      <path d="M176 156Q184 126 214 128Q230 108 256 120Q290 114 304 156Q240 168 176 156Z" fill="#cfa84c"/><path d="M190 150l26 -16M206 154l10 -24M226 148l30 -22M236 156l-8 -34M250 150l34 -14M262 156l14 -30M218 142l34 -8M276 152l18 -10M196 142l24 10M244 142l22 10" stroke="#f0d68c" stroke-width="4" stroke-linecap="round"/><path d="M200 156l24 -8M232 134l22 12M268 146l20 8M214 124l14 12" stroke="#a88232" stroke-width="3" stroke-linecap="round"/><path d="M180 176l16 -4M212 180l15 4M250 176l16 -5M286 178l14 4" stroke="#e8cb7c" stroke-width="4" stroke-linecap="round"/>
      ${tg(214, 30, 'ひょうめんの つぶ', 126, 90, 13)}${tg(250, 88, 'わらくず', 248, 128, 13)}${tl(240, 178, 'わらくずに にてる？', 13)}
      ${cap(196, 28, 'ひとつの せつ（まだ きまって いない）', '#d9b98c', 13.5)}`);
  }

  // ---------- まきちらす ----------
  {
    const n = 'sbw-strew', r = (a, b, y, h) => `<path d="M${a} ${y}Q${(a + b) / 2} ${y - h} ${b} ${y}" stroke="#c98a6a" stroke-width="3" fill="none"/>`;
    let st = ''; for (let i = 0; i < 26; i++) st += `M${f1(8 + i * 5.2)} ${188 - (i * 7) % 13}l${i % 3 ? 15 : -13} ${i % 2 ? -5 : 4}`;
    add(n, '320 226', 'べつの せつ。ランナーで まきちらす ように ひろがるから「ストルー（まきちらす）」。わらを しくからと いう せつには、そだてる まえから よんで いたと はんたいが ある', `${defs(n, defF(n))}
      ${bg(226, '#cfe6ec')}<path d="M0 62Q160 42 320 62V112H0Z" fill="#a9c79a"/><path d="M0 92Q160 86 320 92V116H0Z" fill="#7c9e6a"/>
      ${r(48, 120, 97, 36)}${r(120, 186, 97, 32)}${r(186, 244, 97, 28)}${r(244, 294, 97, 24)}${U(n, 'b', 48, 98, 0.95)}${U(n, 'b', 120, 98, 0.62)}${U(n, 'b', 186, 98, 0.52)}${U(n, 'b', 244, 98, 0.42)}${U(n, 'b', 295, 98, 0.34)}
      <path d="M0 114H320V226H0Z" fill="#dcc38f"/><path d="M0 114H320V118H0Z" fill="${WHITE}"/><path d="M0 170H152V198H0Z" fill="#a87d55"/>
      ${U(n, 'b', 46, 176, 0.8)}${U(n, 'b', 108, 176, 0.8)}<path d="${st}" stroke="#ecd07e" stroke-width="3.500" stroke-linecap="round"/><path d="M12 192l16 -3M60 190l-14 3M96 192l16 -2M134 189l-14 3" stroke="#b08a3c" stroke-width="3" stroke-linecap="round"/>${U(n, 'f', 30, 160, 0.5, 60)}${U(n, 'f', 88, 160, 0.5, -60)}${U(n, 'f', 124, 162, 0.5, 60)}
      ${tl(196, 22, 'ストルー（まきちらす）？', 14)}
      ${tl(236, 140, 'わらを しくから？', 13)}<path d="M236 153V163M230 158L236 165L242 158" stroke="#c9503f" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${tl(236, 180, 'なまえの ほうが ふるい', 12.5)}
      ${cap(198, 28, 'どちらも まだ きまって いない', '#c9a878', 13.5)}`);
  }

  // ---------- フラガリア ----------
  {
    const n = 'sbw-fragaria';
    add(n, '320 232', 'がくめいの フラガリアは、ラテンごで いちごを いう フラグムから。きたヨーロッパの かみさまの なまえから と いう べつの せつめいも ある', `${defs(n, defF(n))}
      ${bg(232, '#d9e0cf')}<path d="M0 104H320V128H0Z" fill="#c39a66"/><path d="M0 104H320V109H0Z" fill="#dab684"/>
      <path d="M22 26Q52 18 80 28Q108 18 138 26V104Q108 96 80 106Q52 96 22 104Z" fill="#fbf0d4"/><path d="M80 28Q108 18 138 26V104Q108 96 80 106Z" fill="#eedcb2"/><path d="M18 30V108Q52 100 80 110Q108 100 142 108V30H138V104Q108 96 80 106Q52 96 22 104V30Z" fill="#a8483c"/>${U(n, 'f', 51, 36, 0.95)}<path d="M32 90Q50 85 70 91M90 82Q110 76 130 81M90 92Q110 86 130 91" stroke="#cdb684" stroke-width="2.500" fill="none"/><g class="lb">${T(110, 46, 'ラテンご', 12)}${T(110, 67, 'フラグム', 12.5, '#a83c2e', 'middle', 700)}</g>
      <path d="M152 66H172" stroke="#e8894e" stroke-width="6" stroke-linecap="round"/><path d="M186 66L170 56V76Z" fill="#d9713a"/>
      ${shadow(246, 108, 28, 4)}${pot(n, 246, 108, 1.15, U(n, 'f', -17, -46, 0.5, 8) + U(n, 'f', 16, -46, 0.5, -8))}<path d="M204 96H288V120H204Z" fill="#8a5c38"/><path d="M206 98H286V118H206Z" fill="${WHITE}"/><g class="lb">${T(246, 113, 'フラガリア', 13.5, '#a83c2e', 'middle', 700)}</g>${tl(280, 22, 'がくめい', 12)}
      <path d="M0 128H320V232H0Z" fill="#5a7488"/><path d="M0 128H320V132H0Z" fill="${WHITE}"/><path d="M0 164Q40 142 78 158T160 150T240 158T320 146V196H0Z" fill="#8fc0b0" opacity=".45"/><path d="M0 190L40 164L74 186L112 160L150 190L200 168L248 192L292 166L320 184V232H0Z" fill="#cddbe3"/><path d="M40 164L74 186L56 184ZM112 160L150 190L124 184ZM200 168L248 192L214 188ZM292 166L320 184L304 184Z" fill="#a3b8c4"/>
      ${G(46, 226, 2, 0, `<path d="M-6 -20H6L11 0H-11Z" fill="#f0ece0"/><path d="M2 -20H6L11 0H4Z" fill="#cfcabb"/>${person(0, 0, 1, { legs: false, top: '#f0ece0', hair: '#d9b25c', long: true })}<path d="M-8.500 -35.500Q0 -38.500 8.500 -35.500" stroke="#e5b844" stroke-width="2.200" fill="none"/><path d="M0 -40l1.500 3h-3z" fill="#e5b844"/><path d="M-6 -23Q0 -18 6 -23L9 -4Q4 -10 0 -10T-9 -4Z" fill="#7f94a8" opacity=".75"/>`)}
      ${tl(196, 152, 'べつの せつ', 13)}${tl(196, 206, 'きたの かみさま「フリッグ」から？', 12)}`);
  }

  // ---------- アナナッサ ----------
  {
    const n = 'sbw-ananassa';
    const puff = (x, y, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C-7 -7 7 -12 0 -20S6 -31 0 -37" stroke="#e8b25c" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    let g = ''; for (let i = -3; i < 6; i++) g += `M${-40 + i * 16} -84l72 88M${40 - i * 16} -84l-72 88`;
    add(n, '320 236', 'いまの いちごの がくめいは フラガリア×アナナッサ。アナナッサは かおりや あじが にて いた パイナップル（アナナス）から', `<defs>${defF(n)}<clipPath id="${n}-c"><path d="M0 -84C26 -84 33 -62 33 -40C33 -14 22 0 0 0S-33 -14 -33 -40C-33 -62 -26 -84 0 -84Z"/></clipPath></defs>
      ${bg(236, '#cfdfe0')}<path d="M0 150H320V208H0Z" fill="#c9946a"/><path d="M0 150H320V156H0Z" fill="#e0b48c"/>
      <path d="M46 12H274V42H46Z" fill="#8a5c38"/><path d="M49 15H271V39H49Z" fill="#fbf0d4"/><g class="lb">${T(160, 33, 'フラガリア × アナナッサ', 16, '#a83c2e', 'middle', 700)}</g>
      ${shadow(88, 180, 62, 8)}<ellipse cx="88" cy="174" rx="62" ry="11" fill="${WHITE}"/><ellipse cx="88" cy="173" rx="46" ry="7" fill="#dfe6e6"/>${G(62, 118, 1.3, 8, fruit())}${G(114, 118, 1.3, -8, fruit())}${G(88, 126, 1.35, 0, fruit())}
      ${shadow(238, 182, 42, 7)}<g transform="translate(236 182)"><path d="M0 -80Q-8 -100 -32 -104Q-22 -90 -10 -80ZM0 -80Q8 -100 32 -104Q22 -90 10 -80Z" fill="#4a8758"/><path d="M0 -78Q-18 -100 -18 -124Q-4 -108 0 -90Q4 -108 18 -124Q18 -100 0 -78Z" fill="#5f9f6a"/><path d="M-8 -80Q-6 -114 0 -130Q6 -114 8 -80Z" fill="#7fb584"/><path d="M0 -130Q6 -114 8 -80H2Z" fill="#5f9f6a"/><g clip-path="url(#${n}-c)"><rect x="-34" y="-86" width="68" height="88" fill="#dfa03c"/><path d="M12 -86H34V2H-6Q26 -20 12 -86Z" fill="#bd7f2a"/><path d="${g}" stroke="#a86c24" stroke-width="2"/><path d="M-24 -60Q-20 -74 -10 -78" stroke="#f3cf7c" stroke-width="5" stroke-linecap="round" fill="none"/></g></g>
      ${puff(64, 110, -6)}${puff(88, 110, 0)}${puff(112, 110, 6)}${puff(194, 108, -10)}${puff(282, 108, 10)}
      ${tl(150, 57, 'かおりが にてる', 13)}
      ${tl(88, 196, 'いまの いちご', 13)}${tl(238, 196, 'パイナップル', 13)}
      ${cap(208, 28, 'パイナップル（アナナス）から ついた なまえ', '#e0b96a', 12.5)}`);
  }

  // ---------- エーアトベーレ ----------
  {
    const n = 'sbw-erdbeere';
    add(n, '320 228', 'ドイツごの エーアトベーレは「つち（じめん）」と「ベリー」。じめんの ちかくに みが なる', `${defs(n, defF(n))}
      ${bg(228, '#cfe6ec')}${cloud(150, 24, 0.7)}<path d="M0 96Q60 58 140 84T320 66V150H0Z" fill="#8fb07c"/><path d="M0 114Q160 96 320 112V150H0Z" fill="#a9c79a"/>
      <path d="M22 66H92V116H22Z" fill="#f3ecdc"/><path d="M76 66H92V116H76Z" fill="#d6cbb2"/><path d="M12 68L36 34H78L102 68Z" fill="#b8604a"/><path d="M78 34L102 68H84L66 34Z" fill="#934735"/><path d="M22 68V116M44 68V116M68 68V116M91 68V116M22 90H92M22 90L44 68M91 90L68 68" stroke="#7a5638" stroke-width="3.500" fill="none"/><path d="M50 96H62V116H50Z" fill="#7a5638"/><path d="M50 74H62V86H50Z" fill="#8fbccd"/>
      <path d="M0 146Q160 138 320 146V200H0Z" fill="#a87d55"/><path d="M0 146Q160 138 320 146V153Q160 145 0 153Z" fill="#c69c70"/><path d="M20 178h24M92 188h30M214 188h26M284 174h18M196 166h12" stroke="#8a6038" stroke-width="4" stroke-linecap="round"/>
      ${U(n, 'b', 160, 148, 1.35)}<path d="M154 138Q118 108 112 122M166 138Q202 108 210 122M160 136Q140 112 136 124" stroke="#9fc48a" stroke-width="2.600" fill="none"/>${shadow(112, 148, 14, 3)}${shadow(210, 148, 14, 3)}${U(n, 'f', 110, 119, 0.72, 8)}${U(n, 'f', 212, 119, 0.72, -8)}${U(n, 'f', 136, 121, 0.68, 0)}
      ${tl(238, 24, 'エーアトベーレ', 15)}${tl(238, 50, 'つち ＋ ベリー', 13)}
      ${tg(280, 92, 'ベリー', 217, 132, 13)}${tg(262, 180, 'つち（じめん）', 230, 158, 13)}
      ${cap(200, 28, 'じめんの ちかくに なる み', '#d9b98c', 14)}`);
  }

  // ---------- みてみよう：ずかん ----------
  {
    const n = 'sbw-look-kinds';
    add(n, '320 236', 'みてみよう。ずかんで キイチゴや ヘビイチゴの みを みつけて、いまの いちごと くらべる。のやまの みは とって たべない', `${defs(n, defF(n) + defK(n))}
      ${bg(236, '#d3a878')}<path d="M0 52H320M0 118H320M0 176H320" stroke="#c0935f" stroke-width="2"/>
      <path d="M12 30Q60 16 108 30Q156 16 204 30V164Q156 152 108 166Q60 152 12 164Z" fill="#4f7a78"/><path d="M18 26Q62 12 108 27V160Q62 146 18 158Z" fill="#fdf6e4"/><path d="M198 26Q154 12 108 27V160Q154 146 198 158Z" fill="#f3e8cc"/><path d="M108 27V160" stroke="#d3c196" stroke-width="3"/>
      <path d="M28 34Q62 26 98 34V118Q62 110 28 118Z" fill="#cfe0c4"/><path d="M118 34Q154 26 188 34V118Q154 110 118 118Z" fill="#c3d8b8"/>
      ${U(n, 'l', 44, 66, 0.6, -20)}${U(n, 'l', 84, 66, 0.6, 20)}${U(n, 'k', 63, 56, 1.35)}${U(n, 'l', 134, 72, 0.6, -20)}${U(n, 'l', 174, 72, 0.6, 20)}${U(n, 'h', 154, 60, 1.35)}
      ${tl(63, 133, 'キイチゴ', 13)}${tl(153, 133, 'ヘビイチゴ', 13)}
      ${shadow(262, 128, 46, 9)}<ellipse cx="262" cy="112" rx="46" ry="26" fill="${WHITE}"/><ellipse cx="262" cy="111" rx="34" ry="18" fill="#dfe6e6"/>${G(262, 66, 1.45, 0, fruit())}${tl(262, 154, 'いちご', 13)}
      ${G(262, 32, 1, 0, `<path d="M-30 -12H30Q36 -12 36 -6V8Q36 14 30 14H6L0 22L-6 14H-30Q-36 14 -36 8V-6Q-36 -12 -30 -12Z" fill="${WHITE}"/><g class="lb">${T(0, 5.5, 'くらべる', 13.5, '#a83c2e', 'middle', 700)}</g>`)}
      <path d="M0 176H320V208H0Z" fill="#7c9e6a"/><path d="M0 176H320V181H0Z" fill="#9dbb84"/>${U(n, 'l', 20, 206, 0.5, -10)}${U(n, 'k', 40, 184, 0.5)}${U(n, 'h', 284, 186, 0.6)}${U(n, 'l', 306, 206, 0.5, 10)}${tl(162, 194, 'のやまの みは とって たべない', 12.5)}
      ${cap(208, 28, 'みの つくりを くらべる', '#e0b96a', 14)}`);
  }

  // ---------- みてみよう：ラベル ----------
  {
    const n = 'sbw-look-label';
    const jar = (x, y, s, size) => `${shadow(x, y, 34, 4)}<path d="M${x - 28} ${y - 50}Q${x - 30} ${y - 58} ${x - 22} ${y - 60}H${x + 22}Q${x + 30} ${y - 58} ${x + 28} ${y - 50}V${y - 6}Q${x + 28} ${y} ${x + 21} ${y}H${x - 21}Q${x - 28} ${y} ${x - 28} ${y - 6}Z" fill="#c9453a"/><path d="M${x + 16} ${y - 60}H${x + 22}Q${x + 30} ${y - 58} ${x + 28} ${y - 50}V${y - 6}Q${x + 28} ${y} ${x + 21} ${y}H${x + 14}Z" fill="#9c322b"/><path d="M${x - 26} ${y - 72}H${x + 26}V${y - 60}H${x - 26}Z" fill="#e9dfc6"/><path d="M${x + 14} ${y - 72}H${x + 26}V${y - 60}H${x + 14}Z" fill="#c9bc98"/>`;
    add(n, '320 240', 'みてみよう。おかしや ジャムの ラベルで、苺・いちご・イチゴ・ストロベリーの どの かきかたが おおいか くらべる', `<defs>${defF(n)}</defs>
      ${bg(240, '#dfe6d8')}<path d="M0 100H320V110H0ZM0 200H320V212H0Z" fill="#c39a66"/><path d="M0 106H320V112H0Z" fill="#9c7444"/><path d="M0 112H320V118H0Z" fill="#c6d0bd"/>
      ${jar(62, 100)}<rect x="34" y="54" width="56" height="36" fill="#fbf0d4"/><g class="lb">${T(62, 82, '苺', 27, '', 'middle', 700)}</g>
      ${shadow(218, 100, 74, 4)}<path d="M150 32H286V100H150Z" fill="#e3a0a0"/><path d="M286 32L298 26V95L286 100Z" fill="#b87474"/><path d="M150 32L162 26H298L286 32Z" fill="#f2c4c0"/>${U(n, 'f', 180, 46, 1)}<rect x="206" y="48" width="72" height="36" rx="4" fill="${WHITE}"/><g class="lb">${T(242, 73, 'いちご', 20, '', 'middle', 700)}</g>
      ${shadow(76, 200, 50, 4)}<path d="M30 130L36 126L42 130L48 126L54 130L60 126L66 130L72 126L78 130L84 126L90 130L96 126L102 130L108 126L114 130L120 126L124 130Q118 164 126 200H28Q36 164 30 130Z" fill="#6a98bd"/><path d="M108 126L114 130L120 126L124 130Q118 164 126 200H106Q112 164 108 126Z" fill="#4f7c9f"/>${U(n, 'f', 76, 138, 0.62)}<rect x="42" y="166" width="68" height="28" rx="4" fill="${WHITE}"/><g class="lb">${T(76, 187, 'イチゴ', 19, '', 'middle', 700)}</g>
      <g transform="translate(226 200) scale(1.7 1.02) translate(-226 -200)">${jar(226, 200)}</g><path d="M180 146H272V188H180Z" fill="#fbf0d4"/>${U(n, 'f', 226, 151, 0.34)}<g class="lb">${T(226, 182, 'ストロベリー', 14, '', 'middle', 700)}</g>
      ${cap(212, 28, 'どの かきかたが おおい？', '#e0b96a', 14)}`);
  }

  // ==== たまご。(0, 0) が まんなか、よこ 196、ひだりが まるい ほう ====
  const E = 'M-98 0C-98 -46 -62 -77 -14 -77C40 -77 98 -45 98 0C98 45 40 77 -14 77C-62 77 -98 46 -98 0Z';
  const egg = (x, y, s, r = 0, c = '#efd2ab', d = '#d3a97c', h = '#fbead0') => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})"><path d="${E}" fill="${c}"/>${r ? '<path d="M-98 0C-98 46 -62 77 -14 77C40 77 98 45 98 0C98 -14 92 -28 82 -39C84 20 30 52 -20 50C-58 48 -86 30 -98 0Z" transform="scale(1 -1)" fill="' + d + '"/><path d="M-74 26Q-60 50 -32 57" stroke="' + h + '" stroke-width="13" fill="none" stroke-linecap="round"/>' : `<path d="M-98 0C-98 46 -62 77 -14 77C40 77 98 45 98 0C98 -14 92 -28 82 -39C84 20 30 52 -20 50C-58 48 -86 30 -98 0Z" fill="${d}"/><path d="M-74 -26Q-60 -50 -32 -57" stroke="${h}" stroke-width="13" fill="none" stroke-linecap="round"/>`}</g>`;
  const up = (x, y, s) => egg(x, y, s, 90);
  const ey = (k, c, a = '') => `<path transform="scale(${k} ${(1 - (1 - k) * 1.25).toFixed(4)})" d="${E}" fill="${c}"${a}/>`;
  const clip = n => `<clipPath id="${n}-e"><path transform="scale(.914 .893)" d="${E}"/></clipPath>`;
  const cha = 'q4 -7 8 0t8 0t8 0';
  // だんめん。cell は きしつの さかいの x（null は きしつ なし）
  const cut = (n, tr, cell, more = '') => `<g transform="${tr}">${ey(1, '#e2b98d')}<path d="M98 0C98 45 40 77 -14 77C-62 77 -98 46 -98 0C-90 40 -56 66 -14 66C36 66 86 38 98 0Z" fill="#c4936a"/>${ey(0.945, '#e9a79a')}<g clip-path="url(#${n}-e)"><rect x="-100" y="-90" width="200" height="180" fill="${cell == null ? '#f4f6ec' : '#a9d3e6'}"/>${cell == null ? '' : `<path d="M110 -90H${cell + 24}Q${cell - 6} 0 ${cell + 24} 90H110Z" fill="#d98a86"/><path d="M110 -90H${cell + 28}Q${cell - 2} 0 ${cell + 28} 90H110Z" fill="#f4f6ec"/>`}</g>${more || `<ellipse cx="14" rx="62" ry="50" fill="#dde3c6"/><ellipse cx="11" cy="-3" rx="56" ry="44" fill="#e8ecd6"/><path d="M-43 0${cha}M47 0${cha}" stroke="#b9bd98" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-43 0${cha}M47 0${cha}" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="14" r="34" fill="#e08f2a"/><circle cx="11" cy="-3" r="30.500" fill="#f2ae37"/><path d="M-8 -12Q-2 -22 10 -24" stroke="#fbdf95" stroke-width="5" fill="none" stroke-linecap="round"/>`}</g>`;
  const hay = (x, y, w, m, c = '#e3c173') => { let p = ''; for (let i = 0; i < m; i++) p += `M${f1(x + (i * w) / m)} ${y + (i * 5) % 11}l${i % 2 ? 20 : -16} ${i % 3 ? -7 : 5}`; return `<path d="${p}" stroke="${c}" stroke-width="3.500" stroke-linecap="round"/>`; };
  const lens = (x, y, r, inner, id, hx, hy) => `<path d="M${x} ${y}L${hx} ${hy}" stroke="#7a5638" stroke-width="13" stroke-linecap="round"/><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r + 7}" fill="#5f6f7a"/><circle cx="${x - 1}" cy="${y - 1}" r="${r + 4}" fill="#9fb0ba"/><g clip-path="url(#${id})">${inner}</g>`;

  // ---------- 94パーセント ----------
  {
    const n = 'eb-shell-calcium';
    add(n, '320 236', 'から は、かわかした おもさの やく 94パーセントが たんさんカルシウム。かいがらや せっかいせきと おなじ せいぶん', `${bg(236, '#cfe6ec')}<path d="M0 74H320V120H0Z" fill="#7fb3c6"/>${wave(140, 92)}${wave(60, 88)}${wave(210, 100)}
      <path d="M224 108L236 54L262 40L288 46L320 26V120H224Z" fill="#ece8dc"/><path d="M262 40L288 46L282 82L292 120H262L268 78ZM320 26V120H308L304 60Z" fill="#cbc5b4"/><path d="M234 66H262M230 86H262M288 62H306M286 88H308" stroke="#d6d0c0" stroke-width="2.500"/>
      <path d="M0 116Q90 98 180 112T320 108V208H0Z" fill="#e3cd9c"/><path d="M0 150Q160 136 320 150V208H0Z" fill="#d6bc86"/>
      ${shadow(58, 146, 38, 6)}${up(56, 100, 0.5)}
      ${shadow(196, 146, 38, 5)}<path d="M196 146L184 140L160 124Q154 100 174 88Q196 76 218 88Q238 100 232 124L208 140Z" fill="#eebba0"/><path d="M196 146L208 140L232 124Q238 100 218 88Q212 85 206 83Z" fill="#d69a80"/><path d="M194 142L166 106M195 140L180 90M196 140V84M197 140L212 90M198 142L226 106" stroke="#f9e0d0" stroke-width="3" stroke-linecap="round"/>
      ${shadow(278, 148, 34, 5)}<path d="M246 146L252 122L274 110L300 118L310 146Z" fill="#efece2"/><path d="M274 110L300 118L310 146H284Z" fill="#c9c4b4"/><path d="M252 122L278 128L284 146" stroke="#d8d3c4" stroke-width="2" fill="none"/>
      ${tl(56, 34, 'から', 14)}${tl(196, 64, 'かいがら', 13)}${tl(272, 98, 'せっかいせき', 12)}
      <rect x="16" y="160" width="288" height="24" rx="4" fill="#a88a58"/><path d="M20 164H283.200V180H20Z" fill="#fdf6e4"/><path d="M20 175H283.200V180H20Z" fill="#e6d8b8"/><g class="lb">${T(152, 176.5, 'たんさんカルシウム やく 94パーセント', 12.5, '', 'middle', 700)}</g>
      <g class="lb">${T(160, 200, 'からを かわかした おもさの うち', 12)}</g>
      ${cap(208, 28, 'かいがら・せっかいせきと おなじ せいぶん', '#c9a86a', 13)}`);
  }

  // ---------- ダンゴムシ ----------
  {
    const n = 'eb-shell-pillbug';
    let seg = ''; const N = 11; for (let i = 0; i < N; i++) { const a = -48 + i * 8.8, h = 38 * Math.sqrt(1 - Math.pow((a + 3) / 58, 2)); seg += `<path d="M${f1(a)} ${f1(-h)}Q${f1(a + 9)} ${f1(-h * 0.9)} ${f1(a + 11)} ${i < 7 ? 2 : 0}L${f1(a + 2)} ${i < 7 ? 3 : 1}Q${f1(a + 3)} ${f1(-h * 0.5)} ${f1(a)} ${f1(-h)}Z" fill="${i % 2 ? '#59616b' : '#7d8792'}"/>`; }
    add(n, '320 224', 'たまごの からも ダンゴムシの からも、たんさん カルシウムで かたく なって いる', `${bg(224, '#b9cfa6')}<path d="M0 0H320V70Q160 50 0 74Z" fill="#8fb07c"/><path d="M20 62Q18 30 4 14M26 62Q30 26 48 8M296 58Q300 28 314 10M288 58Q284 30 268 18" stroke="#6f9767" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M0 118Q160 100 320 116V196H0Z" fill="#a87d55"/><path d="M0 118Q160 100 320 116V124Q160 108 0 126Z" fill="#c69c70"/><path d="M130 180h20M188 184h26M20 186h16M296 176h14" stroke="#8a6038" stroke-width="4" stroke-linecap="round"/>
      <path d="M176 158Q200 144 238 150Q276 142 308 160Q272 172 238 168Q200 172 176 158Z" fill="#c98a4c"/><path d="M180 158Q240 152 304 160" stroke="#a56a34" stroke-width="2" fill="none"/>
      ${shadow(80, 160, 48, 7)}${hay(24, 156, 112, 16)}${egg(80, 116, 0.56)}${hay(30, 162, 104, 14, '#c9a250')}
      ${shadow(240, 156, 56, 5)}<g transform="translate(242 148)"><path d="M-36 0l-5 9M-26 0l-4 10M-16 0l-3 10M-6 0l-1 10M4 0l2 10M14 0l3 10M24 0l4 9" stroke="#4a4f57" stroke-width="2.600" stroke-linecap="round"/><path d="M-58 -10Q-70 -12 -76 -2M-57 -14Q-66 -22 -76 -20" stroke="#4a4f57" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-60 2C-64 -10 -56 -22 -46 -27L-42 3Z" fill="#59616b"/><path d="M-60 2C-60 -28 -30 -40 -3 -40C26 -40 52 -26 56 0Q0 6 -60 2Z" fill="#6b747f"/>${seg}<path d="M-38 -26Q-22 -36 0 -36" stroke="#b3bcc6" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="-53" cy="-9" r="2.300" fill="#23262b"/></g>
      ${eq(156, 118)}${tl(78, 52, 'たまごの から', 13)}${tl(240, 84, 'ダンゴムシの から', 13)}
      ${cap(196, 28, 'どちらも たんさん カルシウムで かたい', '#d9b98c', 13.5)}`);
  }

  // ---------- きこう ----------
  {
    const n = 'eb-pores';
    let d = ''; for (let i = 0; i < 90; i++) { const r = Math.sqrt((i + 0.5) / 90), a = i * 2.39996; d += `M${f1(-6 + 86 * r * Math.cos(a))} ${f1(66 * r * Math.sin(a))}h.1`; }
    const h = [[186, 72], [214, 62], [244, 70], [270, 86], [196, 100], [226, 94], [254, 110], [184, 128], [212, 128], [240, 138], [272, 126], [222, 158], [196, 152]];
    add(n, '320 230', 'から には、いきを する ための ちいさな あな「きこう」が、1こに 7000〜17000も ある', `${room(230, 104, '#dce6e4', '#c9a27c')}<path d="M0 164H320" stroke="#b58c66" stroke-width="2"/>
      ${shadow(92, 164, 66, 8)}${egg(88, 106, 0.76)}<path transform="translate(88 106) scale(.76)" d="${d}" stroke="#a67a4e" stroke-width="3" stroke-linecap="round"/>
      <circle cx="118" cy="112" r="13" fill="none" stroke="#5f6f7a" stroke-width="2.500"/><path d="M121 99L206 48M121 125L198 164" stroke="#5f6f7a" stroke-width="1.600" stroke-dasharray="4 3"/>
      ${lens(230, 108, 58, `<rect x="165" y="44" width="130" height="130" fill="#efd2ab"/><path d="M165 174Q280 180 292 44V174Z" fill="#dcb688"/>${h.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6.500" ry="5.500" fill="#c99c6c"/><ellipse cx="${x + 0.6}" cy="${y + 0.8}" rx="4.500" ry="3.800" fill="#77532f"/>`).join('')}<path d="M182 92Q188 72 204 62" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`, n + '-c', 292, 186)}
      ${tg(214, 22, 'きこう（ちいさな あな）', 226.5, 94.5, 13)}
      ${tl(80, 186, 'いきを する ための あな', 12)}
      ${cap(202, 28, '1この たまごに 7000〜17000', '#e0b96a', 14.5)}`);
  }

  // ---------- いき ----------
  {
    const n = 'eb-breathe';
    const ar = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), r = a * 180 / Math.PI + 90; return arrow(x2, y2, f1(r), f1(Math.hypot(x2 - x1, y2 - y1)), c, 9); };
    const chick = `<path d="M-6 44Q-4 56 -16 58M12 46Q12 58 24 58" stroke="#e08f2a" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="14" cy="14" rx="52" ry="38" fill="#f2cf5c"/><path d="M62 0Q74 44 24 52Q-10 54 -30 34Q50 48 62 0Z" fill="#d9ae3c"/><path d="M14 0Q42 -4 48 18Q30 34 8 22Z" fill="#e5bd48"/><circle cx="-26" cy="-14" r="28" fill="#f6da74"/><path d="M-50 -6L-66 4L-48 8Z" fill="#e08f2a"/><path d="M-42 -14Q-37 -10 -32 -14" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-30" cy="-3" r="5" fill="#efb08a"/>`;
    add(n, '320 236', 'そだって いる ひよこの もとは、から の あなから さんそを とりいれ、にさんかたんそと すいぶんを そとへ だす', `<defs>${clip(n)}</defs>
      ${bg(236, '#d9b98c')}<path d="M0 0H320V96H0Z" fill="#c9966a"/><path d="M0 24H320M0 58H320" stroke="#b58258" stroke-width="2.500"/><path d="M0 92H320V100H0Z" fill="#a5764f"/>
      <ellipse cx="160" cy="164" rx="142" ry="40" fill="#c9a250"/>${hay(16, 150, 290, 34)}${shadow(160, 176, 90, 10)}
      ${cut(n, 'translate(160 116) scale(1.02)', -72, chick)}
      <path d="M73 67.500L84 76.400M224 72L235 63M238 148.700L250 154" stroke="#7a5230" stroke-width="15"/><path d="M139 36V44" stroke="#7a5230" stroke-width="6"/>${hay(30, 188, 262, 30, '#e8cb7c')}
      ${ar(44, 44, 86, 78, '#4f8fc0')}${ar(222, 74, 258, 44, '#c9503f')}${ar(232, 146, 276, 166, '#5fa3b8')}
      ${tl(40, 30, 'さんそ', 14)}${tl(258, 28, 'にさんかたんそ', 13)}${tl(276, 184, 'すいぶん', 13)}${tg(150, 16, 'からの あな', 139, 40, 13)}
      ${cap(208, 28, 'ひよこの もとが いきを する', '#e0b96a', 14)}`);
  }

  // ---------- クチクラ ----------
  {
    const n = 'eb-cuticle';
    const pores = a => a.map(x => `<path d="M${x - 5} 112L${x - 2} 128V174H${x + 2}V128L${x + 5} 112Z" fill="#8a6038"/>`).join('');
    const germ = (x, y, s = 1) => G(x, y, s, 0, `<path d="M-10 -8l-4 -4M10 -8l4 -4M-11 6l-5 3M11 6l5 3M0 -11v-5M0 11v4" stroke="#6f5f9a" stroke-width="2.500" stroke-linecap="round"/><circle r="11" fill="#9484bd"/><path d="M4 -10A11 11 0 0 1 -4 10Q10 6 4 -10Z" fill="#75659f"/><circle cx="-4" cy="-1" r="1.500" fill="${INK}"/><circle cx="3" cy="-1" r="1.500" fill="${INK}"/><path d="M-3 5Q-.5 3 2 5" stroke="${INK}" stroke-width="1.300" fill="none"/>`);
    add(n, '320 232', 'あたらしい たまごの ひょうめんは「クチクラ」と いう うすい まくで おおわれ、ばいきんが はいるのを ふせぐ。みずで あらったり こすったり すると とれる', `${bg(232, '#e6ddd0')}<path d="M160 0H320V174H160Z" fill="#cfe0e6"/>
      <path d="M0 112H320V174H0Z" fill="#efd2ab"/><path d="M0 148H320V174H0Z" fill="#dcb688"/>${pores([28, 74, 122, 196, 246, 292])}<path d="M0 100Q40 97 80 100T158 100V113H0Z" fill="#8fb87c"/><path d="M0 100Q40 97 80 100T158 100V104Q120 102 80 104T0 104Z" fill="#b9d6a4"/>
      ${germ(38, 66)}${germ(122, 70, 0.9)}<path d="M50 88Q58 96 66 84M108 90Q102 97 94 86" stroke="#c9503f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M69 77L70 87L61 84ZM91 79L90 89L99 86Z" fill="#c9503f"/>
      ${G(262, 84, 1, -6, `<rect x="-34" y="-16" width="68" height="32" rx="7" fill="#eebf58"/><path d="M20 -16H27Q34 -16 34 -9V9Q34 16 27 16H12Q26 6 20 -16Z" fill="#c9963a"/><path d="M-22 -4h.1M-8 5h.1M4 -6h.1M-24 8h.1" stroke="#c9963a" stroke-width="5" stroke-linecap="round"/>`)}
      <path d="M184 44V100M200 38V104M216 44V72" stroke="#6fa9c9" stroke-width="4.500" stroke-linecap="round" stroke-dasharray="12 8"/><path d="M178 110Q190 103 204 110T230 110T256 110T282 110T320 110V114H178Z" fill="#8fc3da"/>
      <path d="M210 96q8 -6 14 0l-5 5zM300 90q8 -5 13 1l-6 5zM303 68q6 -6 12 -1l-4 6z" fill="#8fb87c"/>
      <rect x="158" width="4" height="174" fill="${WHITE}"/>
      ${tl(80, 20, 'あたらしい たまご', 13)}${tl(244, 20, 'あらう・こする', 13)}
      ${tg(80, 136, 'クチクラ', 80, 106, 13)}${tl(80, 160, 'ばいきんを ふせぐ', 12.5)}${tl(244, 160, 'クチクラが とれる', 12.5)}
      <path d="M0 174H320V204H0Z" fill="#f4ede0"/><path d="M0 174H320V178H0Z" fill="#e9a79a"/>
      ${cap(178, 54, '', '#d9b98c', 13)}<g class="lb">${T(160, 200, 'から の うえの うすい まくは', 13.5)}${T(160, 220, 'みずで あらうと とれて しまう', 13.5)}</g>`);
  }

  // ---------- GPセンター ----------
  {
    const n = 'eb-gp-wash';
    const br = x => `<path d="M${x - 3} 50H${x + 3}V84H${x - 3}Z" fill="#8d979c"/><path d="M${x - 15} 80H${x + 15}V92H${x - 15}Z" fill="#4f7fa8"/><path d="M${x + 5} 80H${x + 15}V92H${x + 5}Z" fill="#3a6388"/><path d="M${[-12, -7, -2, 3, 8, 12].map(a => `${x + a} 92l${a > 0 ? 1 : -1} 14`).join('M')}" stroke="#f3ecdc" stroke-width="3.200" stroke-linecap="round"/>`;
    add(n, '320 228', 'にほんの たまごは、うまれると すぐ GPセンターに はこばれ、しょうどくえきの はいった おゆと ブラシで あらって ころす', `${bg(228, '#dce6e6')}<path d="M0 64H320M80 0V150M160 0V150M240 0V150" stroke="#c6d4d6" stroke-width="2"/><path d="M0 164H320V200H0Z" fill="#a9b4b2"/><path d="M0 164H320V168H0Z" fill="#c3ccca"/>
      ${G(284, 176, 2.300, 0, person(0, 0, 1, { top: '#f6f7f4', bottom: '#f6f7f4' }) + '<path d="M-9.500 -33Q-10 -43 0 -43T9.500 -33Q0 -37 -9.500 -33Z" fill="#fdfefc"/><path d="M4 -42.500Q10 -40 9.500 -33L5 -34.700Z" fill="#cfd8d8"/><path d="M-5 -28.500H5L4 -24.500Q0 -23 -4 -24.500Z" fill="#cfe0e6"/>')}
      <path d="M60 36H240V54H60Z" fill="#8d979c"/><path d="M60 48H240V54H60Z" fill="#6b757a"/>
      ${br(104)}${br(156)}${br(208)}${[78, 130, 182, 232].map(x => `<path d="M${x - 5} 54h10l2 8h-14z" fill="#5f6f7a"/><path d="M${x} 66l-5 46M${x} 66v44M${x} 66l5 46" stroke="#6fb0cf" stroke-width="2.800" stroke-dasharray="7 5" stroke-linecap="round"/>`).join('')}
      ${[26, 78, 130, 182, 234].map(x => egg(x, 126, 0.2)).join('')}
      <path d="M0 141H262V160H0Z" fill="#6b757a"/><path d="M0 141H262V146H0Z" fill="#98a4a8"/>${[14, 48, 82, 116, 150, 184, 218, 250].map(x => `<circle cx="${x}" cy="152" r="6" fill="#c3ccca"/><circle cx="${x}" cy="152" r="2" fill="#5f6f7a"/>`).join('')}<path d="M30 160h9v26h-9zM218 160h9v26h-9z" fill="#5f6f7a"/>
      <path d="M58 98q5 -7 0 -14t0 -14M250 98q5 -7 0 -14t0 -14" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${tl(212, 20, 'おゆ ＋ しょうどくえき', 13)}${tl(60, 20, 'GPセンター', 12)}${tl(120, 178, 'ブラシで あらう', 13)}${arrow(210, 178, 90, 20, '#d9713a', 8)}
      ${cap(200, 28, 'あらって ばいきんを ころす', '#e0b96a', 14)}`);
  }

  // ---------- きしつ（まるい ほうを おおきく） ----------
  {
    const n = 'eb-air-cell';
    add(n, '320 236', 'から の うちがわの 2まいの まくが、まるい ほうの はしで はなれて、くうきの へや「きしつ」が できる', `<defs>${clip(n)}</defs>
      ${bg(236, '#5f86a0')}<path d="M0 40L320 10M0 96L320 66M0 152L320 122M0 208L320 178" stroke="#6f97b0" stroke-width="6"/>
      ${cut(n, 'translate(286 112) scale(2.35)', -72)}
      ${G(46, 40, 1, 0, `<circle r="35" fill="#f4e6c6"/>${egg(2, 0, 0.27)}<rect x="-28" y="-23" width="21" height="46" rx="4" fill="none" stroke="#c9503f" stroke-width="2.500"/>`)}
      ${tg(42, 100, 'から', 62.5, 122, 13)}${tg(128, 24, 'そとの まく', 72, 90, 13)}${tg(224, 62, 'うちの まく', 143.5, 98, 13)}${tg(40, 178, 'きしつ', 94, 130, 14)}
      ${cap(208, 28, 'まるい ほうの はしで 2まいの まくが はなれる', '#d9b98c', 13)}`);
  }

  // ---------- ひえると ----------
  {
    const n = 'eb-air-cell-cool';
    add(n, '320 226', 'からだの なかは あたたかいので、うまれた ばかりの たまごには きしつが ほとんど ない。ひえて なかみが ちぢむと、まるい ほうに すきまが できる', `<defs>${clip(n)}</defs>
      ${bg(226, '#e8c39c')}<path d="M160 0H320V198H160Z" fill="#b9d3e0"/><path d="M0 0H160V60Q140 74 108 68Q100 80 78 72Q56 82 44 68Q18 72 0 58Z" fill="#f6efe0"/><path d="M0 40Q18 56 44 50Q58 66 78 56Q100 64 108 52Q140 58 160 44V60Q140 74 108 68Q100 80 78 72Q56 82 44 68Q18 72 0 58Z" fill="#dccfb6"/><path d="M10 24q8 8 16 0M50 36q8 8 16 0M90 34q8 8 16 0M134 28q8 8 16 0" stroke="#dccfb6" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M0 144H160V198H0Z" fill="#c9a250"/>${hay(4, 146, 150, 22)}${hay(4, 172, 150, 20, '#dcbc6a')}
      <path d="M160 142H320V198H160Z" fill="#8fb0c2"/><path d="M160 142H320V148H160Z" fill="#d9e8ee"/>
      ${shadow(80, 150, 54, 6)}${cut(n, 'translate(80 112) scale(.62)', null)}${shadow(240, 150, 54, 6)}${cut(n, 'translate(240 112) scale(.62)', -64)}
      <path d="M12 116q6 -7 0 -14t0 -14" stroke="#d9713a" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${[[184, 58], [302, 62], [308, 88]].map(([x, y]) => `<path d="M${x - 7} ${y}h14M${x - 3.5} ${y - 6}l7 12M${x + 3.5} ${y - 6}l-7 12" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/>`).join('')}
      <rect x="158" width="4" height="198" fill="${WHITE}"/><circle cx="160" cy="112" r="13" fill="${WHITE}"/><path d="M155 104L167 112L155 120Z" fill="#d9713a"/>
      ${tl(80, 18, 'うまれた とき', 13)}${tl(240, 18, 'ひえると', 13)}${tl(80, 178, 'あたたかい', 13)}${tl(240, 178, 'なかみが ちぢむ', 13)}${tg(228, 46, 'すきま', 189, 108, 13)}
      ${cap(198, 28, 'まるい ほうに きしつが できる', '#e0b96a', 14)}`);
  }

  // ---------- おおきく なる ----------
  {
    const n = 'eb-air-cell-grow', dr = (x, y, s = 1) => G(x, y, s, 0, '<path d="M0 -7C5 0 5 3 5 4.500A5 5 0 0 1 -5 4.500C-5 3 -5 0 0 -7Z" fill="#5f9fc4"/><path d="M-2 4a2.500 2.500 0 0 0 2 2.500" stroke="#d6ecf5" stroke-width="1.500" fill="none"/>');
    add(n, '320 236', 'ひにちが たつと、なかの みずが から の あなから じょうはつして、きしつが だんだん おおきく なる', `<defs>${clip(n)}</defs>
      ${bg(236, '#dbe9ee')}<path d="M0 0H320V12H0Z" fill="#b3c8d1"/><path d="M0 60H320" stroke="#c9dbe2" stroke-width="3"/>
      <path d="M0 146H320V208H0Z" fill="#b3c8d1"/>
      ${[-80, -60, -32].map((c, i) => cut(n, `translate(${54 + i * 106} 104) rotate(90) scale(.6 -.6)`, c)).join('')}
      <path d="M0 150H12Q18 170 54 170T96 150H118Q124 170 160 170T202 150H224Q230 170 266 170T308 150H320V208H0Z" fill="#9dbccb"/><path d="M0 150H12Q18 170 54 170T96 150H118Q124 170 160 170T202 150H224Q230 170 266 170T308 150H320V155H311Q302 175 266 175T221 155H205Q196 175 160 175T115 155H99Q90 175 54 175T9 155H0Z" fill="#e6f1f5"/>
      ${dr(206, 78, 0.9)}${dr(114, 92, 0.9)}${dr(214, 96, 0.9)}${dr(310, 74)}${dr(312, 102)}${dr(228, 52)}${dr(302, 48)}
      ${tl(54, 190, 'うまれて すぐ', 12.5)}${tl(160, 190, 'すこし たつ', 12.5)}${tl(266, 190, 'もっと たつ', 12.5)}
      <path d="M106 183L114 190L106 197ZM209 183L217 190L209 197Z" fill="#d9713a"/>
      ${tg(106, 26, 'きしつ', 155, 58, 13)}${tl(264, 24, 'みずが にげる', 13)}
      ${cap(208, 28, 'みずが にげて きしつが おおきく', '#e0b96a', 14)}`);
  }

  // ---------- 2しゅるいの しろみ ----------
  {
    const n = 'eb-two-whites';
    const half = `<path d="M-30 0Q-32 34 0 36Q32 34 30 0L20 7L12 -2L3 7L-6 -1L-16 7Z" fill="#efd2ab"/><path d="M30 0Q32 34 0 36Q22 26 20 7Z" fill="#d3a97c"/><path d="M-30 0Q0 -12 30 0L20 7L12 -2L3 7L-6 -1L-16 7Z" fill="#fbf3e4"/>`;
    add(n, '320 236', 'しろみは 2しゅるい。きみの まわりに もりあがる ねばりの ある「のうこう らんぱく」と、そとに ひろがる さらさらの「すいようせい らんぱく」', `${room(236, 66, '#e3dccb', '#b9835a')}<path d="M0 118H320M0 172H320" stroke="#a5734c" stroke-width="2"/>
      ${shadow(160, 158, 150, 44, 0.2)}<ellipse cx="160" cy="146" rx="148" ry="50" fill="#5f8fb0"/><ellipse cx="160" cy="142" rx="148" ry="49" fill="#86b0cb"/><ellipse cx="160" cy="143" rx="130" ry="39" fill="#6d9cbb"/>
      <path d="M50 144C46 122 84 122 104 114C136 102 196 104 222 114C250 116 280 128 272 148C268 164 232 164 206 172C170 182 130 178 104 170C78 170 54 162 50 144Z" fill="#dfe9e2" opacity=".85"/><path d="M58 150C74 162 90 164 106 164C140 174 180 172 206 166C236 160 262 158 270 146" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
      <path d="M90 146C88 124 118 112 160 112S234 124 232 146C230 160 198 166 160 166S92 160 90 146Z" fill="#c3c9a8"/><path d="M92 140C92 116 122 104 160 104S230 116 230 140C228 154 198 160 160 160S94 154 92 140Z" fill="#f1f2e2"/><path d="M106 128Q118 114 142 111" stroke="${WHITE}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M122 126Q122 90 160 90T198 126Q196 142 160 142T122 126Z" fill="#e08f2a"/><path d="M123 122Q124 90 160 90T192 118Q186 134 156 134T123 122Z" fill="#f2ae37"/><path d="M136 108Q142 98 156 97" stroke="#fbdf95" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${tg(88, 48, 'のうこう らんぱく', 108, 142, 13)}${tl(88, 26, 'ねばって もりあがる', 12)}${tg(240, 48, 'すいようせい らんぱく', 252, 144, 12)}${tl(240, 26, 'さらさら ひろがる', 12)}${tg(178, 78, 'きみ', 166, 118, 13)}
      <g transform="translate(34 178) rotate(-10) scale(.62)">${half}</g><g transform="translate(288 180) rotate(14) scale(.62)">${half}</g>
      ${cap(208, 28, 'ひらたい おさらに わった ところ', '#d9b98c', 14)}`);
  }
})();
