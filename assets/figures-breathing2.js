// いき（きほん brb-・はいほう bra-・れきし brh-）の絵。部品は figures-kit2.js。（いきを とめる はなしは figures-mouth-breath.js）
// 色の約束：はい＝ピンク、おうかくまく＝あかちゃ、さんそ＝あお、にさんかたんそ＝はいいろ、ち＝あか。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, flow, clock, ok, ng, bar } = window.AHA_KIT2;
  const LUNG = '#e8a3ac', DIA = '#b0644f', O2 = '#6a98bd', CO2 = '#9a9a9a', BLOOD = '#c9634e';
  // はい（まえから）。big=true で ふくらんだ はい、おうかくまくは さがる
  const lungs = (x, y, s = 1, big = false) => {
    const k = big ? 1.12 : 1, dy = big ? 16 : 0;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -70V-30M0 -30Q-10 -20 -22 -14M0 -30Q10 -20 22 -14" style="fill:none;stroke:#c9a39a;stroke-width:6;stroke-linecap:round"/>
      <g transform="scale(${k})"><path d="M-8 -30Q-60 -40 -64 20Q-66 50 -40 52Q-14 54 -10 30Z" style="fill:${LUNG}"/><path d="M8 -30Q60 -40 64 20Q66 50 40 52Q14 54 10 30Z" style="fill:${LUNG}"/></g>
      <path d="M-76 ${58 + dy}Q0 ${(big ? 64 : 30) + dy} 76 ${58 + dy}" style="fill:none;stroke:${DIA};stroke-width:6;stroke-linecap:round"/></g>`;
  };
  const dotO = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${O2}"/>`;
  const dotC = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${CO2}"/>`;
  const sac = (x, y, r = 40) => `<g transform="translate(${x} ${y})"><path d="M0 ${-r - 40}V${-r}" style="stroke:#c9a39a;stroke-width:8"/><circle r="${r}" style="fill:${LUNG}"/><path d="M${-r - 6} 10Q0 ${r + 20} ${r + 6} 10" style="fill:none;stroke:${BLOOD};stroke-width:6"/></g>`;
  // ギニアピッグ
  const pig = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="22" ry="14" style="fill:#c99a6a"/><circle cx="16" cy="-6" r="9" style="fill:#c99a6a"/><circle cx="19" cy="-8" r="1.6" class="coal"/><ellipse cx="-8" cy="-6" rx="8" ry="6" style="fill:#f4efe6"/></g>`;

  // ---------- きほん ----------
  F['breathing-basics'] = {
    alt: 'いきを すうと、はなや くちから はいった くうきが はいへ いく。さんそを とりいれて、にさんかたんそを はきだす',
    svg: `${lungs(110, 96, 1)}${A('M200 70H160')}${dotO(220, 70)}${T(248, 75, 'さんそ', 'tx-s', 'start')}${A('M160 120H200')}${dotC(220, 120)}${T(248, 125, 'にさんか', 'tx-s', 'start')}${T(248, 141, 'たんそ', 'tx-s', 'start')}`,
  };
  F['brb-path'] = {
    alt: 'くうきの みち：はな・くち → きかん → きかんし → はい',
    svg: `${flow(['はな', 'きかん', 'えだ', 'はい'], 90, 50, 74, 28, ['#f3d9c2', '#e8d5cf', '#e8d5cf', LUNG])}${sub('くうきの とおりみち', 180)}`,
  };
  F['brb-diaphragm'] = {
    alt: 'いきを すう ときは、はいの したの おうかくまくが さがって、むねが ひろがり、くうきが はいる',
    svg: `${lungs(80, 90, 0.8)}${T(80, 180, 'はく', 'tx-s')}${lungs(240, 84, 0.8, true)}${T(240, 180, 'すう', 'tx-s')}${A('M240 150v14')}${T(160, 40, 'おうかくまく', 'tx-s')}`,
  };
  F['brb-rate'] = {
    alt: 'しずかに して いる ときの いきの かず（1ぷんかん）。3〜6さい 20〜25かい、6〜12さい 14〜22かい、おとな 12〜20かい',
    svg: `${bar(110, 50, 25 * 6, 24, C.blue, '3〜6さい', '20〜25')}${bar(110, 90, 22 * 6, 24, C.blue, '6〜12さい', '14〜22')}${bar(110, 130, 20 * 6, 24, C.blue, 'おとな', '12〜20')}${sub('1ぷんかんの いきの かず', 186)}`,
  };
  F['brb-look'] = {
    alt: 'みてみよう。おなかに てを あてて、いきを すうと ふくらむか たしかめる',
    svg: `${kid(120, 40, 1.3, { mouth: 'o' })}<ellipse cx="120" cy="118" rx="12" ry="8" style="fill:${C.skin}"/>${T(230, 110, 'ふくらむ？')}${sub('おなかに てを あてて みよう', 192)}`,
  };

  // ---------- はいほう ----------
  F['breathing-alveoli'] = {
    alt: 'はいの おくには、ぶどうの ような ちいさな ふくろ「はいほう」が やく 1おく5000まんこ ある',
    svg: `${[[120, 70], [150, 60], [170, 85], [135, 100], [160, 115], [110, 110], [185, 110]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="18" style="fill:${LUNG};stroke:#fff;stroke-width:2"/>`).join('')}<path d="M150 20V50" style="stroke:#c9a39a;stroke-width:8"/>${T(250, 90, 'はいほう', 'tx-s')}${sub('ちいさな ふくろが たくさん', 180)}`,
  };
  F['bra-tree'] = {
    alt: 'きかんは えだわかれして どんどん ほそく なり、さきに はいほうが ついて いる',
    svg: `<path d="M160 20V70M160 70L110 110M160 70L210 110M110 110L85 150M110 110L130 150M210 110L190 150M210 110L235 150" style="fill:none;stroke:#c9a39a;stroke-width:6;stroke-linecap:round"/>${[85, 130, 190, 235].map(a => `<circle cx="${a}" cy="158" r="10" style="fill:${LUNG}"/>`).join('')}${sub('きの えだの ように わかれる', 192)}`,
  };
  F['bra-swap'] = {
    alt: 'はいほうの まわりの ほそい けっかんで、さんそが ちに はいり、にさんかたんそが ちから でて いく',
    svg: `${sac(160, 96, 42)}${dotO(130, 90)}${A('M136 96L150 132')}${dotC(190, 130)}${A('M186 124L176 90')}${T(70, 80, 'さんそ', 'tx-s')}${T(250, 80, 'にさんか', 'tx-s')}${T(250, 96, 'たんそ', 'tx-s')}${sub('ちと いれかえる', 192)}`,
  };
  F['bra-red'] = {
    alt: 'ちの なかの せっけっきゅうが さんそを うけとって、からだじゅうに はこぶ',
    svg: `${[60, 130, 200].map(a => `<ellipse cx="${a}" cy="96" rx="22" ry="14" style="fill:${BLOOD}"/>${dotO(a + 10, 84, 6)}`).join('')}${A('M230 96H290')}${sub('せっけっきゅうが はこぶ', 180)}`,
  };
  F['bra-look'] = {
    alt: 'みてみよう。ふうせんを ふくらませて、はいの なかに どれだけ くうきが はいるか かんじる',
    svg: `${face(110, 100, 1.6, { mouth: 'o' })}<ellipse cx="200" cy="90" rx="44" ry="50" style="fill:${C.red}"/><path d="M146 102H156" style="stroke:${C.red};stroke-width:6"/>${sub('ふうせんを ふくらませて みよう', 192)}`,
  };

  // ---------- れきし ----------
  F['breathing-history'] = {
    alt: '1700ねんだいの おわり、フランスの ラボアジエは、いきは からだの なかで ゆっくり ものを もやす ような ことだと しめした',
    svg: `${adult(80, 40, 1)}<path d="M200 140Q190 110 210 90Q215 110 225 100Q240 120 230 140Z" style="fill:${C.orange}"/>${A('M150 100H185')}${T(250, 80, 'ゆっくり', 'tx-s')}${T(250, 98, 'もやす', 'tx-s')}`,
  };
  F['brh-oxygen'] = {
    alt: '1774ねんに イギリスの プリーストリーが さんそを とりだし、ラボアジエが「さんそ」と なまえを つけた',
    svg: `<path d="M110 50H150V120Q150 150 130 150Q110 150 110 120Z" style="fill:#e6eef0;stroke:${C.gray};stroke-width:2"/>${dotO(130, 110, 8)}${dotO(125, 130, 6)}${T(130, 180, '1774ねん', 'tx-s')}${T(230, 100, 'さんそ', 'tx')}`,
  };
  F['brh-pig'] = {
    alt: 'ラボアジエは、こおりで かこんだ いれものに モルモットを いれ、とけた こおりの りょうで、からだの あたたかさを はかった',
    svg: `${box(90, 40, 140, 120, '#dcecf5')}${box(120, 70, 80, 60, '#f7f3e8')}${pig(160, 104, 1)}${T(260, 60, 'こおり', 'tx-s')}${L('M244 56L226 64')}${sub('とけた こおりで はかる', 186)}`,
  };
  F['brh-fire'] = {
    alt: 'いきと ろうそくの ひは よく にて いる。どちらも さんそを つかい、にさんかたんそを だす',
    svg: `${face(80, 90, 1.6)}<rect x="210" y="96" width="20" height="60" rx="3" style="fill:#f4efe6;stroke:${C.gray}"/><path d="M220 70Q210 86 220 94Q230 86 220 70Z" style="fill:${C.orange}"/>${T(150, 70, '＝', 'tx')}${dotO(140, 110)}${dotC(160, 110)}${sub('どちらも さんそを つかう', 186)}`,
  };
  F['brh-look'] = {
    alt: 'みてみよう。さむい ひに いきを はいて、しろく なるか たしかめる',
    svg: `${face(110, 100, 1.6, { mouth: 'o' })}<path d="M150 104q20 -10 40 0t40 0" style="fill:none;stroke:#dfe4e8;stroke-width:10;stroke-linecap:round"/>${sub('さむい ひの いきを みて みよう', 186)}`,
  };
})();
