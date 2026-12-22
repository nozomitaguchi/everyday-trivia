// 場面の図：はみがきこ（きほん・ざいりょう・フッそ・つくりかた の 記事の中の図）
(() => {
  const { INK, WHITE, T, tag, num, arrow, bg, room, shadow, cloud, sun, person, drop, add } = window.AHA_SCENE;
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const len = s => [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : 1), 0);
  const at = (x, y, s, k = 1, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${k === 1 ? '' : ` scale(${k})`}">${s}</g>`;
  // 2行の名札
  const tag2 = (cx, cy, a, b, tx, ty, z = 12) => { const w = Math.max(len(a), len(b)) * z + 18; return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${(cx - w / 2).toFixed(1)}" y="${cy - 18}" width="${w.toFixed(1)}" height="36" rx="13" fill="${WHITE}"/>${T(cx, cy - 3.5, a, z)}${T(cx, cy + 12, b, z)}</g>`; };
  const TOOTH = 'M-22 -26C-16 -34 -6 -32 0 -28C6 -32 16 -34 22 -26C28 -16 24 -4 20 4C16 14 16 28 10 30C4 32 4 16 0 16S-4 32 -10 30C-16 28 -16 14 -20 4C-24 -4 -28 -16 -22 -26Z';
  const tooth = (c = WHITE, d = '#dcdfda') => `<path d="${TOOTH}" fill="${c}"/><path d="M12 -31C16 -31 20 -29 22 -26C28 -16 24 -4 20 4C16 14 16 28 10 30Q7 30 6 24C10 10 22 -4 12 -31Z" fill="${d}"/>`;
  // みどり=フッそ、きいろ=さん、みずいろの しかく=リンさんカルシウム
  const f = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${(r * 0.34).toFixed(1)}" fill="#cde8d6"/>`;
  const acid = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e5b844"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.5" fill="#fbf1c9"/>`;
  const cube = (x, y, s = 9) => `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="2" fill="#8fc3da"/><path d="M${x - s / 2 + 2} ${y - s / 2 + 2.2}h${s - 5}" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>`;
  const all = (l, g, ...a) => l.map(([x, y]) => g(x, y, ...a)).join('');
  const germ = (x, y, s, sad) => at(x, y, `<path d="M-13 0L-19 -3M-10 -9L-14 -14M0 -13V-19M10 -9L14 -14M13 0L19 -3M-9 9L-12 14M9 9L12 14" stroke="#6f5a99" stroke-width="3" stroke-linecap="round"/><circle r="13.5" fill="#9079bb"/><path d="M5 -12.5A13.5 13.5 0 0 1 0 13.5Q12 4 5 -12.5Z" fill="#6f5a99"/><circle cx="-4.500" cy="-2" r="1.8" fill="${INK}"/><circle cx="4.500" cy="-2" r="1.8" fill="${INK}"/><path d="${sad ? 'M-4 6Q0 3 4 6' : 'M-4 4Q0 8 4 4'}" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`, s);
  const bub = (x, y, s) => `<circle cx="${x}" cy="${y}" r="${s}" fill="#e3f2f7" stroke="#8dbbd3" stroke-width="1"/><circle cx="${x - s * 0.35}" cy="${y - s * 0.35}" r="${(s * 0.25).toFixed(1)}" fill="#fff"/>`;
  const no = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  const ok = (x, y, r = 11, o = 1) => `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="${r}" fill="#4d8a63"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.4}l${r * 0.6} ${-r * 0.75}" stroke="#fff" stroke-width="${r * 0.26}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  // はみがきこの チューブ。(0,0) が くちの先、右むき
  const tube = (l, w, c = '#6a98bd', d = '#4f7fa8') => `<path d="M${-l} ${-w / 2}h7V${w / 2}h-7Z" fill="#b7c4c9"/><path d="M${-l + 7} ${-w / 2}L-16 ${-w * 0.36}L-8 ${-w * 0.17}V${w * 0.17}L-16 ${w * 0.36}L${-l + 7} ${w / 2}Z" fill="${WHITE}"/><path d="M${-l * 0.82} ${-w * 0.47}L${-l * 0.36} ${-w * 0.405}V${w * 0.405}L${-l * 0.82} ${w * 0.47}Z" fill="${c}"/><path d="M${-l + 7} ${w * 0.2}L-8 ${w * 0.08}V${w * 0.17}L-16 ${w * 0.36}L${-l + 7} ${w / 2}Z" fill="${d}" opacity=".45"/><rect x="-9" y="${-w * 0.17}" width="9" height="${w * 0.34}" rx="1.5" fill="#cfd9dc"/>`;
  // はブラシ。(0,0) が けの つけねの 左、柄は右へ
  const brush = (l, w = 44, hair = `<path d="M0 -20H${w}V0H0Z" fill="${WHITE}"/><path d="${R(Math.floor(w / 8), i => `M${6 + i * 8} -19V0`)}" stroke="#a9cbd6" stroke-width="2.6"/>`) => `${hair}<path d="M-8 0H${w + 6}L${w + 30} 2H${l - 6}Q${l} 2 ${l} 8T${l - 6} 14H${w + 26}L${w} 11H-8Q-13 11 -13 5.5T-8 0Z" fill="#e5b844"/><path d="M-12 7H${w}L${w + 26} 10H${l}Q${l} 14 ${l - 6} 14H${w + 26}L${w} 11H-8Q-12 11 -12 7Z" fill="#c4972c"/>`;
  // ビーカー。(x, y) が そこの まんなか
  const bk = (x, y, w, h, lv, c, d, more = '') => `<path d="M${x - w / 2} ${y - h}H${x + w / 2}V${y - 6}Q${x + w / 2} ${y} ${x + w / 2 - 6} ${y}H${x - w / 2 + 6}Q${x - w / 2} ${y} ${x - w / 2} ${y - 6}Z" fill="#eef7f8" opacity=".75"/><path d="M${x - w / 2 + 3} ${y - lv}H${x + w / 2 - 3}V${y - 7}Q${x + w / 2 - 3} ${y - 3} ${x + w / 2 - 8} ${y - 3}H${x - w / 2 + 8}Q${x - w / 2 + 3} ${y - 3} ${x - w / 2 + 3} ${y - 7}Z" fill="${c}"/><ellipse cx="${x}" cy="${y - lv}" rx="${w / 2 - 3}" ry="4" fill="${d}"/>${more}<path d="M${x - w / 2 - 3} ${y - h}H${x + w / 2 + 3}" stroke="#a9c6cf" stroke-width="3" stroke-linecap="round"/><path d="M${x - w / 2 + 7} ${y - h + 8}V${y - 12}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
  const heap = (x, y, w, h, c = WHITE, d = '#d3dadd') => `<path d="M${x - w} ${y}Q${x - w * 0.4} ${y - h * 1.05} ${x} ${y - h}T${x + w} ${y}Z" fill="${c}"/><path d="M${x} ${y - h}Q${x + w * 0.5} ${y - h * 0.9} ${x + w} ${y}H${x + w * 0.35}Q${x + w * 0.4} ${y - h * 0.6} ${x} ${y - h}Z" fill="${d}"/>`;
  const dish = (x, y, w, c = '#6a98bd', d = '#4f7fa8') => `<path d="M${x - w} ${y}H${x + w}Q${x + w - 3} ${y + 15} ${x + w * 0.45} ${y + 15}H${x - w * 0.45}Q${x - w + 3} ${y + 15} ${x - w} ${y}Z" fill="${c}"/><path d="M${x + w * 0.5} ${y}H${x + w}Q${x + w - 3} ${y + 15} ${x + w * 0.45} ${y + 15}H${x + w * 0.1}Q${x + w * 0.5} ${y + 13} ${x + w * 0.5} ${y}Z" fill="${d}"/>`;
  // タイルの かべと だい
  const bath = (h, y, w = '#cfe5e6', c = '#eee7da') => `${bg(h, w)}<path d="${R(Math.ceil(y / 50), i => `M0 ${50 * i + 40}H320M${i % 2 ? 40 : 80} ${50 * i - 10}v50M${i % 2 ? 200 : 260} ${50 * i - 10}v50`)}" stroke="#fff" opacity=".45" stroke-width="2.5"/><rect y="${y}" width="320" height="${h - y}" fill="${c}"/><rect y="${y}" width="320" height="5" fill="${WHITE}"/><rect y="${y + 5}" width="320" height="4" fill="#2a2924" opacity=".12"/>`;
  const mouth = (h, y) => `${bg(h, '#b8645f')}<path d="M0 0H320V26Q160 56 0 26Z" fill="#a3524e"/><path d="M0 ${y}Q80 ${y - 16} 160 ${y}T320 ${y}V${h}H0Z" fill="#e3988f"/><path d="M0 ${y + 28}Q160 ${y + 14} 320 ${y + 28}V${h}H0Z" fill="#cf7f78"/>`;
  const lens = (x, y, r, rot = 45) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M${r} 0H${r + 26}" stroke="#8a6449" stroke-width="8" stroke-linecap="round"/></g><circle cx="${x}" cy="${y}" r="${r}" fill="#dff0f5" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#5d6c75" stroke-width="5"/><path d="M${x - r * 0.6} ${y - r * 0.25}Q${x - r * 0.45} ${y - r * 0.6} ${x - r * 0.1} ${y - r * 0.66}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const W = (x, y, s, z = 13) => T(x, y, s, z, '#fff', 'middle', 700);

  // ---------- きほん ----------
  add('tp-enamel-dentin', '320 236', '250いかのはみがきこをいっしょうただしくつかっても、ぞうげしつのけずれはすこしで、エナメルしつはほとんどけずれない。つよくみがきすぎることもすりへりのげんいんになる', `
    ${bg(236, '#b8645f')}<path d="M0 0H320V24Q160 52 0 24Z" fill="#a3524e"/>
    <path d="M0 122Q30 104 62 126L82 236H0Z" fill="#e3988f"/><path d="M134 170Q156 150 200 158T320 152V236H118Z" fill="#e3988f"/><path d="M0 178Q40 168 74 182L82 236H0ZM124 206Q210 186 320 194V236H118Z" fill="#cf7f78"/>
    <path d="M58 124V84Q62 56 100 56T142 84V128Z" fill="#ecd08c"/><path d="M118 58Q142 64 142 84V128H118Z" fill="#d6b468"/><path d="M56 112C60 150 66 190 76 236H124C134 200 139 180 141 160Q132 146 142 130L144 110Z" fill="#ecd08c"/><path d="M118 100L144 110L142 130Q132 146 141 160C139 180 134 200 124 236H104C118 196 124 150 118 100Z" fill="#d6b468"/>
    <path d="M58 122C40 92 42 44 66 34C82 28 90 38 100 38S120 28 136 34C160 44 160 92 142 128C137 122 138 108 134 92C126 66 114 64 100 66S72 66 66 92C62 106 64 114 58 122Z" fill="${WHITE}"/><path d="M128 32C162 40 160 92 142 128C137 122 138 108 134 92C140 70 140 48 128 32Z" fill="#dcdfda"/><path d="M54 84Q50 58 66 45" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M100 104C92 104 90 116 92 130C94 170 98 200 98 236H103C104 200 107 170 109 130C110 116 108 104 100 104Z" fill="#dd9a86"/>
    <rect x="186" y="136" width="126" height="92" rx="14" fill="#cfe5e6"/><path d="M186 204H312V214Q312 228 298 228H200Q186 228 186 214Z" fill="#e3988f"/>
    ${at(234, 197, tooth('#fffdf8'), 0.8)}<path d="M186 208Q240 198 312 208V214Q312 228 298 228H200Q186 228 186 214Z" fill="#e3988f"/>
    <path d="M216 164l-7 13M224 164l-4 13M232 164l2 13M240 164l5 13M248 164l8 13" stroke="#7fa9bd" stroke-width="3.500" stroke-linecap="round"/><path d="M208 154H262L276 157H312V167H274L262 165H208Q203 160 208 154Z" fill="#e5b844"/><path d="M206 161H262L276 163H312V167H274L262 165H208Z" fill="#c4972c"/>
    ${arrow(290, 184, 90, 10, '#c97f3e', 6)}${arrow(268, 184, 270, 10, '#c97f3e', 6)}${no(195, 145, 9)}
    ${tag2(240, 34, 'エナメルしつ', 'ほとんど けずれない', 146, 62)}${tag2(238, 92, 'ぞうげしつ', 'でた ところは すこし', 136, 145)}
    ${tag(35, 206, 'はぐき', 50, 152)}${tag(248, 221, 'つよく ゴシゴシ', null, null, 11.5)}`);

  {
    const lab = (x, y, w, c, a, b) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="42" rx="4" fill="${c}"/>${W(x, y + 17, a, 12.5)}${W(x, y + 34, b, 12.5)}`;
    const bottle = (x, c, d, l) => `<path d="M${x - 16} 34H${x + 16}V56H${x - 16}Z" fill="${WHITE}"/><path d="M${x + 5} 34H${x + 16}V56H${x + 5}Z" fill="#cfd9dc"/><path d="M${x - 18} 56H${x + 18}Q${x + 41} 64 ${x + 41} 84V166Q${x + 41} 172 ${x + 35} 172H${x - 35}Q${x - 41} 172 ${x - 41} 166V84Q${x - 41} 64 ${x - 18} 56Z" fill="${c}"/><path d="M${x + 18} 56Q${x + 41} 64 ${x + 41} 84V166Q${x + 41} 172 ${x + 35} 172H${x + 24}Q${x + 32} 110 ${x + 12} 56Z" fill="${d}"/><path d="M${x - 33} 90Q${x - 33} 72 ${x - 20} 66" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>${l}`;
    add('tp-look-label', '320 236', 'はこのおもてやうらで、いやくぶがいひん・やくようのもじと、えきたいはみがき・せんこうえきのもじをさがして、どのなかまかをよむ', `
      ${bath(236, 170)}${shadow(66, 174, 52, 5)}${shadow(168, 174, 46, 5)}${shadow(266, 174, 46, 5)}
      <path d="M18 50H98L108 42H28Z" fill="#fff"/><path d="M98 50L108 42V164L98 172Z" fill="#a9b9c0"/><rect x="18" y="50" width="80" height="122" fill="${WHITE}"/><path d="M18 156H98V172H18Z" fill="#6a98bd"/>
      ${lab(58, 58, 74, '#5f9f7f', 'いやく', 'ぶがいひん')}<rect x="25" y="110" width="66" height="22" rx="11" fill="#dcefe2"/>${T(58, 126, 'やくよう', 13)}
      ${bottle(168, '#a9d3e4', '#7fb3cb', lab(168, 88, 70, '#4f7fa8', 'えきたい', 'はみがき'))}
      ${at(146, 146, brush(56, 22, `<path d="M0 -10H22V0H0Z" fill="${WHITE}"/><path d="M5 -9V0M11 -9V0M17 -9V0" stroke="#7fa9bd" stroke-width="2"/>`), 0.8)}
      ${bottle(266, '#cdbfe0', '#a893c6', lab(266, 88, 70, '#7a62a8', 'せんこう', 'えき'))}
      <path d="M252 138H280L277 164H255Z" fill="#eef7f8"/><path d="M253.500 150H278.500L277 164H255Z" fill="#6fb0d0"/>
      ${tag(168, 190, 'みがく')}${tag(266, 190, 'ゆすぐ だけ')}
      ${lens(48, 200, 17, 145)}${T(194, 226, 'はこの もじを よみくらべる', 13)}`);
  }

  // ---------- ざいりょう ----------
  const rock = (x, y, s) => at(x, y, '<path d="M-24 0L-28 -14L-14 -28L6 -32L24 -18L28 0Z" fill="#dedacd"/><path d="M6 -32L24 -18L28 0H8L2 -16Z" fill="#b5b0a0"/><path d="M-14 -28L6 -32L2 -16L-16 -12Z" fill="#f4f1e6"/>', s);
  add('tp-src-calcium-phosphate', '320 226', 'リンさんすいそカルシウムは、せっかいいしからつくるせっかいにゅうを、リンさんでちゅうわしてつくる。よごれをおとすしろいこな', `
    ${bg(226, '#e3ead9')}<path d="M0 0H92V152H0Z" fill="#cfe5ee"/>${cloud(34, 24, 0.7)}<path d="M0 152V74L20 62L34 66V84L56 88V108L80 112L92 122V152Z" fill="#e8e4d6"/><path d="M0 98L34 102V84L56 88V108L80 112L92 122V152H0Z" fill="#cdc7b4"/><path d="M0 126Q50 112 92 134V152H0Z" fill="#8fb583"/><path d="M78 0H100V152H78Z" fill="#e3ead9"/><path d="M78 0h5V152h-5z" fill="${WHITE}"/>
    <rect y="150" width="320" height="76" fill="#c9a27c"/><rect y="150" width="320" height="7" fill="#e3c69d"/>
    ${shadow(42, 170, 38, 5)}${rock(32, 168, 0.95)}${rock(62, 171, 0.55)}
    ${arrow(104, 136, 90, 8)}
    ${shadow(134, 170, 32, 5)}${bk(134, 168, 54, 66, 42, '#fbfbf6', '#fff')}
    <path d="M158 62L190 44L198 58L166 76L154 82Q150 78 158 62Z" fill="#eef7f8"/><path d="M162 66L194 50L198 58L166 76L154 82Q152 80 156 74Z" fill="#f0b27a"/>${drop(150, 93, 4, 0, '#e09d62')}${drop(144, 107, 3.5, 0, '#e09d62')}
    ${arrow(182, 136, 90, 12)}
    ${shadow(220, 172, 34, 5)}${heap(220, 157, 26, 27)}${dish(220, 155, 32)}
    ${arrow(264, 136, 90, 8)}
    ${at(290, 138, `${tooth()}<path d="M-20 -22Q-4 -34 8 -20Q2 -4 -14 -8Z" fill="#b99b63" opacity=".75"/>${R(7, i => `<circle cx="${-14 + i * 5}" cy="${-8 + (i % 3) * 5}" r="2.200" fill="#9fb0b8"/>`)}`, 0.88)}
    ${tag(50, 196, 'せっかいいし', 40, 160)}${tag(148, 189, 'せっかいにゅう', 134, 146)}${tag(226, 30, '＋ リンさん', 188, 58)}${tag(228, 100, 'しろい こな', 220, 142)}${tag2(269, 72 - 6, 'よごれを', 'こすりとる', 286, 124, 11.5)}
    ${T(204, 217, '「リンさん すいそ カルシウム」', 13)}`);

  add('tp-src-silica', '320 268', 'ケイさんナトリウムのえきにりゅうさんをいれると、しろいシリカがしずむ。こして、かわかして、くだいて、つぶをそろえる', `
    ${bg(268, '#dfe6e3')}<rect y="110" width="320" height="12" fill="#b98d61"/><rect y="110" width="320" height="4" fill="#d8b588"/><path d="M0 122H320V128H0Z" fill="#2a2924" opacity=".1"/><rect y="208" width="320" height="60" fill="#d8bd97"/><rect y="208" width="320" height="5" fill="#ecd3ae"/>
    ${bk(52, 110, 56, 58, 38, '#cfe3ea', '#e6f2f6')}<path d="M64 24h9v26l-4.500 7l-4.500 -7z" fill="#eef7f8"/><path d="M64 36h9v14l-4.500 7l-4.500 -7z" fill="#e5b844"/><path d="M63 14Q68.500 6 74 14V25H63Z" fill="#c9634e"/>${drop(68.5, 66, 3, 0, '#e5b844')}
    ${arrow(108, 84, 90, 14)}
    ${bk(146, 110, 56, 58, 38, '#d8e8ee', '#e6f2f6', `<path d="M121 94Q133 88 146 93T171 92V102Q171 107 166 107H126Q121 107 121 102Z" fill="#fff"/><path d="M121 100Q146 96 171 99V102Q171 107 166 107H126Q121 107 121 102Z" fill="#d3dadd"/>${all([[130, 84], [142, 80], [154, 85], [163, 79]], (x, y) => `<circle cx="${x}" cy="${y}" r="2.400" fill="#fff"/>`)}`)}
    ${heap(228, 110, 32, 24, '#e6cf9d', '#cdb079')}<path d="M270 66H302L298 110H274Z" fill="#eaf5f7"/><path d="M271.500 84H300.500L298 110H274Z" fill="#a9d3e4"/><path d="M292 66H302L298 110H290Z" fill="#8fb6c4" opacity=".5"/><path d="M276 71L278 100" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 160H62L45 180V192H35V180Z" fill="#8fa3ad"/><path d="M46 160H62L45 180V192H40Z" fill="#6f7f88"/>${heap(40, 160, 18, 11)}${drop(40, 200, 3)}<path d="M22 208H58V212H22Z" fill="#6a98bd"/>
    <path d="M94 196H146V204H94Z" fill="#8d9ca4"/>${heap(120, 196, 24, 12)}<path d="M104 178q4 -4 0 -8t0 -8M120 178q4 -4 0 -8t0 -8M136 178q4 -4 0 -8t0 -8" stroke="#e09d62" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M100 204v4M140 204v4" stroke="#6f7f88" stroke-width="5"/>
    ${heap(200, 190, 20, 9)}${dish(200, 188, 25, '#b7bdbf', '#8d9499')}<path d="M192 204h16v4h-16z" fill="#8d9499"/><path d="M206 184L220 156" stroke="#8a6449" stroke-width="8" stroke-linecap="round"/><path d="M203 188L206 182" stroke="#a87c52" stroke-width="11" stroke-linecap="round"/>
    <rect x="254" y="166" width="52" height="14" rx="3" fill="#c9a27c"/><rect x="290" y="166" width="16" height="14" rx="3" fill="#a87c52"/>${heap(280, 166, 20, 9)}<path d="M256 180H304" stroke="#6f7f88" stroke-width="3" stroke-dasharray="3 2"/>${R(8, i => `<circle cx="${262 + i * 5}" cy="${187 + (i % 3) * 5}" r="1.700" fill="#fff"/>`)}${heap(280, 209, 22, 9)}
    ${tag(118, 18, 'りゅうさん', 69, 42)}${tag(52, 134, 'みずガラス', 40, 92)}${tag(146, 134, 'しろく しずむ', 146, 101)}${tag2(258, 42, 'すなや ガラスと', 'おなじ なかま')}
    ${[[22, 'こす'], [88, 'かわかす'], [176, 'くだく']].map(([x, s], i) => `${num(x, 226, i + 1)}${T(x + 14, 230.5, s, 12, '', 'start')}`).join('')}${num(248, 226, 4)}${T(262, 230.5, 'つぶを', 12, '', 'start')}${T(262, 246, 'そろえる', 12, '', 'start')}
    ${T(132, 257, 'シリカ（むすい ケイさん）', 13.5)}`);

  const olive = (x, y, r) => at(x, y, '<ellipse rx="9" ry="12" fill="#7d9a4a"/><path d="M3 -11.300A9 12 0 0 1 0 12Q8 2 3 -11.300Z" fill="#5f7a35"/><ellipse cx="-3" cy="-5" rx="1.800" ry="3" fill="#c5d69a"/>', 1, r);
  add('tp-src-glycerin', '320 226', 'グリセリンは、あぶらをぶんかいするとできる、あまくてとろりとしたえき。みずをひきよせて、はみがきこがかわかないようにする', `
    ${bg(226, '#f3e6d6')}<rect x="196" width="124" height="150" fill="#cfe5e6"/><path d="M196 44H320M196 96H320M258 0V44M228 44V96M290 44V96M258 96V150" stroke="#e3f0f0" stroke-width="2.500"/><rect x="194" width="5" height="150" fill="${WHITE}"/>
    <rect y="150" width="320" height="76" fill="#d8bd97"/><rect y="150" width="320" height="6" fill="#ecd3ae"/>
    <path d="M4 40Q34 38 72 66" stroke="#8a7a4e" stroke-width="3.500" fill="none" stroke-linecap="round"/>${[[22, 40, -30], [40, 45, 150], [56, 54, -20], [70, 65, 40]].map(([x, y, r]) => at(x, y, '<path d="M0 0Q12 -9 28 0Q12 7 0 0Z" fill="#7fa37a"/>', 1, r)).join('')}${olive(30, 62, 8)}${olive(50, 72, -6)}
    ${shadow(48, 172, 34, 5)}<path d="M38 100H56V114Q70 122 70 134V166Q70 171 65 171H29Q24 171 24 166V134Q24 122 38 114Z" fill="#eaf0d2"/><path d="M27 138H67V165Q67 168 64 168H30Q27 168 27 165Z" fill="#d9bf4a"/><path d="M56 138H67V165Q67 168 64 168H52Q57 156 56 138Z" fill="#b89a2e"/><rect x="36" y="92" width="22" height="10" rx="3" fill="#a87c52"/>
    ${arrow(112, 138, 90, 24)}
    ${shadow(146, 172, 34, 5)}${bk(146, 170, 52, 48, 28, '#f3dc8f', '#fbeebd')}<path d="M150 88L146 144" stroke="#b7c4c9" stroke-width="5" stroke-linecap="round"/><path d="M143 112Q139 130 142 144H152Q152 128 151 112Z" fill="#f3dc8f"/>
    ${arrow(190, 138, 90, 7)}
    ${shadow(262, 173, 56, 5)}${at(232, 156, `<g transform="scale(-1 1)">${tube(84, 34)}</g>`)}<path d="M233 151C222 146 214 150 212 158C208 162 206 168 210 171H238C240 164 238 160 233 161Z" fill="#8fd0c4"/><path d="M233 161C238 160 240 164 238 171H224Q234 168 233 161Z" fill="#69b3a7"/>
    ${drop(206, 108, 5)}${drop(228, 100, 5)}${drop(250, 108, 5)}${arrow(214, 141, 165, 14, '#6fa9ca', 5)}${arrow(227, 140, 180, 16, '#6fa9ca', 5)}${arrow(240, 141, 195, 14, '#6fa9ca', 5)}
    ${tag(54, 18, 'オリーブ など')}${tag(48, 190, 'あぶら', 46, 156)}${tag(90, 112, 'わける', null, null, 11.5)}${tag(146, 190, 'グリセリン', 146, 158)}${tag(258, 78, 'みずを ひきよせる', null, null)}
    ${T(222, 215, 'かわいて かたまらない', 13)}`);

  const hexa = (x, y, c, d) => at(x, y, `<path d="M0 -17L15 -8.500V8.500L0 17L-15 8.500V-8.500Z" fill="${c}"/><path d="M0 0L15 -8.500V8.500L0 17Z" fill="${d}"/><path d="M0 -17L15 -8.500L0 0L-15 -8.500Z" fill="#fff" opacity=".5"/>`);
  const H = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#e09d62"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.600" fill="#fdebd3"/>`;
  const sugar = (x, y, c, d) => `<path d="M${x} ${y}h13v13h-13z" fill="${c}"/><path d="M${x} ${y}l4 -4h13l-4 4z" fill="#fff"/><path d="M${x + 13} ${y}l4 -4v13l-4 4z" fill="${d}"/>`;
  add('tp-src-sorbitol', '320 244', 'ソルビットは、ブドウとうにすいそをくっつけてつくる。リンゴやナナカマドのみにもすこしはいっている。あまさはさとうのやくはんぶん', `
    ${bg(244, '#d6e8e4')}<path d="M0 100Q90 82 200 98Q270 102 320 92V150H0Z" fill="#a9c79a"/><rect y="138" width="320" height="106" fill="#c9a27c"/><rect y="138" width="320" height="6" fill="#e3c69d"/>
    ${shadow(46, 132, 28, 4)}${hexa(30, 114, '#f3dc8f', '#d9bf6a')}${hexa(62, 114, '#f3dc8f', '#d9bf6a')}${hexa(46, 88, '#f3dc8f', '#d9bf6a')}
    ${H(92, 78)}${H(104, 68)}${H(116, 78)}${arrow(122, 104, 90, 28)}
    ${shadow(164, 132, 28, 4)}${hexa(148, 114, '#fffdf8', '#cfd9dc')}${hexa(180, 114, '#fffdf8', '#cfd9dc')}${hexa(164, 88, '#fffdf8', '#cfd9dc')}${H(164, 69)}${H(180, 95)}${H(147, 95)}${H(195, 122)}${H(133, 122)}
    <path d="M216 6Q270 14 320 2" stroke="#8a6449" stroke-width="6" fill="none"/>${[[226, 10, 60], [262, 12, 110], [304, 8, 70]].map(([x, y, r]) => at(x, y, '<path d="M0 0Q12 -11 28 0Q12 9 0 0Z" fill="#5f9f7f"/><path d="M0 0H28Q12 9 0 0Z" fill="#4d8a63"/>', 1, r)).join('')}
    <path d="M246 12V28" stroke="#8a6449" stroke-width="2.500"/><path d="M246 30C236 22 222 28 223 44C224 60 236 68 246 63C256 68 268 60 269 44C270 28 256 22 246 30Z" fill="#c9634e"/><path d="M256 26C270 28 270 46 266 54C260 66 252 66 246 63Q264 52 256 26Z" fill="#a84c39"/><ellipse cx="233" cy="39" rx="3" ry="6" fill="#e9a896" transform="rotate(20 233 39)"/>
    <path d="M294 8V34M294 24L283 38M294 24L305 38M294 32L290 46M294 32L300 47" stroke="#8a6449" stroke-width="1.800"/>${all([[283, 40], [305, 40], [294, 38], [289, 48], [300, 49], [278, 48], [311, 48]], (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#d9553f"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.300" fill="#f7c9bd"/>`)}
    ${tag(46, 58, 'ブドウとう', 40, 82)}${tag(104, 26, '＋ すいそ', 104, 68)}${tag(172, 44, 'ソルビット', 167, 82)}${tag2(253, 86, 'リンゴや ナナカマド', 'にも すこし', null, null, 11.5)}
    ${T(12, 166, 'あまさ', 13, '', 'start', 700)}${T(12, 189, 'さとう', 13, '', 'start')}${T(12, 221, 'ソルビット', 13, '', 'start')}
    ${R(10, i => sugar(88 + i * 18, 178, '#f6f3ea', '#d8d0bd'))}${R(5, i => sugar(88 + i * 18, 210, '#f6f3ea', '#d8d0bd'))}${tag(226, 216, 'やく はんぶん')}`);

  const zig = (x, y, n = 6, c = '#8a6a4a') => `<path d="M${x} ${y}${R(n, i => `l9 ${i % 2 ? 7 : -7}`)}" stroke="${c}" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  add('tp-src-sls', '320 268', 'あわのもとラウリルりゅうさんナトリウムは、ヤシのあぶらからつくるながいアルコールに、りゅうさんをくっつけてつくる。みずとあぶらのりょうほうになじむ', `
    ${bg(268, '#cfe5ee')}<rect y="86" width="320" height="22" fill="#6fa9ca"/><path d="M0 104Q90 90 200 102T320 98V134H0Z" fill="#ecd9b0"/>${cloud(268, 24, 0.8)}
    <path d="M18 112Q12 70 32 38L38 40Q24 72 28 112Z" fill="#a87c52"/>${[-160, -120, -70, -20, 15, 50].map(r => at(35, 38, '<path d="M0 0Q18 -13 40 4Q18 0 0 0Z" fill="#4d8a63"/>', 1, r)).join('')}<circle cx="29" cy="45" r="6" fill="#7d5a3c"/><circle cx="41" cy="46" r="6" fill="#8a6449"/>
    ${shadow(66, 114, 18, 3)}<circle cx="66" cy="98" r="17" fill="#8a6449"/><path d="M72 82A17 17 0 0 1 66 115Q80 100 72 82Z" fill="#6b4a35"/>${all([[58, 92], [66, 90], [62, 99]], (x, y) => `<circle cx="${x}" cy="${y}" r="2.200" fill="#4a3426"/>`)}
    ${arrow(108, 98, 90, 14)}${zig(120, 101, 7)}${arrow(212, 98, 90, 14)}${zig(224, 101, 7)}<circle cx="294" cy="94" r="9" fill="#c9634e"/><circle cx="291" cy="91" r="3" fill="#f0b8a9"/>
    <path d="M0 134H320V268H0Z" fill="#a9d3e4"/><path d="M0 134H320V139H0Z" fill="${WHITE}"/><path d="M0 206Q160 192 320 206V268H0Z" fill="#8fc0d6"/>
    ${[[24, 158, 13], [48, 172, 9], [20, 186, 10], [294, 220, 12], [272, 232, 8], [302, 196, 8], [30, 210, 8]].map(a => bub(...a)).join('')}
    ${R(10, i => { const a = i * 36 - 90; return `<g transform="translate(110 192) rotate(${a})"><path d="M15 0l5 -4l5 8l5 -8l4 4" stroke="#8a6a4a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="38" r="6" fill="#c9634e"/></g>`; })}
    <circle cx="110" cy="192" r="21" fill="#c9a04a" opacity=".88"/><path d="M118 173A21 21 0 0 1 104 212Q124 202 118 173Z" fill="#a37d30" opacity=".7"/>
    ${tag(108, 18, 'ヤシの み', 72, 90)}${tag(160, 60, 'ながい アルコール', 152, 96, 11.5)}${tag(270, 60, '＋ りゅうさん', 294, 90, 11.5)}
    ${tag2(232, 162, 'みずに なじむ', 'あたま', 146, 180)}${tag2(218, 206, 'あぶらに なじむ', 'しっぽ', 134, 199)}
    ${T(160, 259, 'あわが たって、よごれを つつむ', 13)}`);

  const fib = (x, y, n, w = 60, c = '#7fae86') => R(n, i => `<path d="M${x} ${y + i * 11}q${w / 4} -8 ${w / 2} 0t${w / 2} 0" stroke="${i % 2 ? c : '#5f9f7f'}" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  add('tp-src-cmc', '320 242', 'CMCは、きのパルプやめんのせんいを、くすりとはんのうさせてつくる。かみとおなじせんいが、みずをかかえてとろみをだす', `
    ${bg(242, '#d9e8d3')}${[[14, 1], [60, 0.8], [98, 0.7]].map(([x, s]) => at(x, 118, '<path d="M-3 0V-30H3V0Z" fill="#8a6449"/><path d="M0 -92L-22 -26H22Z" fill="#6fa583"/><path d="M0 -92L22 -26H4Z" fill="#5a9070"/>', s)).join('')}<path d="M0 116Q70 104 140 118V160H0Z" fill="#a9c79a"/>
    <path d="M112 0H320V160H112Z" fill="#efe3cc"/><path d="M112 0h5V160h-5z" fill="${WHITE}"/><g transform="translate(50 24) scale(.88)"><path d="M42 150Q47 130 44 116" stroke="#7d8a4e" stroke-width="3.500" fill="none"/><path d="M28 110Q44 124 62 110L52 122H36Z" fill="#8a6449"/><circle cx="35" cy="102" r="11" fill="#fff"/><circle cx="54" cy="102" r="11" fill="#e6eaea"/><circle cx="45" cy="95" r="12" fill="${WHITE}"/><circle cx="45" cy="107" r="9" fill="#fff"/></g><rect y="152" width="320" height="90" fill="#c9a27c"/><rect y="152" width="320" height="6" fill="#e3c69d"/>
    ${shadow(38, 174, 36, 5)}<g transform="translate(-2 24) scale(.86)"><path d="M14 140H74V172H14A8 16 0 0 1 14 140Z" fill="#a87c52"/><path d="M12 160H74V172H14Q9 170 8 160Z" fill="#865e3a"/><ellipse cx="74" cy="156" rx="9" ry="16" fill="#ecd3ae"/><ellipse cx="74" cy="156" rx="5.500" ry="10" fill="none" stroke="#c9a27c" stroke-width="2"/><circle cx="74" cy="156" r="2" fill="#c9a27c"/></g>
    
    ${arrow(133, 140, 90, 10)}
    ${shadow(170, 174, 38, 4)}<rect x="136" y="116" width="68" height="58" rx="8" fill="#f8efdc"/><path d="M136 164H204V166Q204 174 196 174H144Q136 174 136 166Z" fill="#dcc9a5"/>${fib(143, 128, 4, 54)}
    <path d="M160 64H180V76L186 84V100Q186 104 182 104H158Q154 104 154 100V84L160 76Z" fill="#a9c6e0"/><path d="M174 64H180V76L186 84V100Q186 104 182 104H172Q178 90 174 64Z" fill="#7da5c6"/><rect x="158" y="57" width="24" height="8" rx="2" fill="#4f7fa8"/>
    ${arrow(232, 140, 90, 14)}
    ${shadow(274, 174, 36, 5)}${bk(274, 172, 62, 54, 36, '#cfe8e6', '#e6f5f3', fib(250, 146, 2, 48))}<path d="M290 84L276 104" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/><ellipse cx="272" cy="108" rx="9" ry="5" fill="#a87c52"/><path d="M265 109H279Q278 124 281 137H262Q267 124 265 109Z" fill="#b5dcd8"/>${drop(256, 163, 3)}${drop(274, 166, 3)}${drop(292, 163, 3)}
    ${tag(44, 192, 'き・めん')}${tag(214, 42, '＋ くすり', 172, 88)}${tag2(170, 192, 'せんい', '（セルロース）', 170, 150, 11.5)}${tag(274, 66, 'とろーり', 271, 124)}
    ${T(272, 199, 'CMC', 13.5, '', 'middle', 700)}${T(160, 232, 'みずを かかえて とろみを だす', 12.5)}`);

  add('tp-src-carrageenan', '320 226', 'カラギーナンは、あかいかいそう（こうそう）からとりだす。アイスクリームやゼリーのとろみにもつかう', `
    ${bg(226, '#f3e6d6')}<path d="M0 0H136V226H0Z" fill="#5f9fc0"/><path d="M0 0H136V36Q68 20 0 36Z" fill="#8fc3da"/><path d="M0 90Q68 74 136 90V226H0Z" fill="#4f8cae"/><path d="M0 190Q60 172 136 188V226H0Z" fill="#d8c394"/><path d="M0 206Q60 192 136 206V226H0Z" fill="#c2a974"/>
    ${[[36, 1.05, 0], [98, 0.95, 1], [68, 1.3, 0]].map(([x, s, m]) => `<g transform="translate(${x} 196) scale(${m ? -s : s} ${s})"><path d="M0 0Q-3 -20 0 -34M0 -34Q-12 -46 -16 -66M0 -34Q8 -50 12 -72M-9 -48Q-22 -52 -25 -62M8 -52Q22 -56 24 -66M-14 -60Q-10 -74 -12 -82" stroke="#a83f4a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-2 -20Q-1 -30 -1 -36M-2 -36Q-13 -48 -17 -66M0 -38Q7 -52 11 -72" stroke="#d3707a" stroke-width="2.200" fill="none" stroke-linecap="round"/></g>`).join('')}${bub(24, 74, 4)}${bub(116, 92, 5)}${bub(110, 66, 3)}
    <ellipse cx="30" cy="198" rx="14" ry="6" fill="#8d9ca4"/><ellipse cx="106" cy="200" rx="12" ry="5" fill="#8d9ca4"/>
    <rect x="136" y="158" width="184" height="68" fill="#c9a27c"/><rect x="136" y="158" width="184" height="6" fill="#e3c69d"/><path d="M136 0h5V226h-5z" fill="${WHITE}"/>
    ${arrow(168, 94, 90, 40, '#e09d62', 9)}
    ${shadow(224, 92, 34, 4)}${heap(224, 80, 25, 20, '#f6e9e2', '#dcc4ba')}${dish(224, 78, 32, '#8fb8a4', '#6f9c86')}
    ${arrow(202, 121, 200, 13)}${arrow(256, 130, 160, 22)}
    ${shadow(196, 188, 24, 4)}<path d="M176 158H216Q214 174 200 176V184H210V188H182V184H192V176Q178 174 176 158Z" fill="#dcebee"/><path d="M204 158H216Q214 174 200 176V184H196Q206 172 204 158Z" fill="#a9c6cf"/><circle cx="186" cy="150" r="13" fill="#f6e3b8"/><circle cx="205" cy="150" r="13" fill="#e9b3ac"/><circle cx="196" cy="139" r="13" fill="#fdf2d6"/><path d="M200 127A13 13 0 0 1 206 147Q206 134 200 127Z" fill="#e3cf9c"/>
    ${shadow(270, 188, 34, 4)}<ellipse cx="270" cy="184" rx="34" ry="6" fill="${WHITE}"/><path d="M252 146Q270 138 288 146L296 182Q270 188 244 182Z" fill="#e8874f"/><path d="M280 143L288 146L296 182Q286 185 276 185Z" fill="#c96a35"/><ellipse cx="270" cy="146" rx="18" ry="4.500" fill="#f4a873"/><path d="M256 154L251 176" stroke="#fbd3b3" stroke-width="3.500" stroke-linecap="round"/>
    ${tag(68, 22, 'あかい かいそう', 60, 126)}${tag2(224, 28, 'カラギーナン', 'とろみの もと', 224, 68, 12.5)}${tag(196, 206, 'アイス')}${tag(270, 206, 'ゼリー')}`);

  {
    // 舌の表面に ならぶ センサー（ひらいた とびら）
    const gate = x => `<path d="M${x - 17} 126H${x + 17}V166Q${x} 176 ${x - 17} 166Z" fill="#8e4a52"/><path d="M${x - 17} 118Q${x - 17} 112 ${x - 11} 112H${x - 7}V162Q${x - 17} 164 ${x - 17} 156ZM${x + 17} 118Q${x + 17} 112 ${x + 11} 112H${x + 7}V162Q${x + 17} 164 ${x + 17} 156Z" fill="#4f7fa8"/><path d="M${x - 17} 118Q${x - 17} 112 ${x - 11} 112H${x - 10}V163Q${x - 17} 163 ${x - 17} 156ZM${x + 7} 112h3V163h-3z" fill="#8fc0dc"/><path d="M${x} 118V144" stroke="#cfe8f5" stroke-width="4" stroke-linecap="round"/><path d="M${x - 5} 142L${x} 151L${x + 5} 142Z" fill="#cfe8f5"/>`;
    add('tp-menthol-cold', '320 246', 'したには、つめたいとひらくセンサーがある。メントールは、つめたくなくてもそのセンサーをひらかせるので、ひんやりかんじる', `
      ${bg(246, '#cfe5ee')}<path d="M160 0H320V160H160Z" fill="#dcebc9"/>
      <path d="M0 132Q20 122 40 132T80 132T120 132T160 132T200 132T240 132T280 132T320 132V246H0Z" fill="#e58f8f"/><path d="M0 178Q160 164 320 178V246H0Z" fill="#cf7476"/><path d="M8 140Q20 133 32 140M128 140Q140 133 152 140M168 140Q180 133 192 140M288 140Q300 133 312 140" stroke="#f3b7b3" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${gate(80)}${gate(240)}
      <path d="M58 60L82 52L104 62L102 88L80 98L58 86Z" fill="#a9d8ea"/><path d="M58 60L82 52L104 62L80 71Z" fill="#eef9fc"/><path d="M80 71L104 62L102 88L80 98Z" fill="#7cb9d3"/><path d="M64 68L66 82" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${all([[42, 78], [120, 76], [48, 100], [114, 104]], (x, y) => `<path d="M${x} ${y - 5}v10M${x - 4.5} ${y - 2.5}l9 5M${x + 4.5} ${y - 2.5}l-9 5" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>`)}
      ${at(292, 62, '<path d="M0 26C-22 16 -20 -8 -12 -20C4 -16 10 6 0 26Z" fill="#5f9f7f"/><path d="M0 26C10 6 4 -16 -12 -20Q-4 0 0 26Z" fill="#4d8a63"/><path d="M0 26Q-3 4 -11 -17M-3 8L-13 2M-5 0L-13 -7M-3 8L4 0" stroke="#b5dcc0" stroke-width="1.300" fill="none"/>')}
      <circle cx="240" cy="78" r="14" fill="#5f9f7f"/><path d="M246 65.500A14 14 0 0 1 238 92Q252 82 246 65.500Z" fill="#4d8a63"/><circle cx="235" cy="73" r="4" fill="#cde8d6"/><path d="M274 72Q264 66 257 74" stroke="#7fae86" stroke-width="2.500" stroke-dasharray="4 3" fill="none"/>
      ${arrow(80, 113, 180, 8, '#5d9fc4', 6)}${arrow(240, 112, 180, 12, '#5f9f7f', 6)}
      ${tag(160, 18, 'したの「つめたい センサー」', null, null, 13)}${tag(30, 52, 'こおり', 68, 66)}${tag(198, 50, 'メントール', 233, 70, 11.5)}${tag(290, 104, 'ハッカ')}
      ${tag(80, 194, 'つめたい')}${tag(240, 194, 'つめたく なくても')}
      <rect x="22" y="211" width="116" height="24" rx="12" fill="#4f7fa8"/>${W(80, 228, 'スイッチ オン！')}<rect x="182" y="211" width="116" height="24" rx="12" fill="#4f7fa8"/>${W(240, 228, 'スイッチ オン！')}`);
  }
  add('tp-src-fluoride', '320 216', 'むしばをふせぐフッかぶつがはいると、いやくぶがいひんになる。ほかに、ひんしつをまもるぼうふざいもはいる', `
    ${bath(216, 158)}${shadow(76, 166, 40, 5)}${at(76, 106, tooth(), 1.9)}<path d="M44 58Q38 74 46 92" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M112 62L144 74V104Q142 132 112 146Q82 132 80 104V74Z" fill="#5f9f7f"/><path d="M112 62L144 74V104Q142 132 112 146Z" fill="#4d8a63"/><path d="M112 69L137 78V104Q135 127 112 138Q89 127 87 104V78Z" fill="none" stroke="#cde8d6" stroke-width="2"/>${W(112, 108, 'フッそ', 14)}
    ${germ(180, 52, 0.8, 1)}${germ(188, 112, 0.65, 1)}<path d="M163 62L149 72M170 114L152 112" stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-dasharray="5 4"/>
    ${shadow(262, 170, 34, 5)}${at(262, 164, tube(148, 76), 1, 90)}<path d="M252 164H272V170H252Z" fill="#93a1a7"/>
    ${W(262, 74, 'いやく', 12.5)}${W(262, 92, 'ぶがいひん', 11.5)}
    <path d="M236 116H288L283 142H241Z" fill="#8fd0c4"/>${all([[244, 123], [256, 130], [267, 122], [279, 129], [249, 137], [272, 137]], (x, y) => `<circle cx="${x}" cy="${y}" r="3.500" fill="#4f7fa8"/><circle cx="${x - 1}" cy="${y - 1}" r="1.200" fill="#d9ecf5"/>`)}
    ${tag(76, 190, 'むしばを ふせぐ')}${tag(188, 146, 'ぼうふざい', 249, 137, 11.5)}${tag(252, 190, 'わるく ならない')}`);

  {
    const L = [['せいそうざい', '#6f7f88', '<path d="M-7 3l2 -7l6 -2l6 4l-1 6l-7 3z" fill="#a9b6bb"/><path d="M1 -6l6 4l-1 6l-5 -3z" fill="#d5dcdf"/>', 78], ['しつじゅんざい', '#4f7fa8', '<path d="M0 -8Q7 0 5 5Q0 10 -5 5Q-7 0 0 -8Z" fill="#6a98bd"/>', 50], ['はっぽうざい', '#4e93a8', bub(-3, 2, 5) + bub(5, -3, 4), 38], ['ねんけつざい', '#a06f3c', '<path d="M-7 -4q3.500 -4 7 0t7 0M-7 3q3.500 -4 7 0t7 0" stroke="#c08a4c" stroke-width="2.600" fill="none" stroke-linecap="round"/>', 44], ['こうみざい', '#4d8a63', '<path d="M-6 6C-9 -4 0 -8 8 -7C8 2 2 8 -6 6Z" fill="#5f9f7f"/><path d="M-6 6L5 -4" stroke="#cde8d6" stroke-width="1.300"/>', 30]];
    add('tp-look-ingredients', '320 240', 'せいぶんひょうじは、やくめのなまえのあとにざいりょうがならぶ。せいそうざい、しつじゅんざい、はっぽうざい、ねんけつざい、こうみざいをさがす', `
      ${bg(240, '#d8bd97')}<path d="M0 50H320M0 112H320M0 174H320" stroke="#c9a97f" stroke-width="2.500"/>
      <path d="M22 20H272L282 28V200H32Z" fill="#2a2924" opacity=".13"/><path d="M18 12H262L272 20V192L262 186H18Z" fill="#c3ccd0"/><rect x="18" y="12" width="244" height="174" rx="3" fill="${WHITE}"/><path d="M18 170H262V186H18Z" fill="#6a98bd"/>
      ${L.map(([s, c, art, w], i) => { const y = 32 + i * 30; return `<circle cx="38" cy="${y}" r="12" fill="#e6efef"/>${at(38, y, art)}<rect x="56" y="${y - 11}" width="100" height="22" rx="5" fill="${c}"/>${W(106, y + 4.6, s, 12.5)}${T(166, y + 4.6, '：', 13)}<path d="M178 ${y - 4}h${w}M178 ${y + 5}h${Math.round(w * 0.6)}" stroke="#b7c0c2" stroke-width="3.500" stroke-linecap="round"/>`; }).join('')}
            <g opacity=".9">${lens(252, 114, 30, 52)}</g><path d="M320 158Q306 150 294 148Q278 142 274 150Q274 156 284 158Q274 160 276 166Q280 172 290 172Q302 184 320 186Z" fill="#f3cfae"/><path d="M320 174Q302 174 290 172Q302 184 320 186ZM284 158Q292 160 298 158Q290 163 276 164Q276 160 284 158Z" fill="#e0b48f"/>${tag(150, 214, 'やくめの なまえを さがす', null, null, 13)}`);
  }

  // ---------- フッそ ----------
  const crown = (x, y, b, w = 52) => `<path d="M${x - w} ${b}V${y + 26}Q${x - w} ${y} ${x - w * 0.6} ${y}Q${x} ${y + 10} ${x + w * 0.6} ${y}Q${x + w} ${y} ${x + w} ${y + 26}V${b}Z" fill="${WHITE}"/><path d="M${x + w * 0.6} ${y}Q${x + w} ${y} ${x + w} ${y + 26}V${b}H${x + w * 0.6}Q${x + w * 0.8} ${y + 40} ${x + w * 0.6} ${y}Z" fill="#dcdfda"/><path d="M${x - w + 8} ${y + 44}V${y + 26}Q${x - w + 9} ${y + 12} ${x - w + 18} ${y + 9}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  add('tp-demineral', '320 240', 'ばいきんのだすさんで、はのそとがわのエナメルしつがとける（だっかい）。だえきのリンさんカルシウムがもどって、なおる（さいせっかいか）', `
    ${bg(240, '#b8645f')}<path d="M0 0H320V20Q160 46 0 20Z" fill="#a3524e"/>
    ${crown(76, 106, 200)}${crown(244, 106, 200)}
    <path d="M52 109Q56 142 78 140Q100 140 101 108Q76 114 52 109Z" fill="#cdbd98"/><path d="M86 112L101 108Q100 140 78 140Q92 132 86 112Z" fill="#b5a47c"/>
    <path d="M220 109Q224 142 246 140Q268 140 269 108Q244 114 220 109Z" fill="#dff0f5"/>${all([[230, 118], [241, 120], [252, 120], [262, 117], [236, 130], [247, 132], [258, 129]], cube)}
    ${germ(76, 66, 1.15)}${all([[52, 90], [76, 98], [100, 90], [66, 120], [88, 122]], acid)}
    <path d="M244 42C258 60 264 68 264 78A20 20 0 0 1 224 78C224 68 230 60 244 42Z" fill="#a9d8ea"/><path d="M250 50C260 62 264 70 264 78A20 20 0 0 1 244 98Q262 82 250 50Z" fill="#7cb9d3"/>${all([[237, 78], [249, 72], [250, 86]], cube)}
    <path d="M0 190Q38 176 76 190T160 190T244 190T320 190V240H0Z" fill="#e3988f"/><path d="M0 214Q160 202 320 214V240H0Z" fill="#cf7f78"/>
    ${arrow(178, 128, 90, 26, '#f0b27a', 8)}${arrow(142, 156, 270, 26, '#f0b27a', 8)}
    ${tag(72, 20, 'とける（だっかい）')}${tag(236, 20, 'もどる（さいせっかいか）')}${tag(76, 172, 'さんで とける')}${tag(244, 172, 'だえきで なおる')}${tag(160, 220, 'この くりかえし', null, null, 13)}`);

  {
    const hx = (x, y, g) => `<path d="M${x} ${y - 10}l9 5v10l-9 5l-9 -5v-10z" fill="${g ? '#5f9f7f' : '#fffdf8'}"/><path d="M${x} ${y}l9 -5v10l-9 5z" fill="${g ? '#4d8a63' : '#d5dedf'}"/>`;
    const grid = (cx, cy, fn) => R(6, r => R(6, c => { const x = cx - 50 + c * 20 + (r % 2) * 10, y = cy - 41 + r * 17; return Math.hypot(x - cx, y - cy) < 45 ? fn(x, y, r, c) : ''; }));
    const eye = x => `<circle cx="${x + 2}" cy="93" r="59" fill="#2a2924" opacity=".15"/><circle cx="${x}" cy="90" r="59" fill="${WHITE}"/><circle cx="${x}" cy="90" r="55" fill="#a9cbd6"/>`;
    add('tp-fluorapatite', '320 250', 'エナメルしつはハイドロキシアパタイトというけっしょう。フッかぶつにふれると、いちぶがさんにつよいフルオロアパタイトにかわる', `
      ${mouth(250, 214)}${R(5, i => crown(i * 76 + 8, 172, 230, 36))}<path d="M0 214Q40 200 80 214T160 214T240 214T320 214V250H0Z" fill="#e3988f"/>
      <path d="M40 124L84 190L122 124Z" fill="#fffdf8" opacity=".55"/><path d="M198 124L236 190L280 124Z" fill="#fffdf8" opacity=".55"/>
      ${eye(80)}${grid(80, 90, (x, y, r, c) => (r === 0 || (r === 1 && c > 1 && c < 4)) ? '' : hx(x, y))}${all([[62, 52], [82, 60], [100, 54], [78, 46]], acid)}
      ${eye(240)}${grid(240, 90, (x, y, r, c) => hx(x, y, (r * 2 + c * 3) % 5 < 3))}
      ${all([[206, 32], [276, 34]], acid)}<path d="M212 38L222 46L216 34M270 40L260 48L267 35" stroke="#f7e3a1" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${arrow(178, 96, 90, 22, '#f0b27a', 8)}${f(152, 80)}${f(164, 76)}${f(158, 114)}${tag(160, 56, 'フッそ', 164, 76)}
      ${tag(80, 17, 'ハイドロキシ アパタイト', null, null, 11.5)}${tag(242, 17, 'フルオロ アパタイト', null, null, 11.5)}
      ${tag(80, 162, 'さんに とけやすい')}${tag(240, 162, 'さんに つよい')}${T(160, 238, 'いちぶが つよい けっしょうに かわる', 13)}`);
  }

  {
    const pit = (x, k) => `<ellipse cx="${x}" cy="94" rx="${17 * k}" ry="${15 * k}" fill="#cdbd98"/><path d="M${x + 6 * k} ${94 - 14 * k}A${17 * k} ${15 * k} 0 0 1 ${x - 4 * k} ${94 + 14.6 * k}Q${x + 12 * k} ${94 + 4 * k} ${x + 6 * k} ${94 - 14 * k}Z" fill="#b5a47c"/>`;
    add('tp-remineral', '320 220', 'だえきのリンさんカルシウムがエナメルしつにもどるのを、フッそがはやくする', `
      ${bg(220, '#a9d3e4')}<path d="M0 40Q40 32 80 40T160 40T240 40T320 40V0H0Z" fill="#c4e2ee"/><path d="M0 150Q80 136 160 150T320 150V220H0Z" fill="#8fc0d6"/>${bub(18, 96, 5)}${bub(28, 78, 3)}${bub(300, 150, 6)}${bub(160, 140, 4)}${bub(150, 156, 6)}
      ${at(80, 114, tooth(), 1.9)}${at(240, 114, tooth(), 1.9)}<path d="M48 66Q42 82 50 100M208 66Q202 82 210 100" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${pit(80, 1.15)}${cube(76, 104)}${cube(24, 58)}${cube(144, 66)}${arrow(103, 87, 250, 28, '#6fa9ca', 5)}
      <ellipse cx="240" cy="94" rx="19.500" ry="17" fill="#cfe6ec"/><path d="M231 82Q240 76 249 82L246 88H234Z" fill="#cdbd98"/>${all([[229, 92], [240, 93], [251, 92], [234, 103], [246, 103]], cube)}
      ${all([[184, 62], [176, 86], [186, 108], [296, 60], [304, 84], [294, 108]], cube)}${all([[196, 76], [190, 94], [286, 72], [288, 95], [276, 50], [204, 52]], f)}${arrow(218, 93, 90, 18, '#6fa9ca', 7)}${arrow(262, 93, 270, 18, '#6fa9ca', 7)}
      <path d="M0 176Q40 160 80 176T160 176T240 176T320 176V220H0Z" fill="#e3988f"/><path d="M0 202Q160 192 320 202V220H0Z" fill="#cf7f78"/>
      ${tag(50, 18, 'フッそ なし')}${tag(270, 18, 'フッそ あり')}${tag(160, 18, 'リンさん カルシウム', 144, 66, 11.5)}${tag(80, 192, 'ゆっくり', null, null, 13)}${tag(240, 192, 'はやく もどる', null, null, 13)}`);
  }

  add('tp-acid-stop', '320 214', 'フッそは、ばいきんがさんをだすのをおさえる', `
    ${bg(214, '#a3524e')}<path d="M0 0H320V52Q160 84 0 52Z" fill="#8f4642"/><path d="M158 0h4V214h-4z" fill="${WHITE}" opacity=".75"/>
    <path d="M0 150Q40 138 80 146T160 148V214H0Z" fill="#efe9d8"/><path d="M162 148Q200 138 240 146T320 148V214H162Z" fill="${WHITE}"/><path d="M0 184Q80 172 158 184V214H0ZM162 184Q240 172 320 184V214H162Z" fill="#dcdfda"/>
    ${all([[40, 147], [78, 146], [116, 147]], (x, y) => `<path d="M${x - 13} ${y - 3}Q${x} ${y + 18} ${x + 13} ${y - 3}Z" fill="#c2ac7e"/>`)}
    ${germ(80, 80, 1.9)}${germ(240, 80, 1.9, 1)}
    ${all([[28, 112], [46, 128], [64, 122], [80, 134], [98, 122], [116, 130], [134, 112]], acid, 6)}
    ${all([[226, 126], [252, 130]], acid, 6)}${all([[198, 50], [186, 76], [198, 106], [282, 50], [294, 76], [282, 106], [240, 36]], f, 6.5)}
    ${tag(50, 18, 'フッそ なし')}${tag(270, 18, 'フッそ あり')}${tag(80, 192, 'さんを たくさん だす')}${tag(240, 192, 'さんが すくない')}`);

  {
    const cup = (x, y, lv, s = 1) => at(x, y, `<path d="M-16 -44H16L12 0H-12Z" fill="#eef7f8" opacity=".9"/><path d="M${-12.2 - lv * 0.08} ${-lv}H${12.2 + lv * 0.08}L11 -2H-11Z" fill="#6fb0d0"/><path d="M8 -44H16L12 0H6Z" fill="#8fb6c4" opacity=".4"/><path d="M-10 -38L-8 -10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`, s);
    const bowl = (x, w) => `<ellipse cx="${x}" cy="128" rx="${w}" ry="10" fill="#fff"/><ellipse cx="${x}" cy="129" rx="${w - 6}" ry="7" fill="#b7d5de"/>`;
    add('tp-rinse-once', '320 262', 'みがいたら、はみがきこをかるくはきだして、うがいはすこしのみずで1かいだけ。くちにのこったフッそがはたらく', `
      ${bg(262, '#cfe5e6')}<rect x="14" y="36" width="292" height="74" rx="8" fill="#b7d5de"/><rect x="18" y="40" width="284" height="70" rx="5" fill="#e3f0f3"/><path d="M40 110L90 40H112L62 110Z" fill="#fff" opacity=".5"/>
      ${person(70, 142, 1.9, { top: '#e5b844', legs: false, mouth: 'M-1 -27.500h2' })}<circle cx="70" cy="90" r="4.500" fill="#8e3b30"/>
      ${person(216, 142, 1.9, { top: '#6a98bd', legs: false, long: true, hair: '#6b4a35', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -19L10 -24" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}${cup(232, 100, 9, 0.5)}<circle cx="235" cy="95" r="4" fill="#f3cfae"/>
      <rect y="120" width="320" height="142" fill="#eee7da"/><rect y="120" width="320" height="6" fill="${WHITE}"/>${bowl(70, 46)}${drop(70, 107, 6, 0, '#8fd0c4')}<path d="M52 129Q52 121 62 122Q70 114 78 121Q90 121 88 129Q70 134 52 129Z" fill="#8fd0c4"/><path d="M78 121Q90 121 88 129Q80 132 70 131Q82 128 78 121Z" fill="#69b3a7"/>
      ${at(170, 82, tooth(), 0.62)}${all([[160, 72], [172, 80], [180, 70], [166, 90]], f, 3.5)}
      ${shadow(284, 134, 18, 3)}${cup(284, 132, 10, 1)}
      <path d="M0 156H320" stroke="#d8cfbb" stroke-width="3" stroke-dasharray="6 5"/>
      ${[36, 74, 112].map(x => shadow(x, 220, 16, 3) + cup(x, 218, 34)).join('')}${no(148, 178, 12)}
      <path d="M172 188H312Q308 224 270 228H214Q176 224 172 188Z" fill="#fff"/><path d="M290 188H312Q308 224 270 228H254Q292 216 290 188Z" fill="#cfd9dc"/><path d="M180 194H304Q296 218 268 220H216Q188 218 180 194Z" fill="#a9d3e4"/><path d="M200 200Q222 192 236 204T270 204" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="244" cy="216" rx="12" ry="4" fill="#5d6c75"/>${all([[204, 206], [218, 200], [226, 212], [262, 200], [274, 208], [288, 199]], f, 4.5)}${arrow(244, 213, 180, 14, '#4f7fa8', 5)}
      ${num(16, 18, 1)}${tag(88, 18, 'かるく ペッと はく')}${num(162, 18, 2)}${tag(245, 18, 'すこしの みずで 1かい', null, null, 11.5)}${tag(280, 66, 'すこしだけ', 284, 127, 11.5)}${tag(160, 246, 'なんども ゆすぐと ながれちゃう')}`);
  }

  add('tp-effect', '320 224', 'フッかぶついりのはみがきこをつかうと、むしばは15から30パーセントほどへる。10ぽんのうち2〜3ぼんぶんへるくらい', `
    ${bg(224, '#f3cfae')}<circle cx="8" cy="96" r="30" fill="#eda9a0" opacity=".55"/><circle cx="312" cy="96" r="30" fill="#eda9a0" opacity=".55"/>
    <path d="M26 74Q30 38 160 38T294 74Q296 186 160 186T26 74Z" fill="#c9634e"/><path d="M40 78Q44 48 160 48T280 78Q280 176 160 176T40 78Z" fill="#7a332e"/><path d="M92 158Q160 138 228 158Q200 175 160 175T92 158Z" fill="#dd8a86"/>
    ${R(10, i => { const lo = i > 4, x = lo ? 86 + (i % 5) * 37 : 76 + (i % 5) * 42, y = lo ? 118 : 60, bad = i < 7; return `<g transform="translate(${x} ${y})"><rect x="-18" width="36" height="40" rx="10" fill="${bad ? '#efe3c4' : '#fff'}"/><path d="M8 0H9Q19 0 19 10V30Q19 40 9 40H4Q14 24 8 0Z" fill="${bad ? '#d9c799' : '#dcdfda'}"/>${bad ? '<ellipse cx="-2" cy="20" rx="8" ry="7" fill="#7d5a3c"/><ellipse cx="0" cy="21.500" rx="5" ry="4" fill="#4a3426"/>' : ''}</g>${bad ? '' : ok(x, y + 20, 11, i === 9 ? 0.45 : 1)}`; })}
    ${tag(160, 19, 'むしばが 15〜30% へる', null, null, 14)}${tag(160, 205, '10の うち 2〜3 くらい ふせげる', null, null, 13)}`);

  add('tp-fluoride-share', '320 244', 'にほんのはみがきこのうちフッかぶついりのわりあいは、1980ねんだいなかばに10パーセント、2010ねんに90パーセント、2015ねんに91パーセント', `
    ${bg(244, '#dfe6e3')}<path d="M0 0H320V34H0Z" fill="#c9634e"/>${R(8, i => `<path d="M${i * 40} 0h20v34h-20z" fill="#efd9cf"/>`)}<path d="M0 34H320V38H0Z" fill="#2a2924" opacity=".12"/>
    <rect y="190" width="320" height="54" fill="#d8bd97"/><rect y="190" width="320" height="7" fill="#ecd3ae"/>
    ${[[62, 10], [160, 90], [258, 91]].map(([x, p]) => `<path d="M${x - 34} 70H${x + 34}L${x + 42} 76V190H${x - 34}Z" fill="#fffdf8"/><path d="M${x + 34} 70L${x + 42} 76V190H${x + 34}Z" fill="#cfd6d6"/><path d="M${x - 34} ${190 - p * 1.2}H${x + 34}V190H${x - 34}Z" fill="#5f9f7f"/><path d="M${x + 34} ${190 - p * 1.2}H${x + 42}V190H${x + 34}Z" fill="#4d8a63"/><path d="${R(9, i => `M${x - 34} ${178 - i * 12}h76`)}" stroke="#2a2924" stroke-opacity=".22" stroke-width="1.500"/>${R(10, i => `<path d="M${x - 26} ${184 - i * 12}h${i % 2 ? 26 : 34}" stroke="${i * 10 + 10 <= p ? '#cde8d6' : '#d5dadb'}" stroke-width="3" stroke-linecap="round"/>`)}${tag(x + 3, 57, `${p}%`, null, null, 14)}`).join('')}
    ${tag(160, 17, 'フッそいりの わりあい', null, null, 13)}${T(64, 213, '1980ねんだい', 12.5)}${T(64, 230, 'なかば', 12.5)}${T(162, 217, '2010ねん', 13)}${T(260, 217, '2015ねん', 13)}`);

  {
    const box = (x, c, d, l, ph) => `<path d="M${x - 66} 30H${x + 66}L${x + 74} 38V172L${x + 66} 166H${x - 66}Z" fill="#c3ccd0"/><rect x="${x - 66}" y="30" width="132" height="136" rx="2" fill="${WHITE}"/><path d="M${x - 66} 30H${x + 66}V44H${x - 66}Z" fill="${c}"/><path d="M${x + 66} 30L${x + 74} 38V52L${x + 66} 44Z" fill="${d}"/>${T(x - 56, 64, 'やくよう せいぶん：', 12, '', 'start')}<rect x="${x - 58}" y="74" width="116" height="${ph}" rx="8" fill="#4d8a63"/>${l.map((s, i) => W(x, 92 + i * 18, s)).join('')}<path d="M${x - 56} ${88 + ph}h${ph > 50 ? 96 : 104}${ph > 50 ? '' : `M${x - 56} ${100 + ph}h70M${x - 56} ${112 + ph}h88`}" stroke="#cfd6d6" stroke-width="4" stroke-linecap="round"/>`;
    add('tp-look-fluoride-name', '320 230', 'やくようせいぶんのところで、フッかナトリウムやモノフルオロリンさんナトリウムのなまえをさがす', `
      ${bg(230, '#f3e6d6')}<rect y="150" width="320" height="80" fill="#c9a27c"/><rect y="150" width="320" height="6" fill="#e3c69d"/>${shadow(82, 172, 74, 5)}${shadow(242, 172, 74, 5)}
      ${box(78, '#6a98bd', '#4f7fa8', ['フッか', 'ナトリウム'], 46)}${box(238, '#e09d62', '#c97f3e', ['モノフルオロ', 'リンさん', 'ナトリウム'], 64)}
      <g opacity=".92">${lens(130, 140, 22, 60)}</g>${tag(160, 17, 'または', null, null, 12)}
      ${T(220, 208, 'フッそが どこに あるか', 13)}`);
  }

  // ---------- つくりかた ----------
  const worker = (x, y, s, o = {}) => `${person(x, y, s, { top: '#fffdf8', bottom: '#8fa3ad', hair: '#5a4334', ...o })}${at(x, y, '<path d="M-9 -34.500Q-10 -43 0 -43T9 -34.500Q0 -37.500 -9 -34.500Z" fill="#fff"/><path d="M3 -42.800Q9.500 -41.500 9 -34.500L5.500 -35.500Q6 -40 3 -42.800Z" fill="#cfd9dc"/>', s)}`;
  const fac = (h, y, w = '#dfe6e3', l = '#d1dad6', fl = '#c4b594') => `${bg(h, w)}<path d="M0 46H320M0 98H320M70 0V${y}M190 0V${y}M290 0V${y}" stroke="${l}" stroke-width="2.500"/><rect y="${y}" width="320" height="${h - y}" fill="${fl}"/><rect y="${y}" width="320" height="5" fill="#fff" opacity=".45"/>`;
  {
    const C = [['#d5dcdf', '#fffdf8'], ['#e5c65a', '#f3dc8f'], ['#fffdf8', '#e6eaea'], ['#cdb079', '#e6cf9d'], ['#7fae86', '#a9cfae'], ['#a9d3e4', '#dff0f5'], ['#6a98bd', '#9cc0dc'], ['#d98f98', '#eebcc0']];
    add('tp-make-weigh', '320 240', 'はみがきこにいれる8しゅるいいじょうのせいぶんを、それぞれはかる', `
      ${fac(240, 190)}<path d="M88 14h5V190h-5zM309 14h5V190h-5z" fill="#6f7f88"/><path d="M84 62H318V69H84ZM84 122H318V129H84Z" fill="#8d9ca4"/><path d="M84 69H318V72H84ZM84 129H318V132H84Z" fill="#2a2924" opacity=".15"/>
      ${C.map(([c, d], i) => { const x = 121 + (i % 4) * 53, y = i < 4 ? 62 : 122; return `<path d="M${x - 18} ${y - 34}H${x + 18}L${x + 15} ${y}H${x - 15}Z" fill="#eef7f8"/><path d="M${x - 17} ${y - 24}H${x + 17}L${x + 14} ${y - 2}H${x - 14}Z" fill="${c}"/><path d="M${x - 17} ${y - 24}Q${x} ${y - (i % 3 ? 24 : 34)} ${x + 17} ${y - 24}Q${x} ${y - 19} ${x - 17} ${y - 24}Z" fill="${d}"/><path d="M${x + 9} ${y - 34}H${x + 18}L${x + 15} ${y}H${x + 8}Z" fill="#2a2924" opacity=".12"/>`; }).join('')}
      <path d="M130 190H290V240H130Z" fill="#8a7a69"/><path d="M122 184H298V192H122Z" fill="#b99b76"/>
      <path d="M170 170H250L254 185H166Z" fill="#5d6c75"/><rect x="194" y="173" width="32" height="10" rx="2" fill="#a9d3b4"/><path d="M199 178H221" stroke="#33524a" stroke-width="2.500" stroke-dasharray="5 2"/><rect x="164" y="164" width="92" height="7" rx="3" fill="#b7c4c9"/>${heap(210, 151, 24, 14)}${dish(210, 149, 32)}
      ${shadow(46, 226, 28, 4)}${worker(46, 226, 2.1, { arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L15 -20L24 -25" stroke="#e6eaea" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="25" cy="-25.500" r="2" fill="#f3cfae"/>' })}
      <path d="M96 172L120 146" stroke="#8d9ca4" stroke-width="4" stroke-linecap="round"/><path d="M116 138Q132 146 142 138Q142 156 126 156Q116 152 116 138Z" fill="#b7c4c9"/>${heap(129, 142, 11, 8)}
      ${tag(212, 214, '8しゅるい いじょうを はかる')}`);
  }

  // はいごうがま（まえを きりとった すがた）
  const pot = (x, y, w, h) => `<path d="M${x - w} ${y}H${x + w}V${y + h - 40}Q${x + w} ${y + h} ${x + w - 44} ${y + h}H${x - w + 44}Q${x - w} ${y + h} ${x - w} ${y + h - 40}Z" fill="#a9b9c0"/><path d="M${x + w - 24} ${y}H${x + w}V${y + h - 40}Q${x + w} ${y + h} ${x + w - 44} ${y + h}H${x + w - 70}Q${x + w - 24} ${y + h - 6} ${x + w - 24} ${y + h - 46}Z" fill="#7b8e98"/>`;
  add('tp-make-knead', '320 240', 'はいごうがまにいれて、よくねりあわせる', `
    ${fac(240, 204, '#e9e3d3', '#dcd4c0', '#b7a583')}${shadow(148, 214, 84, 7)}<path d="M92 190h12v24h-12zM192 190h12v24h-12z" fill="#5d6c75"/>
    ${pot(148, 86, 78, 114)}<path d="M80 86H216V156Q216 190 180 190H116Q80 190 80 156Z" fill="#5d6c75"/><path d="M80 112Q114 100 148 112T216 112V156Q216 190 180 190H116Q80 190 80 156Z" fill="#a6ddd3"/><path d="M196 116Q206 114 216 112V156Q216 190 180 190H160Q198 180 194 107Z" fill="#7fc4b8"/><path d="M92 132Q120 118 142 134T196 130M96 158Q124 144 148 160T200 154M112 178Q140 168 164 178" stroke="#e6f7f3" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M144 36H152V172H144Z" fill="#e3ebee"/><path d="M149 36H152V172H149Z" fill="#93a7b1"/><path d="M148 134Q104 122 104 150Q106 172 148 170M148 134Q192 122 192 150Q190 172 148 170" stroke="#d5dfe3" stroke-width="8" fill="none" stroke-linecap="round"/>
    <rect x="122" y="14" width="52" height="28" rx="6" fill="#c9634e"/><path d="M160 14H168Q174 14 174 20V36Q174 42 168 42H160Z" fill="#a84c39"/><path d="M110 58A40 11 0 1 0 186 58" stroke="#e09d62" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M194 63L188 47L177 60Z" fill="#e09d62"/>
    <path d="M66 86H230V94H66Z" fill="#cfd9dc"/>
    <path d="M22 18L58 44L48 60L12 34Z" fill="#8fa3ad"/><path d="M18 26L12 34L48 60L52 54Z" fill="#6f7f88"/><path d="M50 52Q92 66 96 104H108Q104 58 56 44Z" fill="#fffdf8"/>
    <path d="M250 176H312V204H250ZM264 162H312V176H264Z" fill="#8d9ca4"/><path d="M250 176H312V180H250ZM264 162H312V166H264Z" fill="#cfd9dc"/>${worker(284, 164, 1.9, { hair: '#6b4a35', long: true })}
    ${tag(272, 62, 'はいごうがま', 222, 90)}${T(148, 230, 'はいごうがまで ねりねり', 14)}`);

  add('tp-make-vacuum', '320 240', 'かまのなかのくうきをぬいてしんくうにし、ねるときにまざったあわをぬく', `
    ${fac(240, 202, '#c9d8dc', '#bccdd2', '#a9a08a')}${shadow(124, 212, 88, 7)}<path d="M66 190h12v22h-12zM170 190h12v22h-12z" fill="#4a5860"/>
    <path d="M124 62V40H262V116" stroke="#8fa3ad" stroke-width="15" fill="none" stroke-linejoin="round"/><path d="M121 60V36.500H265" stroke="#d5dfe3" stroke-width="3" fill="none" stroke-linejoin="round"/>
    <path d="M44 88Q46 56 124 54Q202 56 204 88Z" fill="#b7c4c9"/><path d="M150 55Q202 60 204 88H176Q178 66 150 55Z" fill="#8d9ca4"/>${pot(124, 88, 80, 110)}<path d="M36 82H212V94H36Z" fill="#d5dfe3"/><path d="M36 90H212V94H36Z" fill="#7b8e98"/>${[50, 88, 160, 198].map(x => `<circle cx="${x}" cy="87" r="3" fill="#7b8e98"/>`).join('')}
    <rect x="62" y="102" width="124" height="84" rx="22" fill="#4a5860"/><rect x="67" y="107" width="114" height="74" rx="18" fill="#7b8e98"/><path d="M67 134Q96 128 124 134T181 134V163Q181 181 163 181H85Q67 181 67 163Z" fill="#8fd0c4"/>
    ${[[82, 166, 5], [100, 172, 4], [118, 162, 6], [138, 170, 5], [158, 164, 6], [170, 152, 4], [92, 148, 6], [130, 146, 6], [150, 142, 5], [112, 137, 5], [76, 142, 4]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="#eefaf7"/><circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="none" stroke="#5aa597" stroke-width="1"/>`).join('')}
    ${arrow(104, 111, 0, 12, '#cfe8f5', 6)}${arrow(142, 111, 0, 12, '#cfe8f5', 6)}<path d="M74 116Q76 112 82 112" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${arrow(192, 40, 90, 24, '#fff', 6)}${arrow(262, 88, 180, 22, '#fff', 6)}
    ${shadow(262, 212, 44, 6)}<rect x="226" y="146" width="74" height="60" rx="8" fill="#6a98bd"/><path d="M276 146H292Q300 146 300 154V198Q300 206 292 206H276Z" fill="#4f7fa8"/><path d="M246 112H278V148H246Z" fill="#8fa3ad"/><path d="M268 112H278V148H268Z" fill="#6f7f88"/><circle cx="254" cy="174" r="17" fill="#fffdf8"/><circle cx="254" cy="174" r="13" fill="#dff0f5"/><path d="M254 174L245 182" stroke="#c9634e" stroke-width="3" stroke-linecap="round"/>
    ${tag(242, 18, 'くうきを ぬく')}${tag(34, 124, 'あわ', 92, 148)}${T(136, 230, 'しんくうで あわを ぬく', 14)}`);

  {
    const up = x => at(x, 178, '<path d="M-10 0V-13H10V0Z" fill="#c9634e"/><path d="M3 0V-13H10V0Z" fill="#a84c39"/><path d="M-19 -88H19V-22Q19 -13 10 -13H-10Q-19 -13 -19 -22Z" fill="#fffdf8"/><path d="M-19 -62H19V-32H-19Z" fill="#6a98bd"/><path d="M-13 -52H6M-13 -43H0" stroke="#fffdf8" stroke-width="3.500" stroke-linecap="round"/><path d="M9 -88H19V-22Q19 -13 10 -13H6Q11 -40 9 -88Z" fill="#2a2924" opacity=".15"/><ellipse cy="-88" rx="19" ry="6" fill="#cfd9dc"/><ellipse cy="-87.500" rx="15.500" ry="4" fill="#5d6c75"/>');
    const xs = [40, 100, 160, 220, 280];
    add('tp-make-airshower', '320 246', 'からのチューブを、あいているおしりがわからいれられるようにタテにならべ、エアシャワーでなかをきれいにする', `
      ${bg(246, '#a9c3cb')}<path d="M0 0H320V178H0Z" fill="#b7cfd6"/><path d="M0 30H320V44H0Z" fill="#6f7f88"/><path d="M0 30H320V35H0Z" fill="#b7c4c9"/>
      ${xs.map(x => `<path d="M${x - 9} 42H${x + 9}L${x + 5} 56H${x - 5}Z" fill="#5d6c75"/><path d="M${x - 5} 56H${x + 5}L${x + 14} 90H${x - 14}Z" fill="#fff" opacity=".45"/><path d="M${x - 8} 62V80M${x + 8} 62V80" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>${up(x)}${arrow(x, 88, 180, 18, '#4f8cae', 6)}<path d="M${x - 17} 84Q${x - 27} 80 ${x - 26} 70M${x + 17} 84Q${x + 27} 80 ${x + 26} 70" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="${x - 27}" cy="64" r="2" fill="#8a7a69"/><circle cx="${x + 25}" cy="62" r="1.600" fill="#8a7a69"/>`).join('')}
      <rect y="178" width="320" height="12" fill="#4a5860"/><rect y="178" width="320" height="3" fill="#8d9ca4"/><rect y="190" width="320" height="56" fill="#c4b594"/>${R(11, i => `<circle cx="${14 + i * 29}" cy="196" r="7" fill="#8d9ca4"/><circle cx="${14 + i * 29}" cy="196" r="2.500" fill="#4a5860"/>`)}
      ${tag(160, 16, 'エアシャワー（つよい かぜ）')}${T(160, 231, 'おしりが あいた まま たてに ならぶ', 13)}`);
  }
})();
