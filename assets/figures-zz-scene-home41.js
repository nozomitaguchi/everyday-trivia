// 場面の図 おうちのなか その41（ペットボトル：なにでできてる・つくりかた・びん）
(() => {
  const { T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, drop, person, add } = window.AHA_SCENE;
  const A = '#e09d62', AL = '#efbd8c', AD = '#bd7a42', B = '#6a98bd', BL = '#a5c8df', RED = '#c9634e', W = '#fffdf8';
  const P1 = '#e4f3f6', P2 = '#b5dde8', P3 = '#7fb4c8', P4 = '#5f9fba';
  const S1 = '#c3cccf', S2 = '#9babb2', S3 = '#738690', S4 = '#4f5d65';
  const lb = s => `<g class="lb">${s}</g>`;
  const t = (...a) => lb(T(...a));
  const g = (x, y, s, c, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${c}</g>`;
  // くち（ねじ と つば）。上のまんなかが原点
  const neck = `<rect x="-8" width="16" height="14" rx="1.500" fill="${P1}"/><path d="M4 0H6.500Q8 0 8 1.500V14H4Z" fill="${P3}"/><path d="M-9 4.500H9M-9 9H9" stroke="${P4}" stroke-width="1.700" stroke-linecap="round"/><rect x="-11" y="13" width="22" height="4" rx="2" fill="${P2}"/><path d="M4 13H9a2 2 0 0 1 0 4H4Z" fill="${P4}"/>`;
  // プリフォーム。くちの上のまんなかが原点、長さ 52
  const pre = (x, y, s, r = 0, c = P1) => g(x, y, s, `<path d="M-6.500 16V44a6.500 6.500 0 0 0 13 0V16Z" fill="${c}"/><path d="M2.500 16V44Q2.500 48 -1 50.300A6.500 6.500 0 0 0 6.500 44V16Z" fill="${P3}" opacity=".85"/><path d="M-3.300 21V41" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cy="51" r="1.700" fill="${P4}"/>${neck}`, r);
  const BODY = 'M-8 -86C-8 -74 -24 -72 -24 -56V-6Q-24 0 -18 0H18Q24 0 24 -6V-56C24 -72 8 -74 8 -86Z';
  // ボトル。そこのまんなかが原点、高さ 102（はば 48）
  const bot = (x, y, s, o = {}) => g(x, y, s, `<path d="${BODY}" fill="${P1}"/>${o.tea ? `<path d="M-24 -56Q-24 -60 -23 -63H23Q24 -60 24 -56V-6Q24 0 18 0H-18Q-24 0 -24 -6Z" fill="${o.tea}"/>` : ''}<path d="M8 -86C8 -74 24 -72 24 -56V-6Q24 0 18 0H9Q16 -3 16 -10V-56C16 -70 3 -74 3 -86Z" fill="${P3}" opacity=".75"/>${o.plain ? '' : `<path d="M-24 -46H24M-24 -34H24M-24 -22H24" stroke="${P3}" stroke-width="1.800" opacity=".8"/>`}<path d="M-18 -5C-13 -12 -7 -12 -5 0M5 0C7 -12 13 -12 18 -5" stroke="${P3}" stroke-width="1.600" fill="none"/>${o.label ? `<path d="M-24.500 -49H24.500V-24H-24.500Z" fill="${o.label}"/><path d="M16 -49H24.500V-24H16Z" fill="#2a2924" opacity=".18"/><path d="M-24.500 -45.500H24.500" stroke="${W}" stroke-width="1.500"/>` : ''}<path d="M-18.500 -56C-18 -64 -11 -67 -6 -73M-18.500 -14V-20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="translate(0 -102)">${neck}</g>${o.cap ? `<rect x="-10" y="-105" width="20" height="16" rx="2.500" fill="${W}"/><path d="M4 -105H7.500Q10 -105 10 -102.500V-89H4Z" fill="#cfcbbd"/><path d="M-6 -101V-92M-2 -101V-92M2 -101V-92" stroke="#cfcbbd" stroke-width="1"/>` : ''}`);
  // くさり：だいだい＝テレフタルさん、みずいろ＝エチレングリコール
  const chain = (x, y, n, u = 10) => { let s = `<path d="M${x} ${y}h${(n - 1) * u}" stroke="${S4}" stroke-width="${u * 0.2}"/>`; for (let i = 0; i < n; i++) s += i % 2 ? `<circle cx="${x + i * u}" cy="${y}" r="${u * 0.42}" fill="${B}"/>` : `<rect x="${x + i * u - u * 0.46}" y="${y - u * 0.36}" width="${u * 0.92}" height="${u * 0.72}" rx="${u * 0.18}" fill="${A}"/>`; return s; };
  // 液の見えるタンク。(x, y) は下のまんなか
  const tank = (x, y, w, h, c, d) => `${shadow(x + 3, y, w * 0.62, 4)}<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="4" fill="${S1}"/><path d="M${x + w * 0.28} ${y - h}H${x + w / 2 - 4}a4 4 0 0 1 4 4V${y - 4}a4 4 0 0 1 -4 4H${x + w * 0.28}Z" fill="${S2}"/><ellipse cx="${x}" cy="${y - h}" rx="${w / 2}" ry="5" fill="#dde4e5"/><rect x="${x - w * 0.36}" y="${y - h + 13}" width="${w * 0.58}" height="${h - 20}" rx="4" fill="#eef3f3"/><path d="M${x - w * 0.36} ${y - h + 22}h${w * 0.58}V${y - 11}a4 4 0 0 1 -4 4h${-w * 0.58 + 8}a4 4 0 0 1 -4 -4Z" fill="${c}"/><path d="M${x + w * 0.1} ${y - h + 22}h${w * 0.12}V${y - 11}a4 4 0 0 1 -4 4h${-w * 0.12 + 4}Z" fill="${d}"/>`;
  const therm = (x, y, h, f) => `<rect x="${x - 4}" y="${y}" width="8" height="${h}" rx="4" fill="${W}"/><circle cx="${x}" cy="${y + h}" r="7" fill="${W}"/><circle cx="${x}" cy="${y + h}" r="4.800" fill="${RED}"/><path d="M${x} ${y + h}V${y + h * (1 - f)}" stroke="${RED}" stroke-width="3.500" stroke-linecap="round"/>`;
  const heat = (x, y, r = 0, c = '#d9694f', w = 3) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0c5 -6 9 6 14 0s9 6 14 0" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  // 工場の部屋：壁・窓・床
  const plantRoom = (h, y, wall = '#dbe5e4', floor = '#a9b5b3') => `${bg(h, wall)}<path d="M0 ${y}H320V${h}H0Z" fill="${floor}"/><path d="M0 ${y}H320" stroke="#8b9997" stroke-width="3"/>`;
  const polybag = (x, y, s) => g(x, y, s, `<path d="M-30 -84Q-25 -87 -20 -84L-17 -62Q0 -52 17 -62L20 -84Q25 -87 30 -84L31 -8Q31 0 23 0H-23Q-31 0 -31 -8Z" fill="#f4f6f3"/><path d="M20 -84Q25 -87 30 -84L31 -8Q31 0 23 0H12Q20 -20 17 -62Z" fill="#cbd8d8"/><path d="M-22 -50Q-14 -30 -20 -10M-6 -48Q0 -30 -5 -14M9 -50Q12 -36 8 -24" stroke="#cbd8d8" stroke-width="2.500" fill="none" stroke-linecap="round"/>`);
  // 金型の左半分（ボトルのそこのまんなかが原点）。右は x を反対に
  const HALF = `<path d="M-42 -86H0V13H-42Z" fill="${S2}"/><path d="M-42 -86H0V-82H-42Z" fill="${S1}"/><path d="M-42 -86H-38V13H-42Z" fill="${S1}"/><path d="M0 -86H-8C-8 -74 -24 -72 -24 -56V-6Q-24 0 -18 0H0Z" fill="${S4}"/>`;
  const RHALF = `<g transform="scale(-1 1)">${HALF}</g><path d="M38 -82H42V13H0V9H38Z" fill="${S3}"/>`;
  const mold = (x, y, s) => g(x, y, s, `${HALF}${RHALF}<path d="M0 0V13" stroke="${S4}" stroke-width="1"/>`);

  // ---------- げんゆ から テレフタルさん まで ----------
  add('pb-px-route', '320 256', 'げんゆからナフサ、リフォーメート、パラキシレンをとおって、テレフタルさんになる', `
    ${bg(256, '#cfe3ea')}${cloud(150, 22, 0.7)}${cloud(286, 30, 0.8)}
    <path d="M0 98H320V256H0Z" fill="#d3cdbb"/><path d="M0 98H320V103H0Z" fill="#8fb48b"/>
    <path d="M0 153H320V256H0Z" fill="#c2bba6"/><path d="M0 153H320V157H0Z" fill="#8fb48b"/>
    <path d="M14 98L30 34L46 98M20 76H40M24 56H36M20 76L36 56M40 76L24 56" stroke="${S3}" stroke-width="3" fill="none"/><path d="M30 40V98" stroke="#4a3a30" stroke-width="4"/>
    <path d="M58 82H290V196H90" stroke="${S3}" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="M58 80H292V194H90" stroke="${S1}" stroke-width="3" fill="none" stroke-linejoin="round"/>
    ${tank(74, 100, 42, 52, '#4a3a30', '#352820')}${tank(172, 100, 42, 52, '#e8cf7a', '#cdb055')}${tank(272, 100, 46, 52, '#d99a4e', '#b97c36')}
    ${tank(236, 218, 48, 56, '#cfe3e6', '#a5c8d0')}
    ${shadow(66, 219, 46, 5)}<path d="M20 218Q30 196 50 180Q66 166 82 180Q104 198 112 218Z" fill="#f2efe6"/><path d="M82 180Q104 198 112 218H78Q90 200 74 173Q78 175 82 180Z" fill="#d6d0c0"/><path d="M46 206h3M60 194h3M56 210h3M70 206h3M64 184h3M38 212h3" stroke="#c9c2b0" stroke-width="2.500" stroke-linecap="round"/>
    ${next(116, 82, '#fff')}${next(214, 82, '#fff')}<path d="M283 134L290 142L297 134Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M166 189L159 196L166 203Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    ${tag(72, 117, 'げんゆ')}${tag(172, 117, 'ナフサ')}${tag(262, 117, 'リフォーメート', null, null, 11.5)}${tag(236, 234, 'パラキシレン')}${tag(66, 234, 'テレフタルさん')}
    ${t(222, 64, 'かいしつ', 12)}${t(208, 145, 'わける・くみかえる', 12)}${t(163, 182, 'さんか', 12)}`);

  // ---------- えだが て に かわる ----------
  {
    const ring = (x, y) => `<path d="M${x} ${y - 50}V${y + 50}" stroke="#e7d9b4" stroke-width="7"/><path d="M${x + 23} ${y + 13}L${x} ${y + 26}L${x - 23} ${y + 13}V${y - 13}L${x} ${y - 26}L${x + 23} ${y - 13}Z" fill="#7d9aa3" stroke="#e7d9b4" stroke-width="8" stroke-linejoin="round"/><path d="M${x + 23} ${y - 13}V${y + 13}L${x} ${y + 26}" stroke="#c9b88c" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
    const ball = (x, y, r, c, d, l) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/><circle cx="${x - r * 0.12}" cy="${y - r * 0.12}" r="${r * 0.86}" fill="${c}"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.38}" r="${r * 0.28}" fill="${l}"/>`;
    add('pb-oxidation', '320 226', 'パラキシレンのむかいあったえだ2ほんが、くうきのさんそとしょくばいで、さんのてにかわる', `
      ${bg(226, '#dbe5e4')}<rect x="8" y="10" width="304" height="206" rx="30" fill="${S2}"/><path d="M282 10a30 30 0 0 1 30 30V186a30 30 0 0 1 -30 30H270V10Z" fill="${S3}"/><rect x="17" y="19" width="286" height="188" rx="23" fill="#8fb0b8"/><path d="M17 44Q55 36 90 44T165 44T235 44T303 44V184a23 23 0 0 1 -23 23H40a23 23 0 0 1 -23 -23Z" fill="#5f8a96"/>
      <path d="M137 207H183L176 196H144Z" fill="${S4}"/>
      ${[[148, 184, 5], [170, 176, 6], [156, 160, 4], [178, 154, 4], [140, 146, 5], [166, 60, 5], [148, 54, 4], [184, 58, 3.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#cfe6ec" opacity=".85"/><circle cx="${x - 1}" cy="${y - 1.5}" r="${r * 0.35}" fill="#fff"/>`).join('')}
      ${ring(76, 112)}${ball(76, 62, 11, '#b9b4a6', '#908b7c', '#dedace')}${ball(76, 162, 11, '#b9b4a6', '#908b7c', '#dedace')}
      ${arrow(192, 112, 90, 50, '#f0c89a', 10)}
      ${ring(244, 112)}${ball(244, 60, 15, A, AD, AL)}${ball(244, 164, 15, A, AD, AL)}
      ${[[136, 130], [150, 138], [164, 133], [177, 141]].map(([x, y]) => `<rect x="${x}" y="${y}" width="7" height="7" rx="1.500" fill="#e5c14e" transform="rotate(20 ${x} ${y})"/>`).join('')}
      ${t(244, 65, 'て', 14, '#4a2c14', 'middle', 700)}${t(244, 169, 'て', 14, '#4a2c14', 'middle', 700)}
      ${tag(121, 62, 'えだ', 82, 62)}${tag(160, 86, 'くうき ＋')}${tag(160, 162, 'しょくばい')}${tag(76, 192, 'パラキシレン')}${tag(240, 194, 'テレフタルさん')}`);
  }

  // ---------- エチレングリコールまで ----------
  {
    const hop = (x, y) => `<path d="M${x} ${y}q26 -6 32 16" stroke="#c97f3e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x + 24} ${y + 14}L${x + 33} ${y + 26}L${x + 40} ${y + 12}Z" fill="#c97f3e"/>`;
    const globe = (x, y, c, d) => `<path d="M${x - 14} ${y}L${x - 10} ${y - 14}M${x + 14} ${y}L${x + 10} ${y - 14}M${x} ${y}V${y - 8}" stroke="${S4}" stroke-width="3"/><circle cx="${x}" cy="${y - 23}" r="19" fill="${d}"/><circle cx="${x - 3}" cy="${y - 25}" r="15.500" fill="${c}"/><path d="M${x - 19} ${y - 22}Q${x} ${y - 14} ${x + 19} ${y - 22}" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><circle cx="${x - 8}" cy="${y - 31}" r="4" fill="#fff" opacity=".7"/>`;
    add('pb-eg-route', '320 250', 'ナフサをねつでわけてエチレン、さんかしてエチレンオキシド、みずとあわせてエチレングリコール', `
      ${bg(250, '#f3dcc0')}${sun(278, 34, 14)}${cloud(226, 24, 0.7)}
      <path d="M0 78H78V122H156V166H236V210H320V250H0Z" fill="#a9967c"/><path d="M0 78H78V83H0ZM78 122H156V127H78ZM156 166H236V171H156ZM236 210H320V215H236Z" fill="#cdbb9e"/><path d="M73 83H78V122H73ZM151 127H156V166H151ZM231 171H236V210H231Z" fill="#8b795f"/>
      ${tank(36, 79, 42, 50, '#e8cf7a', '#cdb055')}
      ${globe(116, 123, '#dfe9e4', '#a9beb7')}${globe(196, 167, '#cfd9ea', '#94a6c2')}
      ${shadow(278, 211, 26, 4)}<path d="M258 170H298V206Q298 211 278 211T258 206Z" fill="${B}"/><path d="M287 170H298V206Q298 209 287 210.500Z" fill="#4f7fa8"/><ellipse cx="278" cy="170" rx="20" ry="5" fill="${BL}"/><path d="M258 184Q278 190 298 184M258 197Q278 203 298 197" stroke="${BL}" stroke-width="2" fill="none"/>
      ${hop(62, 44)}${hop(142, 88)}${hop(222, 132)}
      <g transform="translate(6)"><path d="M196 54C184 50 187 40 194 33C195 39 199 39 199 35C208 43 208 52 196 54Z" fill="#d9694f"/><path d="M197 54C190 52 192 47 196 43C202 47 203 52 197 54Z" fill="#f2cf6b"/></g>
      ${drop(292, 148, 5)}
      ${tag(36, 97, 'ナフサ')}${tag(114, 142, 'エチレン')}${tag(178, 188, 'エチレンオキシド', null, null, 11.5)}${tag(252, 232, 'エチレングリコール', null, null, 11.5)}
      ${t(106, 50, 'ねつで わける', 12.5, '', 'start')}${t(188, 96, 'さんか', 12.5, '', 'start')}${t(270, 134, '＋みず', 12.5, '', 'start')}`);
  }

  // ---------- 3ぶんの1 は くうきから ----------
  {
    const block = (y, c, l, d) => `<path d="M58 ${y}L70 ${y - 10}H158L146 ${y}Z" fill="${l}"/><path d="M146 ${y}L158 ${y - 10}V${y + 34}L146 ${y + 44}Z" fill="${d}"/><rect x="58" y="${y}" width="88" height="44" fill="${c}"/>`;
    add('pb-third-oxygen', '320 226', 'ペットのおもさの3ぶんの1は、くうきからとったさんそ', `
      ${bg(226, '#b9dbe8')}${cloud(40, 30, 0.8)}${cloud(288, 26, 0.85)}<path d="M0 184Q90 164 190 178T320 170V226H0Z" fill="#8fb98a"/><path d="M0 200Q120 188 320 198V226H0Z" fill="#7aa877"/>${tree(24, 184, 1.1)}
      ${shadow(108, 199, 60, 6)}${block(154, '#8d8a82', '#b3b0a7', '#6d6a63')}${block(110, '#8d8a82', '#b3b0a7', '#6d6a63')}${block(66, BL, '#d5e8f1', B)}
      <path d="M58 154H146L158 144" stroke="#5a5750" stroke-width="2" fill="none"/>
      <path d="M300 62C270 40 246 84 214 66S190 78 176 82" stroke="${W}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M180 71L164 85L184 92Z" fill="${W}"/><path d="M306 82C284 70 268 98 236 88" stroke="${W}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
      ${bot(254, 200, 0.96)}
      ${t(102, 93, 'さんそ', 14, '#25445c', 'middle', 700)}${tag(102, 154, 'たんそと すいそ', null, null, 11.5)}
      ${tag(212, 38, 'くうき')}${t(108, 28, '3ぶんの 1が', 13)}${t(108, 46, 'くうきから', 13)}${t(204, 218, 'ペットの おもさ', 13)}`);
  }

  // ---------- くさりの1つぶんのおもさ ----------
  {
    const X = 88, u = 1.1, bar = (x, y, w, c, d) => `<rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="34" fill="${c}"/><rect x="${x}" y="${y + 27}" width="${w.toFixed(1)}" height="7" fill="${d}"/>`;
    const L = 192 * u;
    add('pb-unit-weight', '320 240', 'くさりの1つぶんは、たんそ120、すいそ8、さんそ64で、ごうけい192。さんそはちょうど3ぶんの1。ポリエチレンにはさんそがない', `
      ${bg(240, '#efe0c9')}<rect y="118" width="320" height="9" fill="#b98d62"/><rect y="127" width="320" height="5" fill="#96704b"/><rect y="221" width="320" height="19" fill="#b98d62"/><rect y="221" width="320" height="4" fill="#d0a77c"/>
      ${shadow(44, 119, 26, 3)}${bot(44, 118, 0.84, { cap: 1 })}${shadow(44, 222, 30, 3)}${polybag(44, 221, 0.78)}
      ${bar(X, 84, 120 * u, '#8d8a82', '#6d6a63')}${bar(X + 120 * u, 84, 8 * u, '#e9cf74', '#c9ab4a')}${bar(X + 128 * u, 84, 64 * u, BL, B)}
      ${bar(X, 187, L * 6 / 7, '#8d8a82', '#6d6a63')}${bar(X + L * 6 / 7, 187, L / 7, '#e9cf74', '#c9ab4a')}
      ${t(192, 22, 'くさりの 1つぶんの おもさ', 13.5, '', 'middle', 700)}${t(192, 41, 'ごうけい 192、さんそは 3ぶんの 1', 12)}
      ${t(154, 105, 'たんそ 120', 13, '#fff', 'middle', 700)}${t(264, 105, 'さんそ 64', 12.5, '#25445c', 'middle', 700)}${tag(224, 64, 'すいそ 8', 224.400, 90)}
      ${t(178, 208, 'たんそ', 13, '#fff', 'middle', 700)}${tag(280, 168, 'すいそ', 284, 194)}${t(160, 156, 'ポリエチレン：さんそは ない', 12.5)}`);
  }

  // ---------- つなぐ3つの工程 ----------
  {
    const pot = (x, c, d) => `<path d="M${x - 24} 122L${x - 28} 146M${x + 24} 122L${x + 28} 146" stroke="${S4}" stroke-width="5"/><rect x="${x - 30}" y="62" width="60" height="70" rx="16" fill="${S1}"/><path d="M${x + 14} 62a16 16 0 0 1 16 16V116a16 16 0 0 1 -16 16H${x + 8}V62Z" fill="${S2}"/><rect x="${x - 21}" y="76" width="42" height="46" rx="10" fill="#eef3f3"/><path d="M${x - 21} 90H${x + 21}V112a10 10 0 0 1 -10 10H${x - 11}a10 10 0 0 1 -10 -10Z" fill="${c}"/><path d="M${x} 54V108M${x - 11} 108H${x + 11}" stroke="${d}" stroke-width="3.500" stroke-linecap="round"/><rect x="${x - 8}" y="50" width="16" height="13" rx="2" fill="${S3}"/>`;
    add('pb-polymer-steps', '320 246', 'エステルかは230から260ど、じゅうしゅくごうは270から290どでくうきをぬく、こそうじゅうごうは210どで6じかん', `
      ${plantRoom(246, 146)}
      ${pot(54, '#f0c89a', AD)}<path d="M84 78H95V108" stroke="${S3}" stroke-width="7" fill="none" stroke-linejoin="round"/>${drop(95, 118, 4)}${drop(95, 132, 4)}
      ${pot(160, '#e0a36b', '#8f5a30')}<path d="M190 78H201V54" stroke="${S3}" stroke-width="7" fill="none" stroke-linejoin="round"/>${arrow(201, 40, 0, 12, '#5b9cc4', 7)}
      <path d="M238 66H296L282 122H252Z" fill="${S1}"/><path d="M276 66H296L282 122H268Z" fill="${S2}"/><path d="M244 76H290L279 116H255Z" fill="#eef3f3"/>${[[252, 82], [262, 81], [272, 83], [282, 81], [256, 91], [267, 90], [278, 92], [258, 100], [269, 99], [262, 108], [272, 109]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.500" fill="#cfd8d6"/><ellipse cx="${x - 1}" cy="${y - 1}" rx="3.500" ry="2" fill="#fff"/>`).join('')}<path d="M246 66L240 146M288 66L294 146" stroke="${S4}" stroke-width="4"/>
      ${next(107, 100)}${next(217, 100)}
      
      ${t(54, 25, 'エステルか', 12, '', 'middle', 700)}${t(54, 43, '230〜260ど', 12)}${t(160, 25, 'じゅうしゅくごう', 11.5, '', 'middle', 700)}${t(154, 43, '270〜290ど', 12)}${t(267, 25, 'こそうじゅうごう', 11.5, '', 'middle', 700)}${t(268, 43, '210どで 6じかん', 11.5)}
      ${chain(44, 164, 3, 10)}${chain(135, 164, 6, 10)}${chain(227, 164, 9, 10)}
      ${t(54, 190, 'つないで', 12)}${t(54, 207, 'みずを だす', 12)}${t(160, 190, 'しんくうで', 12)}${t(160, 207, 'ながく', 12)}${t(267, 190, 'つぶの まま', 12)}${t(267, 207, 'もっと ながく', 12)}${t(160, 233, 'くさりが だんだん ながく なる', 13, '', 'middle', 700)}`);
  }

  // ---------- くさりの ながさの めやす ----------
  add('pb-iv', '320 216', 'ボトルようのじゅしは、くさりのながさのめやすが0.75から0.85。においのもとのアセトアルデヒドがすくないもの', `
    ${bg(216, '#cfdedb')}<path d="M0 130H320V216H0Z" fill="#c9a27c"/><path d="M0 130H320V135H0Z" fill="#dcbb97"/>
    ${chain(24, 108, 3, 11)}${chain(82, 108, 9, 11)}
    ${bot(230, 143, 0.9, { cap: 1 })}
    <rect x="6" y="143" width="308" height="38" rx="3" fill="#f0d99a"/><rect x="6" y="176" width="308" height="5" rx="2" fill="#c9ab62"/><rect x="195" y="143" width="70" height="38" fill="${A}"/><rect x="195" y="176" width="70" height="5" fill="${AD}"/>
    <path d="${Array.from({ length: 21 }, (_, i) => `M${20 + i * 14} 143v${i % 5 ? 6 : 12}`).join('')}" stroke="#6b5a3c" stroke-width="1.500"/>
    ${[0.5, 0.6, 0.7, 0.8, 0.9].map((n, i) => t(20 + i * 70, 170, n, 12.5)).join('')}
    ${t(160, 24, 'くさりの ながさの めやす（こゆう ねんど）', 12.5)}${tag(143, 66, 'ボトルよう', 219, 88)}${t(160, 203, '＋ においの もとが すくない', 13)}`);

  // ---------- ポリエステル 1 を つくる わりあい ----------
  {
    const H = 120, Y = 172, silo = (x, v, c, l, d) => { const h = H * v, y = Y - h; return `${shadow(x, Y + 1, 30, 4)}<rect x="${x - 23}" y="${y.toFixed(1)}" width="46" height="${h.toFixed(1)}" fill="${c}"/><rect x="${x + 10}" y="${y.toFixed(1)}" width="13" height="${h.toFixed(1)}" fill="${d}"/><rect x="${x - 19}" y="${y.toFixed(1)}" width="5" height="${h.toFixed(1)}" fill="${l}"/><rect x="${x - 23}" y="${y.toFixed(1)}" width="46" height="3" fill="${l}"/>${t(x, y + 21, v, 14, '#2f2a24', 'middle', 700)}`; };
    const glass = x => `<path d="M${x - 26} ${Y - 128}V${Y}H${x + 26}V${Y - 128}" stroke="#f7fbfb" stroke-width="4" fill="#eaf2f2" fill-opacity=".55" stroke-linejoin="round"/>`;
    add('pb-ratio', '320 240', 'ポリエステル1をつくるのに、テレフタルさん0.87、エチレングリコール0.35、パラキシレン0.58', `
      ${plantRoom(240, 172, '#c5d6d4', '#d0b48c')}
      ${[40, 120, 200, 280].map(glass).join('')}
      ${silo(40, 0.58, '#e7d9b4', '#f6eed6', '#c9b88c')}${silo(120, 0.87, A, AL, AD)}${silo(200, 0.35, '#86b3d1', '#b9d6e6', B)}${silo(280, 1, '#dfe9e6', '#fff', '#b3c5c1')}
      <path d="M6 ${Y - H}H254" stroke="${RED}" stroke-width="1.800" stroke-dasharray="5 4"/>
      ${next(76, 150)}${next(238, 150, RED)}${t(160, 152, '＋', 18, '#7b5636', 'middle', 700)}
      ${t(160, 28, 'ポリエステル 1を つくるのに つかう わりあい', 12.5)}
      ${t(40, 191, 'パラキシレン', 11.5)}${t(120, 191, 'テレフタル', 12)}${t(120, 206, 'さん', 12)}${t(200, 191, 'エチレン', 12)}${t(200, 206, 'グリコール', 12)}${t(280, 191, 'ポリエステル', 11.5)}
      ${t(160, 230, '（パラキシレンは テレフタルさんの もと）', 12)}`);
  }

  // ---------- みてみよう：ふくの タグ ----------
  add('pb-look-polyester', '320 226', 'ふくのタグにポリエステルとかいてあるかさがす。ペットボトルとおなじなかまのじゅし', `
    ${room(226, 180, '#f0dcc6', '#c9a27c')}
    <path d="M0 26H188" stroke="#a5784f" stroke-width="6"/><path d="M92 28V44L58 58M92 44L126 58" stroke="${S3}" stroke-width="3.500" fill="none"/>
    <path d="M56 52L74 46Q92 62 110 46L128 52L158 88L136 104L126 92V172H58V92L48 104L26 88Z" fill="${B}"/><path d="M126 92V172H112V60L128 52L158 88L136 104Z" fill="#4f7fa8"/><path d="M74 46Q92 62 110 46L114 48Q92 72 70 48Z" fill="${BL}"/><path d="M58 130H112" stroke="${BL}" stroke-width="6"/>
    <rect x="82" y="58" width="20" height="25" rx="2" fill="${W}"/><path d="M86 65H98M86 70H98M86 75H94" stroke="#8a857a" stroke-width="1.600"/>
    <path d="M100 62L178 38M100 80L178 100" stroke="${W}" stroke-width="2" opacity=".9"/>
    <rect x="174" y="32" width="138" height="74" rx="9" fill="#a5784f"/><rect x="179" y="37" width="128" height="64" rx="5" fill="${W}"/><path d="M192 48H262M192 90H250" stroke="#d8d2c2" stroke-width="4" stroke-linecap="round"/><path d="M190 77H296" stroke="#f2cf6b" stroke-width="7"/>
    ${t(243, 76, 'ポリエステル', 16, '', 'middle', 700)}
    <path d="M226 206H320V213H226Z" fill="#96704b"/><path d="M232 213H240V226H232ZM308 213H316V226H308Z" fill="#7b5a3a"/>${bot(262, 207, 0.86, { cap: 1, label: '#5f9f7f' })}
    <path d="M146 160Q190 186 226 172" stroke="${RED}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="146" cy="160" r="5" fill="${RED}"/><circle cx="227" cy="172" r="5" fill="${RED}"/>
    ${tag(172, 202, 'おなじ なかま')}${tag(38, 122, 'タグ', 90, 79)}`);

  // ---------- みてみよう：さんそは どっち ----------
  add('pb-look-oxygen', '320 220', 'ペットボトルとポリぶくろ、さんそがはいっているのはどっち？とよそうしてからたしかめる', `
    ${bg(220, '#a9c9b8')}<rect x="14" y="18" width="70" height="56" rx="4" fill="#dcebee"/><path d="M49 18V74M14 46H84" stroke="${W}" stroke-width="4"/>
    ${person(160, 206, 2.6, { top: '#e5b844', legs: false, mouth: 'M-1.500 -26.800H1.500', arm: `<path d="M-6 -21.500L-9 -14M6 -21L8.500 -17L3.500 -23.500" stroke="#e5b844" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="3.600" cy="-24.300" r="2" fill="#f3cfae"/>` })}
    <path d="M0 172H320V220H0Z" fill="#c9a27c"/><path d="M0 172H320V178H0Z" fill="#dcbb97"/>
    ${shadow(60, 188, 34, 5)}${bot(60, 187, 1.15, { cap: 1 })}${shadow(256, 188, 38, 5)}${polybag(256, 187, 1.15)}
    <rect x="102" y="16" width="116" height="52" rx="22" fill="${W}"/><circle cx="160" cy="76" r="5" fill="${W}"/><circle cx="160" cy="87" r="3" fill="${W}"/>
    ${t(160, 38, 'さんそは', 13.5)}${t(160, 56, 'どっち？', 14.5, '#b8503c', 'middle', 700)}${t(60, 209, 'ペットボトル', 13)}${t(256, 209, 'ポリぶくろ', 13)}`);

  // ---------- 1 かわかす ----------
  {
    const pel = []; for (let r = 0; r < 6; r++) for (let i = 0; i < 9 - r; i++) pel.push([68 + r * 6.8 + i * 13, 52 + r * 13 + (i % 2) * 3]);
    add('pb-step-dry', '320 232', 'じゅしのつぶを、あついかぜでなんじかんもかわかす。みずがのこるとくさりがきれてよわくなる', `
      ${plantRoom(232, 184)}
      <path d="M71 90L56 190M169 90L184 190" stroke="${S4}" stroke-width="6"/>
      <path d="M48 32H192L152 142H88Z" fill="${S1}"/><path d="M164 32H192L152 142H134Z" fill="${S2}"/><path d="M58 42H182L148 134H92Z" fill="#d4908a" opacity=".45"/><path d="M58 42H182L148 134H92Z" fill="#f6e3cd" opacity=".8"/>
      ${pel.map(([x, y]) => `<ellipse cx="${x.toFixed(1)}" cy="${y}" rx="6" ry="4.300" fill="#c9d3d0"/><ellipse cx="${(x - 1).toFixed(1)}" cy="${y - 1}" rx="4.200" ry="2.600" fill="#fff"/>`).join('')}
      <path d="M0 92H52L62 118H0Z" fill="${S3}"/><path d="M0 92H52L54 97H0Z" fill="${S2}"/>${heat(6, 106, 0, '#f0a27f')}${heat(74, 98, -14)}${heat(82, 118, -10)}
      <path d="M106 142H134V160H106Z" fill="${S3}"/>
      <circle cx="256" cy="82" r="50" fill="${W}"/><circle cx="256" cy="82" r="45" fill="#cfe0e6"/>
      <g transform="rotate(-12 226 86)">${chain(219, 88, 3, 13)}</g><g transform="rotate(14 284 86)">${chain(271, 88, 3, 13)}</g>${drop(257, 80, 8)}<path d="M251 100L247 107M257 102V110M263 100L267 107" stroke="${RED}" stroke-width="2.500" stroke-linecap="round"/>
      ${t(256, 20, 'みずが のこると', 12.5)}${tag(256, 144, 'くさりが きれる')}
      ${tag(42, 166, 'あつい かぜ', 30, 106)}${t(160, 208, 'すうじかん かわかす', 13.5, '', 'middle', 700)}${t(160, 225, '149〜166ど・4〜6じかん（れい）', 12)}`);
  }

  // ---------- 2 かなかたに おしこむ ----------
  add('pb-step-inject', '320 226', 'とかしたじゅしをかなかたにおしこみ、ひやしてとりだす。しけんかんのかたちのプリフォームができる', `
    ${plantRoom(226, 172)}
    <path d="M10 134H120V172H10Z" fill="${S4}"/><path d="M130 158H216V172H130Z" fill="${S4}"/>
    <path d="M14 46H62L48 76V88H28V76Z" fill="${S1}"/><path d="M48 46H62L48 76V88H40V76Z" fill="${S2}"/>${[[24, 52], [34, 51], [44, 53], [53, 51], [30, 60], [40, 60], [47, 61], [37, 69]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.600" fill="#fff"/>`).join('')}
    <path d="M8 88H112L132 104V118L112 134H8Z" fill="${S2}"/><path d="M8 122H124L112 134H8Z" fill="${S3}"/><path d="M12 97H110L130 109V113L110 125H12Z" fill="#f0a868"/><path d="M12 111H108" stroke="${S4}" stroke-width="5"/><path d="${[18, 32, 46, 60, 74, 88].map(x => `M${x} 99L${x + 8} 123`).join('')}" stroke="${S3}" stroke-width="5"/>
    <path d="${[70, 82, 94].map(x => `M${x} 84v7M${x} 131v7`).join('')}" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>
    <rect x="132" y="66" width="82" height="92" rx="3" fill="${S2}"/><path d="M132 112H214V155a3 3 0 0 1 -3 3H135a3 3 0 0 1 -3 -3Z" fill="${S3}"/><path d="M132 109H140V113H132Z" fill="#f0a868"/>
    <path d="M150 97.500H196V94H214V128H196V124.500H150A13.500 13.500 0 0 1 150 97.500Z" fill="${S4}"/><path d="M150 99H190V94H196V97H214V125H196V128H190V123H150A12 12 0 0 1 150 99Z" fill="#f0a868"/><path d="M152 105H222V117H152A6 6 0 0 1 152 105Z" fill="${S1}"/>
    ${[148, 166, 184, 202].map(x => `<circle cx="${x}" cy="80" r="4.500" fill="#8fc0dc"/><circle cx="${x}" cy="143" r="4.500" fill="#8fc0dc"/>`).join('')}
    ${next(230, 111)}
    ${shadow(278, 173, 22, 3)}<path d="M246 91H257V97H246Z" fill="${S4}"/><path d="M246 91V170M310 91V170" stroke="${S4}" stroke-width="4"/><path d="M246 93H310" stroke="${S3}" stroke-width="5"/>${pre(278, 62, 1.8)}
    ${tag(86, 24, '280〜300どで とかす', 90, 100)}${tag(180, 50, 'かなかた', 196, 72)}${t(268, 193, 'プリフォーム', 13.5, '', 'middle', 700)}${t(262, 211, '（25グラムの れい）', 11.5)}${t(100, 200, 'おしこんで、ひやす', 13)}`);

  // ---------- 3 くちは はじめから おなじ ----------
  add('pb-step-neck', '320 236', 'キャップのねじをきったくちだけは、プリフォームのときからかんせいひんとおなじかたち', `
    ${bg(236, '#93b7b0')}<path d="M0 204H320V236H0Z" fill="#6f958f"/>
    <rect x="54" y="24" width="212" height="44" rx="10" fill="#f3dc95"/>
    ${pre(84, 32, 1.75)}${bot(236, 32 + 102 * 1.75 - 0.5, 1.75, { plain: 1 })}
    <path d="M0 63H64V72H0ZM104 63H216V72H104ZM256 63H320V72H256Z" fill="${S1}"/><path d="M0 69H64V73H0ZM104 69H216V73H104ZM256 69H320V73H256Z" fill="${S3}"/>
    <path d="M116 40L107 46L116 52M204 40L213 46L204 52" stroke="${RED}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${tag(160, 46, 'くちは おなじ', null, null, 13)}${tag(84, 150, 'プリフォーム')}${tag(150, 186, 'できあがり', 212, 160)}`);

  // ---------- 4 トラックで はこぶ ----------
  {
    const truck = (y, c, load) => `${shadow(98, y + 1, 92, 4)}<rect x="12" y="${y - 72}" width="124" height="60" rx="3" fill="#f3efe2"/><rect x="17" y="${y - 67}" width="114" height="50" fill="#cbbf9f"/>${load}<path d="M142 ${y - 52}H168Q176 ${y - 52} 179 ${y - 40}L184 ${y - 26}V${y - 10}H142Z" fill="${c}"/><path d="M154 ${y - 46}H166Q171 ${y - 46} 173 ${y - 38}L176 ${y - 29}H154Z" fill="#dcebee"/><path d="M12 ${y - 13}H184V${y - 7}H12Z" fill="${S4}"/>${[36, 112, 164].map(x => `<circle cx="${x}" cy="${y - 7}" r="9" fill="#33383a"/><circle cx="${x}" cy="${y - 7}" r="4" fill="${S1}"/>`).join('')}`;
    let a = '', b = ''; for (let r = 0; r < 4; r++) for (let i = 0; i < 20; i++) { const x = 21 + i * 5.55, y = 159 + r * 12.2; a += `M${x.toFixed(1)} ${y.toFixed(1)}v6`; b += `M${(x - 1.9).toFixed(1)} ${(y - 1).toFixed(1)}h3.8`; }
    add('pb-step-truck', '320 262', 'プリフォームはちいさいので、おなじトラックでかんせいひんのなんじゅうばいものほんすうをはこべる', `
      ${bg(262, '#c8dfe6')}${cloud(212, 22, 0.7)}<path d="M0 84H320V262H0Z" fill="#a9bf9a"/><path d="M0 92H320V120H0ZM0 208H320V236H0Z" fill="#8b9290"/><path d="M4 116H320M4 232H320" stroke="#e6e2d2" stroke-width="2" stroke-dasharray="14 10"/>
      <path d="M222 84V44L246 32V44L270 32V44L294 32V44H314V84Z" fill="#e3b79b"/><path d="M294 32V44H314V84H294Z" fill="#c4967a"/><path d="M300 40V18H308V40Z" fill="${S3}"/><path d="M230 54h12v10h-12zM250 54h12v10h-12zM270 54h12v10h-12z" fill="#dcebee"/><path d="M252 70H270V84H252Z" fill="#8a6449"/>
      ${truck(108, B, `${[36, 74, 112].map(x => bot(x, 90, 0.44, { cap: 1 })).join('')}`)}
      ${truck(224, RED, `<path d="${a}" stroke="${P1}" stroke-width="3.400" stroke-linecap="round"/><path d="${b}" stroke="${P4}" stroke-width="2"/>`)}
      ${arrow(238, 106, 90, 28)}<path d="M206 220H296V136" stroke="${A}" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M285 138L296 124L307 138Z" fill="${A}"/>
      ${tag(74, 134, 'ボトル：すこし')}${tag(106, 249, 'プリフォーム：なんじゅうばい')}${tag(217, 156, 'のみものの こうじょうへ')}`);
  }

  // ---------- 5 あたためる ----------
  {
    const lamp = x => `<rect x="${x - 17}" y="72" width="34" height="112" rx="5" fill="${S4}"/>${[86, 107, 128, 149, 170].map(y => `<rect x="${x - 12}" y="${y - 6}" width="24" height="12" rx="6" fill="#f08a4b"/><rect x="${x - 8}" y="${y - 3}" width="16" height="5" rx="2.500" fill="#ffe2a8"/>`).join('')}`;
    add('pb-step-heat', '320 230', 'プリフォームのどうをやく100から120どにあたためる。まわしながらあたためて、あつさのむらをふせぐ', `
      ${bg(230, '#c7d3d2')}<path d="M0 60H320V198H0Z" fill="#6b4a44"/><path d="M60 60H220V198H60Z" fill="#a8614a"/><path d="M96 60H184V198H96Z" fill="#cf8358"/><path d="M0 198H320V230H0Z" fill="#96a3a1"/>
      ${lamp(50)}${lamp(230)}${[96, 122, 148].map(y => heat(76, y) + heat(176, y)).join('')}
      <path d="M0 58H118V68H0ZM162 58H320V68H162Z" fill="${S1}"/><path d="M0 64H118V68H0ZM162 64H320V68H162Z" fill="${S3}"/>
      <path d="M134 0H146V20H134Z" fill="${S3}"/><rect x="128" y="17" width="24" height="10" rx="2" fill="${S4}"/>
      ${pre(140, 24, 2.7, 0, '#f6d5bd')}
      <path d="M116 14C98 18 98 30 112 34M164 14C182 18 182 30 168 34" stroke="${RED}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M109 27L121 36L107 41Z" fill="${RED}"/><path d="M171 21L159 13L173 7Z" fill="${RED}"/>
      ${tag(212, 24, 'まわす')}${t(284, 116, 'やわらかく', 12, '#fff')}${t(284, 132, 'なる', 12, '#fff')}${t(140, 219, 'やく 100〜120ど', 14, '', 'middle', 700)}`);
  }

  // ---------- 6 ぼうで たてに のばす ----------
  add('pb-step-rod', '320 246', 'ボトルのかなかたにいれ、なかにぼうをさしこんでたてにのばす。たてにやく2.4から2.8ばい', `
    ${plantRoom(246, 214)}
    ${mold(65, 196, 1.4)}${mold(196, 196, 1.4)}
    ${pre(65, 53.5, 1.4)}<rect x="62" y="12" width="6" height="104" rx="3" fill="${RED}"/><path d="M66 12V115Q68 114 68 112V12Z" fill="#9c4536"/><rect x="55" y="6" width="20" height="12" rx="2" fill="${S4}"/>
    ${arrow(65, 160, 180, 20, '#f0b27a', 9)}
    <path d="M188 74V188a8 8 0 0 0 16 0V74Z" fill="${P1}"/><path d="M199 74V188Q199 193 195 196A8 8 0 0 0 204 188V74Z" fill="${P3}" opacity=".85"/>${g(196, 53.5, 1.4, neck)}<rect x="193" y="12" width="6" height="178" rx="3" fill="${RED}"/><path d="M197 12V189Q199 188 199 186V12Z" fill="#9c4536"/><rect x="186" y="6" width="20" height="12" rx="2" fill="${S4}"/>
    ${next(127, 130)}
    ${tag(122, 32, 'ぼう', 68, 40)}${t(65, 234, 'ぼうで のばす', 13)}${t(288, 110, 'たてに', 13, '', 'middle', 700)}${t(288, 128, '2.4〜2.8', 12.5)}${t(288, 146, 'ばい', 13)}${tag(210, 230, 'かなかた', 236, 196)}`);

  // ---------- 7 くうきで ふくらませる ----------
  add('pb-step-blow', '320 250', 'たかいあつりょくのくうきをふきこんで、よこにふくらませる。よこにやく4.3から5.5ばい', `
    ${bg(250, '#e3dccb')}<path d="M0 224H320V250H0Z" fill="#a9a08c"/>
    <path d="M0 14H146V30" stroke="${S3}" stroke-width="10" fill="none" stroke-linejoin="round"/><path d="M0 12H148" stroke="${S1}" stroke-width="3"/>
    ${mold(160, 212, 1.75)}
    ${g(160, 212, 1.75, `<path d="M-8 -86C-8 -75 -21 -71 -21 -55V-7Q-21 -1 -16 -1H16Q21 -1 21 -7V-55C21 -71 8 -75 8 -86Z" fill="${P1}"/><path d="M8 -86C8 -75 21 -71 21 -55V-7Q21 -1 16 -1H9Q14 -4 14 -10V-55C14 -69 3 -75 3 -86Z" fill="${P3}" opacity=".7"/><path d="M-5.500 -84V-6a5.500 5.500 0 0 0 11 0V-84" stroke="${P4}" stroke-width="1.300" stroke-dasharray="3 2.500" fill="none"/>`)}
    ${g(160, 33.500, 1.75, neck)}<path d="M138 8H182V34H138Z" fill="${S4}"/><path d="M138 8H182V13H138Z" fill="${S2}"/>
    <path d="M160 38V84" stroke="${B}" stroke-width="7" stroke-linecap="round"/><path d="M149 80L160 96L171 80Z" fill="${B}"/>
    ${[122, 154, 186].map(y => arrow(128, y, 270, 14, B, 8) + arrow(192, y, 90, 14, B, 8)).join('')}
    ${t(43, 58, 'くうき', 13, '', 'middle', 700)}${t(43, 76, '20〜40', 13)}${t(43, 94, 'きあつくらい', 11.5)}${t(278, 122, 'よこに', 13, '', 'middle', 700)}${t(278, 140, '4.3〜5.5', 12.5)}${t(278, 158, 'ばい', 13)}`);

  // ---------- 8 ひらいて とりだす ----------
  add('pb-step-out', '320 244', 'ひやしてからかなかたをひらき、できたボトルをとりだす', `
    ${plantRoom(244, 206, '#d3dfe3', '#a2afb2')}
    ${g(86, 184, 1.4, HALF + `${[-60, -36, -12].map(y => `<circle cx="-32" cy="${y}" r="4" fill="#8fc0dc"/>`).join('')}`)}${g(234, 184, 1.4, RHALF + `${[-60, -36, -12].map(y => `<circle cx="32" cy="${y}" r="4" fill="#8fc0dc"/>`).join('')}`)}
    <path d="M0 202H320V212H0Z" fill="${S4}"/><path d="M20 202V196H126V202M194 202V196H300V202" fill="${S3}"/>
    ${shadow(160, 201, 30, 4)}${bot(160, 200, 1.4)}
    ${arrow(28, 50, 270, 34, A, 9)}${arrow(292, 50, 90, 34, A, 9)}
    ${t(160, 28, 'ひやして ひらく', 14.5, '', 'middle', 700)}${tag(58, 226, 'かなかた', 58, 192)}${tag(222, 226, 'できた ボトル', 176, 186)}`);

  // ---------- くさりが そろう ----------
  add('pb-align', '320 226', 'のばすまえは、ながいくさりがけいとだまのようにばらばら。たてとよこにのばすと、くさりがそろう', `
    ${bg(226, '#d9c9dc')}<path d="M0 176H320V226H0Z" fill="#a98fa8"/><path d="M0 176H320V181H0Z" fill="#c0a9bf"/>
    <path d="M12 92H54V97H12Z" fill="${S3}"/><path d="M14 92V188M52 92V188" stroke="${S4}" stroke-width="4"/>${pre(33, 74, 1.15)}
    <path d="M36 112L66 60M36 116L74 138" stroke="${W}" stroke-width="2"/><circle cx="101" cy="98" r="50" fill="${W}"/><circle cx="101" cy="98" r="45" fill="#cfe6ec"/>
    <path d="M66 92C80 50 128 74 116 100S70 120 84 90S140 80 132 112S84 142 88 108S128 60 122 90S96 130 74 112" stroke="${A}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M80 72C120 60 96 120 126 126S78 128 96 86S140 96 112 136M70 104C92 80 104 116 92 132S138 108 104 66" stroke="${RED}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${next(160, 98, '#7a4f78')}
    ${shadow(197, 197, 24, 4)}${bot(197, 196, 1.02)}
    <path d="M204 144L226 66M204 150L246 138" stroke="${W}" stroke-width="2"/><circle cx="262" cy="98" r="50" fill="${W}"/><circle cx="262" cy="98" r="45" fill="#cfe6ec"/>
    <path d="M229 70H295M221 84H303M218 98H306M221 112H303M229 126H295" stroke="${RED}" stroke-width="3" stroke-linecap="round"/><path d="M234 65V131M248 57V139M262 54V142M276 57V139M290 65V131" stroke="${A}" stroke-width="3" stroke-linecap="round"/>
    ${tag(100, 28, 'まえ：ばらばら')}${tag(98, 164, 'けいとだま みたい', null, null, 11.5)}${tag(219, 211, 'のばすと：たてと よこに そろう')}`);

  // ---------- こまかい けっしょう ----------
  {
    const cr = (x, y) => `<rect x="${x}" y="${y}" width="28" height="21" rx="3" fill="${A}"/><path d="M${x + 3} ${y + 5}h22M${x + 3} ${y + 10.5}h22M${x + 3} ${y + 16}h22" stroke="#fff3e0" stroke-width="2" stroke-linecap="round"/>`;
    const ok = (y, s) => `<circle cx="190" cy="${y}" r="10" fill="#5f9f7f"/><path d="M185 ${y}l4 4 6 -8" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${t(205, y + 4.5, s, 13, '', 'start')}`;
    add('pb-crystal', '320 230', 'きゅうにのばすと、くさりがそろったところがこまかいけっしょうになる。とうめいで、つよく、ガスをとおしにくくなる', `
      ${bg(230, '#e9d9b8')}<path d="M0 190H320V230H0Z" fill="#b98d62"/><path d="M0 190H320V195H0Z" fill="#d0a77c"/>
      ${shadow(44, 206, 32, 4)}${bot(44, 205, 1.3, { cap: 1 })}
      <path d="M62 146L84 56M62 152L98 150" stroke="${W}" stroke-width="2"/><circle cx="116" cy="102" r="56" fill="${W}"/><circle cx="116" cy="102" r="51" fill="#cfe6ec"/>
      <path d="M89 60H143M77 72H155M70 84H162M67 96H165M67 108H165M70 120H162M77 132H155M89 144H143" stroke="#86a9b6" stroke-width="2"/>
      ${cr(86, 66)}${cr(124, 84)}${cr(76, 98)}${cr(112, 119)}
      ${ok(44, 'とうめい')}${ok(76, 'つよい')}${ok(108, 'かたい')}${ok(140, 'ガスを')}${t(205, 160, 'とおしにくい', 13, '', 'start')}
      ${tag(146, 180, 'こまかい けっしょう', 126, 134)}`);
  }

  // ---------- ふくらませる ばいりつ ----------
  {
    const cells = (y, n, c, l, d) => Array.from({ length: n }, (_, i) => `<rect x="${106 + i * 13.5}" y="${y}" width="12" height="34" rx="2" fill="${c}"/><rect x="${114.5 + i * 13.5}" y="${y}" width="3.500" height="34" fill="${d}"/><rect x="${107.500 + i * 13.5}" y="${y + 3}" width="2.500" height="28" rx="1" fill="${l}"/>`).join('');
    const one = y => `<rect x="82" y="${y}" width="12" height="34" rx="2" fill="${AL}"/><rect x="90.500" y="${y}" width="3.500" height="34" fill="${A}"/>`;
    add('pb-blow-ratio', '320 236', 'ふくらませるばいりつは、たんさんようがやく15たい1、たいねつようがやく7たい1', `
      ${bg(236, '#cddfe0')}<path d="M0 116H320V124H0Z" fill="${S2}"/><path d="M0 124H320V128H0Z" fill="${S3}"/><path d="M0 208H320V236H0Z" fill="${S2}"/><path d="M0 208H320V212H0Z" fill="${S1}"/>
      ${bot(40, 116, 0.72, { cap: 1, tea: '#a5d3e4' })}${[[32, 100, 2], [44, 92, 2.4], [38, 84, 1.8], [48, 104, 1.8], [30, 78, 1.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}
      ${bot(40, 208, 0.72, { cap: 1, tea: '#d6a05e' })}
      ${one(82)}${cells(82, 15, '#8dbbd3', '#d5e8f1', B)}${one(174)}${cells(174, 7, '#e0a36b', '#f6dcbf', AD)}
      ${t(160, 24, 'ふくらませる ばいりつ', 14, '', 'middle', 700)}${t(82, 72, 'たんさんよう　やく 15たい 1', 13, '', 'start')}${t(82, 164, 'たいねつよう　やく 7たい 1', 13, '', 'start')}${t(160, 228, 'たいねつようは のばしすぎない', 13)}`);
  }

  // ---------- みてみよう：そこの ぽっち ----------
  add('pb-look-gate', '320 230', 'ボトルのそこのまんなかの、ちいさなまるいでっぱりをみる。じゅしをながしこんだいりぐちのあと', `
    ${bg(230, '#f0cf9f')}<path d="M0 0H320V60H0Z" fill="#f5dbb4"/>
    ${person(264, 272, 3.1, { top: '#5f9f7f', legs: false, long: true, hair: '#6b4a35', arm: '<path d="M-6 -21L-14 -23" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-16" cy="-23.500" r="2.200" fill="#f3cfae"/>' })}
    <circle cx="111" cy="113" r="90" fill="${P4}"/><circle cx="108" cy="110" r="89" fill="${P2}"/><circle cx="108" cy="110" r="81" fill="${P3}"/>
    ${[0, 72, 144, 216, 288].map(r => `<g transform="rotate(${r} 108 110)"><path d="M100 86C92 74 78 62 78 48C78 32 138 32 138 48C138 62 124 74 116 86Q108 92 100 86Z" fill="${P2}"/><ellipse cx="108" cy="50" rx="25" ry="13" fill="${P1}"/><ellipse cx="108" cy="50" rx="13" ry="5" fill="#fff" opacity=".8"/></g>`).join('')}
    <circle cx="108" cy="110" r="27" fill="${P2}"/>
    <circle cx="108" cy="110" r="21" fill="#f2cf6b" opacity=".6"/><circle cx="109" cy="111.500" r="9" fill="${P4}"/><circle cx="108" cy="110" r="8" fill="#eef8fa"/><circle cx="106" cy="107.500" r="2.500" fill="#fff"/>
    ${tag(252, 38, 'いりぐちの あと', 112, 108)}${tag(108, 212, 'そこの まんなか')}`);

  // ---------- みてみよう：あつい くち、うすい どう ----------
  add('pb-look-thick', '320 236', 'くちのねじはあつくかたい。どうはのばされてうすい。どこがのばされたか、よそうしてからみる', `
    ${room(236, 176, '#b7cfd8', '#cfa679')}<rect x="14" y="110" width="54" height="50" rx="3" fill="#dcebee"/><path d="M41 110V160M14 135H68" stroke="${W}" stroke-width="3"/>
    ${shadow(152, 207, 46, 6)}${bot(152, 206, 1.72)}
    <path d="M166 42L212 24M166 50L216 74" stroke="${W}" stroke-width="2"/><circle cx="232" cy="52" r="33" fill="${W}"/><circle cx="232" cy="52" r="29" fill="#8fb0b8"/><g transform="matrix(-1 0 0 1 464 0)"><path d="M220 26V34L213 38L220 42V50L213 54L220 58V66L214 70L220 78A29 29 0 0 0 243 79V25A29 29 0 0 0 220 26Z" fill="${P1}"/><path d="M236 23.500V80.500A29 29 0 0 0 243 79V25Z" fill="${P3}"/></g>
    <path d="M192 146L212 128M192 152L214 164" stroke="${W}" stroke-width="2"/><circle cx="232" cy="146" r="33" fill="${W}"/><circle cx="232" cy="146" r="29" fill="#8fb0b8"/><path d="M230 117.100V174.900H234V117.100Z" fill="${P1}"/><path d="M233 117.100V174.900H234.500V117.100Z" fill="${P3}"/>
    ${t(291, 46, 'あつく', 13.5, '', 'middle', 700)}${t(291, 64, 'かたい', 13.5, '', 'middle', 700)}${t(290, 142, 'うすい', 13.5, '', 'middle', 700)}${t(238, 99, 'のばして ない', 12.5)}${t(238, 194, 'のばした', 12.5)}${tag(84, 42, 'くち', 142, 44)}${tag(82, 94, 'どう', 116, 122)}${t(152, 226, 'どこが のびた？', 14, '', 'middle', 700)}`);

  // ---------- びんを かえして また つかう ----------
  {
    const bin = (x, y, s, c, d, l) => g(x, y, s, `<path d="M-5 -58H5V-42C5 -34 11 -34 11 -26V-3Q11 0 8 0H-8Q-11 0 -11 -3V-26C-11 -34 -5 -34 -5 -42Z" fill="${c}"/><path d="M1 -58H5V-42C5 -34 11 -34 11 -26V-3Q11 0 8 0H3Q7 -3 7 -8V-26C7 -34 1 -34 1 -42Z" fill="${d}"/><path d="M-11 -23H11V-9H-11Z" fill="#f3e6c8"/><path d="M-7 -28V-31" stroke="${l}" stroke-width="2.500" stroke-linecap="round"/><rect x="-6" y="-60" width="12" height="4" rx="1.500" fill="${d}"/>`);
    const br = ['#9a6338', '#74471f', '#d2a077'], gr = ['#5f9f7f', '#3f7a5c', '#a8d3bb'];
    add('pb-returnable', '320 246', 'むかしは、つかったびんをさかやにかえし、びんしょうがあらって、またつかった', `
      ${bg(246, '#f3dfbd')}<path d="M0 116Q80 96 170 110T320 104V180H0Z" fill="#d3c08f"/><path d="M0 176H320V246H0Z" fill="#c2a578"/><path d="M0 176H320V181H0Z" fill="#d8bf94"/>
      <path d="M284 66C262 28 100 22 52 74" stroke="${A}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M58 60L40 88L70 81Z" fill="${A}"/>
      ${shadow(46, 189, 40, 5)}${bin(22, 188, 1.05, ...br)}${bin(72, 188, 1.05, ...gr)}${person(47, 190, 1.75, { top: RED, bottom: '#6b5a70', hair: '#3f3a36' })}
      <path d="M108 112H196V182H108Z" fill="#f6ead0"/><path d="M182 112H196V182H182Z" fill="#d9c49d"/><path d="M98 114L112 88H192L206 114Z" fill="#8a5a3c"/><path d="M98 114H206V118H98Z" fill="#6b432a"/><path d="M114 124H158V182H114Z" fill="#8f7a5c"/><path d="M114 150H158M114 178H158" stroke="#c9a27c" stroke-width="3"/>${[121, 131, 141, 151].map((x, i) => bin(x, 149, 0.38, ...(i % 2 ? gr : br)) + bin(x, 177, 0.38, ...(i % 2 ? br : gr))).join('')}<path d="M163 120H179V140H163Z" fill="#4f7fa8"/>${person(174, 185, 0.95, { top: '#4f7fa8', bottom: '#5a5f70' })}
      <path d="M226 116H312V182H226Z" fill="#dcebee"/><path d="M226 116H312V108H226Z" fill="#6f8f98"/><path d="M226 152H312V182H226Z" fill="${S2}"/><path d="M226 152H312V158H226Z" fill="${S1}"/>${bin(246, 156, 0.62, ...br)}${bin(268, 156, 0.62, ...br)}${bin(290, 156, 0.62, ...gr)}<path d="M236 112V116M258 112V116M280 112V116" stroke="${S4}" stroke-width="6"/>${[236, 258, 280, 302].map(x => drop(x, 126, 3) + drop(x + 1, 142, 3)).join('')}${[[240, 153], [252, 155], [262, 153], [276, 155], [284, 153], [297, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join('')}
      ${next(91, 150)}${next(209, 150)}
      ${tag(170, 46, 'また つかう', null, null, 13)}${t(47, 206, 'びん', 13.5)}${t(152, 206, 'さかや', 13.5)}${t(257, 206, 'びんしょうが あらう', 11.5)}${t(160, 233, 'ビールびんは 99%かいしゅう', 13, '', 'middle', 700)}`);
  }
})();
