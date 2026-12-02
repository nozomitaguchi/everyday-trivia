// くしゃみ（3）: れきし（わかって きた ひとたち）と ことば（はなひる・くさめ・くしゃみ）
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const IN = '#6a98bd';
  const OUT = '#e09d62';
  const NERVE = '#e5b844';
  const RED = '#c9634e';
  const GRAY = '#8c979b';
  const go = (d, col, w = 3.5, dash = '') => {
    // M x y H x2 / M x y V y2 を L に なおして から やじるしの むきを きめる
    d = d.replace(/^M(-?[\d.]+) (-?[\d.]+)([HV])(-?[\d.]+)$/, (_, x, y, k, v) => (k === 'H' ? `M${x} ${y}L${v} ${y}` : `M${x} ${y}L${x} ${v}`));
    const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
    const x2 = n[n.length - 2], y2 = n[n.length - 1], x1 = n[n.length - 4], y1 = n[n.length - 3];
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), si = Math.sin(a);
    const L = 9 + w * 1.4, H = 4 + w;
    const tx = x2 + c * L * 0.5, ty = y2 + si * L * 0.5, bx = tx - c * L, by = ty - si * L;
    const head = `<path d="M${tx.toFixed(1)} ${ty.toFixed(1)}L${(bx - si * H).toFixed(1)} ${(by + c * H).toFixed(1)}L${(bx + si * H).toFixed(1)} ${(by - c * H).toFixed(1)}Z" style="fill:${col};stroke:none"/>`;
    return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>${head}`;
  };
  const line = (d, col, w = 3.5, dash = '') => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.38} ${r * 0.6}-${r * 0.7}" style="fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>`;
  const cross = (x, y, r = 9) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke:${RED};stroke-width:4;stroke-linecap:round"/>`;
  const card = (x, y, w, h, cls = 'white') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>`;
  const head = (x, y, s = 1, o = {}) => {
    const face = 'M-34-4C-36-30-16-46 6-46C28-46 42-30 42-12L48 0L42 4C42 10 41 14 37 16C39 22 36 28 28 30L16 32L14 46H-16L-18 28C-28 20-33 10-34-4Z';
    const hair = o.hair || 'brown';
    const mouth = o.open ? '<ellipse class="red" cx="37" cy="21" rx="5" ry="4.5"/>' : '<path class="ln thin" d="M33 21h6"/>';
    const eye = o.squint ? '<path class="ln thin" d="M21-13q5-4 10 0"/>' : '<circle class="coal" cx="26" cy="-12" r="2.6" style="stroke:none"/>';
    const tail = o.tail ? `<path class="${hair}" d="M-34-20c-16 0-20 16-14 30 2-10 6-16 14-18Z"/>` : '';
    const beard = o.beard ? '<path class="gray" d="M14 30C20 44 34 50 40 30C36 26 30 30 28 30Z"/>' : '';
    const hairPath = o.bald ? '<path class="gray" d="M-36-2C-40-20-30-30-22-30C-24-18-24-10-22-2Z"/>' : `<path class="${hair}" d="M-36-2C-40-34-14-50 8-50C30-50 46-34 42-16C34-30 18-36 2-34C-12-32-20-20-22-2Z"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${tail}
      <path class="pale" d="${face}"/><path class="ln thin" d="${face}"/>
      ${hairPath}${beard}${eye}${mouth}
      <ellipse class="pale" cx="-10" cy="2" rx="6" ry="9"/><ellipse class="ln thin" cx="-10" cy="2" rx="6" ry="9"/>
      ${o.laurel ? '<path d="M-30-30C-10-50 20-52 40-36" style="fill:none;stroke:#2e8a63;stroke-width:5;stroke-dasharray:6 3"/>' : ''}
    </g>`;
  };
  const blast = (x, y, s = 1, col = OUT) => [-14, 0, 14].map((dy) => go(`M${x} ${y + dy * 0.3 * s}L${x + 44 * s} ${y + dy * s}`, col, 3)).join('');
  const sun = (x, y, r = 18) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/>${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return line(`M${(x + Math.cos(a) * (r + 6)).toFixed(1)} ${(y + Math.sin(a) * (r + 6)).toFixed(1)}L${(x + Math.cos(a) * (r + 14)).toFixed(1)} ${(y + Math.sin(a) * (r + 14)).toFixed(1)}`, NERVE, 3); }).join('')}`;
  const scroll = (x, y, w, h) => `<rect class="pale" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><rect class="brown" x="${x - 6}" y="${y - 4}" width="6" height="${h + 8}" rx="3"/><rect class="brown" x="${x + w}" y="${y - 4}" width="6" height="${h + 8}" rx="3"/>`;
  const book = (x, y, w = 70, h = 90, cls = 'blue') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><rect class="white" x="${x + 10}" y="${y + 14}" width="${w - 20}" height="18" rx="2"/>`;
  const cat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse class="orange" cx="0" cy="20" rx="44" ry="24"/><ellipse class="ln thin" cx="0" cy="20" rx="44" ry="24"/>
      <circle class="orange" cx="46" cy="-6" r="22"/><circle class="ln thin" cx="46" cy="-6" r="22"/>
      <path class="orange" d="M30-20L32-42L46-28ZM52-28L66-42L64-18Z"/><path class="ln thin" d="M30-20L32-42L46-28M52-28L66-42L64-18"/>
      <circle class="coal" cx="54" cy="-10" r="2.5"/><path class="ln thin" d="M-40 14C-64 6-66-14-56-24"/>
    </g>`;

  // ===================== れきし =====================
  F['sneeze-history'] = {
    alt: 'くしゃみは むかし「しんせいな しるし」と かんがえられた。いまは、のうの おくの えんずいが おこす「はんしゃ」と わかって いる',
    box: '0 0 320 200',
    svg: `
      ${T(80, 22, 'むかし', 'tx')}${T(240, 22, 'いま', 'tx')}
      <path class="ln thin" d="M160 34v136" style="stroke-dasharray:3 4"/>
      ${head(70, 104, 0.9, { beard: true, laurel: true, open: true, squint: true })}
      ${[0, 1, 2, 3].map((i) => { const a = -Math.PI / 2 + (i - 1.5) * 0.5; return line(`M${(70 + Math.cos(a) * 58).toFixed(1)} ${(96 + Math.sin(a) * 58).toFixed(1)}l${(Math.cos(a) * 10).toFixed(1)} ${(Math.sin(a) * 10).toFixed(1)}`, NERVE, 3); }).join('')}
      ${T(80, 186, 'しんせいな しるし', 'tx-s')}
      <path class="pink" d="M200 70C200 46 230 38 250 48C272 38 300 52 296 76C294 96 270 104 250 100C230 106 200 96 200 70Z"/><path class="ln thin" d="M200 70C200 46 230 38 250 48C272 38 300 52 296 76C294 96 270 104 250 100C230 106 200 96 200 70Z"/>
      <path class="pink" d="M240 100C238 120 242 140 236 158" style="stroke:#b48a7a;stroke-width:12;stroke-linecap:round;fill:none"/>
      <circle cx="240" cy="116" r="8" style="fill:${NERVE}"/>
      ${T(240, 186, 'のうの おくの はんしゃ', 'tx-s')}`,
  };

  F['snzh-sacred'] = {
    alt: 'アリストテレスの なで つたわる『もんだいしゅう』：なぜ くしゃみは しんせいで、せきや はなみずは そうでないのか。かんがえる ばしょ、あたまから くるからでは ないか',
    box: '0 0 320 190',
    svg: `${scroll(20, 20, 280, 60)}
      ${T(160, 46, 'なぜ くしゃみだけ しんせい？', 'tx-k')}${T(160, 66, 'せきや はなみずは ちがうのに', 'tx-k')}
      ${head(84, 134, 0.8, { beard: true, laurel: true })}
      ${go('M140 130L190 130', GRAY, 2.5)}
      ${T(196, 126, 'あたま（かんがえる', 'tx-s', 'start')}${T(196, 142, 'ばしょ）から くる？', 'tx-s', 'start')}`,
  };

  F['snzh-pliny'] = {
    alt: 'こだいローマの だいプリニウス『はくぶつし』：なぜ くしゃみを した ひとに あいさつを するのか。きむずかしい こうてい ティベリウスも ばしゃの うえで もとめた',
    box: '0 0 320 190',
    svg: `
      ${head(70, 100, 0.85, { open: true, squint: true })}${blast(116, 100, 0.6)}
      ${head(240, 100, 0.85, { laurel: true, hair: 'coal' })}
      <path class="white" d="M178 28H302V72H200L186 84L190 72H178Z"/><path class="ln thin" d="M178 28H302V72H200L186 84L190 72H178Z"/>
      ${T(240, 56, 'あいさつ', 'tx-k')}
      ${T(160, 170, 'なぜ あいさつを するのか？', 'tx')}
      ${T(160, 188, 'だいプリニウス『はくぶつし』', 'tx-s')}`,
  };

  F['snzh-legend'] = {
    alt: 'いいつたえ：590ねんごろ、ローマで ペストが はやった とき、きょうこう グレゴリウス1せいが くしゃみの いのりを はじめた',
    box: '0 0 320 180',
    svg: `
      ${card(16, 16, 288, 56, 'pale')}
      ${T(160, 40, 'いいつたえ', 'tx-k')}${T(160, 60, '590ねんごろ・ペストの とき', 'tx-k')}
      ${head(100, 126, 0.8, { beard: true })}
      <path class="white" d="M70 88L100 70L130 88V96H70Z"/><path class="ln thin" d="M70 88L100 70L130 88V96H70Z"/>
      ${T(210, 120, 'グレゴリウス1せいが', 'tx-s')}${T(210, 138, 'はじめた？', 'tx')}`,
  };

  F['snzh-older'] = {
    alt: 'くしゃみへの あいさつが かかれた じゅんばん：1せいき ペトロニウス、77ねんごろ だいプリニウス、2せいき アプレイウス、590ねんごろ グレゴリウスの いいつたえ',
    box: '0 0 320 230',
    svg: `${line('M30 30V186', GRAY, 2.5)}
      ${[['1せいき', 'ペトロニウス', 'green'], ['77ねんごろ', 'プリニウス', 'green'], ['2せいき', 'アプレイウス', 'green'], ['590ねんごろ', 'グレゴリウス（いいつたえ）', 'gray']].map(([d, n, c], i) => {
        const y = 36 + i * 46 + (i === 3 ? 10 : 0);
        return `<circle class="${c}" cx="30" cy="${y}" r="9"/><circle class="ln thin" cx="30" cy="${y}" r="9"/>${T(50, y - 2, d, 'tx-s', 'start')}${T(50, y + 15, n, 'tx', 'start')}`;
      }).join('')}
      ${T(160, 224, 'あいさつは 500ねん いじょう まえから', 'tx-s')}`,
  };

  F['snzh-browne'] = {
    alt: '1646ねん、イギリスの いしゃ トマス・ブラウンは『でんせんせい びゅうけん』で、ペストの はなしの もとは 16せいきの れきしか シゴニウスと かき、あいさつは もっと ふるい ほんに でて くると しめした',
    box: '0 0 320 180',
    svg: `${book(24, 30, 80, 108, 'purple')}${T(64, 158, '1646ねん', 'tx-s')}${T(64, 174, 'ブラウン', 'tx-s')}
      ${card(130, 30, 178, 46)}${T(219, 50, 'ペストの はなし', 'tx-s')}${T(219, 66, '16せいき シゴニウス', 'tx-s')}
      ${card(130, 92, 178, 46, 'pale')}${T(219, 112, 'あいさつは', 'tx-k')}${T(219, 128, 'もっと ふるい ほんに', 'tx-k')}`,
  };

  F['snzh-legend-vs'] = {
    alt: 'ブラウンの かんがえ：ペストの はなしが ほんとうでも、くしゃみへの あいさつを「はじめた」わけでは ない。もっと まえの ほんに かかれて いる',
    box: '0 0 320 170',
    svg: `
      ${card(16, 20, 130, 90)}${T(81, 52, 'はじめた？', 'tx')}${cross(81, 84, 12)}
      ${card(174, 20, 130, 90)}${T(239, 52, 'まえから あった', 'tx')}${ok(239, 84, 12)}
      ${T(160, 140, '1646ねん トマス・ブラウン', 'tx-s')}
      ${T(160, 160, '『でんせんせい びゅうけん』', 'tx-s')}`,
  };

  F['snzh-sun-aristotle'] = {
    alt: '『もんだいしゅう』：なぜ たいようを みた あとは くしゃみが よく でるのか。たいようが ねつを うみ、はねで はなを くすぐるのと おなじように うごきを おこすからでは ないか',
    box: '0 0 320 190',
    svg: `${sun(270, 50)}
      ${head(110, 110, 1, { open: true, squint: true })}
      ${go('M244 66L170 92', NERVE, 2.5, '5 4')}
      <path d="M190 150C200 130 214 122 236 118C222 132 210 140 190 150Z" style="fill:#f0e2b0;stroke:#b0835a;stroke-width:1.5"/>
      ${T(250, 160, 'はねで くすぐるのと', 'tx-s')}${T(250, 176, 'おなじ？', 'tx-s')}
      ${T(20, 30, 'たいようを みると', 'tx', 'start')}${T(20, 48, 'くしゃみ？', 'tx', 'start')}`,
  };

  F['snzh-bacon'] = {
    alt: '1627ねん ベーコンの じっけん687：はなの あなを たいように むけても、めを つぶって いれば くしゃみは でない。だから はなが あたたまるのが げんいんでは ない',
    box: '0 0 320 214',
    svg: `${sun(160, 34, 14)}
      ${T(80, 84, 'めを あける', 'tx-s')}${T(240, 84, 'めを つぶる', 'tx-s')}
      <path class="ln thin" d="M160 70v104" style="stroke-dasharray:3 4"/>
      ${head(64, 136, 0.75, { open: true, squint: true, hair: 'coal' })}${T(64, 188, 'ハクション', 'tx-s')}
      ${head(214, 136, 0.75, { squint: true, hair: 'coal' })}${T(214, 188, 'でない', 'tx-s')}
      ${T(160, 206, 'はなが あたたまるのが わけでは ない', 'tx-s')}`,
  };

  F['snzh-achoo'] = {
    alt: 'ひかりで くしゃみが でる ひと。1964ねん エベレットが まとめ、だんせいの いがくせいの 28％、じょせいの 16％。1978ねん、いしゃ 4にんが「アチュー」に なる なまえを つけた',
    box: '0 0 320 190',
    svg: `${sun(44, 44, 14)}
      ${T(90, 40, '1964ねん エベレット', 'tx', 'start')}
      <rect class="blue" x="90" y="56" width="${0.28 * 600}" height="14" rx="4"/>${T(90 + 0.28 * 600 + 6, 68, '28%', 'tx-s', 'start')}
      <rect class="pink" x="90" y="78" width="${0.16 * 600}" height="14" rx="4"/>${T(90 + 0.16 * 600 + 6, 90, '16%', 'tx-s', 'start')}
      ${T(84, 68, 'おとこ', 'tx-s', 'end')}${T(84, 90, 'おんな', 'tx-s', 'end')}
      ${T(90, 126, '1978ねん いしゃ 4にん', 'tx', 'start')}
      ${card(90, 138, 140, 40, 'pale')}${T(160, 164, 'ACHOO（アチュー）', 'tx-k')}`,
  };

  F['snzh-hall'] = {
    alt: '1833ねん マーシャル・ホール：かんがえなくても からだが うごく「はんしゃ」の れいに、くしゃみ、せき、はく ことを あげた',
    box: '0 0 320 180',
    svg: `${book(20, 30, 70, 96, 'green')}${T(55, 150, '1833ねん', 'tx-s')}${T(55, 166, 'ホール', 'tx-s')}
      ${T(206, 36, 'はんしゃの れい', 'tx')}
      ${card(120, 52, 172, 32)}${T(206, 73, 'くしゃみ', 'tx')}
      ${card(120, 92, 172, 32)}${T(206, 113, 'せき', 'tx')}
      ${card(120, 132, 172, 32)}${T(206, 153, 'はく こと', 'tx')}`,
  };

  F['snzh-cat-nose'] = {
    alt: '1986ねん、あさひかわいかだいがくの のなか さとしたちは、ネコの はなの ねんまくを こまかく ふるわせると くしゃみが おこる ことを たしかめた',
    box: '0 0 320 180',
    svg: `${cat(110, 100, 1.1)}
      ${[0, 1, 2].map((i) => line(`M${196 + i * 8} ${78 - i * 3}q4-6 0-12`, GRAY, 2)).join('')}
      ${blast(178, 92, 0.6)}
      ${T(250, 40, 'はなを ふるわせる', 'tx-s')}${T(250, 140, 'くしゃみ', 'tx')}
      ${T(160, 172, '1986ねん・あさひかわ', 'tx-s')}`,
  };

  F['snzh-cat-brain'] = {
    alt: 'えんずいの、はなからの しらせを うける ばしょの すぐ うちがわ・したがわを でんきで しげきすると、はなに なにも しなくても くしゃみが おこった。きんにくが うごく じゅんばんも、はなからの くしゃみと ほぼ おなじ',
    box: '0 0 320 200',
    svg: `
      <path class="pink" d="M40 70C40 40 80 26 120 34C160 22 210 40 206 76C204 102 170 112 140 106C110 114 40 104 40 70Z"/><path class="ln thin" d="M40 70C40 40 80 26 120 34C160 22 210 40 206 76C204 102 170 112 140 106C110 114 40 104 40 70Z"/>
      <path d="M130 106C128 126 132 148 126 176" style="stroke:#b48a7a;stroke-width:16;stroke-linecap:round;fill:none;opacity:.7"/>
      <circle cx="130" cy="128" r="9" style="fill:${NERVE}"/><circle class="ln thin" cx="130" cy="128" r="9"/>
      ${line('M236 120L144 128', NERVE, 2.5, '5 4')}
      ${T(240, 112, 'くしゃみを おこす', 'tx-s', 'start')}${T(240, 128, 'ばしょ', 'tx-s', 'start')}
      ${T(150, 192, 'えんずい', 'tx-s', 'start')}
      ${T(240, 160, '1990ねんに', 'tx-s', 'start')}${T(240, 176, 'はっぴょう', 'tx-s', 'start')}`,
  };

  F['snzh-human-mouse'] = {
    alt: '2006ねん スペインの いしゃたちが、ひとにも えんずいに くしゃみの ばしょが ありそうだと ほうこく。2021ねん リウたちが マウスで くしゃみの あいずの ぶっしつを みつけた',
    box: '0 0 320 170',
    svg: `
      ${head(80, 80, 0.8)}${T(80, 140, '2006ねん ひと', 'tx-s')}
      <path class="ln thin" d="M160 30v120" style="stroke-dasharray:3 4"/>
      <ellipse class="gray" cx="236" cy="86" rx="40" ry="22"/><ellipse class="ln thin" cx="236" cy="86" rx="40" ry="22"/>
      <circle class="gray" cx="270" cy="70" r="12"/><circle class="pink" cx="266" cy="60" r="7"/><circle class="coal" cx="274" cy="70" r="2"/>
      ${line('M196 90C180 96 176 110 184 118', GRAY, 2)}
      ${T(240, 140, '2021ねん マウス', 'tx-s')}`,
  };

  F['snzh-people'] = {
    alt: 'くしゃみに ついて わかって きた ひとたち。アリストテレスの『もんだいしゅう』、プリニウス、ベーコン、ブラウン、ホール、エベレット、のなか さとし、リウ',
    box: '0 0 320 330',
    svg: `${[['もんだいしゅう', 'しんせい・たいよう'], ['プリニウス', 'あいさつの なぞ'], ['ベーコン', 'めを つぶる じっけん'], ['ブラウン', 'いいつたえより ふるい'], ['ホール', 'はんしゃの れい'], ['エベレットたち', 'ひかりの くしゃみ'], ['のなか さとし', 'ネコの えんずい'], ['リウたち', 'あいずの ぶっしつ']].map(([n, w], i) => {
      const y = 16 + i * 39;
      return `<circle cx="28" cy="${y + 10}" r="11" style="fill:${['#e5b844', '#e3aab2', '#2e8a63', '#8f83bf', '#6a98bd', '#e09d62', '#c9634e', '#b0835a'][i]}"/><circle class="ln thin" cx="28" cy="${y + 10}" r="11"/>
        ${T(48, y + 15, n, 'tx', 'start')}${T(308, y + 15, w, 'tx-s', 'end')}`;
    }).join('')}`,
  };

  F['snzh-timeline'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: 'こだい', t: 'ギリシャ『もんだいしゅう』', t2: 'しんせいな くしゃみ' },
    { y: '77', t: 'プリニウス『はくぶつし』', t2: 'あいさつの なぞ' },
    { y: '590', t: 'グレゴリウスの いいつたえ', c: 'gray' },
    { y: '1627', t: 'ベーコン', t2: 'めを つぶる じっけん' },
    { y: '1646', t: 'ブラウン', t2: 'いいつたえを うたがう' },
    { y: '1833', t: 'ホール', t2: 'はんしゃの れい' },
    { y: '1964', t: 'エベレット', t2: 'ひかりの くしゃみ' },
    { y: '1986', t: 'のなか さとしたち', t2: 'ネコの えんずい', c: 'orange' },
    { y: '2006', t: 'ひとの えんずいにも' },
    { y: '2021', t: 'リウたち', t2: 'あいずの ぶっしつ' },
  ], 'くしゃみの れきし。こだいギリシャの もんだいしゅう、77ねん プリニウス、590ねん グレゴリウスの いいつたえ、1627ねん ベーコン、1646ねん ブラウン、1833ねん ホール、1964ねん エベレット、1986ねん のなか さとしたち、2006ねん ひと、2021ねん リウたち');

  F['snzh-look'] = {
    alt: 'みてみよう：はれた ひに くらい いえの なかから あかるい そとへ でた とき、くしゃみが でる ひとと でない ひとを くらべる。たいようを ちょくせつ みない',
    box: '0 0 320 200',
    svg: `
      <rect class="gray" x="14" y="40" width="120" height="130" rx="6" opacity=".55"/>
      <rect class="white" x="54" y="80" width="40" height="90"/><rect class="ln thin" x="54" y="80" width="40" height="90"/>
      ${go('M100 130H150', GRAY, 2.5)}
      ${head(200, 116, 0.7, { squint: true, open: true, tail: true })}${T(200, 176, 'でる？', 'tx-s')}
      ${head(274, 116, 0.7, { hair: 'coal' })}${T(274, 176, 'でない？', 'tx-s')}
      ${sun(296, 26, 10)}${cross(296, 26, 14)}
      ${T(150, 26, 'たいようは みない', 'tx-s')}`,
  };

  // ===================== ことば =====================
  F['sneeze-words'] = {
    alt: 'くしゃみの よびなの うつりかわり：はなひる → くさめ（くしゃみの あとの じゅもん）→ くしゃみ',
    box: '0 0 320 150',
    svg: `
      ${card(8, 46, 88, 56)}${T(52, 80, 'はなひる', 'tx')}
      ${go('M100 74H118', GRAY, 2.5)}
      ${card(122, 46, 88, 56, 'pale')}${T(166, 80, 'くさめ', 'tx-k')}
      ${go('M214 74H232', GRAY, 2.5)}
      ${card(236, 46, 76, 56)}${T(274, 80, 'くしゃみ', 'tx')}
      ${T(166, 126, 'じゅもん', 'tx-s')}${T(52, 30, 'いちばん ふるい', 'tx-s')}${T(274, 30, 'いま', 'tx-s')}`,
  };

  F['snzw-hanahi'] = {
    alt: '898〜901ねんごろの じしょ『しんせんじきょう』に、「噴嚔」の よみ「はなひ」が でて くる',
    box: '0 0 320 180',
    svg: `${book(24, 30, 90, 120, 'brown')}
      ${T(69, 58, 'しんせん', 'tx-k')}${T(69, 172, '898〜901ねんごろ', 'tx-s')}
      ${card(150, 40, 150, 100)}
      ${T(225, 80, '噴嚔', 'tx-b')}${T(225, 116, '「はなひ」', 'tx')}`,
  };

  F['snzw-manyo'] = {
    alt: 'まんようしゅうの うた：くしゃみが でたのは、つまが じぶんを おもって いるからだろう。ちゅうごくの『しきょう』でも、くしゃみは だれかが うわさを して いる しるし',
    box: '0 0 320 190',
    svg: `${scroll(26, 22, 268, 54)}
      ${T(160, 46, 'うち はなひ…', 'tx-k')}${T(160, 66, 'いもし おもひけらしも', 'tx-k')}
      ${head(84, 136, 0.75, { open: true, squint: true })}
      ${head(236, 136, 0.75, { tail: true, hair: 'coal' })}
      <path d="M220 96C214 86 222 80 228 86C234 80 242 86 236 96L228 104Z" style="fill:#e3aab2"/>
      ${go('M200 120L132 124', '#e3aab2', 2.5, '4 4')}
      ${T(160, 186, 'だれかが おもって いる しるし', 'tx-s')}`,
  };

  F['snzw-tsurezure'] = {
    alt: 'つれづれぐさ だい47だん：きよみずでらへ あるく とし とった あまが「くさめ くさめ」と となえ つづける。ひえいざんに いる そだてた こが いま くしゃみを して いるかも しれないから',
    box: '0 0 320 200',
    svg: `
      <path d="M0 170H320" style="stroke:#b0835a;stroke-width:2"/>
      <path class="gray" d="M230 90L280 30L320 90Z" opacity=".5"/>${T(278, 110, 'ひえいざん', 'tx-s')}
      <g transform="translate(70 120)">
        <path class="purple" d="M-20 50C-22 20-14 0 0 0C14 0 22 20 20 50Z"/><path class="ln thin" d="M-20 50C-22 20-14 0 0 0C14 0 22 20 20 50Z"/>
        <circle class="pale" cx="0" cy="-12" r="14"/><circle class="ln thin" cx="0" cy="-12" r="14"/>
        <path class="white" d="M-15-14C-16-30 16-30 15-14C10-24-10-24-15-14Z"/>
      </g>
      <path class="white" d="M100 50H200V88H120L108 100L110 88H100Z"/><path class="ln thin" d="M100 50H200V88H120L108 100L110 88H100Z"/>
      ${T(150, 75, 'くさめ くさめ', 'tx-k')}
      ${T(70, 194, 'つれづれぐさ 47だん', 'tx-s')}`,
  };

  F['snzw-spell'] = {
    alt: '「くさめ」は くしゃみが でた ときの まじないの ことば。くしゃみを すると はやじにする という いいつたえが あり、「くさめ くさめ」と となえると ふせげると いわれた',
    box: '0 0 320 170',
    svg: `
      ${head(66, 96, 0.85, { open: true, squint: true })}${blast(112, 96, 0.55)}
      ${go('M150 96H176', GRAY, 2.5)}
      ${card(182, 52, 126, 84, 'pale')}
      ${T(245, 84, 'くさめ', 'tx-k')}${T(245, 108, 'くさめ', 'tx-k')}
      ${T(160, 162, 'くしゃみの あとの まじない', 'tx-s')}`,
  };

  F['snzw-theories'] = {
    alt: '「くさめ」の もとの 2つの せつ：じゅもん「きゅうそくまんみょう」の りゃく、と「くそはめ（くそくらえ）」',
    box: '0 0 320 170',
    svg: `
      ${card(12, 30, 140, 100)}${T(82, 62, '休息万命', 'tx-b')}${T(82, 88, 'くそくまんみょう', 'tx-s')}${T(82, 108, 'の りゃく', 'tx-s')}
      ${card(168, 30, 140, 100)}${T(238, 62, 'くそはめ', 'tx-b')}${T(238, 88, 'くそくらえ', 'tx-s')}${T(238, 108, 'で おいかえす', 'tx-s')}
      ${T(160, 156, 'どちらが ただしいかは きまって いない', 'tx-s')}`,
  };

  F['snzw-curse'] = {
    alt: 'にほんみんぞくだいじてん：くしゃみは だれかが のろいを かけて、いきと いっしょに たましいを ぬけださせようと して おこると かんがえられた。それを はねかえす じゅもんが「クソハメ」「クサメ」',
    box: '0 0 320 180',
    svg: `${head(150, 100, 1, { open: true, squint: true })}
      <path d="M196 116C222 104 230 84 216 70C208 62 212 52 222 52" style="fill:none;stroke:${IN};stroke-width:3;stroke-dasharray:5 4"/>
      <circle cx="226" cy="46" r="8" style="fill:#cde2e8;stroke:#6a98bd"/>
      ${go('M70 60L104 82', '#8f83bf', 3)}${T(56, 50, 'のろい', 'tx-s')}
      ${go('M260 120L292 140', OUT, 3)}${T(260, 166, 'はねかえす じゅもん', 'tx-s')}`,
  };

  F['snzw-change'] = {
    alt: 'よびなの うつりかわり：くっさめ（むろまちじだいの おわりの きょうげん）、くしゃみ（1603〜04ねんの にっぽじしょ）、くっしゃみ（1722ねんの じょうるり）',
    box: '0 0 320 190',
    svg: `${[['くっさめ', 'きょうげん（むろまちの おわり）'], ['くしゃみ', 'にっぽじしょ（1603〜04ねん）'], ['くっしゃみ', 'じょうるり（1722ねん）']].map(([w, s], i) => {
      const y = 18 + i * 56;
      return `${card(12, y, 296, 44, i === 1 ? 'pale' : 'white')}${T(24, y + 28, w, i === 1 ? 'tx-k' : 'tx', 'start')}${T(298, y + 28, s, 'tx-s', 'end')}`;
    }).join('')}`,
  };

  F['snzw-kanji'] = {
    alt: '「くしゃみ」も「くさめ」も、かんじでは「嚔」の じを あてる',
    box: '0 0 320 160',
    svg: `
      ${card(110, 16, 100, 100)}${T(160, 80, '嚔', 'tx-b')}
      ${T(60, 70, 'くしゃみ', 'tx')}${T(260, 70, 'くさめ', 'tx')}
      ${go('M90 66H104', GRAY, 2)}${go('M230 66H216', GRAY, 2)}
      ${T(160, 146, 'おなじ じを あてる', 'tx-s')}`,
  };

  F['snzw-regions'] = {
    alt: 'いまも のこる くしゃみの あとの ことば：おきのえらぶじまの「くすくれー」、ふくしまや とうきょうの したまち、かんさいの「とこまんざい」、しがけん こほくの「オシマン」',
    box: '0 0 320 210',
    svg: `${[['くすくれー', 'おきのえらぶじま', 'orange'], ['とこまんざい', 'ふくしま・とうきょう・かんさい', 'yellow'], ['オシマン', 'しが（こほく）', 'green']].map(([w, p, c], i) => {
      const y = 16 + i * 62;
      return `<circle class="${c}" cx="30" cy="${y + 24}" r="12"/><circle class="ln thin" cx="30" cy="${y + 24}" r="12"/>
        ${card(52, y, 256, 48)}${T(64, y + 22, w, 'tx', 'start')}${T(64, y + 40, p, 'tx-s', 'start')}`;
    }).join('')}`,
  };

  F['snzw-hakushon'] = {
    alt: '「はくしょん」は くしゃみを する ときの こえ。そこから くしゃみ そのものも さす。「はっくしょん」「はくしょい」とも いう',
    box: '0 0 320 170',
    svg: `${head(70, 96, 0.9, { open: true, squint: true, tail: true })}${blast(116, 96, 0.55)}
      ${T(230, 60, 'はくしょん', 'tx-b')}${T(230, 90, 'はっくしょん', 'tx')}${T(230, 116, 'はくしょい', 'tx')}
      ${T(160, 160, 'くしゃみの こえ → くしゃみ', 'tx-s')}`,
  };

  F['snzw-sounds'] = {
    alt: 'くしゃみの おと くらべ：にほんごは はくしょん、えいごは アチュー（1822ねんから）、ちゅうごくごは アーティー',
    box: '0 0 320 190',
    svg: `${[['にほんご', 'はくしょん'], ['えいご', 'アチュー'], ['ちゅうごくご', 'アーティー']].map(([l, s], i) => {
      const y = 14 + i * 56;
      return `${card(12, y, 296, 44)}${T(26, y + 28, l, 'tx-s', 'start')}${T(296, y + 29, s, 'tx-b', 'end')}`;
    }).join('')}
      ${T(160, 186, 'えいごの アチューは 1822ねんから', 'tx-s')}`,
  };

  F['snzw-fnesen'] = {
    alt: 'えいごの sneeze（スニーズ）は、ちゅうせいの snesen から。それは fnesen が かわった もの。もとは ふるい えいごの fnēosan',
    box: '0 0 320 190',
    svg: `${[['fnēosan', 'ふるい えいご'], ['fnesen', 'ちゅうせい'], ['snesen', 'ちゅうせい'], ['sneeze', 'いま']].map(([w, s], i) => {
      const y = 12 + i * 44;
      return `${card(60, y, 200, 34, i === 3 ? 'pale' : 'white')}${T(124, y + 23, w, i === 3 ? 'tx-k' : 'tx', 'middle')}${T(250, y + 22, s, 'tx-s', 'end')}
        ${i < 3 ? go(`M40 ${y + 22}V${y + 50}`, GRAY, 2) : ''}`;
    }).join('')}`,
  };

  F['snzw-fn-s'] = {
    alt: 'fn が sn に かわった わけの 2つの かんがえ：fn を sn と よみまちがえた（または ほくおうの ことばの えいきょう）、fnese が nese に ちぢんで、くしゃみらしい おととして sneeze が つよまった',
    box: '0 0 320 190',
    svg: `
      ${card(12, 20, 140, 120)}${T(82, 56, 'fn', 'tx-b')}${go('M82 66V86', GRAY, 2)}${T(82, 108, 'sn', 'tx-b')}
      ${T(82, 162, 'よみまちがい？', 'tx-s')}
      ${card(168, 20, 140, 120)}${T(238, 50, 'fnese', 'tx')}${go('M238 58V70', GRAY, 2)}${T(238, 88, 'nese', 'tx')}${go('M238 96V108', GRAY, 2)}${T(238, 126, 'sneeze', 'tx')}
      ${T(238, 162, 'おとが ぴったり？', 'tx-s')}`,
  };

  F['snzw-look'] = {
    alt: 'みてみよう：かぞくの くしゃみの おとを きいて、もじに するなら ハクションか ハックショイか アチューか かんがえる',
    box: '0 0 320 180',
    svg: `${head(66, 96, 0.85, { open: true, squint: true, tail: true })}
      <path d="M118 80q10 16 0 32M132 72q16 24 0 48" style="fill:none;stroke:#8c979b;stroke-width:2.5;stroke-linecap:round"/>
      ${card(170, 24, 138, 34)}${T(239, 46, 'ハクション？', 'tx')}
      ${card(170, 70, 138, 34)}${T(239, 92, 'ハックショイ？', 'tx')}
      ${card(170, 116, 138, 34)}${T(239, 138, 'アチュー？', 'tx')}
      ${T(160, 174, 'どの もじに きこえる？', 'tx-s')}`,
  };
})();
