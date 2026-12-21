// ヘリコプターの絵（helicopter-* と hel- きほん・しっぽ・そうじゅう、hel-ar- オートローテーション、hel-hi- れきし、hel-wd- ことば）。部品は figures-kit2.js。
// 色の約束：きたい＝だいだい（ドクターヘリは しろに あかの おび）、まど＝みずいろ、はね（ローター）＝こい はいいろ、
// くうきの ながれ・かぜ＝あおの やじるし、もちあげる ちから＝みどりの やじるし、おもさ・はんどう＝ちゃいろ／あかの やじるし、そら＝うすい みずいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, dot, star, ng, ok, chip, bar, say, sun } = window.AHA_KIT2;
  const BODY = C.orange, ROTOR = '#4b5560', GLASS = '#cde2e8', SKY = '#e8f2f5', AIR = C.blue, UP = C.green, TQ = C.red, GROUND = '#c9b48a';
  const go = (d, col, w = 3.5) => {
    const tk = d.match(/[MLHVQC]|-?\d+(?:\.\d+)?/g); let cmd = 'M', cx = 0, cy = 0, px = 0, py = 0; const nums = [];
    const flush = () => {
      if (!nums.length) return;
      if (cmd === 'H') { px = cx; py = cy; cx = nums[nums.length - 1]; }
      else if (cmd === 'V') { px = cx; py = cy; cy = nums[nums.length - 1]; }
      else { const k = nums.length; px = k >= 4 ? nums[k - 4] : cx; py = k >= 4 ? nums[k - 3] : cy; cx = nums[k - 2]; cy = nums[k - 1]; }
      nums.length = 0;
    };
    tk.forEach(s => { if (/[A-Z]/.test(s)) { flush(); cmd = s; } else nums.push(+s); }); flush();
    const a = Math.atan2(cy - py, cx - px), c = Math.cos(a), si = Math.sin(a);
    const Lh = 9 + w * 1.4, H = 4 + w;
    const tx = cx + c * Lh * 0.5, ty = cy + si * Lh * 0.5, bx = tx - c * Lh, by = ty - si * Lh;
    return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/><path d="M${tx.toFixed(1)} ${ty.toFixed(1)}L${(bx - si * H).toFixed(1)} ${(by + c * H).toFixed(1)}L${(bx + si * H).toFixed(1)} ${(by - c * H).toFixed(1)}Z" style="fill:${col}"/>`;
  };
  const line = (d, col = C.gray, w = 2, dash = '') => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>`;
  const sky = () => `<rect x="4" y="4" width="312" height="170" rx="10" style="fill:${SKY}"/>`;
  const ground = (y = 160, col = GROUND) => `<rect x="4" y="${y}" width="312" height="${174 - y}" style="fill:${col}"/>`;
  // まるい やじるし（まわる むき）。cw=true で とけいまわり（うえから みた とき）
  const spin = (x, y, rx, ry, col, cw = true, w = 3) => {
    const a0 = cw ? 200 : -20, a1 = cw ? 340 : -160;
    const p = a => [x + rx * Math.cos(a * Math.PI / 180), y + ry * Math.sin(a * Math.PI / 180)];
    const [x0, y0] = p(a0), [xm, ym] = p((a0 + a1) / 2), [x1, y1] = p(a1);
    return go(`M${x0.toFixed(1)} ${y0.toFixed(1)}Q${(2 * xm - (x0 + x1) / 2).toFixed(1)} ${(2 * ym - (y0 + y1) / 2).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`, col, w);
  };
  // ヘリコプター（よこから、みぎむき）。(x,y)＝どうたいの まんなか。o.tail: 'open'|'fen'|'none'|'notar'，o.rotor: false で うえの はね なし
  const heli = (x, y, s = 1, o = {}) => {
    const body = o.body || BODY;
    const tail = o.tail || 'open';
    const tr = tail === 'open' ? `<circle cx="-92" cy="-12" r="13" style="fill:${ROTOR};opacity:.25"/><path d="M-92 -25V1" style="stroke:${ROTOR};stroke-width:3"/>`
      : tail === 'fen' ? `<path d="M-84 0L-100 -30H-84L-70 -4Z" style="fill:${body}"/><circle cx="-88" cy="-12" r="8" style="fill:${ROTOR};opacity:.6"/>`
      : tail === 'notar' ? `<rect x="-100" y="-4" width="12" height="8" rx="2" style="fill:${ROTOR}"/><path d="M-80 4h20" style="stroke:${ROTOR};stroke-width:1.5;stroke-dasharray:3 3"/>` : '';
    const fin = tail === 'fen' ? '' : `<path d="M-84 -2L-96 -24H-88L-74 -2Z" style="fill:${body}"/>`;
    const rot = o.rotor === false ? '' : o.coax ? `<path d="M0 -26V-44" style="stroke:${ROTOR};stroke-width:3"/><path d="M-62 -36H62M-58 -44H58" style="stroke:${ROTOR};stroke-width:3.5;stroke-linecap:round"/>`
      : `<path d="M0 -26V-38" style="stroke:${ROTOR};stroke-width:3"/><g transform="rotate(${o.disk || 0} 0 -38)"><path d="M-70 -38H70" style="stroke:${ROTOR};stroke-width:4;stroke-linecap:round"/>${o.blur ? `<ellipse cx="0" cy="-38" rx="70" ry="6" style="fill:${ROTOR};opacity:.15"/>` : ''}</g>`;
    return `<g transform="translate(${x} ${y}) rotate(${o.tilt || 0}) scale(${s})">
      ${o.skid === false ? '' : `<path d="M-16 20V30M22 20V30" style="stroke:${ROTOR};stroke-width:3"/><path d="M-30 30H40Q46 30 48 26" style="fill:none;stroke:${ROTOR};stroke-width:3.5;stroke-linecap:round"/>`}
      <path d="M-30 -4H-92V4H-30Z" style="fill:${body}"/>${fin}${tr}
      <path d="M-34 -6Q-34 -26 -6 -26H18Q44 -26 48 0Q50 22 24 22H-22Q-34 22 -34 8Z" style="fill:${body};stroke:#a86a35;stroke-width:1.5"/>
      <path d="M16 -22Q40 -20 44 0H16Z" style="fill:${GLASS};stroke:#a86a35;stroke-width:1.2"/>
      ${o.stripe ? `<path d="M-34 8H48" style="stroke:${C.red};stroke-width:5"/>` : ''}
      ${rot}</g>`;
  };
  // うえから みた ヘリコプター（はなが うえ）。(x,y)＝ローターの まんなか
  const topHeli = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <circle r="62" style="fill:${ROTOR};opacity:.08;stroke:${ROTOR};stroke-width:1;stroke-dasharray:4 4"/>
      <rect x="-4" y="14" width="8" height="64" style="fill:${BODY}"/><path d="M-12 78H12" style="stroke:${ROTOR};stroke-width:4"/>
      <ellipse cx="0" cy="0" rx="18" ry="26" style="fill:${BODY};stroke:#a86a35;stroke-width:1.5"/><path d="M-12 -14Q0 -30 12 -14Z" style="fill:${GLASS}"/>
      ${o.blades === false ? '' : `<path d="M-60 -8L60 8M-8 60L8 -60" style="stroke:${ROTOR};stroke-width:4;stroke-linecap:round"/>`}<circle r="4" style="fill:${ROTOR}"/></g>`;
  // はねの だんめん（ひだりが まえ）
  const foil = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0C2 -12 30 -18 60 -16C90 -13 115 -3 130 6C100 4 60 4 30 5C12 6 -2 5 0 0Z" style="fill:${C.gray};stroke:#5f6a6e;stroke-width:1.5"/></g>`;
  const tw = (x, y, w, h, rows, cols) => {
    const rh = h / rows.length;
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/><rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${rh - 1}" rx="6" style="fill:${C.grayL}"/>`;
    rows.forEach((r, i) => { if (i) s += `<path d="M${x} ${y + i * rh}H${x + w}" style="stroke:${C.grayL};stroke-width:1.5"/>`; let cx = x; r.forEach((c, j) => { s += T(cx + cols[j] / 2, y + i * rh + rh / 2 + 5, c, 'tx-s'); cx += cols[j]; }); });
    return s;
  };
  const yearChip = (x, y, s, col = C.pale) => { const hw = Math.max(34, s.length * 6.5 + 8); return `<rect x="${x - hw}" y="${y - 13}" width="${hw * 2}" height="24" rx="12" style="fill:${col}"/>${T(x, y + 4, s, 'tx-s')}`; };
  const runway = (y = 150) => `<rect x="4" y="${y}" width="312" height="${174 - y}" style="fill:#9aa5a9"/><path d="M20 ${y + 12}H300" style="stroke:#fff;stroke-width:3;stroke-dasharray:16 12"/>`;
  const plane = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 -6Q-60 -14 -48 -14H40Q60 -12 66 0Q60 8 40 8H-50Q-60 8 -60 -6Z" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/><path d="M-52 -12L-66 -36H-54L-34 -12Z" style="fill:${C.blue}"/><path d="M-14 0L22 0L0 16H-12Z" style="fill:${C.gray}"/></g>`;
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="0" width="8" height="22" style="fill:${C.brown}"/><circle cx="0" cy="-8" r="16" style="fill:${C.green}"/></g>`;
  const hospital = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="0" width="100" height="80" style="fill:#fff;stroke:${C.gray};stroke-width:2"/><circle cx="0" cy="-4" r="0"/><rect x="-8" y="16" width="16" height="40" style="fill:${C.red}"/><rect x="-20" y="28" width="40" height="16" style="fill:${C.red}"/></g>`;

  // ---------- きほん ----------
  F['helicopter-basics'] = {
    alt: 'うえの おおきな はねが まわって とぶ ヘリコプター。しっぽの さきにも ちいさな はね',
    svg: `${sky()}${heli(160, 100, 1.4, { blur: true })}${spin(160, 46, 80, 10, AIR, true, 2.5)}${cap('まわる はねで とぶ')}`,
  };
  F['hel-parts'] = {
    alt: 'メインローターは、まんなかの じく（マスト）、はねを とめる ハブ、2まい いじょうの はね（ブレード）で できて いる',
    svg: `${heli(150, 110, 1.3)}${L('M205 61L235 34')}${T(250, 30, 'はね', 'tx-s')}${L('M150 60L110 34')}${T(92, 30, 'ハブ', 'tx-s')}${L('M152 68L240 86')}${T(274, 90, 'マスト', 'tx-s')}${cap('じくと はねで できて いる')}`,
  };
  F['hel-airfoil'] = {
    alt: 'はねの だんめんは ひこうきの つばさと おなじ かたち。うえの あつりょくが さがって もちあがる',
    svg: `${foil(90, 100, 1.1, -4)}${[0, 1, 2].map(i => go(`M30 ${70 + i * 30}H70`, AIR, 2.5)).join('')}${go('M160 90V40', UP, 4)}${T(220, 60, 'うえは ひくい', 'tx-s')}${T(220, 140, 'したは たかい', 'tx-s')}${cap('はねは つばさの かたち')}`,
  };
  F['hel-aoa'] = {
    alt: 'はねの かくどを おおきく すると もちあげる ちからは おおきく なる。おおきすぎると くうきが はがれて しっそく',
    svg: `${foil(30, 80, 0.6, -5)}${go('M70 66V36', UP, 3)}${T(70, 140, 'ちいさい', 'tx-s')}
      ${foil(120, 90, 0.6, -14)}${go('M160 70V24', UP, 4)}${T(160, 140, 'おおきい', 'tx-s')}
      ${foil(220, 100, 0.6, -32)}<path d="M246 64q10 -8 20 0t20 0" style="fill:none;stroke:${C.red};stroke-width:2"/>${T(260, 140, 'しっそく', 'tx-s')}${ng(290, 100, 9)}
      ${cap('かくどで ちからが かわる')}`,
  };
  F['hel-vertical'] = {
    alt: 'ひこうきは かっそうろを はしって うく。ヘリコプターは その ばから まっすぐ うえへ',
    svg: `${runway(150)}${plane(90, 130, 0.7)}${go('M30 140H60', C.gray, 2.5)}${heli(240, 80, 0.8)}${go('M240 140V112', UP, 3)}${T(90, 30, 'はしって うく', 'tx-s')}${T(240, 30, 'まっすぐ うえ', 'tx-s')}${cap('はしらずに あがれる')}`,
  };
  F['hel-hover'] = {
    alt: 'そらで とまる ホバリング。もちあげる ちからと おもさが つりあう',
    svg: `${sky()}${ground(150)}${heli(160, 76, 1.1)}${go('M250 70V36', UP, 3)}${go('M160 104V138', C.brown, 3)}${T(270, 30, 'もちあげる', 'tx-s')}${T(210, 140, 'おもさ', 'tx-s')}${cap('ぴたっと とまる')}`,
  };
  F['hel-side'] = {
    alt: 'てもとの レバーを よこへ たおすと、うかんだまま よこへ うごく',
    svg: `${sky()}${ground(150)}${heli(120, 86, 1, { disk: 8 })}${go('M190 86H260', AIR, 3)}${cap('よこへも うごける')}`,
  };
  F['hel-tail'] = {
    alt: 'しっぽの さきの ちいさな はね（テールローター）',
    svg: `${sky()}${heli(190, 100, 1.4)}<circle cx="61" cy="83" r="24" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(60, 150, 'しっぽの はね', 'tx-s')}${cap('しっぽにも はね')}`,
  };
  F['hel-ground'] = {
    alt: 'じめんの ちかく、はねの ちょっけいくらいの たかさまでは、すくない ちからで うける。かたい じめんで よく きく',
    svg: `${sky()}${ground(140)}${heli(160, 98, 0.9)}${[110, 140, 180, 210].map(x => go(`M${x} 116V134`, AIR, 2)).join('')}${go('M100 136H70', AIR, 2)}${go('M220 136H250', AIR, 2)}${L('M280 140V64')}${T(290, 104, 'はねの', 'tx-s', 'start')}${T(290, 120, 'ながさ', 'tx-s', 'start')}${cap('じめんの ちかくは らくに うく')}`,
  };
  F['hel-jobs'] = {
    alt: 'ヘリコプターの しごと。ひとや にもつを はこぶ、やまかじを けす、ひとを たすける、おいしゃさんを はこぶ',
    svg: `${[['はこぶ', 50], ['けす', 125], ['たすける', 200], ['おいしゃ', 275]].map(([s, x]) => chip(x, 140, s, C.grayL, 30)).join('')}${heli(90, 70, 0.55)}<path d="M90 92V108" style="stroke:${C.gray};stroke-width:2"/><rect x="80" y="108" width="20" height="14" style="fill:${C.brown}"/>${heli(230, 60, 0.55, { body: '#fff', stripe: true })}${cap('いろいろな しごと')}`,
  };
  F['hel-wire'] = {
    alt: 'ひくく とぶ ヘリコプターから みえにくい でんせんに、めだつ いろの たまを つける',
    svg: `${sky()}<path d="M4 70Q160 110 316 70" style="fill:none;stroke:#555;stroke-width:2"/>${[90, 160, 230].map((x, i) => `<circle cx="${x}" cy="${86 + (i === 1 ? 6 : 0)}" r="10" style="fill:${[C.red, '#fff', C.red][i]};stroke:${C.gray};stroke-width:1"/>`).join('')}${heli(160, 140, 0.6)}${cap('めだつ たまで しらせる')}`,
  };
  F['hel-look'] = {
    alt: 'とおくから ヘリコプターを みる。うえの はねと しっぽの はねが まわって いるか。たけとんぼも まわすと あがる',
    svg: `${sky()}${heli(110, 60, 0.7, { blur: true })}${kid(250, 70, 0.8)}${L('M232 78L150 54')}${cap('はねが まわって いるか みよう')}`,
  };

  // ---------- しっぽ ----------
  F['helicopter-tail-rotor'] = {
    alt: 'うえから みた ヘリコプター。はねを まわすと どうたいが はんたいへ まわろうと する。しっぽの はねが よこに かぜを おして とめる',
    svg: `${sky()}${topHeli(150, 70, 0.95)}${spin(150, 70, 70, 70, AIR, false, 3)}${go('M168 150H230', AIR, 3)}${T(250, 120, 'しっぽで', 'tx-s')}${T(250, 138, 'おす', 'tx-s')}${cap('しっぽで まわるのを とめる')}`,
  };
  F['hel-torque'] = {
    alt: 'うえの はねが はんとけいまわりに まわると、どうたいは とけいまわりに まわろうと する',
    svg: `${sky()}${topHeli(160, 74, 0.9, { blades: true })}${spin(160, 74, 68, 68, AIR, false, 3)}${spin(160, 74, 30, 30, TQ, true, 3)}${T(46, 30, 'はね', 'tx-s')}${T(270, 150, 'どうたい', 'tx-s')}${cap('はんたいに まわろうと する')}`,
  };
  F['hel-chair'] = {
    alt: 'かいてん いすで りょうてを かたほうへ ふると、いすが はんたいへ まわる',
    svg: `<ellipse cx="160" cy="160" rx="40" ry="8" style="fill:${C.gray}"/><path d="M160 160V124" style="stroke:${C.gray};stroke-width:6"/><rect x="128" y="110" width="64" height="14" rx="4" style="fill:${C.blue}"/>${face(160, 80, 0.9)}<path d="M150 96L110 70M170 96L130 64" style="stroke:${C.skin};stroke-width:6;stroke-linecap:round"/>
      ${go('M90 50Q70 70 80 94', AIR, 3)}${spin(160, 132, 60, 14, TQ, false, 3)}${T(70, 30, 'うで', 'tx-s')}${T(260, 120, 'いす', 'tx-s')}${cap('うでと はんたいに いすが まわる')}`,
  };
  F['hel-tail-push'] = {
    alt: 'しっぽの はねが よこに かぜを おして、どうたいが まわらないように する',
    svg: `${sky()}${topHeli(150, 60, 0.85)}${spin(150, 60, 30, 30, TQ, true, 3)}${go('M140 128H70', AIR, 3)}${go('M180 128H246', UP, 3)}${T(70, 150, 'かぜ', 'tx-s')}${T(248, 150, 'おしかえす', 'tx-s')}${cap('よこに かぜを おす')}`,
  };
  F['hel-shaft'] = {
    alt: 'エンジンから へんそくきを とおり、しっぽの なかの ながい じくで しっぽの はねを まわす',
    svg: `${sky()}${heli(190, 100, 1.4, { body: '#f3d3b2' })}<path d="M190 96H62" style="stroke:${C.red};stroke-width:3;stroke-dasharray:8 4"/><rect x="176" y="86" width="26" height="18" rx="4" style="fill:${C.gray}"/>${T(190, 160, 'へんそくき', 'tx-s')}${T(100, 130, 'じく', 'tx-s')}${cap('ながい じくで まわす')}`,
  };
  F['hel-pedal'] = {
    alt: 'みぎの ペダルを ふむと きしゅは みぎへ、ひだりを ふむと ひだりへ むく',
    svg: `<rect x="40" y="110" width="40" height="18" rx="4" style="fill:${C.gray}"/><rect x="100" y="110" width="40" height="18" rx="4" style="fill:${C.blue}"/>${go('M120 80V104', C.brown, 3)}${T(60, 150, 'ひだり', 'tx-s')}${T(120, 150, 'みぎ', 'tx-s')}${topHeli(240, 78, 0.55, { blades: false })}${go('M240 30Q270 30 282 52', AIR, 3)}${cap('ペダルで むきを かえる')}`,
  };
  F['hel-more'] = {
    alt: 'エンジンの ちからを おおきく すると、まわる ちからも おおきく なり、しっぽも つよく おす',
    svg: `${T(110, 30, 'すこし', 'tx-s')}${T(230, 30, 'たくさん', 'tx-s')}
      ${bar(90, 50, 40, 24, C.orange, 'エンジン', '')}${bar(90, 90, 40, 24, TQ, 'まわる ちから', '')}${bar(90, 130, 40, 24, AIR, 'しっぽ', '')}
      ${go('M150 102H180', C.gray, 2.5)}${bar(200, 50, 100, 24, C.orange, '', '')}${bar(200, 90, 100, 24, TQ, '', '')}${bar(200, 130, 100, 24, AIR, '', '')}
      ${cap('ちからを だすほど しっぽも つよく')}`,
  };
  F['hel-coax'] = {
    alt: '1ぽんの じくに はねを 2つ かさね、はんたいむきに まわす。しっぽの はねが いらない',
    svg: `${sky()}${heli(160, 110, 1.3, { coax: true, tail: 'none' })}${spin(160, 46, 70, 6, AIR, true, 2.5)}${spin(160, 34, 60, 6, C.orange, false, 2.5)}${cap('2つを はんたいに まわす')}`,
  };
  F['hel-tandem'] = {
    alt: 'まえと うしろに おおきな はねを 1つずつ、はんたいむきに まわす',
    svg: `${sky()}<rect x="60" y="90" width="200" height="40" rx="18" style="fill:${BODY}"/><path d="M240 96Q262 100 262 116H240Z" style="fill:${GLASS}"/><path d="M80 90V60M240 90V70" style="fill:none;stroke:${BODY};stroke-width:8"/><path d="M20 58H150M170 68H300" style="stroke:${ROTOR};stroke-width:4;stroke-linecap:round"/>${spin(85, 58, 60, 6, AIR, true, 2.5)}${spin(235, 68, 60, 6, C.orange, false, 2.5)}${cap('まえと うしろで はんたいに')}`,
  };
  F['hel-fenestron'] = {
    alt: 'しっぽの たての つばさの なかの まるい トンネルで はねを まわす。ひとや ものに ふれにくい',
    svg: `${sky()}${heli(190, 100, 1.4, { tail: 'fen' })}<circle cx="67" cy="83" r="22" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(66, 140, 'まるい あなの なか', 'tx-s')}${cap('まるい トンネルの なかの はね')}`,
  };
  F['hel-notar'] = {
    alt: 'しっぽの なかの ファンで くうきを おくり、しっぽの すきまから ふきだして まわるのを とめる',
    svg: `${sky()}${heli(190, 100, 1.4, { tail: 'notar' })}${go('M150 108H80', AIR, 2.5)}${go('M96 112V140', AIR, 2.5)}${go('M50 100H20', AIR, 2.5)}${T(130, 160, 'すきまから ふきだす', 'tx-s')}${cap('はねの ない しっぽ')}`,
  };
  F['hel-1909'] = {
    alt: '1909ねんの はねを 2つ かさねた ヘリコプターは とべなかった。1939ねんの VS-300は はね 1つと しっぽの はね',
    svg: `<rect x="40" y="80" width="40" height="50" style="fill:${C.brown}"/><path d="M60 80V40" style="stroke:${ROTOR};stroke-width:3"/><path d="M20 44H100M24 56H96" style="stroke:${ROTOR};stroke-width:3"/>${T(60, 150, '1909ねん', 'tx-s')}${ng(60, 166, 6)}
      ${heli(220, 100, 0.95)}${T(220, 150, '1939ねん', 'tx-s')}${ok(220, 168, 6)}${cap('はね 1つと しっぽの かたちへ')}`,
  };
  F['hel-same'] = {
    alt: 'ふねは スクリューで みずを うしろへ おし、その はんどうで まえへ すすむ。ヘリコプターも はんどうを はんたいの ちからで うちけす',
    svg: `<path d="M60 110H220L206 140H74Z" style="fill:#55687a"/><rect x="60" y="80" width="40" height="30" style="fill:#fff;stroke:#3f4d5a"/><ellipse cx="56" cy="130" rx="4" ry="10" style="fill:${C.yellow}"/>
      ${go('M48 130H14', AIR, 3)}${go('M230 120H290', UP, 3)}<rect x="4" y="120" width="312" height="54" style="fill:${GLASS};opacity:.6"/>${T(30, 160, 'おす', 'tx-s')}${T(260, 104, 'すすむ', 'tx-s')}${cap('おすと はんたいに うごく')}`,
  };
  F['hel-look-tail'] = {
    alt: 'しっぽを みわける。むきだしの はね、まるい あなの なかの はね、うえの はねが 2つで しっぽに はねが ない もの',
    svg: `${heli(60, 100, 0.48)}${heli(170, 100, 0.48, { tail: 'fen' })}${heli(275, 100, 0.48, { coax: true, tail: 'none' })}${T(60, 150, 'むきだし', 'tx-s')}${T(170, 150, 'まるい あな', 'tx-s')}${T(270, 150, 'なし', 'tx-s')}${cap('しっぽを みわけよう')}`,
  };

  // ---------- そうじゅう ----------
  F['helicopter-controls'] = {
    alt: 'パイロットは ひだりての コレクティブ、りょうあしの あいだの サイクリック、あしの ペダルを つかう',
    svg: `<rect x="110" y="60" width="100" height="70" rx="12" style="fill:${C.blue}"/>${face(160, 40, 0.9)}<rect x="116" y="126" width="30" height="16" rx="4" style="fill:${C.pants}"/><rect x="174" y="126" width="30" height="16" rx="4" style="fill:${C.pants}"/>
      <path d="M90 150L104 96" style="stroke:${C.gray};stroke-width:6;stroke-linecap:round"/><path d="M160 160V104" style="stroke:${C.gray};stroke-width:6;stroke-linecap:round"/><circle cx="160" cy="104" r="7" style="fill:${ROTOR}"/>
      <rect x="110" y="160" width="30" height="10" rx="3" style="fill:${C.gray}"/><rect x="180" y="160" width="30" height="10" rx="3" style="fill:${C.gray}"/>
      ${T(60, 100, 'ひだりて', 'tx-s')}${T(250, 110, 'まんなか', 'tx-s')}${T(260, 168, 'あし', 'tx-s')}${cap('てと あしを ぜんぶ つかう')}`,
  };
  F['hel-ctl-table'] = {
    alt: 'そうじゅうの ひょう。コレクティブは ひだりてで はねの かくどを ぜんぶ、サイクリックは めんを かたむけ、ペダルは むき',
    svg: `${tw(14, 20, 292, 150, [['なまえ', 'どこで', 'すること'], ['コレクティブ', 'ひだりて', 'ぜんぶの かくど'], ['サイクリック', 'まんなか', 'かたむける'], ['ペダル', 'りょうあし', 'むき']], [100, 82, 110])}`,
  };
  F['hel-collective'] = {
    alt: 'ひだりての レバー（コレクティブ）を ひきあげると、はねの かくどが ぜんぶ おおきく なって あがる',
    svg: `<path d="M40 160L80 110" style="stroke:${C.gray};stroke-width:8;stroke-linecap:round"/>${go('M96 140L110 116', C.brown, 3)}${foil(150, 70, 0.5, -4)}${go('M188 92L188 78', C.gray, 2)}${foil(150, 130, 0.5, -16)}${T(250, 74, 'さげた とき', 'tx-s')}${T(250, 136, 'ひいた とき', 'tx-s')}${go('M290 120V80', UP, 3)}${cap('ひくと かくどが おおきく')}`,
  };
  F['hel-col-lift'] = {
    alt: 'はねの かくどが おおきいほど もちあげる ちからが おおきく、ヘリコプターは あがる',
    svg: `${sky()}${heli(90, 110, 0.7)}${go('M90 62V48', UP, 2.5)}${T(90, 160, 'ちいさい', 'tx-s')}${heli(230, 90, 0.7)}${go('M230 46V18', UP, 4.5)}${T(230, 160, 'おおきい', 'tx-s')}${cap('かくどが おおきいほど あがる')}`,
  };
  F['hel-throttle'] = {
    alt: 'エンジンの まわる はやさを かえる スロットルは、コレクティブの さきの ひねる にぎり',
    svg: `<path d="M60 150L200 70" style="stroke:${C.gray};stroke-width:10;stroke-linecap:round"/><rect x="186" y="56" width="40" height="22" rx="6" transform="rotate(-30 206 67)" style="fill:${C.brown}"/>${go('M220 100Q250 80 240 50', C.orange, 3)}${T(250, 120, 'ひねる', 'tx-s')}${cap('にぎりを ひねって エンジンを')}`,
  };
  F['hel-cyclic'] = {
    alt: 'まんなかの レバー（サイクリック）を まえに たおすと、まわる はねの めんが まえに かたむき、まえへ すすむ',
    svg: `${sky()}<path d="M50 160L80 112" style="stroke:${C.gray};stroke-width:7;stroke-linecap:round"/><circle cx="80" cy="112" r="7" style="fill:${ROTOR}"/>${go('M90 96L110 84', C.brown, 2.5)}${heli(220, 100, 1, { tilt: 10, blur: true })}${go('M200 40L260 30', AIR, 3)}${cap('たおすと はねの めんが かたむく')}`,
  };
  F['hel-cyc-blade'] = {
    alt: 'うえから みた はね。1かいてんの あいだに、ばしょで かくどを おおきく したり ちいさく したり する',
    svg: `<circle cx="160" cy="98" r="58" style="fill:none;stroke:${ROTOR};stroke-width:2;stroke-dasharray:5 5"/>${dot(160, 40, 11, UP)}${dot(160, 156, 5, C.gray)}${dot(102, 98, 8, C.yellow)}${dot(218, 98, 8, C.yellow)}${spin(160, 98, 34, 34, AIR, true, 2.5)}${T(230, 44, 'おおきく', 'tx-s')}${T(230, 160, 'ちいさく', 'tx-s')}${cap('まわる あいだに かくどを かえる')}`,
  };
  F['hel-cyc-tilt'] = {
    alt: 'はねの めんが まえに かたむくと、くうきを ななめうしろへ おし、まえへ すすむ',
    svg: `${sky()}${heli(160, 90, 1.1, { tilt: 10, blur: true })}${go('M176 44L200 16', UP, 3)}${go('M110 140L60 160', AIR, 3)}${go('M230 100H290', C.orange, 3)}${cap('ななめうしろへ おして すすむ')}`,
  };
  F['hel-90'] = {
    alt: '1939ねんの VS-300は、まえに たおすと ひだりへ かたむいた。まわる はねでは 90どくらい ずらして そうさする',
    svg: `<circle cx="100" cy="94" r="60" style="fill:none;stroke:${ROTOR};stroke-width:2;stroke-dasharray:5 5"/>${spin(100, 94, 36, 36, AIR, false, 2.5)}${dot(100, 34, 8, C.orange)}${dot(40, 94, 8, UP)}${go('M100 54V40', C.gray, 2)}${T(100, 24, 'いれる', 'tx-s')}${T(30, 140, 'ききめ', 'tx-s')}${T(230, 70, '90どくらい', 'tx-s')}${T(230, 92, 'ずれる', 'tx-s')}${cap('ずらして そうさする')}`,
  };
  const swash = (x, y, tilt = 0, dy = 0) => `<g transform="translate(${x} ${y + dy}) rotate(${tilt})">
      <rect x="-60" y="0" width="120" height="12" rx="3" style="fill:${C.gray}"/><rect x="-56" y="-14" width="112" height="12" rx="3" style="fill:${C.yellow}"/>
      <path d="M-46 -14V-50M46 -14V-50" style="stroke:${C.orange};stroke-width:3"/><path d="M-40 12V44M40 12V44" style="stroke:${ROTOR};stroke-width:3"/></g>`;
  F['hel-swash'] = {
    alt: 'スワッシュプレート。したの いたは まわらず レバーと つながる。うえの いたは じくと いっしょに まわり、はねに つながる',
    svg: `<path d="M160 20V170" style="stroke:${ROTOR};stroke-width:8"/>${swash(160, 100)}<path d="M100 50H40M220 50H280" style="stroke:${ROTOR};stroke-width:5"/>${T(280, 92, 'まわる', 'tx-s')}${T(280, 120, 'まわらない', 'tx-s')}${T(50, 150, 'レバーへ', 'tx-s')}${T(50, 40, 'はねへ', 'tx-s')}`,
  };
  F['hel-swash-tilt'] = {
    alt: 'いたが あがると はねの かくどが ぜんぶ おおきく なる。いたが かたむくと、1かいてんの なかで かくどが かわる',
    svg: `<path d="M80 30V160" style="stroke:${ROTOR};stroke-width:6"/>${swash(80, 90, 0, -14)}${go('M80 170V150', C.brown, 2)}${T(80, 186, 'あがる', 'tx-s')}
      <path d="M240 30V160" style="stroke:${ROTOR};stroke-width:6"/>${swash(240, 96, -12)}${T(240, 186, 'かたむく', 'tx-s')}`,
  };
  F['hel-pedal2'] = {
    alt: 'あしの ペダルで しっぽの はねの かくどを かえ、きしゅの むきを かえる',
    svg: `${sky()}${topHeli(150, 70, 0.8, { blades: false })}${go('M150 30Q190 20 204 46', AIR, 3)}<rect x="230" y="130" width="30" height="14" rx="3" style="fill:${C.gray}"/><rect x="270" y="130" width="30" height="14" rx="3" style="fill:${C.blue}"/>${T(265, 164, 'ペダル', 'tx-s')}${cap('あしで むきを かえる')}`,
  };
  F['hel-all'] = {
    alt: 'ホバリングでは、サイクリックで よこながれを とめ、コレクティブで たかさ、ペダルで むきを たもつ',
    svg: `${sky()}${heli(160, 70, 0.9)}${chip(60, 140, 'たかさ', C.grayL, 28)}${chip(160, 140, 'ながれ', C.grayL, 28)}${chip(260, 140, 'むき', C.grayL, 28)}${cap('ぜんぶで すこしずつ なおす')}`,
  };
  F['hel-bike'] = {
    alt: 'じてんしゃも、たおれないように ハンドルを いつも すこし うごかして いる',
    svg: `<circle cx="90" cy="130" r="30" style="fill:none;stroke:${C.gray};stroke-width:5"/><circle cx="220" cy="130" r="30" style="fill:none;stroke:${C.gray};stroke-width:5"/><path d="M90 130L140 90H200L220 130M140 90L150 130H90M200 90L206 70" style="fill:none;stroke:${C.red};stroke-width:5"/><path d="M194 66H220" style="stroke:${C.gray};stroke-width:5"/>${go('M190 50Q206 40 222 50', AIR, 2.5)}${go('M222 40Q206 30 190 40', AIR, 2.5)}${cap('ハンドルで すこしずつ なおす')}`,
  };
  F['hel-look-ctl'] = {
    alt: 'とまって いる ヘリコプターと まえへ すすむ ヘリコプターの かたむきを くらべる',
    svg: `${sky()}${heli(90, 90, 0.75)}${T(90, 150, 'とまる', 'tx-s')}${heli(240, 90, 0.75, { tilt: 12 })}${go('M290 120H310', C.orange, 2.5)}${T(240, 150, 'すすむ', 'tx-s')}${cap('かたむきを くらべよう')}`,
  };

  // ---------- オートローテーション ----------
  F['helicopter-autorotation'] = {
    alt: 'エンジンが とまっても、おりて いく ヘリコプターの したから かぜが ぬけて、はねが まわりつづける',
    svg: `${sky()}${heli(160, 80, 1.1, { blur: true })}${[110, 150, 190, 230].map(x => go(`M${x} 160V130`, AIR, 2.5)).join('')}${spin(160, 38, 80, 8, AIR, true, 2.5)}${go('M290 60V110', C.brown, 3)}${cap('したからの かぜで まわる')}`,
  };
  F['hel-ar-flow'] = {
    alt: 'ふだんは はねが くうきを したへ おす。オートローテーションでは、くうきが したから うえへ ぬけて はねを まわす',
    svg: `${T(80, 24, 'ふだん', 'tx-s')}${T(240, 24, 'エンジンが とまる', 'tx-s')}${heli(80, 80, 0.6)}${[60, 80, 100].map(x => go(`M${x} 100V140`, AIR, 2.5)).join('')}
      ${heli(240, 80, 0.6)}${[220, 240, 260].map(x => go(`M${x} 150V108`, AIR, 2.5)).join('')}<path d="M160 30V172" style="stroke:${C.gray};stroke-width:1.5;stroke-dasharray:4 4"/>${cap('かぜの むきが ぎゃくに なる')}`,
  };
  F['hel-ar-zones'] = {
    alt: 'まわる はねの めんは 3つ。そとがわは まわされる ところ、まんなかは まわす ちからを うむ ところ、うちがわは しっそく',
    svg: `<circle cx="160" cy="92" r="80" style="fill:#f6dde1"/><circle cx="160" cy="92" r="56" style="fill:#d6ecdf"/><circle cx="160" cy="92" r="20" style="fill:${C.grayL}"/>${dot(160, 92, 4, ROTOR)}
      ${T(160, 24, 'まわされる', 'tx-s')}${T(160, 54, 'まわす', 'tx-s')}${T(160, 98, '', 'tx-s')}${L('M180 92H290')}${T(290, 84, 'しっそく', 'tx-s', 'end')}`,
  };
  F['hel-ar-sprag'] = {
    alt: 'エンジンと はねの あいだの ひとほうこうの しかけ。エンジンが とまると きりはなし、はねは まわりつづける',
    svg: `<rect x="30" y="70" width="70" height="50" rx="8" style="fill:${C.gray}"/>${T(65, 100, 'エンジン', 'tx-s')}<circle cx="160" cy="95" r="30" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>${[0, 60, 120, 180, 240, 300].map(a => `<rect x="${160 + 18 * Math.cos(a * Math.PI / 180) - 3}" y="${95 + 18 * Math.sin(a * Math.PI / 180) - 6}" width="6" height="12" transform="rotate(${a + 30} ${160 + 18 * Math.cos(a * Math.PI / 180)} ${95 + 18 * Math.sin(a * Math.PI / 180)})" style="fill:${C.brown}"/>`).join('')}
      <path d="M100 95H130M190 95H230" style="stroke:${ROTOR};stroke-width:5"/><path d="M230 60V130" style="stroke:${ROTOR};stroke-width:4"/>${spin(270, 95, 30, 30, AIR, true, 2.5)}${T(270, 150, 'はね', 'tx-s')}${cap('ひとほうこうの しかけ')}`,
  };
  F['hel-ar-bike'] = {
    alt: 'じてんしゃも ペダルを とめても うしろの しゃりんは まわりつづける。ひとほうこうの しかけ',
    svg: `<circle cx="100" cy="100" r="50" style="fill:none;stroke:${C.gray};stroke-width:5"/><circle cx="100" cy="100" r="12" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>${spin(100, 100, 66, 66, AIR, true, 3)}<rect x="200" y="90" width="40" height="12" rx="3" style="fill:${C.gray}"/>${T(220, 130, 'とめた ペダル', 'tx-s')}${cap('ペダルを とめても まわる')}`,
  };
  F['hel-ar-tail'] = {
    alt: 'オートローテーションの あいだも、しっぽの はねは うえの はねに まわされるので、ペダルで むきを たもてる',
    svg: `${sky()}${heli(190, 100, 1.4, { body: '#f3d3b2' })}<path d="M190 60V96H62" style="fill:none;stroke:${AIR};stroke-width:3;stroke-dasharray:8 4"/>${T(110, 150, 'うえの はねから', 'tx-s')}${cap('しっぽの はねも まわる')}`,
  };
  const stepBox = (n) => `<circle cx="26" cy="26" r="16" style="fill:${C.orange}"/>${T(26, 32, n, 'tx-w')}`;
  F['hel-ar-step1'] = {
    alt: 'エンジンが とまったら すぐに ひだりての レバーを さげ、はねの かくどを ちいさく する',
    svg: `${stepBox('1')}<path d="M60 150L120 110" style="stroke:${C.gray};stroke-width:8;stroke-linecap:round"/>${go('M140 110L120 136', C.brown, 3)}${foil(190, 90, 0.6, -2)}${T(230, 140, 'かくど ちいさく', 'tx-s')}${cap('すぐに レバーを さげる')}`,
  };
  F['hel-ar-step2'] = {
    alt: 'きめられた はやさで、まえへ すすみながら おりる',
    svg: `${sky()}${stepBox('2')}${heli(110, 60, 0.6, { tilt: 6 })}${go('M150 80L260 140', AIR, 3)}${T(230, 90, 'まえへ', 'tx-s')}${T(230, 108, 'すすみながら', 'tx-s')}${cap('すすみながら おりる')}`,
  };
  F['hel-ar-step3'] = {
    alt: 'じめんが ちかづいたら レバーを てまえに ひいて きしゅを あげ、はやさを おとす（フレア）',
    svg: `${sky()}${ground(150)}${stepBox('3')}${heli(170, 100, 1, { tilt: -14 })}${go('M260 80Q280 60 270 40', C.orange, 3)}${T(250, 30, 'はなを あげる', 'tx-s')}${cap('はなを あげて ゆっくりに')}`,
  };
  F['hel-ar-step4'] = {
    alt: 'さいごに レバーを あげ、はねの まわる いきおいで そっと すいへいに ちゃくちする',
    svg: `${sky()}${ground(140)}${stepBox('4')}${heli(160, 108, 1, { blur: true })}${go('M160 30V50', C.brown, 2.5)}${T(250, 60, 'そっと', 'tx-s')}${cap('はねの いきおいで そっと')}`,
  };
  F['hel-ar-tailstrike'] = {
    alt: 'きしゅを あげすぎると、しっぽの さきが じめんに あたる おそれが ある',
    svg: `${sky()}${ground(150)}${heli(176, 120, 0.9, { tilt: -26 })}<circle cx="80" cy="150" r="16" style="fill:none;stroke:${C.red};stroke-width:3"/>${ng(260, 50, 12)}${cap('あげすぎに ちゅうい')}`,
  };
  F['hel-ar-train'] = {
    alt: 'くんれんでは 500〜700フィート（やく 150〜210メートル）の たかさから れんしゅう する',
    svg: `${sky()}${ground(160)}${heli(100, 40, 0.5)}${go('M130 56L240 150', AIR, 2.5)}${L('M280 160V34')}${T(290, 100, 'やく 150〜', 'tx-s', 'end')}${T(290, 118, '210メートル', 'tx-s', 'end')}${cap('たかい ところから れんしゅう')}`,
  };
  F['hel-ar-look'] = {
    alt: 'かみの くるくると、はねの ない かみを おとして、どちらが ゆっくり おちるか くらべる',
    svg: `${kid(70, 30, 0.8)}<g transform="translate(170 50)"><path d="M0 0V30" style="stroke:${C.brown};stroke-width:4"/><path d="M0 0L-24 -8V4ZM0 0L24 -8V4Z" style="fill:${C.yellow}"/></g>${spin(170, 44, 30, 6, AIR, true, 2)}${go('M170 90V110', C.gray, 2)}
      <rect x="236" y="60" width="30" height="40" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/>${go('M251 110V150', C.gray, 2)}${T(170, 160, 'くるくる', 'tx-s')}${T(251, 170, 'かみ', 'tx-s')}${cap('どっちが ゆっくり？')}`,
  };

  // ---------- れきし ----------
  F['helicopter-history'] = {
    alt: '1909ねんの とべなかった ヘリコプター、1939ねんの VS-300、いまの ドクターヘリ',
    svg: `<rect x="34" y="90" width="40" height="50" style="fill:${C.brown}"/><path d="M54 90V50M18 54H90M22 64H86" style="stroke:${ROTOR};stroke-width:3"/>${T(54, 162, '1909', 'tx-s')}
      ${heli(160, 110, 0.7, { body: C.gray })}${T(160, 162, '1939', 'tx-s')}${heli(270, 110, 0.7, { body: '#fff', stripe: true })}${T(270, 162, 'いま', 'tx-s')}${cap('ヘリコプターの あゆみ')}`,
  };
  F['hel-hi-runway'] = {
    alt: 'ひこうきは かっそうろが ない やまの なかに おりられない。ヘリコプターなら おりられる',
    svg: `${sky()}<path d="M4 160L90 60L170 150L240 80L316 150V174H4Z" style="fill:${C.green}"/>${plane(80, 40, 0.5)}${ng(130, 40, 10)}${heli(240, 50, 0.5)}${go('M240 76V96', C.gray, 2.5)}${ok(285, 50, 10)}${cap('かっそうろが なくても おりられる')}`,
  };
  F['hel-hi-dream'] = {
    alt: 'シコルスキーは、まっすぐ あがり おりできる のりものなら ひとを たすけに いけると かんがえた',
    svg: `${adult(80, 60, 0.9, { shirt: C.gray })}${say(130, 20, 170, 44, 'たすけに いける', 110, 70)}${heli(230, 120, 0.6)}${cap('たすけに いける のりもの')}`,
  };
  F['hel-hi-1909'] = {
    alt: '1909ねん、はねを 2つ かさねた ヘリコプター。もちあがらず とべなかった',
    svg: `${yearChip(160, 20, '1909ねん')}<rect x="130" y="90" width="60" height="60" style="fill:${C.brown}"/><path d="M160 90V50" style="stroke:${ROTOR};stroke-width:3"/><path d="M90 52H230M96 66H224" style="stroke:${ROTOR};stroke-width:3"/>${ground(150)}${T(250, 120, '…', 'tx-b')}${cap('もちあがらない')}`,
  };
  F['hel-hi-1910'] = {
    alt: '1910ねんの 2だいめも、パイロットを のせないで やっと うくくらい',
    svg: `${yearChip(160, 20, '1910ねん')}<rect x="130" y="94" width="60" height="50" style="fill:${C.brown}"/><path d="M160 94V50" style="stroke:${ROTOR};stroke-width:3"/><path d="M84 52H236M92 66H228" style="stroke:${ROTOR};stroke-width:3"/>${ground(150)}${go('M160 172V156', UP, 2)}${ng(240, 110, 10)}${T(260, 140, 'ひとは のれない', 'tx-s')}${cap('やっと うくだけ')}`,
  };
  F['hel-hi-patent'] = {
    alt: '1931ねんに とっきょを だし、1935ねんに みとめられた',
    svg: `<rect x="60" y="30" width="110" height="140" rx="4" style="fill:#fff;stroke:${C.gray};stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M76 ${110 + i * 12}H154" style="stroke:${C.grayL};stroke-width:3"/>`).join('')}<g transform="translate(115 70) scale(0.4)">${heli(0, 0, 1, { body: '#fff' })}</g>${T(240, 80, '1931 だす', 'tx-s')}${T(240, 120, '1935 みとめ', 'tx-s')}${cap('とっきょ')}`,
  };
  F['hel-hi-1939'] = {
    alt: '1939ねん、VS-300が 4ほんの ロープに つながれ、すうセンチの たかさで やく 10びょう うかんだ',
    svg: `${yearChip(160, 20, '1939ねん')}${ground(150)}${heli(160, 118, 1, { body: C.gray })}${[-60, -30, 30, 60].map(dx => line(`M${160 + dx * 0.6} 140L${160 + dx * 1.6} 150`, C.brown, 2)).join('')}${T(270, 110, 'やく 10びょう', 'tx-s')}${cap('ロープで つないで すこし うく')}`,
  };
  F['hel-hi-crash'] = {
    alt: 'さいしょの VS-300は まえに すすめず、1939ねん 12がつ かぜで ひっくりかえった',
    svg: `${ground(150)}${heli(160, 120, 1, { body: C.gray, tilt: 70 })}${go('M40 90H90', AIR, 3)}${go('M40 110H90', AIR, 3)}${cap('かぜで ひっくりかえる')}`,
  };
  F['hel-hi-1941'] = {
    alt: '1940ねんに ロープなしで とび、1941ねんには 1じかん32ふん とびつづけて せかいきろく',
    svg: `${yearChip(160, 20, '1941ねん')}${sky()}${yearChip(160, 20, '1941ねん')}${heli(110, 90, 0.9, { body: C.gray })}<circle cx="250" cy="90" r="34" style="fill:#fff;stroke:${C.gray};stroke-width:2"/><path d="M250 90V64M250 90L268 104" style="stroke:${ROTOR};stroke-width:3"/>${T(250, 150, '1じかん32ふん', 'tx-s')}${cap('せかいきろく')}`,
  };
  F['hel-hi-1944'] = {
    alt: '1942ねん、131きの ちゅうもん。1944ねん、はじめての ヘリコプターでの きゅうじょ',
    svg: `${yearChip(80, 20, '1942ねん')}${yearChip(240, 20, '1944ねん')}${[0, 1, 2, 3, 4, 5].map(i => heli(30 + (i % 3) * 50, 70 + Math.floor(i / 3) * 40, 0.28, { body: C.gray })).join('')}${heli(240, 80, 0.6, { body: C.gray })}<path d="M240 100V136" style="stroke:${C.gray};stroke-width:2"/>${face(240, 146, 0.4)}${cap('たくさん つくり、ひとを たすける')}`,
  };
  F['hel-hi-1951'] = {
    alt: '1951ねん、ガスタービン エンジンで とぶ はじめての ヘリコプター',
    svg: `${yearChip(160, 20, '1951ねん')}${sky()}${yearChip(160, 20, '1951ねん')}${heli(140, 100, 1.1)}<rect x="130" y="62" width="30" height="12" rx="4" style="fill:${C.gray}"/>${L('M150 62L220 40')}${T(260, 44, 'タービン', 'tx-s')}${cap('タービンエンジンへ')}`,
  };
  F['hel-hi-museum'] = {
    alt: 'VS-300は 1943ねんに はくぶつかんへ おくられ、いまも かざられて いる',
    svg: `<path d="M40 70L160 30L280 70Z" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/><rect x="50" y="70" width="220" height="90" style="fill:#fff;stroke:${C.brown};stroke-width:2"/>${heli(160, 124, 0.7, { body: C.gray })}${cap('はくぶつかんに ある')}`,
  };
  F['hel-hi-doctor'] = {
    alt: 'おいしゃさんと かんごしさんが のる ドクターヘリ。2001ねんどに 5けんで はじまった',
    svg: `${sky()}${hospital(250, 90, 0.8)}${heli(110, 80, 1, { body: '#fff', stripe: true })}${T(110, 150, 'ドクターヘリ', 'tx-s')}${cap('おいしゃさんを はこぶ')}`,
  };
  F['hel-hi-table'] = {
    alt: 'ヘリコプターの れきしの ひょう',
    svg: `${tw(14, 8, 292, 168, [['とし', 'だれ', 'なにを'], ['1909・1910', 'シコルスキー', 'とべない'], ['1939・1940', 'シコルスキー', 'はね 1つ'], ['1942・1944', 'りくぐん', 'りょうさん'], ['1951', 'カマン', 'タービン'], ['2001', 'にほん', 'ドクターヘリ']], [96, 100, 96])}`,
  };
  F['hel-hi-look'] = {
    alt: 'むかしの VS-300と いまの ヘリコプターの しっぽや はねを くらべる。とおくから みる',
    svg: `${heli(90, 90, 0.75, { body: C.gray })}${T(90, 150, 'むかし', 'tx-s')}${heli(240, 90, 0.75, { body: '#fff', stripe: true, tail: 'fen' })}${T(240, 150, 'いま', 'tx-s')}${cap('くらべて みよう')}`,
  };

  // ---------- ことば ----------
  F['helicopter-words'] = {
    alt: 'ヘリコプターは「らせん」と「つばさ」を あわせた ことば',
    svg: `${chip(70, 70, 'ヘリコ', C.pale, 36)}${T(130, 76, '＋', 'tx-b')}${chip(190, 70, 'プター', '#d6ecdf', 36)}${T(70, 128, 'らせん', 'tx-s')}${T(190, 128, 'つばさ', 'tx-s')}${heli(270, 120, 0.45)}${cap('まわる つばさ')}`,
  };
  F['hel-wd-1861'] = {
    alt: '1861ねん、フランスの ポントン・ダメクールが ことばを つくった',
    svg: `${yearChip(160, 20, '1861ねん')}${adult(90, 50, 0.9, { shirt: C.blue })}${say(140, 50, 150, 40, 'エリコプテール', 110, 80)}${cap('フランスで うまれた ことば')}`,
  };
  F['hel-wd-parts'] = {
    alt: '「ヘリコ」は らせん、「プター」は つばさ',
    svg: `<path d="M40 60q20 -30 40 0t40 0" style="fill:none;stroke:${C.orange};stroke-width:6"/>${T(80, 110, 'ヘリコ', 'tx')}${T(80, 134, 'らせん', 'tx-s')}<path d="M190 70Q230 30 280 60Q240 60 200 80Z" style="fill:${C.green}"/>${T(240, 110, 'プター', 'tx')}${T(240, 134, 'つばさ', 'tx-s')}${cap('らせん ＋ つばさ')}`,
  };
  F['hel-wd-table'] = {
    alt: 'ことばの ひょう。ヘリコは らせん、プターは つばさ、あわせて らせんの つばさ',
    svg: `${tw(20, 20, 280, 150, [['ことば', 'ギリシャご', 'いみ'], ['ヘリコ', 'ヘリコス', 'らせん'], ['プター', 'プテロン', 'つばさ'], ['ヘリコプター', 'あわせる', 'らせんの つばさ']], [100, 80, 100])}`,
  };
  F['hel-wd-split'] = {
    alt: 'ことばの きれめは「ヘリ・コプター」では なく「ヘリコ・プター」',
    svg: `${T(160, 60, 'ヘリ ｜ コプター', 'tx-b')}${ng(40, 52, 12)}${T(160, 130, 'ヘリコ ｜ プター', 'tx-b')}${ok(40, 122, 12)}${cap('きれめは ここ')}`,
  };
  F['hel-wd-helix'] = {
    alt: 'ヘリックスは らせんの かたちの もの。はしらの あたまの うずまきの かざりにも つかわれた',
    svg: `<rect x="60" y="80" width="80" height="90" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/><rect x="40" y="60" width="120" height="20" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/><path d="M50 70q-14 0 -14 10t10 8t4 -10" style="fill:none;stroke:${C.gray};stroke-width:3"/><path d="M150 70q14 0 14 10t-10 8t-4 -10" style="fill:none;stroke:${C.gray};stroke-width:3"/>
      <path d="M210 40q30 10 0 20t0 20t0 20t0 20t0 20" style="fill:none;stroke:${C.orange};stroke-width:5"/>${cap('らせんの かたち')}`,
  };
  F['hel-wd-ptero'] = {
    alt: 'そらを とんだ よくりゅう プテロダクティルスの「プテロ」も つばさ',
    svg: `<path d="M160 90L60 60L90 100L160 100L230 100L260 60Z" style="fill:${C.brown}"/><path d="M150 96Q160 80 176 82L210 76L180 92Z" style="fill:${C.brown}"/><circle cx="182" cy="84" r="2" class="coal"/>${T(160, 140, 'プテロ ＋ ダクティルス', 'tx-s')}${T(160, 160, 'つばさ ＋ ゆび', 'tx-s')}${cap('こちらも つばさ')}`,
  };
  F['hel-wd-verne'] = {
    alt: 'ヘリコプターと いう ことばは、いまの ヘリコプターが できるより ずっと まえに うまれた',
    svg: `<rect x="40" y="50" width="90" height="110" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>${[0, 1, 2, 3].map(i => `<path d="M54 ${76 + i * 20}H116" style="stroke:${C.gray};stroke-width:2"/>`).join('')}${go('M150 100H190', C.gray, 2.5)}${heli(250, 110, 0.6)}${T(85, 180, 'ことばが さき', 'tx-s')}${T(250, 160, 'のりものは あと', 'tx-s')}`,
  };
  F['hel-wd-chopper'] = {
    alt: 'えいごでは チョッパーとも よぶ。あわだてきとも よばれた',
    svg: `${heli(100, 100, 0.8)}${T(100, 160, 'チョッパー', 'tx-s')}<path d="M230 50V110" style="stroke:${C.gray};stroke-width:4"/><path d="M230 110q-24 30 0 46q24 -16 0 -46" style="fill:none;stroke:${C.gray};stroke-width:3"/>${T(230, 176, 'あわだてき', 'tx-s')}`,
  };
  F['hel-wd-law'] = {
    alt: 'にほんの ほうりつでは、こうくうきを ひこうき、かいてんよく こうくうき、かっくうき、ひこうせんに わける',
    svg: `${chip(50, 90, 'ひこうき', C.grayL, 34)}${chip(125, 90, 'かいてん', '#d6ecdf', 34)}${chip(200, 90, 'かっくう', C.grayL, 34)}${chip(275, 90, 'ひこうせん', C.grayL, 34)}${T(125, 140, 'ヘリコプター', 'tx-s')}${cap('ほうりつの なかま わけ')}`,
  };
  F['hel-wd-fixed'] = {
    alt: 'ひこうきの つばさは うごかない。ヘリコプターの つばさ（はね）は まわる',
    svg: `${sky()}${plane(90, 90, 0.9)}${T(90, 140, 'うごかない', 'tx-s')}${heli(240, 100, 0.8, { blur: true })}${spin(240, 70, 60, 7, AIR, true, 2.5)}${T(240, 150, 'まわる', 'tx-s')}${cap('つばさが まわる')}`,
  };
  F['hel-wd-same'] = {
    alt: 'のりものの なまえに うく しくみが はいって いる。ヘリコプターは まわる つばさ、エアロプレーンは くうきと たいらな めん',
    svg: `${heli(90, 90, 0.7)}${T(90, 150, 'まわる つばさ', 'tx-s')}${plane(240, 90, 0.8)}${T(240, 150, 'くうきと たいらな めん', 'tx-s')}${cap('なまえに しくみが ある')}`,
  };
  F['hel-wd-look'] = {
    alt: '「ヘリコ」「プター」と てを たたいて いって みる',
    svg: `${kid(90, 50, 0.9, { arms: 'up' })}${say(150, 40, 150, 40, 'ヘリコ・プター', 120, 60)}${T(220, 130, 'パン パン', 'tx')}${cap('てを たたいて いって みよう')}`,
  };
})();
