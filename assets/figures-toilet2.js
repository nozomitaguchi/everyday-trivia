// トイレ 2: where the flushed water goes (きほん) and how much water one flush uses (しるし).
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const W = 'class="blue" style="opacity:.72"';
  const pipe = (d, w = 10) => `<path d="${d}" style="fill:none;stroke:#8a8f96;stroke-width:${w + 3};stroke-linejoin:round;stroke-linecap:round"/><path d="${d}" style="fill:none;stroke:#cde2e8;stroke-width:${w};stroke-linejoin:round;stroke-linecap:round"/>`;
  const flowA = d => `<path d="${d}" style="fill:none;stroke:#3f86c8;stroke-width:2.6;stroke-linecap:round;marker-end:url(#ah)"/>`;
  // a small toilet seen from the side (tank on the right), s = scale
  const loo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect class="white" x="34" y="-2" width="22" height="34" rx="3"/><rect class="ln thin" x="34" y="-2" width="22" height="34" rx="3"/>
      <path class="white" d="M0 30H40V40Q40 62 22 62H14Q2 50 0 30Z"/><path class="ln thin" d="M0 30H40V40Q40 62 22 62H14Q2 50 0 30Z"/>
      <rect class="pale" x="-2" y="27" width="40" height="5" rx="2"/><rect class="ln thin" x="-2" y="27" width="40" height="5" rx="2"/>
      <path class="ln thin" d="M14 62V70H28V62"/></g>`;
  const house = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path class="orange" d="M-4 30L40 0L84 30Z"/><path class="ln thin" d="M-4 30L40 0L84 30Z"/>
      <rect class="white" x="6" y="30" width="68" height="50"/><rect class="ln thin" x="6" y="30" width="68" height="50"/>
      <rect class="glass" x="16" y="42" width="18" height="16"/><rect class="ln thin" x="16" y="42" width="18" height="16"/>
      <rect class="brown" x="48" y="50" width="16" height="30"/><rect class="ln thin" x="48" y="50" width="16" height="30"/></g>`;
  const microbe = (x, y, r = 7, c = 'green') => `<g transform="translate(${x} ${y})"><ellipse class="${c}" rx="${r}" ry="${r * .72}"/><ellipse class="ln thin" rx="${r}" ry="${r * .72}"/>
      <circle class="white" cx="${-r * .35}" cy="${-r * .1}" r="${r * .16}"/><circle class="white" cx="${r * .3}" cy="${r * .12}" r="${r * .14}"/></g>`;
  const dirt = (x, y, r = 3) => `<circle class="brown" cx="${x}" cy="${y}" r="${r}"/>`;
  // a treatment pond in cross-section: x, y, w, h, water top
  const pond = (x, y, w, h) => `<rect class="gray" x="${x - 4}" y="${y}" width="${w + 8}" height="${h + 4}" rx="3" style="opacity:.55"/>
      <rect ${W} x="${x}" y="${y + 8}" width="${w}" height="${h - 8}"/><path class="ln" d="M${x} ${y}V${y + h}H${x + w}V${y}"/>`;
  const ground = (y, x1 = 0, x2 = 320) => `<rect class="brown" x="${x1}" y="${y}" width="${x2 - x1}" height="6" style="opacity:.5"/>`;

  // ---------- きほん ----------
  F['toilet-basics'] = {
    alt: 'トイレで ながした みずは、いえの そとの ます、みちの したの げすいどうかん、みずさいせいセンターを とおって、きれいに なって かわへ もどる',
    box: '0 0 340 220',
    svg: `${ground(120, 0, 340)}${house(6, 40, .8)}${loo(30, 76, .5)}
      ${pipe('M50 112V134H96')}<rect class="gray" x="92" y="124" width="22" height="22" rx="3"/><rect class="ln thin" x="92" y="124" width="22" height="22" rx="3"/>
      ${pipe('M114 140H130V170H230V150', 12)}
      <rect class="white" x="220" y="96" width="70" height="44" rx="4"/><rect class="ln" x="220" y="96" width="70" height="44" rx="4"/>
      ${pond(228, 108, 24, 26)}${pond(258, 108, 24, 26)}${microbe(270, 124, 5)}
      ${pipe('M290 130H316V150', 8)}<path class="blue" d="M300 152Q316 144 334 152V170H300Z"/>
      ${flowA('M140 170H200')}
      ${T(103, 160, 'ます', 'tx-s')}${T(180, 196, 'げすいどうかん', 'tx-s')}
      ${T(255, 88, 'みずさいせい センター', 'tx-s')}
      ${T(320, 190, 'かわへ', 'tx-s')}${T(46, 28, 'いえ', 'tx-s')}`,
  };

  F['toilet-b-ceramic'] = {
    alt: 'べんきは、つちや いしの こなを やいて かためた やきもの（えいせいとうき）。おさらと おなじ なかま',
    box: '0 0 320 160',
    svg: `${loo(40, 30, 1.3)}
      <ellipse class="white" cx="230" cy="96" rx="58" ry="14"/><ellipse class="ln" cx="230" cy="96" rx="58" ry="14"/><ellipse class="ln thin" cx="230" cy="94" rx="36" ry="7"/>
      ${T(68, 148, 'べんき', 'tx')}${T(230, 136, 'おさら', 'tx')}
      ${T(160, 30, 'どちらも つちを やいた やきもの', 'tx')}${T(150, 100, '＝', 'tx-b')}`,
  };

  F['toilet-b-masu'] = {
    alt: 'いえの しきちと みちの さかいめから やく 1メートル いえがわに、こうきょうますが ある。トイレや だいどころの みずが ここを とおって みちの したへ いく',
    box: '0 0 320 200',
    svg: `${ground(110, 0, 320)}${house(10, 30, .8)}
      <path class="ln thin dash" d="M190 30V190"/>${T(194, 26, 'みちとの さかいめ', 'tx-s', 'start')}
      <rect class="gray" x="200" y="104" width="120" height="8"/>${T(260, 96, 'みち', 'tx-s')}
      ${pipe('M60 112V140H140')}
      <rect class="gray" x="136" y="120" width="30" height="40" rx="3"/><rect class="ln" x="136" y="120" width="30" height="40" rx="3"/>
      <ellipse class="gray" cx="151" cy="110" rx="17" ry="5"/><ellipse class="ln thin" cx="151" cy="110" rx="17" ry="5"/>
      ${pipe('M166 150H320', 12)}
      <path class="ln thin s-red" d="M151 176H190M151 172V180M190 172V180"/>${T(170, 194, 'やく 1メートル', 'tx-s')}
      ${T(196, 72, 'こうきょうます', 'tx', 'start')}${A('M200 78L168 104')}`,
  };

  F['toilet-b-pipes'] = {
    alt: 'みちの したでは、ほそい げすいどうかん（しせん）から ふとい げすいどうかん（かんせん）へ あつまって いく',
    box: '0 0 320 180',
    svg: `${[30, 80, 130].map(x => pipe(`M${x} 20V${70 + x / 10}`, 6)).join('')}${pipe('M30 76H170', 8)}${pipe('M80 78V76M130 83V76', 6)}
      ${[200, 250].map(x => pipe(`M${x} 20V70`, 6)).join('')}${pipe('M200 70H260', 7)}
      ${pipe('M170 76V120M230 70V120', 9)}${pipe('M20 140H310', 22)}
      ${flowA('M60 140H120')}${flowA('M200 140H260')}
      ${T(160, 12, 'ほそい かん（しせん）', 'tx-s')}${T(160, 174, 'ふとい かん（かんせん）', 'tx')}`,
  };

  F['toilet-b-pump'] = {
    alt: 'げすいどうかんは しぜんに ながれるように かたむけて あるので、だんだん ふかく なる。ふかく なりすぎると、ポンプじょで ちかくまで くみあげる',
    box: '0 0 320 200',
    svg: `${ground(30, 0, 320)}
      ${pipe('M10 50L170 150', 10)}${pipe('M200 150V60', 10)}${pipe('M200 60L310 110', 10)}
      <rect class="white" x="176" y="140" width="48" height="30" rx="4"/><rect class="ln" x="176" y="140" width="48" height="30" rx="4"/>${T(200, 160, 'ポンプ', 'tx-s')}
      ${flowA('M40 60L120 112')}${flowA('M214 136V82')}${flowA('M230 76L290 104')}
      ${T(60, 120, 'くだり ざか', 'tx-s')}${T(60, 136, 'しぜんに ながれる', 'tx-s')}
      ${T(250, 160, 'くみあげる', 'tx-s', 'start')}${T(160, 196, 'ふかい ところで ちか やく 50メートル', 'tx-s')}`,
  };

  F['toilet-b-first-pond'] = {
    alt: 'みずさいせいセンターの さいしょの いけで、おおきな ごみを とり、つちや すなを しずめる',
    box: '0 0 320 170',
    svg: `${pond(40, 40, 240, 90)}
      <path class="ln" d="M60 36V100"/>${[0, 1, 2, 3, 4, 5].map(i => `<path class="ln thin" d="M${68 + i * 6} 40V100"/>`).join('')}
      <rect class="gray" x="40" y="44" width="16" height="10"/><path class="orange" d="M44 60l8 4-6 6z"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle class="brown" cx="${150 + i * 14}" cy="${122 - (i % 3)}" r="4"/>`).join('')}
      ${flowA('M110 80H200')}
      ${T(60, 156, 'ごみを とる', 'tx-s')}${T(210, 156, 'つちや すなが しずむ', 'tx-s')}`,
  };

  F['toilet-b-settle'] = {
    alt: 'つぎの いけでは 2〜3じかん かけて げすいを ゆっくり ながし、しずみやすい よごれを そこに しずめる',
    box: '0 0 320 170',
    svg: `${pond(30, 40, 260, 86)}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => dirt(60 + i * 20, 60 + (i * 7) % 50 * (i / 10), 3.4)).join('')}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => dirt(150 + i * 14, 118, 3.6)).join('')}
      ${flowA('M50 70H110')}
      ${T(160, 156, '2〜3じかん かけて ゆっくり しずめる', 'tx')}`,
  };

  F['toilet-b-microbes'] = {
    alt: 'はんのうそうでは、くうきを おくりこみ、びせいぶつが みずに とけた よごれを たべて、しずみやすい かたまりに なる',
    box: '0 0 320 180',
    svg: `${pond(30, 30, 260, 100)}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle class="white" cx="${60 + i * 36}" cy="${120 - (i % 3) * 22}" r="4"/><circle class="ln thin" cx="${60 + i * 36}" cy="${120 - (i % 3) * 22}" r="4"/>`).join('')}
      ${microbe(90, 70, 10)}${microbe(170, 92, 10)}${microbe(240, 64, 10)}
      ${dirt(108, 66, 2.6)}${dirt(186, 88, 2.6)}${dirt(222, 70, 2.6)}${dirt(150, 60, 2.6)}
      ${T(160, 152, 'びせいぶつが よごれを たべる', 'tx')}${T(160, 170, 'あわ ＝ おくりこむ くうき', 'tx-s')}`,
  };

  F['toilet-b-settle2'] = {
    alt: 'はんのうそうで できた どろの かたまりを 3〜4じかん かけて しずめ、うわずみの きれいな みずと どろに わける',
    box: '0 0 320 170',
    svg: `${pond(30, 30, 260, 96)}
      <rect class="brown" x="30" y="100" width="260" height="26" style="opacity:.8"/>
      ${[0, 1, 2, 3, 4, 5].map(i => microbe(60 + i * 44, 112, 6)).join('')}
      ${T(160, 66, 'うわずみ（きれいな みず）', 'tx')}${T(300, 118, 'どろ', 'tx-s', 'start')}
      ${T(160, 156, '3〜4じかん かけて しずめる', 'tx')}`,
  };

  F['toilet-b-disinfect'] = {
    alt: 'しょりすいを えんそで しょうどくして、だいちょうきんなどを ころしてから、かわや うみに ながす',
    box: '0 0 320 160',
    svg: `${pond(20, 40, 110, 70)}${T(75, 30, 'しょうどく', 'tx')}
      ${[0, 1, 2].map(i => `<path class="ln thin s-purple" d="M${50 + i * 26} 60l6 6m0-6l-6 6"/>`).join('')}
      ${pipe('M130 90H200', 10)}${flowA('M136 90H190')}
      <path class="blue" d="M200 92Q240 80 280 92T320 92V140H200Z"/><path class="ln thin" d="M200 92Q240 80 280 92T320 92"/>
      <path class="ln thin" d="M244 110q6-6 12 0q6 6 12 0"/>
      ${T(260, 132, 'かわや うみへ', 'tx')}`,
  };

  F['toilet-b-septic'] = {
    alt: 'げすいどうが ない ところでは、いえごとに じめんに うめた じょうかそうで、びせいぶつが よごれを たべて みずを きれいに する',
    box: '0 0 320 200',
    svg: `${ground(100, 0, 320)}${house(16, 20, .8)}
      ${pipe('M60 100V130H120', 8)}
      <rect class="white" x="120" y="110" width="150" height="70" rx="8"/><rect class="ln" x="120" y="110" width="150" height="70" rx="8"/>
      <rect ${W} x="124" y="124" width="142" height="52"/><path class="ln thin" d="M170 112V176M220 112V176"/>
      ${microbe(196, 150, 8)}${microbe(244, 156, 8)}
      ${pipe('M270 140H310', 7)}
      ${T(195, 196, 'じょうかそう（いえごとに うめる）', 'tx-s')}`,
  };

  F['toilet-b-sewer-vs-septic'] = {
    alt: 'げすいどうは まちじゅうの かんで あつめて おおきな センターで きれいに する。じょうかそうは 1けん1けんの じめんの なかで きれいに する',
    box: '0 0 320 180',
    svg: `${[10, 46, 82].map(x => house(x, 30, .36)).join('')}
      ${pipe('M24 64V96M60 64V96M96 64V96M24 96H140', 6)}
      <rect class="white" x="110" y="70" width="40" height="36" rx="4"/><rect class="ln" x="110" y="70" width="40" height="36" rx="4"/>${microbe(130, 90, 6)}
      ${T(80, 140, 'げすいどう', 'tx')}${T(80, 158, 'あつめて まとめて', 'tx-s')}
      <path class="ln thin s-soft" d="M168 20V170"/>
      ${[190, 250].map(x => `${house(x, 30, .36)}<rect class="white" x="${x + 2}" y="72" width="26" height="22" rx="3"/><rect class="ln thin" x="${x + 2}" y="72" width="26" height="22" rx="3"/>${microbe(x + 15, 83, 5)}`).join('')}
      ${T(245, 140, 'じょうかそう', 'tx')}${T(245, 158, 'いえごとに', 'tx-s')}`,
  };

  const bar = (x, y, w, p, c, lab, val) => `<rect class="pale" x="${x}" y="${y}" width="${w}" height="20" rx="3"/>
      <rect class="${c}" x="${x}" y="${y}" width="${(w * p / 100).toFixed(1)}" height="20" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="20" rx="3"/>
      ${T(x - 6, y + 15, lab, 'tx-s', 'end')}${T(x + w + 6, y + 15, val, 'tx-s', 'start')}`;
  F['toilet-b-coverage'] = {
    alt: 'げすいどうを つかえる ひとは 1970ねんごろ 100にんに 8にん。いまは 100にんに 82にんほど。じょうかそうなども いれると 94にん',
    box: '0 0 320 160',
    svg: `${bar(110, 30, 160, 8, 'blue', '1970ねんごろ', '8%')}
      ${bar(110, 70, 160, 82.2, 'blue', '2026ねん', '82.2%')}
      ${bar(110, 110, 160, 94, 'green', 'じょうかそうも', '94.0%')}
      ${T(160, 18, 'げすいどうを つかえる ひと', 'tx-s')}`,
  };

  F['toilet-b-paper-only'] = {
    alt: 'トイレに ながして いいのは、うんち・おしっこと トイレットペーパーだけ。ティッシュや かみおむつ、ビニールは ながさない',
    box: '0 0 320 180',
    svg: `<circle class="ln s-green" cx="80" cy="76" r="54" style="stroke-width:4"/>
      <rect class="white" x="56" y="48" width="48" height="40" rx="4"/><rect class="ln" x="56" y="48" width="48" height="40" rx="4"/><circle class="ln thin" cx="80" cy="68" r="8"/>
      <path class="white" d="M60 88h40v20h-40z"/><path class="ln thin" d="M60 88h40v20h-40z"/>
      <path class="ln s-red" d="M190 28L290 128M290 28L190 128" style="stroke-width:4"/>
      <rect class="white" x="190" y="50" width="72" height="32" rx="3"/><rect class="ln thin" x="190" y="50" width="72" height="32" rx="3"/>${T(226, 71, 'ティッシュ', 'tx-s')}
      <path class="pink" d="M234 92h40l-6 24h-28z"/><path class="ln thin" d="M234 92h40l-6 24h-28z"/>
      ${T(80, 156, 'トイレの かみ', 'tx')}${T(80, 174, 'ながして いい', 'tx-s')}
      ${T(240, 156, 'ティッシュ・おむつ', 'tx')}${T(240, 174, 'ながさない', 'tx-s')}`,
  };

  F['toilet-b-paper-100s'] = {
    alt: 'トイレットペーパーは、みずの なかで かきまぜると すぐ ばらばらに ほぐれる。きまりでは 100びょう いない',
    box: '0 0 320 170',
    svg: `<rect class="glass" x="30" y="40" width="80" height="90" rx="6"/><rect class="ln" x="30" y="40" width="80" height="90" rx="6"/>
      <rect class="white" x="52" y="70" width="36" height="30"/><rect class="ln thin" x="52" y="70" width="36" height="30"/>
      ${A('M126 86H180')}
      <rect class="glass" x="200" y="40" width="80" height="90" rx="6"/><rect class="ln" x="200" y="40" width="80" height="90" rx="6"/>
      ${[[214, 66], [236, 90], [258, 72], [224, 110], [250, 112], [266, 96], [230, 80]].map(([x, y], i) => `<path class="white" d="M${x} ${y}l8 -2l2 6l-7 3z" /><path class="ln thin" d="M${x} ${y}l8 -2l2 6l-7 3z"/>`).join('')}
      <circle class="white" cx="152" cy="54" r="18"/><circle class="ln" cx="152" cy="54" r="18"/><path class="ln" d="M152 54V42M152 54L161 59"/>
      ${T(70, 154, 'かきまぜる', 'tx-s')}${T(240, 154, 'ばらばらに ほぐれる', 'tx-s')}${T(152, 22, '100びょう いない', 'tx-s')}`,
  };

  F['toilet-b-water-share'] = {
    alt: 'いえで つかう みずの つかいみち。おふろ やく 40、トイレ やく 21、すいじ やく 18、せんたく やく 15（100の うち）',
    box: '0 0 320 150',
    svg: (() => {
      const parts = [['おふろ', 40, 'blue'], ['トイレ', 21, 'orange'], ['すいじ', 18, 'green'], ['せんたく', 15, 'purple'], ['', 6, 'gray']];
      let x = 20; const sc = 2.8;
      return parts.map(([n, v, c]) => { const r = `<rect class="${c}" x="${x}" y="40" width="${v * sc}" height="40"/><rect class="ln thin" x="${x}" y="40" width="${v * sc}" height="40"/>${n ? T(x + v * sc / 2, 102, n, 'tx-s') + T(x + v * sc / 2, 118, 'やく' + v, 'tx-s') : ''}`; x += v * sc; return r; }).join('')
        + `<path class="ln s-red" d="M${20 + 40 * sc} 34h${21 * sc}" style="stroke-width:3"/>${T(160, 24, 'トイレは 5ぶんの1ほど', 'tx')}${T(160, 144, '（100の うち、2015ねんの とうきょう）', 'tx-s')}`;
    })(),
  };

  F['toilet-b-look'] = {
    alt: 'いえの まえの、みちとの さかいめの ちかくの じめんに、ちいさな まるい ふた（ます）が ないか、おとなと さがす。ふたは あけない',
    box: '0 0 320 190',
    svg: `${ground(120, 0, 320)}${house(20, 40, .9)}<rect class="gray" x="230" y="114" width="90" height="8"/>
      <ellipse class="gray" cx="176" cy="132" rx="20" ry="7"/><ellipse class="ln" cx="176" cy="132" rx="20" ry="7"/><path class="ln thin" d="M164 132h24"/>
      <circle class="ln s-red" cx="176" cy="132" r="30" style="stroke-dasharray:4 4"/>
      <circle class="pale" cx="150" cy="78" r="10"/><circle class="ln thin" cx="150" cy="78" r="10"/><path class="ln thin" d="M150 88v20M150 108l-6 12M150 108l6 12M150 94l10 10"/>
      ${T(176, 176, 'まるい ふたを みるだけ', 'tx')}${T(176, 30, 'あけない・のらない', 'tx-s')}`,
  };

  // ---------- しるし：1回の水の量 ----------
  const bucket = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="blue" d="M2 6H34L30 40H6Z" style="opacity:.75"/><path class="ln thin" d="M0 4H36L31 42H5Z"/><path class="ln thin" d="M2 4Q18 -10 34 4"/></g>`;
  const bottle = (x, y, s = 1, part = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect class="blue" x="0" y="${12 + 40 * (1 - part)}" width="18" height="${40 * part}" rx="3" style="opacity:.75"/><path class="ln thin" d="M6 0h6v6l4 6v40h-16v-40l4-6z"/></g>`;
  F['toilet-flush-volume'] = {
    alt: 'むかしの トイレは 1かいに やく 20リットル、いまの トイレは 4.8リットルや 3.8リットル。10リットルの バケツと 2リットルの ペットボトルで くらべる',
    box: '0 0 320 190',
    svg: `${bucket(30, 40, 1.4)}${bucket(84, 40, 1.4)}${T(80, 132, 'むかし', 'tx')}${T(80, 150, 'やく 20リットル', 'tx-s')}
      ${bottle(196, 52, 1.2)}${bottle(222, 52, 1.2)}${bottle(248, 52, 1.2, .4)}${T(240, 132, 'いま', 'tx')}${T(240, 150, '4.8リットル', 'tx-s')}
      ${A('M140 80H180')}${T(160, 176, '2リットルの ペットボトル 2ほんと すこし', 'tx-s')}`,
  };

  F['toilet-v-20l'] = {
    alt: 'みずせんトイレが つかわれはじめた ころは、1かいに やく 20リットル。10リットルの バケツ 2はいぶん',
    box: '0 0 320 160',
    svg: `${loo(40, 40, 1.2)}${A('M110 80H150')}${bucket(170, 40, 1.5)}${bucket(230, 40, 1.5)}
      ${T(230, 130, '10リットルの バケツ 2はい', 'tx-s')}${T(160, 22, 'むかしは 1かい やく 20リットル', 'tx')}`,
  };

  F['toilet-v-1973'] = {
    alt: '1973ねんに せつすいの べんきを つくりはじめ、1993ねんの べんきは 13リットルを 8リットルに へらした',
    box: '0 0 320 150',
    svg: `${T(70, 30, '1973ねん', 'tx')}${T(70, 48, 'つくりはじめる', 'tx-s')}
      ${A('M120 40H170')}
      ${T(240, 30, '1993ねん', 'tx')}
      <rect class="blue" x="200" y="${130 - 13 * 5}" width="28" height="${13 * 5}"/><rect class="ln thin" x="200" y="${130 - 13 * 5}" width="28" height="${13 * 5}"/>
      <rect class="blue" x="254" y="${130 - 8 * 5}" width="28" height="${8 * 5}"/><rect class="ln thin" x="254" y="${130 - 8 * 5}" width="28" height="${8 * 5}"/>
      ${T(214, 144, '13', 'tx-s')}${T(268, 144, '8', 'tx-s')}${A('M232 80L250 90')}${T(240, 52, '（リットル）', 'tx-s')}`,
  };

  F['toilet-v-1976'] = {
    alt: '1976ねん、ながす みずを 1かい 13リットルに した。サイホンゼットしきは 20から13、サイホンしきは 16から13、あらいおとししきは 12から8',
    box: '0 0 320 180',
    svg: [['サイホンゼット', 20, 13], ['サイホン', 16, 13], ['あらいおとし', 12, 8]].map(([n, a, b], i) => {
      const y = 30 + i * 48, s = 7;
      return `${T(108, y + 24, n, 'tx-s', 'end')}
        <rect class="pale" x="116" y="${y}" width="${a * s}" height="14" rx="2"/><rect class="ln thin" x="116" y="${y}" width="${a * s}" height="14" rx="2"/>
        <rect class="blue" x="116" y="${y + 18}" width="${b * s}" height="14" rx="2"/><rect class="ln thin" x="116" y="${y + 18}" width="${b * s}" height="14" rx="2"/>
        ${T(120 + a * s, y + 12, a, 'tx-s', 'start')}${T(120 + b * s, y + 30, b, 'tx-s', 'start')}`;
    }).join('') + T(160, 176, 'うすい いろ ＝ まえ、あお ＝ 1976ねん（リットル）', 'tx-s'),
  };

  F['toilet-v-years'] = {
    alt: '1かいに ながす みずの へりかた。20リットル、1976ねん 13、2006ねん 6、2009〜2010ねん 4.8、2012ねん 3.8',
    box: '0 0 320 200',
    svg: [['むかし', 20], ['1976', 13], ['2006', 6], ['2009〜', 4.8], ['2012', 3.8]].map(([y, v], i) => {
      const x = 30 + i * 58, h = v * 7;
      return `<rect class="${i ? 'blue' : 'pale'}" x="${x}" y="${170 - h}" width="36" height="${h}" rx="2"/><rect class="ln thin" x="${x}" y="${170 - h}" width="36" height="${h}" rx="2"/>
        ${T(x + 18, 164 - h, v, 'tx')}${T(x + 18, 188, y, 'tx-s')}`;
    }).join('') + T(300, 20, 'リットル', 'tx-s', 'end'),
  };

  F['toilet-v-6l'] = {
    alt: '2006ねんには、1かい 6リットルの べんきが いくつも でた。2リットルの ペットボトル 3ぼん',
    box: '0 0 320 150',
    svg: `${loo(40, 30, 1.1)}${T(70, 136, '2006ねん', 'tx')}${A('M110 70H150')}
      ${bottle(170, 40, 1.4)}${bottle(206, 40, 1.4)}${bottle(242, 40, 1.4)}${T(230, 136, '6リットル', 'tx')}`,
  };

  F['toilet-v-38'] = {
    alt: '4.8リットルの べんきは 2009ねんとも 2010ねんとも かかれて いる。2012ねんには 3.8リットルの べんきが でた',
    box: '0 0 320 160',
    svg: `${bottle(40, 40, 1.4)}${bottle(70, 40, 1.4)}${bottle(100, 40, 1.4, .4)}${T(80, 130, '4.8リットル', 'tx')}${T(80, 148, '2009〜2010ねん', 'tx-s')}
      ${bottle(200, 40, 1.4)}${bottle(230, 40, 1.4, .9)}${T(232, 130, '3.8リットル', 'tx')}${T(232, 148, '2012ねん', 'tx-s')}`,
  };

  F['toilet-v-big-small'] = {
    alt: 'レバーの だいと しょう。だいは 4.8リットル、しょうは 3.6リットル',
    box: '0 0 320 170',
    svg: `<rect class="white" x="40" y="30" width="90" height="70" rx="6"/><rect class="ln" x="40" y="30" width="90" height="70" rx="6"/>
      <circle class="gray" cx="85" cy="64" r="8"/><path class="ln" d="M85 64L60 50" style="stroke-width:5"/><path class="ln" d="M85 64L110 50" style="stroke-width:2;opacity:.4"/>
      ${T(54, 92, 'だい', 'tx-s')}${T(116, 92, 'しょう', 'tx-s')}
      ${bottle(170, 40, 1.2)}${bottle(194, 40, 1.2)}${bottle(218, 40, 1.2, .4)}${T(204, 126, 'だい 4.8リットル', 'tx-s')}
      ${bottle(250, 70, .9)}${bottle(268, 70, .9, .8)}${T(270, 146, 'しょう 3.6リットル', 'tx-s')}`,
  };

  // bowl seen from above with water swirl
  const topBowl = (x, y, rim) => `<g transform="translate(${x} ${y})">
      <ellipse class="white" rx="54" ry="64"/><ellipse class="ln" rx="54" ry="64"/>
      <ellipse style="fill:#f1eee6" cx="0" cy="6" rx="40" ry="50"/><ellipse class="ln thin" cx="0" cy="6" rx="40" ry="50"/>
      <ellipse ${W} cx="0" cy="18" rx="22" ry="28"/>${rim || ''}</g>`;
  F['toilet-v-tornado'] = {
    alt: 'むかしの べんきは ふち（リム）と そこの ゼットぐちから みずを だした。トルネードせんじょうは うえの 1〜2かしょから よこむきに うずを まく みずを だす',
    box: '0 0 320 190',
    svg: `${topBowl(80, 90, [0, 40, 80, 120, 160, 200, 240, 280, 320].map(a => { const r = a * Math.PI / 180; return `<path d="M${(46 * Math.cos(r)).toFixed(1)} ${(56 * Math.sin(r)).toFixed(1)}L${(36 * Math.cos(r)).toFixed(1)} ${(44 * Math.sin(r)).toFixed(1)}" style="stroke:#3f86c8;stroke-width:2.4"/>`; }).join('') + '<circle class="ln thin s-blue" cx="0" cy="34" r="5"/>')}
      ${topBowl(240, 90, '<path d="M-36 -20C-20 -50 30 -50 38 -10C44 30 0 50 -26 30C-44 14 -30 -8 -6 -4" style="fill:none;stroke:#3f86c8;stroke-width:3;stroke-linecap:round;marker-end:url(#ah)"/><circle class="orange" cx="-36" cy="-22" r="4"/>')}
      ${T(80, 176, 'むかし：ふちと そこから', 'tx-s')}${T(240, 176, 'いま：うずを まく', 'tx-s')}`,
  };

  F['toilet-v-rimless'] = {
    alt: 'べんきの ふちの うらに かくれた ところが あると、よごれが みえにくい。ふちうらを なくした かたちなら、てまえから おくまで みえる',
    box: '0 0 320 170',
    svg: `<path class="white" d="M20 40H140V60Q140 130 80 130Q20 130 20 60Z"/><path class="ln" d="M20 40H140V60Q140 130 80 130Q20 130 20 60Z"/>
      <path class="ln" d="M20 40H140V52H120V46H40V52H20Z"/><path class="pale" d="M40 46H120V52H40Z"/>${dirt(46, 50, 3)}${dirt(112, 50, 3)}
      <path class="white" d="M180 40H300V60Q300 130 240 130Q180 130 180 60Z"/><path class="ln" d="M180 40H300V60Q300 130 240 130Q180 130 180 60Z"/>
      ${T(80, 154, 'ふちうらに かくれる ところ', 'tx-s')}${T(240, 154, 'ふちうらが ない', 'tx-s')}${A('M60 28L48 44')}`,
  };

  F['toilet-v-third'] = {
    alt: '13リットルから 4.8リットルに なると、1かいの みずは やく 3ぶんの1',
    box: '0 0 320 150',
    svg: `<rect class="pale" x="40" y="40" width="${13 * 18}" height="30" rx="3"/><rect class="ln thin" x="40" y="40" width="${13 * 18}" height="30" rx="3"/>
      <rect class="blue" x="40" y="84" width="${4.8 * 18}" height="30" rx="3"/><rect class="ln thin" x="40" y="84" width="${4.8 * 18}" height="30" rx="3"/>
      ${T(46 + 13 * 18, 60, '13', 'tx', 'start')}${T(46 + 4.8 * 18, 104, '4.8', 'tx', 'start')}
      ${T(160, 140, 'やく 3ぶんの1（リットル）', 'tx')}`,
  };

  F['toilet-v-jis'] = {
    alt: 'べんきの にほんの きまりは ジス エー 5207。2022ねんに かわった',
    box: '0 0 320 150',
    svg: `<rect class="white" x="90" y="20" width="140" height="110" rx="4"/><rect class="ln" x="90" y="20" width="140" height="110" rx="4"/>
      ${T(160, 50, 'ジス エー 5207', 'tx')}${[70, 86, 102].map(y => `<path class="ln thin s-soft" d="M106 ${y}H214"/>`).join('')}
      ${loo(36, 60, .7)}${T(160, 146, '2022ねんに あたらしく なった', 'tx-s')}`,
  };

  F['toilet-v-jis-types'] = {
    alt: 'だいべんきは 1かい 6.5リットル いかが せつすいがた（ツーがた）。ワンがたの くぶんも のこって いる',
    box: '0 0 320 170',
    svg: `<rect class="pale" x="30" y="40" width="120" height="80" rx="6"/><rect class="ln" x="30" y="40" width="120" height="80" rx="6"/>
      ${T(90, 70, 'ワンがた', 'tx')}${T(90, 92, 'くぶんは のこる', 'tx-s')}
      <rect class="green" x="170" y="40" width="120" height="80" rx="6"/><rect class="ln" x="170" y="40" width="120" height="80" rx="6"/>
      ${T(230, 70, 'ツーがた', 'tx-k')}${T(230, 92, '6.5リットル いか', 'tx-k')}
      ${T(230, 140, '＝ せつすいがた', 'tx')}${T(160, 24, 'だいべんきの くぶん', 'tx-s')}`,
  };

  F['toilet-v-urinal'] = {
    alt: '2022ねんから、しょうべんきにも ながす みずの くぶんが できた。ワンがたは 4リットル いか',
    box: '0 0 320 160',
    svg: `<path class="white" d="M120 20H200V60Q200 120 160 130Q120 120 120 60Z"/><path class="ln" d="M120 20H200V60Q200 120 160 130Q120 120 120 60Z"/>
      <path class="ln thin" d="M134 34H186V60Q186 104 160 112Q134 104 134 60Z"/>
      ${bottle(240, 50, 1.1)}${bottle(262, 50, 1.1)}${T(260, 130, '4リットル いか', 'tx-s')}
      ${T(160, 150, 'しょうべんきの ワンがた', 'tx')}`,
  };

  F['toilet-v-look-lever'] = {
    alt: 'レバーの だいと しょうの むきを みて、おとなが ながす ときの おとの ながさを くらべる。どっちが ながいか よそうして から きく',
    box: '0 0 320 170',
    svg: `<rect class="white" x="20" y="30" width="110" height="80" rx="6"/><rect class="ln" x="20" y="30" width="110" height="80" rx="6"/>
      <circle class="gray" cx="75" cy="66" r="8"/><path class="ln" d="M75 66L46 52" style="stroke-width:5"/>${T(40, 100, 'だい', 'tx-s')}${T(112, 100, 'しょう', 'tx-s')}
      ${T(200, 56, 'だい：ジャーーーー', 'tx-s', 'start')}${T(200, 92, 'しょう：ジャーー', 'tx-s', 'start')}
      <circle class="white" cx="176" cy="74" r="18"/><circle class="ln" cx="176" cy="74" r="18"/><path class="ln" d="M176 74V62M176 74L184 80"/>
      ${T(160, 150, 'どっちが ながい？ よそうしてから きこう', 'tx')}`,
  };

  F['toilet-v-look-label'] = {
    alt: 'べんきや タンクの ラベルに 4.8リットルや 6リットルのような かずが かいて あるか さがす',
    box: '0 0 320 170',
    svg: `${loo(40, 20, 1.6)}<rect class="white" x="96" y="40" width="30" height="16" rx="2"/><rect class="ln thin s-red" x="96" y="40" width="30" height="16" rx="2"/>
      <circle class="ln s-red" cx="111" cy="48" r="20" style="stroke-dasharray:4 4"/>
      ${T(170, 60, 'ラベルに かずが あるかな', 'tx', 'start')}${T(170, 84, 'ペットボトル なんぼん？', 'tx-s', 'start')}`,
  };

  // toilet-water: the five flushing methods named in the guideline
  F['toilet-ways-list'] = {
    alt: 'べんきの ながしかたには、あらいだし・あらいおとし・サイホン・サイホンゼット・ブローアウトなどが ある',
    box: '0 0 320 150',
    svg: ['あらいだし', 'あらいおとし', 'サイホン', 'サイホンゼット', 'ブローアウト'].map((n, i) => {
      const x = 14 + (i % 3) * 100, y = 30 + Math.floor(i / 3) * 56, hi = i === 1 || i === 2;
      return `<rect class="${hi ? 'yellow' : 'white'}" x="${x}" y="${y}" width="92" height="40" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="92" height="40" rx="8"/>${T(x + 46, y + 25, n, hi ? 'tx-k' : 'tx-s')}`;
    }).join('') + T(160, 144, 'きいろ ＝ いえで よく みる 2つ', 'tx-s'),
  };
})();
