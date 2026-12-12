// あさがお（2）：きほん（たねから たねまで）、あさ さく わけ（くらく なってから 10じかん）、いろが かわる わけ（すっぱさ）、
// れきし（くすりの たね → へんかあさがお）、ことば（あさがお・けんごし・モーニンググローリー）。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const INK = '#2a2924', GREEN = '#2e8a63', BLUE = '#6a98bd', PURP = '#8f83bf', RP = '#b0588a', RED = '#c9634e', YEL = '#e5b844', BROWN = '#b0835a', GRAY = '#8c979b', SEED = '#3b3530';
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const rad = d => (d * Math.PI) / 180;
  const ln = (d, c = INK, w = 3, extra = '') => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${extra}"/>`;
  const { ok, ng, q } = window.AHA_CAR;
  const box = (x, y, w, h, c = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${c};stroke:${INK};stroke-width:1.4"/>`;
  const tag = (x, y, w, s, c = 'yellow', tc = 'tx-k') => `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="26" rx="13" class="${c}"/><rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="26" rx="13" class="ln thin" style="fill:none"/>${T(x, y + 3, s, tc)}`;
  const divider = x => `<path d="M${x} 16V186" style="stroke:#c8c2b4;stroke-width:1.5;stroke-dasharray:3 5"/>`;
  const eyeL = (x, y) => `<g transform="translate(${x} ${y})"><path class="white" d="M-18 0c7-11 29-11 36 0c-7 11-29 11-36 0Z"/><path class="ln thin" d="M-18 0c7-11 29-11 36 0c-7 11-29 11-36 0Z"/><circle class="coal" cx="0" cy="0" r="4.5"/></g>`;

  // はなを まえから（cx,cy、はんけい r、いろ）
  const bloom = (x, y, r = 30, c = BLUE) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${c};stroke:${INK};stroke-width:1.3"/>
    ${[0, 72, 144, 216, 288].map(a => { const t = rad(a - 90); return `<path d="M${x} ${y}L${f1(x + Math.cos(t) * r * 0.92)} ${f1(y + Math.sin(t) * r * 0.92)}" style="stroke:#fffdf8;stroke-width:1.6;opacity:.85"/>`; }).join('')}
    <circle cx="${x}" cy="${y}" r="${f1(r * 0.32)}" style="fill:#fffdf8;stroke:${INK};stroke-width:1"/>`;
  // はなを よこから（じょうご）。くちが うえ
  const funnel = (x, y, s = 1, c = BLUE) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-30 -40Q0 -52 30 -40L6 6H-6Z" style="fill:${c};stroke:${INK};stroke-width:1.3;stroke-linejoin:round"/>
    <ellipse cx="0" cy="-40" rx="30" ry="9" style="fill:${c};stroke:${INK};stroke-width:1.3"/><ellipse cx="0" cy="-40" rx="10" ry="3" style="fill:#fffdf8"/>
    <path d="M-6 6h12l-2 10h-8Z" style="fill:${GREEN};stroke:${INK};stroke-width:1"/></g>`;
  // しぼんだ はな
  const wilt = (x, y, s = 1, c = RP) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 -30Q-14 -14 -6 6H6Q14 -14 6 -30Q0 -38 -6 -30Z" style="fill:${c};stroke:${INK};stroke-width:1.2"/><path d="M-6 6h12l-2 10h-8Z" style="fill:${GREEN};stroke:${INK};stroke-width:1"/></g>`;
  // ねじれた つぼみ
  const bud = (x, y, s = 1, c = RP) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-8 4Q-10 -24 0 -44Q10 -24 8 4Z" style="fill:${c};stroke:${INK};stroke-width:1.2"/>
    <path d="M-7 -6Q2 -14 6 -26M-8 -18Q0 -26 3 -36M-4 2Q4 -6 8 -14" style="fill:none;stroke:#fffdf8;stroke-width:1.4;opacity:.8"/>
    <path d="M-8 4h16l-3 10h-10Z" style="fill:${GREEN};stroke:${INK};stroke-width:1"/></g>`;
  // たね（くろい みかんの ひとふさの かたち）
  const seed = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -14C10 -14 14 -4 12 6C10 12 4 14 0 14C-4 14 -10 12 -12 6C-14 -4 -10 -14 0 -14Z" style="fill:${SEED};stroke:${INK};stroke-width:1"/><path d="M-12 6Q0 0 12 6" style="fill:none;stroke:#6b625a;stroke-width:1.2"/></g>`;
  // 3つに わかれた は
  const LEAF3 = 'M0 0C-6 -10 -26 -12 -30 -26C-20 -30 -10 -26 -6 -22C-10 -34 -6 -48 0 -54C6 -48 10 -34 6 -22C10 -26 20 -30 30 -26C26 -12 6 -10 0 0Z';
  const leaf3 = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path class="green" d="${LEAF3}"/><path class="ln thin" d="${LEAF3}"/><path class="ln thin" d="M0 0V-46M0 -10L-22 -24M0 -10L22 -24" style="stroke:#fffdf8;opacity:.7"/></g>`;
  // ハートがたの ふたば
  const HEART = 'M0 0C-4 -8 -26 -6 -26 -20C-26 -28 -16 -32 -8 -26C-4 -24 -2 -20 0 -16C2 -20 4 -24 8 -26C16 -32 26 -28 26 -20C26 -6 4 -8 0 0Z';
  const futaba = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${ln('M0 0V40', GREEN, 4)}<g transform="rotate(-50)"><path class="green" d="${HEART}" transform="scale(0.8)"/><path class="ln thin" d="${HEART}" transform="scale(0.8)"/></g><g transform="rotate(50)"><path class="green" d="${HEART}" transform="scale(0.8)"/><path class="ln thin" d="${HEART}" transform="scale(0.8)"/></g></g>`;
  // はちと つち
  const pot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 0h68l-8 46h-52Z" class="orange"/><path class="ln thin" d="M-34 0h68l-8 46h-52Z"/><rect x="-38" y="-6" width="76" height="10" rx="3" class="orange"/><rect x="-38" y="-6" width="76" height="10" rx="3" class="ln thin" style="fill:none"/><path d="M-30 -2h60" style="stroke:#8a6a4a;stroke-width:4"/></g>`;
  // み（うえから きった ところ、へや n）
  const fruitCut = (x, y, r = 34, n = 3) => {
    let s = `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#e8d9b0;stroke:${INK};stroke-width:1.4"/>`;
    for (let i = 0; i < n; i++) { const a = rad(-90 + (i * 360) / n); s += ln(`M${x} ${y}L${f1(x + Math.cos(a) * r)} ${f1(y + Math.sin(a) * r)}`, BROWN, 2); }
    for (let i = 0; i < n; i++) {
      const a = rad(-90 + ((i + 0.5) * 360) / n);
      for (const k of [-1, 1]) { const b = a + k * 0.32; s += seed(f1(x + Math.cos(b) * r * 0.58), f1(y + Math.sin(b) * r * 0.58), r / 62, (b * 180) / Math.PI + 90); }
    }
    return s;
  };
  const sun = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" class="yellow"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>${Array.from({ length: 8 }, (_, i) => { const a = rad(i * 45); return ln(`M${f1(x + Math.cos(a) * (r + 4))} ${f1(y + Math.sin(a) * (r + 4))}L${f1(x + Math.cos(a) * (r + 10))} ${f1(y + Math.sin(a) * (r + 10))}`, YEL, 2.4); }).join('')}`;
  const moon = (x, y, r = 13) => { const d = `M${x} ${y - r}A${r} ${r} 0 0 0 ${x} ${y + r}A${f1(r * 0.55)} ${r} 0 0 1 ${x} ${y - r}Z`; return `<path d="${d}" class="yellow"/><path class="ln thin" d="${d}"/>`; };
  const book = (x, y, w, h, c = 'pale') => `<path d="M${x} ${y}h${w}v${h}h-${w}Z" class="${c}"/><path class="ln thin" d="M${x} ${y}h${w}v${h}h-${w}Z"/><path class="ln thin" d="M${x + w / 2} ${y}v${h}"/>`;
  const lines = (x, y, w, n, gap = 14) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * gap}h${w}" style="stroke:${GRAY};stroke-width:1.6"/>`).join('');
  const vine = (x, y1, y2) => `<rect x="${x - 3}" y="${y2}" width="6" height="${y1 - y2}" class="brown"/>${ln(Array.from({ length: 6 }, (_, i) => `${i ? 'L' : 'M'}${x + (i % 2 ? 8 : -8)} ${y1 - i * ((y1 - y2) / 5)}`).join(''), GREEN, 3.5)}`;
  // ききょう（ほしがた）
  const kikyo = (x, y, r = 30) => { let d = ''; for (let i = 0; i < 10; i++) { const a = rad(-90 + i * 36), rr = i % 2 ? r * 0.5 : r; d += `${i ? 'L' : 'M'}${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)}`; } return `<path d="${d}Z" style="fill:${PURP};stroke:${INK};stroke-width:1.3;stroke-linejoin:round"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.18)}" style="fill:#fffdf8"/>`; };

  // ================= きほん =================
  F['morning-glory-basics'] = {
    alt: 'あさがおの いっしょう。たね → ふたば → みっつに わかれた は → つる → はな → たねの はいった み',
    svg: `
      ${seed(28, 120, 0.9)}${A('M44 120h10')}
      ${futaba(78, 108, 0.7)}${A('M104 120h10')}
      <g transform="translate(140 148)">${ln('M0 0V-40', GREEN, 4)}${leaf3(0, -36, 0.55)}</g>${A('M166 120h10')}
      ${funnel(204, 136, 0.8)}${A('M234 120h10')}
      ${fruitCut(282, 116, 26)}
      ${T(28, 160, 'たね', 'tx-s')}${T(78, 160, 'ふたば', 'tx-s')}${T(140, 172, 'みっつの は', 'tx-s')}${T(204, 172, 'はな', 'tx-s')}${T(282, 160, 'み', 'tx-s')}
      ${T(160, 40, 'はる → なつ → あき', 'tx')}`,
    box: '0 0 320 186',
  };

  F['asa-k-family'] = {
    alt: 'あさがおは ヒルガオかの、つるで のびる いちねんそう（1ねんで いっしょうを おえる くさ）',
    svg: `
      ${vine(80, 180, 30)}${funnel(110, 70, 0.6)}${leaf3(60, 120, 0.5, -30)}
      ${tag(220, 60, 140, 'ヒルガオか', 'green', 'tx-w')}
      ${tag(220, 104, 140, 'つるで のびる', 'pale', 'tx')}
      ${tag(220, 148, 140, 'いちねんそう', 'yellow')}
      ${T(220, 182, '1ねんで いっしょう', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['asa-k-origin'] = {
    alt: 'あさがおは、ながい あいだ アジアの しょくぶつと されて きたが、いまは メキシコなど ちゅうおうアメリカが ふるさとと かんがえられて いる',
    svg: `
      <ellipse cx="80" cy="96" rx="64" ry="56" style="fill:#cde2e8;stroke:${INK};stroke-width:1.2"/>
      <path d="M50 60q20 -12 40 0q10 20 -4 40q-10 20 -20 10q-20 -20 -16 -50Z" class="green"/>
      <circle cx="68" cy="94" r="6" class="red"/>
      ${T(80, 172, 'ちゅうおうアメリカ', 'tx-s')}${ok(128, 46, 12)}
      <ellipse cx="240" cy="96" rx="64" ry="56" style="fill:#cde2e8;stroke:${INK};stroke-width:1.2"/>
      <path d="M200 70q30 -20 70 -6q10 26 -10 44q-30 10 -50 -8q-14 -14 -10 -30Z" class="green" opacity=".7"/>
      ${T(240, 172, 'アジア（むかしの せつ）', 'tx-s')}${q(288, 46)}`,
    box: '0 0 320 186',
  };

  F['asa-k-seedcoat'] = {
    alt: 'あさがおの たねの かわは かたく、みずを すいにくい。そのまま まくと そろって めが でない',
    svg: `
      ${seed(90, 100, 3.2)}
      ${[[150, 60], [160, 100], [150, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" class="blue"/>${A(`M${x + 30} ${y}h-14`)}`).join('')}
      ${ng(196, 100, 13)}
      ${T(260, 80, 'かたい かわ', 'tx-s')}${T(260, 100, 'みずが', 'tx-s')}${T(260, 120, 'はいらない', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['asa-k-mekiri'] = {
    alt: 'たねの かわに すこし きずを つける「めきり」を する。めが でる「へそ」には きずを つけない',
    svg: `
      ${seed(110, 100, 3.6, 180)}
      <path d="M98 50l26 -6" style="stroke:${RED};stroke-width:4;stroke-linecap:round"/>
      <circle cx="110" cy="148" r="10" style="fill:none;stroke:${GREEN};stroke-width:3"/>
      ${T(230, 50, 'ここに すこし きず', 'tx-s')}${A('M180 50h-50')}
      ${T(230, 150, 'へそ（めが でる）', 'tx-s')}${A('M174 150h-50')}
      ${ng(260, 176, 10)}${T(232, 181, 'きず', 'tx-s', 'end')}`,
    box: '0 0 320 196',
  };

  F['asa-k-cotyledon'] = {
    alt: 'たねの なかには もう ちいさな めが あり、めの つけねの りょうよこに ハートの かたちの ちいさな は（ふたば）が ついて いる',
    svg: `
      <ellipse cx="90" cy="100" rx="58" ry="70" style="fill:${SEED};stroke:${INK};stroke-width:1.4"/>
      <ellipse cx="90" cy="100" rx="48" ry="60" style="fill:#f0e2b0"/>
      <g transform="translate(90 120) scale(1.3)"><path class="green" d="${HEART}" transform="rotate(-30)"/><path class="green" d="${HEART}" transform="rotate(30)"/></g>
      ${T(90, 190, 'たねの なか', 'tx-s')}
      ${A('M160 100h20')}
      ${futaba(240, 110, 1.4)}
      ${T(240, 190, 'ふたば（ハートがた）', 'tx-s')}`,
    box: '0 0 320 200',
  };

  F['asa-k-trueleaf'] = {
    alt: 'ふたばの あとに でる は（ほんば）は、みっつに わかれる。ふたばとは かたちが ちがう',
    svg: `
      ${futaba(80, 110, 1.3)}${T(80, 186, 'ふたば', 'tx-s')}
      ${divider(160)}
      <g transform="translate(240 160)">${ln('M0 0V-30', GREEN, 4)}${leaf3(0, -28, 1.6)}</g>
      ${T(240, 186, 'ほんば（みっつに わかれる）', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['asa-k-vine'] = {
    alt: 'くきは つるに なって、しちゅうに まきつきながら のぼる',
    svg: `${pot(160, 150, 1)}${vine(160, 150, 20)}${leaf3(130, 100, 0.5, -40)}${leaf3(192, 70, 0.5, 40)}${funnel(196, 40, 0.5)}
      ${T(260, 110, 'つる', 'tx-s')}${A('M248 108L172 100')}`,
    box: '0 0 320 200',
  };

  F['asa-k-oneday'] = {
    alt: 'あさがおは あさ さいて、ごぜんちゅうには しぼむ「いちにちばな」',
    svg: `
      ${sun(50, 40)}${funnel(70, 150, 1.1)}${T(70, 186, 'あさ', 'tx-s')}
      ${A('M120 120h40')}
      ${sun(230, 30)}${wilt(240, 150, 1.4)}${T(240, 186, 'おひる', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['asa-k-flower'] = {
    alt: 'じょうごの かたちの はなは、5まいの はなびらが くっついて できた もの。まんなかに めしべが 1ぽん、まわりに おしべが 5ほんくらい',
    svg: `
      ${bloom(84, 100, 64)}
      ${T(84, 186, '5まいが くっついて いる', 'tx-s')}
      <g transform="translate(240 160)">
        ${ln('M0 0V-90', GREEN, 4)}<circle cx="0" cy="-96" r="7" class="green"/><circle class="ln thin" cx="0" cy="-96" r="7"/>
        ${[-24, -12, 12, 24].map(dx => `${ln(`M0 0Q${dx / 2} -40 ${dx} -70`, '#f0e2b0', 3)}<circle cx="${dx}" cy="-72" r="5" class="yellow"/>`).join('')}
        ${ln('M0 0Q3 -40 4 -66', '#f0e2b0', 3)}<circle cx="4" cy="-68" r="5" class="yellow"/>
      </g>
      ${T(282, 60, 'めしべ', 'tx-s')}${A('M272 64L246 64')}
      ${T(286, 120, 'おしべ', 'tx-s')}${A('M276 116L262 96')}`,
    box: '0 0 320 196',
  };

  F['asa-k-selfpollen'] = {
    alt: 'あさがおは、ひとつの はなの なかで、おしべの かふんが めしべに ついて たねが できる「じかじゅふん」',
    svg: `
      ${funnel(110, 160, 2.2)}
      ${ln('M110 140V60', '#f0e2b0', 3)}<circle cx="110" cy="56" r="6" class="green"/>
      ${ln('M110 140Q98 100 94 74', '#f0e2b0', 3)}<circle cx="94" cy="70" r="6" class="yellow"/>
      ${[0, 1, 2].map(i => `<circle cx="${100 + i * 4}" cy="${64 - i * 3}" r="2" class="yellow"/>`).join('')}
      ${A('M96 66l10 -8')}
      ${T(240, 80, 'おなじ はなの', 'tx-s')}${T(240, 100, 'かふんが めしべへ', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['asa-k-six'] = {
    alt: 'みの ふくろは みっつの へやに わかれ、ひとへやに たねが ふたつずつ。ぜんぶで 6こ。まれに 4へやで 8こ',
    svg: `
      ${fruitCut(90, 96, 66, 3)}
      ${T(90, 186, '3へや × 2こ ＝ 6こ', 'tx-s')}
      ${fruitCut(250, 96, 44, 4)}
      ${T(250, 186, 'まれに 4へやで 8こ', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['asa-k-noeat'] = {
    alt: 'あさがおの たねには ファルビチンと いう せいぶんが あり、まちがって たべると ふくつうや げりを おこす。たねは たべない',
    svg: `
      ${seed(80, 100, 2.4)}${seed(120, 110, 2.0, 30)}
      ${ng(150, 56, 16)}
      <g transform="translate(240 110)"><circle r="40" class="pale"/><circle r="40" class="ln thin" style="fill:none"/>
        <path d="M-14 -10l8 4M14 -10l-8 4" style="stroke:${INK};stroke-width:2.4"/><path d="M-14 20q14 -12 28 0" style="fill:none;stroke:${INK};stroke-width:2.4"/></g>
      ${T(240, 180, 'おなかが いたく なる', 'tx-s')}
      ${T(100, 180, 'たべない', 'tx')}`,
    box: '0 0 320 196',
  };

  F['asa-k-look'] = {
    alt: 'はなが おわって ちゃいろく かれた みを そとから みる。へやの かずと たねの かずを よそうしてから かぞえる。たねは くちに いれない',
    svg: `
      <circle cx="150" cy="104" r="50" style="fill:#c9a86a;stroke:${INK};stroke-width:1.4"/>
      ${ln('M150 54V104M150 104L107 129M150 104L193 129', '#7a5a34', 2.4)}
      <path d="M140 40l10 14 10 -14" style="fill:none;stroke:${GREEN};stroke-width:3"/>
      ${eyeL(46, 70)}
      ${q(240, 60)}${T(254, 110, 'へやは いくつ？', 'tx-s')}${T(254, 130, 'たねは いくつ？', 'tx-s')}
      ${T(150, 184, 'くちに いれない', 'tx-s')}`,
    box: '0 0 320 196',
  };

  // ================= あさ さく わけ =================
  F['morning-glory-bloom'] = {
    alt: 'あさがおは、ひの でを まって ひらくのでは なく、まえの ひに くらく なってから やく 10じかんで ひらく',
    svg: `
      <rect x="10" y="40" width="300" height="60" rx="8" style="fill:#3d4650"/>
      <rect x="10" y="40" width="40" height="60" rx="8" style="fill:#f6e9a8"/>
      ${moon(120, 70)}
      ${T(30, 120, 'くらく なる', 'tx-s')}
      ${A('M50 140H270')}${T(160, 160, 'やく 10じかん', 'tx')}
      ${funnel(286, 92, 0.6)}${T(286, 120, 'ひらく', 'tx-s')}`,
    box: '0 0 320 176',
  };

  F['asa-f-dark10'] = {
    alt: 'うえきばちを くらい ところへ うごかしたり、くらい はこを かぶせたり する じっけんから、くらく なってから 10じかんごに はなが ひらく ことが わかった',
    svg: `
      ${pot(70, 130, 0.8)}${bud(70, 126, 1.1)}
      <path d="M24 40h92v56h-92Z" style="fill:#3d4650;opacity:.9"/>${A('M70 96v10')}
      ${T(70, 30, 'はこを かぶせる', 'tx-s')}
      ${A('M126 120h30')}${T(141, 108, '10じかん', 'tx-s')}
      ${pot(230, 130, 0.8)}${funnel(230, 126, 0.9)}
      ${T(230, 186, 'ひらいた', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['asa-f-box'] = {
    alt: 'ひるの ながさが 11じかんより ながいと、くらく なりはじめてから やく 10じかんめに はなが ひらいた（にいがただいがく）',
    svg: `
      ${[['あかるい', 0, 11, '#f6e9a8'], ['くらい', 11, 13, '#3d4650']].map(([t, a, w, c]) => `<rect x="${20 + a * 11.5}" y="60" width="${w * 11.5}" height="40" style="fill:${c};stroke:${INK};stroke-width:1"/>`).join('')}
      ${T(83, 52, '11じかんより ながい', 'tx-s')}
      ${ln('M146.5 110V130', RED, 2.4)}${ln('M261.5 110V130', RED, 2.4)}${ln('M146.5 120H261.5', RED, 2.4)}
      ${T(204, 146, 'やく 10じかん', 'tx-s')}
      ${funnel(262, 54, 0.4)}`,
    box: '0 0 320 160',
  };

  F['asa-f-season'] = {
    alt: '7がつ ちゅうじゅんごろは よあけに さくが、10がつには よなかの 1じはんごろに さきはじめる',
    svg: `
      ${T(60, 44, '7がつ', 'tx')}${sun(130, 40, 10)}${funnel(250, 66, 0.5)}${T(200, 50, 'よあけ', 'tx-s')}
      ${ln('M20 80H300', GRAY, 1.4)}
      ${T(60, 130, '10がつ', 'tx')}${moon(130, 124)}${funnel(286, 150, 0.5)}${T(206, 134, 'よなかの 1じはん', 'tx-s')}`,
    box: '0 0 320 176',
  };

  F['asa-f-cool'] = {
    alt: 'くらく なってから ひらくまでの じかんは、きせつが すすむと みじかく なる。よるの おんどが ひくいほど はやく ひらく',
    svg: `
      ${T(40, 50, 'なつ', 'tx-s')}<rect x="80" y="38" width="200" height="18" rx="4" class="orange"/>
      ${T(40, 100, 'あき', 'tx-s')}<rect x="80" y="88" width="150" height="18" rx="4" class="blue"/>
      ${T(160, 140, 'くらく なってから ひらくまで', 'tx-s')}
      <g transform="translate(286 100)"><rect x="-5" y="-30" width="10" height="34" rx="5" class="white"/><rect x="-5" y="-30" width="10" height="34" rx="5" class="ln thin" style="fill:none"/><circle cy="8" r="8" class="blue"/><rect x="-2" y="-12" width="4" height="16" class="blue"/></g>
      ${T(270, 170, 'すずしいと はやい', 'tx-s')}`,
    box: '0 0 320 186',
  };

  F['asa-f-twist'] = {
    alt: 'つぼみは、つるの ひだりまきと はんたいの みぎまきに ねじれて いる。その ねじれが ほどけるように して はなが ひらく',
    svg: `
      ${bud(60, 150, 2.2)}
      ${A('M110 110h20')}
      <g transform="translate(170 150)">${bud(0, 0, 1.8)}</g>
      <path class="arw" d="M200 80a24 24 0 1 1 -4 30" style="stroke:${RED}"/>
      ${A('M216 110h14')}
      ${funnel(272, 150, 1.0)}
      ${T(60, 190, 'ねじれた つぼみ', 'tx-s')}${T(272, 190, 'ほどけて ひらく', 'tx-s')}`,
    box: '0 0 320 200',
  };

  F['asa-f-noon'] = {
    alt: 'にほんの だいひょうてきな ひんしゅの ムラサキでは、そうちょうに ひらいた はなが、ひるごろには しぼんで いる',
    svg: `
      <rect x="20" y="40" width="280" height="12" rx="6" class="pale"/>
      ${T(30, 30, 'あさ', 'tx-s', 'start')}${T(290, 30, 'ひる', 'tx-s', 'end')}
      ${funnel(70, 150, 1.0, PURP)}${funnel(160, 150, 0.9, PURP)}${wilt(260, 150, 1.4, PURP)}
      ${A('M100 110h30')}${A('M190 110h40')}`,
    box: '0 0 320 186',
  };

  F['asa-f-shortday'] = {
    alt: 'あさがおは「たんじつしょくぶつ」。ひるの ながさが よるの ながさより みじかい きせつに なると、はなの め（はなめ）を つくる',
    svg: `
      <circle cx="80" cy="96" r="56" style="fill:#3d4650"/><path d="M80 96L80 40A56 56 0 0 1 128.5 124Z" style="fill:#f6e9a8"/><circle cx="80" cy="96" r="56" class="ln thin" style="fill:none"/>
      ${T(80, 176, 'よるが ながい', 'tx-s')}
      ${A('M150 96h30')}
      <g transform="translate(250 160)">${ln('M0 0V-90', GREEN, 4)}${leaf3(-6, -40, 0.5, -50)}${bud(14, -60, 0.6)}${bud(-12, -80, 0.6)}</g>
      ${T(250, 186, 'はなめが できる', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['asa-f-futaba'] = {
    alt: 'めが でた ときから ひるを みじかく して おくと、ふたばの まま、さきに はなめを つくる ことも できる',
    svg: `
      ${futaba(160, 120, 1.6)}${bud(160, 98, 0.8)}
      ${T(250, 70, 'ふたばの まま', 'tx-s')}${T(250, 90, 'はなめ', 'tx-s')}${A('M232 94L172 70')}`,
    box: '0 0 320 196',
  };

  F['asa-f-violet'] = {
    alt: 'にほんアサガオの ムラサキかぶは、ふたばが ひらいた ばかりの めばえに、16じかんくらいの ながい くらい じかんを 1かい あたえるだけで はなを つけさせられる',
    svg: `
      ${futaba(60, 120, 1.0)}
      <rect x="110" y="70" width="110" height="60" rx="8" style="fill:#3d4650"/>
      <text class="tx-w" x="165" y="106" text-anchor="middle">16じかん × 1かい</text>
      ${A('M226 100h18')}
      ${futaba(282, 120, 1.0)}${bud(282, 96, 0.6, PURP)}
      ${T(160, 180, 'ムラサキかぶ', 'tx')}`,
    box: '0 0 320 196',
  };

  F['asa-f-look'] = {
    alt: 'ゆうがた、つぼみの ねじれた さきを みて、つぎの あさ おなじ はなが ひらいて いるか みる。さわらず みるだけ',
    svg: `
      <rect x="10" y="20" width="140" height="160" rx="8" style="fill:#f3d9b8"/>${bud(80, 150, 1.6)}${T(80, 44, 'ゆうがた', 'tx-k')}
      <rect x="170" y="20" width="140" height="160" rx="8" style="fill:#e8f1f4"/>${funnel(240, 150, 1.2)}${T(240, 44, 'つぎの あさ', 'tx-k')}
      ${eyeL(80, 172)}${eyeL(240, 172)}`,
    box: '0 0 320 196',
  };

  // ================= いろ =================
  const scale = (y) => `${[RED, '#c46a8a', PURP, '#7e8fc4', BLUE].map((c, i) => `<rect x="${30 + i * 52}" y="${y}" width="52" height="30" style="fill:${c}"/>`).join('')}<rect x="30" y="${y}" width="260" height="30" class="ln thin" style="fill:none"/>`;
  F['morning-glory-color'] = {
    alt: 'あおい あさがおの つぼみは あかむらさき。ひらくと あおく なる',
    svg: `${bud(90, 150, 2.2)}${A('M140 110h30')}${bloom(240, 100, 56)}${T(90, 200, 'つぼみ', 'tx-s')}${T(240, 200, 'ひらいた はな', 'tx-s')}`,
    box: '0 0 320 210',
  };
  F['asa-c-ph-scale'] = {
    alt: 'アントシアニンの なかまは、さんせいで あか、ちゅうせいで むらさき、アルカリせいで あお',
    svg: `${scale(70)}${T(56, 60, 'あか', 'tx-s')}${T(160, 60, 'むらさき', 'tx-s')}${T(264, 60, 'あお', 'tx-s')}
      ${T(56, 126, 'さんせい', 'tx-s')}${T(160, 126, 'ちゅうせい', 'tx-s')}${T(264, 126, 'アルカリせい', 'tx-s')}
      ${T(56, 146, 'すっぱい', 'tx-s')}`,
    box: '0 0 320 166',
  };
  F['asa-c-material'] = {
    alt: 'すっぱさの どあいは ピーエイチと いう すうじで あらわす。7が ちゅうせい。あさがおの はなも、いろが かわる みずを つくる ざいりょうに つかえる',
    svg: `
      ${ln('M30 70H290', INK, 2)}${[0, 7, 14].map(v => `${ln(`M${30 + v * 18.6} 62V78`, INK, 2)}${T(30 + v * 18.6, 98, v, 'tx-s')}`).join('')}
      ${T(30, 50, 'さんせい', 'tx-s', 'start')}${T(290, 50, 'アルカリせい', 'tx-s', 'end')}${T(160, 50, 'ちゅうせい', 'tx-s')}
      <path d="M120 120h40l-6 50h-28Z" style="fill:${PURP};opacity:.8;stroke:${INK};stroke-width:1.2"/>
      ${bloom(220, 140, 26, PURP)}${A('M190 140h-24')}`,
    box: '0 0 320 186',
  };
  F['asa-c-same-pigment'] = {
    alt: 'ヘブンリーブルーでは、つぼみの ときも ひらいた あとも、いろの もとは おなじ ヘブンリーブルーアントシアニン だけ',
    svg: `${bud(70, 150, 1.8)}${bloom(250, 100, 46)}
      ${tag(160, 40, 150, 'いろの もとは おなじ', 'pale', 'tx')}
      ${A('M120 54L84 84')}${A('M200 54L228 64')}
      ${T(70, 186, 'つぼみ', 'tx-s')}${T(250, 172, 'ひらいた はな', 'tx-s')}`,
    box: '0 0 320 196',
  };
  F['asa-c-66-77'] = {
    alt: 'いろの もとが はいって いる ふくろ（えきほう）の なかの ピーエイチが、つぼみから ひらくに つれて 6.6から 7.7へ あがる',
    svg: `
      <ellipse cx="80" cy="96" rx="56" ry="44" style="fill:${RP};stroke:${INK};stroke-width:1.4"/>${T(80, 102, '6.6', 'tx-w')}
      ${T(80, 166, 'つぼみ', 'tx-s')}
      ${A('M146 96h30')}
      <ellipse cx="240" cy="96" rx="56" ry="44" style="fill:${BLUE};stroke:${INK};stroke-width:1.4"/>${T(240, 102, '7.7', 'tx-w')}
      ${T(240, 166, 'ひらいた はな', 'tx-s')}
      ${T(160, 30, 'えきほうの ピーエイチ', 'tx-s')}`,
    box: '0 0 320 180',
  };
  F['asa-c-cells'] = {
    alt: 'ピーエイチが あがるのは、いろの ついた さいぼう だけ。いろの ついて いない さいぼうは 6.0の まま',
    svg: `
      ${[0, 1, 2, 3].map(i => `<rect x="${30 + i * 66}" y="50" width="60" height="70" rx="10" style="fill:${i % 2 ? '#f6f2e6' : BLUE};stroke:${INK};stroke-width:1.2"/>${T(60 + i * 66, 92, i % 2 ? '6.0' : '7.7', i % 2 ? 'tx-s' : 'tx-w')}`).join('')}
      ${T(94, 150, 'いろの ある さいぼう', 'tx-s')}${T(226, 170, 'いろの ない さいぼうは そのまま', 'tx-s')}`,
    box: '0 0 320 186',
  };
  F['asa-c-nil'] = {
    alt: 'にほんアサガオでも、あかむらさきの つぼみが、ひらく ときに えきほうの ピーエイチが あがって あおく かわる',
    svg: `${bud(80, 150, 1.8)}${A('M120 100h40')}${bloom(230, 96, 52)}${T(160, 186, 'にほんアサガオ', 'tx-s')}`,
    box: '0 0 320 196',
  };
  F['asa-c-purple'] = {
    alt: 'パープル いでんしの つくる まくの たんぱくしつは、えきほうの なかへ ナトリウムを はこび、そとへ すっぱさの もとを だす。この いでんしが こわれた へんいたいは むらさきの はなに なる',
    svg: `
      <ellipse cx="90" cy="96" rx="70" ry="56" style="fill:#e8e2f4;stroke:${INK};stroke-width:1.6"/>
      <rect x="150" y="80" width="18" height="30" rx="6" class="green"/>
      ${A('M196 86h-36')}${T(212, 84, 'ナトリウム', 'tx-s', 'start')}
      ${A('M164 108h36')}${T(212, 116, 'すっぱさの もと', 'tx-s', 'start')}
      ${T(90, 100, 'えきほう', 'tx-s')}
      ${bloom(80, 176, 18, BLUE)}${T(110, 181, 'はたらく', 'tx-s', 'start')}
      ${bloom(220, 176, 18, PURP)}${T(250, 181, 'こわれた', 'tx-s', 'start')}`,
    box: '0 0 320 200',
  };
  F['asa-c-yellow-edo'] = {
    alt: 'きいろい あさがおは、えどじだい こうきの あさがおの ずふに かかれて いるが、その あと とだえて すがたを けした',
    svg: `${book(40, 40, 140, 120)}${bloom(74, 100, 22, YEL)}${lines(122, 70, 46, 5, 14)}
      ${T(110, 182, 'えどじだいの え', 'tx-s')}
      ${q(240, 80)}${T(250, 130, 'いまは ない', 'tx-s')}`,
    box: '0 0 320 196',
  };
  F['asa-c-yellow-2014'] = {
    alt: '2014ねん、クリームいろの あさがおに キンギョソウの いでんしを ふたつ いれて、きいろい いろの もと オーロンを つくる あさがおを さかせた',
    svg: `${bloom(60, 100, 36, '#f4ecd2')}${T(60, 160, 'クリームいろ', 'tx-s')}
      ${T(150, 70, '＋ キンギョソウの', 'tx-s')}${T(150, 90, 'いでんし 2つ', 'tx-s')}${A('M120 110h60')}
      ${bloom(250, 100, 40, YEL)}${T(250, 160, 'きいろ', 'tx-s')}
      ${T(160, 30, '2014ねん', 'tx')}`,
    box: '0 0 320 176',
  };
  F['asa-c-look'] = {
    alt: 'あおい はなの あさがおで、つぼみの いろと ひらいた はなの いろを、となりあわせで くらべる。はなは つまず みるだけ',
    svg: `${bud(100, 150, 1.6)}${bloom(210, 100, 40)}${eyeL(160, 30)}${T(100, 190, 'つぼみ', 'tx-s')}${T(210, 160, 'はな', 'tx-s')}${q(286, 60)}`,
    box: '0 0 320 200',
  };

  // ================= れきし =================
  F['asa-h-nara'] = {
    alt: 'あさがおは 1200ねんほど まえの ならじだいに、ちゅうごくから にほんに きたと かんがえられて いる',
    svg: `
      <path d="M20 120q40 -50 100 -40q20 10 10 40q-30 30 -80 20Z" class="green" opacity=".8"/>${T(70, 160, 'ちゅうごく', 'tx-s')}
      <path d="M230 60q30 0 40 30q-10 40 -40 50q-10 -40 0 -80Z" class="green" opacity=".8"/>${T(250, 160, 'にほん', 'tx-s')}
      ${ln('M130 100Q180 60 228 90', BROWN, 3, ';stroke-dasharray:6 4')}${A('M220 86l10 6')}
      ${seed(178, 74, 0.8)}
      ${T(160, 30, 'ならじだい', 'tx')}`,
    box: '0 0 320 176',
  };
  F['asa-h-medicine'] = {
    alt: 'はじめは たねが「けんごし」と よばれ、くすりの はたけで そだてられた。たねは こなに して げざいとして のみ、とても こうかだった',
    svg: `${seed(60, 90, 1.6)}${seed(90, 100, 1.6, 40)}
      ${A('M120 96h24')}
      <path d="M160 70h70v60h-70Z" class="white"/><path class="ln thin" d="M160 70h70v60h-70Z"/><path d="M160 70l35 30 35 -30" class="ln thin" style="fill:none"/>
      ${T(195, 150, 'こなの くすり', 'tx-s')}
      ${tag(270, 50, 90, 'けんごし', 'pale', 'tx')}${T(270, 110, 'こうか', 'tx-s')}`,
    box: '0 0 320 170',
  };
  F['asa-h-heian'] = {
    alt: 'はなを みる ために そだてる ように なったのは へいあんじだいと かんがえられ、ひろまりだしたのは えどじだい',
    svg: `${ln('M30 100H290', INK, 2)}${[[90, 'へいあん', 'みる ひとも'], [230, 'えど', 'ひろまる']].map(([x, a, b]) => `<circle cx="${x}" cy="100" r="8" class="yellow"/><circle class="ln thin" cx="${x}" cy="100" r="8"/>${T(x, 130, a, 'tx')}${T(x, 150, b, 'tx-s')}`).join('')}
      ${funnel(90, 70, 0.5)}${funnel(214, 70, 0.5)}${funnel(240, 70, 0.5, PURP)}${funnel(266, 70, 0.5, RP)}`,
    box: '0 0 320 166',
  };
  F['asa-h-boom'] = {
    alt: 'ぶんか・ぶんせいき（1804〜30ねん）と かえい・あんせいき（1848〜60ねん）に「へんかあさがお」の ブームが きた。はじまりは 1816ねんの ひんぴょうかい。つくりては ぶけと うえきや',
    svg: `
      ${ln('M20 80H300', INK, 2)}
      <rect x="40" y="70" width="70" height="20" rx="4" class="orange"/><rect x="190" y="70" width="34" height="20" rx="4" class="orange"/>
      ${T(75, 60, '1804〜30', 'tx-s')}${T(207, 60, '1848〜60', 'tx-s')}
      ${T(60, 110, '1816 ひんぴょうかい', 'tx-s', 'start')}
      <g transform="translate(90 160)"><circle cy="-14" r="10" class="pale"/><circle class="ln thin" cy="-14" r="10"/><rect x="-12" y="-4" width="24" height="26" rx="4" class="blue"/></g>
      <g transform="translate(150 160)"><circle cy="-14" r="10" class="pale"/><circle class="ln thin" cy="-14" r="10"/><rect x="-12" y="-4" width="24" height="26" rx="4" class="green"/></g>
      ${T(120, 200, 'ぶけと うえきや', 'tx-s')}
      ${bloom(250, 150, 26, RP)}${T(250, 200, 'へんかあさがお', 'tx-s')}`,
    box: '0 0 320 210',
  };
  F['asa-h-zufu'] = {
    alt: 'かえい・あんせいきには、おおくの ずふ（えの ほん）が だされた。かえい7ねん（1854ねん）の『あさがお さんじゅうろっかせん』や『さんと いっちょう』',
    svg: `${book(40, 40, 140, 120)}
      <g transform="translate(76 100)">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = rad(i * 45); return `<ellipse cx="${f1(Math.cos(a) * 16)}" cy="${f1(Math.sin(a) * 16)}" rx="10" ry="4" transform="rotate(${i * 45} ${f1(Math.cos(a) * 16)} ${f1(Math.sin(a) * 16)})" style="fill:${RP};stroke:${INK};stroke-width:1"/>`; }).join('')}<circle r="6" style="fill:#fffdf8"/></g>
      ${lines(122, 70, 46, 5, 14)}
      ${T(250, 90, '1854ねん', 'tx')}${T(250, 120, 'ずふ', 'tx-s')}`,
    box: '0 0 320 186',
  };
  F['asa-h-meiji'] = {
    alt: 'えどの あとも、めいじ・たいしょうきにも ブームが きた。3かいめの ブームは めいじ20ねんだい',
    svg: `${[[60, 'ぶんか・ぶんせい', '1'], [160, 'かえい・あんせい', '2'], [260, 'めいじ20ねんだい', '3']].map(([x, t, n]) => `<circle cx="${x}" cy="80" r="22" class="orange"/><circle class="ln thin" cx="${x}" cy="80" r="22"/>${T(x, 87, n, 'tx-k')}${T(x, 130, t, 'tx-s')}`).join('')}
      ${T(160, 30, 'なんども ブーム', 'tx')}`,
    box: '0 0 320 150',
  };
  F['asa-h-oyagi'] = {
    alt: 'いちばん めずらしい かたちの「でもの」は たねが できない。そこで、その せいしつを かくれた かたちで もつ「おやき」から たねを とった',
    svg: `
      ${funnel(70, 100, 1.0)}${tag(70, 30, 80, 'おやき', 'green', 'tx-w')}${seed(70, 140, 0.9)}${seed(90, 140, 0.9)}
      ${A('M110 120h40')}
      ${bloom(220, 90, 34, RP)}${tag(220, 30, 80, 'でもの', 'pink')}${ng(220, 150, 12)}${T(220, 180, 'たねが できない', 'tx-s')}
      ${T(70, 180, 'たねを とる', 'tx-s')}`,
    box: '0 0 320 196',
  };
  F['asa-h-unique'] = {
    alt: 'いちねんそうなのに、たねの できない かわりものも、たねで まもりつづけて きた。こくりつれきしみんぞくはくぶつかんは「せかいてきに みても とくい」と かいて いる',
    svg: `${[0, 1, 2, 3].map(i => `<g transform="translate(${50 + i * 74} 0)">${seed(0, 100, 1)}${A('M14 100h22')}</g>`).join('')}
      ${T(160, 50, 'まいとし たねで つなぐ', 'tx')}${T(160, 150, 'なんびゃくねんも', 'tx-s')}`,
    box: '0 0 320 170',
  };
  F['asa-h-postwar'] = {
    alt: 'だいにじせかいたいせんの あと、へんかあさがおは わずか すうめいの あいこうかに まもられる だけに なった。いまは だいがくなどが けんきゅうの ために まもって いる',
    svg: `<g transform="translate(70 130)">${[0, 1, 2].map(i => `<g transform="translate(${i * 30 - 30} 0)"><circle cy="-30" r="10" class="pale"/><circle class="ln thin" cy="-30" r="10"/><rect x="-11" y="-20" width="22" height="30" rx="4" class="gray"/></g>`).join('')}</g>
      ${T(70, 170, 'すうめいの あいこうか', 'tx-s')}
      ${A('M130 110h30')}
      <rect x="180" y="60" width="110" height="70" rx="6" class="white"/><rect x="180" y="60" width="110" height="70" rx="6" class="ln thin" style="fill:none"/>${[0, 1, 2].map(i => `${pot(206 + i * 30, 112, 0.3)}`).join('')}
      ${T(235, 170, 'だいがくの けんきゅう', 'tx-s')}`,
    box: '0 0 320 186',
  };
  F['asa-h-iriya'] = {
    alt: 'とうきょう・いりやの あさがおは めいじちゅうきに ひろく しられ、たいしょうじだいに いったん すがたを けしたが、1948ねんに あさがおいちが ふっかつした',
    svg: `${ln('M20 120H300', INK, 2)}${[[60, 'めいじちゅうき'], [160, 'たいしょう'], [260, '1948ねん']].map(([x, t], i) => `<circle cx="${x}" cy="120" r="8" class="${i === 1 ? 'gray' : 'yellow'}"/><circle class="ln thin" cx="${x}" cy="120" r="8"/>${T(x, 150, t, 'tx-s')}`).join('')}
      ${pot(60, 86, 0.4)}${funnel(60, 84, 0.4)}${ng(160, 90, 11)}${pot(246, 86, 0.4)}${funnel(246, 84, 0.4)}${pot(274, 86, 0.4)}${funnel(274, 84, 0.4, PURP)}
      ${T(160, 30, 'いりやの あさがおいち', 'tx')}`,
    box: '0 0 320 166',
  };
  F['asa-h-research'] = {
    alt: 'いまむら しゅんいちろう はかせが そだてた ムラサキかぶは、1かいの ながい よるで はなを つけるので、けんきゅうに つかわれて きた',
    svg: `${futaba(70, 120, 1.0)}${bud(70, 96, 0.6, PURP)}${moon(150, 60)}
      <rect x="190" y="70" width="100" height="70" rx="6" class="white"/><rect x="190" y="70" width="100" height="70" rx="6" class="ln thin" style="fill:none"/>${lines(204, 90, 72, 3, 14)}
      ${T(240, 160, 'けんきゅう', 'tx-s')}${T(70, 186, 'ムラサキかぶ', 'tx-s')}`,
    box: '0 0 320 196',
  };
  F['asa-h-school'] = {
    alt: 'しょうがっこうの せいかつかの かいせつにも、とうこうした こどもが あさいちばんに あさがおを みられるように、はちを げんかんに ならべる れいが のって いる',
    svg: `<rect x="20" y="40" width="280" height="80" rx="4" class="pale"/><rect x="20" y="40" width="280" height="80" rx="4" class="ln thin" style="fill:none"/>
      <rect x="130" y="60" width="60" height="60" class="brown"/>${T(160, 34, 'げんかん', 'tx-s')}
      ${[0, 1, 2, 3, 4].map(i => `${pot(40 + i * 60, 140, 0.4)}${funnel(40 + i * 60, 138, 0.45, [BLUE, PURP, RP, BLUE, PURP][i])}`).join('')}`,
    box: '0 0 320 166',
  };
  F['asa-h-timeline'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: 'ならじだい', t: 'くすりの たねとして', t2: 'ちゅうごくから', c: 'brown' },
    { y: 'へいあん', t: 'はなを みる ひとも', c: 'brown' },
    { y: '1804〜30', t: 'へんかあさがおの', t2: '1かいめの ブーム', c: 'orange' },
    { y: '1848〜60', t: '2かいめの ブーム', t2: 'ずふが たくさん', c: 'orange' },
    { y: 'めいじ', t: '3かいめの ブーム', t2: 'いりやの あさがお', c: 'orange' },
    { y: '1948', t: 'いりやの あさがおいち', t2: 'ふっかつ', c: 'blue' },
    { y: '2014', t: 'きいろい あさがおを', t2: 'さいげん', c: 'green' },
  ], 'あさがおの れきし。ならじだいに くすりの たね、へいあんで はなを みる ひとも、1804〜30ねんと 1848〜60ねんに へんかあさがおの ブーム、めいじに 3かいめ、1948ねんに いりやの あさがおいちが ふっかつ、2014ねんに きいろい あさがおを さいげん');
  F['asa-h-look'] = {
    alt: 'あさがおの はちや なふだで はなの かたちを みる。まるい ふつうの かたちか、ふちが なみうったり さけたり かさなったり して いるか。はなは つまず みるだけ',
    svg: `${bloom(60, 90, 34)}${T(60, 150, 'ふつうの かたち', 'tx-s')}
      <g transform="translate(170 90)">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const a = rad(i * 36); return `<ellipse cx="${f1(Math.cos(a) * 20)}" cy="${f1(Math.sin(a) * 20)}" rx="14" ry="6" transform="rotate(${i * 36} ${f1(Math.cos(a) * 20)} ${f1(Math.sin(a) * 20)})" style="fill:${RP};stroke:${INK};stroke-width:1"/>`; }).join('')}<circle r="7" style="fill:#fffdf8"/></g>
      ${T(170, 150, 'かわった かたち？', 'tx-s')}
      ${eyeL(270, 90)}`,
    box: '0 0 320 170',
  };

  // ================= ことば =================
  F['morning-glory-words'] = {
    alt: 'あさがおの いろいろな なまえ。あさがお、けんごし、モーニンググローリー、イポメア',
    svg: `${funnel(160, 170, 1.2)}${tag(70, 30, 100, 'あさがお', 'blue', 'tx-w')}${tag(250, 30, 100, 'けんごし', 'pale', 'tx')}
      ${tag(110, 74, 190, 'モーニンググローリー', 'yellow')}${tag(266, 74, 90, 'イポメア', 'green', 'tx-w')}`,
    box: '0 0 320 186',
  };
  F['asa-w-morning'] = {
    alt: 'あさがおと いう なまえは、そうちょうに はなを さかせる ところから きて いる。へいあんじだいには、あさ さいて ゆうがたには しぼむ はかない はなと おもわれた',
    svg: `${sun(50, 50)}${funnel(70, 160, 1.0)}${T(70, 190, 'あさ さく', 'tx-s')}${A('M120 130h40')}${moon(220, 50)}${wilt(240, 160, 1.3)}${T(240, 190, 'ゆうがた しぼむ', 'tx-s')}`,
    box: '0 0 320 200',
  };
  F['asa-w-kikyo'] = {
    alt: 'まんようしゅうに 5しゅ よまれた「あさがお」は、キキョウと する せつが ゆうりょく',
    svg: `${book(20, 40, 110, 110)}${lines(32, 64, 30, 5, 14)}${T(98, 100, 'あさがお', 'tx-s')}${T(75, 172, 'まんようしゅう 5しゅ', 'tx-s')}
      ${A('M140 96h20')}${kikyo(230, 90, 46)}${T(230, 172, 'キキョウ？', 'tx-s')}`,
    box: '0 0 320 186',
  };
  F['asa-w-autumn'] = {
    alt: 'ムクゲだと いう せつも ある。でも あさがおも ムクゲも がいこくから きた しょくぶつで、あきの のに さく はなでは ない',
    svg: `<rect x="10" y="120" width="300" height="50" rx="6" style="fill:#e6dcc4"/>${T(160, 190, 'あきの の', 'tx-s')}
      ${kikyo(70, 90, 30)}${ok(70, 40, 12)}${T(70, 150, 'キキョウ', 'tx-s')}
      ${funnel(160, 116, 0.7)}${ng(160, 40, 12)}${T(160, 150, 'あさがお', 'tx-s')}
      ${bloom(250, 88, 26, '#e3aab2')}${ng(250, 40, 12)}${T(250, 150, 'ムクゲ', 'tx-s')}`,
    box: '0 0 320 200',
  };
  F['asa-w-kengoshi'] = {
    alt: 'あさがおは はじめ「あさがお」とは よばれず、くすりに する たねを「けんごし（けにごし）」、くすりの なとしては「こくちゅう」と よんだ',
    svg: `${seed(70, 100, 2.4)}${tag(210, 60, 160, 'けんごし・けにごし', 'pale', 'tx')}${tag(210, 120, 120, 'こくちゅう', 'gray', 'tx-w')}${T(210, 160, 'くすりの なまえ', 'tx-s')}`,
    box: '0 0 320 180',
  };
  F['asa-w-ox'] = {
    alt: 'ちゅうごくの『めいいべつろく』には、かんめいの「けんご（ぎゅうを ひく）」は、あさがおと うしが とりひきされた と いう こじから きた、と ある',
    svg: `<g transform="translate(80 110)"><ellipse rx="44" ry="24" class="brown"/><path d="M36 -10l20 -10l14 10l-14 14Z" class="brown"/><path d="M50 -20l-4 -12M60 -18l6 -12" style="stroke:${INK};stroke-width:3"/>${['-30', '-12', '12', '30'].map(x => `<rect x="${x}" y="18" width="7" height="26" class="brown"/>`).join('')}</g>
      ${A('M150 100h18')}${A('M168 120h-18')}
      ${seed(220, 110, 1.6)}${seed(246, 100, 1.6, 30)}
      ${T(160, 40, 'とりかえた？', 'tx')}${T(160, 180, 'ぎゅう（うし）を ひく', 'tx-s')}`,
    box: '0 0 320 196',
  };
  F['asa-w-shoyaku'] = {
    alt: 'いまも あさがおの たねは「けんごし」と いう しょうやくの なまえで よばれ、つよい げざいの はたらきが ある。たねは たべない',
    svg: `<rect x="60" y="50" width="90" height="100" rx="8" class="white"/><rect x="60" y="50" width="90" height="100" rx="8" class="ln thin" style="fill:none"/>${T(105, 90, 'けんごし', 'tx-s')}${seed(105, 120, 0.9)}
      ${ng(230, 80, 16)}${T(230, 130, 'たべない', 'tx')}`,
    box: '0 0 320 186',
  };
  F['asa-w-english'] = {
    alt: 'えいごの なまえは モーニンググローリー。おうべいでは マルバアサガオや ソライロアサガオの ほうが ふつう',
    svg: `${tag(160, 36, 200, 'モーニンググローリー', 'yellow')}${T(160, 70, 'あさの かがやき', 'tx-s')}
      ${bloom(70, 130, 30, PURP)}${T(70, 184, 'マルバアサガオ', 'tx-s')}
      ${bloom(250, 130, 30, '#8fb6d8')}${T(250, 184, 'ソライロアサガオ', 'tx-s')}`,
    box: '0 0 320 196',
  };
  F['asa-w-ipomoea'] = {
    alt: 'がくめいの イポメアは、ギリシャごの イプス（むし）と ホモイオス（にた）から',
    svg: `${tag(70, 40, 90, 'イプス', 'brown', 'tx-w')}${T(160, 45, '＋', 'tx')}${tag(250, 40, 110, 'ホモイオス', 'pale', 'tx')}
      ${T(70, 74, 'むし', 'tx-s')}${T(250, 74, 'にた', 'tx-s')}
      ${ln('M40 120q15 -20 30 0t30 0t30 0', '#a07a50', 8)}
      ${A('M160 120h20')}
      ${vine(240, 180, 90)}`,
    box: '0 0 320 196',
  };
  F['asa-w-look'] = {
    alt: 'アサガオと キキョウの はなを、しゃしんや ずかんで ならべて くらべる。はなびらが つながった じょうごの かたちか、ほしの ように 5つに わかれた かたちか',
    svg: `${bloom(80, 96, 50)}${kikyo(240, 96, 52)}${T(80, 176, 'アサガオ', 'tx-s')}${T(240, 176, 'キキョウ', 'tx-s')}${T(160, 100, 'くらべる', 'tx-s')}`,
    box: '0 0 320 190',
  };
  F['asa-f-sunflower-same'] = {
    alt: 'あさがおも ひまわりも、からだの なかで じかんを はかって うごく',
    svg: `<circle cx="80" cy="90" r="30" style="fill:#5b6fc4"/><circle cx="80" cy="90" r="9" style="fill:#f4f1fb"/>${T(80, 150, 'あさがお', 'tx-s')}${T(80, 170, 'くらく なって 10じかん', 'tx-s')}${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<ellipse cx="${(240+Math.cos(a)*30).toFixed(1)}" cy="${(90+Math.sin(a)*30).toFixed(1)}" rx="10" ry="6" transform="rotate(${i*30} ${(240+Math.cos(a)*30).toFixed(1)} ${(90+Math.sin(a)*30).toFixed(1)})" style="fill:#e5b844"/>`}).join('')}<circle cx="240" cy="90" r="20" style="fill:#7a5230"/>${T(240, 150, 'ひまわり', 'tx-s')}${T(240, 170, 'よるの うちに ひがしへ', 'tx-s')}<circle cx="160" cy="90" r="20" style="fill:#fff;stroke:#2a2924;stroke-width:2"/><path d="M160 90 V76 M160 90 H170" style="stroke:#2a2924;stroke-width:2"/>${T(160, 34, 'からだの なかの とけい', 'tx-s')}`,
  };
})();
