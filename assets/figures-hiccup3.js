// しゃっくり（3）：ことば（さくり → しゃくり → しゃっくり、なくことと おなじ ことば、ほかの くにの おとまね）。
// いろの やくそくは figures-hiccup.js と おなじ（すう いきは あお、ヒックの ふきだしは きいろ）。じは かなだけ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const IN = '#6a98bd';
  const RED = '#c9634e';
  const GRAY = '#8c979b';
  const go = (d, col, w = 3.5, dash = '') => {
    const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
    const x2 = n[n.length - 2], y2 = n[n.length - 1], x1 = n[n.length - 4], y1 = n[n.length - 3];
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), si = Math.sin(a);
    const L = 9 + w * 1.4, H = 4 + w;
    const tx = x2 + c * L * 0.5, ty = y2 + si * L * 0.5, bx = tx - c * L, by = ty - si * L;
    const head = `<path d="M${tx.toFixed(1)} ${ty.toFixed(1)}L${(bx - si * H).toFixed(1)} ${(by + c * H).toFixed(1)}L${(bx + si * H).toFixed(1)} ${(by - c * H).toFixed(1)}Z" style="fill:${col};stroke:none"/>`;
    return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>${head}`;
  };
  const cross = (x, y, r = 9) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke:${RED};stroke-width:4;stroke-linecap:round"/>`;
  const burst = (x, y, r = 30, cls = 'yellow') => {
    let d = '';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2, rr = i % 2 ? r * 0.72 : r;
      d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr * 1.35).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`;
    }
    return `<path class="${cls}" d="${d}Z"/><path class="ln thin" d="${d}Z"/>`;
  };
  // じの カード（しろい ふだに くろい じ）
  const card = (x, y, w, h, s, c = 'tx-k') => `<rect class="white" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>${T(x + w / 2, y + h / 2 + 5, s, c)}`;
  // いろの ついた ふだ
  const tag = (x, y, w, h, s, cls) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>${T(x + w / 2, y + h / 2 + 5, s, 'tx-k')}`;
  // まえむきの かお。(x,y) が かおの まんなか。o.cry: なみだ、o.hic: くちを まるく
  const face = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <circle class="pale" cx="0" cy="0" r="30"/><circle class="ln thin" cx="0" cy="0" r="30"/>
      <path d="M-30-6C-30-30 30-30 30-6C22-18 -22-18 -30-6Z" style="fill:#b0835a"/>
      ${o.cry ? '<path class="ln thin" d="M-15-2q5 4 10 0M5-2q5 4 10 0"/><path d="M-12 6q-3 8 0 10q3-2 0-10Z" style="fill:#6a98bd"/><path d="M12 6q-3 8 0 10q3-2 0-10Z" style="fill:#6a98bd"/>'
        : '<circle class="coal" cx="-10" cy="-2" r="2.6" style="stroke:none"/><circle class="coal" cx="10" cy="-2" r="2.6" style="stroke:none"/>'}
      ${o.hic ? '<ellipse class="red" cx="0" cy="15" rx="4.5" ry="5"/>' : o.cry ? '<path class="ln thin" d="M-7 18q7-6 14 0"/>' : '<path class="ln thin" d="M-6 15h12"/>'}
    </g>`;
  // まきもの（むかしの じしょ）
  const book = (x, y, w, h) => `<rect class="pale" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>
      <path class="ln thin" d="M${x + w / 2} ${y}v${h}"/>
      ${[0, 1, 2].map(i => `<path d="M${x + 10 + i * 10} ${y + 12}v${h - 24}" style="stroke:${GRAY};stroke-width:2;stroke-dasharray:4 4"/>`).join('')}`;

  F['hiccup-words'] = {
    alt: 'しゃっくりの なまえは、むかしは「さくり」。「さくり」が「しゃくり」、「しゃっくり」と かわった',
    box: '0 0 320 150',
    svg: `${tag(14, 40, 80, 44, 'さくり', 'pale')}${go('M100 62L116 62', GRAY, 2.5)}
      ${tag(124, 40, 80, 44, 'しゃくり', 'yellow')}${go('M210 62L226 62', GRAY, 2.5)}
      ${tag(234, 40, 76, 44, 'しゃっくり', 'orange')}
      ${T(54, 110, 'へいあん じだい', 'tx-s')}${T(164, 110, 'かまくら じだい', 'tx-s')}${T(272, 110, 'いま', 'tx-s')}`
  };
  F['hw-wamyosho'] = {
    alt: 'へいあん じだいの じしょ『わみょうるいじゅしょう』（934ねんごろ）に、しゃっくりの なまえ「さくり」が でて くる',
    box: '0 0 320 180',
    svg: `${book(40, 26, 110, 120)}
      ${T(95, 166, '934ねんごろの じしょ', 'tx-s')}
      ${go('M160 86L186 86', GRAY, 2.5)}
      ${card(196, 60, 104, 52, 'さくり', 'tx-b')}
      ${T(248, 136, 'しゃっくりの なまえ', 'tx-s')}`
  };
  F['hw-sakuru'] = {
    alt: 'うごきの ことば「さくる」は、いきを きゅうに すいこむ こと、しゃっくりを する こと、しゃくりあげて なく こと',
    box: '0 0 320 200',
    svg: `${card(110, 14, 100, 40, 'さくる', 'tx-b')}
      ${go('M140 60L76 92', GRAY, 2)}${go('M180 60L244 92', GRAY, 2)}
      ${face(70, 132, 0.9, { hic: true })}${burst(30, 98, 18)}${T(30, 102, 'ヒック', 'tx-s')}
      ${face(250, 132, 0.9, { cry: true })}
      ${T(70, 186, 'しゃっくりを する', 'tx-s')}${T(250, 186, 'しゃくりあげて なく', 'tx-s')}`
  };
  F['hw-change'] = {
    alt: 'なまえの かわりかた。さくり（934ねんごろ）→ しゃくり（1235〜38ねんの ほん）→ しゃっくり（いま）',
    box: '0 0 320 210',
    svg: `${[['さくり', '934ねんごろ', 'pale'], ['しゃくり', '1235〜38ねん', 'yellow'], ['しゃっくり', 'いま', 'orange']].map(([w, y, c], i) => {
      const yy = 14 + i * 66;
      return `${tag(30, yy, 120, 44, w, c)}${T(170, yy + 27, y, 'tx', 'start')}${i < 2 ? go(`M90 ${yy + 48}L90 ${yy + 60}`, GRAY, 2.5) : ''}`;
    }).join('')}`
  };
  F['hw-sa-sha'] = {
    alt: '「さ」が「しゃ」に かわり、ちいさい「っ」が はいって「しゃっくり」に なった',
    box: '0 0 320 170',
    svg: `${T(60, 50, 'さ くり', 'tx-b')}${go('M100 44L122 44', GRAY, 2)}${T(180, 50, 'しゃ くり', 'tx-b')}
      <circle cx="152" cy="44" r="18" style="fill:none;stroke:${RED};stroke-width:2.5"/>
      ${T(180, 110, 'しゃ っ くり', 'tx-b')}${go('M180 62L180 86', GRAY, 2)}
      <circle cx="181" cy="104" r="14" style="fill:none;stroke:${RED};stroke-width:2.5"/>
      ${T(160, 152, 'ちいさい「っ」が はいった', 'tx-s')}`
  };
  F['hw-sob'] = {
    alt: 'ないた あとの「ヒクッ」も、しゃっくりの「ヒック」も、むかしは おなじ「さくり」と よんだ',
    box: '0 0 320 190',
    svg: `${face(80, 80, 1, { cry: true })}${T(80, 136, 'ないた あとの', 'tx-s')}${T(80, 152, 'ヒクッ', 'tx')}
      ${face(240, 80, 1, { hic: true })}${burst(282, 34, 18)}${T(282, 38, 'ヒック', 'tx-s')}${T(240, 136, 'しゃっくりの', 'tx-s')}${T(240, 152, 'ヒック', 'tx')}
      ${go('M100 174L124 174', GRAY, 2)}${go('M220 174L196 174', GRAY, 2)}
      <rect class="pale" x="132" y="160" width="56" height="28" rx="6"/><rect class="ln thin" x="132" y="160" width="56" height="28" rx="6"/>${T(160, 179, 'さくり', 'tx-k')}`
  };
  F['hw-latin'] = {
    alt: 'こだいローマの ことば「シングルトゥス」も、すすりなきと しゃっくりの りょうほうの いみ',
    box: '0 0 320 190',
    svg: `${card(80, 14, 160, 40, 'シングルトゥス', 'tx')}
      ${T(160, 72, 'こだいローマの ことば', 'tx-s')}
      ${go('M130 80L86 104', GRAY, 2)}${go('M190 80L234 104', GRAY, 2)}
      ${face(70, 138, 0.8, { cry: true })}${face(250, 138, 0.8, { hic: true })}
      ${T(70, 182, 'すすりなき', 'tx-s')}${T(250, 182, 'しゃっくり', 'tx-s')}`
  };
  F['hw-inhale'] = {
    alt: 'しゃっくりの「ヒック」も、しゃくりあげる「ヒクッ」も、いきを きゅうに すいこむ ときに なる',
    box: '0 0 320 170',
    svg: `${face(110, 90, 1.1, { hic: true })}
      ${go('M260 80L160 80', IN, 4)}${go('M260 104L166 104', IN, 4)}
      ${T(230, 64, 'すう いき', 'tx-s')}
      ${burst(52, 40, 18)}${T(52, 44, 'ヒック', 'tx-s')}
      ${T(160, 156, 'すう ときに こえが でる', 'tx-s')}`
  };
  F['hw-medical'] = {
    alt: 'おいしゃさんの ことばでは、にほんでは「きつぎゃく」、えいごでは「シングルトゥス」',
    box: '0 0 320 160',
    svg: `${[['にほん', 'きつぎゃく', 'glass'], ['えいご', 'シングルトゥス', 'glass']].map(([l, w, c], i) => {
      const y = 22 + i * 60;
      return `${T(56, y + 27, l, 'tx')}${tag(110, y, 180, 42, w, c)}`;
    }).join('')}
      ${T(160, 150, 'おいしゃさんの よびな', 'tx-s')}`
  };
  F['hw-languages'] = {
    alt: 'ほかの くにの しゃっくり。えいご ヒカップ、フランスご オケ、ドイツご シュルックアウフ。おとを まねた ことばが おおい',
    box: '0 0 320 200',
    svg: `${[['えいご', 'ヒカップ'], ['フランスご', 'オケ'], ['ドイツご', 'シュルックアウフ']].map(([l, w], i) => {
      const y = 16 + i * 52;
      return `${T(16, y + 26, l, 'tx', 'start')}${card(104, y, 144, 38, w, 'tx')}`;
    }).join('')}
      ${burst(294, 98, 18)}${T(294, 102, 'ヒック', 'tx-s')}
      ${T(160, 190, 'おとを まねた なまえが おおい', 'tx-s')}`
  };
  F['hw-hicket'] = {
    alt: 'えいごの むかしの つづりは ばらばら。ヒケット、ヒコット、ヒコップ、ヒクップ。どれも おとを かいた もの',
    box: '0 0 320 170',
    svg: `${['ヒケット', 'ヒコット', 'ヒコップ', 'ヒクップ'].map((w, i) => card(16 + (i % 2) * 150, 16 + Math.floor(i / 2) * 54, 138, 40, w, 'tx')).join('')}
      ${T(160, 140, '1500ねんだいの えいご', 'tx-s')}${T(160, 158, 'どれも おとを かいた つづり', 'tx-s')}`
  };
  F['hw-hiccough'] = {
    alt: 'せきの「コフ」と おなじ なかまだと おもいこんだ つづりも うまれたが、よみかたは おなじ「ヒカップ」。じしょは まちがいと かいて いる',
    box: '0 0 320 180',
    svg: `${card(20, 20, 130, 40, '〜カップと かく', 'tx')}${card(170, 20, 130, 40, '〜コフと かく', 'tx')}
      ${T(235, 80, 'せきの なかま？', 'tx-s')}${cross(286, 76)}
      ${T(160, 120, 'よみかたは どちらも', 'tx')}${T(160, 144, 'ヒカップ', 'tx-b')}
      ${T(160, 170, 'じしょ：おもいこみの まちがい', 'tx-s')}`
  };
  F['hw-schluck'] = {
    alt: 'ドイツごの じしょは、しゃっくりを「おもわず ぐいっと いきを すいこむ こと」と せつめい して いる',
    box: '0 0 320 170',
    svg: `${card(70, 14, 180, 40, 'シュルックアウフ', 'tx')}
      ${face(100, 112, 0.9, { hic: true })}${go('M270 104L138 104', IN, 4)}
      ${T(214, 88, 'ぐいっと すう', 'tx-s')}
      ${T(160, 164, 'ドイツごの じしょの せつめい', 'tx-s')}`
  };
  F['hw-look'] = {
    alt: 'みてみよう：ないた あとの「ヒクッ」と しゃっくりの「ヒック」の おとを おもいだして くらべる。わらわせたり おどかしたり しない',
    box: '0 0 320 200',
    svg: `${face(80, 70, 0.9, { cry: true })}${face(240, 70, 0.9, { hic: true })}
      ${T(80, 124, 'ヒクッ', 'tx')}${T(240, 124, 'ヒック', 'tx')}
      ${T(160, 76, '？', 'tx-b')}
      ${T(160, 156, 'どちらも すう ときに なる？', 'tx')}
      ${T(160, 186, 'おどかさない・わらわせない', 'tx-s')}`
  };
})();
