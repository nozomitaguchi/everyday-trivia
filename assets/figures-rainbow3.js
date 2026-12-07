// にじ（3）：「虹」のことば（ことば）と、いろいろな虹（ひみつ）。1つの絵に1つのこと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const fill = c => `style="fill:${c}"`;
  const COLS = ['#c9634e', '#e09d62', '#e5b844', '#2e8a63', '#6a98bd', '#8f83bf'];
  const SUNC = '#e5b844';
  const P = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
  const f1 = v => Math.round(v * 10) / 10;
  const bowC = (cx, cy, r, cs, w = 4, op = 1, from = 180, to = 0) => `<g opacity="${op}">${cs.map((c, i) => {
    const rr = r - i * w;
    const [x1, y1] = P(cx, cy, rr, from), [x2, y2] = P(cx, cy, rr, to);
    return `<path d="M${f1(x1)} ${f1(y1)}A${rr} ${rr} 0 0 1 ${f1(x2)} ${f1(y2)}" style="fill:none;stroke:${c};stroke-width:${w + 0.6}"/>`;
  }).join('')}</g>`;
  const bow = (cx, cy, r, w = 4, op = 1, from = 180, to = 0) => bowC(cx, cy, r, COLS, w, op, from, to);
  const ring = (cx, cy, r, w = 4, op = 1) => `<g opacity="${op}">${COLS.map((c, i) => `<circle cx="${cx}" cy="${cy}" r="${r - i * w}" style="fill:none;stroke:${c};stroke-width:${w + 0.6}"/>`).join('')}</g>`;
  const sun = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" ${fill(SUNC)}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const [x1, y1] = P(x, y, r + 4, a), [x2, y2] = P(x, y, r + 9, a); return `<path class="ln thin s-soft" d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}"/>`; }).join('')}`;
  const moon = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" ${fill('#f6efcf')}/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>`;
  const kid = (x, y, s = 1, c = '#6a98bd') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="8" ${fill('#f2c9a5')}/><circle class="ln thin" cx="0" cy="-34" r="8"/><path d="M-9 -24h18l3 18h-24Z" ${fill(c)}/><path class="ln thin" d="M-9 -24h18l3 18h-24Z"/><path class="ln" d="M-5 -6v6M5 -6v6"/></g>`;
  const drop = (cx, cy, r) => `<circle class="glass" cx="${cx}" cy="${cy}" r="${r}"/><circle class="ln thin" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const ground = (y = 170, x1 = 10, x2 = 310) => `<path class="ln" d="M${x1} ${y}H${x2}"/>`;
  const card = (x, y, w, h, c = 'white') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const kanji = (x, y, s, size = 64) => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:#2a2924;font-weight:500">${s}</text>`;
  const ok = (x, y) => `<circle class="green" cx="${x}" cy="${y}" r="9"/><path class="ln thin" style="stroke:#fff" d="M${x - 4} ${y}l3 3 5-6"/>`;
  // 竜（へびのような体）が空にアーチ
  const dragon = (cx, cy, r) => {
    const [x1, y1] = P(cx, cy, r, 175), [x2, y2] = P(cx, cy, r, 5);
    return `<path d="M${f1(x1)} ${f1(y1)}A${r} ${r} 0 0 1 ${f1(x2)} ${f1(y2)}" style="fill:none;stroke:#2e8a63;stroke-width:12;stroke-linecap:round"/>
      <path d="M${f1(x1)} ${f1(y1)}A${r} ${r} 0 0 1 ${f1(x2)} ${f1(y2)}" style="fill:none;stroke:#e5b844;stroke-width:2;stroke-dasharray:3 6"/>
      <circle class="green" cx="${f1(x2 + 4)}" cy="${f1(y2 - 6)}" r="11"/><circle class="ln thin" cx="${f1(x2 + 4)}" cy="${f1(y2 - 6)}" r="11"/>
      <circle cx="${f1(x2 + 8)}" cy="${f1(y2 - 9)}" r="2.2" ${fill('#2a2924')}/>
      <path class="ln thin" d="M${f1(x2)} ${f1(y2 - 16)}l-6 -10M${f1(x2 + 8)} ${f1(y2 - 16)}l4 -11"/>`;
  };

  // ================= ことば =================
  F['rainbow-words'] = {
    alt: 'にじのかんじには、むしへんがついている。むかしのちゅうごくのひとは、にじをそらにかかるりゅうだとかんがえた',
    svg: `
      ${dragon(200, 170, 96)}
      ${ground(170, 90, 310)}
      ${card(14, 50, 80, 90)}${kanji(54, 118, '虹', 58)}`,
  };
  F['rbw-kanji-parts'] = {
    alt: 'にじのかんじは、むし（りゅうやへびのなかま）と、こうというおとをあらわすぶぶんからできている',
    svg: `
      ${card(20, 30, 100, 110)}${kanji(70, 110, '虹', 72)}
      <text class="tx" x="146" y="92" text-anchor="middle">=</text>
      ${card(170, 30, 60, 110, 'pale')}${kanji(200, 104, '虫', 48)}
      <text class="tx" x="246" y="92" text-anchor="middle">+</text>
      ${card(262, 30, 50, 110)}${kanji(287, 104, '工', 40)}
      ${T(200, 162, 'むし', 'tx-s')}${T(200, 178, 'りゅう・へび', 'tx-s')}
      ${T(287, 162, 'おと', 'tx-s')}${T(287, 178, 'コウ', 'tx-s')}`,
  };
  F['rbw-dragon-bow'] = {
    alt: 'むかしのちゅうごくのひとは、そらによこにかかるにじを、へびににたすがたのりゅうだとかんがえた',
    svg: `
      ${bow(160, 176, 124, 4, 0.8)}
      ${dragon(160, 176, 92)}
      ${ground(176)}
      ${T(160, 196, 'そらに かかる りゅう', 'tx-s')}`,
  };
  F['rbw-kanji-ko'] = {
    alt: 'こうのぶぶんは、さゆうにわたってそりのあるかたちで、にじのどうたいのかたちとされる',
    svg: `
      ${card(30, 30, 110, 120)}${kanji(85, 120, '工', 84)}
      ${A('M150 90H180')}
      <path d="M190 120Q250 40 310 120" style="fill:none;stroke:#6a98bd;stroke-width:8;stroke-linecap:round"/>
      ${T(250, 150, 'そりの ある どうたい', 'tx-s')}
      ${T(85, 176, 'おとは コウ', 'tx-s')}`,
  };
  F['rbw-ko-gei'] = {
    alt: 'むかしは、おすのりゅうをこう（虹）、めすのりゅうをげい（霓）とよんだ',
    svg: `
      ${card(20, 30, 130, 130)}${card(170, 30, 130, 130)}
      ${kanji(85, 108, '虹', 60)}${kanji(235, 108, '霓', 60)}
      ${T(85, 140, 'おす（コウ）', 'tx-s')}${T(235, 140, 'めす（ゲイ）', 'tx-s')}
      ${T(160, 188, 'あわせて こうげい', 'tx')}`,
  };
  F['rbw-old-names'] = {
    alt: 'ふるいほんのにじのよみかた。こじきではにし、にほんしょきではぬし、まんようしゅうのとうごくのうたではのじ',
    svg: `
      ${[['にし', 'こじき'], ['ぬし', 'にほんしょき'], ['のじ', 'まんようしゅう']].map(([s, b], i) => {
        const x = 58 + i * 102;
        return `${card(x - 46, 30, 92, 120, 'pale')}<path class="ln thin" d="M${x - 46} 50H${x + 46}"/>
          ${T(x, 104, s, 'tx-b')}${T(x, 172, b, 'tx-s')}`;
      }).join('')}
      ${T(160, 196, 'ふるい よみかた', 'tx-s')}`,
  };
  F['rbw-water-god'] = {
    alt: 'にほんでも、にじはみずのかみのあらわれとされ、みずのかみはへびのことがおおかった。にじをゆびさすなといわれた',
    svg: `
      ${bow(160, 150, 110, 3, 0.6)}
      <path d="M60 170q20 -20 40 0t40 0t40 0t40 0" style="fill:none;stroke:#2e8a63;stroke-width:9;stroke-linecap:round"/>
      <circle class="green" cx="226" cy="168" r="9"/><circle cx="229" cy="165" r="1.8" ${fill('#2a2924')}/>
      ${T(160, 196, 'みずの かみ ＝ へび', 'tx-s')}
      ${T(160, 30, 'にじを ゆびさすな', 'tx-s')}`,
  };
  F['rbw-rain-bow'] = {
    alt: 'えいごのレインボーは、あめ（レイン）とゆみ（ボウ）をあわせたことば',
    svg: `
      ${card(16, 30, 84, 110)}${[0, 1, 2, 3, 4].map(i => `<path class="ln thin s-blue" d="M${34 + i * 12} ${60 + (i % 2) * 10}l-4 20"/>`).join('')}
      ${T(58, 126, 'レイン', 'tx')}${T(58, 160, 'あめ', 'tx-s')}
      <text class="tx" x="116" y="92" text-anchor="middle">+</text>
      ${card(132, 30, 84, 110)}<path d="M150 112Q174 46 198 112" style="fill:none;stroke:#b0835a;stroke-width:4"/><path class="ln thin" d="M150 112H198"/>
      ${T(174, 126, 'ボウ', 'tx')}${T(174, 160, 'ゆみ', 'tx-s')}
      <text class="tx" x="232" y="92" text-anchor="middle">=</text>
      ${bow(276, 110, 36, 3)}${T(276, 126, 'レインボー', 'tx-s')}`,
  };
  const names7 = ['せき', 'とう', 'おう', 'りょく', 'せい', 'らん', 'し'];
  const cols7 = ['#c9634e', '#e09d62', '#e5b844', '#2e8a63', '#6a98bd', '#4a5e9c', '#8f83bf'];
  F['rbw-seven-names'] = {
    alt: 'いまのにほんでは、あか・だいだい・き・みどり・あお・あい・むらさきの7しょくとかんがえることがおおい',
    svg: `
      ${cols7.map((c, i) => `<rect x="${22 + i * 40}" y="50" width="38" height="70" rx="4" ${fill(c)}/>${T(41 + i * 40, 142, names7[i], 'tx-s')}`).join('')}
      ${T(160, 36, 'いまの にほんの 7しょく', 'tx')}
      ${T(160, 180, 'きしょうちょうは「7しょく（6しょく）」', 'tx-s')}`,
  };
  F['rbw-newton-music'] = {
    alt: 'ニュートンは、いろのおびのはばをおんがくのおんかいとむすびつけるために7しょくにした。じぶんでは、いろがかぞえきれないことをしっていた',
    svg: `
      ${cols7.map((c, i) => `<rect x="${30 + i * 38}" y="40" width="36" height="40" ${fill(c)}/>`).join('')}
      <path class="ln thin" d="M30 112H296M30 120H296M30 128H296M30 136H296M30 144H296"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<ellipse cx="${48 + i * 38}" cy="${140 - i * 4}" rx="6" ry="4.5" ${fill('#2a2924')}/><path class="ln thin" d="M${54 + i * 38} ${140 - i * 4}v-22"/>`).join('')}
      ${T(160, 26, 'ニュートン 1704ねん', 'tx-s')}
      ${T(160, 170, 'おとの かいだんに あわせて 7つ', 'tx-s')}`,
  };
  F['rbw-count-japan'] = {
    alt: 'にほんでは、えどのなかごろのほんでは4しょく、えどのおわりごろのほんでは5しょく、むかしのおきなわでは2しょくとされた',
    svg: `
      ${[['えどの なかごろ', 4], ['えどの おわりごろ', 5], ['むかしの おきなわ', 2]].map(([s, n], i) => {
        const y = 30 + i * 54;
        const cs = n === 2 ? ['#c9634e', '#33322e'] : Array(n).fill('#f0e2b0');
        return `${T(110, y + 24, s, 'tx-s', 'end')}${cs.map((c, k) => `<rect x="${122 + k * 26}" y="${y + 8}" width="24" height="26" rx="3" ${fill(c)}/><rect class="ln thin" x="${122 + k * 26}" y="${y + 8}" width="24" height="26" rx="3"/>`).join('')}${T(300, y + 26, `${n}しょく`, 'tx', 'end')}`;
      }).join('')}`,
  };
  F['rbw-count-world'] = {
    alt: 'いまのがいこくでは、アメリカとイギリスはあいをのぞいた6しょく、ドイツとロシアはだいだいとあいをのぞいた5しょくとかぞえる',
    svg: `
      ${[['にほん', cols7], ['アメリカ・イギリス', cols7.filter((_, i) => i !== 5)], ['ドイツ・ロシア', cols7.filter((_, i) => i !== 5 && i !== 1)]].map(([s, cs], i) => {
        const y = 24 + i * 56;
        return `${T(20, y + 10, s, 'tx-s', 'start')}${cs.map((c, k) => `<rect x="${20 + k * 30}" y="${y + 18}" width="28" height="24" rx="3" ${fill(c)}/>`).join('')}${T(300, y + 36, `${cs.length}しょく`, 'tx', 'end')}`;
      }).join('')}`,
  };
  F['rbw-look-count'] = {
    alt: 'にじがでたら、かぞくそれぞれが、なんしょくにみえるかをさきにいわずにかぞえて、みせあう。たいようはみない',
    box: '0 0 320 220',
    svg: `
      ${ground(170)}
      ${bow(160, 170, 110, 4)}
      ${kid(110, 170, 1)}${kid(160, 170, 0.8, '#e09d62')}${kid(210, 170, 1.1, '#2e8a63')}
      ${[['5？', 110], ['6？', 160], ['7？', 210]].map(([s, x]) => `<rect class="white" x="${x - 16}" y="84" width="32" height="22" rx="6"/><rect class="ln thin" x="${x - 16}" y="84" width="32" height="22" rx="6"/>${T(x, 100, s, 'tx')}`).join('')}
      ${T(160, 194, 'なんしょくに みえる？', 'tx')}
      ${T(160, 212, 'おひさまは みない', 'tx-s')}`,
  };

  // ================= いろいろな虹 =================
  const WHITE = ['#efe9dc', '#efe9dc', '#efe9dc', '#efe9dc', '#efe9dc', '#efe9dc'];
  const fogCols = ['#e8b4a6', '#f3eee2', '#f3eee2', '#f3eee2', '#f3eee2', '#b7cde0'];
  const fogBg = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${fill('#c9cdd0')}/>`;
  F['rainbow-kinds'] = {
    alt: 'にじにはいろいろある。ふつうのにじ、しろいにじ、つきのにじ、あかいにじ',
    svg: `
      ${[0, 1, 2, 3].map(i => {
        const x = 12 + (i % 2) * 152, y = 10 + Math.floor(i / 2) * 94;
        const bg = ['#fbf3da', '#c9cdd0', '#3a4152', '#f2d3b5'][i];
        const cs = [COLS, fogCols, COLS, ['#c9634e', '#d77a5c', '#e09d62', '#e0a77a', '#d9b48f', '#d9b48f']][i];
        return `<clipPath id="rbwk${i}"><rect x="${x}" y="${y}" width="144" height="86" rx="8"/></clipPath>
          <g clip-path="url(#rbwk${i})"><rect x="${x}" y="${y}" width="144" height="86" ${fill(bg)}/>${bowC(x + 72, y + 86, 62, cs, i === 1 ? 6 : 3.4, i === 2 ? 0.55 : 1)}${i === 2 ? moon(x + 20, y + 20, 8) : ''}</g>
          <rect class="ln thin" x="${x}" y="${y}" width="144" height="86" rx="8"/>`;
      }).join('')}`,
  };
  F['rbw-kinds-table'] = {
    alt: 'みずのつぶのおおきさと、ひかりのもとで、にじがかわる。ふつうのにじ、しろいにじ、つきのにじ、あかいにじ、みずうみのうえのにじ',
    box: '0 0 320 230',
    svg: `
      ${[['ふつう', COLS, '#fbf3da', ''], ['しろい', fogCols, '#c9cdd0', 'きり'], ['つき', COLS, '#3a4152', 'よる'], ['あかい', ['#c9634e', '#d77a5c', '#e09d62', '#e0a77a', '#d9b48f', '#d9b48f'], '#f2d3b5', 'ゆうがた'], ['みずうみ', COLS, '#e6f0f3', '']].map(([s, cs, bg, sub], i) => {
        const x = 8 + (i % 3) * 104, y = 8 + Math.floor(i / 3) * 112;
        return `<clipPath id="rbwkt${i}"><rect x="${x}" y="${y}" width="96" height="70" rx="8"/></clipPath>
          <g clip-path="url(#rbwkt${i})"><rect x="${x}" y="${y}" width="96" height="70" ${fill(bg)}/>${bowC(x + 48, y + 70, 42, cs, s === 'しろい' ? 4.4 : 2.6, s === 'つき' ? 0.55 : 1)}${s === 'みずうみ' ? `<rect x="${x}" y="${y + 52}" width="96" height="18" ${fill('#9cc3dc')}/>${bowC(x + 30, y + 52, 46, COLS, 2.2, 0.7, 180, 60)}` : ''}${s === 'つき' ? moon(x + 16, y + 16, 7) : ''}</g>
          <rect class="ln thin" x="${x}" y="${y}" width="96" height="70" rx="8"/>
          ${T(x + 48, y + 88, s, 'tx-s')}${sub ? T(x + 48, y + 102, sub, 'tx-s') : ''}`;
      }).join('')}`,
  };
  F['rbw-drop-size'] = {
    alt: 'みずのつぶのおおきさで、どのいろがでるかと、いろのおびのはばがきまる。どのばあいも、むらさきがうちがわ、あかがそとがわ',
    svg: `
      ${[0, 1, 2].map(i => {
        const x = 56 + i * 104, r = [8, 4, 1.6][i];
        const cs = [COLS, ['#d98c7c', '#e8b98c', '#ecd38a', '#8fbaa4', '#a8c3d9', '#b8b0d8'], fogCols][i];
        return `${drop(x, 36, r)}
          <clipPath id="rbwds${i}"><rect x="${x - 50}" y="60" width="100" height="80"/></clipPath>
          <g clip-path="url(#rbwds${i})">${bowC(x, 140, 46, cs, [3, 4.2, 6][i])}</g>
          <path class="ln thin" d="M${x - 50} 140H${x + 50}"/>
          ${T(x, 162, ['おおきい', 'ちいさめ', 'とても ちいさい'][i], 'tx-s')}`;
      }).join('')}
      ${T(160, 192, 'つぶで いろと はばが かわる', 'tx-s')}`,
  };
  F['rbw-big-small'] = {
    alt: 'ちょっけいすうミリのおおきなあめつぶは、はばがせまくいろのこいにじ。ちいさいつぶほど、はばがひろくいろのうすいにじになる',
    svg: `
      ${card(16, 20, 136, 140)}${card(168, 20, 136, 140)}
      <clipPath id="rbwbs1"><rect x="16" y="20" width="136" height="110"/></clipPath><clipPath id="rbwbs2"><rect x="168" y="20" width="136" height="110"/></clipPath>
      <g clip-path="url(#rbwbs1)">${bow(84, 130, 60, 2.6)}</g>
      <g clip-path="url(#rbwbs2)">${bowC(236, 130, 64, ['#e3a397', '#ecc39c', '#efdca0', '#a6c9b4', '#b8cfe0', '#c8c1e2'], 5)}</g>
      <path class="ln thin" d="M16 130H152M168 130H304"/>
      ${T(84, 148, 'せまくて こい', 'tx-s')}${T(236, 148, 'ひろくて うすい', 'tx-s')}
      ${T(84, 184, 'おおきい あめつぶ', 'tx-s')}${T(236, 184, 'ちいさい つぶ', 'tx-s')}`,
  };
  F['rbw-fog-drops'] = {
    alt: 'きりのつぶは、あめつぶの10ぶんの1から1000ぶんの1ほどのおおきさで、ほとんどいつもちょっけい0.1ミリよりちいさい',
    svg: `
      ${drop(90, 96, 50)}
      ${T(90, 172, 'あめつぶ', 'tx-s')}
      ${[[220, 96, 5], [244, 80, 3], [254, 108, 2], [270, 92, 1.5], [232, 116, 2.5]].map(([x, y, r]) => drop(x, y, r)).join('')}
      ${T(244, 140, 'きりの つぶ', 'tx-s')}${T(244, 156, '0.1ミリより ちいさい', 'tx-s')}
      ${T(160, 194, 'あめつぶの 10ぶんの1〜1000ぶんの1', 'tx-s')}`,
  };
  F['rbw-fogbow'] = {
    alt: 'きりのにじはしろいおびで、そとがわにうすくほそいあか、うちがわにうすくほそいあおがつくことがおおい。ふつうのにじよりはばがひろい',
    svg: `
      ${fogBg(10, 10, 300, 166)}
      ${bowC(160, 176, 120, fogCols, 7)}
      ${ground(176)}
      ${T(300, 30, 'そとは うすい あか', 'tx-k', 'end')}
      ${T(160, 160, 'うちは うすい あお', 'tx-k')}
      ${T(160, 196, 'しろくて はばが ひろい', 'tx-s')}`,
  };
  F['rbw-fogbow-morning'] = {
    alt: 'たいようがひくいあさやゆうがたに、きりがはれていくときに、しろいにじがみられることがある',
    svg: `
      ${sun(30, 120, 11)}
      ${fogBg(80, 30, 230, 140)}
      ${bowC(196, 170, 96, fogCols, 6)}
      ${ground(170)}
      ${kid(60, 170, 0.9)}
      ${T(196, 194, 'あさ、きりが はれていく とき', 'tx-s')}`,
  };
  F['rbw-moonbow'] = {
    alt: 'つきがあかるくてちへいせんにちかいと、つきのひかりでもよるのにじができる。まんなかはつきのはんたいのてん',
    svg: `
      <rect x="10" y="10" width="300" height="166" rx="6" ${fill('#3a4152')}/>
      ${moon(34, 140, 12)}
      <clipPath id="rbwmb"><rect x="10" y="10" width="300" height="166"/></clipPath>
      <g clip-path="url(#rbwmb)">${bowC(196, 176, 100, WHITE, 3.5, 0.75)}</g>
      ${[[90, 40], [150, 30], [260, 26], [290, 60], [120, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" ${fill('#f6f3ec')}/>`).join('')}
      ${ground(176)}
      ${T(196, 196, 'つきの ひかりの にじ', 'tx-s')}`,
  };
  F['rbw-moonbow-eye'] = {
    alt: 'つきのにじは、ひかりがよわくて、めのなかでいろをかんじるさいぼうがはたらかないので、しろっぽくみえる。ながいじかんシャッターをあけたしゃしんにはいろがうつる',
    svg: `
      ${[0, 1].map(i => {
        const x = 16 + i * 152;
        return `<rect x="${x}" y="20" width="136" height="110" rx="8" ${fill('#3a4152')}/>
          <clipPath id="rbwme${i}"><rect x="${x}" y="20" width="136" height="110" rx="8"/></clipPath>
          <g clip-path="url(#rbwme${i})">${bowC(x + 68, 130, 58, i ? COLS : WHITE, 3.4, i ? 0.8 : 0.75)}</g>
          <rect class="ln thin" x="${x}" y="20" width="136" height="110" rx="8"/>`;
      }).join('')}
      <ellipse class="white" cx="84" cy="156" rx="14" ry="9"/><ellipse class="ln thin" cx="84" cy="156" rx="14" ry="9"/><circle class="coal" cx="84" cy="156" r="4.5"/>
      <rect class="gray" x="220" y="146" width="32" height="22" rx="4"/><rect class="ln thin" x="220" y="146" width="32" height="22" rx="4"/><circle class="coal" cx="236" cy="157" r="6"/>
      ${T(84, 188, 'めで みると しろい', 'tx-s')}${T(236, 188, 'しゃしんには いろ', 'tx-s')}`,
  };
  F['rbw-moonbow-when'] = {
    alt: 'つきのにじのじょうけん。まんげつにちかい、つきがひくい、よぞらがくらい、まえにあめつぶ',
    svg: `
      ${[['まんげつに ちかい', moon(0, 0, 11)], ['つきが ひくい', `<path class="ln thin" d="M-16 10H16"/>${moon(-4, 2, 7)}`], ['そらが くらい', `<rect x="-14" y="-12" width="28" height="24" rx="4" ${fill('#3a4152')}/>`], ['まえに あめつぶ', `${drop(-6, -2, 5)}${drop(6, 6, 4)}`]].map(([s, ic], i) => {
        const x = 110, y = 28 + i * 40;
        return `<g transform="translate(${x} ${y})">${ic}</g>${ok(x - 30, y)}${T(x + 22, y + 5, s, 'tx-s', 'start')}`;
      }).join('')}
      ${T(160, 192, 'つきは 42どより ひくい', 'tx-s')}`,
  };
  F['rbw-red-bow'] = {
    alt: 'たいようがちへいせんにちかいとき、ひかりはくうきのなかをながくとおってあかっぽくなる。そのひかりでにじができるとあかいにじになる',
    svg: `
      <rect x="10" y="10" width="300" height="160" rx="6" ${fill('#f2d3b5')}/>
      <circle cx="30" cy="160" r="14" ${fill('#e09d62')}/>
      ${bowC(196, 170, 100, ['#c9634e', '#d77a5c', '#e09d62', '#e0a77a', '#d9b48f', '#d9b48f'], 4)}
      ${ground(170)}
      ${T(40, 132, 'ひくい たいよう', 'tx-k', 'start')}
      ${T(196, 194, 'あかばかりが めだつ', 'tx-s')}`,
  };
  F['rbw-reflection-bow'] = {
    alt: 'しずかなみずうみのみずめんではねかえったひのひかりが、もうひとつのひかりのもとになり、ふつうのにじよりきゅうなアーチのはんしゃこうができる。ちへいせんのところでふつうのにじとつながる',
    svg: `
      <rect x="10" y="140" width="300" height="50" ${fill('#9cc3dc')}/>
      <clipPath id="rbwrb"><rect x="10" y="0" width="300" height="140"/></clipPath>
      <g clip-path="url(#rbwrb)">${bow(160, 172, 100, 3.4)}<g opacity=".55">${COLS.map((c, i) => { const rr = 100 - i * 3; const dx = f1(Math.sqrt(rr * rr - 32 * 32)); return `<path d="M${f1(160 - dx)} 140A${rr} ${rr} 0 1 1 ${f1(160 + dx)} 140" style="fill:none;stroke:${c};stroke-width:3.6"/>`; }).join('')}</g></g>
      ${ground(140)}
      ${T(160, 124, 'ふつうの にじ', 'tx-s')}
      ${A('M58 22L84 40')}${T(14, 18, 'きゅうな アーチ', 'tx-s', 'start')}
      ${T(160, 172, 'みずめんで はねかえった ひかり', 'tx-k')}`,
  };
  F['rbw-reflected-bow'] = {
    alt: 'みずめんにさかさまのにじがみえることがある。これはかがみのぞうではなく、そらのにじとはべつのあめつぶがつくっている',
    svg: `
      <rect x="10" y="110" width="300" height="80" ${fill('#9cc3dc')}/>
      <clipPath id="rbwrd1"><rect x="10" y="10" width="300" height="100"/></clipPath><clipPath id="rbwrd2"><rect x="10" y="110" width="300" height="80"/></clipPath>
      <g clip-path="url(#rbwrd1)">${bow(160, 110, 90, 3.4)}</g>
      <g clip-path="url(#rbwrd2)"><g opacity=".55">${COLS.map((c, i) => { const rr = 90 - i * 3.4; return `<path d="M${f1(160 - rr)} 110A${rr} ${rr} 0 0 0 ${f1(160 + rr)} 110" style="fill:none;stroke:${c};stroke-width:4"/>`; }).join('')}</g></g>
      ${ground(110)}
      ${T(300, 26, 'そらの にじ', 'tx-s', 'end')}
      ${T(14, 26, 'みずの なかの にじは', 'tx-s', 'start')}${T(14, 42, 'べつの あめつぶから', 'tx-s', 'start')}`,
  };
  F['rbw-third-bow'] = {
    alt: 'あめつぶのなかで3かいはねかえったひかりは、たいようのあるがわ、たいようからやく40どのところににじをつくる',
    svg: `
      ${sun(160, 104, 14)}
      <circle cx="160" cy="104" r="66" style="fill:none;stroke:#e09d62;stroke-width:5;opacity:.45"/>
      <circle cx="160" cy="104" r="60" style="fill:none;stroke:#6a98bd;stroke-width:3;opacity:.35"/>
      <path class="ln thin dash" d="M160 104L206 58"/>
      ${T(232, 70, 'やく 40ど', 'tx-s', 'start')}
      ${T(160, 20, 'たいようの まわりの 3ばんめ', 'tx-s')}
      ${T(160, 194, '2011ねんに はじめて しゃしんに', 'tx-s')}`,
  };
  F['rbw-full-circle'] = {
    alt: 'ひこうきのようなたかいところからは、にじがまるごとのわにみえることがある',
    svg: `
      ${ring(160, 112, 70, 4)}
      <path d="M0 0h20l18 -10h12l-10 12h26l8 -6h6l-4 10l4 10h-6l-8 -6h-26l10 12h-12l-18 -10h-20Z" transform="translate(40 30)" class="white"/>
      <path class="ln thin" d="M0 0h20l18 -10h12l-10 12h26l8 -6h6l-4 10l4 10h-6l-8 -6h-26l10 12h-12l-18 -10h-20Z" transform="translate(40 30)"/>
      ${T(160, 116, 'まるごとの わ', 'tx-s')}
      ${T(160, 200, 'たかい ところから みると', 'tx-s')}`,
  };
  F['rbw-look-kinds'] = {
    alt: 'きりのあさや、ゆうがたのあめあがりに、たいようをせなかにしてまえのそらをみる。しろいアーチがないか、はばがひろいかをたしかめる。たいようはみない',
    box: '0 0 320 220',
    svg: `
      ${sun(28, 110, 11)}${T(28, 142, 'みない', 'tx-s')}
      ${fogBg(90, 20, 220, 150)}
      ${bowC(206, 170, 100, fogCols, 6)}
      ${ground(170)}
      ${kid(70, 170, 1)}
      ${T(206, 194, 'しろい？ はばが ひろい？', 'tx')}
      ${T(206, 212, 'あんぜんな ばしょから みる', 'tx-s')}`,
  };
})();
