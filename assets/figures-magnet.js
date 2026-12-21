// じしゃく（磁石）の絵（jskb- きほん、jskk- しくみ、jskz- なにでできてる、jsks- のみこみ、jskr- れきし、jskw- ことば）。部品は figures-kit2.js。
// 色の約束：N極＝あか、S極＝あお（じしゃくの おもちゃや きょうかしょと おなじ）、てつ＝はいいろ、じりょくせん＝うすい はいいろの せん、ちきゅう＝みずいろと みどり、あぶない＝あかの ばつ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, star, ng, ok, chip, bar, say, flow } = window.AHA_KIT2;
  const RED = C.red, BLU = C.blue, IRON = '#8d969a', IRONL = '#c3cacd';
  // ぼうじしゃく（まんなか cx,cy、ひだりの きょく lp）
  const mag = (cx, cy, w = 120, h = 34, lp = 'N', rot = 0) => {
    const lc = lp === 'N' ? RED : BLU, rc = lp === 'N' ? BLU : RED, rp = lp === 'N' ? 'S' : 'N';
    return `<g transform="translate(${cx} ${cy}) rotate(${rot})"><rect x="${-w / 2}" y="${-h / 2}" width="${w / 2}" height="${h}" style="fill:${lc}"/><rect x="0" y="${-h / 2}" width="${w / 2}" height="${h}" style="fill:${rc}"/>${h >= 20 ? T(-w / 4, 5, lp, 'tx-w') + T(w / 4, 5, rp, 'tx-w') : ''}</g>`;
  };
  // Uじしゃく
  const ushape = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 40V0A34 34 0 0 1 34 0V40H14V0A14 14 0 0 0 -14 0V40Z" style="fill:${RED}"/><rect x="-34" y="28" width="20" height="14" style="fill:#ffffff;opacity:.85"/><rect x="14" y="28" width="20" height="14" style="fill:#ffffff;opacity:.85"/></g>`;
  // クリップ
  const clip = (x, y, rot = 0, col = IRON) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-4 -14V10a4 4 0 0 0 8 0V-12a6 6 0 0 0 -12 0V12a10 10 0 0 0 20 0V-8" style="fill:none;stroke:${col};stroke-width:2.4;stroke-linecap:round"/></g>`;
  // ほういじしん（はりの むき deg、0=うえ）
  const compass = (x, y, r = 30, deg = 0) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#ffffff;stroke:${C.gray};stroke-width:2.5"/><g transform="translate(${x} ${y}) rotate(${deg})"><path d="M0 ${-r * 0.8}L${r * 0.18} 0H${-r * 0.18}Z" style="fill:${RED}"/><path d="M0 ${r * 0.8}L${r * 0.18} 0H${-r * 0.18}Z" style="fill:${C.gray}"/></g><circle cx="${x}" cy="${y}" r="3" style="fill:#5b4636"/>`;
  // ちいさな やじるし（げんしの じしゃく）
  const arr = (x, y, deg, col = '#5b4636', len = 14) => `<g transform="translate(${x} ${y}) rotate(${deg})"><path d="M${-len / 2} 0H${len / 2 - 4}" style="stroke:${col};stroke-width:2.2;stroke-linecap:round"/><path d="M${len / 2} 0l-6 -4v8z" style="fill:${col}"/></g>`;
  const grid = (x0, y0, nx, ny, dx, fn) => { let s = ''; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) s += fn(x0 + i * dx, y0 + j * dx, i, j); return s; };
  const rnd = (i, j) => ((i * 73 + j * 151 + i * j * 37) % 360);
  // ちきゅう
  const earth = (x, y, r = 52) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.waterL};stroke:${BLU};stroke-width:2"/><path d="M${x - r * 0.6} ${y - r * 0.3}q${r * 0.3} ${-r * 0.4} ${r * 0.6} ${-r * 0.1}t${r * 0.2} ${r * 0.5}q${-r * 0.3} ${r * 0.3} ${-r * 0.6} ${r * 0.1}z M${x + r * 0.1} ${y + r * 0.3}q${r * 0.3} ${-r * 0.2} ${r * 0.5} ${r * 0.1}q${-r * 0.1} ${r * 0.4} ${-r * 0.4} ${r * 0.3}z" style="fill:${C.green};opacity:.75"/>`;
  const fridge = (x, y, w = 90, h = 150) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:#eef1f2;stroke:${C.gray};stroke-width:2"/><path d="M${x} ${y + h * 0.38}H${x + w}" style="stroke:${C.gray};stroke-width:2"/><rect x="${x + w - 14}" y="${y + 14}" width="5" height="26" rx="2" style="fill:${C.gray}"/>`;
  const coin = (x, y, r = 16, col = '#c58b5a', s = '') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col};stroke:#8a6a4a;stroke-width:1.5"/>${s ? T(x, y + 4, s, 'tx-s') : ''}`;
  const foil = (x, y) => `<path d="M${x - 18} ${y - 12}l10 -4 12 3 14 -2 -2 12 4 10 -12 4 -14 -2 -12 2 2 -12z" style="fill:#d8dde0;stroke:${C.gray};stroke-width:1.2"/>`;
  const block = (x, y, col = C.brown) => `<rect x="${x - 15}" y="${y - 15}" width="30" height="30" rx="3" style="fill:${col}"/>`;
  const screw = (x, y) => `<path d="M${x - 8} ${y - 16}h16v4h-5v24l-3 6l-3 -6v-24h-5z" style="fill:${IRON}"/>`;
  const scissors = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0L30 -8L32 -4L2 2Z" style="fill:${IRONL};stroke:${IRON};stroke-width:1"/><path d="M-2 2L30 10L28 14L-2 4Z" style="fill:${IRONL};stroke:${IRON};stroke-width:1"/><ellipse cx="-14" cy="-6" rx="10" ry="7" style="fill:none;stroke:${C.orange};stroke-width:4"/><ellipse cx="-14" cy="10" rx="10" ry="7" style="fill:none;stroke:${C.orange};stroke-width:4"/></g>`;
  const ball = (x, y, r = 6, col = '#a9b3b8') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col};stroke:#7d878b;stroke-width:1"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.3}" style="fill:#ffffff;opacity:.8"/>`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0H50L36 22H-36Z" style="fill:${C.brown}"/><path d="M-2 0V-70" style="stroke:#5b4636;stroke-width:3"/><path d="M0 -66Q30 -40 0 -10Z" style="fill:#f4efe2;stroke:${C.gray};stroke-width:1.2"/><path d="M-4 -60Q-34 -38 -4 -14Z" style="fill:#f4efe2;stroke:${C.gray};stroke-width:1.2"/></g>`;
  const waves = (y, x0 = 0, x1 = 320) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 20) d += 'q5 -5 10 0t10 0'; return `<path d="${d}" style="fill:none;stroke:${BLU};stroke-width:2"/>`; };
  const book = (x, y, title, col = C.brown) => `<rect x="${x - 56}" y="${y - 44}" width="112" height="88" rx="4" style="fill:${col}"/><rect x="${x - 53}" y="${y - 34}" width="106" height="28" rx="2" style="fill:#f4efe2"/>${T(x, y - 16, title, 'tx-s')}`;
  const year = (x, y, s) => `<rect x="${x - 36}" y="${y - 13}" width="72" height="24" rx="12" style="fill:${C.pale}"/>${T(x, y + 4, s, 'tx')}`;
  const fieldLines = (cx, cy, w) => [26, 46, 66].map(k => `<path d="M${cx - w / 2} ${cy}C${cx - w / 2 - 10} ${cy - k} ${cx + w / 2 + 10} ${cy - k} ${cx + w / 2} ${cy}M${cx - w / 2} ${cy}C${cx - w / 2 - 10} ${cy + k} ${cx + w / 2 + 10} ${cy + k} ${cx + w / 2} ${cy}" style="fill:none;stroke:${C.gray};stroke-width:1.3;stroke-dasharray:3 3"/>`).join('');
  const lens = (x, y, r = 40) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#ffffff;stroke:${C.gray};stroke-width:2.5"/>`;

  // ---------- きほん（jskb-） ----------
  F['magnet-basics'] = {
    alt: 'ぼうじしゃくの あかい N きょくに、てつの クリップが くっついて いる',
    svg: `${mag(130, 100, 170, 46)}${clip(232, 92, -80)}${clip(256, 112, -60)}${clip(244, 70, -100)}
      ${cap('じしゃくは てつを ひきつける')}`,
  };
  F['jskb-kinds'] = {
    alt: 'じめんから とれる いしの じしゃく、ひとが つくる じしゃく、でんきを ながすと じしゃくに なる でんじしゃく',
    svg: `<path d="M30 100l18 -24 30 -4 16 22 -6 30 -32 8 -24 -10z" style="fill:#4b4f52"/>${T(60, 160, 'いしの じしゃく', 'tx-s')}
      ${mag(160, 104, 80, 28)}${T(160, 160, 'つくった じしゃく', 'tx-s')}
      <rect x="232" y="94" width="64" height="20" rx="3" style="fill:${IRON}"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${238 + i * 10} 88v32" style="stroke:${C.orange};stroke-width:3"/>`).join('')}${T(264, 160, 'でんじしゃく', 'tx-s')}
      ${cap('いしの じしゃくと、つくった じしゃく')}`,
  };
  F['jskb-metal'] = {
    alt: 'てつ・ニッケル・コバルトは じしゃくに つく。アルミニウムと どうは つかない',
    svg: `${mag(160, 40, 120, 30)}
      ${chip(56, 112, 'てつ', IRONL, 26)}${chip(116, 112, 'ニッケル', IRONL, 26)}${chip(56, 166, 'コバルト', IRONL, 26)}${ok(116, 166, 14)}
      ${chip(212, 112, 'アルミ', '#e3e7e9', 26)}${chip(272, 112, 'どう', '#e0b08a', 26)}${ng(242, 166, 14)}
      <path d="M150 90V176" style="stroke:${C.gray};stroke-width:1.5;stroke-dasharray:4 4"/>`,
  };
  F['jskb-test'] = {
    alt: 'ねじ、クリップ、はさみの はは じしゃくに つく。10えんだま、アルミホイル、きの つみき、プラスチックは つかない',
    svg: `${T(80, 26, 'つく', 'tx')}${T(240, 26, 'つかない', 'tx')}<path d="M160 16V170" style="stroke:${C.gray};stroke-width:1.5;stroke-dasharray:4 4"/>
      ${screw(44, 70)}${clip(84, 68)}${scissors(116, 70, 0.9)}${T(80, 112, 'ねじ・クリップ・はさみの は', 'tx-s')}
      ${coin(200, 70, 16, '#c58b5a', '10')}${foil(250, 70)}${block(290, 70)}${T(240, 112, 'どう・アルミ・き', 'tx-s')}
      ${ok(80, 146, 14)}${ng(240, 146, 14)}
      ${cap('つく もの、つかない もの')}`,
  };
  F['jskb-through'] = {
    alt: 'じしゃくの ちからは あつがみを とおりぬける。てつと はなれるほど よわく なる',
    svg: `${mag(60, 80, 90, 30, 'S', 90)}<rect x="86" y="40" width="6" height="80" style="fill:${C.pale};stroke:${C.brown};stroke-width:1"/>${clip(112, 80, 90)}${T(90, 140, 'かみを とおる', 'tx-s')}
      ${mag(200, 80, 90, 30, 'S', 90)}${clip(226, 80, 90)}${T(226, 134, 'ちかい', 'tx-s')}${clip(290, 80, 90, IRONL)}${T(290, 134, 'とおい', 'tx-s')}
      ${cap('かみも とおる、はなれると よわい')}`,
  };
  F['jskb-poles'] = {
    alt: 'N と S は ひきあう。N と N、S と S は おしあう',
    svg: `${mag(78, 56, 100, 30, 'S')}${mag(184, 56, 100, 30, 'S')}${T(270, 62, 'ぴたっ', 'tx')}
      ${A('M120 32h8')}${A('M142 32h-8')}
      ${mag(70, 126, 100, 30, 'S')}${mag(206, 126, 100, 30, 'N')}${A('M126 104h-12')}${A('M150 104h12')}${T(286, 132, 'ぐいっ', 'tx')}
      ${cap('ちがう きょくは ひきあう')}${sub('おなじ きょくは おしあう', 170)}`,
  };
  F['jskb-lines'] = {
    alt: 'さてつを まくと、N きょくから でて S きょくに はいる せんの もようが みえる',
    svg: `${fieldLines(160, 96, 120)}${mag(160, 96, 120, 30)}
      ${T(70, 46, 'N から でて', 'tx-s')}${T(250, 46, 'S に はいる', 'tx-s')}
      ${cap('ちからの みちを さてつで みる')}`,
  };
  F['jskb-cut'] = {
    alt: 'ぼうじしゃくを はんぶんに きると、きりくちに あたらしい S と N が できる',
    svg: `${mag(160, 46, 200, 30)}<path d="M160 26V66" style="stroke:#5b4636;stroke-width:2;stroke-dasharray:4 3"/>
      ${A('M160 72V88')}
      ${mag(96, 112, 100, 30)}${mag(224, 112, 100, 30)}
      ${T(120, 150, 'あたらしい S', 'tx-s')}${T(204, 150, 'あたらしい N', 'tx-s')}
      ${cap('きっても N と S が そろう')}`,
  };
  F['jskb-chain'] = {
    alt: 'じしゃくに ついた クリップが、つぎの クリップを ひきつけて くさりの ように つながる',
    svg: `${mag(160, 32, 140, 30)}${clip(110, 64)}${clip(110, 96)}${clip(110, 128)}
      ${T(206, 96, 'クリップも', 'tx-s')}${T(206, 114, 'じしゃくに なる', 'tx-s')}
      ${cap('くさりの ように つながる')}`,
  };
  F['jskb-earth'] = {
    alt: 'ちきゅうも おおきな じしゃく。きたの ほうに じしゃくの S きょくが あるので、ほういじしんの N が きたを むく',
    svg: `${earth(110, 100, 66)}${mag(110, 100, 26, 90, 'S', 90)}${T(110, 24, 'きた', 'tx')}
      ${compass(250, 92, 34, 0)}${T(250, 150, 'N が きたを むく', 'tx-s')}
      ${cap('ちきゅうも おおきな じしゃく')}`,
  };
  F['jskb-north'] = {
    alt: 'ほういじしんが さす きたと、ちずの きたは すこし ずれて いる',
    svg: `<path d="M160 160V36" style="stroke:#5b4636;stroke-width:3"/>${T(160, 26, 'ちずの きた', 'tx-s')}
      <path d="M160 160L140 40" style="stroke:${RED};stroke-width:3"/>${T(84, 64, 'じしゃくの きた', 'tx-s')}
      <path d="M160 110A50 50 0 0 0 152 112" style="fill:none;stroke:${C.gray};stroke-width:2"/>${T(200, 104, 'すこし ずれる', 'tx-s')}
      ${cap('2つの きたは すこし ちがう')}`,
  };
  F['jskb-same'] = {
    alt: 'じしゃくの おなじ きょくどうしも、おなじ でんきを おびた かみの けも、おしあう',
    svg: `${mag(78, 70, 64, 24, 'S')}${mag(160, 70, 64, 24, 'S', 180)}${A('M108 46h-8')}${A('M130 46h8')}${T(118, 112, 'じしゃく', 'tx-s')}
      ${face(250, 92, 1.1)}${[-40, -20, 0, 20, 40].map(a => `<path d="M250 70l${Math.sin(a * Math.PI / 180) * 40} ${-Math.cos(a * Math.PI / 180) * 40}" style="stroke:#4a3b30;stroke-width:2"/>`).join('')}${T(250, 144, 'せいでんき', 'tx-s')}
      ${cap('おなじ ものどうしは おしあう')}`,
  };
  F['jskb-danger'] = {
    alt: 'ちいさな つよい じしゃくは くちに いれない',
    svg: `${face(110, 96, 1.6, { mouth: 'flat' })}${ball(170, 96, 8)}${ball(188, 96, 8)}${ng(180, 96, 22)}
      ${T(250, 90, 'くちに', 'tx')}${T(250, 110, 'いれない', 'tx')}
      ${cap('ちいさな じしゃくは くちに いれない')}`,
  };
  F['jskb-look'] = {
    alt: 'れいぞうこの マグネットで、スプーン・10えんだま・アルミホイル・はさみに つくか、よそうしてから たしかめる',
    svg: `${fridge(20, 24, 80, 140)}<rect x="40" y="60" width="26" height="20" rx="4" style="fill:${C.yellow}"/>
      <rect x="120" y="36" width="180" height="120" rx="12" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>
      ${T(150, 64, 'よそう', 'tx-s')}${T(260, 64, 'けっか', 'tx-s')}
      ${coin(150, 92, 12, '#c58b5a')}${T(205, 97, '？', 'tx')}${foil(150, 128)}${T(205, 133, '？', 'tx')}
      ${cap('つくか どうか、さきに よそう')}`,
  };

  // ---------- しくみ（jskk-） ----------
  F['magnet-how'] = {
    alt: 'てつの なかの ちいさな じしゃくは、ふだんは ばらばら。じしゃくを ちかづけると おなじ むきに そろう',
    svg: `<rect x="16" y="40" width="130" height="100" rx="8" style="fill:${IRONL}"/>${grid(36, 58, 5, 4, 24, (x, y, i, j) => arr(x, y, rnd(i, j)))}
      ${A('M152 90h18')}
      <rect x="176" y="40" width="130" height="100" rx="8" style="fill:${IRONL}"/>${grid(196, 58, 5, 4, 24, (x, y) => arr(x, y, 0))}
      ${T(81, 30, 'ばらばら', 'tx-s')}${T(241, 30, 'そろう', 'tx-s')}
      ${cap('ちいさな じしゃくが そろう')}`,
  };
  F['jskk-atoms'] = {
    alt: 'てつは ちいさな げんしの じしゃくの あつまり。ふだんは むきが ばらばらで、うちけしあう',
    svg: `<rect x="70" y="20" width="180" height="140" rx="10" style="fill:${IRONL}"/>${grid(92, 42, 7, 5, 24, (x, y, i, j) => arr(x, y, rnd(i, j)))}
      ${cap('むきが ばらばらで、うちけしあう')}`,
  };
  F['jskk-spin'] = {
    alt: 'げんしの なかで でんしが まわり、でんし じしんも こまの ように まわって いる。これが じしゃくの もと',
    svg: `<circle cx="110" cy="96" r="14" style="fill:${C.orange}"/>${T(110, 130, 'かく', 'tx-s')}<ellipse cx="110" cy="96" rx="70" ry="30" style="fill:none;stroke:${C.gray};stroke-width:1.5;stroke-dasharray:4 3"/>
      <circle cx="180" cy="96" r="8" style="fill:${BLU}"/>${T(180, 76, 'でんし', 'tx-s')}
      <circle cx="260" cy="90" r="26" style="fill:${BLU}"/><path d="M228 80a34 12 0 1 0 64 0" style="fill:none;stroke:#5b4636;stroke-width:2;marker-end:url(#ah)"/>${arr(260, 90, -90, '#ffffff', 30)}${T(260, 140, 'こまの ように まわる', 'tx-s')}
      ${cap('でんしの「じてん」が じしゃくの もと')}`,
  };
  F['jskk-heisenberg'] = {
    alt: '1928ねん、ハイゼンベルクが、となりあう でんしどうしの はたらきあいが むきを そろえると あきらかに した',
    svg: `${adult(70, 40, 0.9, { shirt: C.gray })}${year(70, 158, '1928ねん')}
      ${[0, 1, 2, 3].map(i => arr(160 + i * 34, 90, -90, BLU, 26)).join('')}${[0, 1, 2].map(i => `<path d="M${170 + i * 34} 90h14" style="stroke:${C.orange};stroke-width:2;stroke-dasharray:2 2"/>`).join('')}
      ${T(212, 140, 'となりどうしが そろえあう', 'tx-s')}
      ${cap('となりの でんしが むきを そろえる')}`,
  };
  F['jskk-domain'] = {
    alt: 'じしゃくに なって いない てつの なかは、むきの そろった くかく（じく）が いりみだれて いる',
    svg: `<rect x="60" y="20" width="200" height="140" rx="6" style="fill:${IRONL}"/>
      <path d="M60 90H150V20M150 90L200 160M150 90L260 70" style="fill:none;stroke:#5b4636;stroke-width:2"/>
      ${arr(90, 50, 0)}${arr(120, 50, 0)}${arr(90, 70, 0)}${arr(120, 70, 0)}
      ${arr(180, 40, 90)}${arr(220, 40, 90)}${arr(180, 62, 90)}${arr(240, 52, 90)}
      ${arr(90, 116, 180)}${arr(130, 136, 180)}${arr(90, 140, 180)}
      ${arr(210, 110, -90)}${arr(240, 130, -90)}${arr(220, 146, -90)}
      ${cap('くかくごとに むきが ちがう')}`,
  };
  F['jskk-wall'] = {
    alt: 'じしゃくが ちかづくと くかくの さかいめが うごいて、おなじ むきの くかくが ひろがる',
    svg: `${mag(40, 90, 60, 26, 'S', 0)}
      <rect x="86" y="30" width="210" height="120" rx="6" style="fill:${IRONL}"/>
      <path d="M230 30V150" style="stroke:#5b4636;stroke-width:2"/>${A('M240 166H274')}
      ${grid(104, 52, 6, 4, 22, (x, y) => arr(x, y, 0))}${arr(256, 70, 180)}${arr(256, 110, 180)}
      ${T(262, 22, 'さかいめ', 'tx-s')}
      ${cap('さかいめが うごいて そろう')}`,
  };
  F['jskk-induce'] = {
    alt: 'クリップは じしゃくに ちかづくと、その ばで じしゃくに なる。くぎを N で こすると さきが S に なる',
    svg: `${mag(80, 30, 110, 28)}${clip(52, 62)}${clip(52, 94)}${T(80, 140, 'その ばで じしゃく', 'tx-s')}
      <rect x="180" y="96" width="120" height="10" rx="3" style="fill:${IRON}"/>${mag(220, 70, 60, 22, 'N', 0)}${A('M200 50h60')}
      <rect x="282" y="94" width="18" height="14" style="fill:${BLU};opacity:.8"/>${T(291, 128, 'S', 'tx')}
      ${T(240, 150, 'ひとつの むきに こする', 'tx-s')}
      ${cap('ちかづけた てつも じしゃくに')}`,
  };
  F['jskk-softhard'] = {
    alt: 'じしゃくを はなすと、すぐ もどる てつと、じしゃくの まま のこる てつが ある',
    svg: `${T(80, 30, 'すぐ もどる', 'tx')}${T(240, 30, 'のこる', 'tx')}
      <rect x="30" y="60" width="100" height="40" rx="4" style="fill:${IRONL}"/>${grid(46, 80, 4, 1, 24, (x, y, i) => arr(x, y, rnd(i, 3)))}${T(80, 130, 'でんじしゃく・しん', 'tx-s')}
      <rect x="190" y="60" width="100" height="40" style="fill:${RED}"/>${grid(206, 80, 4, 1, 24, (x, y) => arr(x, y, 0, '#ffffff'))}${T(240, 130, 'えいきゅうじしゃく', 'tx-s')}
      ${cap('もどる てつ と のこる てつ')}`,
  };
  F['jskk-heat'] = {
    alt: 'てつを 770ど いじょうに あつく すると、じしゃくに つかなく なる',
    svg: `${mag(70, 40, 90, 26)}<rect x="40" y="80" width="70" height="14" rx="3" style="fill:${IRON}"/>${ok(140, 86, 12)}${T(75, 120, 'ふつうの てつ', 'tx-s')}
      ${mag(230, 40, 90, 26)}<rect x="200" y="96" width="70" height="14" rx="3" style="fill:${C.orange}"/>${ng(300, 100, 12)}
      <path d="M210 140q6 -10 0 -18q-6 -8 0 -16M236 140q6 -10 0 -18q-6 -8 0 -16M262 140q6 -10 0 -18q-6 -8 0 -16" style="fill:none;stroke:${C.red};stroke-width:2"/>${T(235, 160, '770ど いじょう', 'tx-s')}
      ${cap('あつい てつは つかない')}`,
  };
  F['jskk-neo-heat'] = {
    alt: 'キュリーおんどは、てつが 770ど、ネオジムじしゃくが 312ど',
    svg: `${bar(110, 60, 154, 26, IRON, 'てつ', '770ど')}${bar(110, 110, 62, 26, C.gray, 'ネオジム', '312ど')}
      ${cap('ネオジムじしゃくは ねつに よわめ')}`,
  };
  F['jskk-same'] = {
    alt: 'じしゃくに ちかづいた クリップも、したじきに ちかづいた かみくずも、その ばで かわって ひきよせられる',
    svg: `${mag(80, 40, 100, 26)}${clip(60, 76)}${T(80, 128, 'クリップ', 'tx-s')}
      <rect x="190" y="30" width="110" height="22" rx="4" style="fill:${C.purple}"/>${T(245, 46, 'したじき', 'tx-w')}
      ${[0, 1, 2, 3].map(i => `<rect x="${206 + i * 24}" y="${76 + (i % 2) * 18}" width="12" height="10" style="fill:#ffffff;stroke:${C.gray}"/>`).join('')}${T(245, 128, 'かみくず', 'tx-s')}
      ${cap('ちかづいた ものが その ばで かわる')}`,
  };
  F['jskk-look'] = {
    alt: 'じしゃくに クリップを つなげて、いくつ ぶらさがるか よそうする',
    svg: `${mag(130, 28, 140, 28)}${clip(92, 58)}${clip(92, 88)}${clip(92, 118)}${T(92, 150, '？', 'tx-b')}
      ${say(190, 70, 110, 40, 'なんこ かな？')}
      ${cap('なんこ つながるか よそう')}`,
  };

  // ---------- なにでできてる（jskz-） ----------
  F['magnet-materials'] = {
    alt: 'くろい フェライトじしゃくは てつの なかまの こなを やいた もの。ぎんいろの ネオジムじしゃくは ネオジム・てつ・ほうそ',
    svg: `<rect x="34" y="60" width="96" height="64" rx="8" style="fill:#3e4245"/>${T(82, 150, 'フェライト', 'tx')}
      <rect x="196" y="74" width="80" height="40" rx="6" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:1.5"/>${T(236, 150, 'ネオジム', 'tx')}
      ${cap('くろい じしゃくと ぎんいろの じしゃく')}`,
  };
  F['jskz-lodestone'] = {
    alt: 'じめんから とれる、てつを ひきつける いし「じてっこう」',
    svg: `<path d="M110 120l22 -46 46 -8 30 30 -6 40 -50 14 -34 -10z" style="fill:#4b4f52"/>${clip(220, 70, 40)}${clip(226, 110, 70)}
      <path d="M40 150H280" style="stroke:${C.brown};stroke-width:4"/>
      ${cap('てつを ひきつける いし')}`,
  };
  F['jskz-kinds'] = {
    alt: 'はがね、フェライト、アルニコ、ネオジム、ゴムの じしゃく',
    svg: `${ushape(44, 70, 0.8)}${T(44, 130, 'はがね', 'tx-s')}
      <rect x="86" y="62" width="48" height="36" rx="4" style="fill:#3e4245"/>${T(110, 130, 'フェライト', 'tx-s')}
      <rect x="156" y="56" width="20" height="50" rx="3" style="fill:#b7a46a"/>${T(166, 130, 'アルニコ', 'tx-s')}
      <circle cx="222" cy="80" r="14" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:1.5"/>${T(222, 130, 'ネオジム', 'tx-s')}
      <rect x="254" y="60" width="54" height="40" rx="4" style="fill:${C.yellow}"/>${T(281, 130, 'ゴム', 'tx-s')}
      ${cap('いろいろな じしゃく')}`,
  };
  F['jskz-ferrite'] = {
    alt: 'フェライトは さんかてつの こなを かたちに して、おさらの ように やいて かためる',
    svg: `${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${30 + (i % 4) * 12}" cy="${86 + Math.floor(i / 4) * 12}" r="5" style="fill:#7a4a3a"/>`).join('')}${T(48, 130, 'さんかてつ', 'tx-s')}
      ${A('M84 92h20')}<rect x="112" y="76" width="50" height="30" rx="4" style="fill:#7a6a62"/>${T(137, 130, 'かたちに', 'tx-s')}
      ${A('M170 92h20')}<path d="M200 60h70v64h-70z" style="fill:#e7d6c6;stroke:${C.brown};stroke-width:2"/><path d="M214 112q6 -12 0 -20M234 112q6 -12 0 -20M254 112q6 -12 0 -20" style="fill:none;stroke:${C.orange};stroke-width:3"/>${T(235, 146, 'やく', 'tx-s')}
      ${cap('おさらと おなじ やきもの')}`,
  };
  F['jskz-neo'] = {
    alt: 'ネオジムじしゃくの けっしょうは、ネオジム 2、てつ 14、ほうそ 1 の わりあい',
    svg: `${[0, 1].map(i => `<circle cx="${50 + i * 30}" cy="90" r="12" style="fill:${C.purple}"/>`).join('')}${T(65, 130, 'ネオジム 2', 'tx-s')}
      ${grid(140, 62, 7, 2, 18, (x, y) => `<circle cx="${x}" cy="${y}" r="7" style="fill:${IRON}"/>`)}${T(194, 130, 'てつ 14', 'tx-s')}
      <circle cx="280" cy="90" r="9" style="fill:${C.green}"/>${T(280, 130, 'ほうそ 1', 'tx-s')}
      ${cap('いちばん おおいのは てつ')}`,
  };
  F['jskz-press'] = {
    alt: 'こまかい こなを、じしゃくの ちからを かけながら かたに おしつけて、むきを そろえる',
    svg: `<rect x="100" y="60" width="120" height="80" style="fill:#eef1f2;stroke:${C.gray};stroke-width:2"/>
      ${grid(116, 78, 6, 3, 18, (x, y) => arr(x, y, 0, '#5b4636', 12))}
      <rect x="110" y="30" width="100" height="22" style="fill:${C.gray}"/>${A('M160 14V28')}
      <rect x="20" y="70" width="40" height="60" rx="4" style="fill:${C.orange}"/><rect x="260" y="70" width="40" height="60" rx="4" style="fill:${C.orange}"/>${T(40, 150, 'じしゃくの', 'tx-s')}${T(280, 150, 'ちから', 'tx-s')}
      ${cap('こなの むきを そろえて かためる')}`,
  };
  F['jskz-sinter'] = {
    alt: 'かためた こなを あつい ろで やくと、こなどうしが くっつきあって ひとつに なる',
    svg: `${grid(40, 70, 4, 3, 14, (x, y) => `<circle cx="${x}" cy="${y}" r="6" style="fill:#c9cfd2;stroke:${C.gray}"/>`)}${T(60, 130, 'こな', 'tx-s')}
      ${A('M110 84h30')}<path d="M150 50h60v70h-60z" style="fill:#f4e2d0;stroke:${C.brown};stroke-width:2"/><path d="M164 110q6 -12 0 -20M180 110q6 -12 0 -20M196 110q6 -12 0 -20" style="fill:none;stroke:${C.orange};stroke-width:3"/>
      ${A('M218 84h30')}<rect x="256" y="66" width="48" height="34" rx="4" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:1.5"/>${T(280, 130, 'かちかち', 'tx-s')}
      ${cap('やいて こなを くっつける')}`,
  };
  F['jskz-grain'] = {
    alt: 'やいた なかを みると、ちいさな つぶが ならび、つぶの あいだに ネオジムの おおい うすい そうが ある',
    svg: `${lens(160, 90, 72)}
      ${[[130, 60], [180, 56], [116, 104], [162, 98], [206, 94], [142, 140], [190, 136]].map(([x, y]) => `<path d="M${x - 20} ${y}l10 -18h22l10 18l-10 18h-22z" style="fill:#c9cfd2;stroke:${C.purple};stroke-width:3"/>`).join('')}
      ${T(270, 60, 'つぶ', 'tx-s')}${T(276, 120, 'あいだの', 'tx-s')}${T(276, 136, 'うすい そう', 'tx-s')}
      ${cap('こまかい つぶが ちからを まもる')}`,
  };
  F['jskz-coat'] = {
    alt: 'ネオジムじしゃくは さびやすいので、ひょうめんを きんぞくの まくで おおう',
    svg: `<rect x="40" y="70" width="90" height="44" rx="6" style="fill:#9b6a4a"/>${T(85, 140, 'さびる', 'tx-s')}${ng(85, 52, 12)}
      ${A('M146 92h30')}
      <rect x="190" y="64" width="102" height="56" rx="8" style="fill:#e3e8ea;stroke:${C.gray};stroke-width:2"/><rect x="200" y="74" width="82" height="36" rx="5" style="fill:#c9cfd2"/>${T(241, 140, 'まくで おおう', 'tx-s')}
      ${cap('さびない ように おおう')}`,
  };
  F['jskz-dy'] = {
    alt: 'あつい ところで つかう じしゃくには ジスプロシウムを たす。でも すこししか とれない',
    svg: `<rect x="60" y="60" width="70" height="44" rx="6" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:1.5"/>${T(95, 87, 'じしゃく', 'tx-s')}
      ${T(160, 87, '＋', 'tx-b')}<circle cx="210" cy="82" r="16" style="fill:${C.green}"/>${T(210, 126, 'ジスプロシウム', 'tx-s')}
      ${T(160, 160, 'すこししか とれない', 'tx-s')}
      ${cap('あつさに つよく する')}`,
  };
  F['jskz-magnetize'] = {
    alt: 'さいごに、でんきを いっきに コイルに ながして、つよい じしゃくの ちからを かける',
    svg: `<rect x="30" y="64" width="60" height="70" rx="6" style="fill:${C.gray}"/>${T(60, 150, 'でんきの はこ', 'tx-s')}
      <path d="M90 90h40M90 110h40" style="stroke:#5b4636;stroke-width:2.5"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<ellipse cx="${150 + i * 18}" cy="100" rx="8" ry="34" style="fill:none;stroke:${C.orange};stroke-width:4"/>`).join('')}
      <rect x="170" y="88" width="80" height="24" style="fill:#c9cfd2"/>
      <path d="M200 30l-10 20h12l-10 20" style="fill:none;stroke:${C.yellow};stroke-width:4;stroke-linejoin:round"/>
      ${T(270, 160, 'コイル', 'tx-s')}
      ${cap('さいごに いっきに じしゃくに')}`,
  };
  F['jskz-rubber'] = {
    alt: 'ゴムじしゃくは はさみで きれる。きりくちごとに きょくが できる',
    svg: `<rect x="40" y="70" width="240" height="40" rx="4" style="fill:${C.yellow}"/>
      <path d="M120 62V118M200 62V118" style="stroke:#5b4636;stroke-width:2;stroke-dasharray:4 3"/>
      ${scissors(130, 44, 1)}
      ${T(80, 140, 'N … S', 'tx-s')}${T(160, 140, 'N … S', 'tx-s')}${T(240, 140, 'N … S', 'tx-s')}
      ${cap('きっても きりくちに きょく')}`,
  };
  F['jskz-same'] = {
    alt: 'じしゃくも、おさらも、えんぴつの しんも、こなを かためて やいて つくる',
    svg: `<rect x="30" y="76" width="60" height="38" rx="5" style="fill:#3e4245"/>${T(60, 140, 'じしゃく', 'tx-s')}
      <ellipse cx="160" cy="96" rx="48" ry="16" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><ellipse cx="160" cy="92" rx="30" ry="8" style="fill:#eef1f2"/>${T(160, 140, 'おさら', 'tx-s')}
      <rect x="236" y="92" width="64" height="8" rx="3" style="fill:#4a4a4a"/>${T(268, 140, 'えんぴつの しん', 'tx-s')}
      ${cap('どれも こなを やいて つくる')}`,
  };
  F['jskz-look'] = {
    alt: 'いえの マグネットの いろと てざわりを、おさらの うらの ざらざらと くらべる',
    svg: `${fridge(26, 24, 80, 140)}<rect x="44" y="56" width="30" height="22" rx="3" style="fill:#3e4245"/>
      <ellipse cx="220" cy="100" rx="70" ry="30" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><ellipse cx="220" cy="100" rx="30" ry="12" style="fill:#e7d6c6;stroke:${C.brown};stroke-width:1.5"/>
      ${T(220, 156, 'おさらの うら', 'tx-s')}
      ${cap('いろと てざわりを くらべる')}`,
  };

  // ---------- のみこみ（jsks-） ----------
  F['magnet-swallow'] = {
    alt: 'ちいさな つよい じしゃくの たまは、くちに いれない。おもちゃばこの たかい ところに しまう',
    svg: `${grid(60, 70, 5, 2, 16, (x, y) => ball(x, y, 7))}${ng(92, 78, 34)}
      <rect x="190" y="30" width="110" height="10" style="fill:${C.brown}"/><rect x="214" y="10" width="60" height="20" rx="3" style="fill:${C.yellow}"/>${A('M244 120V50')}
      ${T(244, 140, 'たかい ところへ', 'tx-s')}
      ${cap('ちいさな じしゃくは くちに いれない')}`,
  };
  F['jsks-pinch'] = {
    alt: 'ふたつの じしゃくが、ちょうの かべを はさんで ひきあい、くっついた まま うごかなく なる',
    svg: `<path d="M40 60C120 20 200 20 280 60" style="fill:none;stroke:${C.pink};stroke-width:22;stroke-linecap:round"/>
      <path d="M40 130C120 90 200 90 280 130" style="fill:none;stroke:${C.pink};stroke-width:22;stroke-linecap:round"/>
      ${ball(160, 42, 9)}${ball(160, 108, 9)}${A('M160 54V66')}${A('M160 96V84')}
      <circle cx="160" cy="76" r="26" style="fill:none;stroke:${C.red};stroke-width:2.5;stroke-dasharray:4 3"/>
      ${T(250, 92, 'ちょうの かべ', 'tx-s')}
      ${cap('ちょうを はさんで くっつく')}`,
  };
  F['jsks-case1'] = {
    alt: '3さいの こが じしゃくの たまを 5こ のみこみ、しゅじゅつで とりだした',
    svg: `${kid(70, 40, 1.1)}${grid(160, 80, 5, 1, 20, (x, y) => ball(x, y, 8))}${T(200, 116, '5こ', 'tx')}
      ${T(200, 146, 'しゅじゅつで とりだした', 'tx-s')}
      ${cap('3さいの こが 5こ のみこんだ')}`,
  };
  F['jsks-case2'] = {
    alt: '1さい 9かげつの こが、ちょっけい 3ミリの じしゃくを 37こ のみこんで いた',
    svg: `${grid(40, 50, 10, 4, 14, (x, y, i, j) => (j * 10 + i < 37 ? ball(x, y, 5) : ''))}
      ${T(250, 72, '37こ', 'tx-b')}${T(250, 96, 'ちょっけい 3ミリ', 'tx-s')}
      ${T(160, 150, 'はじめは おなかの かぜと おもわれた', 'tx-s')}
      ${cap('1さい 9かげつの こが 37こ')}`,
  };
  F['jsks-case3'] = {
    alt: '2さいの こが のみこんだ じしゃく 7こが いの なかで つながって いて、ないしきょうで とりだした',
    svg: `<path d="M120 40q-60 20 -50 80q14 50 80 40q50 -10 40 -60q-10 -50 -70 -60z" style="fill:${C.pink}"/>
      ${grid(100, 100, 7, 1, 12, (x, y) => ball(x, y, 5))}
      <path d="M300 20Q240 30 200 70" style="fill:none;stroke:#5b4636;stroke-width:4"/>${T(270, 120, 'ないしきょう', 'tx-s')}
      ${cap('2さいの こが 7こ')}`,
  };
  F['jsks-count'] = {
    alt: '2010ねん 12がつから 2018ねん 3がつまでに、こどもが じしゃくを のみこんだ じこが 124けん',
    svg: `${grid(40, 40, 16, 8, 15, (x, y, i, j) => (j * 16 + i < 124 ? `<circle cx="${x}" cy="${y}" r="5" style="fill:${C.orange}"/>` : ''))}
      ${T(160, 168, '2010〜2018ねん', 'tx-s')}
      ${cap('124けんの しらせ')}`,
  };
  F['jsks-test'] = {
    alt: 'マグネットボールは フェライトじしゃくより とおくから ひきよせあい、はなすのに おおきな ちからが いる',
    svg: `${ball(40, 56, 10)}${A('M160 56H54')}${ball(170, 56, 10)}${T(250, 62, 'ネオジム', 'tx-s')}
      <rect x="30" y="104" width="20" height="20" style="fill:#3e4245"/>${A('M96 114H56')}<rect x="100" y="104" width="20" height="20" style="fill:#3e4245"/>${T(250, 120, 'フェライト', 'tx-s')}
      ${cap('とおくから ひきよせる')}`,
  };
  F['jsks-mouth'] = {
    alt: '3さいの こどもの くちの おおきさは やく 4センチ。それより ちいさい ものは くちに はいる',
    svg: `${face(100, 96, 2.4, { mouth: 'o' })}<circle cx="230" cy="96" r="40" style="fill:none;stroke:${C.red};stroke-width:3;stroke-dasharray:6 4"/>${T(230, 100, 'やく 4センチ', 'tx-s')}
      ${cap('これより ちいさい ものは くちに はいる')}`,
  };
  F['jsks-psc'] = {
    alt: '2023ねん 6がつから、じしゃくの あそびどうぐは くにの きじゅんに あう しるしが ないと うれない',
    svg: `<rect x="40" y="40" width="120" height="100" rx="8" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>${grid(66, 70, 4, 2, 22, (x, y) => ball(x, y, 7))}
      <path d="M210 60l40 -10 40 10v40c0 20 -20 34 -40 40c-20 -6 -40 -20 -40 -40z" style="fill:#ffffff;stroke:${C.green};stroke-width:3"/>${T(250, 96, 'しるし', 'tx')}
      ${year(100, 160, '2023ねん')}
      ${cap('きじゅんに あう しるしが いる')}`,
  };
  F['jsks-rule'] = {
    alt: 'ちいさな ぶひんを はかる つつに はいる じしゃくは、ちからを よわく する。3さいに ならない こに つかわせない ちゅういも かく',
    svg: `<path d="M60 40v100a30 10 0 0 0 60 0V40" style="fill:#eef1f2;stroke:${C.gray};stroke-width:2"/><ellipse cx="90" cy="40" rx="30" ry="10" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${ball(90, 120, 9)}${T(90, 170, 'はかる つつ', 'tx-s')}
      <rect x="170" y="50" width="130" height="90" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${T(235, 80, '3さいみまん', 'tx-s')}${T(235, 102, 'つかわせない', 'tx-s')}${T(235, 124, 'てのとどかない ところ', 'tx-s')}
      ${cap('ちからの おおきさと ちゅういがき')}`,
  };
  F['jsks-advice'] = {
    alt: 'つよい じしゃくの セットは こどもに さわらせない。みつけたら おとなに わたす。のんだかも しれないときは すぐ びょういんへ',
    svg: `${kid(70, 52, 0.95)}${ball(108, 104, 6)}${A('M120 96h50')}${adult(220, 30, 0.95)}
      ${T(160, 166, 'みつけたら おとなに', 'tx-s')}
      ${cap('みつけたら おとなに わたす')}`,
  };
  F['jsks-same'] = {
    alt: 'じしゃくは ふたつで くっつき、ボタンでんちは でんきが ながれ、すいしゅうボールは みずで ふくらむ。どれも からだの なかで かわる',
    svg: `${ball(50, 80, 8)}${ball(68, 80, 8)}${T(60, 130, 'くっつく', 'tx-s')}
      <circle cx="160" cy="80" r="18" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:2"/>${T(160, 85, '＋', 'tx')}${T(160, 130, 'でんきが ながれる', 'tx-s')}
      <circle cx="262" cy="80" r="10" style="fill:${C.pink}"/>${A('M262 96v10')}<circle cx="262" cy="80" r="26" style="fill:none;stroke:${C.pink};stroke-width:2;stroke-dasharray:4 3"/>${T(262, 130, 'ふくらむ', 'tx-s')}
      ${cap('からだの なかで かわる ものに ちゅうい')}`,
  };
  F['jsks-look'] = {
    alt: 'じしゃくの おもちゃの はこで しるしと ちゅういがきを さがし、ゆかから みあげて てが とどかないか たしかめる',
    svg: `<rect x="40" y="40" width="110" height="80" rx="6" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/><circle cx="120" cy="64" r="14" style="fill:none;stroke:${C.green};stroke-width:3"/>${T(84, 102, 'ちゅういがき', 'tx-s')}
      <rect x="190" y="50" width="110" height="8" style="fill:${C.brown}"/>${kid(230, 104, 0.7)}${A('M262 120L270 64')}
      ${cap('しるしと おきばしょを みる')}`,
  };

  // ---------- れきし（jskr-） ----------
  F['magnet-history'] = {
    alt: 'じめんの いしの じしゃくから、はがね、フェライト、ネオジムへ',
    svg: `<path d="M20 110l14 -18 22 -2 12 16 -4 22 -24 6 -18 -8z" style="fill:#4b4f52"/>${T(44, 152, 'いし', 'tx-s')}
      ${A('M76 104h14')}${ushape(122, 90, 0.7)}${T(122, 152, 'はがね', 'tx-s')}
      ${A('M154 104h14')}<rect x="178" y="88" width="44" height="32" rx="4" style="fill:#3e4245"/>${T(200, 152, 'フェライト', 'tx-s')}
      ${A('M230 104h14')}<circle cx="276" cy="104" r="14" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:1.5"/>${T(276, 152, 'ネオジム', 'tx-s')}
      ${cap('いしから、つよい じしゃくへ')}`,
  };
  F['jskr-stone'] = {
    alt: 'むかしの じしゃくは、じめんから とれる いし。ギリシャでは「ヘラクレスの いし」と よばれた',
    svg: `<path d="M90 130l20 -50 50 -10 34 32 -8 42 -54 14 -36 -12z" style="fill:#4b4f52"/>${clip(214, 82, 30)}${clip(222, 120, 60)}
      <path d="M30 156H290" style="stroke:${C.brown};stroke-width:4"/>
      ${T(160, 40, '「ヘラクレスの いし」', 'tx')}
      ${cap('はじめは じめんから とれる いし')}`,
  };
  F['jskr-china'] = {
    alt: 'ちゅうごくの むかしの ほん『りょししゅんじゅう』に、じしゃくが てつを ひきよせると かいて ある',
    svg: `${book(90, 96, 'りょししゅんじゅう', C.brown)}
      <path d="M180 110l12 -16 20 -2 10 14 -4 18 -20 4 -14 -6z" style="fill:#4b4f52"/>${A('M268 104H232')}<rect x="270" y="98" width="30" height="10" rx="2" style="fill:${IRON}"/>
      ${cap('むかしの ほんに かいて ある')}`,
  };
  F['jskr-compass'] = {
    alt: 'きで つくった さかなに じしゃくを いれて、みなみを さす「しなんぎょ」',
    svg: `<ellipse cx="160" cy="110" rx="110" ry="30" style="fill:${C.waterL}"/>
      <path d="M100 100q50 -30 100 0q-50 30 -100 0z" style="fill:${C.brown}"/><path d="M200 100l24 -14v28z" style="fill:${C.brown}"/><circle cx="118" cy="96" r="3" class="coal"/>
      ${A('M96 100H52')}${T(40, 74, 'みなみ', 'tx-s')}
      ${cap('みなみを さす さかな')}`,
  };
  F['jskr-ship'] = {
    alt: 'じしゃくの はりで ほうがくを しる らしんばんが、ふねで つかわれた',
    svg: `${waves(150)}${ship(110, 124, 1.1)}${compass(240, 80, 40, 0)}
      ${cap('ふねで ほうがくを しる')}`,
  };
  F['jskr-1269'] = {
    alt: '1269ねん、ペトルス・ペレグリヌスが じしゃくの きょくと つくりかたを ほんに かいた',
    svg: `${book(110, 92, 'じしゃくの ほん', C.purple)}${year(110, 160, '1269ねん')}
      ${mag(240, 92, 100, 30)}
      ${cap('きょくと つくりかたを かいた')}`,
  };
  F['jskr-1600'] = {
    alt: '1600ねん、ギルバートが『じしゃくについて』で、ちきゅうも おおきな じしゃくと かんがえた',
    svg: `${book(80, 86, 'じしゃくについて', C.brown)}${year(80, 160, '1600ねん')}
      ${earth(230, 90, 56)}${mag(230, 90, 22, 76, 'S', 90)}
      ${cap('ちきゅうも おおきな じしゃく')}`,
  };
  F['jskr-1820'] = {
    alt: '1820ねん、でんきを ながすと まわりの ほういじしんが うごく ことが みつかった',
    svg: `<rect x="30" y="80" width="40" height="40" rx="4" style="fill:${C.orange}"/><path d="M70 92H280M70 108H90V140H280" style="fill:none;stroke:#5b4636;stroke-width:3"/>
      ${compass(190, 70, 24, 60)}${A('M220 52a26 26 0 0 1 0 36')}
      ${year(80, 40, '1820ねん')}
      ${cap('でんきで じしゃくの ちからが できる')}`,
  };
  F['jskr-steel'] = {
    alt: 'はがねの じしゃくは ちからが よわく、だんだん よわく なる',
    svg: `${ushape(80, 70, 1)}${clip(66, 130)}${clip(94, 130)}${T(80, 170, 'はじめ', 'tx-s')}
      ${A('M140 100h40')}
      ${ushape(240, 70, 1)}${clip(262, 136, 20)}${T(214, 160, 'あとで', 'tx-s')}
      ${cap('だんだん よわく なる')}`,
  };
  F['jskr-ks'] = {
    alt: '1917ねん、ほんだ こうたろうが KSこうを つくった。それまでの じしゃくの はがねの やく 3ばいの つよさ',
    svg: `${adult(60, 30, 0.9, { shirt: C.gray })}${year(60, 166, '1917ねん')}
      ${bar(160, 70, 40, 24, C.gray, '', 'まえ')}${bar(160, 112, 120, 24, RED, '', 'KS')}
      ${T(220, 160, 'やく 3ばい', 'tx')}`,
  };
  F['jskr-ferrite'] = {
    alt: '1930ねん、かとう よごろうと たけい たけしが フェライトじしゃくを つくった',
    svg: `${adult(60, 30, 0.85, { shirt: C.green })}${adult(130, 30, 0.85, { shirt: C.blue })}${year(96, 166, '1930ねん')}
      <rect x="210" y="70" width="80" height="50" rx="6" style="fill:#3e4245"/>${T(250, 146, 'フェライト', 'tx')}`,
  };
  F['jskr-mk'] = {
    alt: '1931ねん、みしま とくしちが ニッケルと アルミニウムを まぜた MKこうを つくった。ねつや としつきで よわく なりにくい',
    svg: `${adult(60, 30, 0.9, { shirt: C.brown })}${year(60, 166, '1931ねん')}
      ${chip(166, 70, 'てつ', IRONL, 26)}${chip(226, 70, 'ニッケル', IRONL, 28)}${chip(286, 70, 'アルミ', '#e3e7e9', 26)}
      ${T(226, 130, 'よわく なりにくい', 'tx')}`,
  };
  F['jskr-smco'] = {
    alt: '1966ねん、サマリウムと コバルトの つよい じしゃくが できた。でも コバルトの ねだんが あがった',
    svg: `${year(80, 40, '1966ねん')}${chip(64, 104, 'サマリウム', '#d8d2ee', 36, 'tx-k')}${chip(146, 104, 'コバルト', '#cfe0ec', 36, 'tx-k')}
      <path d="M220 140L250 100L270 116L300 60" style="fill:none;stroke:${RED};stroke-width:3"/>${A('M290 70l10 -10')}${T(256, 160, 'ねだんが あがる', 'tx-s')}
      ${cap('つよいが ねだんが たかい')}`,
  };
  F['jskr-neo'] = {
    alt: '1982ねん、さがわ まさとが ネオジム・てつ・ほうその じしゃくを みつけた。いまで いちばん つよい',
    svg: `${adult(60, 30, 0.9, { shirt: C.blue })}${year(60, 166, '1982ねん')}
      <circle cx="220" cy="80" r="30" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:2"/>${star(256, 50, 10)}
      ${T(220, 140, 'いちばん つよい', 'tx')}`,
  };
  F['jskr-uses'] = {
    alt: 'ネオジムじしゃくは、エアコン・せんたくき・でんきじどうしゃの モーター、ふうりょくはつでん、スピーカーに つかわれる',
    svg: `<rect x="20" y="50" width="70" height="30" rx="6" style="fill:#eef1f2;stroke:${C.gray};stroke-width:2"/>${T(55, 100, 'エアコン', 'tx-s')}
      <rect x="120" y="40" width="50" height="56" rx="6" style="fill:#eef1f2;stroke:${C.gray};stroke-width:2"/><circle cx="145" cy="72" r="14" style="fill:${C.waterL};stroke:${C.gray}"/>${T(145, 112, 'せんたくき', 'tx-s')}
      <path d="M210 80h80v16h-80z" style="fill:${BLU}"/><circle cx="226" cy="98" r="8" class="coal"/><circle cx="274" cy="98" r="8" class="coal"/>${T(250, 124, 'くるま', 'tx-s')}
      <path d="M80 170V130" style="stroke:${C.gray};stroke-width:3"/><path d="M80 130l-20 -12M80 130l20 -12M80 130v22" style="stroke:${C.gray};stroke-width:3"/>${T(130, 160, 'ふうりょく', 'tx-s')}
      <path d="M200 140h12l14 -10v36l-14 -10h-12z" style="fill:${C.gray}"/>${T(260, 152, 'スピーカー', 'tx-s')}`,
  };
  F['jskr-table'] = {
    alt: 'じしゃくの ねんぴょう。1600ねん ギルバート、1917ねん KSこう、1930ねん フェライト、1931ねん MKこう、1982ねん ネオジム',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[30, 'むかし', 'いし'], [80, '1600', 'ちきゅう'], [130, '1917', 'KSこう'], [180, '1930', 'フェライト'], [230, '1931', 'MKこう'], [282, '1982', 'ネオジム']].map(([x, y, s], i) => `<circle cx="${x}" cy="100" r="6" style="fill:${i > 1 ? RED : BLU}"/>${T(x, i % 2 ? 72 : 84, y, 'tx-s')}${T(x, i % 2 ? 130 : 142, s, 'tx-s')}`).join('')}
      ${cap('どんどん つよく なった')}`,
  };
  F['jskr-same'] = {
    alt: 'たかい コバルトの かわりに てつを つかった ネオジムじしゃく、くろえんの かわりに ねんどを まぜた えんぴつの しん',
    svg: `${chip(50, 64, 'コバルト', '#cfe0ec', 30, 'tx-k')}${A('M82 64h30')}${chip(144, 64, 'てつ', IRONL, 26)}${T(240, 70, 'じしゃく', 'tx')}
      ${chip(50, 132, 'くろえん', '#cfcfcf', 30, 'tx-k')}${A('M82 132h30')}${chip(144, 132, 'ねんど', '#e3cdb5', 26, 'tx-k')}${T(240, 138, 'えんぴつ', 'tx')}
      ${cap('てに はいる ざいりょうに かえる')}`,
  };
  F['jskr-look'] = {
    alt: 'ほういじしんで きたを みつけ、くろい じしゃくと ぎんいろの じしゃくを みくらべる',
    svg: `${compass(70, 90, 40, 0)}${T(70, 156, 'きたは どっち', 'tx-s')}
      <rect x="160" y="70" width="50" height="40" rx="4" style="fill:#3e4245"/><circle cx="260" cy="90" r="16" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:1.5"/>${T(235, 156, 'どっちが あたらしい', 'tx-s')}
      ${cap('きたと じしゃくの いろを みる')}`,
  };

  // ---------- ことば（jskw-） ----------
  F['magnet-words'] = {
    alt: '「じしゃく」の「しゃく」は いし。マグネットは マグネシアの いし',
    svg: `${T(90, 70, 'じ＋しゃく', 'tx-b')}${T(90, 100, '「しゃく」＝いし', 'tx-s')}
      ${T(230, 70, 'マグネット', 'tx-b')}${T(230, 100, 'マグネシアの いし', 'tx-s')}
      <path d="M160 40V120" style="stroke:${C.gray};stroke-width:1.5;stroke-dasharray:4 4"/>
      ${cap('2つの なまえの もと')}`,
  };
  F['jskw-read'] = {
    alt: '「いし」は「せき」とも「しゃく」とも よむ。「しゃく」は むかしの よみかた',
    svg: `<path d="M40 110l14 -18 22 -2 12 16 -4 22 -24 6 -18 -8z" style="fill:#4b4f52"/>
      ${chip(150, 70, 'せき', C.pale, 28)}${chip(150, 134, 'しゃく', C.orange, 28)}${A('M96 96l24 -18')}${A('M96 108l24 18')}
      ${T(250, 70, 'いまの よみ', 'tx-s')}${T(250, 140, 'むかしの よみ', 'tx-s')}
      ${cap('「しゃく」は いしの むかしの よみ')}`,
  };
  F['jskw-jiseki'] = {
    alt: 'やさしい おかあさんが こどもを ひきよせる ように、じしゃくは てつを ひきよせる。だから「じせき（いつくしむ いし）」',
    svg: `${adult(70, 28, 0.9, { shirt: C.pink })}${kid(130, 74, 0.7)}${A('M118 110h-14')}
      <path d="M200 110l12 -16 20 -2 10 14 -4 18 -20 4 -14 -6z" style="fill:#4b4f52"/><rect x="266" y="100" width="34" height="10" rx="2" style="fill:${IRON}"/>${A('M262 105h-14')}
      ${cap('こを よせる はは、てつを よせる いし')}`,
  };
  F['jskw-meaning'] = {
    alt: '「じしゃく」は、いし・ほういじしん・てつを ひきつける もの・そうち の 4つの いみ',
    svg: `<path d="M30 80l10 -14 18 -2 10 12 -4 16 -18 4 -12 -6z" style="fill:#4b4f52"/>${T(50, 124, 'いし', 'tx-s')}
      ${compass(120, 78, 22, 0)}${T(120, 124, 'ほういじしん', 'tx-s')}
      ${mag(200, 78, 60, 22)}${T(200, 124, 'もの', 'tx-s')}
      <rect x="252" y="62" width="48" height="32" rx="4" style="fill:${IRON}"/>${[0, 1, 2, 3].map(i => `<path d="M${258 + i * 12} 58v40" style="stroke:${C.orange};stroke-width:3"/>`).join('')}${T(276, 124, 'そうち', 'tx-s')}
      ${cap('「じしゃく」の 4つの いみ')}`,
  };
  F['jskw-kyogen'] = {
    alt: 'きょうげんにも「じしゃく」という きょくが ある。ふるい だいほんでは「ぎしゃく」と かいて いる',
    svg: `${adult(90, 30, 0.95, { shirt: C.green })}
      ${book(230, 92, 'ぎしゃく', C.purple)}
      ${cap('きょうげんの「じしゃく」')}`,
  };
  F['jskw-magnesia'] = {
    alt: 'マグネットは、じしゃくの いしが とれた ギリシャの マグネシアの なまえから',
    svg: `<path d="M60 150l40 -70 30 30 30 -50 50 90z" style="fill:${C.green};opacity:.6"/><path d="M40 156H230" style="stroke:${C.brown};stroke-width:3"/>
      <path d="M120 140l10 -12 16 -2 8 10 -2 14 -16 4 -12 -6z" style="fill:#4b4f52"/>${T(140, 60, 'マグネシア', 'tx')}
      ${A('M236 110h20')}${T(286, 116, 'マグネット', 'tx-s')}
      ${cap('とちの なまえから')}`,
  };
  F['jskw-attract'] = {
    alt: '「ひとを ひきつける もの」も マグネットと いう',
    svg: `<rect x="120" y="50" width="80" height="60" rx="6" style="fill:${C.yellow}"/>${T(160, 86, 'おみせ', 'tx')}
      ${[[40, 100], [70, 140], [250, 100], [280, 140]].map(([x, y]) => face(x, y, 0.8)).join('')}${A('M64 104h44')}${A('M256 104h-44')}
      ${cap('ひとを ひきつける ものも マグネット')}`,
  };
  F['jskw-mg'] = {
    alt: 'マグネシアの なまえから、マグネシウムと マンガンの なまえも できた',
    svg: `${chip(160, 50, 'マグネシア', C.pale, 40)}${A('M136 82L96 116')}${A('M184 82L224 116')}
      ${chip(80, 140, 'マグネシウム', '#e3e7e9', 34)}${chip(240, 140, 'マンガン', '#e3e7e9', 34)}
      ${cap('おなじ なまえの なかま')}`,
  };
  F['jskw-ns'] = {
    alt: 'N は きた、S は みなみ。ほういじしんの N が きたを さす',
    svg: `${compass(160, 92, 50, 0)}${T(160, 30, 'きた（N）', 'tx')}${T(160, 168, 'みなみ（S）', 'tx')}
      ${cap('N は きた、S は みなみ')}`,
  };
  F['jskw-electric'] = {
    alt: 'ギルバートの『じしゃくについて』で、こすると ひきよせる せいしつが「エレクトリケ」と なづけられ、でんきの ことばに なった',
    svg: `${book(80, 90, 'じしゃくについて', C.brown)}${A('M138 90h20')}${chip(216, 90, 'エレクトリケ', C.pale, 44)}${T(216, 160, 'でんきの ことばの もと', 'tx-s')}
      ${cap('じしゃくの ほんから でんきの ことば')}`,
  };
  F['jskw-same'] = {
    alt: 'マグネットは マグネシア、せともの は せと、からつもの は からつ。とちの なまえが ものの なまえに',
    svg: `${chip(60, 70, 'マグネシア', C.pale, 34)}${A('M60 108v14')}${T(60, 146, 'マグネット', 'tx-s')}
      ${chip(160, 70, 'せと', C.pale, 34)}${A('M160 108v14')}${T(160, 146, 'せともの', 'tx-s')}
      ${chip(260, 70, 'からつ', C.pale, 34)}${A('M260 108v14')}${T(260, 146, 'からつもの', 'tx-s')}
      ${cap('とちの なまえが ものの なまえに')}`,
  };
  F['jskw-look'] = {
    alt: 'ほういじしんの N の はしが きたを むくか、よそうしてから たしかめる',
    svg: `${compass(100, 92, 50, 20)}${say(180, 60, 120, 40, 'N は どっち？')}
      ${cap('N が きたを むくか たしかめる')}`,
  };
})();
