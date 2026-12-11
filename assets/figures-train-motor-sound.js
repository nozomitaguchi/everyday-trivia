// でんしゃの「ウィーン」: インバーターが でんきを こまかく つけけし → モーターの てつの しんが のびちぢみ して なる「じれいおん」。はやく なるほど たかく なる。けいきゅうの「うたう でんしゃ」。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const R = (x, y, w, h, c, rx = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const wheel = (x, y, r = 10) => `<circle class="coal" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/><circle class="gray" cx="${x}" cy="${y}" r="${r * 0.35}"/>`;
  const train = (x, y, w = 150, c = 'blue') => `${R(x, y, w, 44, c, 8)}${[0, 1, 2, 3].map(i => `<rect class="glass" x="${x + 12 + i * (w - 24) / 4}" y="${y + 8}" width="${(w - 24) / 4 - 8}" height="14" rx="2"/>`).join('')}${wheel(x + 24, y + 52)}${wheel(x + 48, y + 52)}${wheel(x + w - 48, y + 52)}${wheel(x + w - 24, y + 52)}`;
  const rail = (x0, x1, y) => `<rect class="gray" x="${x0}" y="${y}" width="${x1 - x0}" height="6"/><rect class="ln thin" x="${x0}" y="${y}" width="${x1 - x0}" height="6"/>`;
  // おんぷ
  const note = (x, y, c = 'red') => `<ellipse class="${c}" cx="${x}" cy="${y}" rx="6" ry="4.5" transform="rotate(-20 ${x} ${y})"/><path class="ln thin" d="M${x + 5} ${y - 1}V${y - 22}"/>`;
  // のぼる おんぷ
  const notesUp = (x, y, n = 5, dx = 18, dy = 8) => [...Array(n)].map((_, i) => note(x + i * dx, y - i * dy)).join('');
  // おとの なみ
  const waves = (x, y, n = 3) => [...Array(n)].map((_, i) => `<path class="ln thin s-red" d="M${x + i * 9} ${y - 10 - i * 4}q${8 + i * 2} ${10 + i * 4} 0 ${20 + i * 8}"/>`).join('');
  // みみ
  const ear = (x, y) => `<path class="pale" d="M${x} ${y - 18}c14 0 20 10 18 20c-2 10-10 10-10 18c0 6-8 6-10 0"/><path class="ln thin" d="M${x} ${y - 18}c14 0 20 10 18 20c-2 10-10 10-10 18c0 6-8 6-10 0M${x + 4} ${y - 6}c6 0 8 6 4 10"/>`;
  // モーター（よこから）
  const motor = (x, y, r = 34) => `<circle class="gray" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/><circle class="white" cx="${x}" cy="${y}" r="${r * 0.55}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r * 0.55}"/><circle class="orange" cx="${x}" cy="${y}" r="${r * 0.4}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r * 0.4}"/>`;
  // くけいの なみ（つけけし）
  const pulses = (x, y, w, n, h = 24) => { const s = w / n; let d = `M${x} ${y}`; for (let i = 0; i < n; i++) d += `v${-h}h${s / 2}v${h}h${s / 2}`; return `<path class="ln s-blue" d="${d}" style="stroke-width:2"/>`; };
  // ばー
  const bar = (x, base, h, c, w = 40) => R(x, base - h, w, h, c, 3);

  F['train-motor-sound'] = {
    alt: 'でんしゃが うごきだすと、ゆかの したから ウィーンと おとが して、だんだん たかく なる。なんの おと？',
    svg: `
      ${train(30, 92, 170)}
      ${rail(0, 320, 152)}
      ${A('M210 120H250')}
      ${notesUp(214, 74, 5, 20, 10)}
      ${T(110, 44, 'ウィーン', 'tx-b')}
      ${T(160, 188, 'この おとは なに？', 'tx')}`,
  };
  F['tms-inverter'] = {
    alt: 'でんせんの でんきは インバーターで はやさを かえられる こうりゅうに なって、モーターを まわす',
    svg: `
      ${R(10, 70, 76, 44, 'yellow', 6)}${T(48, 97, 'でんせん', 'tx-s')}
      ${A('M88 92H112')}
      ${R(114, 62, 96, 60, 'blue', 6)}${T(162, 97, 'インバーター', 'tx-w')}
      ${A('M212 92H236')}
      ${motor(276, 92, 32)}
      ${T(276, 148, 'モーター', 'tx-s')}
      ${T(162, 40, 'でんきの はやさを かえる', 'tx')}
      ${T(160, 180, 'まわる はやさを きめる', 'tx-s')}`,
  };
  F['tms-switching'] = {
    alt: 'インバーターは でんきを とても はやく つけたり けしたり する。1びょうに 1800かいの ものも ある',
    svg: `
      ${T(160, 40, 'つけたり けしたり', 'tx')}
      ${L('M20 120H300', 'thin s-soft')}
      ${pulses(60, 120, 240, 12, 40)}
      ${T(14, 84, 'つけ', 'tx-s', 'start')}${T(14, 136, 'けし', 'tx-s', 'start')}
      ${T(160, 176, '1びょうに 1800かい（ひたちの しりょう）', 'tx-s')}`,
  };
  F['tms-ripple'] = {
    alt: 'つけけしで つくった でんきには こまかい ギザギザが のこり、それが モーターで おとに なる',
    svg: `
      <path class="ln s-soft" d="M20 100C60 40 100 40 140 100S220 160 260 100" style="stroke-width:6;opacity:.5"/>
      <path class="ln s-red" d="M20 100l6-12l4 6l6-14l4 6l6-12l4 6l6-10l4 4l6-6l4 2l6-2l4 2l6 4l4-2l6 10l4-4l6 12l4-6l6 14l4-6l6 12l4-6l6 14l4-6l6 10l4-4l6 6l4-2l6 2l4-2l6-4l4 2l6-10l4 4l6-12l4 6l6-14"/>
      ${A('M264 100H278')}${waves(284, 100)}
      ${T(150, 36, 'こまかい ギザギザ', 'tx')}
      ${T(160, 180, 'でんきの ふるえが おとに なる', 'tx-s')}`,
  };
  F['tms-core'] = {
    alt: 'モーターの てつの しんが でんきの ふるえで すこし のびちぢみ して、スピーカーのように くうきを ゆらす',
    svg: `
      <circle class="ln thin dash" cx="120" cy="100" r="58"/>
      <circle class="ln thin dash" cx="120" cy="100" r="46"/>
      ${motor(120, 100, 52)}
      ${A('M120 32V22')}${A('M120 168V178')}${A('M52 100H42')}${A('M188 100H198')}
      ${waves(216, 100, 4)}
      ${T(260, 54, 'くうきが', 'tx-s')}${T(260, 70, 'ゆれる', 'tx-s')}
      ${T(120, 194, 'てつの しんが のびちぢみ', 'tx-s')}`,
  };
  F['tms-pitch-up'] = {
    alt: 'でんしゃが はやく なるほど、でんきの ふるえが はやく なって、おとが たかく なる',
    svg: `
      ${L('M50 160H290M50 160V30', 'ln')}
      ${A('M50 160H300')}${A('M50 160V24')}
      <path class="ln s-red" d="M60 150L280 50" style="stroke-width:3"/>
      ${note(110, 120)}${note(170, 96)}${note(230, 70)}
      ${T(270, 182, 'はやさ', 'tx-s')}
      ${T(58, 22, 'おとの たかさ', 'tx-s', 'start')}
      ${T(200, 140, 'はやい ほど たかい', 'tx')}`,
  };
  F['tms-mode'] = {
    alt: 'とちゅうで インバーターの つけけしの しかたが きりかわると、おとの かんじが かわる',
    svg: `
      ${L('M40 160H290M40 160V30', 'ln')}
      <path class="ln s-red" d="M50 150L120 110M120 90L200 60M200 80L280 46" style="stroke-width:3"/>
      <circle class="ln s-yellow" cx="120" cy="100" r="16" style="stroke-width:2"/>
      <circle class="ln s-yellow" cx="200" cy="70" r="16" style="stroke-width:2"/>
      ${T(160, 30, 'きりかわる ところ', 'tx')}
      ${T(270, 182, 'はやさ', 'tx-s')}
      ${T(160, 196, 'おとの かんじが かわる', 'tx-s')}`,
  };
  F['tms-doremi'] = {
    alt: 'けいきゅうの いちぶの でんしゃは、うごきだす とき ファソラシドレミファソと うたう ように きこえた',
    svg: `
      ${train(10, 120, 140, 'red')}
      ${rail(0, 320, 180)}
      ${['ファ', 'ソ', 'ラ', 'シ', 'ド', 'レ', 'ミ', 'ファ', 'ソー'].map((s, i) => `${note(160 + i * 18, 140 - i * 12)}${T(166 + i * 18, 160 - i * 12, s, 'tx-s')}`).join('')}
      ${T(90, 40, 'うたう でんしゃ', 'tx')}`,
  };
  F['tms-tuned'] = {
    alt: 'うたは べつの スピーカーで ならして いたのでは ない。もともと でる モーターの おとが おんかいの ように きこえた',
    svg: `
      ${R(20, 70, 90, 50, 'blue', 6)}${T(65, 100, 'インバーター', 'tx-w')}
      ${A('M112 95H140')}
      ${motor(176, 95, 30)}
      ${notesUp(220, 104, 4, 18, 12)}
      ${T(160, 40, 'もともと でる おと', 'tx')}
      ${T(160, 160, 'べつの スピーカーでは ない', 'tx-s')}
      ${T(160, 184, 'しくみの こまかい ところは よく わからない', 'tx-s')}`,
  };
  F['tms-e501'] = {
    alt: 'おなじ うたう インバーターは、ジェイアールひがしにほんの じょうばんせんの でんしゃにも つかわれた',
    svg: `
      ${train(10, 60, 140, 'red')}${T(80, 140, 'けいきゅう', 'tx-s')}
      ${train(170, 60, 140, 'green')}${T(240, 140, 'じょうばんせん・みとせん', 'tx-s')}
      ${notesUp(40, 44, 4, 16, 6)}${notesUp(200, 44, 4, 16, 6)}
      ${T(160, 182, 'どちらも うたった', 'tx')}`,
  };
  F['tms-timeline'] = window.AHA_TIMELINE([
    { y: '1998', t: 'けいきゅうの でんしゃに', t2: 'うたう インバーター', c: 'red' },
    { y: '2008', t: 'きかいの こうかんで', t2: 'すこしずつ へる', c: 'yellow' },
    { y: '2021', t: 'さいごの へんせいも', t2: 'うたいおえる', c: 'gray' },
  ], 'けいきゅうの うたう でんしゃ。1998ねんに はじまり、2008ねんから へりはじめ、2021ねんに さいごの へんせいが うたいおえた');
  F['tms-gto-igbt'] = {
    alt: 'ふるい そし ジーティーオーより、あたらしい アイジービーティーの ほうが はやく つけけし できる',
    svg: `
      ${T(20, 44, 'ジーティーオー', 'tx-s', 'start')}
      ${pulses(130, 66, 170, 4, 26)}
      ${T(20, 120, 'アイジービーティー', 'tx-s', 'start')}
      ${pulses(130, 142, 170, 12, 26)}
      ${T(214, 86, 'ゆっくり', 'tx-s')}${T(214, 162, 'はやい', 'tx-s')}
      ${T(160, 192, 'はやく つけけし できる', 'tx')}`,
  };
  F['tms-quieter'] = {
    alt: 'あたらしい でんしゃの おとは きこえない たかさに なったのではない。きこえる たかさの まま ちいさく なった',
    svg: `
      ${L('M30 150H200', 'thin')}
      ${bar(50, 150, 100, 'red')}${T(70, 168, 'まえ', 'tx-s')}
      ${bar(130, 150, 40, 'blue')}${T(150, 168, 'あと', 'tx-s')}
      ${A('M100 60L134 102')}
      ${T(116, 34, 'ちいさく なった', 'tx')}
      ${ear(256, 92)}
      ${T(264, 150, 'まだ', 'tx-s')}${T(264, 166, 'きこえる', 'tx-s')}
      ${T(160, 194, '1800ヘルツは きこえる たかさ', 'tx-s')}`,
  };
  F['tms-sic'] = {
    alt: 'ジーティーオー、アイジービーティー、エスアイシーと、あたらしい そしに なるほど でんしゃの おとは しずかに なってきた',
    svg: `
      ${L('M20 150H300', 'thin')}
      ${bar(40, 150, 100, 'red', 60)}${T(70, 170, 'ジーティーオー', 'tx-s')}
      ${bar(130, 150, 60, 'orange', 60)}${T(160, 170, 'アイジービーティー', 'tx-s')}
      ${bar(220, 150, 30, 'blue', 60)}${T(250, 170, 'エスアイシー', 'tx-s')}
      ${A('M70 36L250 100')}
      ${T(160, 30, 'どんどん しずかに', 'tx')}`,
  };
  F['tms-look'] = {
    alt: 'えきの ホームの きいろい せんの うちがわで、うごきだす でんしゃの おとが たかく なって いくのを きく',
    svg: `
      ${train(10, 50, 160)}
      ${notesUp(190, 70, 5, 20, 8)}
      ${R(0, 116, 320, 70, 'pale')}
      <rect class="yellow" x="0" y="124" width="320" height="8"/>
      <g transform="translate(160 176)"><circle class="pale" cx="0" cy="-36" r="9"/><circle class="ln thin" cx="0" cy="-36" r="9"/><path class="green" d="M-9 -26h18l3 24h-24Z"/><path class="ln thin" d="M-9 -26h18l3 24h-24Z"/></g>
      ${T(240, 166, 'きいろい せんの', 'tx-s')}${T(240, 182, 'うちがわで きく', 'tx-s')}`,
  };
})();
