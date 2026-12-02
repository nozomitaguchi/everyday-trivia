// しんぞう: きほん（trivia/heart-basics.md）と、heart3・heart4 で つかう どうぐ（window.AHA_HEART）
// 色の約束（figures-heart.js と おなじ）：さんその おおい ち＝あか、さんその へった ち＝むらさき、
// ろっこつ・むねの ほね＝うすい はいいろ、はい＝もも。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const RED = '#c9634e', PUR = '#8f83bf', O2 = '#e5b844', INK = '#5b5a52', GRAY = '#8c979b', BLUE = '#6a98bd', GREEN = '#2e8a63', ORANGE = '#e09d62', PINK = '#e3aab2';
  // H・V を L に なおす（やじるしの むきを ただしく だすため）
  const absHV = d => {
    let x = 0, y = 0;
    return d.replace(/([MLHVC])([^MLHVC]*)/g, (m, c, args) => {
      const n = (args.match(/-?\d+(\.\d+)?/g) || []).map(Number);
      if (c === 'H') { x = n[n.length - 1]; return `L${x} ${y}`; }
      if (c === 'V') { y = n[n.length - 1]; return `L${x} ${y}`; }
      if (n.length >= 2) { x = n[n.length - 2]; y = n[n.length - 1]; }
      return m;
    });
  };
  const go = (d0, col = INK, w = 3, dash = '') => {
    const d = absHV(d0);
    const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
    const x2 = n[n.length - 2], y2 = n[n.length - 1], x1 = n[n.length - 4], y1 = n[n.length - 3];
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), si = Math.sin(a);
    const L = 9 + w * 1.4, H = 4 + w;
    const tx = x2 + c * L * 0.5, ty = y2 + si * L * 0.5, bx = tx - c * L, by = ty - si * L;
    const head = `<path d="M${tx.toFixed(1)} ${ty.toFixed(1)}L${(bx - si * H).toFixed(1)} ${(by + c * H).toFixed(1)}L${(bx + si * H).toFixed(1)} ${(by - c * H).toFixed(1)}Z" style="fill:${col};stroke:none"/>`;
    return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>${head}`;
  };
  const line = (d, col = INK, w = 2, dash = '') => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>`;
  const card = (x, y, w, h, fill = '#fffdf8') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${fill};stroke:${INK};stroke-width:1.4"/>`;

  // しんぞう（まえから）。rot：さきの むき（どの かず ひだりへ かたむくか。えでは みる ひとの みぎが からだの ひだり）
  const HALL = 'M0 30C-40 4-46 -26-22 -34C-10 -38-2 -30 0 -22C2 -30 10 -38 22 -34C46 -26 40 4 0 30Z';
  const heart = (x, y, s = 1, o = {}) => {
    const rot = o.rot || 0;
    const fill = o.fill || RED;
    const beat = o.beat ? `<path d="M-46 -14q-8 10 0 20M46 -14q8 10 0 20" style="fill:none;stroke:${RED};stroke-width:${2.4 / s};stroke-linecap:round"/>` : '';
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${beat}<path d="${HALL}" style="fill:${fill};stroke:#7a3a2e;stroke-width:${1.6 / s};stroke-linejoin:round"/>
      <path d="M-12 -24q-10 2-12 14" style="fill:none;stroke:#fffdf8;stroke-width:${2.4 / s};stroke-linecap:round;opacity:.55"/></g>`;
  };
  // ほんものに ちかい しんぞう（えんすい）。さきが みぎした（からだの ひだりした）
  const realHeart = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">
      <path d="M-26 -30C-10 -40 22 -38 32 -22C42 -6 34 18 18 36L12 44C4 30-18 16-30 0C-40 -14-36 -24-26 -30Z" style="fill:${RED};stroke:#7a3a2e;stroke-width:${1.6 / s};stroke-linejoin:round"/>
      <path d="M-14 -34C-14 -46-6 -52 2 -52M4 -36C6 -48 14 -52 22 -50" style="fill:none;stroke:#b45a48;stroke-width:${6 / s};stroke-linecap:round"/>
      <path d="M-18 -18C-2 -6 10 14 12 34" style="fill:none;stroke:#fffdf8;stroke-width:${1.6 / s};opacity:.6;stroke-dasharray:3 3"/></g>`;

  // むね（まえから）。(x,y) は くびの つけね、s は おおきさ
  const chest = (x, y, s = 1, o = {}) => {
    const ribs = [0, 1, 2, 3, 4, 5].map(i => {
      const yy = 22 + i * 18;
      return `<path d="M-8 ${yy}C-30 ${yy - 4}-60 ${yy + 2}-74 ${yy + 22}M8 ${yy}C30 ${yy - 4} 60 ${yy + 2} 74 ${yy + 22}" style="fill:none;stroke:#b9b2a2;stroke-width:${3.2 / s};stroke-linecap:round"/>`;
    }).join('');
    const lungs = o.lungs === false ? '' : `<path d="M-14 14C-40 10-68 40-68 100C-68 128-40 136-14 124Z" style="fill:${PINK};opacity:.75"/><path d="M14 14C40 10 68 40 68 100C68 128 40 136 14 124Z" style="fill:${PINK};opacity:.75"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-24 -8C-50 -4-86 4-92 30L-96 150H96L92 30C86 4 50 -4 24 -8Z" style="fill:#f3d2b5;stroke:#5b4a3a;stroke-width:${1.6 / s}"/>
      ${lungs}${ribs}
      <rect x="-8" y="6" width="16" height="108" rx="6" style="fill:#e6e0d2;stroke:#9a9384;stroke-width:${1.2 / s}"/></g>`;
  };

  // こども（まえむき）。o.hand: 'l'|'r'|'c' むねの どこに てを あてるか
  const kidFront = (x, y, s = 1, o = {}) => {
    const skin = '#f3d2b5', shirt = o.shirt || BLUE;
    const L = (d, c, w) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
    const hx = o.hand === 'l' ? 8 : o.hand === 'r' ? -8 : 0;
    const arm = o.hand ? L(`M-14 -74L-24 -54L${hx - 4} -62`, skin, 6) : L('M-14 -74L-20 -44', skin, 6);
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${L('M-6 -40L-7 0', '#4d5b7a', 8)}${L('M6 -40L7 0', '#4d5b7a', 8)}
      <rect x="-16" y="-82" width="32" height="46" rx="11" style="fill:${shirt}"/>
      ${L('M14 -74L20 -44', skin, 6)}${arm}
      <circle cx="0" cy="-100" r="17" style="fill:${skin};stroke:#5b4a3a;stroke-width:1.4"/>
      <path d="M-17 -102C-17 -120 17 -120 17 -102C10 -112-10 -112-17 -102Z" style="fill:#7a5236"/>
      <circle cx="-6" cy="-100" r="2" style="fill:#33322e"/><circle cx="6" cy="-100" r="2" style="fill:#33322e"/>
      <path d="M-4 -92q4 3 8 0" style="fill:none;stroke:#5b4a3a;stroke-width:1.4;stroke-linecap:round"/></g>`;
  };

  window.AHA_HEART = { T, go, line, card, heart, realHeart, chest, kidFront, RED, PUR, O2, INK, GRAY, BLUE, GREEN, ORANGE, PINK };

  // ================= いちばん うえ =================
  F['heart-basics'] = {
    alt: 'しんぞうは むねの まんなか、むねの ほねの うしろで、ひだりと みぎの はいの あいだに ある。とがった さきが ひだりしたを むいて いる',
    box: '0 0 320 230',
    svg: `
      ${chest(160, 50, 1)}
      ${realHeart(166, 130, 0.62)}
      ${T(160, 24, 'しんぞうは むねの まんなか', 'tx-b')}
      ${go('M252 186C232 196 210 190 196 172', INK, 2)}
      ${T(262, 212, 'さきだけ ひだりを むく', 'tx-s')}
      ${T(40, 214, 'みぎ', 'tx-s')}${T(282, 70, 'ひだり', 'tx-s')}`,
  };

  // ================= どこに ある =================
  F['hbx-where'] = {
    alt: 'しんぞうは、むねの まんなかを たてに とおる ほね（きょうこつ）の うしろ、ひだりと みぎの はいの あいだに ある',
    box: '0 0 320 230',
    svg: `
      ${chest(160, 40, 1)}
      ${realHeart(166, 120, 0.62)}
      ${go('M60 30C90 40 110 60 124 76', INK, 2)}${T(40, 22, 'はい', 'tx', 'start')}
      ${go('M276 30C236 34 200 50 170 64', INK, 2)}${T(300, 22, 'むねの ほね', 'tx', 'end')}
      ${T(160, 214, 'はいと はいの あいだ、ほねの うしろ', 'tx-s')}`,
  };

  F['hbx-apex'] = {
    alt: 'しんぞうの したの とがった さき（しんせん）は、むねの ほねの すぐ ひだりに ある。まんなかに あって、さきが ひだりに よって いる',
    box: '0 0 320 220',
    svg: `
      ${line('M160 20V200', GRAY, 1.6, '5 5')}
      ${T(160, 214, 'からだの まんなかの せん', 'tx-s')}
      ${realHeart(162, 106, 1.25)}
      <circle cx="178" cy="158" r="8" style="fill:none;stroke:${O2};stroke-width:3"/>
      ${go('M262 168C230 172 206 166 190 160', INK, 2)}
      ${T(268, 162, 'さき', 'tx', 'start')}${T(268, 180, '（しんせん）', 'tx-s', 'start')}
      ${T(30, 50, 'みぎ', 'tx-s', 'start')}${T(290, 50, 'ひだり', 'tx-s', 'end')}`,
  };

  F['hbx-pmi'] = {
    alt: 'しんぞうが むねの かべを いちばん つよく うつ ところは、ひだりの 5ばんめと 6ばんめの ろっこつの あいだで、さこつの まんなかから おろした せんの あたり',
    box: '0 0 320 230',
    svg: `
      ${chest(160, 40, 1, { lungs: false })}
      ${line('M232 30V196', BLUE, 1.6, '4 4')}
      ${T(232, 22, 'さこつの まんなかの せん', 'tx-s')}
      <circle cx="226" cy="150" r="10" style="fill:${RED};opacity:.85"/>
      <circle cx="226" cy="150" r="17" style="fill:none;stroke:${RED};stroke-width:2;opacity:.6"/>
      ${go('M110 190C150 196 196 180 214 160', INK, 2)}
      ${T(90, 206, '5ばんめと 6ばんめの', 'tx-s')}${T(90, 220, 'ろっこつの あいだ', 'tx-s')}`,
  };

  F['hbx-dextro'] = {
    alt: 'しんぞうの さきが みぎを むいて いる「うきょうしん」の ひとも いる。にんしん 1まん2000けんに 1けんくらい',
    box: '0 0 320 190',
    svg: `
      ${card(16, 20, 136, 140)}${card(168, 20, 136, 140)}
      ${line('M84 32V150', GRAY, 1.4, '4 4')}${line('M236 32V150', GRAY, 1.4, '4 4')}
      ${realHeart(86, 92, 0.72)}
      ${realHeart(234, 92, 0.72, { flip: true })}
      ${T(84, 178, 'ふつう：さきが ひだり', 'tx-s')}
      ${T(236, 178, 'うきょうしん：さきが みぎ', 'tx-s')}
      ${T(236, 40, '1まん2000けんに 1けん', 'tx-s')}`,
  };

  F['hbx-size'] = {
    alt: 'おとなの しんぞうは にぎりこぶしくらいの おおきさ（やく 12センチ・8センチ・6センチ）。おもさは やく 250〜350グラム',
    box: '0 0 320 200',
    svg: `
      <g transform="translate(92 100)">
        <path d="M-40 -30C-44 -50-20 -56-6 -50C6 -58 24 -56 30 -44C46 -44 50 -24 44 -6C48 14 36 40 6 44C-22 48-46 30-46 4C-50 -10-46 -22-40 -30Z" style="fill:#f3d2b5;stroke:#5b4a3a;stroke-width:1.6"/>
        <path d="M-30 -34C-24 -20-24 -6-30 4M-6 -48C0 -32 0 -16-4 -4M18 -46C22 -30 22 -14 18 -2" style="fill:none;stroke:#b98f6e;stroke-width:1.4"/>
      </g>
      ${T(92, 172, 'にぎりこぶし', 'tx')}
      ${T(160, 104, '≒', 'tx-b')}
      ${realHeart(236, 100, 1.05)}
      ${T(236, 172, 'しんぞう', 'tx')}
      ${T(160, 194, 'やく 12×8×6センチ、250〜350グラム', 'tx-s')}`,
  };

  // しんぞうの なか（よっつの へや）
  const rooms = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-70 -50H-4V-6H-70Z" style="fill:${PUR};opacity:.55;stroke:${INK};stroke-width:1.4"/>
      <path d="M4 -50H70V-6H4Z" style="fill:${RED};opacity:.55;stroke:${INK};stroke-width:1.4"/>
      <path d="M-70 0H-4V70C-30 66-60 40-70 0Z" style="fill:${PUR};stroke:${INK};stroke-width:1.4"/>
      <path d="M4 0H70C66 40 40 76 4 86Z" style="fill:${RED};stroke:${INK};stroke-width:1.4;${o.thick ? `stroke-width:${o.thick}` : ''}"/>
    </g>`;

  F['hbx-rooms'] = {
    alt: 'しんぞうは みぎと ひだりに わかれ、それぞれに ちを うけとる へや（しんぼう）と、ちを おしだす へや（しんしつ）が ある。あわせて よっつ',
    box: '0 0 320 230',
    svg: `
      ${rooms(160, 100, 1.1)}
      ${T(122, 76, 'しんぼう', 'tx-w')}${T(198, 76, 'しんぼう', 'tx-w')}
      ${T(122, 132, 'しんしつ', 'tx-w')}${T(198, 132, 'しんしつ', 'tx-w')}
      ${T(120, 30, 'みぎ', 'tx')}${T(200, 30, 'ひだり', 'tx')}
      ${T(70, 208, 'からだ → はいへ', 'tx-s')}${T(250, 208, 'はい → からだへ', 'tx-s')}
      ${T(160, 224, '（えは まえから みた むき）', 'tx-s')}`,
  };

  F['hbx-wall'] = {
    alt: 'ひだりの しんしつの かべは、みぎより ずっと あつい。からだじゅうへの ながい みちに ちを おしだすから。はいへの みちは みじかいので、みぎは うすくて すむ',
    box: '0 0 320 210',
    svg: `
      <g transform="translate(160 100)">
        <path d="M-6 -60C-60 -56-90 -10-70 30C-56 56-24 66-6 60Z" style="fill:#fffdf8;stroke:${PUR};stroke-width:6"/>
        <path d="M6 -60C70 -56 100 0 74 40C58 64 26 72 6 66Z" style="fill:#fffdf8;stroke:${RED};stroke-width:20"/>
      </g>
      ${T(90, 102, 'みぎ', 'tx')}${T(90, 120, 'うすい', 'tx-s')}
      ${T(238, 102, 'ひだり', 'tx')}${T(238, 120, 'あつい', 'tx-s')}
      ${T(80, 196, 'はいへ（みじかい）', 'tx-s')}
      ${T(240, 196, 'からだじゅうへ（ながい）', 'tx-s')}`,
  };

  F['hbx-sa'] = {
    alt: 'みぎの しんぼうの かべの なかに ある「どうけっせつ」が、じぶんで リズムの あいずを だす。しんけいや ホルモンが なくても 1ぷんに やく 80〜100かい',
    box: '0 0 320 220',
    svg: `
      ${rooms(150, 110, 1)}
      <circle cx="96" cy="70" r="9" style="fill:${O2};stroke:#a5832a;stroke-width:1.5"/>
      ${[0, 1, 2].map(i => `<circle cx="96" cy="70" r="${16 + i * 9}" style="fill:none;stroke:${O2};stroke-width:2;opacity:${0.8 - i * 0.22}"/>`).join('')}
      ${go('M40 30C60 40 74 52 86 62', INK, 2)}
      ${T(30, 22, 'どうけっせつ', 'tx', 'start')}
      ${T(270, 30, 'ピッ ピッ ピッ', 'tx')}
      ${T(270, 48, 'じぶんで あいず', 'tx-s')}
      ${T(160, 210, 'なにも しなくても 1ぷんに やく 80〜100かい', 'tx-s')}`,
  };

  F['hbx-mito'] = {
    alt: 'しんぞうの きんにくの さいぼうには、エネルギーの もとを つくる ミトコンドリアが たくさん ある。さんそを つかって つくる',
    box: '0 0 320 200',
    svg: `
      <rect x="30" y="40" width="260" height="100" rx="20" style="fill:#e8a89c;stroke:#9c4f43;stroke-width:1.6"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => {
        const cx = 56 + (i % 6) * 42, cy = i < 6 ? 70 : 110;
        return `<ellipse cx="${cx}" cy="${cy}" rx="15" ry="9" style="fill:${ORANGE};stroke:#9c5d2a;stroke-width:1.2"/><path d="M${cx - 9} ${cy}q3 -5 6 0t6 0t6 0" style="fill:none;stroke:#9c5d2a;stroke-width:1"/>`;
      }).join('')}
      ${T(160, 30, 'しんぞうの きんにくの さいぼう', 'tx')}
      ${T(160, 166, 'オレンジ＝ミトコンドリア', 'tx')}
      ${T(160, 186, 'さんそで エネルギーを つくる', 'tx-s')}`,
  };

  F['hbx-coronary'] = {
    alt: 'しんぞうの きんにくは、なかの ちから じかに さんそを もらうのでは ない。だいどうみゃくから わかれた みぎと ひだりの かんどうみゃくが、ひょうめんを まわって ちを とどける',
    box: '0 0 320 236',
    svg: `
      <path d="M150 64C150 30 172 18 196 24C214 28 222 40 222 52" style="fill:none;stroke:${RED};stroke-width:14;stroke-linecap:round"/>
      ${realHeart(160, 122, 1.25)}
      ${line('M150 70C120 80 104 110 112 150', '#f0e2b0', 4)}
      ${line('M158 70C190 74 206 100 200 140M178 76C176 110 180 140 186 166', '#f0e2b0', 4)}
      ${T(226, 22, 'だいどうみゃく', 'tx', 'start')}
      ${go('M60 120C80 120 96 122 106 126', INK, 2)}${T(14, 112, 'かんどうみゃく', 'tx-s', 'start')}${T(14, 126, '（みぎ）', 'tx-s', 'start')}
      ${go('M268 186C250 176 220 160 204 146', INK, 2)}${T(306, 200, 'かんどうみゃく（ひだり）', 'tx-s', 'end')}
      ${T(160, 226, 'しんぞうの ための ちは、そとがわの くだから', 'tx-s')}`,
  };

  F['hbx-count'] = {
    alt: '1ぷんに 70かい うつと すると、1にちに やく 10まんかい、1ねんに 4000まんかい たらず、80ねんで やく 30おくかい',
    box: '0 0 320 210',
    svg: `
      ${[['1にち', 'やく 10まんかい', 1], ['1ねん', '4000まんかい たらず', 2], ['80ねん', 'やく 30おくかい', 3]].map(([a, b, k], i) => {
        const y = 30 + i * 58;
        return `${card(16, y, 288, 46)}${T(36, y + 29, a, 'tx-b', 'start')}
          ${Array.from({ length: k }, (_, j) => heart(106 + j * 15, y + 22, 0.18)).join('')}
          ${T(296, y + 29, b, 'tx', 'end')}`;
      }).join('')}
      ${T(160, 204, '1ぷんに 70かいとして けいさん', 'tx-s')}`,
  };

  F['hbx-volume'] = {
    alt: 'しんぞうは 1にちに やく 10まんかい うって、やく 2000ガロン（やく 7600リットル）の ちを からだじゅうに おくる',
    box: '0 0 320 200',
    svg: `
      ${heart(70, 96, 1, { beat: true })}
      ${go('M124 96H180', RED, 4)}
      <rect x="196" y="40" width="100" height="112" rx="8" style="fill:#fffdf8;stroke:${INK};stroke-width:1.6"/>
      <rect x="200" y="62" width="92" height="86" rx="6" style="fill:${RED};opacity:.75"/>
      ${T(246, 100, 'やく', 'tx-w')}${T(246, 122, '7600L', 'tx-w')}
      ${T(70, 172, '1にちに 10まんかい', 'tx-s')}
      ${T(246, 172, '1にちに おくる ち', 'tx-s')}
      ${T(160, 194, '2000ガロン ≒ 7600リットル', 'tx-s')}`,
  };

  F['hbx-first-beat'] = {
    alt: 'おなかの なかの あかちゃんの しんぞうは、じゅせいから 21〜22にちめに うちはじめる',
    box: '0 0 320 160',
    svg: `
      ${line('M24 100H296', INK, 2)}
      ${[0, 7, 14, 21, 28].map(d => `${line(`M${24 + d * 9.4} 94V106`, INK, 2)}${T(24 + d * 9.4, 126, `${d}にち`, 'tx-s')}`).join('')}
      <rect x="${24 + 21 * 9.4}" y="88" width="${9.4}" height="24" style="fill:${RED};opacity:.4"/>
      ${heart(24 + 21.5 * 9.4, 60, 0.42, { beat: true })}
      ${T(24, 82, 'じゅせい', 'tx-s', 'start')}
      ${T(160, 150, '21〜22にちめに ドックン', 'tx')}`,
  };

  F['hbx-animals'] = {
    alt: 'しんぞうの へやの かず：さかなは ふたつ、カエルなどは みっつ、おおくの はちゅうるいは みっつ（ワニは よっつ）、とりと ほにゅうるいは よっつ',
    box: '0 0 320 220',
    svg: `
      ${[['さかな', 2], ['カエル', 3], ['トカゲ', 3], ['ワニ', 4], ['とり', 4], ['ひと', 4]].map(([n, k], i) => {
        const x = 56 + (i % 3) * 104, y = i < 3 ? 70 : 170;
        let box = '';
        if (k === 2) box = `<rect x="${x - 22}" y="${y - 30}" width="44" height="18" rx="4" style="fill:${PINK};stroke:${INK};stroke-width:1.2"/><rect x="${x - 22}" y="${y - 8}" width="44" height="26" rx="4" style="fill:${RED};stroke:${INK};stroke-width:1.2"/>`;
        if (k === 3) box = `<rect x="${x - 22}" y="${y - 30}" width="21" height="18" rx="4" style="fill:${PINK};stroke:${INK};stroke-width:1.2"/><rect x="${x + 1}" y="${y - 30}" width="21" height="18" rx="4" style="fill:${PINK};stroke:${INK};stroke-width:1.2"/><rect x="${x - 22}" y="${y - 8}" width="44" height="26" rx="4" style="fill:${RED};stroke:${INK};stroke-width:1.2"/>`;
        if (k === 4) box = `<rect x="${x - 22}" y="${y - 30}" width="21" height="18" rx="4" style="fill:${PINK};stroke:${INK};stroke-width:1.2"/><rect x="${x + 1}" y="${y - 30}" width="21" height="18" rx="4" style="fill:${PINK};stroke:${INK};stroke-width:1.2"/><rect x="${x - 22}" y="${y - 8}" width="21" height="26" rx="4" style="fill:${RED};stroke:${INK};stroke-width:1.2"/><rect x="${x + 1}" y="${y - 8}" width="21" height="26" rx="4" style="fill:${RED};stroke:${INK};stroke-width:1.2"/>`;
        return `${box}${T(x, y + 38, n, 'tx')}${T(x, y + 54, `${k}へや`, 'tx-s')}`;
      }).join('')}
      ${T(160, 18, 'もも＝しんぼう　あか＝しんしつ', 'tx-s')}`,
  };

  F['hbx-fish'] = {
    alt: 'さかなの ちは ひとつの わだけを まわる。しんぞう → えら（さんそを とりこむ）→ からだ → しんぞう',
    box: '0 0 320 200',
    svg: `
      <rect x="40" y="80" width="40" height="40" rx="8" style="fill:${RED};stroke:${INK};stroke-width:1.4"/>
      ${T(60, 72, 'しんぞう', 'tx-s')}
      <path d="M150 40l20 14-20 14M150 60l20 14-20 14" style="fill:none;stroke:${RED};stroke-width:4;stroke-linecap:round"/>
      ${T(160, 30, 'えら', 'tx')}
      <rect x="230" y="84" width="70" height="40" rx="18" style="fill:#f0e2b0;stroke:${INK};stroke-width:1.4"/>
      ${T(265, 108, 'からだ', 'tx-k')}
      ${go('M80 90C100 66 122 58 142 58', PUR, 3)}
      ${go('M184 64C216 70 240 76 252 82', RED, 3)}
      ${go('M262 126C240 176 110 176 66 126', PUR, 3)}
      ${T(160, 192, 'わは ひとつ', 'tx')}`,
  };

  F['hbx-four'] = {
    alt: 'よっつの へやが あると、はいから きた さんその おおい ち（あか）と、からだから きた さんその すくない ち（むらさき）が まざらない',
    box: '0 0 320 200',
    svg: `
      ${rooms(160, 96, 0.95)}
      ${line('M160 40V180', '#fffdf8', 5)}
      ${T(160, 192, 'かべで わかれて いて まざらない', 'tx-s')}
      ${go('M24 60C50 60 70 66 84 76', PUR, 3)}${T(20, 48, 'からだから', 'tx-s', 'start')}
      ${go('M296 60C270 60 250 66 236 76', RED, 3)}${T(300, 48, 'はいから', 'tx-s', 'end')}`,
  };

  F['hbx-look'] = {
    alt: 'むねの まんなか・みぎ・ひだりの どこで「ドックン」が いちばん つよいか、よそう してから そっと てを あてて たしかめる',
    box: '0 0 320 230',
    svg: `
      ${kidFront(110, 214, 1.5, { hand: 'l', shirt: ORANGE })}
      ${card(196, 30, 112, 128)}
      ${T(252, 54, 'どこが つよい？', 'tx-s')}
      ${[['まんなか', 84], ['みぎ', 110], ['ひだり', 136]].map(([n, y]) => `<rect x="208" y="${y - 12}" width="14" height="14" rx="3" style="fill:#fffdf8;stroke:${INK};stroke-width:1.4"/>${T(230, y, n, 'tx', 'start')}`).join('')}
      ${T(252, 184, 'そっと あてる', 'tx-s')}${T(252, 200, 'つよく おさない', 'tx-s')}`,
  };
})();
