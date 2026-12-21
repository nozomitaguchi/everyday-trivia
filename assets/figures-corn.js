// とうもろこしの絵（cnb- きほん、cns- ヒゲ、cnk- しゅるい、cnh- れきし、cnw- ことば）。部品は figures-kit2.js。ポップコーンの絵（pcp-）は figures-pop-swing-float.js。
// 色の約束：つぶ＝きいろ（#f2c94c）、かわ（ほう）・くき・は＝みどり、ヒゲ＝ちゃいろがかった きいろ（#c9a25a）、かふん＝きいろの てん、
// でんぷん（かたい）＝だいだい、でんぷん（やわらかい）＝しろ、とう（あまさ）＝もも、むかし＝ちゃいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow, sun } = window.AHA_KIT2;
  const KER = '#f2c94c', KERD = '#c99a1e', HUSK = '#8fbf7a', HUSKD = '#5f9a4c', SILK = '#c9a25a', STALK = '#6aa55a', SUGAR = C.pink, HARD = '#e8a24a';
  // ほ（たてながの とうもろこし）。x,y は まんなか、w,h は おおきさ
  const ear = (x, y, w = 40, h = 110, o = {}) => {
    const cols = o.cols || 5, rows = o.rows || 12, kw = w / cols, kh = h / rows;
    let k = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const miss = o.tipMiss && r < o.tipMiss && (r + c) % 2 === 0;
      k += `<rect x="${x - w / 2 + c * kw + 1}" y="${y - h / 2 + r * kh + 1}" width="${kw - 2}" height="${kh - 2}" rx="${Math.min(kw, kh) / 3}" style="fill:${miss ? '#f6ead0' : (o.fill || KER)};stroke:${KERD};stroke-width:.8"/>`;
    }
    return `<rect x="${x - w / 2 - 2}" y="${y - h / 2 - 2}" width="${w + 4}" height="${h + 4}" rx="${w / 2}" style="fill:#e8d9a8"/>${k}`;
  };
  // かわつきの ほ（ヒゲつき）
  const huskEar = (x, y, s = 1, silk = true) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 -50Q26 -20 20 40Q0 60 -20 40Q-26 -20 0 -50Z" style="fill:${HUSK};stroke:${HUSKD};stroke-width:1.5"/>
    <path d="M-6 -40Q-18 10 -10 50M8 -40Q16 10 10 50" style="fill:none;stroke:${HUSKD};stroke-width:1.2"/>
    ${silk ? `<path d="M0 -50q-6 -14 -16 -20M0 -50q2 -16 -2 -26M0 -50q8 -12 16 -18M0 -50q-12 -8 -22 -6M0 -50q12 -6 20 -2" style="fill:none;stroke:${SILK};stroke-width:2;stroke-linecap:round"/>` : ''}</g>`;
  // かぶ（くき、は、てっぺんの おばな、なかほどの ほ）
  const plant = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0V-150" style="stroke:${STALK};stroke-width:6;stroke-linecap:round"/>
    ${[[-30, -20, -1], [-60, -36, 1], [-95, -30, -1], [-125, -26, 1]].map(([yy, len, d]) => `<path d="M0 ${yy}q${d * 20} -14 ${d * 46} ${-4}q${-d * 20} 2 ${-d * 46} 10z" style="fill:${HUSK}"/>`).join('')}
    <path d="M0 -150l-14 -24M0 -150l-4 -28M0 -150l8 -26M0 -150l16 -20" style="stroke:${SILK};stroke-width:3;stroke-linecap:round"/>
    ${o.ear === false ? '' : huskEar(12, -78, 0.5)}</g>`;
  const pollen = (x, y, n = 8, sp = 30) => Array.from({ length: n }, (_, i) => dot(x + ((i * 37) % sp) - sp / 2, y + ((i * 23) % sp) - sp / 2, 2.2, '#e8c84a')).join('');
  // ひとつぶ（よこから）
  const kernel = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 -22Q0 -30 18 -22Q22 0 12 24Q0 32 -12 24Q-22 0 -18 -22Z" style="fill:${o.fill || KER};stroke:${KERD};stroke-width:1.5"/>${o.inner || ''}</g>`;
  const field = (y = 168) => `<rect x="0" y="${y}" width="320" height="${200 - y}" style="fill:#e3d3b0"/>`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0H40L30 16H-30Z" style="fill:${C.brown}"/><path d="M0 0V-44" style="stroke:#5b4636;stroke-width:3"/><path d="M2 -42Q24 -26 2 -8Z" style="fill:#ffffff;stroke:${C.gray}"/><path d="M-2 -38Q-20 -24 -2 -12Z" style="fill:#ffffff;stroke:${C.gray}"/></g>`;

  // ========== きほん（cnb-） ==========
  F['corn-basics'] = {
    alt: 'とうもろこしの かぶ。てっぺんに おばなの ほ、くきの なかほどに かわに つつまれた めばなの ほが つく',
    svg: `${field()}${plant(120, 168, 0.8)}${T(196, 34, 'おばな', 'tx-s')}${L('M176 32L134 26')}${T(220, 100, 'めばな（ヒゲ）', 'tx-s')}${L('M172 98L142 92')}
      ${ear(270, 110, 30, 80)}${T(270, 164, 'たべる つぶ', 'tx-s')}`,
  };
  F['cnb-plant'] = {
    alt: 'おばなは くきの さき、めばなは くきの なかほどの はの つけねに つく。おばなは めばなより 2にちほど はやく さく',
    svg: `${field()}${plant(90, 168, 0.8)}${T(170, 40, 'おばな（さき）', 'tx-s', 'start')}${L('M166 38L104 26')}
      ${T(170, 96, 'めばな（なかほど）', 'tx-s', 'start')}${L('M166 94L110 92')}
      ${T(230, 140, 'おばなが 2にち はやい', 'tx-s')}`,
  };
  F['cnb-pollen'] = {
    alt: 'おばなの かふんが かぜに のって とび、ほかの かぶの ヒゲに つく。1かぶで 200まんから 500まんつぶ',
    svg: `${field()}${plant(70, 168, 0.75, { ear: false })}${plant(250, 168, 0.75)}${pollen(110, 50, 10, 40)}${pollen(170, 70, 8, 40)}${pollen(214, 92, 6, 30)}
      <path d="M90 34q60 10 140 60" style="fill:none;stroke:${C.blue};stroke-width:2;stroke-dasharray:5 4"/>${T(160, 30, 'かぜ', 'tx-s')}
      ${T(160, 150, '1かぶ 200まん〜500まんつぶ', 'tx-s')}`,
  };
  F['cnb-silk'] = {
    alt: 'かわから でて いる ヒゲは めばなの めしべ。かふんを うけとる ところ',
    svg: `${huskEar(110, 100, 1.15)}${pollen(90, 28, 5, 20)}${T(230, 60, 'ヒゲ ＝ めしべ', 'tx')}${T(230, 90, 'かふんを うけとる', 'tx-s')}
      ${cap('ヒゲは めばなの めしべ')}`,
  };
  F['cnb-ovules'] = {
    alt: '1ぽんの ほに つぶの もとは 1000こまで できるが、そだつのは 400から 600こ',
    svg: `${ear(80, 96, 40, 120, { fill: '#f6ead0' })}${T(80, 176, 'もと 1000こまで', 'tx-s')}${A('M120 96H170')}
      ${ear(220, 96, 40, 120)}${T(220, 176, 'そだつ 400〜600こ', 'tx-s')}`,
  };
  F['cnb-rows'] = {
    alt: 'つぶは 2れつずつ ついに なって、8から 20れつ たてに ならぶ',
    svg: `<ellipse cx="90" cy="96" rx="60" ry="60" style="fill:#e8d9a8"/>${Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<rect x="${90 + Math.cos(a) * 46 - 7}" y="${96 + Math.sin(a) * 46 - 7}" width="14" height="14" rx="4" transform="rotate(${a * 180 / Math.PI} ${90 + Math.cos(a) * 46} ${96 + Math.sin(a) * 46})" style="fill:${i % 2 ? KER : '#f7d873'};stroke:${KERD}"/>`; }).join('')}
      <circle cx="90" cy="96" r="30" style="fill:#f0e6c8"/>${T(90, 101, 'じく', 'tx-s')}
      ${T(230, 80, '2れつずつ', 'tx')}${T(230, 104, '8〜20れつ', 'tx')}
      ${cap('きりくちで みると 2れつずつ')}`,
  };
  F['cnb-kinds'] = {
    alt: 'つぶの つくりで、デント・フリント・ポップ・スイート・ワキシーなどに わけられる',
    svg: `${[['デント', KER], ['フリント', '#e8a24a'], ['ポップ', '#f0b84a'], ['スイート', '#f7e08a'], ['ワキシー', '#f4f1e8']].map(([s, c], i) => `${kernel(36 + i * 62, 90, 1, { fill: c })}${T(36 + i * 62, 140, s, 'tx-s')}`).join('')}
      ${cap('つぶの なかみで しゅるいが ちがう')}`,
  };
  F['cnb-world'] = {
    alt: '2016ねんの せかいの とうもろこしは やく 10おくトン。アメリカが いちばん おおく、ちゅうごく、ブラジルと つづく',
    svg: `${bar(110, 50, 140, 22, KER, 'アメリカ', '')}${bar(110, 86, 84, 22, KER, 'ちゅうごく', '')}${bar(110, 122, 24, 22, KER, 'ブラジル', '')}
      ${T(160, 30, 'せかいで やく 10おくトン（2016ねん）', 'tx-s')}${T(180, 65, '100の うち 36', 'tx-s')}
      ${cap('こむぎ・こめと ならぶ こくもつ')}`,
  };
  F['cnb-use'] = {
    alt: 'にほんは とうもろこしを 1ねんに 1600まんトン いじょう ゆにゅうし、ほとんどは かちくの えさに なる。でんぷんや あぶらにも なる',
    svg: `${ship(70, 90, 1.1)}${T(70, 140, '1600まんトンいじょう', 'tx-s')}${A('M120 96H150')}
      ${chip(196, 66, 'えさ', '#d6ead9', 34)}${chip(270, 66, 'でんぷん', '#ffffff', 30)}${chip(232, 136, 'あぶら', KER, 28)}
      ${cap('ほとんどは かちくの えさ')}`,
  };
  F['cnb-rice'] = {
    alt: 'おこめも とうもろこしの つぶも、くさの たね。ごはんや パンの ざいりょうを たどると くさの たねに いきつく',
    svg: `<ellipse cx="80" cy="90" rx="22" ry="34" style="fill:#f4f1e8;stroke:${C.gray};stroke-width:1.5"/>${T(80, 150, 'おこめ', 'tx-s')}
      ${kernel(240, 90, 1.3)}${T(240, 150, 'とうもろこし', 'tx-s')}${T(160, 96, '＝', 'tx-b')}
      ${cap('どちらも くさの たね')}`,
  };
  F['cnb-look'] = {
    alt: 'ゆでる まえに、つぶの れつを かぞえる。2れつずつ ついに なって いるか みる',
    svg: `${ear(110, 100, 56, 130, { cols: 6, rows: 13 })}<path d="M82 34V166M92 34V166" style="stroke:${C.red};stroke-width:2;stroke-dasharray:3 3"/>
      ${T(240, 80, 'なんれつ？', 'tx-b')}${T(240, 112, 'よそうしてから', 'tx-s')}${T(240, 130, 'かぞえる', 'tx-s')}`,
  };

  // ========== ヒゲ（cns-） ==========
  F['cns-one'] = {
    alt: 'ヒゲ 1ぽんは、ほの うえの つぶの もと 1つに つながって いる',
    svg: `${ear(150, 110, 50, 120, { fill: '#f6ead0' })}${[[134, 70], [150, 96], [166, 120], [142, 140]].map(([x, y], i) => `<path d="M${x} ${y}Q${60 + i * 6} ${40 + i * 10} ${30 + i * 10} ${20 + i * 8}" style="fill:none;stroke:${SILK};stroke-width:2"/><rect x="${x - 5}" y="${y - 4}" width="10" height="8" rx="3" style="fill:${KER};stroke:${KERD}"/>`).join('')}
      ${T(250, 70, 'ヒゲ 1ぽん', 'tx')}${T(250, 96, '＝ つぶ 1つ', 'tx')}`,
  };
  F['cns-grow'] = {
    alt: 'ヒゲは でて 1から 2にちは 1にちに さいだい やく 3.8センチ のびる。ながい ものは 50センチを こえる',
    svg: `${huskEar(70, 116, 1, false)}<path d="M70 70v-14" style="stroke:${SILK};stroke-width:3"/>${T(70, 190, '1にちめ', 'tx-s')}
      ${huskEar(170, 116, 1, false)}<path d="M170 70v-34" style="stroke:${SILK};stroke-width:3"/>${T(170, 190, '2にちめ', 'tx-s')}
      ${T(260, 60, '1にちに', 'tx-s')}${T(260, 80, 'やく 3.8センチ', 'tx')}`,
  };
  F['cns-order'] = {
    alt: 'ねもとの つぶの ヒゲが さきに そとへ でて、ほの さきの つぶの ヒゲは さいごに でる。ぜんぶ でるまで 4から 8にち',
    svg: `${ear(90, 100, 40, 130)}${[[90, 160, 'はやい', C.green], [90, 100, '', C.yellow], [90, 44, 'おそい', C.red]].map(([x, y, s, c]) => `<path d="M${x + 20} ${y}H150" style="stroke:${c};stroke-width:3"/>${s ? T(184, y + 5, s, 'tx-s') : ''}`).join('')}
      ${T(90, 186, 'ねもと', 'tx-s')}${T(90, 26, 'さき', 'tx-s')}${T(262, 100, '4〜8にちで', 'tx-s')}${T(262, 118, 'でそろう', 'tx-s')}`,
  };
  F['cns-wind'] = {
    alt: 'てっぺんの おばなの かふんが かぜに のって、ほかの かぶの ヒゲに つく',
    svg: `${field()}${plant(70, 168, 0.75, { ear: false })}${huskEar(250, 110, 1.2)}${pollen(140, 50, 10, 50)}${pollen(200, 70, 6, 30)}
      <path d="M90 34q80 0 140 30" style="fill:none;stroke:${C.blue};stroke-width:2;stroke-dasharray:5 4"/>${T(170, 24, 'かぜ', 'tx-s')}`,
  };
  F['cns-tube'] = {
    alt: 'ヒゲに ついた かふんは すうふんで めを だし、ほそい くだを のばして 24じかん いないに つぶの もとに とどく',
    svg: `<path d="M30 40Q160 60 230 130" style="fill:none;stroke:${SILK};stroke-width:12;stroke-linecap:round"/>${dot(36, 34, 6, '#e8c84a')}
      <path d="M36 40Q160 62 226 126" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:6 4"/>
      <ellipse cx="250" cy="146" rx="26" ry="20" style="fill:${KER};stroke:${KERD};stroke-width:1.5"/>
      ${T(60, 70, 'かふん', 'tx-s')}${T(140, 120, 'くだ', 'tx-s')}${T(250, 186, 'つぶの もと', 'tx-s')}${T(96, 160, '24じかん いない', 'tx')}`,
  };
  F['cns-stop'] = {
    alt: 'かふんを うけとると ヒゲは のびるのを やめる。うけとれるのは 10にちほど。じゅふんしない もとは つぶに ならない',
    svg: `${ear(80, 100, 40, 120, { tipMiss: 0 })}${T(80, 180, 'じゅふん した', 'tx-s')}
      ${ear(230, 100, 40, 120, { tipMiss: 12 })}${T(230, 180, 'じゅふん しない', 'tx-s')}${T(160, 30, 'ヒゲが まてるのは 10にちほど', 'tx-s')}`,
  };
  F['cns-xenia'] = {
    alt: 'ちかくの えさ ようの とうもろこしの かふんが スイートコーンに つくと、つぶの せいしつが かわって うりものに ならない ことが ある。さく じきを ずらして ふせぐ',
    svg: `${field()}${plant(70, 168, 0.75, { ear: false })}${T(70, 186, 'えさよう', 'tx-s')}${plant(250, 168, 0.75)}${T(250, 186, 'スイートコーン', 'tx-s')}
      ${pollen(150, 60, 10, 50)}${A('M100 40Q170 30 236 80')}
      ${T(160, 120, 'じきを ずらす', 'tx-s')}`,
  };
  F['cns-sh2'] = {
    alt: 'とても あまい エスエイチツーの スイートコーンは、ほかの スイートコーンと じゅふんしあうと つぶが かたく なる。はなして そだてる',
    svg: `${field()}${plant(60, 168, 0.72)}${plant(130, 168, 0.72)}<path d="M168 40V160" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:6 5"/>${A('M180 100H220')}${A('M156 100H120')}
      ${plant(260, 168, 0.72)}${T(95, 30, 'ほかの スイート', 'tx-s')}${T(260, 30, 'とても あまい', 'tx-s')}
      ${T(196, 82, 'はなす', 'tx-s')}`,
  };
  F['cns-dandelion'] = {
    alt: 'セイヨウタンポポは かふんが なくても たねが できる。とうもろこしは ヒゲ 1ぽんずつに かふんが つかないと つぶが できない',
    svg: `<circle cx="80" cy="80" r="30" style="fill:${C.yellow}"/>${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<ellipse cx="${80 + Math.cos(a) * 30}" cy="${80 + Math.sin(a) * 30}" rx="10" ry="5" transform="rotate(${a * 180 / Math.PI} ${80 + Math.cos(a) * 30} ${80 + Math.sin(a) * 30})" style="fill:#f4d25a"/>`; }).join('')}<path d="M80 110V170" style="stroke:${STALK};stroke-width:4"/>
      ${T(80, 186, 'かふん なしでも たね', 'tx-s')}
      ${huskEar(240, 100, 1.2)}${pollen(214, 30, 5, 16)}${T(240, 186, 'かふんが ないと つぶ なし', 'tx-s')}`,
  };
  F['cns-look'] = {
    alt: 'かわを 1まいずつ むいて、ヒゲが どの つぶに わかれて いくか みる。さきの つぶと ねもとの つぶを くらべる',
    svg: `${ear(110, 106, 48, 130, { tipMiss: 3 })}<path d="M60 40Q70 104 80 170" style="fill:none;stroke:${HUSK};stroke-width:10"/>
      <circle cx="110" cy="56" r="28" style="fill:none;stroke:${C.red};stroke-width:2.5"/><circle cx="110" cy="152" r="22" style="fill:none;stroke:${C.blue};stroke-width:2.5"/>
      ${T(220, 60, 'さきの つぶ', 'tx-s')}${T(220, 150, 'ねもとの つぶ', 'tx-s')}${T(220, 106, 'くらべよう', 'tx')}`,
  };

  // ========== しゅるい（cnk-） ==========
  const inner = (hard, soft, sugar = 0) => `${hard ? `<path d="M-15 -18Q0 -26 15 -18Q19 0 10 20Q0 27 -10 20Q-19 0 -15 -18Z" style="fill:${HARD};opacity:.75"/>` : ''}${soft ? `<ellipse cx="0" cy="${hard ? -2 : 0}" rx="${soft}" ry="${soft * 1.5}" style="fill:#ffffff"/>` : ''}${sugar ? Array.from({ length: sugar }, (_, i) => dot(-8 + (i % 3) * 8, -10 + Math.floor(i / 3) * 10, 2.5, SUGAR)).join('') : ''}`;
  F['corn-kinds'] = {
    alt: 'とうもろこしの つぶの なか。かたい でんぷん、やわらかい でんぷん、とうの おおさで しゅるいが わかれる',
    svg: `${kernel(60, 90, 1.5, { inner: inner(true, 0) })}${T(60, 160, 'かたい', 'tx-s')}${kernel(160, 90, 1.5, { inner: inner(true, 7) })}${T(160, 160, 'まんなか やわらか', 'tx-s')}
      ${kernel(260, 90, 1.5, { fill: '#f7e08a', inner: inner(false, 0, 6) })}${T(260, 160, 'とうが おおい', 'tx-s')}
      ${cap('なかみで しゅるいが わかれる')}`,
  };
  F['cnk-flint'] = {
    alt: 'フリントは、なかの ほとんどが かたい ガラスの ような でんぷんで、かわも つるつる',
    svg: `${kernel(100, 96, 2, { fill: '#e8a24a', inner: inner(true, 0) })}<path d="M80 60q8 -6 16 -4" style="fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round"/>
      ${T(230, 80, 'かたい でんぷん', 'tx-s')}${T(230, 104, 'つるつるの かわ', 'tx-s')}
      ${cap('フリントは かたくて つるつる')}`,
  };
  F['cnk-dent'] = {
    alt: 'デントは まんなかが やわらかい でんぷん。かわく ときに まんなかが ちぢんで、てっぺんが へこむ',
    svg: `${kernel(80, 96, 2, { inner: inner(true, 8) })}${T(80, 170, 'かわく まえ', 'tx-s')}${A('M140 96H170')}
      <g transform="translate(240 96) scale(2)"><path d="M-18 -22Q-8 -14 0 -16Q8 -14 18 -22Q22 0 12 24Q0 32 -12 24Q-22 0 -18 -22Z" style="fill:${KER};stroke:${KERD};stroke-width:1.5"/>${inner(true, 0)}<path d="M-8 -18Q0 -8 8 -18" style="fill:none;stroke:${KERD};stroke-width:1.5"/></g>
      ${T(240, 170, 'てっぺんが へこむ', 'tx-s')}`,
  };
  F['cnk-dent-use'] = {
    alt: 'アメリカの デントコーンは 1ねんに 70おくブッシェル いじょう とれ、100の うち 85が えさか ゆしゅつに つかわれる',
    svg: `${Array.from({ length: 20 }, (_, i) => `<rect x="${40 + (i % 10) * 24}" y="${50 + Math.floor(i / 10) * 40}" width="18" height="32" rx="6" style="fill:${i < 17 ? '#bcd6c2' : KER};stroke:${KERD}"/>`).join('')}
      ${T(160, 150, 'えさ・ゆしゅつ 100の うち 85', 'tx-s')}
      ${cap('ほとんどが えさか ゆしゅつ')}`,
  };
  F['cnk-pop'] = {
    alt: 'ポップコーンは つぶの ちいさい フリントの なかま。うられて いる ひんしゅは たいせきが 30から 40ばいに ふくらむ',
    svg: `${kernel(70, 100, 1, { fill: '#e8a24a' })}${A('M100 100H140')}
      <g transform="translate(220 96)">${[[-30, -10, 26], [8, -26, 28], [26, 8, 26], [-6, 18, 26], [-32, 22, 20]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#fffaf0;stroke:#d8cdb0;stroke-width:1.5"/>`).join('')}</g>
      ${cap('たいせきが 30〜40ばいに')}`,
  };
  F['cnk-sweet'] = {
    alt: 'スイートコーンは、とうが でんぷんに かわりにくい。ふつうの とうもろこしの とうは やく 4、スイートコーンは やく 10（100の うち）',
    svg: `${kernel(80, 90, 1.6, { inner: inner(true, 0, 2) })}${T(80, 156, 'ふつう やく 4', 'tx-s')}${kernel(230, 90, 1.6, { fill: '#f7e08a', inner: inner(false, 0, 9) })}${T(230, 156, 'スイート やく 10', 'tx-s')}
      ${cap('とうが おおい（100の うち）')}`,
  };
  F['cnk-sugar-loss'] = {
    alt: 'ふつうの スイートコーンは、とって へやに おくと 24じかん いないに とうが さいだい はんぶんに へる',
    svg: `${kernel(70, 86, 1.6, { fill: '#f7e08a', inner: inner(false, 0, 9) })}${T(70, 150, 'とった とき', 'tx-s')}${A('M120 86H180')}${T(150, 74, '24じかん', 'tx-s')}
      ${kernel(240, 86, 1.6, { fill: '#f7e08a', inner: inner(false, 0, 4) })}${T(240, 150, 'はんぶんにも', 'tx-s')}
      ${cap('とった あとも あまさが へる')}`,
  };
  F['cnk-sh2'] = {
    alt: 'エスエイチツーの スイートコーンは とうが ふつうの 2から 3ばい。2にち たっても おおく のこる',
    svg: `${bar(110, 60, 60, 22, SUGAR, 'ふつう', '')}${bar(110, 100, 160, 22, SUGAR, 'とても あまい', '2〜3ばい')}
      ${T(160, 40, 'とり いれの ときの とう', 'tx-s')}
      ${cap('2にち たっても あまい')}`,
  };
  F['cnk-waxy'] = {
    alt: 'ワキシーコーンの でんぷんは ぜんぶ えだわかれした かたち。もちごめと おなじ',
    svg: `${kernel(60, 96, 1.4, { fill: '#f4f1e8' })}${T(60, 150, 'ワキシー', 'tx-s')}
      <g transform="translate(160 96)"><path d="M0 40V0M0 10l-20 -20M0 10l20 -20M-20 -10l-10 -18M-20 -10l6 -22M20 -10l10 -18M20 -10l-6 -22M0 0V-30" style="fill:none;stroke:${C.orange};stroke-width:3;stroke-linecap:round"/></g>${T(160, 150, 'えだわかれ', 'tx-s')}
      <ellipse cx="260" cy="96" rx="18" ry="28" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${T(260, 150, 'もちごめ', 'tx-s')}
      ${cap('もちごめと おなじ でんぷん')}`,
  };
  F['cnk-pod'] = {
    alt: 'ゆうふしゅ（ポッドコーン）は、つぶ ひとつずつが じぶんの かわに つつまれて いる',
    svg: `<rect x="130" y="30" width="60" height="140" rx="30" style="fill:#e8d9a8"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${142 + (i % 2) * 22} ${44 + Math.floor(i / 2) * 22}q10 -12 20 0q-2 14 -10 16q-8 -2 -10 -16z" style="fill:${HUSK};stroke:${HUSKD}"/>`).join('')}
      ${T(260, 100, 'つぶごとに', 'tx-s')}${T(260, 118, 'かわ', 'tx-s')}`,
  };
  F['cnk-blue'] = {
    alt: 'あおい とうもろこしの いろは、かわの すぐ したの「こふんそう」に ある',
    svg: `${kernel(120, 96, 2.4, { fill: '#ffffff', inner: `<path d="M-15 -18Q0 -26 15 -18Q19 0 10 20Q0 27 -10 20Q-19 0 -15 -18Z" style="fill:none;stroke:#5a5fa0;stroke-width:3"/>` })}
      ${T(240, 70, 'かわ', 'tx-s')}${L('M222 66L166 54')}${T(250, 110, 'こふんそう（あお）', 'tx-s')}${L('M200 106L160 96')}
      ${cap('いろは かわの すぐ した')}`,
  };
  F['cnk-table'] = {
    alt: 'しゅるいの くらべ。フリントと ポップは かたい でんぷん、デントは まんなかが やわらかい、スイートと ワキシーは あまさと もちの でんぷん',
    svg: `${kernel(60, 80, 1.2, { fill: '#e8a24a', inner: inner(true, 0) })}${T(60, 130, 'こな・ポップ', 'tx-s')}
      ${kernel(160, 80, 1.2, { inner: inner(true, 7) })}${T(160, 130, 'えさ・でんぷん', 'tx-s')}
      ${kernel(260, 80, 1.2, { fill: '#f7e08a', inner: inner(false, 0, 6) })}${T(260, 130, 'ゆでて たべる', 'tx-s')}
      ${cap('なかみと つかいみち')}`,
  };
  F['cnk-look'] = {
    alt: 'ポップコーンようの かわいた つぶは つるつる、スイートコーンを かわかした つぶは しわしわ。みくらべる',
    svg: `${kernel(90, 90, 1.6, { fill: '#e8a24a' })}<path d="M72 64q8 -6 16 -4" style="fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round"/>${T(90, 156, 'ポップよう', 'tx-s')}
      <g transform="translate(230 90) scale(1.6)"><path d="M-18 -22Q0 -30 18 -22Q22 0 12 24Q0 32 -12 24Q-22 0 -18 -22Z" style="fill:#f0d070;stroke:${KERD};stroke-width:1.5"/><path d="M-12 -10q6 4 12 0t12 0M-12 2q6 4 12 0t12 0M-10 14q6 4 10 0t10 0" style="fill:none;stroke:${KERD};stroke-width:1.2"/></g>${T(230, 156, 'スイート（かわかす）', 'tx-s')}
      ${cap('つるつると しわしわ')}`,
  };

  // ========== れきし（cnh-） ==========
  const teo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-110" style="stroke:${STALK};stroke-width:4"/>${[-30, -60, -90].map((yy, i) => `<path d="M0 ${yy}q${i % 2 ? 20 : -20} -10 ${i % 2 ? 40 : -40} -2" style="fill:none;stroke:${HUSK};stroke-width:6;stroke-linecap:round"/>`).join('')}${[-40, -70].map(yy => `<g transform="translate(6 ${yy})">${[0, 1, 2, 3, 4].map(i => `<rect x="0" y="${i * 6}" width="6" height="6" rx="1" style="fill:#8a7a5a"/>`).join('')}</g>`).join('')}</g>`;
  F['corn-history'] = {
    alt: 'メキシコの のくさ テオシントから、ひとが えらんで そだてて、いまの とうもろこしに なった',
    svg: `${field()}${teo(70, 168, 1)}${T(70, 186, 'テオシント', 'tx-s')}${A('M110 110H190')}${T(150, 96, 'えらんで そだてる', 'tx-s')}${plant(250, 168, 0.75)}${T(250, 186, 'とうもろこし', 'tx-s')}`,
  };
  F['cnh-teosinte'] = {
    alt: 'とうもろこしの そせんは、メキシコなどの はたけに はえる くさ テオシント だと する せつが ゆうりょく',
    svg: `${field()}${teo(100, 168, 1.2)}${T(220, 80, 'テオシント', 'tx-b')}${T(220, 108, 'はたけの そばの くさ', 'tx-s')}
      ${cap('そせんは テオシント？')}`,
  };
  F['cnh-balsas'] = {
    alt: '2002ねんの けんきゅう。いでんしを しらべると、とうもろこしは やく 9200ねんまえ、メキシコ なんぶの バルサスがわ りゅういきで 1かいだけ うまれた',
    svg: `<path d="M30 60Q80 40 140 60Q200 70 250 110Q270 140 230 150Q170 140 120 120Q60 110 30 60Z" style="fill:#e6dcc0;stroke:${C.brown};stroke-width:1.5"/>
      <path d="M150 100q20 10 40 4q20 -6 40 6" style="fill:none;stroke:${C.blue};stroke-width:3"/>${star(190, 100, 9, C.red)}
      ${T(190, 132, 'バルサスがわ', 'tx-s')}${T(80, 30, 'メキシコ', 'tx-s')}${T(260, 40, 'やく 9200ねんまえ', 'tx')}
      ${cap('1かいだけ うまれた（2002ねん）')}`,
  };
  F['cnh-spread'] = {
    alt: 'メキシコの こうちで しゅるいを ふやし、きたは アメリカや カナダ、みなみは アンデスへ ひろがった。いちばん ふるい ほじくは やく 7000ねんまえ',
    svg: `${chip(150, 100, 'メキシコ', '#e6dcc0', 36)}${A('M140 64L100 30')}${A('M166 136L210 176')}${T(70, 26, 'きたへ', 'tx-s')}${T(260, 170, 'アンデスへ', 'tx-s')}
      ${ear(260, 70, 20, 60)}${T(260, 120, '7000ねんまえ', 'tx-s')}`,
  };
  F['cnh-1492'] = {
    alt: '1492ねんの コロンブスの あと、たねが スペインに つたわり、ヨーロッパや アフリカ、アジアへ ひろがった',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:#e7f1f4"/>${ship(110, 110, 1.2)}${A('M40 140H220')}${T(40, 166, 'アメリカ', 'tx-s')}${T(250, 144, 'スペイン', 'tx-s')}
      ${T(200, 40, '1492ねん〜', 'tx-b')}${cap('ふねで ヨーロッパへ')}`,
  };
  F['cnh-peanut'] = {
    alt: 'らっかせいも とうもろこしも、アメリカたいりくから ヨーロッパの ふねで せかいへ ひろがった',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:#e7f1f4"/>${ship(160, 120, 1.1)}${ear(130, 80, 14, 40)}
      <path d="M176 70q-10 -12 0 -24q12 -10 20 4q10 12 -2 22q-10 8 -18 -2z" style="fill:#d8b07a;stroke:${C.brown}"/>
      ${T(160, 160, 'アメリカたいりくの さくもつ', 'tx-s')}${cap('ふねで せかいへ')}`,
  };
  F['cnh-1579'] = {
    alt: '1579ねん、ポルトガルの ひとが ながさきに とうもろこしを つたえた',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:#e7f1f4"/><path d="M200 200Q210 120 320 100V200Z" style="fill:#cbe0b4"/>${ship(110, 120, 1.2)}${ear(150, 70, 14, 40)}
      ${T(260, 160, 'ながさき', 'tx')}${T(110, 40, '1579ねん', 'tx-b')}`,
  };
  F['cnh-flint'] = {
    alt: 'さいしょに きた かたい フリントは、ゆでたり、こなに して もちに したり して たべた',
    svg: `${kernel(60, 90, 1.3, { fill: '#e8a24a' })}${A('M90 90H120')}<path d="M130 120h70l-10 30h-50z" style="fill:#8a7a5a"/><path d="M134 120q32 -20 62 0" style="fill:#f0e2b0"/>${T(165, 166, 'こなに', 'tx-s')}
      ${A('M210 120H230')}<ellipse cx="272" cy="124" rx="30" ry="16" style="fill:#f3dc8a;stroke:${KERD}"/>${T(272, 166, 'もち', 'tx-s')}
      ${cap('かたい つぶは こなに して たべた')}`,
  };
  F['cnh-hokkaido'] = {
    alt: 'めいじの はじめ、アメリカの ひんしゅを ほっかいどうに いれて、ほんかくてきに そだてはじめた',
    svg: `${field(150)}${[0, 1, 2, 3, 4].map(i => plant(60 + i * 50, 150, 0.6)).join('')}${T(160, 176, 'ほっかいどうの はたけ', 'tx-s')}
      ${T(250, 34, 'アメリカの ひんしゅ', 'tx-s')}`,
  };
  F['cnh-loss'] = {
    alt: 'ふつうの スイートコーンは、とって へやに おくと 24じかん いないに とうが さいだい はんぶんに へって しまう',
    svg: `${ear(70, 96, 36, 110, { fill: '#f7e08a' })}${A('M110 96H200')}${T(155, 84, '24じかん', 'tx-s')}${ear(250, 96, 36, 110, { fill: '#efe2b4' })}
      ${face(300, 40, 0.6, { mouth: 'flat' })}${cap('あまさが はんぶんにも')}`,
  };
  F['cnh-now'] = {
    alt: 'いまは かけあわせた ひんしゅや、あまさが ながもち する ひんしゅを、しおれないように あさ はやく とりいれる',
    svg: `${sun(60, 60, 14)}${T(60, 100, 'あさ 4じはん', 'tx-s')}${ear(170, 100, 40, 120, { fill: '#f7e08a' })}
      ${T(260, 80, 'とうど', 'tx-s')}${T(260, 104, '17〜18ど', 'tx')}${T(260, 130, 'メロンくらい', 'tx-s')}`,
  };
  F['cnh-world'] = {
    alt: 'せかいの とうもろこしは 2016ねんに やく 10おくトン。2012ねんごろには 8わりを こえる りょうが いでんし くみかえ',
    svg: `${Array.from({ length: 10 }, (_, i) => `<rect x="${40 + i * 24}" y="60" width="18" height="60" rx="9" style="fill:${i < 8 ? '#e8d9a8' : KER};stroke:${KERD}"/>`).join('')}
      ${T(140, 142, 'くみかえ 8わり いじょう', 'tx-s')}${T(160, 40, 'やく 10おくトン（2016ねん）', 'tx-s')}`,
  };
  F['cnh-table'] = {
    alt: 'とうもろこしの ねんぴょう。9200ねんまえ、7000ねんまえ、1492ねん、1579ねん、めいじ、2002ねん、いま',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[['9200まえ', 'メキシコ'], ['7000まえ', 'ほじく'], ['1492', 'ヨーロッパ'], ['1579', 'ながさき'], ['めいじ', 'ほっかいどう'], ['2002', 'いでんし'], ['いま', 'あまい']].map(([y, s], i) => { const x = 34 + i * 42; return `<circle cx="${x}" cy="100" r="5" style="fill:${C.brown}"/>${T(x, i % 2 ? 128 : 80, y, 'tx-s')}${T(x, i % 2 ? 144 : 64, s, 'tx-s')}`; }).join('')}
      ${cap('すこしずつ いまの かたちに')}`,
  };
  F['cnh-look'] = {
    alt: 'おみせの とうもろこしの さんちの シールを みる。ポップコーンの つぶと スイートコーンを ならべて くらべる',
    svg: `${ear(80, 100, 40, 120)}<rect x="40" y="80" width="80" height="34" rx="6" style="fill:#ffffff;stroke:${C.gray}"/>${T(80, 102, 'さんち？', 'tx-s')}
      ${kernel(210, 96, 1, { fill: '#e8a24a' })}${kernel(270, 96, 1, { fill: '#f7e08a' })}${T(240, 150, 'むかしは どっち？', 'tx-s')}`,
  };

  // ========== ことば（cnw-） ==========
  F['corn-words'] = {
    alt: 'とうもろこしの なまえ。とう ＋ もろこし、とうきび、コーン、メイズ',
    svg: `${ear(60, 100, 36, 120)}${chip(160, 60, 'とうもろこし', '#f7e08a', 44)}${chip(260, 60, 'とうきび', '#f7e08a', 36)}${chip(160, 150, 'コーン', '#e9eef0', 34)}${chip(260, 150, 'メイズ', '#e9eef0', 34)}`,
  };
  F['cnw-tou'] = {
    alt: 'ちゅうごくから きた ものを「とうモロコシ」と よび、それが とうもろこしに なった',
    svg: `${chip(70, 90, 'とう', '#efe3c2', 34)}${T(130, 96, '＋', 'tx-b')}${chip(200, 90, 'もろこし', '#f7e08a', 40)}
      ${T(160, 160, '「とうもろこし」', 'tx')}`,
  };
  F['cnw-kanji'] = {
    alt: 'かんじの「ぎょくしょくしょ」は、たまの ような つぶが なる、きびに にた こくもつ と いう いみ',
    svg: `${ear(80, 100, 40, 120)}${[[66, 70], [92, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" style="fill:none;stroke:${C.red};stroke-width:2"/>`).join('')}
      ${T(220, 80, 'たまの ような つぶ', 'tx-s')}${T(220, 110, '＋ きび', 'tx-s')}${star(160, 60, 8, '#ffffff')}`,
  };
  F['cnw-names'] = {
    alt: 'べつの なまえ。とうきび、とうむぎ、なんばん、こうらいきび。ヒゲは なんばんげ',
    svg: `${chip(70, 60, 'とうきび', '#f7e08a', 36)}${chip(170, 60, 'とうむぎ', '#f7e08a', 36)}${chip(270, 60, 'なんばん', '#f7e08a', 36)}${chip(110, 140, 'こうらいきび', '#f7e08a', 46)}
      ${huskEar(240, 150, 0.6)}${T(282, 110, 'なんばんげ', 'tx-s')}`,
  };
  F['cnw-maize'] = {
    alt: 'えいごの メイズは、キューバの スペインごの マイス から。もとは カリブかいの しまの ことば',
    svg: `${flow(['カリブかい', 'スペインご', 'えいご'], 90, 60, 100, 38, ['#d6ead9', '#efe3c2', '#e9eef0'])}
      ${T(60, 150, 'マヒス', 'tx-s')}${T(160, 150, 'マイス', 'tx-s')}${T(260, 150, 'メイズ', 'tx-s')}`,
  };
  F['cnw-grain'] = {
    alt: 'むかしの えいごの コーンは こくもつの つぶ。イングランドでは こむぎ、スコットランドでは オートむぎを さした',
    svg: `<path d="M60 150V60" style="stroke:${SILK};stroke-width:3"/>${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${i % 2 ? 68 : 52}" cy="${66 + i * 14}" rx="7" ry="10" style="fill:#e0c070"/>`).join('')}${T(60, 176, 'こむぎ', 'tx-s')}
      <path d="M160 150V60" style="stroke:${SILK};stroke-width:3"/>${[0, 1, 2, 3].map(i => `<path d="M160 ${70 + i * 18}q${i % 2 ? 16 : -16} 4 ${i % 2 ? 18 : -18} 14" style="fill:none;stroke:#d8c890;stroke-width:6;stroke-linecap:round"/>`).join('')}${T(160, 176, 'オートむぎ', 'tx-s')}
      ${ear(260, 100, 30, 90)}${T(260, 176, 'アメリカ', 'tx-s')}${T(160, 30, 'コーン ＝ つぶ', 'tx')}`,
  };
  F['cnw-indian'] = {
    alt: 'アメリカでは 1600ねんごろ「インディアン・コーン」と よび、やがて コーン だけで とうもろこしを さすように なった',
    svg: `${chip(80, 90, 'インディアン・コーン', '#efe3c2', 54)}${A('M140 90H190')}${chip(240, 90, 'コーン', KER, 36)}${T(160, 160, '1600ねんごろから', 'tx-s')}`,
  };
  F['cnw-beef'] = {
    alt: 'コーンビーフの コーンは しおの つぶの こと。とうもろこしは はいって いない',
    svg: `<path d="M50 70h80v70h-80z" style="fill:#d8dcdc;stroke:${C.gray};stroke-width:2"/><path d="M60 80h60v50h-60z" style="fill:#c97a6a"/>${T(90, 160, 'コーンビーフ', 'tx-s')}
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${170 + (i % 3) * 18}" y="${80 + Math.floor(i / 3) * 18}" width="10" height="10" style="fill:#ffffff;stroke:${C.gray}"/>`).join('')}${T(196, 140, 'しおの つぶ', 'tx-s')}
      ${ear(280, 96, 20, 60)}${ng(280, 96, 16)}`,
  };
  F['cnw-same'] = {
    alt: 'たべものの なまえを ばらして よむ。バターは「うしの チーズ」、ティッシュは「おった もの」、コーンは「つぶ」',
    svg: `${chip(60, 90, 'うしの チーズ', '#f3dc8a', 42)}${chip(160, 90, 'おった もの', '#ffffff', 42)}${chip(260, 90, 'つぶ', KER, 42)}
      ${T(60, 160, 'バター', 'tx-s')}${T(160, 160, 'ティッシュ', 'tx-s')}${T(260, 160, 'コーン', 'tx-s')}`,
  };
  F['cnw-look'] = {
    alt: 'おかしの ふくろや かんづめに「コーン」と「とうもろこし」の どちらが かいて あるか みる',
    svg: `<rect x="40" y="40" width="100" height="120" rx="10" style="fill:#f7e08a;stroke:${KERD};stroke-width:2"/>${T(90, 104, 'コーン', 'tx')}
      <rect x="180" y="60" width="90" height="100" rx="8" style="fill:#d8dcdc;stroke:${C.gray};stroke-width:2"/>${T(225, 114, 'とうもろこし', 'tx-s')}
      ${T(160, 30, 'どっちの なまえ？', 'tx-s')}`,
  };
})();
