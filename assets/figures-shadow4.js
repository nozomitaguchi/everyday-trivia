// かげ: ひどけい（trivia/shadow-sundial.md）
// まっすぐの ぼう → ちきゅうの じくと へいこう → 15ど → いどの かくど → きたへ たちあがる → おおさか 34.5ど
// → けいど（4ぷん）→ あかし → きんじさ → いちねんの ずれ → さくらのみやばし → いろいろな ひどけい → てつどう → みぎまわり → みてみよう
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const S = window.AHA_SHADOW;
  if (!S) return;
  const { T, A, sun, ground, kid, lying, ray } = S;
  const SHC = '#4f565b';
  const SH = (o = 0.55) => `style="fill:${SHC};opacity:${o}"`;
  const LY = '#e5b844';
  const INK = '#33322e';
  const RED = '#c9634e';
  const card = (x, y, w, h, fill = '#fffdf8', st = '#b0835a') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill};stroke:${st};stroke-width:1.6"/>`;
  const line = (d, c = INK, w = 2, dash = '') => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>`;
  const rad = d => (d * Math.PI) / 180;
  // すいへいの ひどけい（よこから みた）。x,y は ぼうの ねもと、ang は ぼうの かくど、len は ながさ
  const dialSide = (x, y, ang, len = 90) => {
    const ex = x - len * Math.cos(rad(ang)), ey = y - len * Math.sin(rad(ang));
    return `<rect x="${x - 110}" y="${y}" width="140" height="12" rx="3" style="fill:#d9d4ca;stroke:#8a8476;stroke-width:1.4"/>
      <path d="M${x} ${y}L${ex} ${ey}L${ex} ${y}Z" style="fill:#b9c7d2;stroke:#5c6b78;stroke-width:1.6;stroke-linejoin:round"/>`;
  };
  // ちきゅう（かたむいた じく）
  const earth = (cx, cy, r, tilt = 0) => `<circle cx="${cx}" cy="${cy}" r="${r}" class="glass"/><circle cx="${cx}" cy="${cy}" r="${r}" class="ln thin"/>
    <g transform="rotate(${tilt} ${cx} ${cy})">${line(`M${cx} ${cy - r - 18}V${cy + r + 18}`, RED, 2, '5 4')}${line(`M${cx - r} ${cy}H${cx + r}`, '#8a8476', 1.2, '3 3')}</g>`;
  // まるい とけい
  const clock = (cx, cy, r, h = 12, m = 0) => {
    const ha = rad((h % 12) * 30 + m * 0.5 - 90), ma = rad(m * 6 - 90);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:#fffdf8;stroke:${INK};stroke-width:2"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = rad(i * 30); return line(`M${cx + Math.sin(a) * r * 0.82} ${cy - Math.cos(a) * r * 0.82}L${cx + Math.sin(a) * r * 0.92} ${cy - Math.cos(a) * r * 0.92}`, INK, 1.4); }).join('')}
      ${line(`M${cx} ${cy}L${cx + Math.cos(ha) * r * 0.5} ${cy + Math.sin(ha) * r * 0.5}`, INK, 3)}
      ${line(`M${cx} ${cy}L${cx + Math.cos(ma) * r * 0.75} ${cy + Math.sin(ma) * r * 0.75}`, INK, 2)}`;
  };
  // うえから みた ひどけいの ばん（まるい）。かげの むき deg（0=きた）
  const dialTop = (cx, cy, r, deg = 0) => {
    const a = rad(deg - 90);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:#e8e2d4;stroke:#8a8476;stroke-width:1.6"/>
      ${Array.from({ length: 13 }, (_, i) => { const b = rad(-180 + i * 15 - 90 + 90); const bb = rad(180 + i * 15); return line(`M${cx + Math.cos(bb) * r * 0.7} ${cy + Math.sin(bb) * r * 0.7}L${cx + Math.cos(bb) * r * 0.92} ${cy + Math.sin(bb) * r * 0.92}`, '#8a8476', 1.4); }).join('')}
      <path d="M${cx} ${cy}L${cx + Math.cos(a) * r * 0.9} ${cy + Math.sin(a) * r * 0.9}" style="stroke:${SHC};stroke-width:5;opacity:.6;stroke-linecap:round"/>`;
  };

  F['shadow-sundial'] = {
    alt: 'ひどけいの ぼうは、きたに むかって ななめに たって いる',
    svg: `
      ${ground(150)}
      ${sun(290, 40, 13)}
      ${dialSide(230, 150, 34.5, 120)}
      ${T(130, 186, '← きた', 'tx-s')}${T(280, 186, 'みなみ →', 'tx-s')}
      ${T(140, 60, 'どうして ななめ？', 'tx')}`,
  };

  F['shd-vertical'] = {
    alt: 'むかしの ひどけいは、じめんに まっすぐ たてた ぼう。かげで じかんが わかる',
    svg: `
      ${ground(140)}
      ${sun(40, 40, 13)}
      <path d="M160 140V70" style="stroke:#8a6a44;stroke-width:5;stroke-linecap:round"/>
      <path d="M160 140L250 168" style="stroke:${SHC};stroke-width:5;opacity:.55;stroke-linecap:round"/>
      ${[[90, 176], [130, 182], [190, 182], [250, 172]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" class="gray"/>`).join('')}
      ${T(160, 60, 'まっすぐな ぼう', 'tx')}${T(272, 158, 'かげ', 'tx-s')}`,
  };

  F['shd-parallel'] = {
    alt: 'ひどけいの ぼうを、ちきゅうが まわる じくと へいこうに する',
    svg: `
      ${earth(90, 104, 56, 0)}
      ${T(90, 196, 'ちきゅうの じく', 'tx-s')}
      ${line('M90 32V176', RED, 2, '5 4')}
      <rect x="170" y="150" width="130" height="10" rx="3" style="fill:#d9d4ca;stroke:#8a8476;stroke-width:1.4"/>
      ${line('M270 150L270 40', '#5c6b78', 5)}
      ${line('M90 40H270', '#8a8476', 1.2, '3 4')}
      ${T(240, 182, 'ひどけいの ぼう', 'tx-s')}
      ${T(180, 30, 'おなじ むき（へいこう）', 'tx')}`,
  };

  F['shd-15deg'] = {
    alt: 'ちきゅうは 24じかんで 360ど まわる。だから かげは 1じかんに 15どずつ まわる',
    svg: `
      <circle cx="100" cy="100" r="70" style="fill:#e8e2d4;stroke:#8a8476;stroke-width:1.6"/>
      ${Array.from({ length: 24 }, (_, i) => { const a = rad(i * 15); return line(`M${100 + Math.cos(a) * 58} ${100 + Math.sin(a) * 58}L${100 + Math.cos(a) * 68} ${100 + Math.sin(a) * 68}`, '#8a8476', 1.4); }).join('')}
      <path d="M100 100L100 30A70 70 0 0 1 118.1 32.4Z" style="fill:${RED};opacity:.6"/>
      <circle cx="100" cy="100" r="4" style="fill:${INK}"/>
      ${T(124, 24, '15ど', 'tx', 'start')}
      ${T(240, 80, '360ど ÷ 24じかん', 'tx')}
      ${T(240, 110, '＝ 1じかんに 15ど', 'tx-b')}
      ${T(240, 140, 'めもりが おなじ はば', 'tx-s')}`,
  };

  F['shd-latitude'] = {
    alt: 'ななめの かくどは、その とちの いどと おなじ。ぼうは てんの ほっきょくの ほうを むく',
    svg: `
      ${earth(100, 110, 70, 0)}
      ${line('M100 110L149.5 60.5', '#8a8476', 1.6)}
      <path d="M100 110L130 110A30 30 0 0 0 121.2 88.8Z" style="fill:${RED};opacity:.5"/>
      ${T(140, 104, 'いど', 'tx-s', 'start')}
      <circle cx="149.5" cy="60.5" r="5" class="orange"/>
      ${line('M149.5 60.5L196 14', '#5c6b78', 1.4, '3 3')}
      ${line('M149.5 60.5L149.5 14', '#5c6b78', 4)}${line('M121.2 32.2L177.8 88.8', '#a99f8c', 1.6)}
      ${T(186, 98, 'ちへいせん', 'tx-s', 'start')}
      ${T(100, 20, 'てんの ほっきょく ↑', 'tx-s')}
      ${T(250, 120, 'ぼうの かくど', 'tx')}${T(250, 140, '＝ いど', 'tx-b')}
      ${T(100, 198, 'ちきゅう', 'tx-s')}`,
  };

  F['shd-north-up'] = {
    alt: 'ぼうは みなみきたに むけ、きたがわを いどの かくどだけ もちあげる。ほっきょくでは まっすぐ、せきどうでは ねかせる',
    svg: `
      ${[[60, 0, 'せきどう'], [160, 34.5, 'おおさか'], [260, 90, 'ほっきょく']].map(([x, ang, s]) => {
        const len = 54, ex = x + 24 - len * Math.cos(rad(ang)), ey = 140 - len * Math.sin(rad(ang));
        return `<rect x="${x - 40}" y="140" width="80" height="8" rx="3" style="fill:#d9d4ca;stroke:#8a8476;stroke-width:1.2"/>
          ${line(`M${x + 24} 140L${ex} ${ey}`, '#5c6b78', 5)}
          ${T(x, 172, s, 'tx')}${T(x, 190, `${ang}ど`, 'tx-s')}`;
      }).join('')}
      ${T(160, 30, 'きたへ むけて いどの ぶん たちあがる', 'tx-s')}`,
  };

  F['shd-osaka'] = {
    alt: 'おおさかの うつぼこうえんは ほくい やく 34.5ど。だから ぼうは やく 34.5ど かたむける',
    svg: `
      ${ground(150)}
      ${dialSide(230, 150, 34.5, 150)}
      <path d="M230 150L190 150A40 40 0 0 1 197.0 127.3Z" style="fill:${RED};opacity:.5"/>
      ${T(236, 136, 'やく 34.5ど', 'tx', 'start')}
      ${T(160, 30, 'おおさか・うつぼこうえん', 'tx')}
      ${T(160, 186, 'ほくい やく 34.5ど', 'tx-s')}`,
  };

  F['shd-longitude'] = {
    alt: 'けいどが 1ど ちがうと、たいようが みなみに くる じこくは 4ふん ずれる。ひがしほど はやい',
    svg: `
      <path d="M20 120H300" style="stroke:#8a8476;stroke-width:2"/>
      ${[[70, '134ど'], [160, '135ど'], [250, '136ど']].map(([x, s]) => `${line(`M${x} 110V130`, '#8a8476', 1.6)}${T(x, 150, s, 'tx-s')}`).join('')}
      ${line('M160 40V116', RED, 2, '5 4')}${T(160, 32, 'あかしの せん', 'tx')}
      ${T(70, 86, '4ふん おそい', 'tx-s')}${T(250, 86, '4ふん はやい', 'tx-s')}
      ${T(40, 186, '← にし', 'tx-s', 'start')}${T(280, 186, 'ひがし →', 'tx-s', 'end')}
      ${T(160, 186, 'みなみに くる じこく', 'tx-s')}`,
  };

  F['shd-akashi'] = {
    alt: 'あかしの てんもんかがくかんの おくじょうには、ひょうじゅんじの せんが とおる ひどけいの ひろばが ある',
    svg: `
      <rect x="110" y="70" width="100" height="100" style="fill:#efe6d2;stroke:#9c7a4f;stroke-width:1.6"/>
      <rect x="140" y="30" width="40" height="40" style="fill:#efe6d2;stroke:#9c7a4f;stroke-width:1.6"/>
      <circle cx="160" cy="50" r="12" style="fill:#fffdf8;stroke:${INK};stroke-width:1.6"/>
      ${line('M160 10V190', RED, 2, '6 4')}
      ${T(230, 110, 'とうけい 135ど', 'tx', 'start')}
      ${T(60, 110, 'おくじょうに', 'tx-s')}${T(60, 126, 'ひどけいの ひろば', 'tx-s')}
      ${T(160, 196, 'あかし', 'tx-s')}`,
  };

  F['shd-eot'] = {
    alt: 'ほんとうの たいようと、おなじ はやさで うごく そうぞうの たいようが ずれる。その さが きんじさ',
    svg: `
      <path d="M20 150Q160 30 300 150" style="fill:none;stroke:#cfc6b4;stroke-width:2;stroke-dasharray:5 5"/>
      ${sun(150, 70, 12)}
      <circle cx="186" cy="74" r="12" style="fill:none;stroke:#8a8476;stroke-width:2;stroke-dasharray:4 3"/>
      ${line('M150 100H186', RED, 2)}
      ${T(140, 120, 'ほんとうの たいよう', 'tx-s', 'end')}
      ${T(196, 52, 'そうぞうの たいよう', 'tx-s', 'start')}
      ${T(168, 136, 'きんじさ', 'tx')}
      ${T(160, 180, 'とけいは そうぞうの たいようで すすむ', 'tx-s')}`,
  };

  F['shd-eot-year'] = {
    alt: 'ひどけいは とけいより さいだい 15ふんほど すすんだり おくれたり する。1ねんに 2かいずつ おおきく なる',
    svg: `
      ${line('M30 100H300', '#8a8476', 1.4)}
      ${line('M30 30V170', '#8a8476', 1.4)}
      <path d="M30 100C60 140 80 150 100 128S140 70 165 92S200 112 220 96S260 40 280 62S295 100 300 104" style="fill:none;stroke:${RED};stroke-width:2.5"/>
      ${T(36, 26, 'すすむ', 'tx-s', 'start')}${T(36, 170, 'おくれる', 'tx-s', 'start')}
      ${T(170, 194, '1ねん（やま 2つ・たに 2つ）', 'tx-s')}
      ${T(240, 160, 'さいだい 15ふんほど', 'tx-s')}`,
  };

  F['shd-sakuranomiya'] = {
    alt: 'おおさかの さくらのみやばしの ひどけいは 1930ねんに つくられ、きんじさの ひょうが ついて いる。2006ねんに ぞうへいきょくの もんの ちかくへ うつされた',
    svg: `
      <rect x="130" y="60" width="60" height="120" style="fill:#e8e2d4;stroke:#8a8476;stroke-width:1.6"/>
      <circle cx="160" cy="44" r="22" style="fill:#d9d4ca;stroke:#8a8476;stroke-width:1.6"/>
      ${line('M160 44L176 30', '#5c6b78', 3)}
      ${card(138, 90, 44, 54, '#fffdf8', '#8a8476')}
      ${[100, 110, 120, 130].map(y => line(`M144 ${y}H176`, '#cfc6b4', 1.4)).join('')}
      ${T(80, 60, '1930ねん', 'tx')}${T(80, 78, 'はしと いっしょに', 'tx-s')}
      ${T(250, 120, 'きんじさの', 'tx-s')}${T(250, 136, 'ひょう', 'tx-s')}${A('M226 124H186')}
      ${T(160, 198, '2006ねん ぞうへいきょくの そばへ', 'tx-s')}`,
  };

  F['shd-types'] = {
    alt: 'ひどけいの かたち。すいへいしき、せきどうかんしき、にんげん ひどけい',
    svg: `
      ${card(6, 30, 98, 140)}${card(111, 30, 98, 140)}${card(216, 30, 98, 140)}
      <ellipse cx="55" cy="110" rx="38" ry="14" style="fill:#e8e2d4;stroke:#8a8476;stroke-width:1.4"/>
      <path d="M55 110L80 110L55 80Z" style="fill:#b9c7d2;stroke:#5c6b78;stroke-width:1.4"/>
      <ellipse cx="160" cy="100" rx="30" ry="12" style="fill:none;stroke:#8a8476;stroke-width:5;opacity:.8"/>
      ${line('M140 128L182 70', '#5c6b78', 3)}
      <ellipse cx="265" cy="120" rx="40" ry="14" style="fill:none;stroke:#8a8476;stroke-width:1.6;stroke-dasharray:4 3"/>
      ${kid(265, 120, 0.8, 'red')}
      ${T(55, 156, 'すいへいしき', 'tx-s')}${T(160, 156, 'せきどうかんしき', 'tx-s')}${T(265, 156, 'にんげん', 'tx-s')}
      ${T(160, 20, 'いろいろな ひどけい', 'tx')}`,
  };

  F['shd-railway'] = {
    alt: 'フランスの てつどうは 19せいきの おわりまで、ひどけいで とけいを あわせて いた',
    svg: `
      ${ground(150)}
      ${sun(40, 34, 12)}
      <rect x="40" y="112" width="70" height="6" style="fill:#d9d4ca;stroke:#8a8476;stroke-width:1.2"/>
      <path d="M90 112L60 112L90 92Z" style="fill:#b9c7d2;stroke:#5c6b78;stroke-width:1.2"/>
      <rect x="64" y="118" width="22" height="32" style="fill:#e8e2d4;stroke:#8a8476;stroke-width:1.2"/>
      ${A('M120 110H170')}
      ${clock(220, 90, 36, 12, 0)}
      <rect x="216" y="126" width="8" height="24" style="fill:#8a8476"/>
      ${T(75, 176, 'ひどけい', 'tx-s')}${T(220, 176, 'てつどうの とけい', 'tx-s')}
      ${T(160, 30, '19せいきの おわりまで', 'tx-s')}`,
  };

  F['shd-clockwise'] = {
    alt: 'きたはんきゅうの ひどけいの かげは みぎまわりに うごく。とけいの はりも みぎまわり',
    svg: `
      ${dialTop(90, 100, 60, -60)}
      <path d="M50 52A62 62 0 0 1 130 52" style="fill:none;stroke:${RED};stroke-width:2;marker-end:url(#ah)"/>
      ${clock(230, 100, 56, 3, 0)}
      <path d="M190 48A60 60 0 0 1 270 48" style="fill:none;stroke:${RED};stroke-width:2;marker-end:url(#ah)"/>
      ${T(90, 186, 'ひどけいの かげ', 'tx-s')}${T(230, 186, 'とけいの はり', 'tx-s')}`,
  };

  F['shd-look-angle'] = {
    alt: 'こうえんの ひどけいの ぼうが、きたへ むかって ななめに あがって いるか、かくどを みる',
    svg: `
      ${ground(150)}
      ${dialSide(230, 150, 34.5, 120)}
      <path d="M230 150L190 150A40 40 0 0 1 197.0 127.3Z" style="fill:${RED};opacity:.5"/>
      ${kid(70, 150, 1, 'blue')}
      ${T(170, 186, 'かくどは いどくらい？', 'tx')}
      ${T(230, 40, 'たいようは みない', 'tx-s')}`,
  };

  F['shd-look-compare'] = {
    alt: 'ひどけいの かげの じこくと、じぶんの とけいを くらべる。なんぷん ずれるか よそうする',
    svg: `
      ${dialTop(90, 100, 60, 0)}
      ${T(90, 186, 'かげ：12じ', 'tx-s')}
      ${clock(230, 100, 52, 12, 10)}
      ${T(230, 186, 'とけい：12じ10ぷん？', 'tx-s')}
      ${T(160, 24, 'ずれを よそう', 'tx')}`,
  };
})();
