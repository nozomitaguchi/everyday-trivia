// クモ（つくりかた）: まるい あみの はりかた 7だんかい、はりかえ、あみの しゅるい、ジョロウグモと コガネグモ、かくれおび、うちゅう。
// たていと＝はいいろの ふとい せん、あしばいと＝あおい てんせん、よこいと＝はいいろ＋きいろの つぶ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const S = window.AHA_SPIDER;
  const SILK = '#8c979b', GLUE = '#e5b844', AUX = '#6a98bd', WIND = '#6a98bd';
  const ln = (d, w = 1.6, c = SILK, extra = '') => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round${extra}"/>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  const card = (x, y, w, h, c = 'white') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  // 2ほんの き（ひだり と みぎ）
  const trees = (h = 200) => `
      <path class="brown" d="M14 ${h}V20h14V${h}Z"/><path class="ln thin" d="M14 ${h}V20M28 20V${h}"/>
      <path class="brown" d="M292 ${h}V20h14V${h}Z"/><path class="ln thin" d="M292 ${h}V20M306 20V${h}"/>
      <path class="ln thin" d="M28 44l40 -14M292 40l-34 -12"/>`;
  // わく（Y じ＋そとわく）を かく。c=(cx,cy)
  const CX = 160, CY = 112;
  const FR = [[52, 40], [268, 40], [282, 176], [40, 180]];
  const frame = () => ln(`M28 44L${FR[0].join(' ')}L${FR[1].join(' ')}L292 40M${FR[1].join(' ')}L${FR[2].join(' ')}L${FR[3].join(' ')}L${FR[0].join(' ')}`, 2);
  const bridge = () => ln(`M28 44L292 40`, 2.4);
  // わくの なかに たていと n ほん
  const radii = n => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
      const r = 120;
      let x = CX + r * Math.cos(a), y = CY + r * Math.sin(a);
      // わくの なかに おさめる
      const kx = x < CX ? (CX - 46) / (CX - x || 1) : (CX + 116) / (x - CX || 1);
      x = Math.max(46, Math.min(276, x)); y = Math.max(44, Math.min(176, y));
      d += `M${CX} ${CY}L${x.toFixed(1)} ${y.toFixed(1)}`;
      void kx;
    }
    return ln(d, 1.4);
  };
  const spiral = (r0, r1, turns, n = 240) => {
    const pts = [];
    for (let k = 0; k <= n; k++) { const t = k / n, a = t * turns * Math.PI * 2, r = r0 + (r1 - r0) * t; pts.push([CX + r * 1.25 * Math.cos(a), CY + r * 0.8 * Math.sin(a)]); }
    return pts;
  };
  const pathOf = pts => 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
  const aux = () => ln(pathOf(spiral(10, 70, 4)), 1.6, AUX, ';stroke-dasharray:4 3');
  const sticky = (from = 0, to = 1) => {
    const pts = spiral(20, 76, 12, 600).filter((_, k, arr) => k / arr.length >= from && k / arr.length <= to);
    const beads = pts.filter((_, k) => k % 6 === 0).map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.6" style="fill:${GLUE}"/>`).join('');
    return ln(pathOf(pts), 1, SILK) + beads;
  };
  const stepNo = (n) => `<circle class="yellow" cx="22" cy="214" r="12"/><circle class="ln thin" cx="22" cy="214" r="12"/>${T(22, 219, n, 'tx-k')}`;

  // ================= いちばん うえ =================
  F['spider-web'] = {
    alt: 'まるい あみは、さいしょの 1ぽんを かぜに のせて わたし、わく・たていと・あしばいと・ねばる よこいとの じゅんに はって できる',
    box: '0 0 320 230',
    svg: `
      ${trees()}${frame()}${radii(16)}${sticky()}
      ${S.spiderTop(CX, CY + 4, 0.55)}
      ${T(160, 220, 'かぜ → わく → たていと → よこいと', 'tx-s')}`,
  };

  // ================= 7 だんかい =================
  F['swb-step1'] = {
    alt: '1. えだから いとを ひいて おり、くうちゅうに とまって、たくさんの いとを かぜに ながす',
    box: '0 0 320 230',
    svg: `
      ${trees()}
      ${ln('M64 33V98', 1.6)}${S.spiderTop(64, 112, 0.5, 90)}
      ${ln('M78 112q60 -10 100 6t110 -4', 1.2)}${ln('M78 116q50 10 90 0t90 14', 1.2)}${ln('M78 108q40 -30 80 -24t70 -10', 1.2)}
      ${[0, 1, 2].map(i => A(`M${70 + i * 10} ${160 + i * 14}h70`)).join('')}
      ${T(200, 186, 'かぜ', 'tx')}
      ${stepNo(1)}${T(44, 219, 'いとを かぜに ながす', 'tx-s', 'start')}`,
  };

  F['swb-step2'] = {
    alt: '2. ながした いとが えだに ひっかかると、それが さいしょの はし（きほんせん）に なる。いったり きたりして いとを たして つよく する',
    box: '0 0 320 230',
    svg: `
      ${trees()}${bridge()}
      ${S.spiderTop(160, 42, 0.5, 90)}
      ${A('M120 66h-40')}${A('M200 66h40')}
      ${T(160, 100, 'さいしょの はし（きほんせん）', 'tx')}
      ${T(160, 122, 'いったり きたりして つよく', 'tx-s')}
      ${stepNo(2)}${T(44, 219, 'ひっかかった 1ぽんが はしに', 'tx-s', 'start')}`,
  };

  F['swb-step3'] = {
    alt: '3. はしの いとから Y じの ほねぐみを つくり、まわりに そとわくの いとを はる',
    box: '0 0 320 230',
    svg: `
      ${trees()}${bridge()}
      ${ln(`M${FR[0].join(' ')}L${CX} ${CY}L${FR[1].join(' ')}M${CX} ${CY}L${CX} 196`, 2.4, '#c9634e')}
      ${ln(`M${FR[1].join(' ')}L${FR[2].join(' ')}L${FR[3].join(' ')}L${FR[0].join(' ')}`, 2)}
      ${T(206, 140, 'Y じ', 'tx', 'start')}
      ${T(160, 192, '', 'tx-s')}
      ${stepNo(3)}${T(44, 219, 'Y じの ほねぐみと そとわく', 'tx-s', 'start')}`,
  };

  F['swb-step4'] = {
    alt: '4. まんなかから そとへ スポークの ように たていとを はる。あたらしい たていとは いつも まえの たていとの したに たす',
    box: '0 0 320 230',
    svg: `
      ${trees()}${frame()}${radii(14)}
      ${ln(`M${CX} ${CY}L${CX + 60} ${CY + 66}`, 2.6, '#c9634e')}
      ${A(`M236 190l-12 -14`)}
      ${T(196, 202, 'あたらしい いとは したに たす', 'tx-s')}
      ${stepNo(4)}${T(44, 219, 'まんなかから たていと', 'tx-s', 'start')}`,
  };

  F['swb-step5'] = {
    alt: '5. まんなかから そとへ、めの あらい うずまきの あしばいとを はる。ねばる つぶは ない',
    box: '0 0 320 230',
    svg: `
      ${trees()}${frame()}${radii(14)}${aux()}
      ${T(250, 196, 'あしばいと（あおい せん）', 'tx-s')}
      ${A(`M${CX + 20} ${CY - 20}q40 -30 60 0`)}
      ${stepNo(5)}${T(44, 219, 'ねばらない あしばいと', 'tx-s', 'start')}`,
  };

  F['swb-step6'] = {
    alt: '6. そとから まんなかへ、あしばいとを つたって、ねばる つぶの ついた よこいとを はる。あしばいとは はずして たべる クモも いる',
    box: '0 0 320 230',
    svg: `
      ${trees()}${frame()}${radii(14)}
      ${ln(pathOf(spiral(10, 40, 2.2)), 1.6, AUX, ';stroke-dasharray:4 3')}
      ${sticky(0.55, 1)}
      ${A(`M${CX + 108} ${CY - 6}q-6 -30 -40 -36`)}
      ${T(160, 196, 'そとから まんなかへ ねばる よこいと', 'tx-s')}
      ${stepNo(6)}${T(44, 219, 'あしばいとは はずす', 'tx-s', 'start')}`,
  };

  F['swb-step7'] = {
    alt: '7. まんなかの ねばらない ところに とまって、えものが かかるのを まつ',
    box: '0 0 320 230',
    svg: `
      ${trees()}${frame()}${radii(14)}${sticky()}
      <circle cx="${CX}" cy="${CY}" r="18" class="ln s-green" style="fill:none;stroke-width:2"/>
      ${S.spiderTop(CX, CY + 4, 0.5)}
      ${T(200, 202, 'まんなかは ねばらない', 'tx-s')}
      ${stepNo(7)}${T(44, 219, 'まんなかで まつ', 'tx-s', 'start')}`,
  };

  F['swb-time'] = {
    alt: 'まるい あみを はるのに かかる じかんは 30〜45ふんほど',
    box: '0 0 320 186',
    svg: `
      <circle class="white" cx="110" cy="90" r="60"/><circle class="ln" cx="110" cy="90" r="60"/>
      <path class="yellow" d="M110 90V30A60 60 0 0 1 110 150Z" opacity=".8"/>
      <path class="orange" d="M110 90V150A60 60 0 0 1 50 90Z" opacity=".6"/>
      <path class="ln" d="M110 90V40M110 90H66"/>
      ${T(110, 172, '0ふん から 30〜45ふん', 'tx-s')}
      ${T(240, 80, '30〜45ふん', 'tx-b')}${T(240, 104, 'で できあがる', 'tx-s')}`,
  };

  // ================= はりかえ =================
  F['swb-rebuild'] = {
    alt: 'よるに あみを はる クモには、あけがたに あみを たたんで たべ、まいばん はりなおす ものが いる。ジョロウグモの なかまは なおしながら つかう',
    box: '0 0 320 190',
    svg: `
      <circle class="coal" cx="40" cy="40" r="14"/>
      ${T(70, 44, 'よる：はる', 'tx-s', 'start')}
      <g transform="translate(10 16) scale(.5)">${S.web(160, 160, 80, true, 12)}</g>
      ${A('M150 90h30')}
      <circle class="yellow" cx="210" cy="40" r="14"/><circle class="ln thin" cx="210" cy="40" r="14"/>
      ${T(234, 44, 'あけがた：たべる', 'tx-s', 'start')}
      ${S.spiderTop(250, 100, 0.6)}
      ${T(160, 180, 'まいばん はりなおす クモも いる', 'tx-s')}`,
  };

  F['swb-why'] = {
    alt: 'よこいとの ねばりは、かふんや ほこりが つくと きかなく なる。かぜや あめでも あみは こわれる',
    box: '0 0 320 190',
    svg: `
      ${ln('M30 70h120', 1.2)}${[40, 60, 80, 100, 120, 140].map(x => `<circle cx="${x}" cy="70" r="3" style="fill:${GLUE}"/>`).join('')}
      ${T(90, 50, 'あたらしい', 'tx-s')}${ok(90, 100, 9)}
      ${ln('M170 70h120', 1.2)}${[180, 200, 220, 240, 260, 280].map(x => `<circle cx="${x}" cy="70" r="3" style="fill:${GLUE}"/><circle cx="${x + 2}" cy="66" r="2.4" class="gray"/>`).join('')}
      ${T(230, 50, 'かふん・ほこり', 'tx-s')}${ng(230, 100, 9)}
      ${[0, 1, 2].map(i => A(`M${40 + i * 30} ${140 + i * 6}h40`)).join('')}${T(60, 182, 'かぜ', 'tx-s')}
      ${[0, 1, 2, 3].map(i => `<path class="blue" d="M${200 + i * 22} 136q-4 8 0 12q4 -4 0 -12Z"/>`).join('')}${T(234, 182, 'あめ', 'tx-s')}`,
  };

  F['swb-recycle'] = {
    alt: 'たべた いとが あたらしい あみに もどる わりあいは、1971ねんの ほうこくでは 90％いじょう、1988ねんの しらべなおしでは おおくて 32％',
    box: '0 0 320 190',
    svg: `
      <rect class="pale" x="60" y="40" width="200" height="34" rx="6"/><rect class="yellow" x="60" y="40" width="${200 * 0.9}" height="34" rx="6"/><rect class="ln thin" x="60" y="40" width="200" height="34" rx="6"/>
      <rect class="pale" x="60" y="110" width="200" height="34" rx="6"/><rect class="orange" x="60" y="110" width="${200 * 0.32}" height="34" rx="6"/><rect class="ln thin" x="60" y="110" width="200" height="34" rx="6"/>
      ${T(160, 30, '1971ねん：90％ いじょう', 'tx-s')}${T(160, 100, '1988ねん：おおくて 32％', 'tx-s')}
      ${T(160, 172, 'しらべかたで ちがう', 'tx')}`,
  };

  // ================= あみの しゅるい =================
  const mini = (x, y, kind) => {
    const g = s => `<g transform="translate(${x} ${y})">${s}</g>`;
    if (kind === 'orb') return g(`<g transform="scale(.32) translate(-160 -160)">${S.web(160, 160, 80, false, 12)}</g>`);
    if (kind === 'hoof') return g(ln('M-22 -24v48M-11 -24v52M0 -24v54M11 -24v52M22 -24v48', 1) + ln('M-26 -6h52M-28 4h56M-30 14h60M-28 24h56', 0.9));
    if (kind === 'band') return g(`<g transform="scale(.32) translate(-160 -160)">${S.web(160, 160, 80, false, 12)}</g>` + ln('M-14 -14L14 14M14 -14L-14 14', 5, '#8c979b') + ln('M-14 -14L14 14M14 -14L-14 14', 3.4, '#ffffff') + ln('M-14 -14L14 14M14 -14L-14 14', 1.4, SILK, ';stroke-dasharray:2 1.4'));
    if (kind === 'trash') return g(`<g transform="scale(.32) translate(-160 -160)">${S.web(160, 160, 80, false, 12)}</g>` + '<path class="brown" d="M-3 -20h6v40h-6Z"/>');
    if (kind === 'sheet') return g('<path class="glass" d="M-30 0q30 -16 60 0q-30 16 -60 0Z"/>' + ln('M-30 0q30 -16 60 0q-30 16 -60 0', 1) + ln('M-20 -20L-10 -2M0 -24L4 -4M20 -20L12 -2', 0.8));
    if (kind === 'irr') return g(ln('M-26 -22L10 6L-16 22M26 -18L-8 -6L18 20M-24 8L24 -4M0 -26L-4 26', 0.9));
    return g('<path class="glass" d="M-18 18v-20a18 18 0 0 1 36 0v20Z"/>' + ln('M-18 18v-20a18 18 0 0 1 36 0v20', 1) + '<path class="blue" d="M-30 -24h60" style="stroke:#6a98bd;stroke-width:2"/>');
  };
  F['swb-types'] = {
    alt: 'あみの しゅるい：まるい えんもう、ひづめの かたちの ジョロウグモ、しろい おびの コガネグモ、ごみを つける ゴミグモ、たなや さらの かたち、ふきそく、みずの なかの かね',
    box: '0 0 320 230',
    svg: `
      ${[['orb', 'えんもう'], ['hoof', 'ひづめがた'], ['band', 'しろい おび'], ['trash', 'ごみ つき'], ['sheet', 'たな・さら'], ['irr', 'ふきそく'], ['bell', 'みずの かね']].map(([k, name], i) => {
        const x = 46 + (i % 4) * 76, y = i < 4 ? 60 : 160;
        return `${mini(x, y, k)}${T(x, y + 50, name, 'tx-s')}`;
      }).join('')}`,
  };

  F['swb-no-web'] = {
    alt: 'クモの はんぶんほどは あみを はらずに えものを かる。ハエトリグモは えものに とびかかる',
    box: '0 0 320 180',
    svg: `
      <g transform="translate(-40 -40) scale(.7)">${S.web(160, 160, 70, false, 12)}</g>
      ${T(80, 168, 'あみを はる', 'tx-s')}
      ${S.spiderTop(200, 120, 0.6, 60)}
      <path class="ln thin s-soft dash" d="M214 110q30 -60 70 -40"/>
      <ellipse class="gray" cx="288" cy="72" rx="8" ry="5"/><path class="ln thin" d="M284 68l-4 -6M292 68l4 -6"/>
      ${T(240, 168, 'とびかかる', 'tx-s')}
      ${T(210, 24, 'はんぶんは あみを はらない', 'tx-s')}`,
  };

  F['swb-joro'] = {
    alt: 'ジョロウグモの あみは、たていとが ほぼ へいこうで、よこいとは がくふの ごせんの よう。したに ひろがる ひづめの かたちで、まえと うしろに ほじょの あみが あって 3じゅう',
    box: '0 0 320 210',
    svg: `
      ${ln('M110 30L70 180M130 30L110 186M150 30L148 190M170 30L186 188M190 30L226 182', 1.2)}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => ln(`M${92 - i * 4} ${70 + i * 16}Q148 ${62 + i * 16} ${206 + i * 5} ${70 + i * 16}`, 0.9)).join('')}
      ${[0, 1].map(i => ln(`M${40 + i * 220} 50L${60 + i * 220} 190M${30 + i * 220} 80L${80 + i * 220} 160`, 0.8, '#b8c0c3', ';stroke-dasharray:3 3')).join('')}
      ${S.spiderTop(150, 70, 0.45, 180)}
      ${T(150, 204, 'ごせんの ような よこいと', 'tx-s')}
      ${T(40, 30, 'ほじょの あみ', 'tx-s')}${T(280, 30, 'ほじょの あみ', 'tx-s')}`,
  };

  F['swb-kogane'] = {
    alt: 'コガネグモは たての まるい あみに、X じの しろい いと（かくれおび）を つけて、その まんなかに とまる',
    box: '0 0 320 210',
    svg: `
      <g transform="translate(0 -50)">${S.web(160, 155, 90, false, 16)}</g>
      ${ln('M126 71L194 139M194 71L126 139', 10, '#8c979b')}${ln('M126 71L194 139M194 71L126 139', 8, '#ffffff')}
      ${ln('M126 71L194 139M194 71L126 139', 2, SILK, ';stroke-dasharray:3 2')}
      ${S.spiderTop(160, 108, 0.5)}
      ${T(270, 70, 'X じの', 'tx-s')}${T(270, 86, 'かくれおび', 'tx')}${A('M254 92l-50 10')}
      ${T(160, 204, 'ひあたりの よい くさむらに', 'tx-s')}`,
  };

  F['swb-stabilimentum'] = {
    alt: 'かくれおびが なんの ために あるかは まだ きまって いない。からだの おんど、あみを まもる、てきから みを まもる、えものを とりやすく する、の すくなくとも 4つの せつが ある',
    box: '0 0 320 200',
    svg: `
      ${T(160, 100, '？', 'tx-b')}
      ${[['おんど', 70, 50], ['あみを まもる', 250, 50], ['てきから まもる', 70, 160], ['えものを とる', 250, 160]].map(([t, x, y]) => `${card(x - 62, y - 18, 124, 32)}${T(x, y + 3, t, 'tx-s')}`).join('')}
      ${A('M140 90l-50 -26')}${A('M180 90l50 -26')}${A('M140 112l-50 30')}${A('M180 112l50 30')}`,
  };

  // ================= うちゅう =================
  F['swb-skylab'] = {
    alt: '1973ねん7がつ、うちゅうステーション スカイラブに ニワオニグモ 2ひきが はこばれ、おもさの ない うちゅうで あみを はった',
    box: '0 0 320 200',
    svg: `
      <rect class="gray" x="40" y="70" width="140" height="60" rx="10"/><rect class="ln thin" x="40" y="70" width="140" height="60" rx="10"/>
      <rect class="blue" x="186" y="40" width="90" height="34" rx="2" opacity=".7"/><rect class="blue" x="186" y="126" width="90" height="34" rx="2" opacity=".7"/>
      <path class="ln thin" d="M180 100h6M231 74v52"/>
      <rect class="white" x="56" y="80" width="100" height="40" rx="4"/>
      <g transform="translate(66 68) scale(.2)">${S.web(160, 160, 80, false, 12)}</g>
      ${T(160, 26, '1973ねん スカイラブ', 'tx')}
      ${T(110, 160, 'ニワオニグモ 2ひき', 'tx-s')}${T(110, 176, 'アラベラと アニタ', 'tx-s')}`,
  };

  F['swb-iss'] = {
    alt: 'スカイラブの あとの あみは ふきそくだった。こくさいうちゅうステーションの じっけんでは、おもさが なくても おおくの あみは さゆうが そろい、ひかりの むきを めじるしに した',
    box: '0 0 320 200',
    svg: `
      <g transform="translate(-50 -40) scale(.7)">${ln('M150 100L90 60M150 100L230 70M150 100L120 190M150 100L220 160M150 100L70 130', 1.4)}${ln('M120 80q40 -10 60 30q-20 40 -60 20q-30 -20 0 -50', 1)}</g>
      ${T(80, 176, 'あとの あみは ふきそく', 'tx-s')}
      <circle class="yellow" cx="290" cy="40" r="14"/><circle class="ln thin" cx="290" cy="40" r="14"/>
      ${A('M274 50l-24 14')}
      <g transform="translate(110 -40) scale(.6)">${S.web(160, 160, 80, false, 12)}</g>
      ${T(226, 176, 'ひかりを めじるしに', 'tx-s')}`,
  };

  // ================= みてみよう =================
  F['swb-look'] = {
    alt: 'まるい あみを みつけたら、はなれた ところから たていとの かずを よそうして かぞえる。ゆうがたと あさに おなじ ばしょを みくらべる',
    box: '0 0 320 210',
    svg: `
      <g transform="translate(40 -50)">${S.web(160, 155, 80, false, 14)}</g>
      ${S.kid(50, 196, 1.6)}
      <path class="ln thin s-soft dash" d="M66 136L150 100"/>
      ${T(200, 204, 'たていとは なんぼん？', 'tx-s')}
      ${T(50, 36, 'さわらない', 'tx-s')}`,
  };

  F['swb-look-two'] = {
    alt: 'あきの うえこみで、ジョロウグモの ごせんの ような あみと、コガネグモの X じの おびの ある あみを みくらべる',
    box: '0 0 320 200',
    svg: `
      ${ln('M50 30L30 150M70 30L64 156M90 30L96 156M110 30L128 150', 1)}
      ${[0, 1, 2, 3, 4].map(i => ln(`M${42 - i * 3} ${60 + i * 18}Q80 ${54 + i * 18} ${118 + i * 3} ${60 + i * 18}`, 0.8)).join('')}
      ${T(80, 184, 'ジョロウグモ', 'tx-s')}
      <g transform="translate(146 -50) scale(.65)">${S.web(160, 160, 80, false, 14)}</g>
      ${ln('M232 36L268 72M268 36L232 72', 7, '#8c979b')}${ln('M232 36L268 72M268 36L232 72', 5, '#ffffff')}${ln('M232 36L268 72M268 36L232 72', 1.6, SILK, ';stroke-dasharray:3 2')}
      ${T(250, 184, 'コガネグモ', 'tx-s')}
      ${T(160, 100, '↔', 'tx-b')}`,
  };
})();
