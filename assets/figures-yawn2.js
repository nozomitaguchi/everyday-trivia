// あくび（2）: あくびとは何か（trivia/yawn-basics.md）。
// 3つの段 → 6びょう → のどが ひろがる → め・なみだ → しんぞう → のび → さいごまで → はを かむ → はなだけ → いつ → たいくつ → どうぶつ → ジュゴン → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const Y = window.AHA_YAWN;
  const { T, A, face, person, dog, heart, bar, tv, fua } = Y;
  const L = (d, c = 'ln thin') => `<path class="${c}" d="${d}"/>`;

  // side view of a head with open mouth and throat. open: 0..1
  const side = (x, y, s = 1, open = 1, throat = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="pale" d="M-34-40c10-26 52-30 66-4 6 12 6 22 2 30l8 14-8 4c2 8-2 14-10 14v${16 + open * 10}c0 10-10 14-24 12l-6 30h-36l6-40c-12-12-12-46 2-60Z"/>
    <path class="ln thin" d="M-34-40c10-26 52-30 66-4 6 12 6 22 2 30l8 14-8 4c2 8-2 14-10 14v${16 + open * 10}c0 10-10 14-24 12l-6 30h-36l6-40c-12-12-12-46 2-60Z"/>
    <path class="brown" d="M-36-38c8-30 56-36 70-6-14-8-30-10-44-4-10 4-18 10-26 10Z"/>
    <path class="red" d="M34 4c-10 0-18 2-22 8v${4 + open * 12}c4 4 12 6 20 6Z"/>
    <path class="pink" d="M10 12c-4 10-6 ${20 + throat * 10}-2 ${34 + throat * 6}c6-2 ${8 + throat * 6}-8 ${10 + throat * 6}-20 0-10-4-16-8-20Z"/>
    <circle class="coal" cx="20" cy="-18" r="2" style="stroke:none"/></g>`;

  F['yawn-basics'] = {
    alt: 'あくびは、くちを おおきく あけて ながく すい、すこし とまって、みじかく はく。1かい やく 6びょう',
    box: '0 0 320 170',
    svg: `
      ${person(90, 60, 1.05, { mouth: 'yawn', arms: 'up', shirt: 'green', hair: 'coal' })}${fua(90, 18, 'ふぁ〜あ', 'tx')}
      ${T(230, 60, 'ながく すって', 'tx-s')}${T(230, 82, 'すこし とまって', 'tx-s')}${T(230, 104, 'みじかく はく', 'tx-s')}
      ${T(230, 140, 'やく 6びょう', 'tx-b')}`,
  };

  F['yb-phases'] = {
    alt: 'あくびの 3つの だん。くちを あけながら ながく すう、いちばん おおきく あけて すこし とまる、みじかく はく',
    box: '0 0 320 196',
    svg: `
      ${face(55, 54, 1.05, { mouth: 'mid' })}${face(160, 54, 1.05, { mouth: 'yawn' })}${face(265, 54, 1.05, { mouth: 'o' })}
      ${A('M88 54h38')}${A('M193 54h38')}
      ${T(55, 98, '1', 'tx-b')}${T(160, 98, '2', 'tx-b')}${T(265, 98, '3', 'tx-b')}
      ${T(55, 120, 'ながく すう', 'tx-s')}${T(160, 120, 'すこし とまる', 'tx-s')}${T(265, 120, 'みじかく はく', 'tx-s')}
      <rect class="blue" x="18" y="140" width="150" height="14" rx="3"/><rect class="yellow" x="168" y="140" width="36" height="14" rx="3"/><rect class="orange" x="204" y="140" width="96" height="14" rx="3"/>
      ${T(160, 182, 'すう → とまる → はく', 'tx-s')}`,
  };

  F['yb-seconds'] = {
    alt: '1かいの あくびは へいきん やく 6びょう（4〜7びょう）。いっしゅんで おわる くしゃみより ずっと ながい',
    box: '0 0 320 170',
    svg: `
      ${T(16, 40, 'あくび', 'tx', 'start')}
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect class="orange" x="${88 + i * 36}" y="24" width="32" height="24" rx="4"/>${T(104 + i * 36, 41, i + 1, 'tx-k')}`).join('')}
      ${T(16, 96, 'くしゃみ', 'tx', 'start')}
      <rect class="blue" x="88" y="80" width="10" height="24" rx="3"/>
      ${T(108, 97, 'いっしゅん', 'tx-s', 'start')}
      ${L('M88 124h216')}${[0, 1, 2, 3, 4, 5, 6].map(i => L(`M${88 + i * 36} 120v8`)).join('')}
      ${T(196, 146, 'びょう', 'tx-s')}
      ${T(160, 166, 'へいきん やく 6びょう（4〜7びょう）', 'tx-s')}`,
  };

  F['yb-throat'] = {
    alt: 'あくびの とき、くちと はなの おくの「のどの おく」が、ふだんの 3〜4ばいの おおきさに ひろがる。0.5びょうごとの レントゲンで たしかめた',
    box: '0 0 320 200',
    svg: `
      ${face(80, 40, 0.9, { mouth: 'flat', eyes: 'open' })}${face(232, 40, 0.9, { mouth: 'yawn' })}
      <ellipse class="pink" cx="80" cy="118" rx="14" ry="18"/><ellipse class="ln thin" cx="80" cy="118" rx="14" ry="18"/>
      <ellipse class="pink" cx="232" cy="112" rx="40" ry="34"/><ellipse class="ln thin" cx="232" cy="112" rx="40" ry="34"/>
      ${A('M120 118h44')}
      ${T(80, 168, 'ふだん', 'tx')}${T(232, 176, 'あくび：3〜4ばい', 'tx')}
      ${T(160, 194, 'のどの おくの ひろさ', 'tx-s')}`,
  };

  F['yb-tears'] = {
    alt: 'あくびの とき、まぶたが ぎゅっと しまって、めが ふさがる。なみだが でる ことも ある',
    box: '0 0 320 180',
    svg: `
      <g transform="translate(110 80) scale(2.6)">
        <circle class="pale" cx="0" cy="0" r="20"/><circle class="ln thin" cx="0" cy="0" r="20"/>
        <path class="brown" d="M-20 0c-2-16 8-26 20-26s22 10 20 26c-5-9-11-13-20-13s-15 4-20 13Z"/>
        <path class="ln" d="M-12-2q5 4 9 0M3-2q5 4 9 0" style="stroke-width:1.2"/>
        <path class="blue" d="M-14 2q-2 5 0 7q2-2 0-7Z" style="stroke:none"/>
        <ellipse class="red" cx="0" cy="10" rx="6" ry="8"/><ellipse class="ln thin" cx="0" cy="10" rx="6" ry="8"/></g>
      ${T(250, 60, 'まぶたが', 'tx-s')}${T(250, 78, 'ぎゅっと', 'tx')}
      ${T(250, 120, 'なみだが', 'tx-s')}${T(250, 138, 'でる ことも', 'tx-s')}
      ${A('M212 74l-62 4')}${A('M212 128l-80 -12')}`,
  };

  F['yb-heart'] = {
    alt: 'あくびの ところで、しんぞうの うつ はやさ（しんぱくすう）が おおきく あがる',
    box: '0 0 320 180',
    svg: `
      ${L('M20 140h290')}${L('M20 40v100')}
      <path class="ln s-red" d="M20 110h70l6-12 6 22 6-10h20c20 0 30-50 50-56s30 20 40 40l6 6 6-12 6 18 6-8h60" style="stroke-width:2.4;fill:none"/>
      ${heart(36, 56, 1.1)}
      <rect class="orange" x="146" y="40" width="70" height="100" rx="4" style="opacity:0.3"/>
      ${T(181, 160, 'あくび', 'tx')}${T(60, 160, 'まえ', 'tx-s')}${T(275, 160, 'あと', 'tx-s')}
      ${T(196, 32, 'はやく なる', 'tx-s')}`,
  };

  F['yb-stretch'] = {
    alt: '64にんが 1しゅうかん きろくした。のびの 100かいの うち 47かいは あくびつき。あくびの 100かいの うち のびつきは 11かいだけ',
    box: '0 0 320 196',
    svg: `
      ${person(70, 52, 0.9, { mouth: 'yawn', arms: 'up', shirt: 'blue', hair: 'coal' })}
      ${T(70, 140, 'のび 100かいの うち', 'tx-s')}${T(70, 162, '47かい', 'tx-b')}${T(70, 182, 'あくびつき', 'tx-s')}
      ${person(240, 52, 0.9, { mouth: 'yawn', shirt: 'pink', tail: true })}
      ${T(240, 140, 'あくび 100かいの うち', 'tx-s')}${T(240, 162, '11かい', 'tx-b')}${T(240, 182, 'のびつき', 'tx-s')}`,
  };

  F['yb-complete'] = {
    alt: 'あくびは いちど はじまると、からだの かんかくに ほとんど じゃまされずに さいごまで すすむ。はんぶんだけの あくびは ほとんど ない',
    box: '0 0 320 170',
    svg: `
      ${face(40, 60, 0.8, { mouth: 'flat', eyes: 'open' })}${face(100, 60, 0.8, { mouth: 'mid' })}${face(160, 60, 0.8, { mouth: 'yawn' })}${face(220, 60, 0.8, { mouth: 'mid' })}${face(280, 60, 0.8, { mouth: 'flat' })}
      ${A('M30 100h260')}
      ${T(40, 124, 'はじまり', 'tx-s')}${T(280, 124, 'おわり', 'tx-s')}
      ${T(160, 156, 'とちゅうで とまらない', 'tx')}`,
  };

  F['yb-clench'] = {
    alt: 'はを くいしばって あくびを すると、あくびは でるが、あごが のびず、「すっきり しない」と こたえた',
    box: '0 0 320 180',
    svg: `
      ${face(80, 70, 1.5, { mouth: 'yawn' })}${T(80, 140, 'あごを あける', 'tx-s')}${T(80, 162, 'すっきり', 'tx')}
      <g transform="translate(240 70) scale(1.5)">
        <circle class="pale" cx="0" cy="0" r="20"/><circle class="ln thin" cx="0" cy="0" r="20"/>
        <path class="brown" d="M-20 0c-2-16 8-26 20-26s22 10 20 26c-5-9-11-13-20-13s-15 4-20 13Z"/>
        <path class="ln thin" d="M-11-2q4 3 8 0M3-2q4 3 8 0"/>
        <rect class="white" x="-8" y="6" width="16" height="7" rx="1.5"/><path class="ln thin" d="M-8 9.5h16M-4 6v7M0 6v7M4 6v7"/><rect class="ln thin" x="-8" y="6" width="16" height="7" rx="1.5"/></g>
      ${T(240, 140, 'はを くいしばる', 'tx-s')}${T(240, 162, 'すっきり しない', 'tx')}`,
  };

  F['yb-nose'] = {
    alt: 'くちを とじて はなだけで あくびを しようと しても、おおくの ひとは「できない」と こたえる',
    box: '0 0 320 170',
    svg: `
      ${face(90, 66, 1.5, { mouth: 'flat', eyes: 'closed' })}
      ${A('M140 50c-20 0-30 6-36 14')}${T(176, 46, 'はなだけ？', 'tx-s')}
      ${T(90, 130, 'くちを とじる', 'tx-s')}
      ${T(240, 80, 'できない', 'tx-b')}${T(240, 104, 'と こたえる ひとが', 'tx-s')}${T(240, 122, 'おおい', 'tx-s')}
      ${T(160, 160, 'くちから すうのも だいじ', 'tx-s')}`,
  };

  F['yb-clock'] = {
    alt: '1にちの うちで あくびが いちばん おおいのは、ねむる まえの 1じかんと、おきた あと。やまが 2つ ある',
    box: '0 0 320 190',
    svg: `
      ${L('M20 140h290')}
      <path class="orange" d="M20 140c20 0 24-80 44-80s20 70 40 74h120c20-4 22-90 40-90s20 80 40 96Z" style="opacity:0.85"/>
      <path class="ln thin" d="M20 140c20 0 24-80 44-80s20 70 40 74h120c20-4 22-90 40-90s20 80 40 96" style="fill:none"/>
      <circle class="yellow" cx="64" cy="34" r="12"/><circle class="ln thin" cx="64" cy="34" r="12"/>
      <path class="blue" d="M268 22a12 12 0 1 0 12 18a10 10 0 0 1-12-18Z"/>
      ${T(64, 160, 'おきた あと', 'tx-s')}${T(264, 160, 'ねる まえ', 'tx-s')}
      ${T(160, 182, '64にんが 1しゅうかん きろく', 'tx-s')}`,
  };

  F['yb-bored'] = {
    alt: 'おとの ない いろの おびの がめんを みた ひとは へいきん 5.78かい、おんがくの ビデオを みた ひとは 3.41かい あくびを した',
    box: '0 0 320 214',
    svg: `
      ${tv(24, 14, 112, 80, ['#e5b844', '#6a98bd', '#2e8a63', '#e3aab2', '#c9634e', '#8f83bf'].map((c, i) => `<rect x="${29 + i * 17}" y="19" width="17" height="70" style="fill:${c}"/>`).join(''))}
      ${tv(184, 14, 112, 80, `<circle class="pink" cx="240" cy="50" r="16"/><path class="ln thin" d="M262 30v26a6 6 0 1 1-4-6V30Z"/>`)}
      ${T(80, 122, 'いろの おび（おと なし）', 'tx-s')}${T(240, 122, 'おんがくの ビデオ', 'tx-s')}
      ${bar(80, 194, 34, 40, 'orange')}${T(80, 146, '5.78かい', 'tx')}
      ${bar(240, 194, 34, 24, 'blue')}${T(240, 162, '3.41かい', 'tx')}
      ${L('M20 194h280')}
      ${T(160, 210, 'たいくつだと あくびが ふえる', 'tx-s')}`,
  };

  const fish = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="blue" d="M-24 0c10-14 30-14 40 0-10 14-30 14-40 0ZM-24 0l-12-10v20Z"/><path class="ln thin" d="M-24 0c10-14 30-14 40 0-10 14-30 14-40 0ZM-24 0l-12-10v20Z"/><path class="red" d="M16 0l-8-5v10Z"/><circle class="coal" cx="6" cy="-4" r="1.6" style="stroke:none"/></g>`;
  const frog = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse class="green" cx="0" cy="4" rx="20" ry="13"/><ellipse class="ln thin" cx="0" cy="4" rx="20" ry="13"/><circle class="green" cx="-9" cy="-8" r="6"/><circle class="green" cx="9" cy="-8" r="6"/><circle class="coal" cx="-9" cy="-8" r="2" style="stroke:none"/><circle class="coal" cx="9" cy="-8" r="2" style="stroke:none"/><ellipse class="red" cx="0" cy="6" rx="10" ry="4"/></g>`;
  const lizard = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="orange" d="M-30 6q10-12 30-8 14 2 22-2 4 6-2 10-10 4-20 4-20 2-30-4Z"/><path class="ln thin" d="M-30 6q10-12 30-8 14 2 22-2 4 6-2 10-10 4-20 4-20 2-30-4Z"/><path class="red" d="M14 2l10-8 2 10Z"/><circle class="coal" cx="12" cy="-4" r="1.5" style="stroke:none"/></g>`;
  const bird = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse class="yellow" cx="0" cy="4" rx="16" ry="13"/><ellipse class="ln thin" cx="0" cy="4" rx="16" ry="13"/><circle class="yellow" cx="10" cy="-10" r="9"/><circle class="ln thin" cx="10" cy="-10" r="9"/><path class="orange" d="M17-12l12-4-10 0ZM17-8l12 6-12-2Z"/><circle class="coal" cx="12" cy="-13" r="1.6" style="stroke:none"/></g>`;
  F['yb-animals'] = {
    alt: 'あくびは、せぼねの ある どうぶつの 5つの なかま（さかな・りょうせいるい・はちゅうるい・とり・ほにゅうるい）すべてで みられる',
    box: '0 0 320 150',
    svg: `
      ${fish(34, 60, 0.9)}${frog(96, 60)}${lizard(160, 62)}${bird(222, 60)}${dog(278, 64, 0.55, true)}
      ${T(34, 100, 'さかな', 'tx-s')}${T(96, 100, 'かえる', 'tx-s')}${T(160, 100, 'とかげ', 'tx-s')}${T(222, 100, 'とり', 'tx-s')}${T(288, 100, 'いぬ', 'tx-s')}
      ${T(160, 136, '5つの なかま ぜんぶで みられる', 'tx')}`,
  };

  F['yb-dugong'] = {
    alt: 'すいぞくかんの ジュゴンを やく 20じかん みて、みずの なかで あくびのような うごきを 14かい みつけた。いきを すわなくても あくびは できる',
    box: '0 0 320 180',
    svg: `
      <rect class="glass" x="10" y="14" width="300" height="130" rx="10"/><rect class="ln thin" x="10" y="14" width="300" height="130" rx="10"/>
      <g transform="translate(150 84)">
        <path class="gray" d="M-80 0c10-24 70-30 110-18 20 6 30 10 34 18-4 14-30 24-60 24-40 0-74-6-84-24Z"/>
        <path class="ln thin" d="M-80 0c10-24 70-30 110-18 20 6 30 10 34 18-4 14-30 24-60 24-40 0-74-6-84-24Z"/>
        <path class="gray" d="M-80 0l-24-16 6 16-6 16Z"/><path class="ln thin" d="M-80 0l-24-16 6 16-6 16Z"/>
        <path class="ln thin" d="M14 -4q4 3 8 0"/>
        <path class="red" d="M58 6c6 2 10 8 8 14-6 2-14-2-16-8Z"/><path class="ln thin" d="M58 6c6 2 10 8 8 14-6 2-14-2-16-8Z"/></g>
      ${[0, 1, 2].map(i => `<circle class="white" cx="${250 + i * 8}" cy="${50 - i * 12}" r="${3 + i}"/>`).join('')}
      ${T(160, 164, 'みずの なかで 14かい（20じかんで）', 'tx-s')}`,
  };

  F['yb-look'] = {
    alt: 'あさ おきた ときや ねる まえに、かぞくの あくびを みる。めが ぎゅっと しまるか、なみだが でるか、のびも するか。はじまりから おわりまで かぞえて 6くらいか',
    box: '0 0 320 196',
    svg: `
      <rect class="pale" x="12" y="110" width="150" height="30" rx="6"/><rect class="ln thin" x="12" y="110" width="150" height="30" rx="6"/>
      ${person(84, 54, 0.85, { mouth: 'yawn', arms: 'up', shirt: 'purple', hair: 'coal' })}
      <circle class="ln s-red" cx="84" cy="50" r="26" style="fill:none;stroke-width:2"/>
      ${T(240, 50, 'め・なみだ・のび', 'tx-s')}
      ${[1, 2, 3, 4, 5, 6].map((n, i) => `<circle class="yellow" cx="${196 + (i % 3) * 32}" cy="${84 + Math.floor(i / 3) * 34}" r="13"/>${T(196 + (i % 3) * 32, 89 + Math.floor(i / 3) * 34, n, 'tx-k')}`).join('')}
      ${T(160, 172, 'はじまりから おわりまで かぞえる', 'tx-s')}
      ${T(160, 190, '6くらいに なるかな？', 'tx')}`,
  };
})();
