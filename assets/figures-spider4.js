// クモ（れきし）: ひとは クモの いとを どう つかおうと して きたか。じゅうじせん、ボンの てぶくろ、レオミュールと ともぐい、ワイルダー、マダガスカル、きんいろの ぬの、ヤギ、スパイバー。
// 1まいに ひとつの こと。年表は figures-history.js の window.AHA_TIMELINE。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const S = window.AHA_SPIDER;
  const SILK = '#8c979b', GOLD = '#e5b844';
  const ln = (d, w = 1.6, c = SILK, extra = '') => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round${extra}"/>`;
  const card = (x, y, w, h, c = 'white') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="pale" cx="0" cy="-60" r="12"/><circle class="ln thin" cx="0" cy="-60" r="12"/>
    <path class="${cls}" d="M-13 -46h26l4 38h-34Z"/><path class="ln thin" d="M-13 -46h26l4 38h-34Z"/>
    <path class="ln thin" d="M-7 -8v28M7 -8v28"/></g>`;
  // ぼうえんきょうの なかの じゅうじせん
  const scope = (x, y, r = 40) => `<circle class="white" cx="${x}" cy="${y}" r="${r}"/><circle class="ln" cx="${x}" cy="${y}" r="${r}"/>
      ${ln(`M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}`, 1.2, '#33322e')}`;
  const sock = (x, y, s = 1, c = GOLD) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 -40h20v40q0 10 10 14h14q8 4 4 12h-36q-12 0 -12 -14Z" style="fill:${c}"/><path class="ln thin" d="M-10 -40h20v40q0 10 10 14h14q8 4 4 12h-36q-12 0 -12 -14Z"/></g>`;
  const glove = (x, y, s = 1, c = GOLD) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 20v-24l-8 -10q-2 -6 4 -6l6 6v-20q0 -5 4 -5t4 5v14v-18q0 -5 4 -5t4 5v18v-14q0 -5 4 -5t4 5v16v-10q0 -5 4 -5t4 5v26q0 22 -12 22Z" style="fill:${c}"/><path class="ln thin" d="M-14 20v-24l-8 -10q-2 -6 4 -6l6 6v-20q0 -5 4 -5t4 5v14v-18q0 -5 4 -5t4 5v18v-14q0 -5 4 -5t4 5v16v-10q0 -5 4 -5t4 5v26q0 22 -12 22Z"/></g>`;
  const sac = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="18" ry="14" class="white"/><ellipse class="ln thin" cx="0" cy="0" rx="18" ry="14"/>${ln('M-12 -4q12 -8 24 0M-14 4q14 6 28 0', 0.8)}</g>`;

  // ================= いちばん うえ：ねんぴょう =================
  F['spider-history'] = window.AHA_TIMELINE([
    { y: '1639ごろ', t: 'ぼうえんきょうの なかに', t2: 'クモの す（ガスコイン）', c: 'blue' },
    { y: '1710', t: 'たまごの ふくろの いとで', t2: 'てぶくろ（ボン）' },
    { y: '1710', t: 'ともぐいで かえない', t2: '（レオミュール）', c: 'red' },
    { y: '1755', t: 'レンズに じゅうじせん', t2: '（フォンターナ）', c: 'blue' },
    { y: '1866', t: 'いとを まきとる とっきょ', t2: '（ワイルダー）' },
    { y: '1900', t: 'パリばんぱくに てんがい', t2: '（マダガスカル）' },
    { y: '1940ごろ', t: 'ばくげききの', t2: 'しょうじゅんきにも', c: 'blue' },
    { y: '2002', t: 'ヤギに いとの いでんし', c: 'green' },
    { y: '2009', t: '100まんびきで', t2: 'きんいろの ぬの' },
    { y: '2019', t: 'びせいぶつで つくった', t2: 'タンパクしつの うわぎ', c: 'green' },
  ], 'クモの いとを つかおうと した れきし：1639ねんごろ ぼうえんきょう、1710ねん てぶくろと ともぐい、1755ねん じゅうじせん、1866ねん とっきょ、1900ねん パリばんぱく、2002ねん ヤギ、2009ねん きんいろの ぬの、2019ねん うわぎ');

  // ================= なぜ かえない =================
  F['shy-cannibal'] = {
    alt: 'ほとんどの クモは ほかの いきものを たべ、1ぴきずつ くらす。たくさん とじこめると ともぐいを するので、カイコの ように かえない',
    box: '0 0 320 200',
    svg: `
      <rect class="pale" x="30" y="40" width="130" height="120" rx="6"/><rect class="ln thin" x="30" y="40" width="130" height="120" rx="6"/>
      ${S.spiderTop(70, 90, 0.5, 30)}${S.spiderTop(120, 120, 0.5, -60)}${S.spiderTop(80, 136, 0.45, 160)}
      ${ng(95, 30)}${T(95, 186, 'クモ：ともぐい', 'tx-s')}
      <rect class="pale" x="180" y="40" width="120" height="120" rx="6"/><rect class="ln thin" x="180" y="40" width="120" height="120" rx="6"/>
      ${[[210, 80], [250, 76], [220, 120], [266, 116], [240, 140]].map(([x, y]) => `<path class="white" d="M${x - 14} ${y}q14 -10 28 0q-14 10 -28 0Z"/><path class="ln thin" d="M${x - 14} ${y}q14 -10 28 0q-14 10 -28 0Z"/>`).join('')}
      ${ok(240, 30)}${T(240, 186, 'カイコ：いっしょに そだつ', 'tx-s')}`,
  };

  F['shy-space-food'] = {
    alt: 'クモは あみを はる ひろい ばしょが いり、いきた えさを たくさん ひつよう と する',
    box: '0 0 320 180',
    svg: `
      <g transform="translate(-30 -40) scale(.7)">${S.web(160, 160, 80, false, 12)}</g>
      ${A('M60 154h80')}${A('M100 154h-80')}${T(80, 174, 'ひろい ばしょ', 'tx-s')}
      ${[[210, 60], [250, 80], [230, 110], [270, 120], [210, 130]].map(([x, y]) => `<ellipse class="gray" cx="${x}" cy="${y}" rx="8" ry="5"/><path class="ln thin" d="M${x - 4} ${y - 4}l-4 -6M${x + 4} ${y - 4}l4 -6"/>`).join('')}
      ${T(240, 174, 'いきた えさ', 'tx-s')}`,
  };

  F['shy-greek'] = {
    alt: 'ぬのに する まえ、こだいギリシャの ひとは きずに クモの すを あてた',
    box: '0 0 320 180',
    svg: `
      <path class="pale" d="M40 120q60 -30 240 -10v30q-180 -16 -240 10Z"/><path class="ln thin" d="M40 120q60 -30 240 -10v30q-180 -16 -240 10Z"/>
      <path class="red" d="M150 118q10 -4 24 -2" style="fill:none;stroke:#c9634e;stroke-width:3"/>
      <g transform="translate(116 70) scale(.3)">${S.web(160, 160, 80, false, 10)}</g>
      ${A('M162 70v28')}
      ${T(160, 40, 'こだいギリシャ', 'tx')}${T(160, 168, 'きずに クモの すを あてた', 'tx-s')}`,
  };

  // ================= ひとびと =================
  F['shy-people'] = {
    alt: 'クモの いとの つかいみちを さがした ひとたち：じゅうじせん、てぶくろと くつした、てんがい、きんいろの ぬの、うわぎ',
    box: '0 0 320 210',
    svg: `
      ${[['じゅうじせん', 'scope'], ['てぶくろ', 'glove'], ['てんがい', 'canopy'], ['きんいろの ぬの', 'cloth'], ['うわぎ', 'parka'], ['ヤギ', 'goat']].map(([t, k], i) => {
        const x = 56 + (i % 3) * 104, y = i < 3 ? 60 : 152;
        let pic = '';
        if (k === 'scope') pic = scope(x, y, 26);
        if (k === 'glove') pic = glove(x, y + 4, 1);
        if (k === 'canopy') pic = `<path class="yellow" d="M${x - 30} ${y - 20}h60l-6 40h-48Z" opacity=".7"/><path class="ln thin" d="M${x - 30} ${y - 20}h60M${x - 24} ${y + 20}v-40M${x + 24} ${y + 20}v-40"/>`;
        if (k === 'cloth') pic = `<rect class="yellow" x="${x - 32}" y="${y - 20}" width="64" height="40"/><path class="ln thin" d="M${x - 32} ${y - 20}h64v40h-64Z"/>${ln(`M${x - 20} ${y}q20 -14 40 0`, 1, '#b0835a')}`;
        if (k === 'parka') pic = `<path class="blue" d="M${x - 14} ${y - 24}h28l20 14l-8 10l-8 -4v28h-36v-28l-8 4l-8 -10Z"/><path class="ln thin" d="M${x - 14} ${y - 24}h28l20 14l-8 10l-8 -4v28h-36v-28l-8 4l-8 -10Z"/>`;
        if (k === 'goat') pic = `<ellipse class="white" cx="${x}" cy="${y}" rx="26" ry="14"/><ellipse class="ln thin" cx="${x}" cy="${y}" rx="26" ry="14"/><circle class="white" cx="${x + 26}" cy="${y - 12}" r="9"/><circle class="ln thin" cx="${x + 26}" cy="${y - 12}" r="9"/><path class="ln thin" d="M${x - 16} ${y + 12}v14M${x + 14} ${y + 12}v14M${x + 22} ${y - 20}l-6 -8"/>`;
        return `${pic}${T(x, y + 44, t, 'tx-s')}`;
      }).join('')}`,
  };

  // ================= じゅうじせん =================
  F['shy-gascoigne'] = {
    alt: '1639ねんごろ、ガスコインが ひとばん おいた ぼうえんきょうの つつの なかに クモが すを はって いた。それを きっかけに めもりで はかる どうぐを かんがえた',
    box: '0 0 320 190',
    svg: `
      <path class="brown" d="M30 120l200 -60l10 30l-200 60Z"/><path class="ln thin" d="M30 120l200 -60l10 30l-200 60Z"/>
      <circle class="glass" cx="236" cy="75" r="18"/><circle class="ln thin" cx="236" cy="75" r="18"/>
      <circle class="white" cx="130" cy="98" r="30"/><circle class="ln" cx="130" cy="98" r="30"/>
      <g transform="translate(82 50) scale(.3)">${S.web(160, 160, 80, false, 10)}</g>
      ${T(200, 34, 'つつの なかに クモの す', 'tx-s')}${A('M180 40l-26 30')}
      ${T(160, 176, '1639ねんごろ ガスコイン', 'tx')}`,
  };

  F['shy-crosshair'] = {
    alt: '1755ねん、フォンターナが どうぐの レンズに クモの いとで じゅうじせんを つけた。ほそくて まっすぐな いとが めじるしに なる',
    box: '0 0 320 190',
    svg: `
      ${scope(100, 90, 60)}
      <circle class="yellow" cx="124" cy="70" r="8"/><circle class="ln thin" cx="124" cy="70" r="8"/>
      ${T(240, 70, 'クモの いとの', 'tx-s')}${T(240, 86, 'じゅうじせん', 'tx')}${A('M200 92l-40 -2')}
      ${T(240, 130, '1755ねん', 'tx-s')}${T(240, 146, 'フォンターナ', 'tx-s')}`,
  };

  F['shy-ww2'] = {
    alt: 'だい2じせかいたいせんの ころまで、せんぼうきょう・ぼうえんきょう・けんびきょう・そくりょうき・ばくげききの しょうじゅんきに クモの いとが つかわれた',
    box: '0 0 320 190',
    svg: `
      ${[['ぼうえんきょう', 60], ['けんびきょう', 160], ['しょうじゅんき', 260]].map(([t, x]) => `${scope(x, 80, 34)}${T(x, 136, t, 'tx-s')}`).join('')}
      ${T(160, 170, '100フィートで 20ドル', 'tx-s')}
      ${T(160, 26, '1940ねんだいの ころまで', 'tx-s')}`,
  };

  // ================= ぬのに =================
  F['shy-bon'] = {
    alt: '1710ねん、フランスの ボンは クモの たまごの ふくろの いとで、くつしたと てぶくろを つくった。くつしたは やく 64グラム、ふつうの きぬの くつしたは 7〜8オンス',
    box: '0 0 320 190',
    svg: `
      ${sac(50, 70)}${sac(50, 110)}${T(50, 150, 'たまごの', 'tx-s')}${T(50, 164, 'ふくろ', 'tx-s')}
      ${A('M84 90h30')}
      ${sock(160, 110, 1.3)}${glove(250, 96, 1.4)}
      ${T(160, 162, 'くつした', 'tx-s')}${T(160, 178, 'やく64グラム', 'tx-s')}${T(256, 162, 'てぶくろ', 'tx-s')}${T(256, 178, 'やく21グラム', 'tx-s')}
      ${T(200, 24, '1710ねん ボン', 'tx')}`,
  };

  F['shy-bon-process'] = {
    alt: 'ボンの やりかた：たたいて ほこりを おとす、ぬるまゆで あらう、せっけん・しょうせき・アラビアゴムで 2〜3じかん にる、こまかい くしで すく',
    box: '0 0 320 200',
    svg: `
      ${[['たたく', 0], ['あらう', 1], ['にる', 2], ['すく', 3]].map(([t, i]) => {
        const x = 46 + i * 76, y = 90;
        let pic = '';
        if (i === 0) pic = `${sac(x, y + 10, 0.9)}${ln(`M${x - 20} ${y - 30}l24 24`, 4, '#b0835a')}`;
        if (i === 1) pic = `<path class="glass" d="M${x - 24} ${y - 4}h48l-6 30h-36Z"/><path class="ln thin" d="M${x - 24} ${y - 4}h48l-6 30h-36Z"/>${sac(x, y + 6, 0.6)}`;
        if (i === 2) pic = `<path class="gray" d="M${x - 26} ${y - 10}h52v34h-52Z"/><path class="ln thin" d="M${x - 26} ${y - 10}h52v34h-52Z"/>${[0, 1, 2].map(k => ln(`M${x - 10 + k * 10} ${y - 16}q-4 -8 0 -14`, 1.2, '#b8c0c3')).join('')}<path class="orange" d="M${x - 16} ${y + 30}l6 -8l6 8l6 -8l6 8l6 -8l6 8Z"/>`;
        if (i === 3) pic = `<rect class="brown" x="${x - 24}" y="${y - 16}" width="48" height="12"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<path class="ln thin" d="M${x - 21 + k * 6} ${y - 4}v14"/>`).join('')}${ln(`M${x - 24} ${y + 22}h48`, 1, GOLD)}`;
        return `${pic}${T(x, y + 56, t, 'tx')}${i < 3 ? A(`M${x + 30} ${y + 4}h14`) : ''}`;
      }).join('')}
      ${T(160, 30, 'たまごの ふくろから いとへ', 'tx-s')}
      ${T(198, 172, '2〜3じかん', 'tx-s')}`,
  };

  F['shy-reaumur'] = {
    alt: 'レオミュールは やく 5000びきの クモを あつめ、50〜100ぴきずつ とじこめたが、クモは なかまを たべて しまった。1ポンドの いとに 66まんびき あまりで やっとだと けいさんした',
    box: '0 0 320 200',
    svg: `
      <rect class="pale" x="30" y="40" width="120" height="110" rx="6"/><rect class="ln thin" x="30" y="40" width="120" height="110" rx="6"/>
      ${S.spiderTop(76, 96, 0.8)}${S.spiderTop(116, 120, 0.4, 200)}
      ${T(90, 170, '50〜100ぴきずつ', 'tx-s')}${T(90, 186, '→ なかまを たべた', 'tx-s')}
      ${T(236, 70, '1ポンドの いとに', 'tx-s')}${T(236, 96, '663522ひき', 'tx-b')}${T(236, 118, 'で やっと', 'tx-s')}
      ${T(236, 160, 'レオミュール（1710ねん）', 'tx-s')}`,
  };

  F['shy-wilder'] = {
    alt: '1866ねん、ワイルダーたちは いきた クモから いとを ちょくせつ ひきだして まきとる ほうほうの とっきょを とった。1ぴきから 250ヤードと かたった',
    box: '0 0 320 190',
    svg: `
      ${S.spiderSide(110, 100, 1.1)}
      ${ln('M110 100L220 90', 1.4, GOLD)}
      <circle class="brown" cx="240" cy="90" r="26"/><circle class="ln thin" cx="240" cy="90" r="26"/><circle class="white" cx="240" cy="90" r="8"/>
      ${A('M240 54a36 36 0 0 1 30 18')}
      ${T(160, 30, '1866ねん とっきょ', 'tx')}
      ${T(240, 140, 'まきとる', 'tx-s')}${T(160, 172, '1ぴきから 250ヤード（やく230メートル）', 'tx-s')}`,
  };

  F['shy-madagascar'] = {
    alt: '19せいきの おわり、マダガスカルで クモの おなかから きいろい いとを ちょくせつ まきとる どうぐが つくられ、その いとの てんがいが 1900ねんの パリばんぱくに でた',
    box: '0 0 320 200',
    svg: `
      ${[0, 1, 2, 3].map(i => `${S.spiderTop(40 + i * 34, 140, 0.35)}${ln(`M${40 + i * 34} 128L150 70`, 0.8, GOLD)}`).join('')}
      <circle class="brown" cx="160" cy="64" r="14"/><circle class="ln thin" cx="160" cy="64" r="14"/>
      ${T(90, 180, 'いっぺんに なんびきも', 'tx-s')}
      <path class="yellow" d="M220 50h80l-8 70h-64Z" opacity=".8"/><path class="ln thin" d="M220 50h80M226 120v40M294 120v40M228 120h64"/>
      ${T(260, 180, '1900ねん パリ', 'tx-s')}${T(260, 40, 'てんがい', 'tx-s')}`,
  };

  F['shy-cape'] = {
    alt: '2009ねん、マダガスカルの クモ やく106まんびきの いとで きんいろの ぬのが おられ、2012ねんには ロンドンの はくぶつかんでも てんじされた',
    box: '0 0 320 200',
    svg: `
      <rect class="yellow" x="40" y="40" width="160" height="110" rx="4"/><rect class="ln thin" x="40" y="40" width="160" height="110" rx="4"/>
      ${ln('M70 70q50 -20 100 0M70 95q50 20 100 0M70 120q50 -20 100 0', 1.4, '#b0835a')}
      ${T(120, 174, 'きんいろの ぬの', 'tx-s')}
      ${S.spiderTop(260, 90, 0.8)}
      ${T(260, 150, '×106まん', 'tx-b')}${T(260, 174, '2009ねん', 'tx-s')}`,
  };

  // ================= ほかの いきもの =================
  F['shy-goat'] = {
    alt: '2002ねん、ヤギの たまごに クモの いとの いでんしを いれて、ちちから クモの いとの タンパクしつを とろうと した',
    box: '0 0 320 190',
    svg: `
      <ellipse class="white" cx="120" cy="100" rx="60" ry="32"/><ellipse class="ln thin" cx="120" cy="100" rx="60" ry="32"/>
      <circle class="white" cx="186" cy="70" r="20"/><circle class="ln thin" cx="186" cy="70" r="20"/>
      <path class="ln thin" d="M80 128v30M100 130v30M140 130v30M160 128v30M196 54l8 -16M178 54l-6 -14"/>
      <circle class="coal" cx="192" cy="66" r="2.5"/>
      <path class="pink" d="M110 128q10 12 20 0Z"/>
      ${A('M120 140l60 26')}${T(250, 176, 'ちちに タンパクしつ', 'tx-s')}
      ${T(250, 120, 'いとの いでんし', 'tx-s')}<path class="ln s-red dash" d="M246 110l-40 -24" style="fill:none"/>
      ${T(160, 24, '2002ねん', 'tx')}`,
  };

  F['shy-osaki'] = {
    alt: '2006ねん、おおさき しげよしさんは クモの いとで つくった ひもに ひとが ぶらさがる じっけんに せいこうし、1まんぼんの いとを たばねて バイオリンの げんも つくった',
    box: '0 0 320 200',
    svg: `
      <path class="brown" d="M30 30h120" style="stroke:#b0835a;stroke-width:6"/>
      ${ln('M90 30v60', 2.4)}
      ${person(90, 160, 0.9)}
      ${T(90, 192, 'クモの いとの ひも', 'tx-s')}
      <path class="brown" d="M230 40q30 0 30 40q0 20 -14 30q20 14 20 40q0 30 -36 30q-36 0 -36 -30q0 -26 20 -40q-14 -10 -14 -30q0 -40 30 -40Z"/>
      ${ln('M224 50v130M230 50v130M236 50v130', 0.8, '#f0e2b0')}
      ${T(230, 192, 'バイオリンの げん', 'tx-s')}`,
  };

  F['shy-spiber'] = {
    alt: 'いまは クモの いとの いでんしを びせいぶつに いれ、タンクの なかで はっこうさせて、いとの タンパクしつを つくる（スパイバー、つるおか）',
    box: '0 0 320 200',
    svg: `
      ${S.spiderTop(50, 80, 0.7)}${T(50, 150, 'いとの せっけいず', 'tx-s')}
      ${A('M80 80h30')}
      <rect class="glass" x="120" y="40" width="80" height="110" rx="12"/><rect class="ln thin" x="120" y="40" width="80" height="110" rx="12"/>
      ${[[140, 80], [170, 70], [160, 110], [186, 100], [140, 126], [176, 130]].map(([x, y]) => `<ellipse class="green" cx="${x}" cy="${y}" rx="6" ry="4"/>`).join('')}
      ${T(160, 172, 'びせいぶつで はっこう', 'tx-s')}
      ${A('M210 96h26')}
      <rect class="white" x="244" y="76" width="56" height="40" rx="4"/><rect class="ln thin" x="244" y="76" width="56" height="40" rx="4"/>
      ${T(272, 140, 'いとの もと', 'tx-s')}`,
  };

  F['shy-parka'] = {
    alt: '2015ねんから きょうどうで かいはつし、2019ねんに タンパクしつの きじを そとがわに つかった うわぎ「ムーン・パーカ」が かんせいした',
    box: '0 0 320 200',
    svg: `
      <path class="blue" d="M130 40h60l40 28l-16 22l-14 -8v80h-80v-80l-14 8l-16 -22Z"/><path class="ln thin" d="M130 40h60l40 28l-16 22l-14 -8v80h-80v-80l-14 8l-16 -22Z"/>
      <path class="ln thin" d="M160 40v122"/>
      ${T(160, 190, '2019ねん ムーン・パーカ', 'tx-s')}
      ${T(276, 70, 'そとがわの', 'tx-s')}${T(276, 86, 'きじ', 'tx-s')}${A('M262 92l-50 14')}`,
  };

  // ================= みてみよう =================
  F['shy-look'] = {
    alt: 'あきから ふゆ、のきしたや きの みき、はの うらに しろい わたの ような クモの たまごの ふくろが ないか さがす。さわらない',
    box: '0 0 320 200',
    svg: `
      <path class="brown" d="M20 40h280v14H20Z"/><path class="ln thin" d="M20 40h280v14H20Z"/>
      ${T(160, 30, 'のきした', 'tx-s')}
      ${sac(110, 72, 1)}${sac(210, 70, 0.8)}
      <path class="brown" d="M260 200V100h18v100Z" opacity=".8"/>${sac(269, 140, 0.7)}
      ${S.kid(60, 190, 1.5)}
      <path class="ln thin s-soft dash" d="M74 130L100 80"/>
      ${T(170, 160, 'みる だけ', 'tx-s')}`,
  };

  F['shy-look-webs'] = {
    alt: 'うえこみで あみを いくつか みつけたら、1つの あみに なんびき いるか、あみと あみの あいだが どれくらい あいて いるかを みる',
    box: '0 0 320 190',
    svg: `
      <g transform="translate(-40 -50) scale(.6)">${S.web(160, 160, 70, false, 12)}</g>
      ${S.spiderTop(56, 50, 0.3)}
      <g transform="translate(130 -30) scale(.6)">${S.web(160, 160, 70, false, 12)}</g>
      ${S.spiderTop(226, 70, 0.3)}
      ${A('M120 160h40')}${A('M140 160h-40')}
      ${T(130, 182, 'あいだは どれくらい？', 'tx-s')}
      ${T(160, 140, '1つの あみに なんびき？', 'tx-s')}`,
  };
})();
