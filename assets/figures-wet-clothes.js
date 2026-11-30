// ふく: 透明な水でぬらしたのに、服の色が濃く見えるのはなぜか（trivia/clothes-wet-dark.md）
// かわいた ぬのは いとと くうきの すきまだらけ → さかいめで しろっぽく はねかえる → みずが すきまを うめると はねかえりが へる
// → おくの いろ（せんりょう）に すわれて くらく・あざやかに → おもての みずの まくが ひかりを とじこめる → しろい ぬのは すける → すなや コンクリートも。
// 色の約束：ひかり＝きいろの やじるし、はねかえる ひかり＝オレンジ、みず＝みずいろ、ぬの（かわいた）＝うすい あお、ぬの（ぬれた）＝こい あお。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const f1 = v => Math.round(v * 10) / 10;
  const C = {
    dry: '#a9c4da', wet: '#3f6f99', vivid: '#2f62a0', fiber: '#7fa3c4', air: '#fffdf8', water: '#cde2e8', waterD: '#6a98bd',
    light: '#e5b844', back: '#e09d62', ink: '#5b5a52', red: '#c9634e', green: '#2e8a63', blue: '#6a98bd', orange: '#e09d62',
    skin: '#f2c9a5', white: '#fbfaf5', gray: '#c9c7bf', grayD: '#7d7b74', paper: '#e3aab2', sand: '#e6cf9a', sandW: '#b69a62',
  };
  const arrow = (x1, y1, x2, y2, c = C.ink, w = 2.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.3;
    const p1 = [x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)];
    const p2 = [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)];
    const bx = x2 - h * 0.7 * Math.cos(a), by = y2 - h * 0.7 * Math.sin(a);
    return `<path d="M${f1(x1)} ${f1(y1)}L${f1(bx)} ${f1(by)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/><path d="M${f1(x2)} ${f1(y2)}L${f1(p1[0])} ${f1(p1[1])}L${f1(p2[0])} ${f1(p2[1])}Z" style="fill:${c}"/>`;
  };
  // おれせん（さいごだけ やじるし）
  const ray = (pts, c = C.light, w = 2.4) => {
    const segs = [];
    for (let i = 0; i < pts.length - 2; i++) segs.push(`M${pts[i][0]} ${pts[i][1]}L${pts[i + 1][0]} ${pts[i + 1][1]}`);
    const n = pts.length;
    return `<path d="${segs.join('')}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>${arrow(pts[n - 2][0], pts[n - 2][1], pts[n - 1][0], pts[n - 1][1], c, w)}`;
  };
  // Tシャツ（cx: まんなか、y: えりの たかさ、s: おおきさ）
  const SHIRT = 'M-22 0L-8 -4Q0 6 8 -4L22 0L40 16L30 30L22 22L22 70L-22 70L-22 22L-30 30L-40 16Z';
  const shirt = (cx, y, s, fill) => `<g transform="translate(${cx} ${y}) scale(${s})"><path d="${SHIRT}" style="fill:${fill}"/><path class="ln thin" d="${SHIRT}"/></g>`;
  // ぬれた しみ
  const splash = (cx, cy, r, fill) => {
    const pts = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2, rr = r * (i % 2 ? 0.82 : 1.05) * (1 + 0.08 * Math.sin(i * 2.3));
      pts.push(`${f1(cx + rr * Math.cos(a))} ${f1(cy + rr * Math.sin(a))}`);
    }
    return `<path d="M${pts.join('L')}Z" style="fill:${fill}"/>`;
  };
  // コップ
  const cup = (x, y, w = 34, h = 44, tilt = 0, water = true) => `<g transform="translate(${x} ${y}) rotate(${tilt})"><path d="M${-w / 2} ${-h}L${w / 2} ${-h}L${w / 2 - 4} 0L${-w / 2 + 4} 0Z" style="fill:#eef5f7;stroke:#8c939b;stroke-width:1.4"/>${water ? `<path d="M${-w / 2 + 2} ${-h * 0.6}L${w / 2 - 2} ${-h * 0.6}L${w / 2 - 4} 0L${-w / 2 + 4} 0Z" style="fill:${C.water};opacity:0.9"/>` : `<path d="M${-w / 2 + 1} ${-h}L${w / 2 - 1} ${-h}L${w / 2 - 2} ${-h * 0.75}L${-w / 2 + 2} ${-h * 0.75}Z" style="fill:${C.water};opacity:0.9"/>`}</g>`;
  const drop = (x, y, s = 1) => `<path d="M${x} ${y - 7 * s}Q${x + 5 * s} ${y} ${x} ${y + 4 * s}Q${x - 5 * s} ${y} ${x} ${y - 7 * s}Z" style="fill:${C.water};stroke:${C.waterD};stroke-width:1"/>`;
  // ぬのを ちかくで みた だんめん：いとの まるが ならび、すきまは くうき（しろ）か みず（みずいろ）
  const fibers = (x, y, w, h, gap, cols = 7, rows = 3, r = 12) => {
    const out = [`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:${gap};stroke:#8c939b;stroke-width:1.2"/>`];
    const dx = w / cols, dy = h / rows;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const cx = x + dx * (i + 0.5) + (j % 2 ? dx * 0.25 : -dx * 0.15), cy = y + dy * (j + 0.5);
      if (cx < x + r || cx > x + w - r) continue;
      out.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${r}" style="fill:${C.fiber};stroke:#4f7090;stroke-width:1"/>`);
    }
    return out.join('');
  };
  const kid = (x, y, s = 1, shirtFill = '#e3aab2') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="8" style="fill:${C.skin}"/><circle class="ln thin" cx="0" cy="-34" r="8"/><path d="M-9 -24h18l3 18h-24Z" style="fill:${shirtFill}"/><path class="ln thin" d="M-9 -24h18l3 18h-24Z"/><path class="ln" d="M-5 -6v6M5 -6v6"/></g>`;
  // ハンカチ（はんぶん ぬれた）
  const hanky = (x, y, w, h, dryC, wetC, half = true) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${dryC}"/>${half ? `<path d="M${x + w / 2} ${y}h${w / 2 - 4}q4 0 4 4v${h - 8}q0 4 -4 4h${-w / 2 + 4}Z" style="fill:${wetC}"/>` : ''}<rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`;

  F['clothes-wet-dark'] = {
    alt: 'うすい あおの Tシャツに コップの みずを こぼすと、ぬれた ところだけ こい あおに みえる',
    box: '0 0 320 200',
    svg: `${shirt(150, 40, 1.75, C.dry)}
      ${splash(158, 128, 26, C.wet)}
      ${cup(274, 56, 34, 44, -120, false)}
      ${drop(226, 96)}${drop(212, 110, 0.9)}${drop(198, 122, 0.8)}
      ${T(60, 186, 'かわいた ところ', 'tx-s')}
      ${arrow(62, 174, 106, 150, '#8c939b', 1.4)}
      ${T(250, 186, 'ぬれた ところは こい', 'tx-s')}
      ${arrow(232, 174, 184, 140, '#8c939b', 1.4)}`,
  };

  F['wd-half'] = {
    alt: 'あおい ハンカチを はんぶんだけ みずで ぬらすと、ぬれた がわだけ こく みえる。かわくと もとの うすい あおに もどる',
    box: '0 0 320 200',
    svg: `${hanky(20, 40, 170, 110, C.dry, C.wet)}
      ${T(62, 32, 'かわいた', 'tx')}
      ${T(148, 32, 'ぬれた', 'tx')}
      ${T(105, 172, 'ぬれた がわだけ こく みえる', 'tx-s')}
      ${arrow(198, 95, 232, 95, C.ink, 2)}
      ${T(270, 32, 'かわくと', 'tx')}
      ${hanky(240, 50, 64, 90, C.dry, C.dry, false)}
      ${T(272, 162, 'もとの いろに', 'tx-s')}
      ${T(272, 176, 'もどる', 'tx-s')}`,
  };

  F['wd-clear'] = {
    alt: 'コップの みずは すきとおって いて、いろは ついて いない。それなのに、ぬれた ぬのは こく みえる',
    box: '0 0 320 200',
    svg: `${cup(80, 150, 60, 90)}
      ${T(80, 176, 'すきとおった みず', 'tx')}
      ${T(80, 192, 'いろは ついて いない', 'tx-s')}
      ${hanky(170, 60, 130, 90, C.dry, C.wet)}
      ${T(235, 50, 'なのに、ぬれると こい', 'tx-s')}
      ${arrow(118, 100, 162, 100, C.ink, 2)}`,
  };

  F['wd-dry-bounce'] = {
    alt: 'かわいた ぬのを ちかくで みると、いとと いとの あいだに くうきの すきまが たくさん ある。ひかりは いとと くうきの さかいめに あたる たびに はねかえる',
    box: '0 0 320 200',
    svg: `${fibers(20, 70, 280, 110, C.air)}
      ${ray([[124, 12], [96, 78]])}
      ${ray([[96, 78], [66, 28]], C.back, 2)}
      ${ray([[204, 12], [176, 72]])}
      ${ray([[176, 72], [148, 30]], C.back, 2)}
      ${ray([[284, 12], [250, 98]])}
      ${ray([[250, 98], [226, 44]], C.back, 2)}
      ${T(130, 18, 'ひかり', 'tx-s', 'start')}
      ${T(62, 22, 'はねかえる', 'tx-s', 'end')}
      ${T(20, 196, 'いと（あおい）', 'tx-s', 'start')}
      ${T(300, 196, 'しろい ところは くうきの すきま', 'tx-s', 'end')}`,
  };

  F['wd-whitish'] = {
    alt: 'かわいた ぬのでは、おくの いろに とどく まえに、ひかりが さかいめで はねかえって もどる。もどる ひかりには いろいろな いろが まざって いて、しろっぽい あおに みえる',
    box: '0 0 320 200',
    svg: `${fibers(20, 90, 190, 90, C.air, 5, 2, 13)}
      ${ray([[40, 20], [52, 94]], C.red, 2)}${ray([[48, 20], [60, 94]], C.green, 2)}${ray([[56, 20], [68, 94]], C.blue, 2)}
      ${ray([[54, 96], [74, 30]], C.red, 1.8)}${ray([[62, 96], [82, 30]], C.green, 1.8)}${ray([[70, 96], [90, 30]], C.blue, 1.8)}
      ${ray([[176, 20], [166, 140]], C.light, 2)}
      ${ray([[166, 140], [196, 44]], C.blue, 1.8)}
      ${T(20, 14, 'いろいろな いろの ひかり', 'tx-s', 'start')}
      ${T(96, 58, 'ぜんぶ もどる', 'tx-s', 'start')}
      ${T(202, 32, 'あおだけ もどる', 'tx-s', 'start')}
      <rect x="232" y="90" width="72" height="70" rx="6" style="fill:${C.dry}"/><rect class="ln thin" x="232" y="90" width="72" height="70" rx="6"/>
      ${T(268, 178, 'しろっぽい あお', 'tx')}
      ${arrow(212, 125, 228, 125, C.ink, 1.8)}`,
  };

  F['wd-index'] = {
    alt: 'ひかりの すすみにくさ（くっせつりつ）を くらべると、くうきは いちばん ひくく、みずは まんなか、ぬのの いとは たかい。いとと くうきは ちがいが おおきく、いとと みずは ちがいが ちいさい',
    box: '0 0 320 200',
    svg: `${T(160, 20, 'ひかりの すすみにくさ（くっせつりつ）', 'tx')}
      <path class="ln thin" d="M40 160H290"/>
      <rect x="60" y="130" width="50" height="30" style="fill:${C.air};stroke:#8c939b;stroke-width:1.2"/>
      <rect x="135" y="90" width="50" height="70" style="fill:${C.water};stroke:${C.waterD};stroke-width:1.2"/>
      <rect x="210" y="56" width="50" height="104" style="fill:${C.fiber};stroke:#4f7090;stroke-width:1.2"/>
      ${T(85, 124, '1', 'tx')}${T(160, 84, 'やく 1.33', 'tx')}${T(235, 50, 'たかい', 'tx')}
      ${T(85, 178, 'くうき', 'tx')}${T(160, 178, 'みず', 'tx')}${T(235, 178, 'ぬのの いと', 'tx')}
      ${T(160, 196, 'いとと みずの ほうが ちがいが ちいさい', 'tx-s')}`,
  };

  F['wd-wet-in'] = {
    alt: 'みずが すきまを うめると、いとの まわりは みずに なる。さかいめで はねかえる ひかりが へって、ひかりは ぬのの おくまで すすむ',
    box: '0 0 320 200',
    svg: `${fibers(20, 70, 280, 110, C.water)}
      ${ray([[70, 8], [92, 76], [110, 132], [122, 176]])}
      ${ray([[150, 8], [168, 70], [182, 124], [196, 176]])}
      ${ray([[230, 8], [240, 98], [252, 176]])}
      ${ray([[240, 98], [254, 50]], C.back, 1.4)}
      ${T(300, 22, 'ひかり', 'tx-s', 'end')}
      ${T(20, 196, 'すきまは みずで いっぱい', 'tx-s', 'start')}
      ${T(300, 196, 'おくまで すすむ', 'tx-s', 'end')}`,
  };

  F['wd-dye-absorb'] = {
    alt: 'かわいた ぬのでは もどって くる ひかりが おおい。ぬれた ぬのでは ひかりが おくで いろの もとに すいこまれ、もどって くる ひかりが すくない',
    box: '0 0 320 200',
    svg: `${T(80, 20, 'かわいた', 'tx')}${T(240, 20, 'ぬれた', 'tx')}
      ${fibers(10, 100, 140, 80, C.air, 4, 2, 12)}
      ${fibers(170, 100, 140, 80, C.water, 4, 2, 12)}
      ${[30, 60, 90, 120].map(x => ray([[x, 34], [x + 6, 98]], C.light, 2)).join('')}
      ${[30, 60, 90].map(x => ray([[x + 10, 98], [x + 20, 50]], C.back, 1.8)).join('')}
      ${[190, 220, 250, 280].map(x => ray([[x, 34], [x + 6, 98]], C.light, 2)).join('')}
      ${[192, 222, 252, 282].map((x, i) => `<path d="M${x + 4} 104L${x + 8} 150" style="stroke:${C.light};stroke-width:2;stroke-dasharray:3 3"/><circle cx="${x + 8}" cy="154" r="5" style="fill:${C.wet}"/>`).join('')}
      ${ray([[262, 98], [272, 50]], C.back, 1.8)}
      ${T(80, 196, 'もどる ひかりが おおい', 'tx-s')}
      ${T(240, 196, 'おくで すいこまれる', 'tx-s')}`,
  };

  F['wd-saturated'] = {
    alt: 'かわいた あおい シャツは しろが まざった しろっぽい あお。ぬれると しろっぽさが とれて、こくて あざやかな あおに なる',
    box: '0 0 320 200',
    svg: `${shirt(80, 34, 1.5, C.dry)}
      ${shirt(240, 34, 1.5, C.vivid)}
      ${arrow(140, 100, 180, 100, C.ink, 2)}
      ${T(80, 168, 'かわいた', 'tx')}${T(80, 186, 'しろっぽい あお', 'tx-s')}
      ${T(240, 168, 'ぬれた', 'tx')}${T(240, 186, 'こくて あざやかな あお', 'tx-s')}`,
  };

  F['wd-tir'] = {
    alt: 'おもてが うすい みずの まくで おおわれて いると、したで はねかえった ひかりの うち、ななめの ひかりは みずと くうきの さかいめで そとへ でられず、したへ はねかえされる',
    box: '0 0 320 200',
    svg: `<rect x="10" y="150" width="300" height="40" style="fill:${C.dry}"/>
      <path d="M10 150Q30 144 50 150T90 150T130 150T170 150T210 150T250 150T290 150L310 150" style="fill:none;stroke:#4f7090;stroke-width:1.4"/>
      <rect x="10" y="96" width="300" height="54" style="fill:${C.water};opacity:0.85"/>
      <path d="M10 96H310" style="stroke:${C.waterD};stroke-width:1.6"/>
      ${ray([[150, 148], [156, 40]], C.light, 2.4)}
      ${ray([[150, 148], [200, 96], [250, 146]], C.back, 2.4)}
      ${ray([[150, 148], [104, 96], [58, 146]], C.back, 2.4)}
      ${T(170, 48, 'まっすぐに ちかい ひかりは でられる', 'tx-s', 'start')}
      ${T(300, 88, 'ななめの ひかりは もどされる', 'tx-s', 'end')}
      ${T(20, 120, 'みずの まく', 'tx-s', 'start')}
      ${T(20, 182, 'ぬの・じめん', 'tx-s', 'start')}
      ${T(20, 26, 'くうき', 'tx-s', 'start')}`,
  };

  // はねかえった ひかりの おうぎ：まんなか（きいろ）は でられる、そと（オレンジ）は もどされる
  F['wd-half-back'] = {
    alt: 'ざらざらの めんで あちこちへ はねかえった ひかりの うち、やく はんぶん（0.475）は、みずの まくの おもてで ぜんはんしゃして したへ もどされる',
    box: '0 0 320 200',
    svg: (() => {
      const cx = 160, cy = 160, R = 110, out = [];
      out.push(`<rect x="20" y="70" width="280" height="90" style="fill:${C.water};opacity:0.8"/><path d="M20 70H300" style="stroke:${C.waterD};stroke-width:1.6"/><rect x="20" y="160" width="280" height="14" style="fill:${C.dry}"/>`);
      for (let d = -80; d <= 80; d += 16) {
        const a = (d * Math.PI) / 180, inside = Math.abs(d) < 48.6;
        const yTop = 70, x = cx + Math.tan(a) * (cy - yTop);
        if (inside) out.push(ray([[cx, cy], [f1(cx + Math.sin(a) * R), f1(cy - Math.cos(a) * R)]], C.light, 2));
        else {
          const L = (cy - yTop) / Math.cos(a), lx = cx + Math.sin(a) * L;
          if (lx < 22 || lx > 298) { out.push(`<path d="M${cx} ${cy}L${f1(cx + Math.sin(a) * 120)} ${f1(cy - Math.cos(a) * 120)}" style="stroke:${C.back};stroke-width:2;stroke-linecap:round"/>`); continue; }
          out.push(ray([[cx, cy], [f1(lx), yTop], [f1(lx + Math.sin(a) * 30), f1(yTop + Math.cos(a) * 30)]], C.back, 2));
        }
      }
      out.push(T(160, 194, 'やく はんぶん（0.475）が したへ もどされる', 'tx-s'));
      out.push(T(160, 20, 'でられる', 'tx-s'));
      out.push(T(20, 62, 'もどされる', 'tx-s', 'start'), T(300, 62, 'もどされる', 'tx-s', 'end'));
      return out.join('');
    })(),
  };

  F['wd-white-see'] = {
    alt: 'オレンジいろの おなかの うえの しろい シャツ。かわいて いると しろいが、ぬれると くろっぽく ならずに、したの オレンジいろが すけて みえる',
    box: '0 0 320 200',
    svg: `<rect x="35" y="44" width="90" height="110" rx="10" style="fill:${C.orange}"/>
      ${shirt(80, 40, 1.6, C.white)}
      <rect x="195" y="44" width="90" height="110" rx="10" style="fill:${C.orange}"/>
      ${shirt(240, 40, 1.6, C.white)}
      ${splash(240, 112, 26, '#efc398')}
      ${arrow(140, 100, 180, 100, C.ink, 2)}
      ${T(80, 176, 'かわいた：しろい', 'tx-s')}
      ${T(240, 176, 'ぬれた：したの いろが すける', 'tx-s')}
      ${T(80, 26, 'したは オレンジいろ', 'tx-s')}`,
  };

  F['wd-sand'] = {
    alt: 'かわいた すなが ひかりを はねかえす わりあいは 0.182、ぬれた すなは 0.091 で、ほぼ はんぶん。うすい はいいろの コンクリートも、ぬれると こい はいいろに みえる',
    box: '0 0 320 200',
    svg: `${T(90, 20, 'すなが はねかえす ひかり', 'tx-s')}
      <path class="ln thin" d="M20 150H170"/>
      <rect x="40" y="60" width="44" height="90" style="fill:${C.sand}"/>
      <rect x="104" y="105" width="44" height="45" style="fill:${C.sandW}"/>
      ${T(62, 54, '0.182', 'tx')}${T(126, 99, '0.091', 'tx')}
      ${T(62, 168, 'かわいた', 'tx-s')}${T(126, 168, 'ぬれた', 'tx-s')}
      ${T(95, 190, 'ぬれると ほぼ はんぶん', 'tx-s')}
      ${T(250, 20, 'コンクリート', 'tx-s')}
      <rect x="196" y="50" width="54" height="80" style="fill:#d7d5cd"/><rect x="250" y="50" width="54" height="80" style="fill:#8f8d86"/>
      <rect class="ln thin" x="196" y="50" width="108" height="80"/>
      ${T(223, 148, 'かわいた', 'tx-s')}${T(277, 148, 'ぬれた', 'tx-s')}`,
  };

  F['wd-exceptions'] = {
    alt: 'みずを つけて くらべると、つやの ある しろい ペンキは ほとんど かわらない。くろい ぬのは すこし つやが でただけ。うすい あおの ぬのは おおきく くらく なった',
    box: '0 0 320 200',
    svg: (() => {
      const items = [
        ['つやの ある', 'しろい ペンキ', '#f7f5ee', '#f1efe6', 'ほとんど', 'かわらない', true],
        ['くろい ぬの', '', '#3a3936', '#33322e', 'すこし', 'つやが でた', true],
        ['うすい あおの', 'ぬの', C.dry, C.wet, 'おおきく', 'くらく なった', false],
      ];
      return items.map(([a, b, dc, wc, r1, r2, gloss], i) => {
        const x = 12 + i * 102;
        return `${T(x + 48, 20, a, 'tx-s')}${b ? T(x + 48, 34, b, 'tx-s') : ''}
          ${hanky(x, 48, 96, 70, dc, wc)}
          ${gloss ? `<path d="M${x + 56} ${62}l20 0M${x + 60} ${70}l12 0" style="stroke:#fff;stroke-width:2.4;stroke-linecap:round;opacity:0.9"/>` : ''}
          ${T(x + 24, 134, 'かわいた', 'tx-s')}${T(x + 72, 134, 'ぬれた', 'tx-s')}
          ${T(x + 48, 166, r1, 'tx')}${T(x + 48, 184, r2, 'tx')}`;
      }).join('');
    })(),
  };

  F['wd-history'] = {
    alt: 'けんきゅうの ながれ。1925ねん オングストロームが みずの まくで ひかりが とじこめられると せつめい。1986ねん トゥーミーらが つぶの まわりが みずに なる ことが おもな りゆうと した。1988ねん レクナーと ドルフが けいさんを くわしく した',
    box: '0 0 320 200',
    svg: (() => {
      const ev = [[40, '1925', 'オングストローム', 'みずの まくで', 'とじこめる'], [160, '1986', 'トゥーミーら', 'つぶの まわりが', 'みずに なる'], [280, '1988', 'レクナーと ドルフ', 'けいさんを', 'くわしく']];
      return `<path class="ln" d="M20 70H300"/>${ev.map(([x, y, who, l1, l2]) => `<circle cx="${x}" cy="70" r="7" style="fill:${C.blue}"/>${T(x, 52, y + 'ねん', 'tx')}${T(x, 100, who, 'tx-s')}<rect x="${x - 50}" y="112" width="100" height="52" rx="8" style="fill:${C.water};opacity:0.7"/>${T(x, 134, l1, 'tx-s')}${T(x, 152, l2, 'tx-s')}`).join('')}`;
    })(),
  };

  F['wd-between'] = {
    alt: 'ざらざらの かたい めん（コンクリートや アスファルト）には オングストロームの かんがえ、こまかい つぶ（すな）には トゥーミーらの かんがえが あいやすい。ふくの ぬのは その あいだで、まだ けんきゅうが ひつよう',
    box: '0 0 320 200',
    svg: `${arrow(160, 70, 34, 70, C.ink, 2)}${arrow(160, 70, 286, 70, C.ink, 2)}
      <rect x="14" y="90" width="80" height="34" style="fill:#c9c7bf"/><path d="M14 90l10 -4 12 3 14 -5 12 4 14 -3 18 5" style="fill:none;stroke:#7d7b74;stroke-width:1.4"/>
      ${T(54, 142, 'コンクリート', 'tx-s')}${T(54, 158, 'オングストローム', 'tx-s')}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<circle cx="${236 + (i % 4) * 17}" cy="${96 + Math.floor(i / 4) * 12}" r="6" style="fill:${C.sand};stroke:#a08452;stroke-width:1"/>`).join('')}
      ${T(266, 142, 'すな', 'tx-s')}${T(266, 158, 'トゥーミーら', 'tx-s')}
      ${shirt(160, 84, 0.7, C.dry)}
      ${T(160, 152, 'ふくの ぬの', 'tx')}${T(160, 170, 'まだ けんきゅうが ひつよう', 'tx-s')}
      ${T(160, 30, 'どちらの かんがえが あう？', 'tx')}`,
  };

  F['wd-look'] = {
    alt: 'あおい ハンカチを はんぶん ぬらして、どっちが こいか くらべる。しろい ハンカチを いろがみの うえで ぬらすと、したの いろが すけるか みる。みずは おとなと いっしょに つかう',
    box: '0 0 320 200',
    svg: `${hanky(16, 50, 120, 80, C.dry, C.wet)}
      ${T(76, 34, 'どっちが こい？', 'tx')}
      <rect x="178" y="50" width="120" height="80" rx="4" style="fill:${C.paper}"/>
      <rect x="186" y="58" width="104" height="64" rx="3" style="fill:${C.white};opacity:0.95"/>
      ${splash(238, 90, 22, '#eebfc5')}
      <rect class="ln thin" x="186" y="58" width="104" height="64" rx="3"/>
      ${T(238, 34, 'したの いろが すける？', 'tx')}
      ${cup(150, 168, 26, 34)}
      ${kid(40, 192, 0.9)}${kid(270, 192, 1.15, '#6a98bd')}
      ${T(160, 194, 'みずは おとなと いっしょに', 'tx-s')}`,
  };
})();
