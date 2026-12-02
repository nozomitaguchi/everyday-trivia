// うみ (3): tides — the moon pulls, two bulges, 50 minutes later each day, spring and neap tides, Ariake Sea, tide tables.
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const SEA = '#9cc3d8', DEEP = '#4f7fa6', SKY = '#eaf2f6', SAND = '#e8dcb5', LAND = '#c9b48a';
  const rect = (x, y, w, h, fill, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${fill}"/>`;
  const frame = (x, y, w, h, rx = 0) => `<rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:none"/>`;
  const wave = (x1, x2, y, c = '#5f8fae') => { let d = `M${x1} ${y}`; for (let x = x1; x < x2; x += 20) d += `q5 -4 10 0t10 0`; return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:1.2"/>`; };
  const sun = (x, y, r = 12) => {
    let d = '';
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; d += `M${(x + Math.cos(a) * (r + 4)).toFixed(1)} ${(y + Math.sin(a) * (r + 4)).toFixed(1)}L${(x + Math.cos(a) * (r + 9)).toFixed(1)} ${(y + Math.sin(a) * (r + 9)).toFixed(1)}`; }
    return `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/><path d="${d}" style="stroke:#e5b844;stroke-width:2;stroke-linecap:round;fill:none"/>`;
  };
  const moon = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#e8e2c8"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.2}" r="${r * 0.18}" style="fill:#cfc7a6"/><circle cx="${x + r * 0.3}" cy="${y + r * 0.3}" r="${r * 0.13}" style="fill:#cfc7a6"/>`;
  // earth with an ocean "egg" stretched along x
  const earth = (x, y, r = 30, stretch = 14, ang = 0) => `<g transform="translate(${x} ${y}) rotate(${ang})">
    <ellipse cx="0" cy="0" rx="${r + stretch}" ry="${r + 2}" style="fill:${SEA}"/><ellipse class="ln thin" cx="0" cy="0" rx="${r + stretch}" ry="${r + 2}" style="stroke-dasharray:3 3"/>
    <circle cx="0" cy="0" r="${r}" class="green"/><circle class="ln thin" cx="0" cy="0" r="${r}"/>
    <path d="M${-r * 0.5} ${-r * 0.3}q${r * 0.3} ${-r * 0.4} ${r * 0.6} 0t${r * 0.4} ${r * 0.4}" style="fill:none;stroke:#1f5c42;stroke-width:1"/></g>`;
  const kid = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="brown" cx="0" cy="-30" r="8"/><circle class="ln thin" cx="0" cy="-30" r="8"/>
    <path class="${cls}" d="M-8 -21h16l2 18h-20Z"/><path class="ln thin" d="M-8 -21h16l2 18h-20Z"/></g>`;
  const beach = (lvl) => `${rect(0, 0, 320, 60, SKY)}<path d="M0 ${150 - lvl}L320 ${150 - lvl}V170H0Z" style="fill:${SEA}"/><path d="M0 170L320 100V170Z" style="fill:${SAND}"/>`;

  // ================= いちばん上：まんちょうと かんちょう =================
  F['sea-tide'] = {
    alt: 'おなじ はまべでも、まんちょうの ときは うみの みずが たかく きて、かんちょうの ときは とおくまで ひいて すなはまが ひろく なる',
    svg: `
      <g>${rect(0, 0, 150, 130, SKY)}<path d="M0 50H150V130H0Z" style="fill:${SEA}"/><path d="M0 130L150 70V130Z" style="fill:${SAND}"/>${wave(0, 110, 52)}${frame(0, 0, 150, 130)}</g>
      <g>${rect(170, 0, 150, 130, SKY)}<path d="M170 100H320V130H170Z" style="fill:${SEA}"/><path d="M170 130L320 70V130Z" style="fill:${SAND}"/>${wave(170, 230, 102)}${frame(170, 0, 150, 130)}</g>
      ${T(75, 152, 'まんちょう', 'tx')}${T(245, 152, 'かんちょう', 'tx')}
      ${T(75, 170, 'みずが たかい', 'tx-s')}${T(245, 170, 'みずが ひく', 'tx-s')}`,
    box: '0 0 320 180',
  };

  // ================= きちょうりょく =================
  F['stide-force'] = {
    alt: 'しおの みちひきを おこすのは、つきが ちきゅうを ひく ちから（いんりょく）と、ちきゅうと つきが いっしょに まわる ことで うまれる ちから（かんせいりょく）を あわせた ちから',
    svg: `
      ${earth(80, 90, 34, 0)}${moon(270, 90, 16)}
      ${A('M126 80H238')}${T(182, 70, 'つきの いんりょく', 'tx-s')}
      <circle cx="120" cy="90" r="3" class="coal"/>${T(120, 140, 'いっしょに まわる まんなか', 'tx-s')}
      <path d="M100 30a50 50 0 0 1 60 0" class="ln thin" style="fill:none"/>${A('M152 24l8 6')}
      ${T(160, 172, 'ふたつを あわせて しおを うごかす', 'tx-s')}`,
    box: '0 0 320 184',
  };

  // ================= ふたつの ふくらみ =================
  F['stide-bulge'] = {
    alt: 'いんりょくは ちかいほど つよい。つきの がわは つよく、はんたいがわは よわく ひかれるので、ちきゅうの うみは つきの がわと はんたいがわの ふたつに ふくらむ',
    svg: `
      ${earth(120, 90, 34, 22)}${moon(282, 90, 14)}
      ${A('M168 90h44')}${A('M120 90h18')}${A('M72 90h8')}
      <path class="ln thin" d="M190 34v50M128 34v50M76 34v50" style="stroke-dasharray:2 3"/>
      ${T(190, 28, 'つよい', 'tx-s')}${T(128, 28, 'ふつう', 'tx-s')}${T(70, 28, 'よわい', 'tx-s')}
      ${T(170, 150, 'もりあがる', 'tx-s')}${T(50, 150, 'もりあがる', 'tx-s')}
      <path d="M170 140l-6-18M50 140l8-18" class="ln thin"/>
      ${T(160, 176, 'りょうがわが ふくらむ', 'tx')}`,
    box: '0 0 320 186',
  };

  // ================= 1にち 2かい =================
  F['stide-rotate'] = {
    alt: 'ちきゅうは 1にちに 1かい まわる。うみの ふくらみは ふたつ あるので、おなじ ばしょは 1にちに 2かい ふくらみの したを とおり、まんちょうが 2かい くる',
    svg: `
      ${earth(130, 96, 40, 22)}${moon(292, 96, 12)}
      <circle cx="130" cy="56" r="5" class="red"/><circle class="ln thin" cx="130" cy="56" r="5"/>
      <path d="M86 50a62 62 0 0 1 88 0" class="ln thin" style="fill:none"/>${A('M168 44l8 8')}
      ${T(130, 30, 'まわる', 'tx-s')}
      ${T(198, 136, 'まんちょう①', 'tx-s', 'start')}${T(14, 136, 'まんちょう②', 'tx-s', 'start')}
      ${T(160, 178, '1にちに 2かい くる', 'tx')}`,
    box: '0 0 320 188',
  };

  // ================= 50ぷん おくれる =================
  F['stide-50min'] = {
    alt: 'ちきゅうが 1かい まわる あいだに、つきも すこし さきへ すすむ。だから つきが まみなみに くるのは へいきん 24じかん50ぷんごとで、まんちょうは まいにち やく 50ぷん おそく なる',
    svg: `
      <circle cx="90" cy="100" r="30" class="green"/><circle class="ln thin" cx="90" cy="100" r="30"/>
      <path d="M90 100m-110 0a110 110 0 0 1 220 0" style="fill:none;stroke:#b8b0a0;stroke-dasharray:3 4"/>
      ${moon(200, 100, 11)}${moon(196, 72, 11)}
      ${A('M204 92q4-6 0-12')}
      ${T(240, 104, 'きょう', 'tx-s', 'start')}${T(214, 62, 'あした', 'tx-s', 'start')}
      ${T(160, 160, 'まんちょう → つぎの まんちょう 12じかん25ふん', 'tx-s')}
      ${T(160, 180, 'まいにち やく 50ぷん おそく なる', 'tx')}`,
    box: '0 0 320 190',
  };

  // ================= たいようも ひく、つきの はんぶん =================
  F['stide-sun'] = {
    alt: 'たいようも しおを おこすが、その ちからは つきの やく はんぶん',
    svg: `
      ${sun(40, 70, 26)}<circle cx="170" cy="70" r="20" class="green"/><circle class="ln thin" cx="170" cy="70" r="20"/>${moon(270, 70, 10)}
      <path d="M78 70h70" style="stroke:#e5b844;stroke-width:4"/>
      <path d="M194 70h60" style="stroke:#8f83bf;stroke-width:8"/>
      ${T(112, 122, 'たいよう', 'tx-s')}${T(112, 138, 'はんぶんくらい', 'tx-b')}
      ${T(230, 122, 'つき', 'tx-s')}${T(230, 138, '1', 'tx-b')}`,
    box: '0 0 320 150',
  };

  // ================= おおしおと こしお =================
  F['stide-spring-neap'] = {
    alt: 'しんげつと まんげつの ころは、つきと たいようが ちきゅうから みて いっちょくせんに かさなり、みちひきの さが おおきい おおしお。はんげつの ころは、さが ちいさい こしお',
    svg: `
      ${sun(24, 50, 12)}${earth(110, 50, 18, 16)}${moon(170, 50, 8)}
      ${T(230, 46, 'おおしお', 'tx', 'start')}${T(230, 64, 'まんげつ・しんげつ', 'tx-s', 'start')}
      ${sun(24, 168, 12)}<g>${earth(110, 168, 18, 6, 90)}</g>${moon(110, 124, 8)}
      ${T(230, 164, 'こしお', 'tx', 'start')}${T(230, 182, 'はんげつ', 'tx-s', 'start')}
      <path class="ln thin" d="M10 98H310" style="stroke-dasharray:3 4"/>`,
    box: '0 0 320 200',
  };

  // ================= しおの おくれ（しおれい） =================
  F['stide-lag'] = {
    alt: 'おおしおと こしおは しんげつから つぎの しんげつまでに 2かいずつ くる。おおしおは しんげつや まんげつの ちょうど そのときでは なく、にほんの ちかくでは 1〜2にち おくれる',
    svg: `
      <path d="M20 90q35-60 70 0t70 0t70 0t70 0" style="fill:none;stroke:#6a98bd;stroke-width:3"/>
      ${[20, 160, 300].map(x => `<circle cx="${x}" cy="130" r="9" style="fill:#3c3a40"/><circle class="ln thin" cx="${x}" cy="130" r="9"/>`).join('')}
      ${moon(90, 130, 9)}${moon(230, 130, 9)}
      ${T(20, 154, 'しんげつ', 'tx-s')}${T(90, 154, 'まんげつ', 'tx-s')}${T(160, 154, 'しんげつ', 'tx-s')}
      <path d="M55 30v20M20 40h35" class="ln thin"/>${A('M24 40h28')}
      ${T(60, 22, '1〜2にち おくれて おおしお', 'tx-s', 'start')}
      ${T(160, 178, 'ひとつきに おおしおが 2かい', 'tx')}`,
    box: '0 0 320 188',
  };

  // ================= ばしょで ちがう =================
  F['stide-range'] = {
    alt: 'みちひきの さの くらべ。にほんかいは すうじゅっセンチ、ありあけかいは さいだい やく 6メートル、カナダの ファンディわんでは 16メートルに なる ところも ある',
    svg: `
      <path class="ln" d="M20 180H300"/>
      ${rect(40, 178, 50, 2, '#6a98bd')}${rect(135, 142, 50, 38, '#6a98bd')}${rect(230, 78, 50, 102, '#6a98bd')}
      ${T(65, 156, 'すうじゅっ', 'tx-s')}${T(65, 170, 'センチ', 'tx-s')}
      ${T(160, 134, 'やく 6m', 'tx')}${T(255, 70, '16m', 'tx')}
      ${T(65, 200, 'にほんかい', 'tx-s')}${T(160, 200, 'ありあけかい', 'tx-s')}${T(255, 200, 'ファンディわん', 'tx-s')}`,
    box: '0 0 320 210',
  };

  // ================= ありあけかいの ゆれ =================
  F['stide-ariake'] = {
    alt: 'ありあけかいは ほそながい わん。わんの なかを みずが いったり きたり する じかん（やく はんにち）が、そとの うみの しおの じかんと ちかいので、ぶらんこを ゆれに あわせて おすように ゆれが おおきく なる',
    svg: `
      ${rect(0, 0, 320, 150, '#e8e0c8')}
      <path d="M150 150C140 110 130 70 160 20C190 60 200 110 210 150Z" style="fill:${SEA}"/><path class="ln thin" d="M150 150C140 110 130 70 160 20C190 60 200 110 210 150"/>
      <path d="M0 150h320v20H0Z" style="fill:${DEEP}"/>
      ${A('M176 120V50')}${A('M164 54V124')}
      ${T(240, 60, 'ほそながい', 'tx-s', 'start')}${T(240, 76, 'わん', 'tx-s', 'start')}
      ${T(160, 192, 'そとの しおと ゆれる じかんが ちかい', 'tx-s')}
      <g transform="translate(60 40)"><path class="ln thin" d="M0 0l-14 50M0 0l14 50"/><path class="ln" d="M-24 50h48"/><path d="M0 0L20 50" class="ln thin" style="stroke-dasharray:2 2"/></g>
      ${T(60, 112, 'ぶらんこと おなじ', 'tx-s')}`,
    box: '0 0 320 200',
  };

  // ================= ちょういひょう：なみを たしあわせる =================
  F['stide-harmonic'] = {
    alt: 'しおの ゆれを、しゅうきの ちがう たくさんの なみ（ぶんちょう）に わけ、それを たしあわせて よそうする。きしょうちょうの ちょういひょうは 60この ぶんちょうで けいさん',
    svg: `
      <path d="M20 30q15-20 30 0t30 0t30 0t30 0" style="fill:none;stroke:#8f83bf;stroke-width:2"/>
      <path d="M20 70q30-14 60 0t60 0" style="fill:none;stroke:#e09d62;stroke-width:2"/>
      <path d="M20 108q8-8 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0" style="fill:none;stroke:#2e8a63;stroke-width:2"/>
      ${T(150, 34, 'なみ1', 'tx-s', 'start')}${T(150, 74, 'なみ2', 'tx-s', 'start')}${T(150, 112, 'なみ3…', 'tx-s', 'start')}
      ${A('M196 70h22')}
      <path d="M226 70q8-34 18-4t14 8t14-26t20 10" style="fill:none;stroke:#6a98bd;stroke-width:3"/>
      ${T(260, 120, 'しおの よそう', 'tx-s')}
      ${T(160, 152, '60この なみを たす', 'tx')}`,
    box: '0 0 320 164',
  };

  // ================= つきだと きづくまで =================
  F['stide-history'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: '1600ねんだい', t: 'ガリレオ', t2: 'ちきゅうの うごきで せつめい（つきは むし）', c: 'gray' },
    { y: '', t: 'ケプラーたち', t2: 'つきの せいだと かんがえる' },
    { y: '1687', t: 'ニュートン', t2: 'ばんゆういんりょく', c: 'blue' },
    { y: '1867ごろ', t: 'ケルビンきょう', t2: 'たくさんの なみに わける' },
    { y: '1873', t: 'しおを けいさんする きかい', t2: '10の なみを はぐるまで たす', c: 'green' },
    { y: '1899', t: 'にほんの すいろぶ', t2: 'しおの よほうを けいさん', c: 'red' },
  ], 'しおの みちひきが わかって きた ねんぴょう。ガリレオは ちきゅうの うごきで せつめい、ケプラーたちは つきの せい、1687ねん ニュートン、1867ねんごろ ケルビンきょう、1873ねん けいさんする きかい、1899ねん にほんで よほう');

  // ================= にほんの ちょうせきひょう =================
  F['stide-japan'] = {
    alt: 'にほんでは かいぐんの すいろぶが 1899ねんに しおの よほうの けいさんを はじめ、1907ねんの ほんが ちょうせきひょうの はじまり。1916ねんばんから ケルビンしきの きかいで けいさんした',
    svg: `
      ${[['1899', 'けいさんを はじめる'], ['1907', 'ほんに のせる'], ['1916', 'きかいで けいさん']].map(([y, t], i) => `
        <rect x="${14 + i * 102}" y="30" width="90" height="70" rx="6" class="pale"/><rect class="ln thin" x="${14 + i * 102}" y="30" width="90" height="70" rx="6" style="fill:none"/>
        ${T(59 + i * 102, 62, y, 'tx-b')}${T(59 + i * 102, 118, t, 'tx-s')}`).join('')}
      ${A('M106 64h6')}${A('M208 64h6')}
      <g transform="translate(263 80)">${[0, 1, 2].map(i => `<circle cx="${-18 + i * 18}" cy="0" r="7" style="fill:none;stroke:#77736a;stroke-width:1.4"/>`).join('')}</g>`,
    box: '0 0 320 130',
  };

  // ================= しおひがりの きけん =================
  F['stide-safety'] = {
    alt: 'しおひがりでは、かんちょうから まんちょうに むかう とき しおが きゅうに みちて くる。かんちょうの じこくを たしかめ、じかんに よゆうを もって ひきあげる',
    svg: `
      ${rect(0, 0, 320, 50, SKY)}
      <path d="M0 50H320V170H0Z" style="fill:${SAND}"/>
      <path d="M0 50H120q10 30 0 70H0Z" style="fill:${SEA}"/>
      ${A('M126 90h50')}${T(150, 80, 'きゅうに みちる', 'tx-s')}
      ${kid(230, 130, 1, 'red')}${kid(260, 130, 1.3, 'green')}
      <rect x="200" y="20" width="96" height="30" rx="4" class="white"/><rect class="ln thin" x="200" y="20" width="96" height="30" rx="4" style="fill:none"/>
      ${T(248, 40, 'かんちょう 11:30', 'tx-s')}
      ${T(160, 166, 'じかんに よゆうを もって もどる', 'tx-s')}`,
    box: '0 0 320 176',
  };

  // ================= みてみよう：まんちょうの じこく =================
  F['stide-look'] = {
    alt: 'みてみよう。ちょういひょうで まんちょうの じこくを なんにちか つづけて みる。まいにち なんぷん おそく なるか よそうして くらべる。つきの かたちも みる',
    svg: `
      ${rect(14, 14, 292, 150, '#fffdf8', 8)}${frame(14, 14, 292, 150, 8)}
      ${T(40, 40, 'ひ', 'tx-s', 'start')}${T(120, 40, 'まんちょう', 'tx-s', 'start')}${T(240, 40, 'つき', 'tx-s', 'start')}
      <path class="ln thin" d="M30 48H290"/>
      ${[['1', '6:10'], ['2', '7:00'], ['3', '？']].map(([d, t], i) => `${T(44, 72 + i * 30, d, 'tx', 'start')}${T(120, 72 + i * 30, t, 'tx', 'start')}`).join('')}
      ${[0, 1, 2].map(i => `<circle cx="252" cy="${67 + i * 30}" r="9" style="fill:#e8e2c8"/><path d="M252 ${58 + i * 30}a9 9 0 0 ${i === 2 ? 1 : 0} 0 18" style="fill:#3c3a40"/><circle class="ln thin" cx="252" cy="${67 + i * 30}" r="9"/>`).join('')}
      <circle cx="127" cy="127" r="14" style="fill:none;stroke:#c9634e;stroke-width:2"/>
      ${T(160, 186, 'つぎの ひは なんじかな？（れい）', 'tx-s')}`,
    box: '0 0 320 196',
  };

  // ================= みてみよう：なみうちぎわを くらべる =================
  F['stide-look-rock'] = {
    alt: 'みてみよう。はまべに ついた ときと かえる ときに、なみうちぎわが すなはまの どこまで きて いるかを、おなじ ばしょから とおくに みて くらべる。みずぎわには ちかづかない',
    svg: `
      ${rect(14, 14, 292, 140, SKY, 8)}
      <path d="M14 80H306V154H14Z" style="fill:${SEA}"/>
      <path d="M14 154L306 90V154Z" style="fill:${SAND}"/>
      <path d="M140 126L306 90" style="stroke:#fff;stroke-width:2;stroke-dasharray:4 3"/>
      <path d="M80 140L306 104" style="stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>
      ${frame(14, 14, 292, 140, 8)}
      ${T(250, 86, 'ついた とき', 'tx-s')}${T(214, 140, 'かえる とき？', 'tx-k')}
      ${T(160, 178, 'とおくから くらべる', 'tx')}`,
    box: '0 0 320 188',
  };
})();
