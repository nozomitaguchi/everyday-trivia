// あくび（3）: あくびは何のため？「のうを ひやす」せつ（trivia/yawn-brain-cooling.md）。
// かんがえ → はなで いき → おでこを ひやす → ラット → ツーソン → 5ふん → ウィーン → 20どまえご → くらべ → あくびの ながさ → とり → まだ きまらない → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, face, person, dog, bar, tv, fua } = window.AHA_YAWN;
  const L = (d, c = 'ln thin') => `<path class="${c}" d="${d}"/>`;
  const thermo = (x, y, lv, c = 'red', h = 70) => `<rect class="white" x="${x - 6}" y="${y}" width="12" height="${h}" rx="6"/><rect class="ln thin" x="${x - 6}" y="${y}" width="12" height="${h}" rx="6"/>
    <rect class="${c}" x="${x - 3}" y="${y + h - lv}" width="6" height="${lv}" rx="3" style="stroke:none"/><circle class="${c}" cx="${x}" cy="${y + h + 6}" r="9"/><circle class="ln thin" cx="${x}" cy="${y + h + 6}" r="9"/>`;
  const sun = (x, y, r = 14) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return L(`M${x + Math.cos(a) * (r + 4)} ${y + Math.sin(a) * (r + 4)}L${x + Math.cos(a) * (r + 10)} ${y + Math.sin(a) * (r + 10)}`, 'ln s-orange'); }).join('')}`;
  const snow = (x, y, r = 10) => `<g class="ln s-blue" style="stroke-width:2">${[0, 1, 2].map(i => { const a = i * Math.PI / 3; return `<path d="M${x - Math.cos(a) * r} ${y - Math.sin(a) * r}L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}"/>`; }).join('')}</g>`;
  const pack = (x, y, c) => `<rect class="${c}" x="${x - 18}" y="${y - 7}" width="36" height="14" rx="5"/><rect class="ln thin" x="${x - 18}" y="${y - 7}" width="36" height="14" rx="5"/>`;

  F['yawn-brain-cooling'] = {
    alt: 'あくびで すいこむ くうきで、あたま（のう）を ひやして いるのでは、と いう かんがえ',
    box: '0 0 320 170',
    svg: `
      ${person(100, 62, 1.05, { mouth: 'yawn', shirt: 'blue', hair: 'coal' })}
      ${A('M196 70h-56')}${A('M196 54h-50')}
      ${T(240, 48, 'すずしい', 'tx-s')}${T(240, 66, 'くうき', 'tx-s')}
      ${thermo(286, 30, 26, 'blue', 60)}
      ${T(100, 164, 'のうを ひやして いる？', 'tx')}`,
  };

  F['yc-idea'] = {
    alt: 'はなで いきを したり、おでこを ひやしたり すると のうの おんどが さがる。あくびが のうを ひやす ためなら、さきに ひやして おけば あくびは へるはず',
    box: '0 0 320 196',
    svg: `
      ${face(70, 60, 1.4, { mouth: 'flat', eyes: 'open' })}${pack(70, 34, 'blue')}
      ${T(70, 116, 'さきに ひやす', 'tx-s')}
      ${A('M120 60h60')}${T(150, 46, 'すると', 'tx-s')}
      ${face(250, 60, 1.4, { mouth: 'flat', eyes: 'open' })}
      ${T(250, 116, 'あくびは へる？', 'tx-s')}
      ${T(160, 160, 'あくびが のうを ひやす ためなら', 'tx-s')}${T(160, 180, 'あくびは へる はず', 'tx-s')}`,
  };

  F['yc-nose'] = {
    alt: 'あくびの ビデオを みながら、ふつうか くちで いきを した ひとは 100にんの うち 50にんが あくびを した。はなだけで いきを した ひとは だれも あくびを しなかった',
    box: '0 0 320 206',
    svg: `
      ${face(80, 50, 1.2, { mouth: 'mid' })}${T(80, 98, 'ふつう・くちで いき', 'tx-s')}
      ${face(240, 50, 1.2, { mouth: 'flat', eyes: 'open' })}${A('M268 26c-10 2-18 10-22 22')}${T(240, 98, 'はなだけで いき', 'tx-s')}
      ${bar(80, 186, 36, 60, 'orange')}${T(80, 118, '50にん', 'tx')}
      ${T(240, 178, '0にん', 'tx')}
      ${L('M20 186h280')}
      ${T(160, 202, '100にん あたり、あくびを した ひと', 'tx-s')}`,
  };

  F['yc-pack'] = {
    alt: 'おでこに つめたい パックを あてると あくびが すくなかった。あたたかい パックや、へやと おなじ おんどの パックでは ふつうに あくびを した',
    box: '0 0 320 186',
    svg: `
      ${[['blue', 'つめたい', 'flat', 'すくない'], ['red', 'あたたかい', 'yawn', 'ふつう'], ['gray', 'へやと おなじ', 'yawn', 'ふつう']].map(([c, l, m, r], i) => {
        const x = 55 + i * 105;
        return `${face(x, 74, 1.25, { mouth: m, eyes: m === 'flat' ? 'open' : undefined })}${pack(x, 50, c)}${T(x, 26, l, 'tx-s')}${T(x, 132, r, 'tx')}`;
      }).join('')}
      ${T(160, 172, 'おでこに あてる パック', 'tx-s')}`,
  };

  F['yc-rat'] = {
    alt: 'ラットの のうの おんどを はかると、あくびの まえに おんどが あがり、あくびの あとに へいきん 0.11ど さがって もとに もどった',
    box: '0 0 320 196',
    svg: `
      <g transform="translate(66 52)"><ellipse class="gray" cx="0" cy="8" rx="34" ry="18"/><ellipse class="ln thin" cx="0" cy="8" rx="34" ry="18"/>
        <circle class="gray" cx="30" cy="-6" r="14"/><circle class="ln thin" cx="30" cy="-6" r="14"/><circle class="pink" cx="24" cy="-20" r="6"/>
        <circle class="coal" cx="34" cy="-9" r="2" style="stroke:none"/><ellipse class="red" cx="42" cy="0" rx="4" ry="5"/>
        <path class="ln thin" d="M-34 10q-20 0-26 14" style="fill:none"/></g>
      ${T(66, 104, 'ラット', 'tx-s')}
      ${L('M128 150h180')}${L('M128 50v100')}
      <path class="ln s-red" d="M130 120c20 0 30-4 44-20s20-30 30-30 16 30 30 40 30 10 72 10" style="stroke-width:2.4;fill:none"/>
      ${L('M190 52v98', 'ln thin dash')}
      ${T(190, 44, 'あくび', 'tx-s')}
      ${T(160, 98, 'あがる', 'tx-s')}${T(270, 104, 'さがる', 'tx-s')}
      ${T(218, 170, 'のうの おんど', 'tx-s')}
      ${T(160, 192, 'あとで へいきん 0.11ど さがった', 'tx-s')}`,
  };

  F['yc-tucson'] = {
    alt: 'さばくの まち ツーソンで 160にんを しらべた。ふゆ（やく 22ど）は ほぼ はんぶんの ひとが あくびを したが、なつ（やく 37ど、たいおんくらい）は 4ぶんの1より すくなかった',
    box: '0 0 320 210',
    svg: `
      ${snow(80, 26)}${T(80, 58, 'ふゆ やく 22ど', 'tx-s')}
      ${sun(240, 28)}${T(240, 62, 'なつ やく 37ど', 'tx-s')}
      ${bar(80, 180, 40, 70, 'orange')}${T(80, 102, 'ほぼ はんぶん', 'tx')}
      ${bar(240, 180, 40, 32, 'blue')}${T(240, 118, '4ぶんの1 より', 'tx-s')}${T(240, 134, 'すくない', 'tx-s')}
      ${L('M20 180h280')}
      ${T(160, 202, 'アメリカ・ツーソン（さばくの まち）', 'tx-s')}`,
  };

  F['yc-five-min'] = {
    alt: 'なつの ツーソンでは、そとに でて さいしょの 5ふんは 100にんの うち 40にん ちかくが あくびを したが、そのあとは 10にんより すくなく なった',
    box: '0 0 320 196',
    svg: `
      ${sun(290, 26, 12)}
      ${bar(90, 160, 50, 64, 'orange')}${T(90, 84, '40にん ちかく', 'tx')}
      ${bar(220, 160, 50, 14, 'blue')}${T(220, 136, '10にん みまん', 'tx')}
      ${L('M20 160h280')}
      ${T(90, 180, 'さいしょの 5ふん', 'tx-s')}${T(220, 180, 'そのあと', 'tx-s')}
      ${T(160, 30, 'なつの そとで（100にん あたり）', 'tx-s')}`,
  };

  F['yc-vienna'] = {
    alt: 'さむい まち ウィーンでは はんたいに、ふゆ（1.4ど）は 100にんの うち やく 18にん、なつ（19.4ど）は やく 42にんで、ふゆの ほうが すくなかった',
    box: '0 0 320 210',
    svg: `
      ${snow(80, 26)}${T(80, 58, 'ふゆ 1.4ど', 'tx-s')}
      ${sun(240, 28)}${T(240, 62, 'なつ 19.4ど', 'tx-s')}
      ${bar(80, 180, 40, 28, 'blue')}${T(80, 142, 'やく 18にん', 'tx')}
      ${bar(240, 180, 40, 64, 'orange')}${T(240, 108, 'やく 42にん', 'tx')}
      ${L('M20 180h280')}
      ${T(160, 202, 'オーストリア・ウィーン（100にん あたり）', 'tx-s')}`,
  };

  F['yc-window'] = {
    alt: 'ふたつの まちを ならべると、あくびが おおかったのは どちらも 20ど ぜんご。あつすぎても さむすぎても へった',
    box: '0 0 320 190',
    svg: `
      <rect class="green" x="128" y="40" width="80" height="100" rx="6" style="opacity:0.35"/>
      ${L('M20 140h290')}
      ${[[1.4, 18.3, 'blue'], [19.4, 41.7, 'orange'], [22, 45, 'orange'], [37, 24, 'blue']].map(([t, p, c]) => { const x = 30 + t * 7, y = 140 - p * 2; return `<circle class="${c}" cx="${x}" cy="${y}" r="8"/><circle class="ln thin" cx="${x}" cy="${y}" r="8"/>`; }).join('')}
      ${[0, 10, 20, 30, 40].map(t => `${L(`M${30 + t * 7} 136v8`)}${T(30 + t * 7, 160, t, 'tx-s')}`).join('')}
      ${T(300, 176, 'きおん（ど）', 'tx-s', 'end')}
      ${T(168, 32, '20ど ぜんごが おおい', 'tx-s')}${T(22, 34, '↑ あくび', 'tx-s', 'start')}
      ${T(48, 84, 'さむすぎ', 'tx-s')}${T(282, 84, 'あつすぎ', 'tx-s')}`,
  };

  F['yc-compare'] = {
    alt: 'ツーソンは ふゆ（22ど）が おおく、なつ（37ど）が すくない。ウィーンは なつ（19.4ど）が おおく、ふゆ（1.4ど）が すくない',
    box: '0 0 320 180',
    svg: `
      ${T(160, 24, 'あくびが おおかった きせつ', 'tx-s')}
      <rect class="pale" x="16" y="40" width="136" height="110" rx="10"/><rect class="ln thin" x="16" y="40" width="136" height="110" rx="10"/>
      <rect class="pale" x="168" y="40" width="136" height="110" rx="10"/><rect class="ln thin" x="168" y="40" width="136" height="110" rx="10"/>
      ${T(84, 64, 'ツーソン', 'tx')}${snow(84, 94, 12)}${T(84, 128, 'ふゆ 22ど', 'tx-s')}
      ${T(236, 64, 'ウィーン', 'tx')}${sun(236, 94, 11)}${T(236, 128, 'なつ 19.4ど', 'tx-s')}
      ${T(160, 172, 'どちらも 20ど ぜんご', 'tx')}`,
  };

  const mouse = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse class="gray" cx="0" cy="4" rx="16" ry="10"/><ellipse class="ln thin" cx="0" cy="4" rx="16" ry="10"/><circle class="gray" cx="14" cy="-4" r="8"/><circle class="pink" cx="10" cy="-12" r="4"/><ellipse class="red" cx="20" cy="0" rx="3" ry="3.5"/><path class="ln thin" d="M-16 6q-12 0-14 10" style="fill:none"/></g>`;
  const camel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="brown" d="M-22 4c0-12 6-18 12-12 4-10 12-10 16 0 6-2 10 2 12 6l8-14c4-4 10-2 10 4l-6 4-8 16c-6 8-30 8-44-4Z"/><path class="ln thin" d="M-22 4c0-12 6-18 12-12 4-10 12-10 16 0 6-2 10 2 12 6l8-14c4-4 10-2 10 4l-6 4-8 16c-6 8-30 8-44-4Z"/><path class="ln" d="M-16 8v18M-8 8v18M6 8v18M14 8v18" style="stroke-width:3"/><ellipse class="red" cx="35" cy="-11" rx="3" ry="4"/></g>`;
  F['yc-duration'] = {
    alt: 'あくびの ながさ。マウスは 0.8びょう、いぬ、ラクダ、ひとは 6.5びょうで いちばん ながい。あくびが ながい どうぶつほど のうが おおきい',
    box: '0 0 320 210',
    svg: `
      ${[['マウス', 0.8, mouse], ['いぬ', 0, (x, y) => dog(x, y + 4, 0.42, true)], ['ラクダ', 0, camel], ['ひと', 6.5, (x, y) => face(x, y, 0.8, { mouth: 'yawn' })]].map(([n, sec, draw], i) => {
        const y = 36 + i * 42; const w = [16, 88, 112, 130][i];
        return `${draw(36, y)}${T(76, y + 5, n, 'tx-s', 'start')}<rect class="${i === 3 ? 'orange' : 'yellow'}" x="128" y="${y - 8}" width="${w}" height="16" rx="3"/>${sec ? T(136 + w, y + 5, sec + 'びょう', 'tx-s', 'start') : ''}`;
      }).join('')}
      ${T(160, 204, 'ながい ほど のうが おおきい', 'tx')}`,
  };

  F['yc-birds'] = {
    alt: 'とりの あくびは、おなじくらいの のうの おおきさの ほにゅうるいより みじかい。とりの ちは まわりの くうきで はやく ひえるので、みじかくて たりる',
    box: '0 0 320 180',
    svg: `
      <g transform="translate(70 66)"><ellipse class="yellow" cx="0" cy="8" rx="26" ry="20"/><ellipse class="ln thin" cx="0" cy="8" rx="26" ry="20"/><circle class="yellow" cx="16" cy="-16" r="14"/><circle class="ln thin" cx="16" cy="-16" r="14"/><path class="orange" d="M28-18l18-6-16 0ZM28-12l18 8-18-2Z"/><circle class="coal" cx="18" cy="-20" r="2" style="stroke:none"/></g>
      ${T(70, 116, 'とり', 'tx')}<rect class="yellow" x="30" y="128" width="40" height="14" rx="3"/>${T(78, 140, 'みじかい', 'tx-s', 'start')}
      ${dog(234, 72, 0.8, true)}
      ${T(240, 116, 'ほにゅうるい', 'tx')}<rect class="orange" x="180" y="128" width="96" height="14" rx="3"/>${T(284, 140, 'ながい', 'tx-s', 'start')}
      ${T(160, 172, 'のうの おおきさが おなじくらいでも', 'tx-s')}`,
  };

  F['yc-debate'] = {
    alt: 'のうを ひやす せつに はんたいする けんきゅうしゃも いる。ねむさや たいくつを まわりに つたえる やくめの ほうが だいじ、と いう かんがえも ある',
    box: '0 0 320 190',
    svg: `
      ${person(70, 64, 0.85, { mouth: 'flat', eyes: 'open', shirt: 'green', hair: 'coal' })}
      ${person(250, 64, 0.85, { mouth: 'flat', eyes: 'open', shirt: 'purple', tail: true })}
      <rect class="white" x="8" y="4" width="124" height="36" rx="12"/><rect class="ln thin" x="8" y="4" width="124" height="36" rx="12"/>${T(70, 27, 'のうを ひやす', 'tx-s')}
      <rect class="white" x="176" y="4" width="138" height="36" rx="12"/><rect class="ln thin" x="176" y="4" width="138" height="36" rx="12"/>${T(245, 27, 'ねむいと つたえる', 'tx-s')}
      ${T(160, 100, '？', 'tx-b')}
      ${T(160, 170, 'まだ いけんが わかれて いる', 'tx')}`,
  };

  F['yc-look-heat'] = {
    alt: 'あつい ひに そとから かえって きた ときと、すずしい へやで くつろいで いる とき。かぞくの あくびが どちらで おおいか、よそう してから きに する',
    box: '0 0 320 186',
    svg: `
      ${sun(40, 30, 12)}${person(80, 70, 0.8, { mouth: 'flat', eyes: 'open', shirt: 'orange', hair: 'coal' })}${T(80, 156, 'あつい そとから', 'tx-s')}
      <rect class="glass" x="170" y="20" width="140" height="120" rx="8"/><rect class="ln thin" x="170" y="20" width="140" height="120" rx="8"/>
      ${person(240, 70, 0.8, { mouth: 'yawn', shirt: 'blue', hair: 'coal' })}${T(240, 156, 'すずしい へや', 'tx-s')}
      ${T(160, 180, 'どっちで あくびが おおい？', 'tx')}`,
  };

  F['yc-look'] = {
    alt: 'いぬや ねこの あくびの ながさを とおくから みて かぞえ、かぞくの あくびと くらべる。どうぶつには ちかづかず、みる だけ',
    box: '0 0 320 186',
    svg: `
      ${dog(80, 80, 0.9, true)}${T(84, 130, 'いぬの あくび', 'tx-s')}
      ${face(240, 70, 1.3, { mouth: 'yawn' })}${T(240, 130, 'かぞくの あくび', 'tx-s')}
      ${T(160, 70, 'くらべる', 'tx-s')}
      ${T(160, 160, 'とおくから みて かぞえる', 'tx')}${T(160, 180, '（ちかづかない）', 'tx-s')}`,
  };
})();
