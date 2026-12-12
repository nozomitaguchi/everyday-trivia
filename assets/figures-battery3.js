// かんでんち（3）：れきし（trivia/battery-history.md）と ことば（trivia/battery-words.md）
// れきし：ライデンびん → ガルヴァーニの カエル → ボルタの 2つの きんぞく・でんたい → ダニエル → プランテ → ルクランシェ → ガスナー → やい → コロンビア → にほん → アーリー → とっきょ → すいぎん → バトン → バグダッド。
// ことば：でんち → かくぶつにゅうもん → バッテリ・ガルハニ → かんと しつ → なづけ → たたく → たいほう → フランクリン → セル → たん → しゅうごう → ボルト・アルカリ・マンガン。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const R = (x, y, w, h, cls, rx = 4) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));
  const cell = (x, y, w = 30, h = 76, cls = 'green') => `
    <rect class="gray" x="${x - w * 0.18}" y="${y - 6}" width="${w * 0.36}" height="7" rx="2"/><rect class="ln thin" x="${x - w * 0.18}" y="${y - 6}" width="${w * 0.36}" height="7" rx="2"/>
    <rect class="${cls}" x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="4"/>
    <rect class="pale" x="${x - w / 2}" y="${y}" width="${w}" height="${Math.min(14, h * 0.2)}" rx="3"/>
    <rect class="ln thin" x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="4"/>`;
  const ok = (x, y) => `<circle class="green" cx="${x}" cy="${y}" r="11"/><circle cx="${x}" cy="${y}" r="5" style="fill:none;stroke:#fff;stroke-width:2.4"/>`;
  const ng = (x, y) => `<circle class="red" cx="${x}" cy="${y}" r="11"/><path d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10" style="stroke:#fff;stroke-width:2.4;stroke-linecap:round"/>`;
  const spark = (x, y, s = 1) => `<path class="yellow" transform="translate(${x} ${y}) scale(${s})" d="M0 -16l4 10l10 -4l-6 9l8 6l-11 1l1 11l-6 -9l-7 8l1 -11l-11 -2l10 -5l-4 -10l8 6Z"/><path class="ln thin" transform="translate(${x} ${y}) scale(${s})" d="M0 -16l4 10l10 -4l-6 9l8 6l-11 1l1 11l-6 -9l-7 8l1 -11l-11 -2l10 -5l-4 -10l8 6Z"/>`;
  const bulb = (x, y, on = true) => `${on ? `<circle class="yellow" cx="${x}" cy="${y}" r="22" opacity=".3"/>` : ''}<circle class="${on ? 'yellow' : 'white'}" cx="${x}" cy="${y}" r="12"/><circle class="ln thin" cx="${x}" cy="${y}" r="12"/><rect class="gray" x="${x - 7}" y="${y + 11}" width="14" height="9" rx="2"/><rect class="ln thin" x="${x - 7}" y="${y + 11}" width="14" height="9" rx="2"/>`;
  // ガラスの いれもの（えきの でんち）
  const jar = (x, y, w = 60, h = 80, liquid = 'glass') => `
    <rect class="${liquid}" x="${x - w / 2 + 3}" y="${y + h * 0.25}" width="${w - 6}" height="${h * 0.75 - 3}" rx="4"/>
    <path class="ln thin" d="M${x - w / 2} ${y}v${h - 6}q0 6 6 6h${w - 12}q6 0 6 -6v${-h + 6}"/>`;
  // ほん
  const book = (x, y, w, h, cls, t1, t2 = '') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path class="ln thin" d="M${x + 6} ${y}v${h}"/>
    ${T(x + w / 2 + 3, y + h / 2 - (t2 ? 3 : -4), t1, 'tx-k')}${t2 ? T(x + w / 2 + 3, y + h / 2 + 13, t2, 'tx-k') : ''}`;
  const frog = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="green" d="M-8 -30q8 -8 16 0l4 22q2 10 -6 14h-12q-8 -4 -6 -14Z"/><path class="ln thin" d="M-8 -30q8 -8 16 0l4 22q2 10 -6 14h-12q-8 -4 -6 -14Z"/>
    <path class="green" d="M-6 6l-14 18l-10 2M6 6l14 18l10 2" style="fill:none;stroke:#2e8a63;stroke-width:6;stroke-linecap:round"/>
    <path class="ln thin" d="M-6 6l-14 18l-10 2M6 6l14 18l10 2"/></g>`;
  const cannon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="coal" d="M-30 -6l52 -16l4 12l-52 16Z"/><circle class="brown" cx="-12" cy="10" r="12"/><circle class="ln thin" cx="-12" cy="10" r="12"/><circle class="coal" cx="-12" cy="10" r="3"/></g>`;
  const pile = (x, y, n = 8, w = 50) => { let s = ''; for (let i = 0; i < n; i++) { const yy = y - i * 13; s += `<rect class="${['brown', 'gray'][0]}" x="${x - w / 2}" y="${yy}" width="${w}" height="4" rx="1"/><rect class="gray" x="${x - w / 2}" y="${yy - 4}" width="${w}" height="4" rx="1"/><rect class="glass" x="${x - w / 2 + 2}" y="${yy - 9}" width="${w - 4}" height="5" rx="1"/>`; } return s + `<rect class="ln thin" x="${x - w / 2}" y="${y - n * 13 + 4}" width="${w}" height="${n * 13}" rx="2"/>`; };

  // ================= れきし =================
  F['battery-history'] = TL([
    { y: '1745ごろ', t: 'ライデンびん：パチッと いっしゅん', c: 'yellow' },
    { y: '1780ねんだい', t: 'ガルヴァーニの カエル', c: 'green' },
    { y: '1800', t: 'ボルタの でんたい：ながれつづける', c: 'orange' },
    { y: '1836', t: 'ダニエルでんち：でんしんに', c: 'blue' },
    { y: '1866ごろ', t: 'ルクランシェ：あえんと マンガン', c: 'blue' },
    { y: '1887ごろ', t: 'ガスナー・やいさきぞう：かんでんち', c: 'red' },
    { y: '1896', t: 'コロンビア：おみせで うる', c: 'red' },
    { y: '1958', t: 'アーリー：アルカリかんでんち', c: 'orange' },
    { y: '1991〜92', t: 'すいぎんゼロ', c: 'green' },
  ], 'でんちの れきしの ねんぴょう。1745ねんごろの ライデンびんから、1800ねんの ボルタの でんたい、1866ねんごろの ルクランシェでんち、1887ねんごろの かんでんち、1896ねんの コロンビア、1958ねんの アルカリかんでんち、1991〜92ねんの すいぎんゼロまで');

  F['bh-leyden'] = {
    alt: 'でんちが なかった じだい。ガラスを こすって おこした でんきを ライデンびんに ためても、いちどに パチッと ぜんぶ でて しまった',
    box: '0 0 320 190',
    svg: `
      <circle class="glass" cx="70" cy="80" r="38"/><circle class="ln thin" cx="70" cy="80" r="38"/><path class="ln thin" d="M70 80l38 0"/>
      <rect class="brown" x="40" y="116" width="60" height="10" rx="2"/>
      ${T(70, 150, 'こする ガラス', 'tx-s')}
      <path class="glass" d="M176 60h48v80q0 8 -8 8h-32q-8 0 -8 -8Z"/><path class="gray" d="M176 100h48v40q0 8 -8 8h-32q-8 0 -8 -8Z"/><path class="ln thin" d="M176 60h48v80q0 8 -8 8h-32q-8 0 -8 -8Z"/>
      <path class="ln thin" d="M200 60v-26"/><circle class="gray" cx="200" cy="30" r="6"/><circle class="ln thin" cx="200" cy="30" r="6"/>
      ${spark(244, 34, 1.2)}
      ${T(200, 170, 'ライデンびん', 'tx-s')}
      ${T(272, 74, 'パチッ', 'tx-b')}${T(272, 96, 'おわり', 'tx-s')}`,
  };

  F['bh-galvani'] = {
    alt: '1780ねんだい、イタリアの いしゃ ガルヴァーニは カエルの あしが ぴくっと うごく ことを しらべ、いきものの からだが でんきを つくると かんがえた（どうぶつでんき）',
    box: '0 0 320 190',
    svg: `
      <rect class="pale" x="40" y="130" width="240" height="12" rx="3"/><rect class="ln thin" x="40" y="130" width="240" height="12" rx="3"/>
      ${frog(160, 100, 1.4)}
      <path class="ln thin s-soft" d="M118 120l-10 8M202 120l10 8"/>
      ${T(100, 40, 'ぴくっ！', 'tx-b')}
      ${T(160, 172, 'からだが でんきを つくる？', 'tx')}`,
  };

  F['bh-two-metals'] = {
    alt: 'ボルタは、でんきは カエルからでは なく、しめった カエルに ふれた しんちゅうと てつ、2しゅるいの きんぞくから うまれると かんがえた',
    box: '0 0 320 190',
    svg: `
      ${frog(160, 92, 1.2)}
      <path class="ln" d="M100 60q-30 40 30 64" style="stroke:#e5b844;stroke-width:6"/><path class="ln thin" d="M100 60q-30 40 30 64"/>
      <path class="ln" d="M220 60q30 40 -30 64" style="stroke:#8a8f93;stroke-width:6"/>
      ${T(64, 48, 'しんちゅう', 'tx')}${T(256, 48, 'てつ', 'tx')}
      ${T(160, 172, 'でんきは 2しゅるいの きんぞくから', 'tx')}`,
  };

  F['bh-pile'] = {
    alt: '1800ねんに しらされた ボルタの でんたい。どうと あえんの いたの あいだに しおみずで しめらせた ぬのを はさんで つみあげた。でんきが ながれつづけた',
    box: '0 0 320 200',
    svg: `
      ${pile(90, 160, 9, 64)}
      ${T(170, 50, 'どう', 'tx', 'start')}<rect class="brown" x="150" y="40" width="14" height="8"/>
      ${T(170, 80, 'あえん', 'tx', 'start')}<rect class="gray" x="150" y="70" width="14" height="8"/><rect class="ln thin" x="150" y="70" width="14" height="8"/>
      ${T(170, 110, 'しおみずの ぬの', 'tx', 'start')}<rect class="glass" x="150" y="100" width="14" height="8"/><rect class="ln thin" x="150" y="100" width="14" height="8"/>
      <path class="ln thin s-red" d="M58 60h-20v120h200v-20"/><path class="ln thin s-red" d="M122 160h116"/>
      ${bulb(250, 140)}
      ${T(170, 196, 'ずっと ひかる', 'tx-s')}`,
  };

  F['bh-daniell'] = {
    alt: '1836ねん、ダニエルの でんちは、ボルタの ものより ずっと あんていして でんきを ながしつづけた。でんせんで もじを おくる でんしんの かいはつに つかわれた',
    box: '0 0 320 190',
    svg: `
      ${jar(80, 50, 70, 100, 'blue')}
      <rect class="pale" x="66" y="64" width="28" height="80" rx="3"/><rect class="ln thin" x="66" y="64" width="28" height="80" rx="3"/>
      <path class="ln thin s-red" d="M80 50v-24h80"/>
      <path class="ln thin" d="M160 26h120"/>
      <path class="ln thin" d="M170 26v20M270 26v20"/>
      <rect class="brown" x="160" y="46" width="20" height="40"/><rect class="brown" x="260" y="46" width="20" height="40"/>
      ${T(220, 116, '・ー ・・', 'tx-b')}
      ${T(80, 176, 'ダニエルでんち', 'tx-s')}${T(220, 176, 'でんしん', 'tx-s')}`,
  };

  F['bh-plante'] = {
    alt: '1859ねん、プランテは でんきを ためて おける なまりの ちくでんちを つくった。いまも じどうしゃに つかわれて いる',
    box: '0 0 320 190',
    svg: `
      ${jar(90, 40, 80, 110, 'glass')}
      <rect class="gray" x="64" y="56" width="10" height="86"/><rect class="gray" x="84" y="56" width="10" height="86"/><rect class="gray" x="104" y="56" width="10" height="86"/>
      ${T(90, 176, 'なまりの いた', 'tx-s')}
      ${A('M150 96h30')}
      <g transform="translate(240 100)">
        <path class="blue" d="M-56 10v-18q0-6 6-6h16l12-16h40l14 16h14q10 0 10 10v14Z"/><path class="ln thin" d="M-56 10v-18q0-6 6-6h16l12-16h40l14 16h14q10 0 10 10v14Z"/>
        <circle class="coal" cx="-32" cy="12" r="10"/><circle class="coal" cx="32" cy="12" r="10"/>
        <rect class="gray" x="-48" y="-12" width="22" height="14" rx="2"/><rect class="ln thin" x="-48" y="-12" width="22" height="14" rx="2"/></g>
      ${T(240, 160, 'くるまの バッテリー', 'tx-s')}`,
  };

  F['bh-leclanche'] = {
    alt: '1866ねんごろの ルクランシェでんち。マイナスに あえん、プラスに にさんかマンガン。でも すきまの おおい つぼから えきが しみでやすかった',
    box: '0 0 320 190',
    svg: `
      ${jar(110, 40, 120, 110, 'glass')}
      <rect class="brown" x="104" y="54" width="48" height="94" rx="6" opacity=".85"/><rect class="ln thin dash" x="104" y="54" width="48" height="94" rx="6"/>
      <rect class="coal" x="122" y="44" width="12" height="96" rx="2"/>
      <rect class="gray" x="66" y="40" width="12" height="104" rx="2"/><rect class="ln thin" x="66" y="40" width="12" height="104" rx="2"/>
      ${T(72, 34, 'あえん', 'tx-s')}${T(136, 34, 'マンガン', 'tx-s', 'start')}
      <path d="M150 150q4 12 0 20" style="fill:none;stroke:#6a98bd;stroke-width:3;stroke-linecap:round"/><circle class="blue" cx="150" cy="176" r="4"/>
      ${T(244, 80, 'えきが', 'tx')}${T(244, 100, 'しみでる', 'tx')}
      ${ng(244, 130)}`,
  };

  F['bh-gassner'] = {
    alt: '1887ねんの ガスナーの とっきょ。えきに さんかあえんや せっこうを まぜて ねりものに し、あえんの かんを いれものに した。えきが こぼれない',
    box: '0 0 320 190',
    svg: `
      <rect class="gray" x="60" y="40" width="80" height="120" rx="6"/>
      <rect class="pale" x="68" y="48" width="64" height="104" rx="4"/>
      <rect class="coal" x="90" y="30" width="20" height="114" rx="3"/>
      <rect class="ln thin" x="60" y="40" width="80" height="120" rx="6"/>
      ${T(100, 180, 'あえんの かん', 'tx-s')}
      ${T(150, 90, 'ねりもの', 'tx', 'start')}<path class="ln thin s-soft" d="M146 86h-18"/>
      ${T(220, 130, 'こぼれない', 'tx')}${ok(220, 154)}
      ${T(220, 40, '1887ねん とっきょ', 'tx-s')}`,
  };

  F['bh-yai'] = {
    alt: 'にほんの やいさきぞうは、くすりが しみでて かなぐが くさる もんだいを かいけつし、1887ねんごろに かんでんちを じつようかしたと つたわる',
    box: '0 0 320 190',
    svg: `
      <rect class="gray" x="70" y="50" width="56" height="100" rx="6"/><rect class="ln thin" x="70" y="50" width="56" height="100" rx="6"/>
      <rect class="gray" x="88" y="40" width="20" height="10" rx="2"/><rect class="ln thin" x="88" y="40" width="20" height="10" rx="2"/>
      ${T(98, 106, 'かん', 'tx-k')}
      ${T(98, 176, 'やい かんでんち', 'tx-s')}
      ${T(230, 70, 'くすりが', 'tx')}${T(230, 90, 'しみでない', 'tx')}
      ${T(230, 120, 'かなぐが', 'tx')}${T(230, 140, 'くさらない', 'tx')}
      ${ok(290, 106)}`,
  };

  F['bh-columbia'] = {
    alt: '1896ねん、アメリカで うりだされた かんでんち「コロンビア」。たかさ やく 15センチ、1.5ボルト。いっぱんの ひと むけに うられた さいしょの でんち',
    box: '0 0 320 210',
    svg: `
      ${cell(90, 30, 64, 150, 'blue')}
      <text class="tx-w" x="90" y="112" text-anchor="middle" style="font-size:11px">コロンビア</text>
      <path class="ln thin s-soft" d="M130 24v156M124 24h12M124 180h12"/>${T(140, 106, 'やく15センチ', 'tx-s', 'start')}
      ${cell(244, 130, 15, 50, 'green')}${T(244, 198, 'いまの たん3', 'tx-s')}
      ${T(240, 50, 'おみせで', 'tx')}${T(240, 70, 'かえる', 'tx')}`,
  };

  F['bh-japan'] = {
    alt: '1931ねん、まつしたでんき（いまの パナソニック）が こうじょうを ゆずりうけて かんでんちを つくりはじめた。1942ねんから たんいち・たんにと いう よびかたが せいしきに なった',
    box: '0 0 320 190',
    svg: `
      <path class="gray" d="M30 150v-60l40 -24v24l40 -24v24l40 -24v84Z"/><path class="ln thin" d="M30 150v-60l40 -24v24l40 -24v24l40 -24v84Z"/>
      <rect class="coal" x="130" y="40" width="14" height="40"/>
      ${T(90, 176, '1931ねん つくりはじめる', 'tx-s')}
      ${cell(220, 70, 34, 80, 'green')}<text class="tx-w" x="220" y="118" text-anchor="middle" style="font-size:11px">たん1</text>
      ${cell(276, 92, 26, 58, 'green')}
      ${T(248, 176, '1942ねん たん1・たん2', 'tx-s')}`,
  };

  F['bh-urry'] = {
    alt: 'むかしの でんちでは、おもちゃの くるまが すうふんで とまった。アーリーは あえんの こなを つかい、おもちゃの くるまで ためして ずっと ながく はしる ことを たしかめた',
    box: '0 0 320 200',
    svg: `
      ${T(80, 28, 'むかしの でんち', 'tx-s')}${T(240, 28, 'あえんの こな', 'tx-s')}
      <g transform="translate(80 80)"><path class="red" d="M-40 0v-14q0-6 6-6h12l10-12h24l10 12h12q8 0 8 8v12Z"/><path class="ln thin" d="M-40 0v-14q0-6 6-6h12l10-12h24l10 12h12q8 0 8 8v12Z"/><circle class="coal" cx="-24" cy="2" r="8"/><circle class="coal" cx="24" cy="2" r="8"/></g>
      ${T(80, 120, 'すうふんで とまる', 'tx-s')}
      <rect class="blue" x="40" y="132" width="20" height="14" rx="3"/>
      <g transform="translate(240 80)"><path class="red" d="M-40 0v-14q0-6 6-6h12l10-12h24l10 12h12q8 0 8 8v12Z"/><path class="ln thin" d="M-40 0v-14q0-6 6-6h12l10-12h24l10 12h12q8 0 8 8v12Z"/><circle class="coal" cx="-24" cy="2" r="8"/><circle class="coal" cx="24" cy="2" r="8"/></g>
      ${T(240, 120, 'ずっと はしる', 'tx-s')}
      <rect class="orange" x="200" y="132" width="100" height="14" rx="3"/>
      ${T(160, 172, 'いろの ぼう＝はしった じかん', 'tx-s')}`,
  };

  F['bh-patent'] = {
    alt: 'アーリーたち 3にんの とっきょ「かんでんち」は 1957ねんに だされ、1960ねんに みとめられた。にほんでは 1964ねんに こくさんはつの アルカリかんでんちが でた',
    box: '0 0 320 190',
    svg: `
      ${R(30, 24, 120, 140, 'white', 4)}
      <path class="ln thin" d="M46 54h88M46 70h88M46 86h60M46 102h88M46 118h70"/>
      ${T(90, 44, 'とっきょ', 'tx')}
      <circle class="red" cx="122" cy="140" r="14" opacity=".8"/>
      ${T(90, 182, '1957ねん だす・1960ねん', 'tx-s')}
      ${cell(236, 50, 34, 100, 'orange')}
      ${T(236, 182, '1964ねん にほんでも', 'tx-s')}`,
  };

  F['bh-mercury'] = {
    alt: 'あえんが くさると ガスが でて、でんちが ふくらんだり えきが もれたり する。ふせぐ ために むかしは すいぎんを すこし いれて いた。にほんでは 1991ねんに マンガン、1992ねんに アルカリで すいぎんを なくした',
    box: '0 0 320 200',
    svg: `
      ${cell(70, 50, 44, 100, 'green')}
      <circle class="white" cx="62" cy="110" r="6"/><circle class="ln thin" cx="62" cy="110" r="6"/><circle class="white" cx="78" cy="94" r="4"/><circle class="ln thin" cx="78" cy="94" r="4"/>
      ${T(70, 172, 'ガスで ふくらむ', 'tx-s')}
      ${A('M110 100h30')}
      ${T(230, 60, 'むかし：すいぎん', 'tx')}
      ${T(230, 100, '1991：マンガン', 'tx')}${T(230, 124, '1992：アルカリ', 'tx')}
      ${T(230, 160, 'すいぎん ゼロ', 'tx-b')}`,
  };

  F['bh-baton'] = {
    alt: 'すこしずつ いまの かたちに した ひとたち。ボルタと ダニエル、ルクランシェと ガスナーと やいさきぞう、ナショナル・カーボンしゃと アーリー',
    box: '0 0 320 200',
    svg: `
      ${[['ボルタ・ダニエル', 'ながれつづける', 'orange'], ['ルクランシェ・ガスナー・やい', 'こぼれない', 'blue'], ['コロンビア・アーリー', 'いえで ながもち', 'red']].map((r, i) => `
        ${R(20, 22 + i * 58, 280, 46, 'white', 10)}<circle class="${r[2]}" cx="44" cy="${45 + i * 58}" r="12"/><circle class="ln thin" cx="44" cy="${45 + i * 58}" r="12"/>
        ${T(66, 42 + i * 58, r[0], 'tx-s', 'start')}${T(66, 60 + i * 58, r[1], 'tx', 'start')}
        ${i < 2 ? A(`M44 ${57 + i * 58}v14`) : ''}`).join('')}`,
  };

  F['bh-baghdad'] = {
    alt: '1936ねん、バグダッドの ちかくで ふるい つぼが みつかった。でんちだったかも しれないと かんがえた ひとが いた',
    box: '0 0 320 190',
    svg: `
      <path class="brown" d="M130 40h60v14q16 10 16 40v50q0 16 -16 16h-60q-16 0 -16 -16v-50q0 -30 16 -40Z"/><path class="ln thin" d="M130 40h60v14q16 10 16 40v50q0 16 -16 16h-60q-16 0 -16 -16v-50q0 -30 16 -40Z"/>
      ${T(160, 182, '1936ねん みつかった つぼ', 'tx-s')}
      ${T(260, 70, 'でんち？', 'tx-b')}`,
  };

  F['bh-baghdad-proof'] = {
    alt: 'でも どうせんは みつかって いない。ふくげんしても でんちだと しめせなかった。でんちだった しょうこは ない',
    box: '0 0 320 190',
    svg: `
      <path class="brown" d="M60 50h40v10q12 8 12 30v40q0 12 -12 12h-40q-12 0 -12 -12v-40q0 -22 12 -30Z"/><path class="ln thin" d="M60 50h40v10q12 8 12 30v40q0 12 -12 12h-40q-12 0 -12 -12v-40q0 -22 12 -30Z"/>
      <path class="ln thin dash s-red" d="M112 100q40 -20 70 10"/>${ng(150, 82)}
      ${T(240, 70, 'どうせん：なし', 'tx')}
      ${T(240, 100, 'ふくげん：だめ', 'tx')}
      ${T(160, 176, 'でんちだった しょうこは ない', 'tx')}`,
  };

  F['battery-bh-look'] = {
    alt: 'うりばで マンガンと アルカリの パッケージを さがし、でんあつを みくらべる。どちらも 1.5ボルトかな',
    box: '0 0 320 200',
    svg: `
      ${R(24, 20, 124, 140, 'white', 8)}${R(172, 20, 124, 140, 'white', 8)}
      ${T(86, 46, 'マンガン', 'tx')}${T(234, 46, 'アルカリ', 'tx')}
      ${cell(86, 66, 24, 60, 'green')}${cell(234, 66, 24, 60, 'orange')}
      <circle class="ln thin s-red" cx="86" cy="144" r="16"/><circle class="ln thin s-red" cx="234" cy="144" r="16"/>
      ${T(86, 149, '？V', 'tx-s')}${T(234, 149, '？V', 'tx-s')}
      ${T(160, 188, 'どちらも 1.5ボルト？', 'tx')}`,
  };

  // ================= ことば =================
  F['battery-words'] = {
    alt: '「でんち」と「バッテリー」。えいごの バッテリーは もとは「ならんだ たいほう」の ことだった',
    box: '0 0 320 180',
    svg: `
      ${cell(70, 40, 40, 100, 'green')}
      ${T(70, 168, 'でんち', 'tx')}
      ${cannon(200, 80, 0.9)}${cannon(260, 110, 0.9)}
      ${T(230, 168, 'バッテリー', 'tx')}`,
  };

  F['bw-denchi'] = {
    alt: '「でんち」は、ざいりょうの へんかなどで でる エネルギーを でんきに かえる そうち。ふつうは かがくでんちの ことを いう',
    box: '0 0 320 170',
    svg: `
      <rect class="pale" x="40" y="50" width="60" height="60" rx="8"/><rect class="ln thin" x="40" y="50" width="60" height="60" rx="8"/>${T(70, 86, 'へんか', 'tx-k')}
      ${A('M110 80h40')}
      ${cell(190, 40, 34, 86, 'green')}
      ${A('M216 80h30')}
      <path class="yellow" d="M276 56L262 84h10l-6 22l18 -30h-10Z"/><path class="ln thin" d="M276 56L262 84h10l-6 22l18 -30h-10Z"/>
      ${T(160, 156, 'エネルギーを でんきに かえる', 'tx')}`,
  };

  F['bw-kakubutsu'] = {
    alt: 'アメリカの ぶつりの ほんを ちゅうごくごに やくした『かくぶつにゅうもん』が、1870ねんと 1871ねんに にほんでも だされ、「でんち」と いう ことばが ひろまった',
    box: '0 0 320 200',
    svg: `
      ${book(16, 40, 76, 100, 'blue', 'アメリカ', 'の ほん')}
      ${A('M98 90h20')}
      ${book(122, 40, 76, 100, 'red', 'ちゅうごく', 'の ほん')}
      ${A('M204 90h20')}
      ${book(228, 40, 76, 100, 'pale', 'にほん', '1870・71')}
      ${T(160, 172, '「でんち」が ひろまる', 'tx')}`,
  };

  F['bw-before'] = {
    alt: '「でんち」より まえは、「バッテリ」や「ガルハニ」と よんで いた。ガルハニは ガルヴァーニの なまえ',
    box: '0 0 320 180',
    svg: `
      ${R(20, 40, 130, 70, 'white', 10)}${R(170, 40, 130, 70, 'white', 10)}
      ${T(85, 82, 'バッテリ', 'tx-b')}${T(235, 82, 'ガルハニ', 'tx-b')}
      ${T(235, 136, 'ガルヴァーニの', 'tx-s')}${T(235, 152, 'なまえ', 'tx-s')}
      ${T(85, 144, 'まえの よびかた', 'tx-s')}`,
  };

  F['bw-kan'] = {
    alt: '「かんでんち」の「かん」は かわいた。えきを わたや ねりものに して こぼれない ように した でんち。えきの ままの でんちは「しつでんち」',
    box: '0 0 320 190',
    svg: `
      <rect class="gray" x="56" y="40" width="64" height="100" rx="6"/><rect class="pale" x="62" y="46" width="52" height="88" rx="4"/><rect class="ln thin" x="56" y="40" width="64" height="100" rx="6"/>
      ${T(88, 92, 'ねりもの', 'tx-k')}
      ${T(88, 168, 'かんでんち', 'tx')}${T(88, 184, 'かわいた', 'tx-s')}
      ${jar(232, 40, 70, 100, 'glass')}
      ${T(232, 168, 'しつでんち', 'tx')}${T(232, 184, 'えきの まま', 'tx-s')}`,
  };

  F['bw-kan-name'] = {
    alt: '「かんでんち」の ふるい れいは 1921ねんの ほん。ソニーは、やいさきぞうが まだ みぬ はつめいひんを「かんでんち」と なづけたと かいて いる',
    box: '0 0 320 180',
    svg: `
      ${book(30, 40, 90, 100, 'pale', '1921ねん', 'の ほん')}
      ${R(160, 50, 140, 70, 'white', 12)}<path class="white" d="M180 120l-10 20l26 -20Z"/><path class="ln thin" d="M180 120l-10 20l26 -20"/>
      ${T(230, 92, 'かんでんち', 'tx-b')}
      ${T(230, 164, 'やいさきぞうの なづけ', 'tx-s')}`,
  };

  F['bw-beat'] = {
    alt: 'battery の もとは、ラテンごの「たたく」。さいしょの いみは「つづけて うちすえる こと」で、えいごの いちばん ふるい れいは 1531ねん',
    box: '0 0 320 180',
    svg: `
      <rect class="brown" x="70" y="100" width="100" height="40" rx="4"/><rect class="ln thin" x="70" y="100" width="100" height="40" rx="4"/>
      <rect class="brown" x="110" y="20" width="12" height="70" rx="3" transform="rotate(-30 116 90)"/><rect class="ln thin" x="110" y="20" width="12" height="70" rx="3" transform="rotate(-30 116 90)"/>
      <path class="ln thin s-soft" d="M150 84l12 -8M150 96l16 0"/>
      ${T(240, 70, 'たたく', 'tx-b')}${T(240, 96, 'ラテンご', 'tx-s')}
      ${T(160, 170, '1531ねん：うちすえる こと', 'tx-s')}`,
  };

  F['bw-cannon'] = {
    alt: 'battery の いみの ひとつは「さくせんの ために ならべた たいほうの ひとまとまり」',
    box: '0 0 320 180',
    svg: `
      ${cannon(70, 90)}${cannon(160, 90)}${cannon(250, 90)}
      <path class="ln thin dash s-soft" d="M20 130h280"/>
      ${T(160, 164, 'ならんだ たいほうの ひとまとまり', 'tx')}`,
  };

  F['bw-franklin'] = {
    alt: '1749ねん、フランクリンは なまりの いたを はった おおきな まどガラス 11まいを つないで「でんきの バッテリー」と よんだ',
    box: '0 0 320 190',
    svg: `
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect class="glass" x="${26 + i * 46}" y="50" width="38" height="70" rx="2"/><rect class="gray" x="${32 + i * 46}" y="60" width="26" height="50"/><rect class="ln thin" x="${26 + i * 46}" y="50" width="38" height="70" rx="2"/>`).join('')}
      <path class="ln thin s-red" d="M45 50v-14h230v14M91 36v14M137 36v14M183 36v14M229 36v14"/>
      ${T(160, 150, 'まどガラス 11まい（ここでは 6まい）', 'tx-s')}
      ${T(160, 176, '1749ねん「でんきの バッテリー」', 'tx')}`,
  };

  F['bw-cell'] = {
    alt: 'ひとつの でんちは セル。セルを 2つ いじょう つないだ ものが バッテリー。でも ふだんは 1ぽんでも バッテリーと いう',
    box: '0 0 320 190',
    svg: `
      ${cell(70, 50, 28, 80, 'green')}${T(70, 162, 'セル', 'tx-b')}${T(70, 182, '1ぽん', 'tx-s')}
      ${cell(196, 50, 28, 80, 'green')}${cell(232, 50, 28, 80, 'green')}${cell(268, 50, 28, 80, 'green')}
      <path class="ln thin s-red" d="M178 40h108"/>
      ${T(232, 162, 'バッテリー', 'tx-b')}${T(232, 182, 'つないだ ひとくみ', 'tx-s')}`,
  };

  F['bw-tan'] = {
    alt: 'たんいち・たんにの「たん」は たんいでんち。いくつかを まとめた でんちでは なく「ひとつの でんち」と いう いみ',
    box: '0 0 320 190',
    svg: `
      ${R(40, 30, 64, 64, 'pale', 10)}${T(72, 74, 'たん', 'tx-b')}
      ${T(72, 116, 'ひとつ', 'tx')}
      ${A('M120 62h30')}
      ${cell(220, 40, 40, 110, 'green')}
      ${T(220, 176, 'ひとつの でんち', 'tx')}`,
  };

  F['bw-shugo'] = {
    alt: 'むかしは、でんちを いくつか ひとつに まとめて つかう「しゅうごうせいひん」だった。そのあと 1こずつ つかうように なった',
    box: '0 0 320 190',
    svg: `
      <rect class="white" x="20" y="40" width="130" height="100" rx="8"/><rect class="ln thin" x="20" y="40" width="130" height="100" rx="8"/>
      ${cell(44, 58, 22, 68, 'green')}${cell(72, 58, 22, 68, 'green')}${cell(100, 58, 22, 68, 'green')}${cell(128, 58, 22, 68, 'green')}
      ${T(85, 166, 'むかし：まとめて', 'tx-s')}
      ${A('M162 90h24')}
      ${cell(244, 50, 30, 88, 'green')}
      ${T(244, 166, 'いま：1こずつ', 'tx-s')}`,
  };

  F['bw-volt'] = {
    alt: 'でんあつの たんい ボルトは、イタリアの ボルタの なまえから',
    box: '0 0 320 170',
    svg: `
      <circle class="pale" cx="80" cy="74" r="40"/><circle class="ln thin" cx="80" cy="74" r="40"/>
      ${T(80, 80, 'ボルタ', 'tx')}
      ${A('M130 74h40')}
      ${T(240, 84, '1.5V', 'tx-b')}${T(240, 108, 'ボルト', 'tx-s')}
      ${T(160, 152, 'ひとの なまえが たんいに', 'tx')}`,
  };

  F['bw-alkali'] = {
    alt: 'アルカリは アラビアごで「はい」。アルは「その」、カリが はい。むかし アラビアの ひとは しょくぶつの はいを アルカリと よんだ',
    box: '0 0 320 180',
    svg: `
      <path class="gray" d="M60 130q40 -60 80 0Z"/><path class="ln thin" d="M60 130q40 -60 80 0Z"/>
      <path class="green" d="M100 96q-10 -30 6 -50q6 24 -6 50Z" opacity=".6"/>
      ${T(100, 156, 'しょくぶつの はい', 'tx-s')}
      ${T(240, 70, 'アル＋カリ', 'tx-b')}${T(240, 96, 'その＋はい', 'tx')}`,
  };

  F['bw-mangan'] = {
    alt: 'マンガンは ドイツごの マンガンから。1808ねん、マグネシウムと まちがえない ように つけられた。もとは「くろい マグネシア」と よばれた こうせき',
    box: '0 0 320 180',
    svg: `
      <path class="coal" d="M50 120l20 -50l40 -10l30 30l-10 40l-50 10Z"/>
      ${T(95, 160, 'くろい マグネシア', 'tx-s')}
      ${T(230, 66, 'マンガン', 'tx-b')}${T(230, 92, '1808ねん', 'tx-s')}
      ${T(230, 124, 'マグネシウムと', 'tx-s')}${T(230, 140, 'まちがえない', 'tx-s')}`,
  };

  F['bw-look'] = {
    alt: 'パッケージで「たんさんがた」の じと、えいごの battery や AA の じを さがす。1ぽんだけでも battery と かいて あるかな',
    box: '0 0 320 200',
    svg: `
      ${R(60, 16, 200, 160, 'white', 10)}<circle class="ln thin" cx="160" cy="28" r="4"/>
      ${T(160, 56, 'たん3がた', 'tx-b')}
      ${cell(160, 74, 24, 60, 'green')}
      ${T(160, 160, 'battery・AA', 'tx')}
      <rect x="96" y="36" width="128" height="28" rx="6" style="fill:none;stroke:#c9634e;stroke-width:2"/>
      <rect x="104" y="142" width="112" height="26" rx="6" style="fill:none;stroke:#c9634e;stroke-width:2"/>
      ${T(160, 194, '1ぽんでも battery？', 'tx-s')}`,
  };
})();
