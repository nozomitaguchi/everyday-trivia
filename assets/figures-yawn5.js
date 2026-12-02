// あくび（5）: あくびの ことば（trivia/yawn-words.md）。
// あくぶ → しんせんじきょう → まくらのそうし → 欠の かたち → 欠と缺 → 欠の つく じ → 欠伸 → いいまわし → yawn → oscitation → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, face, person, fua } = window.AHA_YAWN;
  const L = (d, c = 'ln thin') => `<path class="${c}" d="${d}"/>`;
  const card = (x, y, w, h, c = 'white') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const big = (x, y, s, size = 54) => `<text class="tx" x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px">${s}</text>`;
  const scroll = (x, y, w, h) => `<rect class="pale" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>
    <rect class="brown" x="${x - 6}" y="${y - 4}" width="8" height="${h + 8}" rx="3"/><rect class="brown" x="${x + w - 2}" y="${y - 4}" width="8" height="${h + 8}" rx="3"/>`;
  // person opening mouth, side, stick style for the 欠 picture
  const kenPerson = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="pale" cx="0" cy="-40" r="14"/><circle class="ln thin" cx="0" cy="-40" r="14"/>
    <path class="red" d="M10-42l12-8v16Z"/><path class="ln thin" d="M10-42l12-8v16Z"/>
    <path class="ln" d="M0-26v34M0 8l-14 28M0 8l14 28M0-16l-16 14" style="stroke-width:4"/></g>`;

  F['yawn-words'] = {
    alt: '「あくび」は むかしの「あくぶ」から。かんじの「欠」は、ひとが くちを あけて いる かたち',
    box: '0 0 320 186',
    svg: `
      ${kenPerson(70, 110, 1.3)}
      ${[0, 1, 2].map(i => `<path class="ln s-blue" d="M${108 + i * 10} ${50 - i * 6}q8 ${8 + i * 4} 0 ${16 + i * 8}" style="stroke-width:2;fill:none"/>`).join('')}
      ${A('M150 80h30')}
      ${card(196, 30, 100, 100)}${big(246, 102, '欠', 64)}
      ${T(160, 180, 'くちを あけた ひとの かたち', 'tx-s')}`,
  };

  F['yk-akubu'] = {
    alt: 'うごきの ことば「あくぶ（あくびを する）」が さきに あって、それが「あくび」と いう なまえに なった',
    box: '0 0 320 160',
    svg: `
      ${card(16, 40, 120, 64, 'yellow')}${T(76, 70, 'あくぶ', 'tx-k')}${T(76, 90, '（あくびを する）', 'tx-k')}
      ${A('M146 72h28')}
      ${card(184, 40, 120, 64, 'orange')}${T(244, 80, 'あくび', 'tx-k')}
      ${T(76, 130, 'うごきの ことば', 'tx-s')}${T(244, 130, 'なまえ', 'tx-s')}`,
  };

  F['yk-shinsen'] = {
    alt: '898〜901ねんごろの かんじの じしょ『しんせんじきょう』に、かんじの おとを かりて「あ・く・ひ・す（あくびす）」と かいて ある',
    box: '0 0 320 196',
    svg: `
      ${scroll(30, 24, 110, 140)}
      ${['阿', '久', '比', '須'].map((c, i) => `${big(85, 60 + i * 32, c, 28)}${T(122, 56 + i * 32, ['あ', 'く', 'ひ', 'す'][i], 'tx-s')}`).join('')}
      ${T(230, 60, 'しんせんじきょう', 'tx')}${T(230, 82, '898〜901ねんごろ', 'tx-s')}
      ${T(230, 124, 'かんじの おとを', 'tx-s')}${T(230, 142, 'かりて かく', 'tx-s')}
      ${T(160, 188, '「あくびす」＝ あくびを する', 'tx-s')}`,
  };

  F['yk-makura'] = {
    alt: '10せいきの おわりの『まくらのそうし』にも「あくび」が でて くる。1000ねん いじょう まえの ひとも ねむい とき あくびを した',
    box: '0 0 320 186',
    svg: `
      <g transform="translate(90 70)">
        <path class="purple" d="M-40 20c0-30 18-44 40-44s40 14 40 44l10 70h-100Z"/><path class="ln thin" d="M-40 20c0-30 18-44 40-44s40 14 40 44l10 70h-100Z"/>
        <path class="coal" d="M-22-26c-10 30-12 70-16 110h12c2-40 4-80 10-108Z"/><path class="coal" d="M22-26c10 30 12 70 16 110h-12c-2-40-4-80-10-108Z"/>
        ${face(0, -20, 1, { mouth: 'yawn', hair: 'coal' })}</g>
      ${fua(150, 30, 'ふぁ〜あ')}
      ${T(236, 60, 'まくらのそうし', 'tx')}${T(236, 82, '10せいきの おわり', 'tx-s')}
      ${T(236, 124, '1000ねん いじょう', 'tx-s')}${T(236, 142, 'まえの あくび', 'tx-s')}`,
  };

  F['yk-kanji'] = {
    alt: '「欠」は ひとが くちを あいて たつ かたち。いきが ひとの うえから でて いく かたちを かたどった、と ふるい じしょは せつめい する',
    box: '0 0 320 204',
    svg: `
      ${kenPerson(70, 120, 1.4)}
      ${[0, 1, 2].map(i => `<path class="ln s-blue" d="M${112 + i * 10} ${48 - i * 6}q8 ${8 + i * 4} 0 ${16 + i * 8}" style="stroke-width:2;fill:none"/>`).join('')}
      ${T(118, 24, 'いき', 'tx-s')}
      ${A('M156 90h26')}
      ${card(194, 30, 110, 110)}${big(249, 108, '欠', 70)}
      ${T(160, 198, 'くちを あけて いきを はく', 'tx-s')}`,
  };

  F['yk-ketsu'] = {
    alt: '「欠（けん）」は あくび、「缺（けつ）」は かける。もとは べつの じ。いまは「缺」の かわりに「欠」を つかう',
    box: '0 0 320 196',
    svg: `
      ${card(20, 24, 110, 100)}${big(75, 92, '欠')}${T(75, 144, 'けん：あくび', 'tx-s')}
      ${card(190, 24, 110, 100)}${big(245, 92, '缺')}${T(245, 144, 'けつ：かける', 'tx-s')}
      ${T(160, 80, 'べつの じ', 'tx-s')}
      ${A('M190 168h-96')}${T(160, 188, 'いまは「欠」が かわりに', 'tx-s')}`,
  };

  F['yk-radical'] = {
    alt: '「欠」が みぎに つく じ（歌・欧・欲・歓）は、おおくが くちの うごきと かんけいが ある。この みぎの ぶぶんを「あくび」と よぶ',
    box: '0 0 320 186',
    svg: `
      ${['歌', '欧', '欲', '歓'].map((c, i) => `${card(14 + i * 76, 24, 64, 64)}${big(46 + i * 76, 74, c, 44)}<rect class="orange" x="${48 + i * 76}" y="30" width="28" height="52" rx="4" style="opacity:0.3"/>`).join('')}
      ${T(160, 116, 'みぎがわの「欠」＝「あくび」', 'tx')}
      ${T(160, 146, 'くちの うごきに かんけいする じが おおい', 'tx-s')}
      ${T(160, 172, 'うたう（歌）のも くちを あける', 'tx-s')}`,
  };

  F['yk-nobi'] = {
    alt: '「欠伸（けんしん）」は あくびと せのび。1241ねんの しゃほんが のこる『みょうぎしょう』には「欠伸 アクビノビス」と ある',
    box: '0 0 320 196',
    svg: `
      ${person(70, 60, 0.95, { mouth: 'yawn', arms: 'up', shirt: 'blue', hair: 'coal' })}
      ${card(150, 26, 70, 70)}${big(185, 78, '欠', 46)}${card(236, 26, 70, 70)}${big(271, 78, '伸', 46)}
      ${T(185, 116, 'あくび', 'tx-s')}${T(271, 116, 'のび', 'tx-s')}
      ${T(228, 152, 'アクビノビス', 'tx')}${T(228, 172, '（1241ねんの しゃほん）', 'tx-s')}`,
  };

  F['yk-phrases'] = {
    alt: '「なまあくび」は じゅうぶんに でない ちいさな あくび。「あくびを かみころす」は でそうな あくびを くちを とじて がまんする こと',
    box: '0 0 320 186',
    svg: `
      ${face(70, 66, 1.5, { mouth: 'o' })}${T(70, 128, 'なまあくび', 'tx')}${T(70, 148, 'ちいさい あくび', 'tx-s')}
      <g transform="translate(240 66) scale(1.5)">
        <circle class="pale" cx="0" cy="0" r="20"/><circle class="ln thin" cx="0" cy="0" r="20"/>
        <path class="brown" d="M-20 0c-2-16 8-26 20-26s22 10 20 26c-5-9-11-13-20-13s-15 4-20 13Z"/>
        <circle class="coal" cx="-7" cy="-2" r="2" style="stroke:none"/><circle class="coal" cx="7" cy="-2" r="2" style="stroke:none"/>
        <path class="ln thin" d="M-6 10q6-3 12 0"/><path class="ln thin" d="M-14 8q-2 4 0 6M14 8q2 4 0 6"/></g>
      ${T(240, 128, 'あくびを かみころす', 'tx')}${T(240, 148, 'くちを とじて がまん', 'tx-s')}`,
  };

  F['yk-yawn'] = {
    alt: 'えいごの yawn（ヨーン：あくび）は「くちを おおきく あける」と いう ふるい ねっこの ことば。おなじ なかまに gape（ぽかんと あける）、gap（すきま）、chasm（だいちの さけめ）が ある',
    box: '0 0 320 210',
    svg: `
      ${card(110, 14, 100, 40, 'yellow')}${T(160, 34, 'くちを', 'tx-k')}${T(160, 49, 'おおきく あける', 'tx-k')}
      ${['M160 54L50 92', 'M160 54L125 92', 'M160 54L195 92', 'M160 54L270 92'].map(d => L(d)).join('')}
      ${[['yawn', 'あくび'], ['gape', 'ぽかん'], ['gap', 'すきま'], ['chasm', 'さけめ']].map(([w, j], i) => `${card(18 + i * 72, 92, 64, 50)}${T(50 + i * 72, 114, w, 'tx')}${T(50 + i * 72, 132, j, 'tx-s')}`).join('')}
      <path class="brown" d="M220 190l20-24 10 10 10-22 10 18 20-14 10 32Z"/><path class="ln thin" d="M220 190l20-24 10 10 10-22 10 18 20-14 10 32Z"/>
      ${face(80, 176, 0.7, { mouth: 'yawn' })}
      ${T(160, 186, 'どちらも ひらく', 'tx-s')}`,
  };

  F['yk-latin'] = {
    alt: 'がくしゃの ことばでは あくびを oscitation（オシテーション）とも いう。ラテンごの os（くち）と citare（うごかす）を あわせた oscitare（あくびを する）から',
    box: '0 0 320 180',
    svg: `
      ${card(14, 30, 100, 60, 'blue')}${T(64, 56, 'os', 'tx-w')}${T(64, 76, 'くち', 'tx-w')}
      ${T(132, 66, '＋', 'tx-b')}
      ${card(150, 30, 100, 60, 'green')}${T(200, 56, 'citare', 'tx-w')}${T(200, 76, 'うごかす', 'tx-w')}
      ${face(286, 60, 0.9, { mouth: 'yawn' })}
      ${A('M160 100v20')}
      ${T(160, 142, 'oscitare（あくびを する）', 'tx')}
      ${T(160, 168, '→ oscitation（オシテーション）', 'tx-s')}`,
  };

  F['yk-look-radical'] = {
    alt: 'かんじの じてんや きょうかしょで、みぎに「欠」が つく じを さがす。どの じが くちを あける うごきと つながって いるか、よそう してから しらべる',
    box: '0 0 320 180',
    svg: `
      <rect class="green" x="20" y="24" width="160" height="120" rx="6"/><rect class="ln thin" x="20" y="24" width="160" height="120" rx="6"/>
      <rect class="white" x="30" y="34" width="140" height="100" rx="3"/>
      ${big(70, 100, '歌', 40)}${big(130, 100, '歓', 40)}
      <circle class="ln s-red" cx="232" cy="80" r="34" style="fill:none;stroke-width:3"/>${L('M256 104l30 30', 'ln s-red')}
      ${big(232, 96, '欠', 40)}
      ${T(160, 172, 'みぎに「欠」が ある じを さがそう', 'tx-s')}`,
  };

  F['yk-look'] = {
    alt: '「欠席」の「欠」と「欠伸（あくび）」の「欠」は おなじ かたち。もとは べつの じだった ことを おもいだす',
    box: '0 0 320 170',
    svg: `
      ${card(20, 24, 120, 80)}${big(80, 80, '欠席', 40)}${T(80, 128, 'かける', 'tx-s')}
      ${card(180, 24, 120, 80)}${big(240, 80, '欠伸', 40)}${T(240, 128, 'あくび', 'tx-s')}
      ${T(160, 70, '＝？', 'tx')}
      ${T(160, 160, 'かたちは おなじ、もとは べつ', 'tx')}`,
  };
})();
