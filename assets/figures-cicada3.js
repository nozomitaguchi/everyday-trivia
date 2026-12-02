// セミのぬけがら（かたち）：羽化の6つの段、夜のわけ、白い糸、オスとメス、種類の見分け、ぬけがら調べ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const ln = (d, cls = 'ln thin') => `<path class="${cls}" d="${d}"/>`;
  const C = { body: '#3d3a30', belly: '#6b5f45', wing: '#e6f0f3', vein: '#5f6b66', brownw: '#a07a52', bark: '#9a7652', bark2: '#7d5d3f', soil: '#b08c62', soil2: '#8f6d48', root: '#d9bf8f', leaf: '#5e9b6e', sky: '#cde2e8', night: '#3b4a6b', air: '#dceef4', muscle: '#d07a68', sap: '#6a98bd' };
  const fill = c => `style="fill:${c}"`;

  // a cicada seen from the side, facing left; (x, y) = middle of the body. wing: 'clear' or 'brown'
  const cicada = (x, y, s = 1, flip = false, wing = 'clear') => {
    const wf = wing === 'brown' ? `fill:${C.brownw};fill-opacity:.92` : `fill:${C.wing};fill-opacity:.85`;
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
      <path d="M-14 8l-6 12M-6 9l-2 13M2 9l6 12" style="fill:none;stroke:${C.body};stroke-width:1.6;stroke-linecap:round"/>
      <ellipse cx="14" cy="2" rx="22" ry="9" ${fill(C.body)}/>
      <path d="M2 -5v14M10 -6v16M18 -6v16M26 -4v12" style="stroke:${C.belly};stroke-width:1.2"/>
      <ellipse cx="-12" cy="-1" rx="12" ry="11" ${fill(C.body)}/>
      <path d="M-30 -4c-4 4-4 10 2 12l4-2" ${fill(C.body)}/>
      <ellipse cx="-27" cy="1" rx="7" ry="8" ${fill(C.body)}/>
      <circle cx="-29" cy="-4" r="3.6" style="fill:#c9b98a;stroke:#2a281f;stroke-width:1"/>
      <path d="M-26 8l10 7" style="stroke:${C.body};stroke-width:2;stroke-linecap:round"/>
      <path d="M-14 -10C10 -24 50 -20 62 -6C46 2 14 2 -12 -3Z" style="${wf};stroke:${C.vein};stroke-width:1.1"/>
      <path d="M-8 -8C14 -14 38 -14 56 -7M6 -12l4 8M24 -15l2 10M40 -14l0 9" style="fill:none;stroke:${C.vein};stroke-width:.8"/>
    </g>`;
  };
  // a cicada on a trunk seen from above, head up; (x, y) = middle
  const cicadaTop = (x, y, s = 1, wing = 'clear') => {
    const wf = wing === 'brown' ? `fill:${C.brownw};fill-opacity:.92` : `fill:${C.wing};fill-opacity:.85`;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="8" rx="9" ry="20" ${fill(C.body)}/>
      <path d="M-2 -10C-16 0 -18 30 -9 46C-4 38 -2 18 -1 -6Z" style="${wf};stroke:${C.vein};stroke-width:1"/>
      <path d="M2 -10C16 0 18 30 9 46C4 38 2 18 1 -6Z" style="${wf};stroke:${C.vein};stroke-width:1"/>
      <ellipse cx="0" cy="-14" rx="11" ry="9" ${fill(C.body)}/>
      <ellipse cx="0" cy="-25" rx="12" ry="5" ${fill(C.body)}/>
      <circle cx="-12" cy="-25" r="4" style="fill:#c9b98a;stroke:#2a281f;stroke-width:1"/><circle cx="12" cy="-25" r="4" style="fill:#c9b98a;stroke:#2a281f;stroke-width:1"/>
      <path d="M-8 -12l-12 -6M8 -12l12 -6M-8 -4l-13 4M8 -4l13 4" style="stroke:${C.body};stroke-width:1.6;stroke-linecap:round"/>
    </g>`;
  };
  // a cicada larva (nymph), side view facing left; (x, y) = middle
  const larva = (x, y, s = 1, flip = false, c = '#a8794a') => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
      <path d="M-10 8l-8 8M-2 9l-3 10M6 9l5 9" style="fill:none;stroke:#6e4c2c;stroke-width:2;stroke-linecap:round"/>
      <path d="M-8 9l-12 2l-4 -4" style="fill:none;stroke:#6e4c2c;stroke-width:2.6;stroke-linecap:round"/>
      <ellipse cx="10" cy="2" rx="16" ry="9" ${fill(c)}/>
      <path d="M4 -6v15M11 -7v17M18 -5v14" style="stroke:#7a5532;stroke-width:1"/>
      <ellipse cx="-8" cy="0" rx="11" ry="9" ${fill(c)}/>
      <ellipse cx="-20" cy="2" rx="6" ry="7" ${fill(c)}/>
      <circle cx="-21" cy="-1" r="2.2" style="fill:#3d2b1a"/>
    </g>`;
  const note = (x, y, s = 1, c = '#e09d62') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="5" ry="4" transform="rotate(-20)" style="fill:${c}"/><path d="M4 -1v-16l7 4" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round"/></g>`;
  const waves = (x, y, n = 3, dir = 1, c = '#e09d62') => Array.from({ length: n }, (_, i) => {
    const r = 8 + i * 7;
    return `<path d="M${x + dir * r * 0.5} ${y - r}q${dir * r * 0.9} ${r} 0 ${2 * r}" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round"/>`;
  }).join('');
  const trunk = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${fill(C.bark)}/><path d="M${x + w * 0.3} ${y + 8}v${h * 0.3}M${x + w * 0.7} ${y + h * 0.4}v${h * 0.35}M${x + w * 0.5} ${y + h * 0.15}v${h * 0.2}" style="stroke:${C.bark2};stroke-width:2;stroke-linecap:round"/>`;
  const crown = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" ${fill(C.leaf)}/><circle cx="${x - r * 0.7}" cy="${y + r * 0.3}" r="${r * 0.7}" ${fill(C.leaf)}/><circle cx="${x + r * 0.7}" cy="${y + r * 0.3}" r="${r * 0.7}" ${fill(C.leaf)}/>`;
  const sun = (x, y, r = 11) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return `<path d="M${(x + c * (r + 3)).toFixed(1)} ${(y + s * (r + 3)).toFixed(1)}L${(x + c * (r + 8)).toFixed(1)} ${(y + s * (r + 8)).toFixed(1)}" style="stroke:#e5b844;stroke-width:2;stroke-linecap:round"/>`; }).join('')}`;
  const moon = (x, y, r = 10) => `<path d="M${x} ${y - r}a${r} ${r} 0 1 0 ${r * 0.9} ${r * 1.4}a${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.9} ${-r * 1.4}Z" style="fill:#f0e2b0"/>`;
  const kid = (x, y, s = 1, shirt = 'yellow', hair = 'short') => `<g transform="translate(${x} ${y}) scale(${s})">
    ${hair === 'pony' ? `<path d="M12 -70c10 2 12 12 8 20" style="fill:none;stroke:#3a2e24;stroke-width:5;stroke-linecap:round"/>` : ''}
    <circle class="pale" cx="0" cy="-62" r="16"/><path d="M-16 -64c2 -14 30 -14 32 0c-6 -6 -24 -8 -32 0Z" style="fill:#3a2e24"/><circle class="ln thin" cx="0" cy="-62" r="16"/>
    <path class="ln thin" d="M-6 -60h1M5 -60h1M-4 -54c3 2 5 2 8 0"/>
    <path class="${shirt}" d="M-18 -44h36l6 44h-48Z"/><path class="ln thin" d="M-18 -44h36l6 44h-48Z"/></g>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r / 2} ${y}l${r / 3} ${r / 3}l${r / 1.6} ${-r / 1.6}" style="fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round"/>`;
  const no = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l${-r / 1.2} ${r / 1.2}" style="stroke:#fff;stroke-width:2.4;stroke-linecap:round"/>`;
  const ground = (y, w = 320, h = 60) => `<rect x="0" y="${y}" width="${w}" height="${h}" ${fill(C.soil)}/>${[30, 90, 150, 210, 270].map((gx, i) => `<circle cx="${gx}" cy="${y + 14 + (i % 2) * 22}" r="2.2" ${fill(C.soil2)}/>`).join('')}`;

  const SH = '#c4955c';
  // a cast skin clinging head-up to a trunk, seen from the side; (x, y) = middle. split: show the opened back
  const shell = (x, y, s = 1, c = SH, split = true, mud = false) => `<g transform="translate(${x} ${y}) rotate(90) scale(${s})">
      ${larva(0, 0, 1, false, c)}
      ${split ? `<path d="M-14 -8C-6 -14 6 -14 14 -10" style="fill:none;stroke:#6e4c2c;stroke-width:2.2"/><path d="M-12 -9C-4 -4 6 -4 12 -9" style="fill:#5c4630"/>` : ''}
      ${mud ? `<path d="M-8 -6c6 -2 10 4 16 0M2 6c6 2 10 -2 14 2M-22 0c2 4 6 4 8 2" style="fill:none;stroke:#6b5333;stroke-width:3;stroke-linecap:round"/>` : ''}
    </g>`;
  const pale = '#eef2df';
  // a just-emerged adult, soft and pale; the shell below; stage 1..5
  const stage = (st) => {
    const sh = shell(160, 120, 1.6, SH, st > 0);
    let a = '';
    if (st === 1) a = `<ellipse cx="178" cy="112" rx="8" ry="15" style="fill:${pale};stroke:#a8b98a;stroke-width:1"/>`;
    if (st === 2) a = `<g transform="rotate(-40 178 100)"><ellipse cx="178" cy="124" rx="11" ry="24" style="fill:${pale};stroke:#a8b98a;stroke-width:1"/><circle cx="178" cy="150" r="7" style="fill:#c9b98a"/></g>`;
    if (st === 3) a = `<ellipse cx="160" cy="62" rx="12" ry="24" style="fill:${pale};stroke:#a8b98a;stroke-width:1"/><circle cx="160" cy="38" r="7" style="fill:#c9b98a"/>
      <path d="M150 60c-8 6 -10 16 -6 24M170 60c8 6 10 16 6 24" style="fill:none;stroke:#a8b98a;stroke-width:2"/>`;
    if (st === 4) a = `<path d="M150 50C120 60 118 110 134 130C142 110 148 80 154 56Z" style="fill:${C.wing};stroke:#a8b98a;stroke-width:1.2"/><path d="M170 50C200 60 202 110 186 130C178 110 172 80 166 56Z" style="fill:${C.wing};stroke:#a8b98a;stroke-width:1.2"/>
      <ellipse cx="160" cy="62" rx="12" ry="24" style="fill:${pale};stroke:#a8b98a;stroke-width:1"/><circle cx="160" cy="38" r="7" style="fill:#c9b98a"/>`;
    return sh + a;
  };
  const step = (n, st, label, label2) => ({
    alt: `うか ${n}：${label}${label2 || ''}`,
    box: '0 0 320 200',
    svg: `${trunk(110, 0, 100, 200)}${stage(st)}
      <circle cx="30" cy="30" r="18" class="yellow"/>${T(30, 36, String(n), 'tx-b')}
      ${T(262, 90, label, 'tx')}${label2 ? T(262, 108, label2, 'tx') : ''}`,
  });

  // ---------- いちばん上 ----------
  F['cicada-shell'] = {
    alt: 'きの みきに セミの ぬけがらが しがみついて いる。せなかが われて いて、なかに しろい いとが ある',
    box: '0 0 320 210',
    svg: `${trunk(100, 0, 120, 210)}
      ${shell(160, 100, 2.2)}
      ${T(270, 50, 'せなかの', 'tx')}${T(270, 66, 'われめ', 'tx')}${A('M246 66L184 74')}
      ${T(50, 160, 'あし', 'tx')}${A('M66 156L130 130')}
      ${T(270, 170, 'ぬけがら', 'tx-b')}`,
  };

  F['cx-climb'] = {
    alt: 'ゆうがた 6じごろから ようちゅうが うごきだし、きの みきや えだ、いしがきを のぼって、うかする ばしょを さがす',
    box: '0 0 320 210',
    svg: `<rect x="0" y="0" width="320" height="160" ${fill(C.night)}/>${moon(280, 30)}
      ${trunk(150, 0, 60, 160)}${ground(160, 320, 50)}
      <ellipse cx="80" cy="162" rx="10" ry="4" style="fill:#5c4630"/>
      ${A('M90 150C110 140 130 136 148 128')}
      <g transform="rotate(90 180 100)">${larva(180, 100, 0.7, false, SH)}</g>
      ${A('M180 76V40')}
      ${T(70, 40, 'ゆうがた 6じごろ', 'tx-w')}
      ${T(70, 190, 'つちから でる', 'tx-k')}
      ${T(260, 110, 'のぼる', 'tx-w')}`,
  };

  F['cx-time'] = {
    alt: 'うかを はじめてから おわるまで 2〜3じかん。この 1かいの だっぴで、ようちゅうから はねの ある せいちゅうに かわる',
    box: '0 0 320 160',
    svg: `${shell(60, 70, 1)}${A('M100 70H210')}${cicada(256, 70, 0.8)}
      ${T(155, 56, '2〜3じかん', 'tx-b')}
      ${T(60, 130, 'ようちゅう', 'tx')}${T(256, 130, 'せいちゅう', 'tx')}
      ${T(155, 100, 'だっぴは この 1かい', 'tx-s')}`,
  };

  F['cx-step1'] = step(1, 1, 'せなかが われる', '');
  F['cx-step2'] = step(2, 2, 'うしろに', 'そりかえる');
  F['cx-step3'] = step(3, 3, 'からに つかまり', 'おなかを ぬく');
  F['cx-step4'] = step(4, 4, 'はねが', 'のびる');
  F['cx-step5'] = {
    alt: 'うか 5：はねを たたむ。しろっぽい からだは、じかんが たつと かたく、いろが こく なる',
    box: '0 0 320 200',
    svg: `${trunk(0, 0, 320, 200)}
      <rect x="0" y="0" width="320" height="200" style="fill:#f6efe1;fill-opacity:.35"/>
      <g transform="translate(70 90) rotate(90)"><g transform="scale(1.1)">${cicada(0, 0, 1, false).replaceAll('#3d3a30', '#eef2df').replaceAll('#6b5f45', '#c9d1ad').replaceAll('#c9b98a', '#d9dcc4')}</g></g>
      ${A('M120 90H190')}
      <g transform="translate(250 90) rotate(90)"><g transform="scale(1.1)">${cicada(0, 0, 1, false, 'brown')}</g></g>
      <circle cx="30" cy="30" r="18" class="yellow"/>${T(30, 36, '5', 'tx-b')}
      ${T(70, 186, 'しろっぽい', 'tx-k')}${T(250, 186, 'いろが つく', 'tx-k')}
      ${T(155, 74, 'じかん', 'tx-k')}`,
  };
  F['cx-step6'] = {
    alt: 'うか 6：とべるように なるまで、すうじかん じっと して いる',
    box: '0 0 320 180',
    svg: `${trunk(130, 0, 60, 180)}
      <g transform="translate(160 84) rotate(90)">${cicada(0, 0, 0.9, false, 'brown')}</g>
      ${shell(160, 150, 0.8)}
      <circle cx="30" cy="30" r="18" class="yellow"/>${T(30, 36, '6', 'tx-b')}
      ${T(254, 70, 'すうじかん', 'tx')}${T(254, 88, 'じっと', 'tx')}
      ${T(254, 140, 'そして とぶ', 'tx-s')}`,
  };

  F['cx-night'] = {
    alt: 'よるは からだが かわきにくく、とりにも みつかりにくい。それでも ヒキガエルや カラスが ゆうがたに まって いる',
    box: '0 0 320 210',
    svg: `<rect x="0" y="0" width="320" height="160" ${fill(C.night)}/>${moon(40, 30)}
      ${trunk(160, 0, 50, 160)}${ground(160, 320, 50)}
      <g transform="rotate(90 185 110)">${larva(185, 110, 0.6, false, SH)}</g>
      <g transform="translate(270 40)"><path d="M-18 4C-10 -10 10 -10 16 0L26 -2L18 6C10 12 -10 12 -18 4Z" style="fill:#33322e"/><circle cx="12" cy="-2" r="1.6" style="fill:#fff"/></g>
      <g transform="translate(70 168)"><ellipse cx="0" cy="0" rx="22" ry="12" style="fill:#8a7a52"/><circle cx="-10" cy="-8" r="5" style="fill:#8a7a52"/><circle cx="10" cy="-8" r="5" style="fill:#8a7a52"/><circle cx="-10" cy="-9" r="2" style="fill:#33322e"/><circle cx="10" cy="-9" r="2" style="fill:#33322e"/></g>
      ${T(90, 70, 'かわきにくい', 'tx-w')}${T(90, 92, 'みつかりにくい', 'tx-w')}
      ${T(270, 80, 'カラス', 'tx-w')}${T(70, 200, 'ヒキガエル', 'tx-k')}`,
  };

  F['cx-threads'] = {
    alt: 'ぬけがらの なかの しろい いとは、むねと おなかの ちいさな あな「きもん」に つながる きかんの かわが ぬけた もの',
    box: '0 0 320 200',
    svg: `<ellipse cx="150" cy="100" rx="120" ry="56" style="fill:${SH};fill-opacity:.55;stroke:#6e4c2c;stroke-width:2"/>
      ${[[90, 132], [130, 140], [170, 140], [210, 132]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" style="fill:#5c4630"/><path d="M${a} ${b - 4}C${a + 6} ${b - 30} ${a - 10} ${b - 50} ${a + 4} ${b - 70}" style="fill:none;stroke:#fffdf8;stroke-width:3;stroke-linecap:round"/>`).join('')}
      ${T(150, 26, 'しろい いと＝きかんの かわ', 'tx')}
      ${T(150, 186, 'ちいさな あな（きもん）', 'tx-s')}${A('M150 176L132 146')}`,
  };

  F['cx-sex'] = {
    alt: 'ぬけがらを おなかがわから みる。おなかの さきの ちかくに たての われめが あれば メス、なければ オス',
    box: '0 0 320 210',
    svg: (() => {
      const belly = (x, fem) => `<g transform="translate(${x} 100)">
        <ellipse cx="0" cy="-50" rx="16" ry="12" style="fill:${SH}"/>
        <ellipse cx="0" cy="-20" rx="20" ry="22" style="fill:${SH}"/>
        <ellipse cx="0" cy="30" rx="22" ry="38" style="fill:${SH}"/>
        ${[10, 22, 34, 46].map(y => `<path d="M-18 ${y}h36" style="stroke:#8a6436;stroke-width:1.2"/>`).join('')}
        ${fem ? `<path d="M0 46V66" style="stroke:#3d2b1a;stroke-width:3;stroke-linecap:round"/><ellipse cx="0" cy="56" rx="10" ry="16" style="fill:none;stroke:#e09d62;stroke-width:2"/>` : ''}
        ${T(0, 98, fem ? 'メス' : 'オス', 'tx-b')}</g>`;
      return `${belly(90, false)}${belly(230, true)}
        ${T(160, 20, 'おなかがわから みた ところ', 'tx-s')}
        ${T(290, 130, 'たての', 'tx-s')}${T(290, 144, 'われめ', 'tx-s')}`;
    })(),
  };

  F['cx-table'] = {
    alt: 'ぬけがらで しゅるいを みわける ところ。おおきさ、どろ、しょっかくの ふしの かず',
    box: '0 0 320 180',
    svg: `${shell(56, 90, 1.1)}
      ${[['おおきさ', 40], ['どろ', 90], ['しょっかくの ふし', 140]].map(([t, y]) => `<rect x="120" y="${y - 18}" width="186" height="30" rx="8" class="pale"/>${T(213, y + 2, t, 'tx-k')}`).join('')}
      ${A('M90 70L118 36')}${A('M96 92H118')}${A('M90 112L118 136')}`,
  };

  F['cx-size'] = {
    alt: 'クマゼミの ぬけがらは 30ミリ いじょうで おおきい。ニイニイゼミは 20ミリ いかで ちいさく、どろが ついて いる',
    box: '0 0 320 200',
    svg: `${shell(90, 92, 1.8)}${shell(240, 100, 1.05, '#a88a5c', true, false)}${[[232, 96], [246, 108], [238, 120], [250, 88], [228, 112]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.4" style="fill:#6b5333"/>`).join('')}
      ${ln('M40 170H140', 'ln thin')}${ln('M40 164v12M140 164v12', 'ln thin')}${T(90, 190, '30ミリ いじょう', 'tx-s')}
      ${ln('M210 170H270', 'ln thin')}${ln('M210 164v12M270 164v12', 'ln thin')}${T(240, 190, '20ミリ いか', 'tx-s')}
      ${T(90, 22, 'クマゼミ', 'tx-b')}${T(240, 22, 'ニイニイゼミ', 'tx-b')}
      ${T(240, 44, 'どろんこ', 'tx-s')}`,
  };

  F['cx-abura-minmin'] = {
    alt: 'アブラゼミと ミンミンゼミの ぬけがらは よく にて いる。からの いろと、しょっかくの ふとさや けで くらべる',
    box: '0 0 320 180',
    svg: `${shell(90, 86, 1.4)}${shell(230, 86, 1.4)}
      ${T(90, 150, 'アブラゼミ', 'tx')}${T(230, 150, 'ミンミンゼミ', 'tx')}
      ${T(160, 24, 'よく にて いる', 'tx')}
      ${T(160, 176, 'いろ・しょっかくで くらべる', 'tx-s')}`,
  };

  F['cx-antenna'] = {
    alt: 'しょっかくの ふしを むしめがねで かぞえる。しょっかくは こわれやすい',
    box: '0 0 320 180',
    svg: `${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${40 + i * 30}" y="${84 - i}" width="26" height="${14 - i}" rx="5" style="fill:#c4955c;stroke:#6e4c2c;stroke-width:1"/>${T(53 + i * 30, 130, String(i + 1), 'tx-s')}`).join('')}
      <circle cx="150" cy="90" r="74" style="fill:none;stroke:#5b5a52;stroke-width:4"/>
      <path d="M204 142L250 176" style="stroke:#5b5a52;stroke-width:9;stroke-linecap:round"/>
      ${T(150, 40, 'ふしを かぞえる', 'tx')}
      ${T(270, 70, 'こわれやすい', 'tx-s')}`,
  };

  F['cx-survey'] = {
    alt: 'かんきょうしょうの ちょうさで、ぜんこくから 4099この ぬけがらが あつまり、にほんの 32しゅの うち 16しゅが みつかった',
    box: '0 0 320 190',
    svg: `<path d="M210 30l20 10l6 26l-14 30l-30 24l-30 20l-34 10l-30 0l8 -16l34 -14l26 -24l20 -30l14 -26Z" style="fill:#cde2e8;stroke:#6a98bd;stroke-width:1.4"/>
      ${[[200, 60], [190, 90], [170, 110], [150, 124], [120, 132], [96, 138], [214, 52], [180, 100]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" class="orange"/>`).join('')}
      ${T(70, 40, 'あつまった', 'tx')}${T(70, 62, '4099こ', 'tx-b')}
      ${T(260, 150, '32しゅの うち', 'tx')}${T(260, 172, '16しゅ', 'tx-b')}`,
  };

  F['cx-kuma-north'] = {
    alt: 'かながわけんでは、1980ねんだいまで クマゼミの ぬけがらの まとまった きろくが なかった。よこはまで 1991ねん、ちがさきで 2001ねんごろから',
    box: '0 0 320 180',
    svg: `${ln('M30 100H300', 'ln')}
      ${[[60, '1980ねんだい', 'きろく なし', '', 'gray'], [160, '1991ねん', 'よこはまで', 'はじめて', 'yellow'], [260, '2001ねん〜', 'ちがさきで', 'たくさん', 'orange']].map(([x, y, t, t2, c]) => `<circle class="${c}" cx="${x}" cy="100" r="10"/>${T(x, 76, y, 'tx')}${T(x, 128, t, 'tx-s')}${t2 ? T(x, 142, t2, 'tx-s') : ''}`).join('')}
      ${shell(160, 40, 0.5)}${shell(250, 40, 0.5)}${shell(274, 40, 0.5)}
      ${T(160, 168, 'クマゼミの ぬけがら（かながわけん）', 'tx-s')}`,
  };

  F['cx-osaka'] = {
    alt: 'おおさかしの うつぼこうえんで 22ねん ぬけがらを しらべた。ヒグラシは みつからず、とかいの セミの しゅやくは クマゼミ',
    box: '0 0 320 180',
    svg: `${[0, 1, 2, 3, 4].map(i => `<rect x="${30 + i * 26}" y="${60 - (i % 3) * 14}" width="22" height="${100 + (i % 3) * 14}" class="gray"/>`).join('')}
      ${crown(220, 80, 30)}${trunk(214, 96, 12, 64)}
      ${shell(220, 128, 0.7)}
      ${T(220, 30, 'うつぼこうえん', 'tx')}
      ${T(90, 176, '1993〜2014ねん（22ねん）', 'tx-s')}
      ${T(280, 110, 'しゅやくは', 'tx-s')}${T(280, 124, 'クマゼミ', 'tx-s')}${T(280, 156, 'ヒグラシ 0こ', 'tx-s')}`,
  };

  F['cx-look'] = {
    alt: 'みつけた ぬけがらを みくらべる。おおきさ、どろ、せなかの われめ。きには のぼらない',
    box: '0 0 320 200',
    svg: `${trunk(40, 0, 90, 200)}
      ${shell(70, 60, 1.2)}${shell(100, 140, 0.8, '#a88a5c', true, true)}
      ${kid(250, 190, 0.85, 'yellow', 'pony')}
      ${A('M222 100L120 70')}
      ${T(230, 30, 'おおきさ・どろ・われめ', 'tx')}
      ${T(230, 52, 'きには のぼらない', 'tx-s')}`,
  };

  F['cx-look-belly'] = {
    alt: 'じめんに おちて いた ぬけがらは、おなかがわを みる。あしや しょっかくは こわれやすいので そっと みるだけ',
    box: '0 0 320 170',
    svg: `${ground(110, 320, 60)}
      <g transform="translate(160 100) scale(1.2)"><ellipse cx="0" cy="-10" rx="40" ry="14" style="fill:${SH}"/>${[-24, -8, 8, 24].map(x => `<path d="M${x} -2l${x / 4} 12" style="stroke:#6e4c2c;stroke-width:2"/>`).join('')}</g>
      <circle cx="210" cy="86" r="16" style="fill:none;stroke:#e09d62;stroke-width:2"/>
      ${T(160, 40, 'おなかがわを みる', 'tx')}
      ${T(160, 156, 'そっと みるだけ', 'tx-k')}`,
  };
})();
