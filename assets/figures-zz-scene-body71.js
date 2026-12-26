// 場面の図：AED（後半）、おへそ、おへその歴史の人たち
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const SK = ['#f3cfae', '#e6b58e'], RED = '#c9634e', PUR = '#8f83bf', GR = '#2e8a63';
  const wid = s => [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : 1), 0);
  // 2〜3行の名札
  const box = (cx, cy, lines, tx, ty, size = 12) => {
    const w = Math.max(...lines.map(wid)) * size + 16, h = lines.length * 16 + 6;
    return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${(cx - w / 2).toFixed(1)}" y="${cy - h / 2}" width="${w.toFixed(1)}" height="${h}" rx="11" fill="${WHITE}"/>${lines.map((l, i) => T(cx, cy - h / 2 + 15.5 + i * 16, l, size)).join('')}</g>`;
  };
  const limb = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

  // ---------- AED ----------
  const heart = c => `<path d="M0 28C-28 8 -34 -12 -20 -20C-10 -26 -2 -20 0 -14C2 -20 10 -26 20 -20C34 -12 28 8 0 28Z" fill="${c}"/>`;
  const bolt = c => `<path d="M5 -15L-9 5H0L-5 21L11 -3H2L9 -15Z" fill="${c}"/>`;
  // 80×80 の マーク
  const mark = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-40" width="80" height="80" rx="6" fill="${GR}"/><g transform="translate(-5 6) scale(1.080)">${heart('#fff')}${bolt(GR)}</g><path d="M21 -37h9v7h7v9h-7v7h-9v-7h-7v-9h7Z" fill="#fff" stroke="${GR}" stroke-width="2.500"/></g>`;
  // もちはこぶ きかい。はば 60、たかさ 44（とって こみ 58）
  const kit = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 -21V-30Q-13 -35 -8 -35H8Q13 -35 13 -30V-21" stroke="#a5502f" stroke-width="5" fill="none"/><rect x="-30" y="-22" width="60" height="44" rx="7" fill="#e09d62"/><path d="M20 -22H23Q30 -22 30 -15V15Q30 22 23 22H20Z" fill="#c47f45"/><path d="M-26 -17H16" stroke="#f0be92" stroke-width="3" stroke-linecap="round"/><g transform="translate(-4 2) scale(.5)">${heart(WHITE)}${bolt('#c9634e')}</g></g>`;

  add('aed-heartaid', '320 220', '1970ねんだいの はじめ、ダイアックいしたちは、じょさいどうきを かんじゃの ところへ もって いき、いあわせた ひとが つかう ことを かんがえた さいしょの じどうの きかい「ハートエイド」を つくった', `
    ${bg(220, '#dcebee')}${cloud(226, 62, .8)}
    <rect y="126" width="320" height="94" fill="#a9c79a"/><path d="M0 146C70 138 120 160 190 158S280 168 320 164V206C250 210 190 202 130 200S50 196 0 200Z" fill="#dcc9a4"/>
    <rect x="10" y="46" width="98" height="92" fill="#f6eddb"/><rect x="92" y="46" width="16" height="92" fill="#dccdb0"/><rect x="5" y="41" width="108" height="8" rx="2" fill="#6a98bd"/><rect x="44" y="18" width="26" height="26" rx="3" fill="${WHITE}"/><path d="M53.500 23h7v5h5v7h-5v5h-7v-5h-5v-7h5Z" fill="${RED}"/>
    ${[20, 40, 60, 78].map(x => `<rect x="${x}" y="84" width="11" height="13" fill="#a9cfe0"/>`).join('')}<rect x="42" y="108" width="24" height="30" fill="#8fb5d1"/><path d="M54 108V138" stroke="${WHITE}" stroke-width="2"/>
    ${arrow(184, 108, 90, 28)}
    ${shadow(143, 189, 40, 5)}${person(130, 187, 1.7, { top: '#fbf6ea', bottom: '#5a5f70', hair: '#3f3a36', arm: `<path d="M-6 -21.500L-9 -14M6 -21.500L12 -15" stroke="#e4dcc8" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9.200" cy="-12.600" r="1.800" fill="${SK[0]}"/><circle cx="13" cy="-14" r="1.900" fill="${SK[0]}"/>` })}${kit(154, 176, .56)}
    ${person(272, 178, 1.2, { top: '#5f9f7f', long: true, hair: '#6b4a35' })}${shadow(262, 190, 46, 6)}<path d="M222 178h84l8 14h-98Z" fill="#8fb5d1"/><rect x="238" y="166" width="66" height="17" rx="8.500" fill="#e5b844"/><path d="M240 178Q270 184 302 178V179Q300 183 295 183H246Q240 183 240 178Z" fill="#c99a35"/><circle cx="230" cy="173" r="11.500" fill="${SK[0]}"/><path d="M219 174C216 160 230 158 236 164C230 164 224 166 219 174Z" fill="#5a4334"/><path d="M224 172q2.500 2 5 0M232 172q2.500 2 5 0" stroke="${INK}" stroke-width="1.300" fill="none" stroke-linecap="round"/><path d="M229 178.500h4" stroke="${INK}" stroke-width="1.200" stroke-linecap="round"/>
    ${tag(56, 66, 'びょういん')}${tag(232, 20, '1970ねんだいの はじめ')}${tag(156, 84, 'もちはこぶ')}${tag(252, 108, 'かんじゃの ところへ')}${tag(190, 207, 'ハートエイド', 158, 180)}`);

  add('aed-2004', '320 252', 'にほんでは 2004ねん7がつ、いりょうの しごとで ない ひとも AED を つかえるように なった。そこから がっこう・えき・こうきょうの たてもの・おみせに ひろまった', `
    ${bg(252, '#dcebee')}${cloud(34, 32, .8)}${cloud(288, 36, .8)}<rect y="160" width="320" height="92" fill="#d3c6ad"/><rect y="160" width="320" height="6" fill="#b9ab8f"/>
    <rect x="6" y="84" width="72" height="78" fill="#f6eddb"/><path d="M30 84V66L42 56L54 66V84Z" fill="#eadcc0"/><circle cx="42" cy="73" r="6.500" fill="${WHITE}"/><path d="M42 69V73H45" stroke="${INK}" stroke-width="1.400" fill="none"/><rect x="4" y="81" width="76" height="6" fill="#b0835a"/>
    <rect x="86" y="92" width="72" height="70" fill="#cfd9dc"/><path d="M80 94L92 76H152L164 94Z" fill="#6f7f88"/><path d="M92 76H152L156 82H88Z" fill="#8d9ca4"/>
    <rect x="166" y="82" width="68" height="80" fill="#efe0c4"/><path d="M160 84L200 60L240 84Z" fill="#d9c4a2"/><path d="M172 90V162M228 90V162M186 90V162M214 90V162" stroke="${WHITE}" stroke-width="5"/>
    <rect x="244" y="88" width="70" height="74" fill="#f8efdc"/><path d="M240 88H318V104${[0, 1, 2, 3, 4, 5].map(() => 'q-6.500 8 -13 0').join('')}Z" fill="${RED}"/>${[0, 1, 2].map(i => `<path d="M${253 + i * 26} 88h13v16q-6.500 8 -13 0Z" fill="${WHITE}"/>`).join('')}
    ${[[42, 26], [122, 26], [200, 22], [279, 26]].map(([x, w]) => `<rect x="${x - w / 2}" y="138" width="${w}" height="24" fill="#8fb5d1"/><path d="M${x} 138V162" stroke="${WHITE}" stroke-width="2"/>`).join('')}
    ${mark(42, 111, .5)}${mark(122, 114, .5)}${mark(200, 110, .5)}${mark(279, 121, .42)}
    ${arrow(48, 48, 236, 34)}${arrow(124, 66, 208, 22)}${arrow(196, 53, 152, 12)}${arrow(270, 70, 126, 38)}
    ${person(20, 228, .95, { top: '#6a98bd' })}${person(84, 228, .95, { top: '#e5b844', long: true, bottom: '#8a7a69' })}${person(162, 228, 1, { top: '#5f9f7f', hair: '#8c8880' })}${person(238, 228, .95, { top: '#8f83bf', long: true, hair: '#3f3a36' })}${person(303, 228, .95, { top: '#e09d62' })}
    ${tag(160, 24, '2004ねん7がつ', null, null, 15)}${tag(42, 176, 'がっこう')}${tag(122, 176, 'えき')}${tag(200, 176, 'たてもの')}${tag(274, 176, 'おみせ')}
    ${T(160, 245, 'その ばに いた ひとが つかえる', 13)}`);

  {
    // ならんだ まちに、マークの はたが たつ
    const cols = ['#f6eddb', '#cfd9dc', '#eed2bd', '#dfe6cf', '#e8dcc0'], roofs = ['#c9634e', '#6f7f88', '#b0835a', '#5f8f9f', '#8a7a69'];
    const row = (y, n, w, h0, sh) => Array.from({ length: n }, (_, i) => {
      const x = sh + i * w, h = h0 + (i * 7 + y) % 13, k = (i * 2 + Math.round(y / 40)) % 5, bw = w - 7;
      return `<rect x="${x}" y="${y - h}" width="${bw}" height="${h}" fill="${cols[k]}"/><rect x="${x + bw - 7}" y="${y - h}" width="7" height="${h}" fill="#2a2924" opacity=".09"/><rect x="${x - 2}" y="${y - h - 4}" width="${bw + 4}" height="5" rx="1" fill="${roofs[k]}"/><rect x="${x + 5}" y="${y - 12}" width="6" height="7" fill="#8fb5d1"/><rect x="${x + 15}" y="${y - 12}" width="6" height="7" fill="#8fb5d1"/><path d="M${x + bw / 2} ${y - h - 4}v-6" stroke="#6b5a4c" stroke-width="2"/><use href="#f-aed-count-m" x="${x + bw / 2}" y="${y - h - 19}"/>`;
    }).join('');
    add('aed-count', '320 250', '2024ねん12がつの おわりに、にほんに おかれて いる AED は やく 71まんだいと みつもられて いる', `
      <defs><g id="f-aed-count-m">${mark(0, 0, .26)}</g></defs>${bg(250, '#cfe0e8')}<path d="M0 78L50 48L96 76L150 40L206 78L262 50L320 80V120H0Z" fill="#a9c3c0"/><path d="M140 47L150 40L161 47.500L155 52L150 48L146 52Z" fill="${WHITE}"/>
      <rect y="96" width="320" height="154" fill="#a9c79a"/><path d="M0 134H320V142H0ZM0 188H320V198H0Z" fill="#cdbf9f"/>
      ${row(132, 8, 40, 18, 6)}${row(186, 7, 46, 22, 2)}<rect y="238" width="320" height="12" fill="#cdbf9f"/>${row(240, 6, 53, 24, 4)}
      <g class="lb"><rect x="42" y="8" width="236" height="50" rx="16" fill="${WHITE}"/>${T(134, 32, 'やく 71まんだい', 19, '', 'middle', 700)}${T(240, 31, '（みつもり）', 12)}${T(160, 50, '2024ねん12がつの おわり', 12)}</g>`);
  }

  add('aed-sign', '320 240', 'せかい きょうつうの AED の マーク（2008ねん）：じの ない みどりの しかく、ハートと いなずま、みぎうえに じゅうじ', `
    ${bg(240, '#f3e6d6')}<path d="M0 0H320V14H0Z" fill="#e2d1b8"/><rect y="196" width="320" height="44" fill="#b9c4c2"/><rect y="191" width="320" height="6" fill="${WHITE}"/><path d="M0 214H320" stroke="#a5b2b0" stroke-width="2"/>
    <rect x="36" y="28" width="148" height="148" rx="10" fill="#d3c0a4"/><rect x="31" y="22" width="148" height="148" rx="10" fill="${WHITE}"/>${mark(105, 96, 1.65)}
    ${person(196, 228, 1.15, { top: '#e5b844', hair: '#3f3a36', skin: '#b98560' })}${person(236, 228, 1.2, { top: '#6a98bd', long: true, hair: '#b98a4c' })}${person(277, 228, 1.05, { top: RED, bottom: '#8a7a69' })}
    ${tag(238, 40, 'じゅうじ', 147, 53)}${tag(244, 84, 'ハート', 134, 88)}${tag(240, 126, 'いなずま', 104, 100)}${tag(92, 208, 'じは いれない', null, null, 13)}`);

  add('aed-buzzer', '320 230', 'AED を いれる はこには、とびらを あけると ブザーが なる ものが ある。ひつような とき いがいは あけない', `
    ${bg(230, '#dfe6dc')}<rect y="186" width="320" height="44" fill="#cdb48e"/><rect y="181" width="320" height="6" fill="${WHITE}"/><path d="M0 120H320" stroke="#cbd6c8" stroke-width="3"/>
    <rect x="62" y="24" width="104" height="150" rx="7" fill="#c3cec1"/><rect x="56" y="18" width="104" height="150" rx="7" fill="${WHITE}"/><path d="M148 18H153Q160 18 160 25V161Q160 168 153 168H148Z" fill="#dcdcd2"/>
    ${mark(108, 45, .46)}<rect x="68" y="72" width="78" height="84" rx="4" fill="#6f7f88"/><rect x="73" y="77" width="68" height="74" fill="#cfe0e6"/><path d="M73 77H141V84H73Z" fill="#a9bfc8"/><rect x="73" y="141" width="68" height="10" fill="#a9bfc8"/>${kit(107, 122, .88)}
    <path d="M68 72L30 60V170L68 156Z" fill="#8d9ca4"/><path d="M63 77L35 68V162L63 151Z" fill="#dff0f4" opacity=".9"/><path d="M57 80L41 104M57 92L41 116" stroke="${WHITE}" stroke-width="3"/><rect x="26" y="106" width="6" height="22" rx="3" fill="#4f5d65"/>
    <circle cx="143" cy="42" r="9" fill="#8a3f33"/><circle cx="143" cy="42" r="6.500" fill="${RED}"/><circle cx="141" cy="40" r="2" fill="#eda9a0"/>
    ${limb('M170 28Q180 42 170 56M184 20Q200 42 184 64M198 12Q220 42 198 72', '#e0a030', 4)}
    ${shadow(254, 208, 26, 4)}${person(254, 206, 2.1, { top: '#6a98bd', arm: `<path d="M-6 -21.500L-13 -25L-9.500 -30M6 -21.500L13 -25L9.500 -30" stroke="#6a98bd" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, mouth: 'M-1.500 -26.800Q0 -28.600 1.500 -26.800' })}<circle cx="235" cy="142" r="5" fill="${SK[0]}"/><circle cx="273" cy="142" r="5" fill="${SK[0]}"/>
    ${T(264, 48, 'ブー！', 24, '#b8503c', 'middle', 700)}${T(118, 216, 'ひつような とき いがいは あけない', 12.5)}`);

  {
    // 12だんの メーター。on まで ぬる
    const meter = (x, y, on, half, c) => `<rect x="${x - 3}" y="${y - 3}" width="22" height="90" rx="5" fill="#5d6c75"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${x}" y="${y + 77 - i * 7}" width="16" height="5.500" rx="1" fill="${i < on ? c : i < on + half ? '#f0dd9f' : '#87969e'}"/>`).join('')}`;
    const pads = (x, y, c) => `<path d="M${x} ${y + 12}V${y - 6}M${x + 24} ${y + 14}V${y - 6}" stroke="#7d6f60" stroke-width="1.600"/><rect x="${x - 9}" y="${y}" width="19" height="25" rx="4" fill="${c}"/><rect x="${x + 14}" y="${y}" width="19" height="25" rx="4" fill="${c}"/><rect x="${x - 6}" y="${y + 3}" width="13" height="19" rx="3" fill="${WHITE}"/><rect x="${x + 17}" y="${y + 3}" width="13" height="19" rx="3" fill="${WHITE}"/>`;
    add('aed-kids', '320 232', 'しょうがっこうに あがる まえの こには、みしゅうがくじようパッドか みしゅうがくじようモード。でんきの つよさを おとなの 3ぶんの1から 4ぶんの1くらいに よわめる。しょうがくせいからは おとなと おなじ', `
      ${bg(232, '#f6dcd6')}<path d="M160 0H320V232H160Z" fill="#dfe9dc"/><path d="M0 164H160V232H0Z" fill="#dcae9c"/><path d="M160 164H320V232H160Z" fill="#b8a07c"/><path d="M0 160H320V165H0Z" fill="${WHITE}"/>
      <path d="M10 44Q48 60 86 44T158 46" stroke="#b98a7a" stroke-width="1.500" fill="none"/><path d="M26 50l12 1l-7 12zM60 52l12 -2l-4 13z" fill="#e5b844"/><path d="M100 41l12 -1l-5 13zM132 42l12 2l-7 12z" fill="#6a98bd"/>
      <rect x="172" y="44" width="70" height="38" rx="2" fill="#b0835a"/><rect x="175" y="47" width="64" height="32" fill="#4f7f68"/><path d="M182 57h24M182 66h38" stroke="#cfe0d4" stroke-width="2" stroke-linecap="round"/>
      <rect x="22" y="168" width="22" height="16" rx="2" fill="#e5b844"/><rect x="28" y="154" width="16" height="15" rx="2" fill="#6a98bd"/>
      ${shadow(68, 192, 18, 3)}${person(68, 190, 1.75, { top: '#e59aa2', bottom: '#8f83bf', long: true })}<path d="M59 119l-10 -6v12zM59 119l10 -6v12z" fill="${RED}"/>
      ${shadow(208, 192, 24, 4)}${person(208, 190, 2.35, { top: '#6a98bd', hair: '#3f3a36' })}
      <g transform="translate(131 69) scale(.7)">${bolt('#e0a030')}</g>${meter(123, 91, 3, 1, '#e0a030')}<g transform="translate(286 60) scale(1.150)">${bolt('#e0a030')}</g>${meter(278, 91, 12, 0, '#e0a030')}
      ${tag(80, 20, 'みしゅうがくじ', null, null, 13)}${tag(240, 20, 'しょうがくせい〜', null, null, 13)}${tag(80, 212, 'でんきを よわく', null, null, 13)}${tag(240, 212, 'おとなと おなじ', null, null, 13)}`);
  }

  add('aed-look', '320 230', 'えき・がっこう・スーパーで、みどりの ハートと いなずまの マークを さがす。じゅうじが ついて いるか、じが はいって いないかを みる。はこは あけない', `
    ${bg(230, '#f8efdc')}<rect y="184" width="320" height="46" fill="#c9b697"/><rect y="180" width="320" height="5" fill="${WHITE}"/><path d="M0 0H320V20${Array.from({ length: 10 }, () => 'q-16 14 -32 0').join('')}Z" fill="#5f9f7f"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${i * 64} 0h32v20q-16 14 -32 0Z" fill="${WHITE}"/>`).join('')}
    <path d="M-4 146H70L62 184H-4Z" fill="#b0835a"/><path d="M-4 158H68" stroke="#8a6449" stroke-width="2"/>${[[8, RED], [24, '#e0a030'], [40, RED], [56, '#e0a030'], [16, '#e0a030', 1], [32, RED, 1], [48, '#8fb36a', 1]].map(([x, c, u]) => `<circle cx="${x}" cy="${u ? 128 : 140}" r="8.500" fill="${c}"/><circle cx="${x - 3}" cy="${u ? 125 : 137}" r="2.500" fill="${WHITE}" opacity=".5"/>`).join('')}
    <rect x="180" y="36" width="94" height="146" rx="6" fill="#d8c7a8"/><rect x="174" y="32" width="94" height="148" rx="6" fill="${WHITE}"/><path d="M256 32H262Q268 32 268 38V174Q268 180 262 180H256Z" fill="#dcdcd2"/>${mark(215, 75, .86)}<rect x="188" y="120" width="54" height="50" rx="4" fill="#6f7f88"/><rect x="192" y="124" width="46" height="42" fill="#cfe0e6"/>${kit(215, 150, .6)}<rect x="245" y="138" width="5" height="15" rx="2" fill="#4f5d65"/>
    <circle cx="237" cy="53" r="14" fill="none" stroke="#e5b844" stroke-width="3.500"/>
    ${shadow(122, 218, 30, 4)}${person(122, 216, 2.3, { top: '#e09d62', bottom: '#4f6f8c', arm: `<path d="M-6 -21.500L-9 -13.500M6 -21.500L13 -28" stroke="#d08a4e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9.300" cy="-12.200" r="1.800" fill="${SK[0]}"/><circle cx="14" cy="-29" r="1.900" fill="${SK[0]}"/>` })}
    ${tag(80, 52, 'じゅうじは ある？', 223, 53)}${tag(62, 84, 'じは ない？', 184, 88)}${tag(236, 208, 'みるだけ・あけない', null, null, 13)}`);
  // ---------- おへそ ----------
  const HAIR = '#6b4a35';
  const head = (x, y, s, o = {}) => {
    const { hair = HAIR, eye = 'open', style = 'short', mouth = 'M-6 13Q0 19 6 13', rot = 0 } = o;
    const e = { open: `<circle cx="-11" cy="2" r="2.800" fill="${INK}"/><circle cx="11" cy="2" r="2.800" fill="${INK}"/>`, shut: `<path d="M-15 2q4 4 8 0M7 2q4 4 8 0" stroke="${INK}" stroke-width="2.200" fill="none" stroke-linecap="round"/>`, down: `<circle cx="-10" cy="6" r="2.600" fill="${INK}"/><circle cx="10" cy="6" r="2.600" fill="${INK}"/>` }[eye];
    const h = { short: `<path d="M-30 0C-35 -26 -20 -40 2 -40S35 -26 30 0C29 -6 27 -11 23 -16C14 -13 4 -14 -4 -21C-8 -14 -19 -12 -24 -11C-27 -8 -29 -4 -30 0Z" fill="${hair}"/>`, twin: `<path d="M-30 2C-34 -26 -20 -40 0 -40S34 -26 30 2C29 -5 28 -9 26 -12C10 -8 -10 -8 -26 -12C-28 -9 -29 -5 -30 2Z" fill="${hair}"/>`, baby: `<path d="M-14 -27Q0 -36 14 -27Q0 -31 -14 -27Z" fill="${hair}"/><path d="M0 -30C-2 -42 10 -42 7 -35" stroke="${hair}" stroke-width="3" fill="none" stroke-linecap="round"/>` }[style];
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${style === 'twin' ? `<path d="M-28 -20C-46 -26 -52 -8 -46 10C-38 12 -32 0 -27 -10ZM28 -20C46 -26 52 -8 46 10C38 12 32 0 27 -10Z" fill="${hair}"/>` : ''}<circle cx="-29" cy="3" r="6" fill="${SK[0]}"/><circle cx="29" cy="3" r="6" fill="${SK[1]}"/><circle r="30" fill="${SK[0]}"/><path d="M22 -20A30 30 0 0 1 -16 25C12 26 27 6 22 -20Z" fill="${SK[1]}" opacity=".6"/><circle cx="-18" cy="10" r="5" fill="#eda9a0" opacity=".7"/><circle cx="18" cy="10" r="5" fill="#eda9a0" opacity=".7"/>${e}<path d="${mouth}" stroke="${INK}" stroke-width="2.200" fill="none" stroke-linecap="round"/>${h}</g>`;
  };
  const navel = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="14" ry="11" fill="#dda07c"/><ellipse cy="2" rx="9.500" ry="7.500" fill="#b9705a"/><ellipse cy="4" rx="5.500" ry="4" fill="#96543f"/><path d="M-11 -5Q0 -14 11 -5" stroke="#fbe3cb" stroke-width="2.600" fill="none" stroke-linecap="round"/></g>`;
  // シャツを あげた 子。(x, y) が おへそ
  const kid = (x, y, s, o = {}) => {
    const { top = '#e5b844', topD = '#c99a35', pants = '#4f6f8c', legs = true, nv = navel(0, 0, .5) } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${legs ? `${limb('M-14 28L-17 84M14 28L18 84', SK[0], 15)}<path d="M-25 88h14M11 88h14" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M-24 10H24C28 24 28 38 26 48H2L0 38L-2 48H-26C-28 38 -28 24 -24 10Z" fill="${pants}"/>` : ''}<path d="M-23 -28H23C27 -12 27 4 24 16H-24C-27 4 -27 -12 -23 -28Z" fill="#fbe3cb"/><path d="M14 -28H23C27 -12 27 4 24 16H12Q18 -6 14 -28Z" fill="${SK[1]}"/>${legs ? `<path d="M-24.500 11Q0 17 24.500 11L25 17Q0 23 -25 17Z" fill="${pants}"/>` : ''}<path d="M-28 -54C-16 -62 16 -62 28 -54C32 -42 30 -28 28 -18Q0 -12 -28 -18C-30 -28 -32 -42 -28 -54Z" fill="${top}"/><path d="M18 -60C22 -58 26 -56 28 -54C32 -42 30 -28 28 -18L16 -15.500Q22 -38 18 -60Z" fill="${topD}"/>${limb('M-26 -50C-40 -40 -42 -28 -28 -20', top, 13)}${limb('M26 -50C40 -40 42 -28 28 -20', topD, 13)}<circle cx="-25" cy="-19" r="7" fill="${SK[0]}"/><circle cx="25" cy="-19" r="7" fill="${SK[1]}"/>${head(0, -86, .92, o)}${nv}</g>`;
  };
  // よこむきで まるまった おなかの なかの あかちゃん。もとの 図（navel-umbilical-cord）と おなじ すがた。(x, y) が からだの まんなか、おへそは (x+26s, y+16s)
  const fetus = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-80 -164)"><path d="M62 150C44 160 38 190 52 208C64 222 92 222 102 208C110 196 110 172 100 160C90 148 74 144 62 150Z" fill="${SK[0]}"/><path d="M52 208C64 222 92 222 102 208C110 196 110 172 100 160C102 184 88 206 48 200Z" fill="${SK[1]}"/>${o.mid || ''}${limb('M86 202C104 206 118 202 116 192', SK[1], 16)}${limb('M66 206C86 218 112 216 122 204', SK[0], 15)}${limb('M120 208q8 -2 8 -10', SK[0], 10)}${limb('M74 160C82 172 92 172 100 164', SK[1], 11)}<circle cx="78" cy="128" r="30" fill="${SK[0]}"/><path d="M100 107A30 30 0 0 1 64 154.500C90 152 104 134 100 107Z" fill="${SK[1]}" opacity=".6"/><path d="M58 106Q70 96 84 100" stroke="#7d604c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M80 130Q85 134 90 129M98 128Q102 131 105 126M91 142Q95 145 99 141" stroke="${INK}" stroke-width="2.400" fill="none" stroke-linecap="round"/><circle cx="84" cy="139" r="5" fill="#eda9a0" opacity=".7"/><ellipse cx="60" cy="132" rx="5" ry="7" fill="${SK[1]}"/></g>`;
  // たいばん。はば 80、まんなかが (x, y)。へそのおは したの まんなかから
  const plac = (x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-40 0C-40 -14 -22 -21 0 -21S40 -14 40 0C38 14 20 16 0 16S-38 14 -40 0Z" fill="#c4604f"/><path d="M-40 0C-40 -14 -22 -21 0 -21S40 -14 40 0C20 -12 -18 -12 -34 8Q-40 6 -40 0Z" fill="#dd8a7a"/><path d="M0 15C-4 6 -14 4 -24 5M0 15C2 4 12 2 24 4M0 15C0 6 -2 0 -6 -5" stroke="#a34a38" stroke-width="2.400" fill="none" stroke-linecap="round"/></g>`;
  const cord = (d, w = 10) => `${limb(d, '#b98fa8', w)}${limb(d, '#f0dce6', w * .72)}<path d="${d}" stroke="${RED}" stroke-width="${(w * .2).toFixed(1)}" fill="none" stroke-dasharray="6 8"/><path d="${d}" stroke="${PUR}" stroke-width="${(w * .2).toFixed(1)}" fill="none" stroke-dasharray="6 8" stroke-dashoffset="7"/>`;
  const dot = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e5b844"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .35}" fill="${WHITE}"/>`;
  const waste = (x, y, r = 4) => `<rect x="${x - r}" y="${y - r}" width="${r * 2}" height="${r * 2}" rx="${r * .6}" transform="rotate(20 ${x} ${y})" fill="#96693f"/>`;

  add('nv-in-womb', '320 266', 'おかあさんの おなかの なかで、あかちゃんは ようすいと いう みずに うかんで いる。へそのおで たいばんと つながり、たいばんで さんその おおい ちを もらう', `
    ${bg(266, '#f3e6d6')}<rect x="0" y="0" width="92" height="96" fill="#fbf1d9"/><rect x="254" y="24" width="50" height="62" rx="4" fill="#dcebee"/><path d="M279 24V86M254 55H304" stroke="${WHITE}" stroke-width="3"/>
    <path d="M0 196H320V266H0Z" fill="#b9785f"/><path d="M0 196H320V206H0Z" fill="#cd8d72"/>
    <path d="M22 0C10 40 0 80 2 130V266H214C268 250 296 206 288 150C282 92 240 50 178 40C150 34 134 20 130 0Z" fill="#6f9f9a"/><path d="M22 0C10 40 0 80 2 130V266H40C24 200 22 80 50 0Z" fill="#55837f"/>
    <circle cx="178" cy="146" r="100" fill="#e3aab2"/><circle cx="178" cy="146" r="90" fill="#cfe5ee"/><path d="M106 110C96 136 98 164 108 184" stroke="${WHITE}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
    ${plac(158, 76, 1, -8)}${cord('M161 91C162 112 214 92 222 122C230 148 208 152 214 176C216 190 206 196 192 194')}${fetus(166, 176, .95)}
    <path d="M196 74q10 -4 16 -2" stroke="#e0a030" stroke-width="0" fill="none"/>${dot(176, 101)}${dot(202, 103)}${dot(222, 121)}${dot(217, 151)}<path d="M231 114C240 132 234 142 230 158" stroke="#e0a030" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M223.500 153L229 167L237 155.500Z" fill="#e0a030"/>
    ${limb('M44 60C26 120 22 196 66 224', '#55837f', 28)}${limb('M66 224C76 230 86 233 94 234', SK[0], 17)}${limb('M92 229L108 232M92 236L110 240', SK[0], 7)}
    ${tag(70, 32, 'たいばん', 138, 76)}${tag(72, 134, 'へそのお', 214, 176)}${tag(252, 20, 'さんそ・えいよう', 222, 121)}${box(270, 212, ['ようすい', '（みず）'], 236, 190)}${T(160, 256, 'あかちゃんは みずに うかんで いる', 13, '#fffdf8')}`);

  {
    const cell = (x, y, c = '#b8503c', r = 6) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .7}" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="${r * .5}" ry="${r * .3}" fill="#d98472"/>`;
    const V = 'M136 50V92C120 84 98 92 92 108C78 104 66 118 74 132C62 142 70 160 86 158C92 176 116 174 122 160C124 184 128 198 144 200C158 204 176 204 182 194C194 190 196 176 194 160C204 174 226 174 232 158C248 160 258 142 246 132C254 116 242 104 228 108C222 92 200 84 184 92V50Z';
    add('nv-placenta', '320 270', 'たいばんでは、あかちゃんの ちの みちが はいった けのような でっぱり（じゅうもう）が、おかあさんの ちの なかに ひたって いる。さんそと えいようは おかあさんから あかちゃんへ、いらなく なった ものは あかちゃんから おかあさんへ うつる。うすい まくで へだてられて いて、ちは まざらない', `
      ${bg(270, '#eeb3a6')}<path d="M0 236Q40 226 80 236T160 236T240 236T320 236V270H0Z" fill="#c4604f"/><path d="M0 0H320V46Q280 56 240 48T160 50T80 48T0 50Z" fill="#cfe5ee"/><path d="M0 46Q40 56 80 48T160 50T240 48T320 46V54Q280 64 240 56T160 58T80 56T0 58Z" fill="#dd8a7a"/>
      ${[[14, 84], [52, 226], [22, 168], [108, 222], [214, 224], [298, 96], [270, 226], [40, 104], [306, 176], [252, 100]].map(([x, y]) => cell(x, y)).join('')}
      <path d="${V}" fill="#fbeee4" stroke="#e59aa2" stroke-width="5" stroke-linejoin="round"/>
      ${limb('M150 40V112C150 128 120 110 104 124C90 136 96 146 110 142C130 136 146 150 148 172C150 188 168 190 172 176', RED, 7)}${limb('M170 40V112C170 128 200 110 216 124C230 136 224 146 210 142C192 136 176 150 172 176', PUR, 7)}
      <path d="M150 82L145.500 90H154.500Z" fill="${WHITE}"/><path d="M170 90L165.500 82H174.500Z" fill="${WHITE}"/>
      ${dot(26, 128, 5)}${dot(42, 144, 5)}${dot(34, 112, 4)}${dot(82, 134, 4)}${arrow(78, 128, 90, 20, '#e0a030')}${waste(296, 128, 5)}${waste(280, 146, 4.5)}${waste(238, 134, 4)}${arrow(276, 126, 90, 20, '#96693f')}
      ${tag(160, 20, 'あかちゃんの がわ → へそのおへ')}${tag(66, 78, 'じゅうもう', 127, 100)}${tag(250, 74, 'うすい まく', 209, 90)}${tag(66, 206, 'さんそ・えいよう')}${tag(248, 206, 'いらなく なった もの')}${tag(160, 252, 'おかあさんの ち（しきゅうの かべの がわ）', null, null, 12)}`);
  }

  add('nv-cord', '320 280', 'へそのおは、あかちゃんと たいばんを つなぐ くだ。にんしんの こうはんには ながさ 50〜60センチ、ふとさ 1〜2センチ。なかは しろい ゼリー（ワルトンこうしつ）で まもられて いる。5しゅうごろから のびはじめ、10しゅうごろに かたちが できあがる', `
    ${bg(280, '#dcebee')}<rect y="156" width="320" height="124" fill="#e8c9c4"/>
    ${plac(28, 54, .62, 90)}${cord('M38 54C60 20 84 88 110 56S158 26 178 58', 14)}
    <rect x="16" y="88" width="178" height="20" rx="3" fill="#e5c983"/><path d="M16 104H194V105Q194 108 191 108H19Q16 108 16 105Z" fill="#c9a75c"/>${Array.from({ length: 17 }, (_, i) => `<path d="M${26 + i * 10} 88v${i % 5 ? 5 : 9}" stroke="#7d6540" stroke-width="1.300"/>`).join('')}
    <path d="M176 57L206 34M180 66L206 100" stroke="#b98fa8" stroke-width="1.500" stroke-dasharray="4 3"/>
    <circle cx="246" cy="68" r="44" fill="#b98fa8"/><circle cx="246" cy="68" r="39" fill="${WHITE}"/><path d="M280 50A39 39 0 0 1 222 99C256 104 280 82 280 50Z" fill="#e9e3ea"/><circle cx="246" cy="54" r="14" fill="${RED}"/><circle cx="246" cy="54" r="9" fill="#a34a38"/><circle cx="231" cy="83" r="8.500" fill="${PUR}"/><circle cx="231" cy="83" r="4.500" fill="#64589a"/><circle cx="261" cy="83" r="8.500" fill="${PUR}"/><circle cx="261" cy="83" r="4.500" fill="#64589a"/>
    ${tag(104, 128, 'ながさ 50〜60センチ')}${tag(272, 14, 'しろい ゼリー', 272, 60)}${box(246, 134, ['きった ところ', 'ふとさ 1〜2センチ'])}
    <path d="M20 226H304" stroke="#a5706c" stroke-width="4" stroke-linecap="round"/>${[[24, '0'], [98, '5しゅう'], [172, '10しゅう'], [262, 'こうはん']].map(([x, t]) => `<circle cx="${x}" cy="226" r="5.500" fill="${WHITE}"/><circle cx="${x}" cy="226" r="3" fill="#a5706c"/>${T(x, 248, t, 12)}`).join('')}
    ${cord('M92 210H104', 7)}${cord('M154 208C162 200 170 214 178 206S186 206 188 208', 8)}${cord('M230 210C232 196 242 198 244 206S254 214 258 204S270 196 272 206S286 214 292 204', 9)}
    ${tag(92, 188, 'のびはじめる', null, null, 11.5)}${tag(172, 188, 'できあがる', null, null, 11.5)}${tag(264, 188, '50〜60センチ', null, null, 11.5)}${T(160, 269, 'にんしん なんしゅうめ？', 13)}`);

  add('nv-vessels', '320 236', 'へそのおの なかの ちの みちは 3ぼん。ふとい じょうみゃく 1ぽんは たいばんから あかちゃんへ さんその おおい ちを はこぶ。ほそい どうみゃく 2ほんは あかちゃんから たいばんへ さんその すくない ちと いらなく なった ものを かえす', `
    ${bg(236, '#cfe5ee')}<path d="M0 0H22Q34 118 22 236H0Z" fill="#e3aab2"/><path d="M0 0H10Q22 118 10 236H0Z" fill="#cf8b95"/>${[[60, 214, 5], [300, 32, 6], [312, 50, 3.5], [44, 34, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" opacity=".7"/>`).join('')}
    ${plac(38, 118, 1.1, -90)}
    <path d="M56 84C96 72 180 76 236 88V152C180 164 96 162 56 152Z" fill="#b98fa8"/><path d="M58 89C96 77 180 81 236 93V147C180 159 96 157 58 147Z" fill="${WHITE}"/><path d="M58 138C96 148 180 150 236 138V147C180 159 96 157 58 147Z" fill="#ece0ea"/>
    ${limb('M54 104C100 94 180 96 226 106', RED, 17)}<path d="M54 100C100 90 180 92 226 102" stroke="#dd8a7a" stroke-width="4" fill="none" stroke-linecap="round"/>${limb('M56 126C100 121 180 122 232 126M56 142C100 145 180 146 232 140', PUR, 8.5)}
    ${dot(88, 99)}${dot(116, 97)}${dot(174, 98)}${dot(202, 101)}${next(144, 97, WHITE)}${[[126, 122.500], [126, 144]].map(([x, y]) => `<path d="M${x + 5} ${y - 4.500}L${x - 2} ${y}L${x + 5} ${y + 4.500}Z" fill="${WHITE}"/>`).join('')}${waste(92, 123.500, 2.8)}${waste(160, 122.500, 2.8)}${waste(188, 144, 2.8)}${waste(92, 143.500, 2.8)}
    <g transform="translate(540 -54) scale(-1 1)">${fetus(268, 164, 1)}</g>
    ${box(137, 32, ['いきみち 1ぽん（ふとい じょうみゃく）', 'さんそ いっぱいの ち'], 146, 88)}${box(146, 211, ['かえりみち 2ほん（ほそい どうみゃく）', 'さんその へった ち・いらなく なった もの'], 146, 144, 11.5)}${tag(38, 170, 'たいばん')}${tag(278, 178, 'あかちゃん')}`);

  {
    // しょうめんの あかちゃん。(x, y) は むねの まんなか
    const lungs = (k, c, d) => `<path d="M0 -34V-14M0 -14L-9 -5M0 -14L9 -5" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(-5 -8) scale(${k})"><path d="M0 0C-12 -12 -28 4 -27 26C-26 36 -10 34 0 26Z" fill="${c}"/><path d="M-27 26C-26 36 -10 34 0 26V19Q-12 28 -27 22Z" fill="${d}"/></g><g transform="translate(5 -8) scale(${k})"><path d="M0 0C12 -12 28 4 27 26C26 36 10 34 0 26Z" fill="${c}"/><path d="M27 26C26 36 10 34 0 26V19Q12 28 27 22Z" fill="${d}"/></g>`;
    const babe = (x, y, lg, o) => `<g transform="translate(${x} ${y})">${o.back || ''}${limb('M-16 52C-36 56 -36 70 -18 74M16 52C36 56 36 70 18 74', SK[1], 17)}<path d="M-28 -20C-40 0 -40 40 -28 58Q0 70 28 58C40 40 40 0 28 -20Q0 -30 -28 -20Z" fill="${SK[0]}"/><path d="M28 -20C40 0 40 40 28 58Q18 63 6 64C30 40 34 6 20 -23Z" fill="${SK[1]}"/>${o.diaper ? `<path d="M-32 48Q0 58 32 48C32 62 22 72 0 74C-22 72 -32 62 -32 48Z" fill="${WHITE}"/>` : ''}${lg}${o.arms}${head(0, -52, 1.02, { style: 'baby', hair: '#7d604c', ...o.h })}${o.front || ''}</g>`;
    add('nv-first-breath', '320 256', 'うまれた あかちゃんが さいしょに いきを すうと、はいが くうきで ふくらむ。ここから、さんそは じぶんの はいで もらう。へそのおを クランプで とめると、たいばんとの つながりが きれる', `
      ${bg(256, '#e3aab2')}<path d="M0 0H160V256H0Z" fill="#cfe5ee"/><path d="M0 0H8Q18 110 8 256H0ZM160 0H152Q142 110 152 256H160Z" fill="#e3aab2"/><path d="M160 0H320V256H160Z" fill="#fbf1d9"/><path d="M160 150H320V256H160Z" fill="#a9cbd6"/><path d="M160 150Q240 140 320 150V158Q240 148 160 158Z" fill="${WHITE}"/>
      ${babe(76, 122, lungs(.62, '#c98f92', '#b0767a'), { back: '', arms: limb('M-30 -8C-46 10 -40 30 -22 34', SK[0], 13) + limb('M30 -8C46 10 40 30 22 34', SK[1], 13), h: { eye: 'shut', mouth: 'M-4 14H4' }, front: cord('M0 52C20 60 40 40 56 62S66 92 78 88', 8) })}
      ${babe(226, 122, lungs(1.02, '#eda0a4', '#d97f86'), { diaper: 1, arms: limb('M-32 -12L-56 -26', SK[0], 13) + limb('M32 -12L56 -26', SK[1], 13), h: { mouth: 'M0 9A5.500 6.500 0 1 0 .1 9Z', eye: 'open' }, front: `${cord('M0 40C8 46 18 44 26 46', 7)}<rect x="22" y="36" width="8" height="21" rx="3" fill="#e0a030"/><path d="M26 39V54" stroke="#fbe6a8" stroke-width="2"/>` })}
      ${limb('M182 98C194 88 200 86 212 84M186 112C198 102 206 96 215 90', '#6a98bd', 3.2)}<path d="M212 78L222 84L213 92Z" fill="#6a98bd"/>
      ${tag(76, 18, 'うまれる まえ', null, null, 13)}${tag(240, 18, 'さいしょの いき', null, null, 13)}${T(179, 76, 'すーっ', 12, '#3f6f94')}${tag(285, 164, 'クランプ', 252, 170, 11.5)}
      ${box(80, 230, ['はいに くうきは', 'まだ はいって いない'])}${box(240, 230, ['はいが くうきで ふくらむ', 'さんそは じぶんの はいで'], null, null, 11.5)}`);
  }

  add('nv-clamp', '320 236', 'うまれた すぐ あとに、へそのおの 2かしょを クランプで とめて、その あいだを きる。へそのおには しんけいが ないので、きっても あかちゃんは いたくない', `
    ${bg(236, '#dfe9dc')}<path d="M0 118Q160 104 320 118V236H0Z" fill="#a9cbd6"/><path d="M0 118Q160 104 320 118V126Q160 112 0 126Z" fill="${WHITE}"/><path d="M0 188Q160 180 320 188V236H0Z" fill="#8fb6c4"/>
    ${shadow(78, 180, 84, 9)}${limb('M118 160C138 144 150 156 146 170', SK[1], 17)}<path d="M50 118C76 100 116 108 126 134C134 158 124 178 100 178H52C36 172 34 132 50 118Z" fill="${SK[0]}"/><path d="M36 160C38 172 44 178 52 178H100C124 178 134 158 126 134C122 160 92 172 36 160Z" fill="${SK[1]}"/><path d="M104 114C124 126 134 156 120 174Q112 180 98 178Q112 150 104 114Z" fill="${WHITE}"/>${limb('M112 172C130 182 142 180 150 170', SK[0], 16)}${limb('M58 132C64 146 66 156 60 164', SK[0], 13)}
    ${head(40, 138, .98, { style: 'baby', hair: '#7d604c', rot: -62, eye: 'shut', mouth: 'M-6 12Q0 19 6 12' })}
    ${cord('M86 110C92 92 118 100 146 100S250 104 326 96', 13)}
    ${[158, 238].map(x => `<rect x="${x - 6}" y="80" width="12" height="42" rx="4" fill="#e0a030"/><path d="M${x + 2} 80q4 0 4 4V118q0 4 -4 4z" fill="#b98222"/><path d="M${x - 3} 85V117" stroke="#fbe6a8" stroke-width="2" stroke-linecap="round"/>`).join('')}
    <path d="M193 54L206 108L199 104L190 58ZM203 54L190 108L197 104L206 58Z" fill="#a9b7bd"/><path d="M203 54L190 108L193.500 106L206 58Z" fill="#7b8e98"/><circle cx="188" cy="45" r="9" fill="none" stroke="#6a98bd" stroke-width="5"/><circle cx="208" cy="45" r="9" fill="none" stroke="#4f7b9e" stroke-width="5"/><circle cx="198" cy="74" r="2.500" fill="#4f5d65"/>
    ${tag(198, 19, 'ここを チョキン', null, null, 14)}${tag(178, 145, 'クランプ', 158, 116)}${tag(248, 145, 'クランプ', 238, 116)}${tag(280, 62, 'たいばんへ')}${arrow(312, 82, 90, 26)}
    ${T(160, 216, 'へそのおには しんけいが ない → いたくない', 13)}`);
  // ちかくで 見た おなか：うえに ふく、したに ズボンか おむつ
  add('nv-stump', '320 226', 'おなかに のこった へそのおの ねもとは、かわいて きいろっぽい みどりから ちゃいろ、くろへと いろが かわり、1〜2しゅうかんで しぜんに とれる。ひっぱって とらない', `
    ${bg(226, '#a9cbd6')}<path d="M0 152H320V226H0Z" fill="#8fb6c4"/>
    ${[['#c8c97a', '#a3a552', 'きみどり', 0], ['#a87c4f', '#80592f', 'ちゃいろ', .5], ['#544640', '#372d29', 'くろ', 1], [null, null, 'とれた！', 0]].map(([c, d, t, k], i) => { const x = 43 + i * 78; return `<g transform="translate(${x} 0)"><path d="M-35 32Q-35 20 -23 20H23Q35 20 35 32V122Q35 134 23 134H-23Q-35 134 -35 122Z" fill="${WHITE}"/><path d="M-31 34C-24 24 24 24 31 34C35 60 35 84 31 108H-31C-35 84 -35 60 -31 34Z" fill="${SK[0]}"/><path d="M20 27Q28 29 31 34C35 60 35 84 31 108H16C28 84 30 54 20 27Z" fill="${SK[1]}"/><path d="M-33 98Q0 112 33 98L31 130H-31Z" fill="#fbf6ea"/><path d="M18 104Q28 102 33 98L31 130H16Z" fill="#dfd9c8"/><rect x="-28" y="105" width="10" height="7" rx="2" fill="#8fb5d1"/><rect x="18" y="105" width="10" height="7" rx="2" fill="#7ba2be"/>${c ? `<ellipse cy="82" rx="12" ry="8" fill="#dda07c"/><path d="M-7 83C-10 ${66 + k * 4} ${-2 + k * 2} ${60 + k * 5} ${2 + k} ${46 + k * 8}L${13 - k * 3} ${47 + k * 8}C${12 - k * 2} ${62 + k * 5} 7 72 8 83Q0 87 -7 83Z" fill="${c}"/><path d="M4 85C5 72 9 62 ${8 - k} ${47 + k * 8}L${13 - k * 3} ${47 + k * 8}C${12 - k * 2} ${62 + k * 5} 7 72 8 83Z" fill="${d}"/><path d="M-3 78C-3 70 2 64 4 57" stroke="${d}" stroke-width="1.500" fill="none"/>` : navel(0, 76, .85)}</g>${tag(x, 150, t)}`; }).join('')}
    ${[82, 160, 238].map(x => next(x - 3, 76)).join('')}
    ${T(160, 187, '1〜2しゅうかんで しぜんに とれる', 14)}${T(160, 210, 'ひっぱって とらない', 13)}`);

  add('nv-scar', '320 236', 'へそのおの ねもとが とれた あとの きずあとが おへそ。からだの さいしょの きずあと と いわれる。がくめいは アンビリカスで、へそのおの のこりと いう いみで つながって いる', `
    ${bg(236, '#dcebee')}<path d="M0 0H320V8H0Z" fill="#c5dade"/>
    <path d="M26 60C18 100 20 150 30 200H170C182 150 182 100 174 60Z" fill="${SK[0]}"/><path d="M142 60H174C182 100 182 150 170 200H130C152 160 156 100 142 60Z" fill="${SK[1]}"/>
    <path d="M6 0H196C206 24 204 50 196 66Q100 92 4 66C-4 46 -4 20 6 0Z" fill="#6a98bd"/><path d="M156 0H196C206 24 204 50 196 66Q178 72 156 76Q176 40 156 0Z" fill="#4f7b9e"/><path d="M4 58Q100 84 196 58L195 67Q100 93 4 67Z" fill="#8fb5d1"/>
    <path d="M22 186Q100 206 178 186L184 236H16Z" fill="#e0a066"/><path d="M146 196Q166 192 178 186L184 236H150Z" fill="#c47f45"/><path d="M22 186Q100 206 178 186L179 196Q100 216 21 196Z" fill="#8a6449"/>
    <path d="M136 164L168 206" stroke="#7d5a3a" stroke-width="13" stroke-linecap="round"/><path d="M134 162L166 204" stroke="#b0835a" stroke-width="8" stroke-linecap="round"/><circle cx="100" cy="130" r="47" fill="#8d9ca4"/><circle cx="100" cy="130" r="41" fill="#f8dcc2"/><path d="M130 102A41 41 0 0 1 72 160C104 162 132 138 130 102Z" fill="#edc3a0"/>${navel(100, 131, 1.7)}<path d="M68 122Q72 104 86 98" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${tag(240, 44, 'おへそ', 112, 126, 16)}${box(252, 100, ['からだの', 'さいしょの きずあと'])}${box(252, 156, ['がくめい：', 'アンビリカス'])}`);

  add('nv-inside', '320 276', 'おへその おくでは、へそのおの じょうみゃくだった ところが かんえんさくと いう ひもに なって かんぞうの ほうへ のびる。2ほんの どうみゃくの おへそに ちかい ほうも ほそい ひもに なる。ねもとの ほうは いまも ぼうこうに ちを おくる みちとして つかわれて いる', `
    ${bg(276, '#dfe9dc')}<path d="M0 226H320V276H0Z" fill="#c5d6bf"/>
    ${limb('M88 14C64 60 62 120 66 190', SK[0], 22)}${limb('M232 14C256 60 258 120 254 190', SK[1], 22)}
    <path d="M84 0C92 50 84 100 80 150C76 200 74 240 76 276H244C246 240 244 200 240 150C236 100 228 50 236 0Z" fill="${SK[0]}"/><path d="M212 0H236C228 50 236 100 240 150C244 200 246 240 244 276H222C226 200 220 90 212 0Z" fill="${SK[1]}"/>
    <path d="M100 26Q160 6 220 26C216 80 228 130 226 180C224 224 202 256 160 258C118 256 96 224 94 180C92 130 104 80 100 26Z" fill="#fbeee4"/>
    <path d="M104 40C126 22 180 24 210 42C214 54 196 70 168 74C146 90 112 98 104 80C100 66 100 50 104 40Z" fill="#a8644c"/><path d="M104 40C126 22 180 24 210 42C176 36 128 44 110 84Q102 80 103 62Q102 48 104 40Z" fill="#c07e64"/>
    ${limb('M160 138C160 118 158 96 154 74', '#d0a08c', 7)}<path d="M160 134C160 118 158 96 154 76" stroke="#b5786a" stroke-width="2" stroke-dasharray="7 4" fill="none"/>
    ${limb('M157 146C144 164 134 180 131 198', '#b9b3c4', 5)}${limb('M163 146C176 164 186 180 189 198', '#b9b3c4', 5)}
    ${limb('M131 198C130 206 134 212 142 216M112 200C118 194 126 194 131 198M112 200C104 208 102 222 102 236', RED, 6)}${limb('M189 198C190 206 186 212 178 216M208 200C202 194 194 194 189 198M208 200C216 208 218 222 218 236', RED, 6)}
    <path d="M160 199C138 199 126 212 131 225C137 240 183 240 189 225C194 212 182 199 160 199Z" fill="#f0d98f"/><path d="M178 203C192 210 192 221 186 230C176 239 146 239 135 230C158 234 180 226 178 203Z" fill="#dcbf66"/>
    ${navel(160, 142, .8)}<path d="M74 248Q160 268 246 248V276H74Z" fill="#4f6f8c"/><path d="M74 248Q160 268 246 248V255Q160 275 74 255Z" fill="#6a98bd"/>
    ${T(146, 58, 'かんぞう', 13, '#fffdf8')}${T(160, 224, 'ぼうこう', 11.5)}
    ${tag(284, 142, 'おへそ', 164, 142)}${box(270, 88, ['かんえんさく', '（じょうみゃく', 'だった ひも）'], 158, 104, 11.5)}${box(47, 160, ['どうみゃく', 'だった ひも'], 142, 171, 11.5)}${box(51, 222, ['いまも つかう', 'ちの みち'], 113, 199, 11.5)}`);

  add('nv-innie-outie', '320 240', 'おへその くぼみ（インニー）と でっぱり（アウティー）は、おへその うちがわの ひふが どう たたまれて いるかの ちがい。でっぱった おへそは、おとなでは とても すくない', `
    ${bg(240, '#dcebee')}<path d="M160 0H320V240H160Z" fill="#f3e6d6"/><path d="M0 186H160V240H0Z" fill="#b6cfd6"/><path d="M160 186H320V240H160Z" fill="#dcc3a0"/>
    ${[80, 240].map((x, i) => `<path d="M${x - 46} 34C${x - 52} 56 ${x - 50} 84 ${x - 46} 104H${x + 46}C${x + 50} 84 ${x + 52} 56 ${x + 46} 34Z" fill="${SK[0]}"/><path d="M${x + 30} 34H${x + 46}C${x + 52} 56 ${x + 50} 84 ${x + 46} 104H${x + 26}Q${x + 40} 70 ${x + 30} 34Z" fill="${SK[1]}"/><path d="M${x - 56} 28Q${x} 44 ${x + 56} 28V38Q${x} 54 ${x - 56} 38Z" fill="${i ? '#5f9f7f' : '#6a98bd'}"/><path d="M${x - 48} 92Q${x} 104 ${x + 48} 92V108H${x - 48}Z" fill="${i ? '#8a7a69' : '#4f6f8c'}"/>`).join('')}
    ${navel(80, 70, 1.1)}<circle cx="241" cy="71" r="14" fill="#dda07c"/><circle cx="239" cy="69" r="12" fill="#f8dcc2"/><path d="M232 68q7 -7 14 0M234 74q5 4 10 0" stroke="#c98d6a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M10 140H58C70 140 70 146 71 154C72 168 88 168 89 154C90 146 90 140 102 140H150V182H10Z" fill="${SK[0]}"/><path d="M10 160H54C62 160 62 178 80 178S98 160 106 160H150V182H10Z" fill="#f0c27e"/><path d="M58 140C70 140 70 146 71 154C72 168 88 168 89 154C90 146 90 140 102 140" stroke="#c98d6a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M75 154q5 5 10 0" stroke="#c98d6a" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M170 152H214C226 152 222 126 240 126S254 152 266 152H310V182H170Z" fill="${SK[0]}"/><path d="M170 168H222C230 168 232 156 240 156S250 168 258 168H310V182H170Z" fill="#f0c27e"/><path d="M214 152C226 152 222 126 240 126S254 152 266 152" stroke="#c98d6a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M232 137q8 6 16 0M234 146q6 4 12 0" stroke="#c98d6a" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${tag(80, 16, 'くぼみ（インニー）')}${tag(240, 16, 'でっぱり（アウティー）')}${T(38, 128, 'よこから みると', 11.5, '', 'start')}${T(172, 122, 'よこから みると', 11.5, '', 'start')}
    ${T(160, 206, 'ひふの たたまれかたの ちがい', 13)}${T(160, 228, 'おとなでは でっぱりは とても すくない', 13)}`);

  add('nv-hernia', '320 252', 'あかちゃんの おへそが ぽこっと ふくらむ ことが ある。へそのおの ちの みちが とおって いた おなかの かべの あなが、まだ とじきって いないから。ふつうは しぜんに とじ、たいてい 5さいまでに とじる', `
    ${bg(252, '#a9cbd6')}<path d="M160 0H320V252H160Z" fill="#cfe0b8"/><path d="M0 204H320V252H0Z" fill="#e8c9a0"/>
    <g transform="translate(0 8)">${shadow(76, 92, 62, 6)}${limb('M108 82C122 66 132 78 130 90', SK[1], 13)}<path d="M52 62C62 50 74 48 80 48C80 38 94 38 94 49C104 52 112 60 114 72C116 86 108 92 98 92H56C44 90 42 74 52 62Z" fill="${SK[0]}"/><path d="M100 54C114 62 116 90 100 92H88Q104 76 100 54Z" fill="${WHITE}"/>${limb('M66 62C74 72 76 80 72 86', SK[1], 11)}${head(38, 70, .8, { style: 'baby', hair: '#7d604c', rot: -70, eye: 'shut', mouth: 'M-5 13Q0 18 5 13' })}</g>
    <path d="M160 82Q240 72 320 82V204H160Z" fill="#a9c78c"/>${shadow(240, 101, 24, 4)}${person(240, 100, 1.65, { top: '#e5b844', bottom: '#6a98bd' })}
    <path d="M0 108H160V204H0Z" fill="#f3e6d6"/><path d="M160 108H320V204H160Z" fill="#fbf1d9"/>
    <path d="M0 140H50C66 140 60 116 80 116S94 140 110 140H160V150H110C98 150 94 126 80 126S62 150 50 150H0Z" fill="${SK[0]}"/><path d="M0 140H50C66 140 60 116 80 116S94 140 110 140H160" stroke="#d99f78" stroke-width="2.500" fill="none"/><path d="M0 153H64V166H0ZM96 153H160V166H96Z" fill="#d98f86"/><path d="M0 159.500H62M98 159.500H160" stroke="#b9675e" stroke-width="1.500"/><path d="M0 169H67C72 160 66 131 80 131S88 160 93 169H160V204H0Z" fill="#f0d9b8"/>
    <path d="M160 140H226Q240 146 254 140H320V150H254Q240 156 226 150H160Z" fill="${SK[0]}"/><path d="M160 140H226Q240 146 254 140H320" stroke="#d99f78" stroke-width="2.500" fill="none"/><path d="M160 153H226Q240 158 254 153H320V166H160Z" fill="#d98f86"/><path d="M160 160H320" stroke="#b9675e" stroke-width="1.500"/><path d="M160 169H320V204H160Z" fill="#f0d9b8"/>
    <rect x="158" y="0" width="4" height="204" fill="${WHITE}"/>${next(158, 160)}
    ${tag(56, 16, 'あかちゃん')}${tag(240, 16, 'たいてい 5さいまでに')}${box(80, 189, ['かべの あなが', 'まだ あいて いる'], 80, 158, 11.5)}${tag(240, 188, 'しぜんに とじる', 240, 162)}
    ${T(160, 224, 'こうかなどで おさえても きかない', 12.5)}${T(160, 242, '（ひふが かぶれる ことも ある）', 12)}`);

  {
    const O = '#e0a066', D = '#c47f45', L = '#fbeedb';
    add('nv-mammals', '320 246', 'たいばんの ある ほにゅうるいは、みんな おへそが ある。ねこの おへそも、おなかの けに かくれた めだたない きずあと', `
      ${bg(246, '#d8bd97')}<path d="M0 60H320M0 124H320M0 188H320M70 0V60M210 60V124M40 124V188M250 188V246" stroke="#c9aa80" stroke-width="2"/>
      <ellipse cx="100" cy="146" rx="96" ry="92" fill="#4f7f8a"/><ellipse cx="100" cy="146" rx="86" ry="82" fill="#6f9fa8"/>
      ${limb('M104 208C108 236 150 236 152 206', D, 13)}${limb('M104 208C108 234 148 234 151 210', O, 9)}
      ${limb('M72 134C54 130 46 118 52 104M128 134C146 130 154 118 148 104', O, 19)}${limb('M76 200C54 212 44 206 38 194M124 200C146 212 156 206 162 194', O, 21)}
      <path d="M100 108C70 110 64 140 64 170C64 204 78 218 100 218S136 204 136 170C136 140 130 110 100 108Z" fill="${O}"/><path d="M65 156q8 0 12 5M65 176q8 0 11 5M135 156q-8 0 -12 5M135 176q-8 0 -11 5" stroke="${D}" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M100 118C80 120 77 146 78 172C80 200 88 210 100 210S120 200 122 172C123 146 120 120 100 118Z" fill="${L}"/>
      ${[[52, 103], [148, 103], [38, 193], [162, 193]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${L}"/><ellipse cx="${x}" cy="${y + 2}" rx="4.500" ry="3.500" fill="#e59f9b"/><circle cx="${x - 5}" cy="${y - 4}" r="1.900" fill="#e59f9b"/><circle cx="${x}" cy="${y - 6}" r="1.900" fill="#e59f9b"/><circle cx="${x + 5}" cy="${y - 4}" r="1.900" fill="#e59f9b"/>`).join('')}
      <path d="M68 70L70 44L90 58ZM132 70L130 44L110 58Z" fill="${O}"/><path d="M73 64L74 51L84 59ZM127 64L126 51L116 59Z" fill="#e59f9b"/><ellipse cx="100" cy="86" rx="35" ry="30" fill="${O}"/><path d="M100 56v12M91 58v9M109 58v9" stroke="${D}" stroke-width="4" stroke-linecap="round"/><ellipse cx="100" cy="98" rx="15" ry="10.500" fill="${L}"/><path d="M80 86q6 5 12 0M108 86q6 5 12 0" stroke="${INK}" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M96 92h8l-4 4.500z" fill="#d9807c"/><path d="M94 100q3 3 6 -1q3 4 6 1" stroke="${INK}" stroke-width="1.600" fill="none" stroke-linecap="round"/><path d="M82 95L62 92M82 100L63 103M118 95L138 92M118 100L137 103" stroke="${WHITE}" stroke-width="1.600" stroke-linecap="round"/>
      <circle cx="100" cy="172" r="9" fill="none" stroke="${RED}" stroke-width="2.500"/><path d="M100 169v5" stroke="#d9a58c" stroke-width="2.500" stroke-linecap="round"/><path d="M108 168L212 128M106 179L222 214" stroke="${RED}" stroke-width="1.800"/>
      <circle cx="252" cy="172" r="56" fill="${RED}"/><circle cx="252" cy="172" r="53" fill="${L}"/><ellipse cx="252" cy="172" rx="19" ry="36" fill="#f3c9b0"/>
      ${[-1, 1].map(m => [[16, 0], [24, 1], [32, 2], [40, 3]].map(([d, i]) => `<path d="M${252 + m * (d - 8)} ${132 + i * 2}C${252 + m * (d + 9)} ${150} ${252 + m * (d + 9)} ${194} ${252 + m * (d - 8)} ${212 - i * 2}" stroke="${['#ead2ac', '#dcbd8e', '#ead2ac', '#dcbd8e'][i]}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')).join('')}
      <path d="M244 172Q252 164 260 172Q252 180 244 172Z" fill="#d9a08a"/><path d="M247 172h10" stroke="#b97a62" stroke-width="2" stroke-linecap="round"/>
      ${T(160, 24, 'たいばんの ある ほにゅうるいは', 13)}${tag(248, 48, 'みんな おへそが ある', null, null, 12.5)}${tag(250, 102, 'けを かきわけると')}${tag(252, 226, 'ねこの おへそ', 252, 176)}`);
  }
  {
    const Y = '#f2d77a', YD = '#dcb84f';
    const chick = (yolk) => `${yolk}<path d="M-26 6C-26 -10 -8 -16 6 -10C22 -6 28 8 22 20C14 32 -10 32 -20 24C-25 20 -26 12 -26 6Z" fill="${Y}"/><path d="M24 4C27 12 26 18 20 23C12 32 -10 32 -20 24C-2 26 18 20 24 4Z" fill="${YD}"/><path d="M-16 4C-4 0 8 6 4 16C-6 20 -16 14 -16 4Z" fill="${YD}"/><circle cx="8" cy="-18" r="16" fill="${Y}"/><path d="M22 -26C28 -12 14 0 0 -5C12 -6 20 -14 22 -26Z" fill="${YD}"/><path d="M22 -22L32 -17L21 -13Z" fill="#e09d62"/>`;
    const egg = (x, body) => `<ellipse cx="${x}" cy="154" rx="44" ry="8" fill="#a98a52"/><path d="M${x} 36C${x + 26} 36 ${x + 45} 74 ${x + 45} 104C${x + 45} 134 ${x + 25} 154 ${x} 154S${x - 45} 134 ${x - 45} 104C${x - 45} 74 ${x - 26} 36 ${x} 36Z" fill="#f3e2c8"/><path d="M${x} 42C${x + 22} 42 ${x + 39} 76 ${x + 39} 104C${x + 39} 130 ${x + 22} 148 ${x} 148S${x - 39} 130 ${x - 39} 104C${x - 39} 76 ${x - 22} 42 ${x} 42Z" fill="#f8d9c4"/><path d="M${x - 17} 58Q${x} 36 ${x + 17} 58Q${x} 66 ${x - 17} 58Z" fill="${WHITE}"/><g transform="translate(${x} 98)">${body}</g>`;
    const shut = `<path d="M9 -20q4 4 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    add('nv-chick', '320 246', 'ニワトリの たまごの なかでは、19にちめに らんおうの ふくろが おなかの なかに はいりはじめ、20にちめに すっかり おさまる。21にちめに うまれた ひよこは、やすんで いる あいだに おへその あなが ふさがる', `
      ${bg(246, '#dfe9dc')}<path d="M0 126Q80 112 160 124T320 120V246H0Z" fill="#d9bd7c"/><path d="M0 164Q80 154 160 162T320 158V246H0Z" fill="#c9a964"/>${[[14, 134, 20], [92, 142, -24], [116, 134, 18], [204, 136, -20], [222, 150, 24], [300, 158, -18], [146, 160, 8]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-12 0H12" stroke="#f0dba0" stroke-width="2.500" stroke-linecap="round"/>`).join('')}
      ${egg(56, chick(`<ellipse cx="0" cy="34" rx="19" ry="13" fill="#e59a3c"/><ellipse cx="-6" cy="38" rx="6" ry="3" fill="#f6c67e"/>`) + `<ellipse cx="0" cy="23" rx="11" ry="4.500" fill="#e59a3c"/>` + shut)}
      ${egg(160, chick('') + `<ellipse cx="0" cy="18" rx="13" ry="8" fill="#e59a3c" opacity=".55"/>` + shut)}
      <ellipse cx="268" cy="156" rx="44" ry="7" fill="#a98a52"/><path d="M224 128L233 121L240 129L248 120L254 134C250 150 230 154 224 128Z" fill="#f3e2c8"/><path d="M287 146L294 136L300 142L308 134C312 146 304 158 292 156Z" fill="#e6d0ae"/>
      <path d="M262 146v9M276 146v9M258 156h8M272 156h8" stroke="#e09d62" stroke-width="3" stroke-linecap="round"/><g transform="translate(267 112) scale(1.250)">${chick('')}<path d="M2 -32l2 -6M8 -34v-6M14 -32l3 -5" stroke="${YD}" stroke-width="2.400" stroke-linecap="round"/><circle cx="13" cy="-20" r="2.400" fill="${INK}"/><circle cx="4" cy="-12" r="3" fill="#eda9a0"/><circle cx="6" cy="24" r="4" fill="#fbeedb" stroke="${RED}" stroke-width="1.800"/><path d="M4 24h4" stroke="${RED}" stroke-width="1.400" stroke-linecap="round"/></g>
      ${next(105, 100)}${next(210, 100)}
      ${tag(56, 18, '19にちめ', null, null, 13)}${tag(160, 18, '20にちめ', null, null, 13)}${tag(266, 18, '21にちめ', null, null, 13)}${tag(112, 178, 'らんおう', 64, 136)}
      ${T(56, 210, 'らんおうが', 12)}${T(56, 227, 'はいりはじめる', 12)}${T(160, 210, 'すっかり', 12)}${T(160, 227, 'おなかの なかへ', 12)}${T(264, 210, 'おへその あなが', 12)}${T(264, 227, 'ふさがる', 12)}`);
  }

  add('nv-center', '320 250', 'いまの おへそは、ほとんど なにも して いない。おなかの まんなかの めじるしで、おなかを うえ・した・みぎ・ひだりの 4つに わけて かんがえる とき、4つが であう ところが おへそ', `
    ${bg(250, '#cfe0b8')}<path d="M0 44L320 20V250H0Z" fill="#c1d6a8"/>${[[24, 70], [36, 178], [298, 200], [286, 52], [16, 130]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle cx="-4" r="3.500" fill="${WHITE}"/><circle cx="4" r="3.500" fill="${WHITE}"/><circle cy="-4" r="3.500" fill="${WHITE}"/><circle cy="4" r="3.500" fill="${WHITE}"/><circle r="2.500" fill="#e5b844"/></g>`).join('')}
    <path d="M66 0H254L262 206H58Z" fill="#dcebee"/><path d="M66 0H78L70 206H58ZM242 0H254L262 206H250Z" fill="#8fb5d1"/>
    <path d="M84 20C76 60 78 150 88 200H232C242 150 244 60 236 20Z" fill="${SK[0]}"/><path d="M210 20H236C244 60 242 150 232 200H200C220 150 226 70 210 20Z" fill="${SK[1]}"/>
    <path d="M66 0H254L248 34Q160 50 72 34Z" fill="#e5b844"/><path d="M72 28Q160 44 248 28L248 35Q160 51 72 35Z" fill="#c99a35"/><path d="M82 180Q160 194 238 180L246 220H74Z" fill="#4f6f8c"/><path d="M82 180Q160 194 238 180L239 189Q160 203 81 189Z" fill="#6a98bd"/>
    <path d="M160 44V184" stroke="${WHITE}" stroke-width="3.500" stroke-dasharray="8 5"/><path d="M82 112H238" stroke="${WHITE}" stroke-width="3.500" stroke-dasharray="8 5"/>
    ${navel(160, 112, 1.3)}
    <g class="lb">${[[118, 82, 1], [202, 82, 2], [118, 152, 3], [202, 152, 4]].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="14" fill="#4f7fa8"/>${T(x, y + 6, n, 17, '#fff', 'middle', 700)}`).join('')}</g>
    ${T(176, 97, 'z', 12, '#7d5a48', 'middle', 700)}${T(183, 88, 'z', 11.5, '#7d5a48', 'middle', 700)}
    ${box(282, 112, ['いまは', 'ほとんど', 'おやすみ'], 172, 112)}<rect y="214" width="320" height="36" fill="#a9c78c"/>${T(160, 237, '4つが であう ところ＝おへそ', 14)}`);

  add('nv-clean', '320 246', 'おへその くぼみには、ふくの せんいくずや、ひふの あぶら、あせが たまりやすい。せっけんと みずで ゆびさきで やさしく あらう。むりなく はいる ところより おくまで ゆびを おしこまない', `
    ${bg(246, '#cfe3e8')}<path d="M0 40H320M0 90H320M0 140H320M40 0V40M120 0V40M200 0V40M280 0V40M80 40V90M160 40V90M240 40V90" stroke="${WHITE}" stroke-width="2.500"/>
    <path d="M20 0C12 40 14 120 26 190H174C186 120 188 40 180 0Z" fill="${SK[0]}"/><path d="M148 0H180C188 40 186 120 174 190H140C160 120 164 50 148 0Z" fill="${SK[1]}"/>
    <path d="M0 186H320V246H0Z" fill="#9cc7d8"/><path d="M0 186H320V193H0Z" fill="#c3e0ea"/>
    ${navel(96, 92, 2.2)}
    <path d="M86 94q5 -6 9 0t9 0" stroke="#6a98bd" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M90 101q5 -4 10 0" stroke="${PUR}" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${[[50, 60, 9], [62, 48, 6], [44, 124, 8], [58, 134, 11], [138, 58, 7], [148, 68, 10], [76, 136, 7], [40, 44, 5], [160, 128, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" opacity=".85"/><circle cx="${x + r * .25}" cy="${y + r * .25}" r="${r * .6}" fill="#dceef4"/>`).join('')}
    ${limb('M176 186L152 160', '#dca47c', 44)}${limb('M150 158L118 118', '#dca47c', 19)}${limb('M174 182L150 156', '#eec39f', 38)}${limb('M148 154L117 116', '#eec39f', 15)}<path d="M113 112L119 119" stroke="#fbe3d6" stroke-width="9" stroke-linecap="round"/><path d="M160 142Q172 148 172 160M148 156Q160 158 162 170" stroke="#dca47c" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[[124, 100, 6], [132, 108, 4.5], [104, 122, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" opacity=".9"/>`).join('')}
    <path d="M112 78L210 44M114 102L212 106" stroke="${INK}" stroke-width="1.300" stroke-dasharray="4 3"/><circle cx="254" cy="66" r="49" fill="${INK}" opacity=".35"/><circle cx="254" cy="66" r="47" fill="#f0cdb0"/><path d="M294 42A47 47 0 0 1 222 100C264 104 292 76 294 42Z" fill="#dda98a"/>
    ${limb('M226 46q6 -9 12 0t12 0t12 0', '#6a98bd', 3)}${limb('M232 60q7 8 13 0t12 2', RED, 3)}${limb('M262 58q6 -8 12 0t10 -2', PUR, 3)}<ellipse cx="236" cy="82" rx="9" ry="6" fill="#ecc75c"/><ellipse cx="233" cy="80" rx="3" ry="1.800" fill="${WHITE}"/><ellipse cx="256" cy="90" rx="6" ry="4" fill="#ecc75c"/><path d="M276 72C281 79 283 82 283 85A7 7 0 0 1 269 85C269 82 271 79 276 72Z" fill="#6aa9c9"/><circle cx="273.500" cy="85" r="1.800" fill="${WHITE}"/>
    ${box(254, 138, ['ふくの せんいくず', 'あぶら・あせ'])}${box(262, 180, ['おくまで', 'おしこまない'])}${T(160, 224, 'せっけんで、ゆびさきで やさしく', 14)}`);

  add('nv-look', '320 270', 'おふろで、じぶんの おへそと かぞくの おへそを みくらべる。くぼみ？ でっぱり？ まるい？ たてなが？ おへその なかに ゆびや めんぼう、とがった ものを いれて ほじらない', `
    ${bg(270, '#d5e7ea')}<path d="M0 36H320M0 80H320M0 124H320M50 0V36M130 0V36M210 0V36M290 0V36M90 36V80M170 36V80M250 36V80M50 80V124M130 80V124M210 80V124M290 80V124" stroke="${WHITE}" stroke-width="2.500"/>
    <path d="M0 208H320V270H0Z" fill="#b9c9c6"/><path d="M4 146H220C220 190 212 212 196 212H28C12 212 4 190 4 146Z" fill="#fbf6ea"/><path d="M190 146H220C220 190 212 212 196 212H168C186 206 190 180 190 146Z" fill="#dfd9c8"/><rect x="0" y="140" width="226" height="10" rx="5" fill="${WHITE}"/><path d="M16 141Q30 128 44 138Q56 126 70 141Z" fill="#8cc3dd"/>${[[60, 132, 8], [112, 132, 7], [100, 136, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>`).join('')}
    ${shadow(60, 234, 32, 5)}${shadow(154, 236, 40, 6)}
    ${kid(60, 160, .8, { eye: 'open', style: 'twin', nv: `<ellipse rx="7.500" ry="6" fill="#dda07c"/><ellipse cy="1" rx="5" ry="4" fill="#b9705a"/>` })}
    ${kid(154, 134, 1.080, { top: '#5f9f7f', topD: '#4b8267', pants: '#8a7a69', hair: '#4a3a2e', nv: `<ellipse rx="5" ry="8" fill="#dda07c"/><ellipse cy="1" rx="3" ry="5.500" fill="#b9705a"/>` })}
    ${tag(34, 50, 'じぶん', null, null, 13)}${tag(92, 18, 'かぞく', null, null, 13)}
    <circle cx="266" cy="50" r="42" fill="${RED}"/><circle cx="266" cy="50" r="37.500" fill="#f8dcc2"/>${navel(260, 58, 1.200)}<path d="M292 20L270 48" stroke="#8fb5d1" stroke-width="4" stroke-linecap="round"/><ellipse cx="267" cy="51" rx="4.500" ry="6.500" transform="rotate(38 267 51)" fill="${WHITE}"/><path d="M239 24L293 76" stroke="${RED}" stroke-width="5.500"/>
    ${tag(266, 106, 'ほじらない', null, null, 13)}${box(266, 166, ['あらうのは', 'おとなと', 'いっしょに', 'ゆびさきで', 'やさしく'], null, null, 11.5)}
    ${T(160, 260, 'どんな かたち？ くらべて みよう', 14)}`);

  {
    // しょもつの たな。うえから 下へ、左から 右へ、ふるい じゅん
    const robe = (c, d) => `<path d="M-13 0C-13 -16 -11 -24 -5 -25H5C11 -24 13 -16 13 0Z" fill="${c}"/><path d="M-6 -25C-4 -14 4 -8 13 -6V0H4C-4 -8 -8 -16 -6 -25Z" fill="${d}"/>`;
    const coat = (c, d) => `<path d="M-13 0C-13 -16 -11 -24 -5 -25H5C11 -24 13 -16 13 0Z" fill="${c}"/><path d="M5 -25C11 -24 13 -16 13 0H7Q9 -14 5 -25Z" fill="${d}"/><path d="M-3.500 -25H3.500L4.500 -18L0 -14L-4.500 -18Z" fill="${WHITE}"/>`;
    const man = (x, y, body, hair, o = {}) => `<g transform="translate(${x} ${y}) scale(1.150)">${o.back || ''}${body}<circle cy="-32" r="9" fill="${SK[0]}"/><path d="M6 -38.500A9 9 0 0 1 -5 -24.500C4 -24 10 -31 6 -38.500Z" fill="${SK[1]}" opacity=".6"/>${o.beard ? `<path d="M-9 -31C-9 -20 -4 -17 0 -16C4 -17 9 -20 9 -31C6 -26 3 -28 0 -28S-6 -26 -9 -31Z" fill="${o.beard}"/>` : `<path d="M-2 -27.500Q0 -26 2 -27.500" stroke="${INK}" stroke-width="1" fill="none" stroke-linecap="round"/>`}<circle cx="-3.200" cy="-32" r="1.100" fill="${INK}"/><circle cx="3.200" cy="-32" r="1.100" fill="${INK}"/><path d="${o.h || 'M-9.500 -31C-11 -39 -6 -43 0 -43S11 -39 9.500 -31C8 -35 5 -37 0 -37S-8 -35 -9.500 -31Z'}" fill="${hair}"/>${o.ex || ''}</g>`;
    const wig = c => `<path d="M-9.500 -31V-25.500M9.500 -31V-25.500" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
    const jar = (x, y, c) => `<rect x="${x - 6}" y="${y - 20}" width="12" height="20" rx="2.500" fill="#dff0f4"/><rect x="${x - 6}" y="${y - 13}" width="12" height="13" rx="2.500" fill="${c}"/><rect x="${x - 5}" y="${y - 24}" width="10" height="5" rx="1" fill="#8a6449"/>`;
    const shelf = y => `<rect y="${y}" width="320" height="8" fill="#b0835a"/><rect y="${y + 6}" width="320" height="5" fill="#8a6449"/>`;
    const name = (x, y, a, b) => box(x, y, b ? [a, b] : [a], null, null, 11.5);
    add('nhi-people', '320 330', 'すこしずつ わかって きた ひとたち：ヒポクラテスの いがくしょ、アリストテレス、アランツィ、ジョン・ハンターと マッケンジー、ウィリアム・ハンター、エラズマス・ダーウィン、マジェニス', `
      ${bg(330, '#ead9bd')}<path d="M0 0H320V104H0Z" fill="#e3d2c0"/><path d="M0 104H320V212H0Z" fill="#cfd9d2"/><path d="M0 212H320V330H0Z" fill="#cbd8e2"/>
      ${shelf(60)}${shelf(168)}${shelf(276)}
      ${man(36, 60, robe('#f6eddb', '#a89f8c'), '#a8a196', { beard: '#c9c3b8' })}<rect x="60" y="36" width="24" height="20" fill="#f3e2b8"/><rect x="57" y="32" width="30" height="6" rx="3" fill="#c9a75c"/><rect x="57" y="54" width="30" height="6" rx="3" fill="#c9a75c"/><path d="M64 43h16M64 48h12" stroke="#8a6449" stroke-width="1.300"/>
      ${man(142, 60, robe('#cfe0d4', GR), '#6b4a35', { beard: '#7d5a42' })}<path d="M166 40H192L189 60H169Z" fill="#dff0f4"/><path d="M167.500 47H190.500L189 60H169Z" fill="#a8875f"/><path d="M179 46V52M179 48L173 55M179 48L185 55M179 51L177 58M179 51L182 58" stroke="#f3e2b8" stroke-width="1.500" stroke-linecap="round"/><path d="M179 46V30M179 38C170 38 168 30 169 27C176 28 179 32 179 38C179 30 184 25 190 26C190 33 186 37 179 38Z" stroke="#5f9f7f" stroke-width="1.500" fill="#5f9f7f"/>
      ${man(246, 60, coat('#6a98bd', '#4f7b9e'), '#4a3a2e', { h: 'M-11 -35C-12 -43 -6 -46 1 -46S13 -42 11 -35Z' })}<path d="M270 34H296V60H270Z" fill="${RED}"/><path d="M270 34H274V60H270Z" fill="#a34a38"/><g transform="translate(285 47) scale(.22)">${plac(0, 0, 1)}</g>
      ${man(34, 168, coat(RED, '#a34a38'), '#ddd8cc', { back: wig('#ddd8cc') })}${man(76, 168, coat('#8a7a69', '#6d5f51'), '#b98a4c', { back: wig('#b98a4c') })}${jar(107, 168, RED)}${jar(123, 168, '#6a98bd')}
      ${man(200, 168, coat(PUR, '#6d6199'), '#efeade', { back: wig('#efeade') })}<path d="M226 128Q246 122 263 130Q280 122 300 128V166Q280 160 263 168Q246 160 226 166Z" fill="#8a6449"/><path d="M229 126Q247 120 263 128V164Q247 157 229 162Z" fill="${WHITE}"/><path d="M297 126Q279 120 263 128V164Q279 157 297 162Z" fill="#efe6d2"/><circle cx="246" cy="142" r="12" fill="#e3aab2"/><circle cx="246" cy="142" r="9" fill="#cfe5ee"/><path d="M242 139a4 4 0 1 1 5 4q5 6 -4 5q-4 -3 -1 -9z" fill="#dba783"/><path d="M270 138h20M270 145h14" stroke="#b9ab8f" stroke-width="1.600"/>
      ${man(48, 276, coat('#5f8f6f', '#47705a'), '#cfc8ba', { back: wig('#cfc8ba') })}${cord('M76 260C86 240 96 274 106 256S122 246 130 256', 8)}${limb('M78 234h12l4 -9l6 15l4 -6h8l4 -9l6 15l4 -6h8', RED, 2)}
      ${man(200, 276, coat('#5a5f70', '#454a59'), '#4a3a2e', { ex: `<path d="M-5 -28.500Q0 -31 5 -28.500Q2.500 -26.500 0 -28Q-2.500 -26.500 -5 -28.500Z" fill="#4a3a2e"/>` })}${cord('M228 262C246 254 270 268 296 258', 8)}<path d="M250 238L263 252L263.500 272M270 236L261 252L258.500 272" stroke="#7b8e98" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="249" cy="233" r="5" fill="none" stroke="#7b8e98" stroke-width="3"/><circle cx="271" cy="231" r="5" fill="none" stroke="#7b8e98" stroke-width="3"/>
      ${name(54, 91, 'ヒポクラテス', 'きげんぜん')}${name(160, 91, 'アリストテレス', 'きげんぜん')}${name(266, 91, 'アランツィ', '1564')}
      ${name(80, 199, 'ジョン・ハンターと', 'マッケンジー　1754')}${name(240, 199, 'ウィリアム・ハンター', '1774')}${name(80, 305, 'エラズマス・ダーウィン', '1801')}${name(240, 305, 'マジェニス', '1899')}`);
  }
})();
