// きゅうばん（3）: なにでできてる（trivia/suction-cup-materials.md）。
// ふくろの うらの ざいしつ → やわらかい わけ → ひえんビ → エチレン → えんそ → モノマー → つぶに して つなげる → しお6わり
// → かそざい → くさりの あいだ → しゃしゅつせいけい → つるつるの かた → おゆ → こうじょうの ゴム → せいでんき → としを とる → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, ln, shape, panel, A, no, ok, dots, glassWall, roughWall, cup, handPush } = window.AHA_SUC;
  const box = (x, y, w, h, fill = '#fffdf8', rx = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${fill}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const PVC = '#d9ecef';
  // すきとおった きゅうばん（まえから）
  const clear = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${PVC}" opacity="0.9"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r * 0.3}" style="fill:#b7d3d8"/><path d="M${x - r * 0.6} ${y - r * 0.3}q${r * 0.2} ${-r * 0.4} ${r * 0.6} ${-r * 0.5}" style="fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round"/>`;
  // たる（タンク）
  const tank = (x, y, w, h, fill, label) => `${shape(`M${x} ${y + 8}Q${x} ${y} ${x + w / 2} ${y}Q${x + w} ${y} ${x + w} ${y + 8}V${y + h - 8}Q${x + w} ${y + h} ${x + w / 2} ${y + h}Q${x} ${y + h} ${x} ${y + h - 8}Z`, fill)}${label ? T(x + w / 2, y + h / 2 + 5, label, 'tx-k') : ''}`;
  // くさり（ジグザグ）
  const chain = (x, y, n, step = 14, amp = 6, c = '#6a98bd') => {
    let d = `M${x} ${y}`; for (let i = 1; i <= n; i++) d += `L${x + i * step} ${y + (i % 2 ? -amp : amp)}`;
    return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>`;
  };
  const drop = (x, y, r, c = '#e5b844') => `<path d="M${x} ${y - r * 1.6}Q${x + r} ${y - r * 0.2} ${x + r} ${y + r * 0.2}A${r} ${r} 0 0 1 ${x - r} ${y + r * 0.2}Q${x - r} ${y - r * 0.2} ${x} ${y - r * 1.6}Z" style="fill:${c}"/>`;

  F['suction-cup-materials'] = {
    alt: 'きゅうばんの ざいりょう。すきとおった えんビ、いろの ついた ゴム、ゴムのように のびる エラストマー',
    box: '0 0 320 180',
    svg: `${clear(60, 80, 40)}<circle cx="160" cy="80" r="40" style="fill:#c9634e"/><circle class="ln thin" cx="160" cy="80" r="40"/><circle cx="160" cy="80" r="12" style="fill:#a84e3c"/>
      <circle cx="260" cy="80" r="40" style="fill:#e3aab2"/><circle class="ln thin" cx="260" cy="80" r="40"/><circle cx="260" cy="80" r="12" style="fill:#c98a94"/>
      ${T(60, 146, 'えんビ', 'tx')}${T(160, 146, 'ゴム', 'tx')}${T(260, 146, 'エラストマー', 'tx')}`
  };

  F['scm-labels'] = {
    alt: 'きゅうばんフックの ふくろの うらの「ざいしつ」の らん。えんかビニル じゅし、ごうせいゴム（エヌビーアール）、エラストマー じゅし、スチレンけいの エラストマー などと かいて ある',
    box: '0 0 320 190',
    svg: `${box(20, 14, 280, 162, '#fbf7ec')}
      ${T(160, 40, 'ざいしつ', 'tx-b')}
      ${[['えんかビニル じゅし', PVC], ['ごうせいゴム（エヌビーアール）', '#c9634e'], ['エラストマー じゅし', '#e3aab2'], ['スチレンけい エラストマー', '#cde2c0']].map(([s, c], i) => `<circle cx="50" cy="${70 + i * 28}" r="9" style="fill:${c}"/><circle class="ln thin" cx="50" cy="${70 + i * 28}" r="9"/>${T(70, 75 + i * 28, s, 'tx', 'start')}`).join('')}`
  };

  F['scm-soft'] = {
    alt: 'やわらかい きゅうばんは めんの でこぼこに あわせて かたちが かわり、すきまを ふさぐ。かたい ざいりょうだと かたちが かわらず、すきまが のこる',
    box: '0 0 320 180',
    svg: `${panel(8, 8, 148, 164)}${panel(164, 8, 148, 164)}
      ${T(82, 28, 'やわらかい')}${T(238, 28, 'かたい')}
      <path d="M20 120Q30 112 40 120T60 120T80 120T100 120T120 120T140 120V150H20Z" style="fill:${C.rough}"/>
      <path d="M20 120Q30 112 40 120T60 120T80 120T100 120T120 120T140 120V96H20Z" style="fill:${C.cup}"/>${ln('M20 120Q30 112 40 120T60 120T80 120T100 120T120 120T140 120')}
      <path d="M176 120Q186 112 196 120T216 120T236 120T256 120T276 120T296 120V150H176Z" style="fill:${C.rough}"/>
      <rect x="176" y="90" width="120" height="22" style="fill:#9aa0a6"/>${ln('M176 112H296')}
      ${A('M236 140V118', C.air, 1.6)}${T(238, 164, 'すきまが のこる', 'tx-s')}${T(82, 164, 'ぴったり', 'tx-s')}
      ${ok(82, 60)}${no(238, 60)}`
  };

  F['scm-nonpvc'] = {
    alt: 'ひえんビの きゅうちゃくばん。えんビには えんそが ふくまれるので、もやした ときの ことを かんがえて、えんそを ふくまない スチレンけいの ざいりょうに した',
    box: '0 0 320 180',
    svg: `${clear(80, 84, 46)}${T(80, 154, 'えんビ（えんそ あり）', 'tx-s')}
      <circle cx="240" cy="84" r="46" style="fill:#cde2c0"/><circle class="ln thin" cx="240" cy="84" r="46"/><circle cx="240" cy="84" r="14" style="fill:#a8c79a"/>
      ${T(240, 154, 'ひえんビ（えんそ なし）', 'tx-s')}${A('M136 84H186', C.arrow, 2)}`
  };

  F['scm-ethylene'] = {
    alt: 'だん1：げんゆから とれる ナフサを ねつで ぶんかいして、エチレンという きたいを とる',
    box: '0 0 320 160',
    svg: `${tank(20, 40, 70, 80, '#c9b48a', 'ナフサ')}
      ${A('M100 80H140', C.arrow, 2)}
      <path d="M150 120h40v-50q0 -10 -10 -10h-20q-10 0 -10 10z" style="fill:#e09d62"/>${ln('M150 120h40v-50q0 -10 -10 -10h-20q-10 0 -10 10z')}
      ${T(170, 140, 'ねつで ぶんかい', 'tx-s')}
      ${A('M200 80H230', C.arrow, 2)}
      ${dots(10, 240, 50, 300, 110, 41, () => false, 4, C.air)}${T(270, 140, 'エチレン', 'tx')}`
  };

  F['scm-chlorine'] = {
    alt: 'だん2：こうぎょうようの しおを でんきで ぶんかいして、えんそを とる',
    box: '0 0 320 160',
    svg: `${shape('M30 120L60 70L90 120Z', '#ffffff')}${T(60, 140, 'しお', 'tx')}
      ${A('M100 96H140', C.arrow, 2)}
      ${box(150, 60, 70, 60, '#e3eff3')}<path d="M175 50V90M195 50V90" style="stroke:#5c6166;stroke-width:4"/>
      <path d="M186 30l-6 10h8l-6 10" style="fill:none;stroke:#e5b844;stroke-width:2.5"/>${T(185, 140, 'でんきで ぶんかい', 'tx-s')}
      ${A('M228 96H250', C.arrow, 2)}
      ${dots(8, 256, 64, 304, 112, 43, () => false, 4, '#a8c79a')}${T(280, 140, 'えんそ', 'tx')}`
  };

  F['scm-vcm'] = {
    alt: 'だん3：エチレンと えんそを しょくばいの はいった はんのうきで あわせて にえんかエチレンに し、すうひゃく ℃の ろで ぶんかいして えんビモノマーに する',
    box: '0 0 320 170',
    svg: `${dots(5, 14, 40, 50, 70, 51, () => false, 4, C.air)}${dots(5, 14, 96, 50, 126, 52, () => false, 4, '#a8c79a')}
      ${A('M56 56L80 74', C.arrow, 1.6)}${A('M56 110L80 92', C.arrow, 1.6)}
      ${tank(86, 50, 60, 70, '#cde2e8', 'まぜる')}
      ${A('M152 84H176', C.arrow, 2)}
      ${box(182, 50, 50, 70, '#e09d62')}<path d="M196 112q4 -12 0 -20q8 6 6 -6q10 10 4 26z" style="fill:#e5b844"/>${T(207, 74, 'ろ', 'tx-k')}
      ${A('M238 84H258', C.arrow, 2)}
      <circle cx="282" cy="84" r="16" style="fill:#d9ecef"/><circle class="ln thin" cx="282" cy="84" r="16"/>
      ${T(116, 146, 'しょくばい', 'tx-s')}${T(207, 146, 'すうひゃく ℃', 'tx-s')}${T(282, 146, 'モノマー', 'tx-s')}`
  };

  F['scm-polymer'] = {
    alt: 'だん4：みずの なかで えんビモノマーを ちいさな しずくに し、すうきあつ・40から60℃で はんのうさせると、たくさん つながって えんビじゅしの つぶ（ちょっけい 0.08から0.2ミリ）に なる',
    box: '0 0 320 180',
    svg: `${tank(20, 30, 120, 120, '#e3eff3')}
      ${dots(14, 34, 50, 126, 136, 61, () => false, 5, '#d9ecef')}
      ${(() => { let s = ''; const R = [[50, 60], [80, 100], [110, 70], [60, 120], [104, 126]]; R.forEach(([x, y]) => { s += `<circle class="ln thin" cx="${x}" cy="${y}" r="5"/>`; }); return s; })()}
      <path d="M80 30V14M60 14H100" style="stroke:#5c6166;stroke-width:3"/>
      ${A('M150 90H178', C.arrow, 2)}
      ${chain(186, 70, 8, 14, 6, '#6a98bd')}${chain(186, 100, 8, 14, 6, '#6a98bd')}
      ${T(80, 168, '40〜60℃', 'tx-s')}${T(244, 140, 'つながって つぶに', 'tx-s')}`
  };

  F['scm-salt60'] = {
    alt: 'えんビは 10の うち 4が せきゆから、6が しおから つくられて いる',
    box: '0 0 320 150',
    svg: `${Array.from({ length: 10 }, (_, i) => `<rect x="${22 + i * 28}" y="40" width="24" height="44" rx="4" style="fill:${i < 4 ? '#7a6a55' : '#ffffff'}"/><rect class="ln thin" x="${22 + i * 28}" y="40" width="24" height="44" rx="4"/>`).join('')}
      ${T(78, 112, 'せきゆ 4', 'tx')}${T(218, 112, 'しお 6', 'tx')}`
  };

  F['scm-plasticizer'] = {
    alt: 'かそざいの りょう。かたい えんビは いれないか 5％ほど。やわらかい えんビは 30から50％も くわえる',
    box: '0 0 320 180',
    svg: `${panel(8, 8, 148, 164)}${panel(164, 8, 148, 164)}
      ${T(82, 28, 'かたい えんビ')}${T(238, 28, 'やわらかい えんビ')}
      <rect x="52" y="50" width="60" height="100" style="fill:#d9ecef"/><rect x="52" y="145" width="60" height="5" style="fill:#e5b844"/><rect class="ln thin" x="52" y="50" width="60" height="100"/>
      <rect x="208" y="50" width="60" height="100" style="fill:#d9ecef"/><rect x="208" y="105" width="60" height="45" style="fill:#e5b844"/><rect class="ln thin" x="208" y="50" width="60" height="100"/>
      ${T(82, 166, 'かそざい 5％ほど', 'tx-s')}${T(238, 166, 'かそざい 30〜50％', 'tx-s')}`
  };

  F['scm-chains'] = {
    alt: 'かそざいの つぶが えんビの ながい くさりの あいだに はいりこみ、くさりどうしの ひきあう ちからを よわめ、すきまを ふやして うごきやすく する',
    box: '0 0 320 180',
    svg: `${panel(8, 8, 148, 164)}${panel(164, 8, 148, 164)}
      ${T(82, 28, 'かそざい なし')}${T(238, 28, 'かそざい あり')}
      ${[56, 72, 88, 104, 120].map(y => chain(24, y, 8, 14, 5)).join('')}
      ${[52, 80, 108, 136].map(y => chain(180, y, 8, 14, 5)).join('')}
      ${[[196, 66], [230, 94], [266, 66], [210, 122], [250, 122], [284, 94]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:#e5b844"/>`).join('')}
      ${T(82, 160, 'ぎっしり かたい', 'tx-s')}${T(238, 160, 'すきまで うごく', 'tx-s')}`
  };

  F['scm-injection'] = {
    alt: 'しゃしゅつせいけい。えんビの こなに いろいろな くすりを まぜた コンパウンドを とかして、ちゅうしゃきの ように かながたの なかへ おしこんで かたちに する',
    box: '0 0 320 170',
    svg: `${shape('M30 40L70 40L60 70H40Z', '#d9ecef')}${T(50, 30, 'コンパウンド', 'tx-s')}
      ${shape('M40 70H200V100H40Z', '#9aa0a6')}${shape('M200 76H214V94H200Z', '#7a7f85')}
      ${A('M60 85H180', '#e09d62', 3)}
      ${shape('M220 50H300V130H220Z', '#5c6166')}${shape('M240 74Q240 66 260 66Q280 66 280 74V100H240Z', '#d9ecef')}
      ${T(260, 150, 'かながた', 'tx')}${T(120, 124, 'とかして おしこむ', 'tx-s')}`
  };

  F['scm-mold'] = {
    alt: 'シリコーンの きゅうばんの つくりかた。2つに わかれる かたに えきを ながしこみ、50℃・やく 7きあつで 1じかんはん いじょう かためる。めんに ふれる がわの かたは とても なめらかに する',
    box: '0 0 320 180',
    svg: `${shape('M60 30H260V80H60Z', '#c9b8d8')}${T(160, 60, 'うえの かた', 'tx-k')}
      ${shape('M60 100H260V150H60Z', '#d9dde1')}<path d="M110 100Q110 124 160 126Q210 124 210 100Z" style="fill:#e3aab2"/>
      <path d="M100 104H220" style="stroke:#fff;stroke-width:2;stroke-linecap:round"/>
      ${A('M160 86V96', C.arrow, 1.6)}
      ${T(160, 172, 'したの かたは つるつるに', 'tx-s')}${T(290, 70, '50℃', 'tx-s')}`
  };

  F['scm-hotwater'] = {
    alt: 'えんビの きゅうちゃくばんは、ねっとうに すうびょう つけると かたちが もどる と メーカーは かいて いる。ねっとうを あつかうのは おとなだけ',
    box: '0 0 320 180',
    svg: `${shape('M40 70H160L150 150H50Z', '#e3eff3')}<rect x="44" y="90" width="112" height="56" style="fill:#cde2e8"/>
      <path d="M70 60q6 -10 0 -20M100 60q6 -10 0 -20M130 60q6 -10 0 -20" style="fill:none;stroke:#9aa0a6;stroke-width:2;stroke-linecap:round"/>
      ${clear(100, 120, 18)}
      ${A('M176 110H206', C.arrow, 2)}
      ${clear(256, 110, 30)}
      ${T(100, 172, 'ねっとうに すうびょう', 'tx-s')}${T(256, 172, 'かたちが もどる', 'tx-s')}
      ${T(256, 40, 'おとなだけ', 'tx')}`
  };

  F['scm-rubbers'] = {
    alt: 'こうじょうの きゅうばんの ゴム。ニトリルゴムは 0から120℃で あぶらや すりへりに つよい。シリコーンゴムは マイナス30から200℃で たべもの。ウレタンゴムは 0から60℃で だんボール。フッソゴムは 0から250℃で ねつと くすりに いちばん つよい',
    box: '0 0 320 200',
    svg: `${(() => {
      const rows = [['ニトリル', 0, 120, '#c9634e', 'あぶら・すりへり'], ['シリコーン', -30, 200, '#e0b070', 'たべもの'], ['ウレタン', 0, 60, '#8f83bf', 'だんボール'], ['フッソ', 0, 250, '#2e8a63', 'ねつ・くすり']];
      const X = t => 120 + (t + 40) * 0.62;
      let s = `${ln(`M${X(0)} 20V172`)}${T(X(0), 190, '0℃', 'tx-s')}${T(X(100), 190, '100℃', 'tx-s')}${T(X(200), 190, '200℃', 'tx-s')}<path d="M${X(100)} 20V172M${X(200)} 20V172" style="stroke:#d9d4c7;stroke-width:1;stroke-dasharray:3 3"/>`;
      rows.forEach(([n, a, b, c, u], i) => { const y = 30 + i * 38; s += `${T(10, y + 10, n, 'tx', 'start')}${T(10, y + 26, u, 'tx-s', 'start')}<rect x="${X(a)}" y="${y}" width="${X(b) - X(a)}" height="16" rx="5" style="fill:${c}"/>`; });
      return s;
    })()}`
  };

  F['scm-conductive'] = {
    alt: 'でんきを とおしやすく した ゴムの きゅうばんは、はんどうたいのような せいでんきを きらう ぶひんを つかむ。せいでんきを にがす',
    box: '0 0 320 170',
    svg: `${shape('M140 20H180V70H140Z', '#9aa0a6')}${shape('M126 70H194Q196 86 182 88H138Q124 86 126 70Z', '#3f4448')}
      ${shape('M110 88H210V104H110Z', '#2e8a63')}${[120, 140, 160, 180, 200].map(x => `<rect x="${x - 4}" y="104" width="4" height="10" style="fill:#c9ced3"/>`).join('')}
      <path d="M160 20V8H260V150" style="fill:none;stroke:#e5b844;stroke-width:2;stroke-dasharray:4 3"/>
      ${A('M260 140V156', '#e5b844', 2)}
      ${T(160, 140, 'はんどうたい', 'tx-s')}${T(290, 80, 'でんきを', 'tx-s')}${T(290, 96, 'にがす', 'tx-s')}`
  };

  F['scm-aging'] = {
    alt: 'ゴムは しぜんに としを とって かわって いく。15から25℃で、オゾンや ちょくしゃにっこう・しがいせんを さけて しまい、24かげつ いないに つかう',
    box: '0 0 320 180',
    svg: `${panel(8, 8, 148, 164)}${panel(164, 8, 148, 164)}
      ${T(82, 28, 'あたらしい')}${T(238, 28, 'としを とった')}
      <circle cx="82" cy="94" r="44" style="fill:${C.cup}"/><circle class="ln thin" cx="82" cy="94" r="44"/>
      <path d="M194 94Q194 52 238 50Q284 54 282 96Q278 136 238 138Q196 136 194 94Z" style="fill:#d8c0a0"/>${ln('M194 94Q194 52 238 50Q284 54 282 96Q278 136 238 138Q196 136 194 94Z')}
      ${ln('M214 76l10 8M250 110l12 6M236 66l2 12')}
      <circle cx="300" cy="40" r="8" style="fill:#e5b844"/>
      ${T(82, 160, '15〜25℃で しまう', 'tx-s')}${T(238, 160, 'ひかり・オゾンを さける', 'tx-s')}`
  };

  F['scm-look'] = {
    alt: 'みてみよう：きゅうばんフックの ふくろの うらの「ざいしつ」を みて、えんかビニル、ゴム、エラストマーの どれか くらべる。すきとおった きゅうばんと いろの ついた きゅうばんを ならべて みる',
    box: '0 0 320 180',
    svg: `${box(20, 20, 130, 140, '#fbf7ec')}${T(85, 46, 'ざいしつ', 'tx')}${ln('M36 60H134M36 80H120M36 100H128')}
      <circle cx="104" cy="126" r="22" style="fill:none;stroke:${C.air};stroke-width:3"/><path d="M120 142L136 158" style="stroke:${C.air};stroke-width:4;stroke-linecap:round"/>
      ${clear(214, 70, 28)}<circle cx="270" cy="120" r="28" style="fill:#c9634e"/><circle class="ln thin" cx="270" cy="120" r="28"/>
      ${T(214, 116, 'えんビ？', 'tx-s')}${T(270, 168, 'ゴム？', 'tx-s')}`
  };
})();
