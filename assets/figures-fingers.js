// ゆび (1): きほん（ほね・かんせつ・うでの きんにく と けん・ゆびさきの センサー・おやゆび・しわ・ポキッ）と ことば（および・ゆびの なまえ・すん・デジット）。
// ほねは しろ、きんにくは ピンク、けんは きいろっぽい しろ、しんけいは きいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const YEL = '#e5b844';
  const TEN = '#d9c27a';
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;

  // ゆび 1ぽん（たて）。x は まんなか、yb は つけね、len は ながさ、w は はば
  const fpath = (x, yb, len, w) => `M${x - w / 2} ${yb}V${yb - len + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${yb}Z`;
  // ての ひら（てのひらがわ）。cx は まんなか、cy は てくび。o: {bones, creases, hl:[ゆびの ばんごう], thumbHl, lines}
  // ゆびの ばんごう 0=おや 1=ひとさし 2=なか 3=くすり 4=こ
  const FL = [0, 66, 74, 68, 54];
  const FX = [0, -33, -11, 11, 33];
  const hand = (cx, cy, s = 1, o = {}) => {
    const pal = `M${cx - 44} ${cy}V${cy - 66}q0-6 6-6h76q6 0 6 6V${cy}q0 10-10 10h-68q-10 0-10-10Z`;
    let g = '';
    // おやゆび
    const th = `<g transform="translate(${cx - 38} ${cy - 18}) rotate(-48)"><path class="${o.thumbHl ? 'yellow' : 'pale'}" d="${fpath(0, 0, 54, 21)}"/><path class="ln thin" d="${fpath(0, 0, 54, 21)}"/>
      ${o.creases ? L('M-8 -27h16', 'thin s-soft') : ''}
      ${o.bones ? `<rect class="white" x="-5" y="-50" width="10" height="20" rx="5"/><rect class="ln thin" x="-5" y="-50" width="10" height="20" rx="5"/><rect class="white" x="-5" y="-26" width="10" height="22" rx="5"/><rect class="ln thin" x="-5" y="-26" width="10" height="22" rx="5"/>` : ''}</g>`;
    g += th;
    for (let i = 1; i <= 4; i++) {
      const x = cx + FX[i], yb = cy - 68, len = FL[i];
      const cls = (o.hl || []).includes(i) ? 'yellow' : 'pale';
      g += `<path class="${cls}" d="${fpath(x, yb + 4, len + 4, 19)}"/><path class="ln thin" d="${fpath(x, yb + 4, len + 4, 19)}"/>`;
      if (o.creases) g += L(`M${x - 7} ${yb - len * 0.45}h14M${x - 7} ${yb - len * 0.76}h14`, 'thin s-soft');
      if (o.bones) {
        const seg = [[0.04, 0.42], [0.48, 0.73], [0.79, 0.97]];
        g += seg.map(([a, b]) => `<rect class="white" x="${x - 4.5}" y="${yb - len * b}" width="9" height="${len * (b - a)}" rx="4.5"/><rect class="ln thin" x="${x - 4.5}" y="${yb - len * b}" width="9" height="${len * (b - a)}" rx="4.5"/>`).join('');
      }
    }
    g = `<path class="pale" d="${pal}"/>${g}<path class="ln thin" d="${pal}"/>`;
    if (o.bones) {
      for (let i = 1; i <= 4; i++) g += `<rect class="white" x="${cx + FX[i] - 4}" y="${cy - 64}" width="8" height="40" rx="4"/><rect class="ln thin" x="${cx + FX[i] - 4}" y="${cy - 64}" width="8" height="40" rx="4"/>`;
      g += `<g transform="translate(${cx - 30} ${cy - 22}) rotate(-48)"><rect class="white" x="-4" y="-30" width="8" height="28" rx="4"/><rect class="ln thin" x="-4" y="-30" width="8" height="28" rx="4"/></g>`;
      for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) g += `<circle class="white" cx="${cx - 24 + k * 16}" cy="${cy - 16 + r * 10}" r="5"/><circle class="ln thin" cx="${cx - 24 + k * 16}" cy="${cy - 16 + r * 10}" r="5"/>`;
    }
    return s === 1 ? g : `<g transform="translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})">${g}</g>`;
  };
  // うで（てくびから したへ）
  const arm = (cx, cy, h = 90) => `<path class="pale" d="M${cx - 30} ${cy + 6}l-8 ${h}h76l-8 ${-h}Z"/><path class="ln thin" d="M${cx - 30} ${cy + 6}l-8 ${h}M${cx + 30} ${cy + 6}l8 ${h}"/>`;
  const muscle = (cx, y, w = 26, h = 40) => `<ellipse class="pink" cx="${cx}" cy="${y}" rx="${w / 2}" ry="${h / 2}"/><ellipse class="ln thin" cx="${cx}" cy="${y}" rx="${w / 2}" ry="${h / 2}"/>`;
  const tendon = d => `<path d="${d}" style="fill:none;stroke:${TEN};stroke-width:3;stroke-linecap:round"/><path d="${d}" style="fill:none;stroke:#8a7a40;stroke-width:.8;stroke-linecap:round"/>`;
  // よこから みた ゆび（ほね3つ）。x,y は つけね。bend は まげる かくど
  const sideFinger = (x, y, b1 = 0, b2 = 0, b3 = 0) => {
    const seg = (len, inner = '') => `<rect class="pale" x="0" y="-11" width="${len}" height="22" rx="11"/><rect class="ln thin" x="0" y="-11" width="${len}" height="22" rx="11"/><rect class="white" x="5" y="-4" width="${len - 10}" height="8" rx="4"/><rect class="ln thin" x="5" y="-4" width="${len - 10}" height="8" rx="4"/>${inner}`;
    return `<g transform="translate(${x} ${y}) rotate(${b1})">${seg(70)}<g transform="translate(64 0) rotate(${b2})">${seg(46)}<g transform="translate(40 0) rotate(${b3})">${seg(38)}</g></g></g>`;
  };

  // ---------- きほん ----------
  F['finger-basics'] = {
    alt: 'ゆびは てに ごほんずつ ある。ゆびを まげる つよい きんにくは うでに あり、けんと いう ひもで ゆびを ひっぱる',
    box: '0 0 320 220',
    svg: `
      ${arm(160, 150, 64)}
      ${muscle(160, 186, 30, 44)}
      ${hand(160, 150)}
      ${tendon('M160 166V120')}
      ${tendon('M154 166L127 50')}${tendon('M158 166L149 42')}${tendon('M162 166L171 48')}${tendon('M166 166L193 62')}
      ${T(250, 196, 'うでの きんにく', 'tx-s', 'start')}${L('M246 192h-66', 'thin s-soft')}
      ${T(250, 110, 'けん（ひも）', 'tx-s', 'start')}${L('M246 106h-50', 'thin s-soft')}`,
  };

  F['fb-bones'] = {
    alt: 'かたての ほねは 27こ。ゆびの ほねは 14こで、おやゆびは 2つ、ほかの ゆびは 3つずつ',
    box: '0 0 320 220',
    svg: `
      ${hand(150, 190, 1, { bones: true })}
      ${T(60, 70, 'おやゆび', 'tx-s')}${T(60, 86, 'ほね 2つ', 'tx-b')}
      ${T(262, 40, 'ほかの ゆび', 'tx-s')}${T(262, 58, 'ほね 3つ', 'tx-b')}
      ${L('M228 54l-38 4', 'thin s-soft')}
      ${T(262, 160, 'かたてで', 'tx-s')}${T(262, 178, 'ほね 27こ', 'tx')}`,
  };

  F['fb-joints'] = {
    alt: 'ゆびさきに ちかい かんせつが だい1かんせつ、つぎが だい2かんせつ。おやゆびは ほねが ひとつ すくないので、ゆびさきの かんせつは ひとつだけ',
    box: '0 0 320 210',
    svg: `
      ${(() => { const x = 60, yb = 190, len = 150; return `<path class="pale" d="${fpath(x, yb, len, 40)}"/><path class="ln thin" d="${fpath(x, yb, len, 40)}"/>
        <path class="ln s-red" d="M${x - 20} ${yb - len * 0.76}h40M${x - 20} ${yb - len * 0.45}h40"/>
        ${T(x + 28, yb - len * 0.76 - 2, 'だい1かんせつ', 'tx-s', 'start')}${T(x + 28, yb - len * 0.76 + 13, '（ディーアイピー）', 'tx-s', 'start')}
        ${T(x + 28, yb - len * 0.45 - 2, 'だい2かんせつ', 'tx-s', 'start')}${T(x + 28, yb - len * 0.45 + 13, '（ピーアイピー）', 'tx-s', 'start')}
        ${T(x, 206, 'ひとさしゆび〜こゆび', 'tx-s')}`; })()}
      ${(() => { const x = 262, yb = 190, len = 100; return `<path class="pale" d="${fpath(x, yb, len, 42)}"/><path class="ln thin" d="${fpath(x, yb, len, 42)}"/>
        <path class="ln s-red" d="M${x - 21} ${yb - len * 0.55}h42"/>
        ${T(x, yb - len - 30, 'アイピー', 'tx-s')}${T(x, yb - len - 14, 'かんせつ', 'tx-s')}${L(`M${x} ${yb - len - 8}V${yb - len * 0.55 - 4}`, 'thin s-soft')}
        ${T(x, 206, 'おやゆび', 'tx-s')}`; })()}`,
  };

  F['fb-joints-table'] = {
    alt: 'おやゆびは ほね 2つで まがる かんせつは ゆびさきの 1つ。ひとさしゆびから こゆびは ほね 3つで、だい1と だい2の 2つ',
    box: '0 0 320 190',
    svg: `
      ${sideFinger(30, 60, 0, 0, 0)}
      ${[94, 134].map(x => `<circle class="red" cx="${x + 30}" cy="60" r="5"/>`).join('')}
      ${T(100, 100, 'ほね 3つ・かんせつ 2つ', 'tx-s')}${T(100, 30, 'ひとさしゆび〜こゆび', 'tx-s')}
      <g transform="translate(30 150)"><rect class="pale" x="0" y="-12" width="76" height="24" rx="12"/><rect class="ln thin" x="0" y="-12" width="76" height="24" rx="12"/><rect class="white" x="5" y="-4" width="66" height="8" rx="4"/><rect class="ln thin" x="5" y="-4" width="66" height="8" rx="4"/>
        <g transform="translate(70 0)"><rect class="pale" x="0" y="-12" width="50" height="24" rx="12"/><rect class="ln thin" x="0" y="-12" width="50" height="24" rx="12"/><rect class="white" x="5" y="-4" width="40" height="8" rx="4"/><rect class="ln thin" x="5" y="-4" width="40" height="8" rx="4"/></g>
        <circle class="red" cx="73" cy="0" r="5"/></g>
      ${T(100, 184, 'おやゆび：ほね 2つ・かんせつ 1つ', 'tx-s')}`,
  };

  F['fb-forearm'] = {
    alt: 'てを にぎる つよい ちからを だす きんにくは、ゆびの なかでは なく、ひじから てくびまでの うで（ぜんわん）に ある',
    box: '0 0 320 230',
    svg: `
      ${hand(110, 110, 0.9)}
      ${arm(110, 110, 110)}
      ${muscle(110, 170, 36, 70)}
      ${T(110, 226, 'ひじ', 'tx-s')}
      ${T(230, 64, 'ゆびの なか', 'tx-s')}${T(230, 82, 'つよい きんにくは', 'tx-s')}${T(230, 98, 'ない', 'tx')}
      ${T(230, 160, 'うで（ぜんわん）', 'tx-s')}${T(230, 178, 'ここに きんにく', 'tx')}
      ${L('M180 172h-46', 'thin s-soft')}`,
  };

  F['fb-tendon-pull'] = {
    alt: 'うでの きんにくが ちぢむと、けんが ひかれて ゆびが まがる。あやつりにんぎょうの いとを ひくのに ちかい',
    box: '0 0 320 200',
    svg: `
      ${sideFinger(150, 70, 0, 0, 0)}
      <path class="pink" d="M20 58h100v24H20Z"/><path class="ln thin" d="M20 58h100v24H20Z"/>
      ${tendon('M120 76H296')}
      ${T(70, 50, 'のびた きんにく', 'tx-s')}
      ${sideFinger(150, 150, 22, 30, 28)}
      <path class="pink" d="M40 136h70v28H40Z"/><path class="ln thin" d="M40 136h70v28H40Z"/>
      ${tendon('M110 156H210')}
      ${A('M92 186H52')}
      ${T(75, 128, 'ちぢむ', 'tx-s')}
      ${T(240, 118, 'ゆびが まがる', 'tx')}`,
  };

  F['fb-two-tendons'] = {
    alt: 'ひとさしゆびから こゆびには、まげる けんが 2ほん ある。ゆびさきの だい1かんせつを まげる けんと、だい2かんせつを まげる けん',
    box: '0 0 320 190',
    svg: `
      ${sideFinger(40, 80, 0, 0, 0)}
      <path d="M30 92H96q12 0 16 4" style="fill:none;stroke:${TEN};stroke-width:4;stroke-linecap:round"/>
      <path d="M30 98H182" style="fill:none;stroke:#c9a640;stroke-width:4;stroke-linecap:round"/>
      <circle class="red" cx="104" cy="96" r="4"/><circle class="blue" cx="182" cy="98" r="4"/>
      ${T(104, 130, 'だい2かんせつを', 'tx-s')}${T(104, 146, 'まげる けん', 'tx-s')}
      ${T(200, 130, 'ゆびさきまで', 'tx-s')}${T(200, 146, 'のびる けん', 'tx-s')}
      ${T(160, 40, 'まげる けんは 2ほん', 'tx')}
      ${T(160, 180, 'だから だい2かんせつだけ まげる ことも できる', 'tx-s')}`,
  };

  F['fb-receptors'] = {
    alt: 'ふれた ことを かんじる しんけいの さきは、ゆびさきでは 1へいほうセンチに やく 241、てのひらでは やく 58。ゆびさきは やく 4ばい こみあって いる',
    box: '0 0 320 200',
    svg: `
      ${box(30, 40, 110, 110, 'pale', 10)}${box(180, 40, 110, 110, 'pale', 10)}
      ${(() => { let s = ''; for (let i = 0; i < 16; i++) for (let j = 0; j < 15; j++) s += `<circle cx="${36 + i * 6.6}" cy="${46 + j * 7}" r="1.8" style="fill:${YEL};stroke:#8a6d1e;stroke-width:.4"/>`; return s; })()}
      ${(() => { let s = ''; for (let i = 0; i < 8; i++) for (let j = 0; j < 7; j++) s += `<circle cx="${190 + i * 13}" cy="${50 + j * 14.5}" r="2.4" style="fill:${YEL};stroke:#8a6d1e;stroke-width:.4"/>`; return s; })()}
      ${T(85, 28, 'ゆびさき', 'tx')}${T(235, 28, 'てのひら', 'tx')}
      ${T(85, 172, 'やく 241', 'tx-b')}${T(235, 172, 'やく 58', 'tx-b')}
      ${T(160, 194, '1へいほうセンチ あたりの かず（みつもり）', 'tx-s')}`,
  };

  F['fb-two-point'] = {
    alt: '2ほんの はりで ふれて 2てんと わかる いちばん みじかい まは、ゆびさきで 2〜3ミリ、うでで 35〜40ミリ',
    box: '0 0 320 200',
    svg: `
      <path class="pale" d="${fpath(70, 180, 120, 50)}"/><path class="ln thin" d="${fpath(70, 180, 120, 50)}"/>
      <circle class="coal" cx="67" cy="90" r="2.5"/><circle class="coal" cx="73" cy="90" r="2.5"/>
      ${T(70, 196, 'ゆびさき 2〜3ミリ', 'tx-s')}
      <path class="pale" d="M150 70h160v60H150Z"/><path class="ln thin" d="M150 70h160M150 130h160"/>
      <circle class="coal" cx="190" cy="100" r="2.5"/><circle class="coal" cx="268" cy="100" r="2.5"/>
      ${L('M190 112v8M268 112v8M190 116h78', 'thin s-soft')}
      ${T(230, 152, 'うで 35〜40ミリ', 'tx-s')}
      ${T(230, 48, 'これより ちかいと 1てんに かんじる', 'tx-s')}`,
  };

  F['fb-thumb-cm'] = {
    alt: 'おやゆびの つけねの おく、てくびに ちかい ところの かんせつ（シーエム かんせつ）は、おやゆびが ほかの ゆびと むきあえるように おおきく うごく',
    box: '0 0 320 220',
    svg: `
      ${hand(170, 200, 1, { bones: true })}
      <circle cx="137" cy="181" r="13" style="fill:none;stroke:#c9634e;stroke-width:3"/>
      <path class="arw" d="M96 150q-30 20 -6 52"/><path class="arw" d="M90 202q-20-26 4-56"/>
      ${T(64, 140, 'よく うごく', 'tx-s')}
      ${T(40, 218, 'シーエム かんせつ', 'tx-s', 'start')}${L('M120 212l12-20', 'thin s-soft')}`,
  };

  F['fb-pinch'] = {
    alt: 'ちいさな ものを つまむ とき、おやゆびの さきと ほかの ゆびの さきが むかいあう',
    box: '0 0 320 190',
    svg: `
      <g transform="translate(178 86) rotate(135)"><path class="pale" d="${fpath(0, 90, 90, 30)}"/><path class="ln thin" d="${fpath(0, 90, 90, 30)}"/></g>
      <g transform="translate(180 122) rotate(53)"><path class="pale" d="${fpath(0, 80, 80, 32)}"/><path class="ln thin" d="${fpath(0, 80, 80, 32)}"/></g>
      <circle class="red" cx="184" cy="104" r="8"/><circle class="ln thin" cx="184" cy="104" r="8"/>
      ${T(250, 60, 'さきと さきで', 'tx-s')}${T(250, 76, 'はさむ', 'tx-s')}
      ${T(60, 70, 'ひとさしゆび', 'tx-s')}${T(60, 164, 'おやゆび', 'tx-s')}`,
  };

  F['fb-creases-womb'] = {
    alt: 'ゆびの かんせつの しわは、よく まげるから できた おりめと おもわれがち。おなかの なかの あかちゃんで しらべると、まげる うごきとは かんけいなく できるようだった',
    box: '0 0 320 200',
    svg: `
      <ellipse class="pink" cx="90" cy="100" rx="70" ry="80" opacity=".35"/><ellipse class="ln thin" cx="90" cy="100" rx="70" ry="80"/>
      ${hand(90, 160, 0.7, { creases: true })}
      ${T(90, 196, 'おなかの なかで できる', 'tx-s')}
      ${T(240, 70, 'まげた から できた？', 'tx-s')}${ng(240, 94)}
      ${T(240, 130, 'まげる まえから', 'tx-s')}${T(240, 146, 'できる', 'tx-s')}${ok(240, 170)}`,
  };

  F['fb-creases-order'] = {
    alt: 'てのひらの しわは にんしん 10〜13しゅうごろ あらわれ、いちばん さいごに できるのが ゆびの かんせつの しわ',
    box: '0 0 320 200',
    svg: `
      ${hand(90, 166, 0.9)}
      ${L('M60 106q20 10 50 -4M64 126q30 -6 58 0', 'thin s-soft')}
      ${hand(240, 166, 0.9, { creases: true })}
      ${L('M210 106q20 10 50 -4M214 126q30 -6 58 0', 'thin s-soft')}
      ${A('M140 110h40')}
      ${T(90, 196, 'てのひらの しわ', 'tx-s')}${T(240, 196, 'さいごに ゆびの しわ', 'tx-s')}
      ${T(160, 18, 'にんしん 10〜13しゅう ごろ', 'tx')}`,
  };

  F['fb-crack-study'] = {
    alt: '50〜89さいの 215にんを しらべると、てに かんせつえんが ある わりあいは、ゆびを ならす ひとで 18.1パーセント、ならさない ひとで 21.5パーセントと ほとんど おなじ',
    box: '0 0 320 200',
    svg: `
      ${L('M40 160H290', '')}
      <rect class="orange" x="80" y="${160 - 18.1 * 5}" width="50" height="${18.1 * 5}"/><rect class="ln thin" x="80" y="${160 - 18.1 * 5}" width="50" height="${18.1 * 5}"/>
      <rect class="gray" x="190" y="${160 - 21.5 * 5}" width="50" height="${21.5 * 5}"/><rect class="ln thin" x="190" y="${160 - 21.5 * 5}" width="50" height="${21.5 * 5}"/>
      ${T(105, 160 - 18.1 * 5 - 8, '18.1%', 'tx')}${T(215, 160 - 21.5 * 5 - 8, '21.5%', 'tx')}
      ${T(105, 178, 'ならす ひと', 'tx-s')}${T(215, 178, 'ならさない ひと', 'tx-s')}
      ${T(160, 24, 'てに かんせつえんが ある わりあい', 'tx-s')}
      ${T(160, 196, 'ほとんど おなじ', 'tx')}`,
  };

  F['fb-crack-mri'] = {
    alt: 'ポキッと なる おとは、かんせつの なかの えきたいに すきまが できる しゅんかんに でて いた。もとから あった あわが はじける おとでは なかった',
    box: '0 0 320 200',
    svg: `
      ${(() => { const j = (x, gap, bubble) => `<rect class="white" x="${x - 20}" y="40" width="40" height="50" rx="14"/><rect class="ln thin" x="${x - 20}" y="40" width="40" height="50" rx="14"/>
        <rect class="white" x="${x - 20}" y="${96 + gap}" width="40" height="50" rx="14"/><rect class="ln thin" x="${x - 20}" y="${96 + gap}" width="40" height="50" rx="14"/>
        <rect class="glass" x="${x - 22}" y="88" width="44" height="${10 + gap}" rx="4" opacity=".8"/>
        ${bubble ? `<ellipse class="white" cx="${x}" cy="${93 + gap / 2}" rx="12" ry="${3 + gap / 3}"/><ellipse class="ln thin" cx="${x}" cy="${93 + gap / 2}" rx="12" ry="${3 + gap / 3}"/>` : ''}`; return j(70, 0, false) + j(160, 12, true) + j(250, 12, true); })()}
      ${A('M98 100h30')}${A('M188 100h30')}
      ${T(70, 172, 'くっついて いる', 'tx-s')}${T(160, 172, 'すきまが できる', 'tx-s')}${T(250, 172, 'すきまが のこる', 'tx-s')}
      ${T(160, 26, 'ポキッ！', 'tx-b')}${L('M160 32v8', 'thin s-soft')}
      ${T(160, 194, 'エムアールアイで 1びょうに 3.2コマ', 'tx-s')}`,
  };

  F['fb-look-creases'] = {
    alt: 'じぶんの てのひらを みて、ゆびの かんせつの しわの すじを かぞえる。おやゆびと ほかの ゆびを くらべる',
    box: '0 0 320 220',
    svg: `
      ${hand(150, 200, 1.05, { creases: true })}
      <circle cx="115" cy="87" r="22" style="fill:none;stroke:#c9634e;stroke-width:2.5;stroke-dasharray:4 3"/>
      <circle cx="89" cy="162" r="16" style="fill:none;stroke:#6a98bd;stroke-width:2.5;stroke-dasharray:4 3"/>
      ${T(250, 70, 'すじは なんぼん？', 'tx-s')}${T(250, 88, 'かんせつと おなじ？', 'tx-s')}
      ${T(50, 210, 'おやゆびは？', 'tx-s')}`,
  };

  F['fb-look-forearm'] = {
    alt: 'てくびに ちかい うでの うちがわを みながら、ゆびを ゆっくり にぎったり ひらいたり すると、うでの ひふの したが うごくのが みえるか みる',
    box: '0 0 320 210',
    svg: `
      ${hand(100, 100, 0.85)}
      ${arm(100, 100, 100)}
      <ellipse cx="100" cy="150" rx="26" ry="34" style="fill:none;stroke:#c9634e;stroke-width:2.5;stroke-dasharray:4 3"/>
      ${T(230, 60, 'ゆっくり にぎる', 'tx-s')}${T(230, 78, '→ ひらく', 'tx-s')}
      ${T(230, 140, 'うでが うごく？', 'tx')}
      ${L('M176 144h-46', 'thin s-soft')}
      ${T(230, 190, 'いたい ときは やめる', 'tx-s')}`,
  };

  // ---------- ことば ----------
  const nameTag = (x, y, s, cls = 'white', w = 100) => `${box(x - w / 2, y - 14, w, 24, cls, 12)}${T(x, y + 3, s, cls === 'white' || cls === 'pale' ? 'tx-s' : 'tx-k')}`;
  F['finger-words'] = {
    alt: 'ゆびは へいあんじだいまで「および」と よばれ、ちゅうせい いごに「ゆび」に なった',
    box: '0 0 320 200',
    svg: `
      ${hand(90, 180, 0.95)}
      ${nameTag(230, 70, 'および', 'yellow', 110)}${T(230, 46, 'へいあんじだいまで', 'tx-s')}
      ${A('M230 92v26')}
      ${nameTag(230, 140, 'ゆび', 'white', 110)}${T(230, 172, 'ちゅうせい いご', 'tx-s')}`,
  };
  F['fw-oyobi'] = {
    alt: 'へいあんじだいの じしょ『わみょうしょう』に あるように、へいあんじだいまで「および」と いった ゆびが、ちゅうせい いごに「ゆび」に なった',
    box: '0 0 320 170',
    svg: `
      ${L('M20 90H300', '')}
      ${[['ならじだい', 40], ['へいあん', 110], ['かまくら', 180], ['むろまち', 230], ['いま', 290]].map(([s, x]) => `${L(`M${x} 84v12`, 'thin')}${T(x, 116, s, 'tx-s')}`).join('')}
      <rect class="yellow" x="24" y="44" width="116" height="26" rx="13"/>${T(82, 62, 'および', 'tx-k')}
      <rect class="green" x="150" y="44" width="150" height="26" rx="13"/>${T(225, 62, 'ゆび', 'tx-w')}
      ${T(160, 150, 'わみょうしょう（へいあんじだいの じしょ）', 'tx-s')}`,
  };
  F['fw-koyubi'] = {
    alt: 'こゆびは、コオヨビ、コオユビ、コユビと かわって きた',
    box: '0 0 320 150',
    svg: `
      ${nameTag(60, 70, 'こおよび', 'yellow', 90)}${A('M108 70h16')}${nameTag(170, 70, 'こおゆび', 'pale', 84)}${A('M214 70h16')}${nameTag(270, 70, 'こゆび', 'green', 76)}
      ${T(160, 30, 'こゆびの よびかたの うつりかわり', 'tx-s')}
      ${T(160, 124, '「お」を「小」と かんちがいした れいも', 'tx-s')}`,
  };
  F['fw-names'] = {
    alt: 'むかしの なまえは、おやゆびが おおおよび、ひとさしゆびが ひとさしの および、なかゆびが なかの および、くすりゆびが ななしの および、こゆびが こおよび',
    box: '0 0 320 230',
    svg: `
      ${hand(160, 220, 1)}
      ${T(40, 110, 'おおおよび', 'tx-s')}${L('M70 116l26 20', 'thin s-soft')}
      ${T(70, 40, 'ひとさしの および', 'tx-s')}${L('M100 46l24 10', 'thin s-soft')}
      ${T(150, 24, 'なかの および', 'tx-s')}
      ${T(250, 40, 'ななしの および', 'tx-s')}${L('M226 46l-46 14', 'thin s-soft')}
      ${T(270, 100, 'こおよび', 'tx-s')}${L('M250 104l-52 20', 'thin s-soft')}`,
  };
  F['fw-oyayubi'] = {
    alt: 'おやゆびは、むかし おおおよび、12せいきごろ おおゆび。おやゆびは げんろくごろから みえ、めいじに おおゆびを おしのけた',
    box: '0 0 320 200',
    svg: `
      ${L('M40 30V180', 'thin s-soft')}
      ${[['むかし', 'おおおよび', 'yellow'], ['12せいきごろ', 'おおゆび', 'pale'], ['げんろくごろ', 'おやゆび（でて くる）', 'white'], ['めいじ', 'おやゆびが ひろまる', 'green']].map(([a, b, c], i) => `<circle class="${c}" cx="40" cy="${40 + i * 44}" r="7"/><circle class="ln thin" cx="40" cy="${40 + i * 44}" r="7"/>${T(56, 36 + i * 44, a, 'tx-s', 'start')}${T(56, 54 + i * 44, b, 'tx', 'start')}`).join('')}`,
  };
  F['fw-hitosashi'] = {
    alt: 'ひとさしゆびは「ひとを ゆびさす ゆび」の いみ',
    box: '0 0 320 180',
    svg: `
      <g transform="translate(70 120)"><path class="pale" d="M-26 -30h40q8 0 8 8v30q0 8-8 8h-40q-8 0-8-8v-30q0-8 8-8Z"/><path class="ln thin" d="M-26 -30h40q8 0 8 8v30q0 8-8 8h-40q-8 0-8-8v-30q0-8 8-8Z"/>
        <path class="yellow" d="M14 -30h70a9 9 0 0 1 0 18h-70Z"/><path class="ln thin" d="M14 -30h70a9 9 0 0 1 0 18h-70Z"/></g>
      ${A('M168 99h40')}
      <circle class="pale" cx="260" cy="70" r="16"/><circle class="ln thin" cx="260" cy="70" r="16"/><path class="blue" d="M240 90h40l6 60h-52Z"/><path class="ln thin" d="M240 90h40l6 60h-52Z"/>
      ${T(110, 40, 'ひとを さす ゆび', 'tx')}`,
  };
  F['fw-nakayubi'] = {
    alt: 'なかゆびは 5ほんの まんなかの ゆびで「なかの および」。15せいきごろ「たけたかゆび（たけの たかい ゆび）」とも よばれた',
    box: '0 0 320 210',
    svg: `
      ${hand(110, 200, 1, { hl: [2] })}
      ${T(240, 60, 'まんなか', 'tx-s')}${T(240, 78, '→ なかの および', 'tx-s')}
      ${T(240, 130, 'いちばん たかい', 'tx-s')}${T(240, 148, '→ たけたかゆび', 'tx-s')}
      ${L('M190 66l-80 -16', 'thin s-soft')}`,
  };
  F['fw-kusuriyubi'] = {
    alt: 'くすりゆびは、むかし くすりを みずに とかしたり つけたり するのに つかったので、この なが ついたと いう。べつめいは べにさしゆび、ななしゆび',
    box: '0 0 320 210',
    svg: `
      ${hand(100, 200, 1, { hl: [3] })}
      <ellipse class="white" cx="240" cy="150" rx="40" ry="12"/><path class="white" d="M200 150v20q40 20 80 0v-20"/><path class="ln thin" d="M200 150v20q40 20 80 0v-20"/><ellipse class="ln thin" cx="240" cy="150" rx="40" ry="12"/>
      <ellipse class="green" cx="240" cy="150" rx="28" ry="7"/>
      ${T(240, 40, 'くすりを とかして', 'tx-s')}${T(240, 58, 'つける ゆび', 'tx-s')}
      ${T(240, 100, 'べにさしゆび', 'tx-s')}${T(240, 116, 'ななしゆび', 'tx-s')}
      ${L('M190 50l-70 10', 'thin s-soft')}`,
  };
  F['fw-kanji'] = {
    alt: '「指」は、ひだりの てへんと、おとを あらわす みぎの「旨（シ）」を くみあわせた じ',
    box: '0 0 320 170',
    svg: `
      ${box(30, 30, 110, 110, 'white', 10)}
      <text class="tx-b" x="85" y="108" text-anchor="middle" style="font-size:72px">指</text>
      ${A('M150 85h24')}
      ${box(184, 30, 50, 50, 'pale', 8)}<text class="tx-b" x="209" y="66" text-anchor="middle" style="font-size:30px">扌</text>
      ${box(244, 30, 50, 50, 'yellow', 8)}<text class="tx-k" x="269" y="66" text-anchor="middle" style="font-size:30px">旨</text>
      ${T(209, 100, 'て', 'tx-s')}${T(269, 100, 'おと「シ」', 'tx-s')}
      ${T(160, 162, 'て ＋ おと を あらわす ぶぶん', 'tx-s')}`,
  };
  const ruler = (x, y, w, cm = 6) => `${box(x, y, w, 30, 'pale', 3)}${Array.from({ length: cm * 10 + 1 }, (_, i) => L(`M${x + i * (w / (cm * 10))} ${y}v${i % 10 === 0 ? 14 : i % 5 === 0 ? 10 : 6}`, 'thin')).join('')}${Array.from({ length: cm + 1 }, (_, i) => T(x + i * (w / cm), y + 26, i, 'tx-s')).join('')}`;
  F['fw-sun'] = {
    alt: 'ながさの たんい「すん」は、もとは ゆびの はば、おやゆびの はばに ちなんだ ながさ。1すんは やく 3.03センチ',
    box: '0 0 320 190',
    svg: `
      ${ruler(20, 130, 280, 6)}
      <rect class="yellow" x="20" y="100" width="${3.03 * 280 / 6}" height="20" rx="4"/><rect class="ln thin" x="20" y="100" width="${3.03 * 280 / 6}" height="20" rx="4"/>
      ${T(20 + 3.03 * 280 / 12, 115, '1すん', 'tx-k')}
      <g transform="translate(${20 + 3.03 * 280 / 12} 98)"><path class="pale" d="M-70 0V-30q0-50 70-50t70 50V0Z"/><path class="ln thin" d="M-70 0V-30q0-50 70-50t70 50V0"/></g>
      ${T(240, 50, 'もとは', 'tx-s')}${T(240, 68, 'おやゆびの はば', 'tx-s')}${T(240, 92, 'やく 3.03センチ', 'tx')}`,
  };
  F['fw-thumb-units'] = {
    alt: 'ほかの くにも、おやゆびの はばから きた たんいが ある。ちゅうごくの すん、ドイツの ダウメン、オランダの ドイム',
    box: '0 0 320 160',
    svg: `
      ${[['ちゅうごく', 'すん', 60], ['ドイツ', 'ダウメン', 160], ['オランダ', 'ドイム', 260]].map(([a, b, x]) => `<g transform="translate(${x} 90)"><path class="pale" d="M-22 0V-30q0-22 22-22t22 22V0Z"/><path class="ln thin" d="M-22 0V-30q0-22 22-22t22 22V0"/>${L('M-22 8h44', 's-red')}</g>${T(x, 124, a, 'tx-s')}${T(x, 142, b, 'tx')}`).join('')}
      ${T(160, 22, 'おやゆびの はばの たんい', 'tx-s')}`,
  };
  F['fw-finger-five'] = {
    alt: 'えいごの フィンガーは、ふるい ゲルマンごの フィングラズに さかのぼる。「5」を あらわす もっと ふるい ことばに つながるかも しれないが、はっきり して いない',
    box: '0 0 320 170',
    svg: `
      ${nameTag(70, 50, 'フィンガー', 'white', 110)}${T(70, 80, 'いまの えいご', 'tx-s')}
      ${A('M128 50h24')}
      ${nameTag(220, 50, 'フィングラズ', 'pale', 120)}${T(220, 80, 'ふるい ゲルマンご', 'tx-s')}
      <path class="arw" d="M220 92v24" style="stroke-dasharray:4 4"/>
      ${nameTag(220, 136, 'ペンクェ「5」', 'yellow', 130)}
      ${T(112, 140, 'かも しれない', 'tx-s', 'end')}${q(130, 136)}`,
  };
  function q(x, y) { return `<circle class="yellow" cx="${x}" cy="${y}" r="11"/><circle class="ln thin" cx="${x}" cy="${y}" r="11"/>${T(x, y + 4, '？', 'tx-k')}`; }
  F['fw-digit'] = {
    alt: 'えいごの デジット（すうじ）は、ラテンごの ディギトゥス（ゆび）から。10より ちいさい すうじを ゆびで かぞえたので、すうじの いみに なった',
    box: '0 0 320 190',
    svg: `
      ${hand(90, 180, 0.85, { hl: [1, 2, 3] })}
      ${T(90, 30, 'ゆびで かぞえる', 'tx-s')}
      ${A('M150 110h30')}
      ${box(196, 70, 104, 70, 'white', 10)}<text class="tx-b" x="248" y="122" text-anchor="middle" style="font-size:44px">3</text>
      ${T(248, 160, 'ディギトゥス（ゆび）', 'tx-s')}${T(248, 178, '→ デジット（すうじ）', 'tx-s')}`,
  };
  F['fw-digital'] = {
    alt: 'デジタルは、えいごでは 15せいきなかばに「10より ちいさい かずの」、1650ねんだいに「ゆびの」、1938ねんから「すうじで あらわす」で コンピューターにも つかわれた',
    box: '0 0 320 240',
    svg: timelineMini([
      ['1400ねんだい なかば', '10より ちいさい かずの'],
      ['1650ねんだい', 'ゆびの'],
      ['1938ねん', 'すうじで あらわす'],
      ['1945ねん ごろ', 'すうじで うごく コンピューター'],
    ]),
  };
  function timelineMini(ev) {
    return `${L(`M40 30V${30 + (ev.length - 1) * 54}`, 'thin s-soft')}${ev.map(([a, b], i) => `<circle class="yellow" cx="40" cy="${30 + i * 54}" r="7"/><circle class="ln thin" cx="40" cy="${30 + i * 54}" r="7"/>${T(56, 26 + i * 54, a, 'tx-s', 'start')}${T(56, 46 + i * 54, b, 'tx', 'start')}`).join('')}`;
  }
  F['fw-look-sun'] = {
    alt: 'じぶんの おやゆびの はばを、ものさしの めもりと くらべる。1すん（やく 3.03センチ）より ほそいか ふといか、よそうしてから みる',
    box: '0 0 320 190',
    svg: `
      ${ruler(20, 120, 280, 6)}
      <g transform="translate(80 116)"><path class="pale" d="M-50 0V-40q0-40 50-40t50 40V0Z"/><path class="ln thin" d="M-50 0V-40q0-40 50-40t50 40V0"/></g>${q(80, 80)}
      ${L(`M${20 + 3.03 * 280 / 6} 100v54`, 's-red')}${T(20 + 3.03 * 280 / 6, 172, '1すん', 'tx-s')}
      ${T(220, 50, 'ほそい？ ふとい？', 'tx')}`,
  };
  F['fw-look-digital'] = {
    alt: 'デジタルの とけいは すうじで、アナログの とけいは はりで じこくを あらわす。ならべて くらべる',
    box: '0 0 320 170',
    svg: `
      <circle class="white" cx="80" cy="80" r="50"/><circle class="ln thin" cx="80" cy="80" r="50"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return L(`M${80 + Math.sin(a) * 42} ${80 - Math.cos(a) * 42}L${80 + Math.sin(a) * 47} ${80 - Math.cos(a) * 47}`, 'thin'); }).join('')}
      ${L('M80 80V44', '')}${L('M80 80l24 10', '')}
      ${box(180, 50, 120, 60, 'coal', 8)}<text class="tx-b" x="240" y="92" text-anchor="middle" style="fill:#e5b844;font-size:30px">3:15</text>
      ${T(80, 154, 'アナログ（はり）', 'tx-s')}${T(240, 154, 'デジタル（すうじ）', 'tx-s')}`,
  };
})();
