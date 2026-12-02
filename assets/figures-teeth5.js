// は（5）: はの ことば（trivia/teeth-words.md）。にゅうし → ミルクの は → おちる は → えいきゅうし → ひきうす → モーラー → けんし・いときりば
// → ケイナイン → インサイザー → おやしらず → ウィズダム → トゥースと ティース → デント → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const H = window.AHA_TEETH2 || {};
  const none = () => '';
  const T = H.T || ((x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`);
  const A = H.A || (d => `<path class="arw" d="${d}"/>`);
  const L = H.L || ((d, cls = 'ln thin') => `<path class="${cls}" d="${d}"/>`);
  const C = H.C || { enamel: '#fffdf8', dentin: '#f0dca0', paper: '#faf6ec', gum: '#e3aab2', skin: '#f3c9b5' };
  const K = H.K || '#2a2924';
  const STK = H.STK || `stroke:${K};stroke-width:1.6;stroke-linejoin:round`;
  const bg = H.bg || none, side = H.side || none, mirror = H.mirror || none, face = H.face || none, ng = H.ng || none;
  const STONE = '#b9b2a2', STONED = '#8f897b', DOG = '#d9a86c';

  const card = (x, y, w, h, title, lines) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:#fffdf8;${STK}"/>${T(x + 14, y + 26, title, 'tx-b', 'start')}${lines.map((t, i) => T(x + 14, y + 52 + i * 20, t, 'tx-s', 'start')).join('')}`;
  const tag = (x, y, word, from, note = '') => `<rect x="${x - 64}" y="${y - 18}" width="128" height="28" rx="14" style="fill:#cde2e8;${STK}"/>${T(x, y + 1, word, 'tx-k')}${from ? T(x, y + 30, from, 'tx-s') : ''}${note ? T(x, y + 46, note, 'tx-s') : ''}`;
  const smallTooth = (x, y, s = 1, fill = C.enamel) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0Q-22 -40 0 -40Q22 -40 22 0L18 30Q0 38-18 30Z" style="fill:${fill};${STK}" vector-effect="non-scaling-stroke"/></g>`;
  const millstone = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-50 10V30Q0 46 50 30V10Z" style="fill:${STONED};${STK}" vector-effect="non-scaling-stroke"/><ellipse cx="0" cy="10" rx="50" ry="14" style="fill:${STONE};${STK}" vector-effect="non-scaling-stroke"/>
    <path d="M-44 -6V8Q0 22 44 8V-6Z" style="fill:${STONED};${STK}" vector-effect="non-scaling-stroke"/><ellipse cx="0" cy="-6" rx="44" ry="12" style="fill:${STONE};${STK}" vector-effect="non-scaling-stroke"/>
    <ellipse cx="0" cy="-6" rx="6" ry="2.5" class="coal"/><path d="M30 -10V-34" style="stroke:#7a5a3a;stroke-width:6;stroke-linecap:round"/></g>`;
  const dog = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -10Q-30 -40 0 -40Q26 -40 34 -14L50 -6Q54 6 40 10L0 14Q-30 14-30 -10Z" style="fill:${DOG};${STK}" vector-effect="non-scaling-stroke"/><path d="M-24 -36L-34 -60L-10 -40Z" style="fill:${DOG};${STK}" vector-effect="non-scaling-stroke"/><circle cx="10" cy="-22" r="3" class="coal"/><circle cx="50" cy="-4" r="4" class="coal"/><path d="M26 10L30 22L34 10Z" style="fill:#fffdf8;${STK}" vector-effect="non-scaling-stroke"/></g>`;

  // ---------- にゅうし・えいきゅうし ----------
  F['twd-nyushi'] = {
    alt: 'にゅうしは、ほにゅうるいで ふつう 1かい はえかわる はの うち、さいしょに はえる は。「だつらくし」とも よばれる。1872ねんの いがくの ことばの ほん『いごるいじゅう』が でてくる',
    box: '0 0 320 190',
    svg: `${bg(190)}${card(20, 24, 200, 130, 'にゅうし', ['さいしょに はえる は', 'べつの よびかた：だつらくし', '1872ねん『いごるいじゅう』'])}
      ${smallTooth(268, 100, 1.1)}${T(268, 160, 'こどもの は', 'tx-s')}`,
  };
  const bottle = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-16" y="-34" width="32" height="70" rx="8" style="fill:#fffdf8;${STK}"/><rect x="-10" y="-46" width="20" height="14" rx="3" style="fill:#cde2e8;${STK}"/></g>`;
  F['twd-milk'] = {
    alt: 'えいごでは、こどもの はを ミルク トゥース（ちちの は、1738ねんから）、ベイビー トゥース（あかちゃんの は、1834ねんから）、ディシジュアス トゥース（1755ねんから）と よぶ',
    box: '0 0 320 200',
    svg: `${bg(200)}${bottle(40, 70)}${smallTooth(40, 160, 0.7)}
      ${[['ミルク トゥース', 'ちちの は', '1738'], ['ディシジュアス トゥース', 'おちる は', '1755'], ['ベイビー トゥース', 'あかちゃんの は', '1834']].map(([w, m, y], i) => `
        ${T(90, 44 + i * 52, w, 'tx', 'start')}${T(90, 62 + i * 52, m, 'tx-s', 'start')}${T(300, 62 + i * 52, `${y}ねん〜`, 'tx-s', 'end')}`).join('')}`,
  };
  const tree = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-6" y="0" width="12" height="50" style="fill:#b0835a;${STK}"/><path d="M-30 4Q-40 -30 0 -44Q40 -30 30 4Z" style="fill:#e09d62;${STK}"/></g>`;
  const leaf = (x, y, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 -7Q6 0 0 7Q-6 0 0 -7Z" style="fill:#e5b844;${STK}"/>`;
  F['twd-deciduous'] = {
    alt: 'ディシジュアスは ラテンごの デキデレ（おちる）から きた ことば。まいとし はを おとす き（らくようじゅ）にも、ある ときに ぬける はにも つかう',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${tree(80, 80)}${leaf(60, 112, 30)}${leaf(104, 128, -20)}${leaf(76, 150, 60)}
      ${T(80, 182, 'はを おとす き', 'tx-s')}
      ${T(160, 40, 'ディシジュアス', 'tx-b')}${T(160, 60, '＝ おちる', 'tx')}
      ${smallTooth(240, 110, 0.9)}${A('M240 144V164')}${T(240, 182, 'ぬける は', 'tx-s')}`,
  };
  F['twd-eikyushi'] = {
    alt: 'えいきゅうしは、にゅうしと いれかわってからは はえかわらず、いっしょう つかう は。えいごの パーマネント トゥース（ずっとの は）は 1799ねんから',
    box: '0 0 320 180',
    svg: `${bg(180)}${smallTooth(70, 100, 1.2, '#f7efd8')}
      ${T(70, 156, 'おとなの は', 'tx-s')}
      ${T(140, 60, 'えいきゅうし', 'tx-b', 'start')}${T(140, 82, 'いっしょう つかう は', 'tx-s', 'start')}
      ${T(140, 120, 'パーマネント トゥース', 'tx', 'start')}${T(140, 140, 'ずっとの は（1799ねん〜）', 'tx-s', 'start')}`,
  };

  // ---------- しゅるいの なまえ ----------
  const molarTop = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-30" width="68" height="60" rx="16" style="fill:#fffdf8;${STK}" vector-effect="non-scaling-stroke"/><path d="M-30 0Q-14 -6 0 0Q14 6 30 0M0 -26Q-6 0 0 26" style="fill:none;stroke:${K};stroke-width:1.4" vector-effect="non-scaling-stroke"/>${[[-16, -14], [16, -14], [-16, 14], [16, 14]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" style="fill:#f0e8d4;stroke:${K};stroke-width:1" vector-effect="non-scaling-stroke"/>`).join('')}</g>`;
  F['twd-usu'] = {
    alt: 'きゅうしは、かたちと はたらきが ひきうすに にて いる ことから ついた なまえ。「おくば」「うすば」とも いう',
    box: '0 0 320 200',
    svg: `${bg(200)}${millstone(80, 96, 1)}${T(80, 156, 'ひきうす', 'tx')}${T(80, 174, 'すりあわせて こなに', 'tx-s')}
      ${T(160, 100, '≒', 'tx-b')}
      ${molarTop(240, 92, 1)}${T(240, 156, 'きゅうし（うえから）', 'tx')}${T(240, 174, 'おくば・うすば', 'tx-s')}`,
  };
  F['twd-molar'] = {
    alt: 'えいごの モーラーも、ラテンごの モラリス（ひきうすの）、もとは モラ（いしうす）から きた。にっぽんごと えいごで、おなじ「うす」の みたて',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${tag(78, 50, 'モラ（ラテンご）', 'いしうす')}${A('M146 46h22')}${tag(242, 50, 'モーラー（えいご）', 'おくば')}
      ${millstone(90, 140, 0.6)}${molarTop(250, 136, 0.7)}
      ${T(160, 182, 'どちらも「うす」の は', 'tx-s')}`,
  };
  const thread = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${y1 - 20} ${x2} ${y2}" style="fill:none;stroke:#c9634e;stroke-width:2"/>`;
  F['twd-kenshi'] = {
    alt: 'けんしは まえばと おくばの あいだの は。いとを きるのに つかう ところから「いときりば」とも いう。にくを たべる どうぶつでは おおきく そだって きばに なる。ならびから はみでて はえた けんしは「やえば」',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${side(70, 40, 'canine', 1, '#e3aab2', false)}${thread(20, 40, 66, 40)}${thread(76, 40, 120, 52)}
      ${T(70, 116, 'いときりば', 'tx')}
      ${dog(220, 90, 1)}${T(220, 140, 'イヌの きば', 'tx-s')}
      ${T(160, 178, 'はみでた けんし ＝ やえば', 'tx-s')}`,
  };
  F['twd-canine'] = {
    alt: 'えいごの ケイナインは、ラテンごの カニヌス（いぬの）、カニス（いぬ）から。にっぽんごの「けんし」と おなじく「いぬの は」と いう いみ',
    box: '0 0 320 200',
    svg: `${bg(200)}${tag(78, 50, 'カニス（ラテンご）', 'いぬ')}${A('M146 46h22')}${tag(242, 50, 'ケイナイン（えいご）', 'けんし')}
      ${dog(84, 150, 0.8)}${side(242, 110, 'canine', 0.7, '#e3aab2', false)}
      ${T(160, 190, 'にっぽんごも えいごも「いぬの は」', 'tx-s')}`,
  };
  F['twd-incisor'] = {
    alt: 'せっし・もんしは、はの れつの まんなかで ものを かみきる は。えいごの インサイザーは、ラテンごの インキデレ（きりこむ）から つくった「きる もの」と いう ことば',
    box: '0 0 320 190',
    svg: `${bg(190)}${tag(78, 50, 'インキデレ', 'ラテンご：きりこむ')}${A('M146 46h22')}${tag(242, 50, 'インサイザー', 'きる もの ＝ せっし')}
      ${side(160, 110, 'incisor', 0.9, '#cde2e8', false)}
      <path d="M120 112H200" style="stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>
      ${T(160, 182, 'まんなかで かみきる は', 'tx-s')}`,
  };

  // ---------- おやしらず ----------
  F['twd-oyashirazu'] = {
    alt: 'おやしらずは、いちばん おそく はえる うえした ひだりみぎ 4ほんの おくば。もとは「おやしらずば」で、1595ねんの じしょに でて くる。20さいごろ おとなに なってから はえる ことが おおいので、「ちし」や「おやしらず」と よばれる',
    box: '0 0 320 210',
    svg: `${bg(210)}
      ${Array.from({ length: 16 }, (_, i) => { const sd = i < 8 ? -1 : 1, k = i % 8; const a = [84, 73, 62, 51, 40, 27, 13, -1][k] * Math.PI / 180; const x = 100 + sd * Math.cos(a) * 70, y = 150 - Math.sin(a) * 100; const w = k > 4 ? 9 : 7; return `<rect x="${x - w}" y="${y - w}" width="${w * 2}" height="${w * 2}" rx="4" style="fill:${k === 7 ? '#e09d62' : '#fffdf8'};${STK}${k === 7 ? '' : ''}"/>`; }).join('')}
      ${T(100, 186, 'いちばん おくが おやしらず', 'tx-s')}
      ${T(188, 60, '1595ねんの じしょ', 'tx', 'start')}${T(188, 78, '「おやしらずば」', 'tx-s', 'start')}
      ${T(188, 120, '20さいごろ', 'tx', 'start')}${T(188, 138, 'おとなに なって', 'tx-s', 'start')}${T(188, 154, 'から はえる', 'tx-s', 'start')}`,
  };
  F['twd-wisdom'] = {
    alt: 'えいごでは ウィズダム トゥース（ちえの は）と よび、1824ねんから つかわれて いる。にっぽんごの「ちし」「ちえば」と おなじ「ちえ」の なまえ',
    box: '0 0 320 180',
    svg: `${bg(180)}${tag(78, 60, 'ウィズダム トゥース', 'ちえの は', '1824ねん〜')}${T(160, 66, '＝', 'tx-b')}${tag(242, 60, 'ちし・ちえば', 'にっぽんご')}
      ${T(160, 150, 'どちらも いちばん おくの は', 'tx-s')}`,
  };

  // ---------- えいごの tooth ----------
  F['twd-teeth'] = {
    alt: 'えいごの トゥース（は）は、ふるい えいごで トース、ふくすうは テース。フット→フィート、グース→ギース、マウス→マイスと おなじく、まんなかの おとが かわる ふくすう',
    box: '0 0 320 210',
    svg: `${bg(210)}
      ${[['トゥース', 'ティース', 'は'], ['フット', 'フィート', 'あし'], ['グース', 'ギース', 'がちょう'], ['マウス', 'マイス', 'ねずみ']].map(([a, b, m], i) => `
        ${T(110, 46 + i * 40, a, i ? 'tx' : 'tx-b', 'end')}${A(`M120 ${41 + i * 40}h34`)}${T(166, 46 + i * 40, b, i ? 'tx' : 'tx-b', 'start')}${T(300, 46 + i * 40, m, 'tx-s', 'end')}`).join('')}
      ${T(160, 200, '1つ → 2つ いじょう：まんなかの おとが かわる', 'tx-s')}`,
  };
  F['twd-dent'] = {
    alt: 'トゥースは、ラテンごの デンス（デント）、ギリシャごの オドゥス（オドント）と、もとは おなじ なかまの ことば。はいしゃさんの デンティストは フランスごの デント（は）から',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${smallTooth(160, 100, 0.7)}${T(160, 190, 'もとは おなじ なかまの ことば', 'tx-s')}
      ${tag(70, 40, 'トゥース', 'えいご')}${tag(250, 40, 'デンス・デント', 'ラテンご')}${tag(70, 130, 'オドゥス', 'ギリシャご')}${tag(250, 130, 'デンティスト', 'はいしゃさん')}`,
  };

  // ---------- みてみよう ----------
  F['twd-look-canine'] = {
    alt: 'かがみで いときりば（けんし）を みつける。まえから 3ばんめの とがった は。イヌの しゃしんの きばと くらべる。ほんものの イヌの くちには かおを ちかづけない',
    box: '0 0 320 210',
    svg: `${bg(210)}${mirror(16, 20, 150, 170)}${face(91, 104, 54)}
      <circle cx="${91 - 2.5 * 54 / 6.4}" cy="116" r="8" style="fill:none;stroke:#c9634e;stroke-width:2.2"/>
      <rect x="196" y="40" width="108" height="90" rx="6" style="fill:#fffdf8;${STK}"/>${dog(246, 96, 0.8)}
      ${T(250, 150, 'イヌの きばと', 'tx-s')}${T(250, 166, 'くらべる', 'tx-s')}
      ${T(91, 204, 'まえから 3ばんめ', 'tx-s')}`,
  };
  F['twd-look-usu'] = {
    alt: 'いしうすの しゃしんを みかけたら、じぶんの おくばの うえの めんと くらべる。どこが うすに にて いるか、よそうして から みる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <rect x="20" y="30" width="130" height="110" rx="6" style="fill:#fffdf8;${STK}"/>${millstone(85, 90, 0.8)}
      ${molarTop(234, 86, 0.9)}
      ${T(85, 162, 'うすの しゃしん', 'tx-s')}${T(234, 162, 'じぶんの おくば', 'tx-s')}
      ${T(160, 182, 'どこが にてる？', 'tx')}`,
  };
})();
