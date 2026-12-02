// じてんしゃ（3）：ことば（バイシクル・ベロシペード・ペニー・ファージング・だるまぐるま・じてんしゃ・チャリンコ・ママチャリ）と
// しるし（はんしゃばんの 4つの いろ、ブレーキ、ベル、しゃどうと ほどう、ヘルメット、ぼうはんとうろく）。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const { bike, wheel, ground, speed } = window.AHA_BICYCLE;
  const { ok, ng, q, person, kid } = window.AHA_CAR;
  const PED = '#e09d62', TIRE = '#6a98bd', RED = '#c9634e', INK = '#2a2924', WOOD = '#b0835a', GRAY = '#8c979b', GND = '#e6dcc4', YEL = '#e5b844';
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const ln = (d, c = INK, w = 3, extra = '') => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${extra}"/>`;
  const head = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#f0d9bd;stroke:${INK};stroke-width:1.2"/>`;
  const tag = (x, y, w, s, c = 'yellow', tc = 'tx-k') => `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="26" rx="13" class="${c}"/><rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="26" rx="13" class="ln thin" style="fill:none"/>${T(x, y + 3, s, tc)}`;
  const book = (x, y, w, h, c = 'pale') => `<path d="M${x} ${y}h${w}v${h}h-${w}Z" class="${c}"/><path class="ln thin" d="M${x} ${y}h${w}v${h}h-${w}Z"/><path class="ln thin" d="M${x + w / 2} ${y}v${h}"/>`;
  const lines = (x, y, w, n, gap = 14) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * gap}h${w}" style="stroke:${GRAY};stroke-width:1.6"/>`).join('');
  // じてんしゃ・ほこうしゃ せんようの あおい ひょうしき
  const sign = (x, y, r) => { const k = r / 36; return `<g transform="translate(${x} ${y}) scale(${f1(k)})"><circle r="36" class="blue"/><circle r="36" class="ln thin" style="fill:none"/>
      <circle cx="-14" cy="-16" r="5" style="fill:#fff"/><path d="M-14 -10v16l-6 14M-14 -2l8 8M-14 6l6 14" style="stroke:#fff;stroke-width:3.4;fill:none;stroke-linecap:round"/>
      <circle cx="6" cy="14" r="7" style="fill:none;stroke:#fff;stroke-width:2.4"/><circle cx="26" cy="14" r="7" style="fill:none;stroke:#fff;stroke-width:2.4"/><path d="M6 14l8 -12h6l6 12M14 2l-2 -4" style="stroke:#fff;stroke-width:2.4;fill:none"/></g>`; };
  const eyeL = (x, y) => `<g transform="translate(${x} ${y})"><path class="white" d="M-18 0c7-11 29-11 36 0c-7 11-29 11-36 0Z"/><path class="ln thin" d="M-18 0c7-11 29-11 36 0c-7 11-29 11-36 0Z"/><circle class="coal" cx="0" cy="0" r="4.5"/></g>`;

  // ================= ことば =================

  F['bicycle-words'] = {
    alt: 'じてんしゃには よびかたが いくつも ある。バイシクル、ベロシペード、じてんしゃ、チャリンコ、ママチャリ',
    svg: `
      ${ground(186)}
      ${bike(108, 166, 1.0, { crank: 40 })}
      ${tag(70, 40, 100, 'バイシクル')}${tag(250, 40, 110, 'ベロシペード', 'pale', 'tx')}
      ${tag(160, 84, 96, 'じてんしゃ', 'blue', 'tx-w')}
      ${tag(58, 112, 96, 'チャリンコ', 'pink')}${tag(266, 112, 96, 'ママチャリ', 'orange')}`,
    box: '0 0 320 210',
  };

  F['bicycle-words-bi'] = {
    alt: 'えいごの バイシクルは フランスごから きた ことばで、バイ（ふたつの）＋サイクル。さんりんしゃの トライシクルの サイクルと おなじ。いちばん ふるい きろくは 1868ねん',
    svg: `
      ${tag(70, 34, 90, 'バイ', 'blue', 'tx-w')}${T(128, 39, '＋', 'tx')}${tag(200, 34, 110, 'サイクル', 'pale', 'tx')}
      ${T(70, 66, 'ふたつの', 'tx-s')}
      ${wheel(60, 116, 22, 8)}${wheel(118, 116, 22, 8)}
      ${T(90, 166, 'ふたつ → バイシクル', 'tx-s')}
      ${wheel(212, 120, 18, 8)}${wheel(258, 120, 18, 8)}${wheel(236, 100, 18, 8)}
      ${T(240, 166, 'みっつ → トライシクル', 'tx-s')}
      ${T(160, 192, 'えいごの いちばん ふるい きろくは 1868ねん', 'tx-s')}`,
    box: '0 0 320 200',
  };

  F['bicycle-words-velo'] = {
    alt: 'ベロシペードは ラテンごの ベロクス（はやい）と ペス（あし）から',
    svg: `
      ${tag(70, 40, 100, 'ベロクス', 'yellow')}${T(160, 45, '＋', 'tx')}${tag(250, 40, 80, 'ペス', 'pink')}
      ${T(70, 74, 'はやい', 'tx-s')}${T(250, 74, 'あし', 'tx-s')}
      ${speed(110, 100, 3)}<circle cx="70" cy="108" r="12" class="yellow"/><circle class="ln thin" cx="70" cy="108" r="12"/>
      <path d="M240 86v26q0 8 8 8h20q6 0 6 -6q0 -6 -8 -8l-12 -4v-16Z" class="pale"/><path class="ln thin" d="M240 86v26q0 8 8 8h20q6 0 6 -6q0 -6 -8 -8l-12 -4v-16Z"/>
      ${A('M160 132v16')}
      ${tag(160, 170, 150, 'ベロシペード', 'blue', 'tx-w')}`,
    box: '0 0 320 196',
  };

  F['bicycle-words-dandy'] = {
    alt: 'ドライスの のりものは、フランスでは はつめいした ひとの なまえから ドライジーネ。イギリスでは 1818ねんごろから、おしゃれな わかい おとこたちが のったので ダンディー・ホース とも よばれた',
    svg: `
      ${ground(164)}
      ${wheel(70, 140, 24, 10)}${wheel(148, 140, 24, 10)}
      ${ln('M66 112H144', WOOD, 6)}${ln('M70 140L78 112M148 140L140 112L136 96', WOOD, 4)}${ln('M128 96h16', INK, 3)}
      ${ln('M96 108L108 72', '#8f83bf', 9)}${head(112, 62)}<rect x="104" y="38" width="16" height="16" class="coal"/><rect x="100" y="52" width="24" height="4" class="coal"/>
      ${ln('M108 76L132 96', '#e8c9a6', 3.5)}${ln('M96 110L104 130L94 164M96 110L118 132L126 164', '#4f565b', 5)}
      ${tag(250, 50, 120, 'ドライジーネ', 'pale', 'tx')}${T(250, 80, 'ドライスの なまえ', 'tx-s')}
      ${tag(250, 120, 140, 'ダンディー・ホース', 'purple', 'tx-w')}${T(250, 150, 'おしゃれな わかもの', 'tx-s')}`,
    box: '0 0 320 190',
  };

  F['bicycle-words-penny'] = {
    alt: 'まえの わが とても おおきく、うしろが ちいさい じてんしゃは、イギリスで いちばん おおきな こうか ペニーと いちばん ちいさな こうか ファージング（1ペニーの 4ぶんの1）を ならべた ように みえるので、ペニー・ファージングと よばれた',
    svg: `
      <circle cx="90" cy="90" r="56" class="orange"/><circle class="ln thin" cx="90" cy="90" r="56"/><circle cx="90" cy="90" r="46" style="fill:none;stroke:#fff;stroke-width:1.6;opacity:.7"/>
      <circle cx="166" cy="132" r="14" class="orange"/><circle class="ln thin" cx="166" cy="132" r="14"/>
      ${T(90, 95, 'ペニー', 'tx-k')}${T(180, 176, 'ファージング', 'tx-s')}
      ${T(80, 170, 'おおきな こうか', 'tx-s')}
      ${T(166, 106, '4ぶんの1', 'tx-s')}
      ${A('M190 60h18')}
      ${wheel(262, 96, 46, 14)}${wheel(214, 132, 10, 6)}
      ${ln('M214 132Q230 60 256 48L262 96', WOOD, 3)}`,
    box: '0 0 320 190',
  };

  F['bicycle-words-daruma'] = {
    alt: 'まえの わが おおきい じてんしゃは、ハイホイールや オーディナリーとも よばれた。にほんでは「だるま じてんしゃ」「だるまぐるま」と よばれた',
    svg: `
      <g transform="translate(70 104)">
        <ellipse cx="0" cy="22" rx="48" ry="44" class="red"/><ellipse class="ln thin" cx="0" cy="22" rx="48" ry="44"/>
        <circle cx="0" cy="-34" r="30" class="red"/><circle class="ln thin" cx="0" cy="-34" r="30"/>
        <ellipse cx="0" cy="-30" rx="20" ry="17" class="pale"/>
        <circle cx="-8" cy="-32" r="3" class="coal"/><circle cx="8" cy="-32" r="3" class="coal"/>
      </g>
      ${T(70, 186, 'だるま', 'tx-s')}
      ${wheel(254, 112, 50, 14)}${wheel(204, 152, 12, 6)}${ln('M204 152Q220 72 248 56L254 112', WOOD, 3)}
      ${T(240, 30, 'だるまぐるま', 'tx')}
      ${T(240, 186, 'ハイホイール・オーディナリー', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['bicycle-words-bukou'] = {
    alt: '「じてんしゃ」と いう ことばの いちばん ふるい つかいかたとして じしょが あげて いるのは、『ぶこうねんぴょう ぞくへん』の めいじ3ねん（1870ねん）の きじ',
    svg: `
      ${book(50, 36, 140, 120)}
      <g>${['じ', 'て', 'ん', 'し', 'ゃ'].map((c, i) => T(160, 62 + i * 18, c, 'tx-s')).join('')}</g>
      <rect x="146" y="44" width="28" height="98" rx="4" style="fill:none;stroke:${RED};stroke-width:2.4"/>
      ${lines(64, 60, 50, 6, 14)}
      ${T(120, 180, '『ぶこうねんぴょう ぞくへん』', 'tx-s')}
      ${T(262, 80, 'めいじ3ねん', 'tx')}${T(262, 104, '（1870ねん）', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['bicycle-words-oldnames'] = {
    alt: 'じてんしゃの まえの よびかた。1865ねんの ほんでは さんりんしゃが「じりんしゃ」、1870ねんの おおさかの きまりでは「せいようしゃ」。ほかに「ひとりぐるま」「じそうしゃ」',
    svg: `
      ${tag(86, 40, 128, 'じりんしゃ', 'yellow')}${T(232, 45, '1865ねん さんりんしゃ', 'tx-s')}
      ${tag(86, 84, 128, 'せいようしゃ', 'blue', 'tx-w')}${T(232, 89, '1870ねん おおさか', 'tx-s')}
      ${tag(86, 128, 128, 'ひとりぐるま', 'pale', 'tx')}
      ${tag(86, 172, 128, 'じそうしゃ', 'pale', 'tx')}
      ${T(232, 154, 'こんな なまえも', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['bicycle-words-dict'] = {
    alt: 'じしょの「ちゃりんこ」には いみが ふたつ。こどもの すりを いう ぬすびとの かくしことばと、じてんしゃの ぞくしょう',
    svg: `
      ${book(30, 30, 260, 140, 'white')}
      ${T(94, 62, 'ちゃりんこ', 'tx')}
      <circle cx="56" cy="96" r="11" class="gray"/>${T(56, 101, '1', 'tx-w')}${T(74, 101, 'こどもの すり', 'tx-s', 'start')}
      <circle cx="56" cy="134" r="11" class="blue"/>${T(56, 139, '2', 'tx-w')}${T(74, 139, 'じてんしゃ', 'tx-s', 'start')}
      ${lines(176, 60, 96, 7, 14)}`,
    box: '0 0 320 190',
  };

  F['bicycle-words-bell'] = {
    alt: '「チャリンコ」の ごげんは よく わかって いない。ベルの「チャリンチャリン」の おと、かんこくごの「チャジョンゴ」、こどもの すり、と いう せつが ある',
    svg: `
      <g transform="translate(60 76)">
        <path d="M-26 14a26 26 0 0 1 52 0Z" class="yellow"/><path class="ln thin" d="M-26 14a26 26 0 0 1 52 0Z"/>
        <rect x="-30" y="14" width="60" height="8" rx="4" class="gray"/><circle cx="0" cy="-14" r="4" class="gray"/>
        <path d="M34 -10q8 10 0 20M42 -16q12 16 0 32" style="fill:none;stroke:${GRAY};stroke-width:2"/>
      </g>
      ${T(60, 132, 'ベルの おと', 'tx-s')}${T(60, 148, 'チャリン', 'tx-s')}
      ${tag(156, 82, 96, 'チャジョンゴ', 'pale', 'tx')}${T(156, 132, 'かんこくご', 'tx-s')}
      ${tag(266, 82, 100, 'こどもの すり', 'gray', 'tx-w')}${T(266, 132, 'かくしことば', 'tx-s')}
      ${q(160, 30)}
      ${T(160, 184, 'どれが ほんとうかは わかって いない', 'tx-s')}`,
    box: '0 0 320 196',
  };

  const mama = (x, y, s = 1) => {
    const P = (a, b) => `${f1(x + a * s)} ${f1(y + b * s)}`;
    return `${wheel(x, y, 30 * s, 10)}${wheel(x + 96 * s, y, 30 * s, 10)}
      <path d="M${P(-30, -4)}A${30 * s} ${30 * s} 0 0 1 ${P(24, -18)}" style="fill:none;stroke:${GRAY};stroke-width:${f1(4 * s)}"/>
      <path d="M${P(66, -18)}A${30 * s} ${30 * s} 0 0 1 ${P(122, -14)}" style="fill:none;stroke:${GRAY};stroke-width:${f1(4 * s)}"/>
      ${ln(`M${P(0, 0)}L${P(30, -40)}M${P(30, -40)}Q${P(36, 4)} ${P(46, 6)}L${P(84, -44)}L${P(96, 0)}`, TIRE, 3.6 * s)}
      <rect x="${f1(x + 22 * s)}" y="${f1(y - 4 * s)}" width="${f1(34 * s)}" height="${f1(14 * s)}" rx="${f1(6 * s)}" class="gray"/>
      ${ln(`M${P(84, -44)}L${P(78, -66)}Q${P(70, -74)} ${P(58, -68)}`, INK, 3 * s)}
      <path d="M${P(88, -60)}h${f1(30 * s)}l${f1(-4 * s)} ${f1(22 * s)}h${f1(-22 * s)}Z" style="fill:none;stroke:${INK};stroke-width:${f1(2.4 * s)}"/>
      <path d="M${P(24, -46)}h${f1(16 * s)}" style="stroke:${INK};stroke-width:${f1(5 * s)};stroke-linecap:round"/>`;
  };

  F['bicycle-words-mamachari'] = {
    alt: 'ママチャリは「ママ」と「チャリ」を くみあわせた よびかた。まえかご、どろよけ、チェーンカバー、てまえに あがった ハンドルが あたりまえに ついた かたち',
    svg: `
      ${ground(170)}
      ${mama(80, 140, 1.25)}
      ${T(280, 30, 'まえかご', 'tx-s')}${A('M262 36L238 60')}
      ${T(150, 26, 'ハンドル', 'tx-s')}${A('M168 32L178 50')}
      ${T(40, 60, 'どろよけ', 'tx-s')}${A('M44 68L58 100')}
      ${T(110, 196, 'チェーンカバー', 'tx-s')}${A('M114 184L118 152')}`,
    box: '0 0 320 204',
  };

  F['bicycle-words-notjis'] = {
    alt: 'ママチャリと いう ことばは、ジス（にほんの こうぎょうの きまり）にも、じてんしゃの こうしきな ものにも のって いない',
    svg: `
      ${book(40, 34, 120, 130, 'white')}
      ${T(70, 66, 'きまり', 'tx-s')}${lines(54, 84, 36, 5, 14)}${lines(114, 70, 36, 6, 14)}
      ${tag(242, 70, 120, 'ママチャリ', 'orange')}
      ${ng(300, 50, 12)}
      ${T(242, 120, 'きまりの ことば', 'tx-s')}${T(242, 136, 'では ない', 'tx-s')}`,
    box: '0 0 320 190',
  };

  F['bicycle-words-keikaisha'] = {
    alt: 'きまりの うえでは、1967ねんの ジスに「けいかいしゃ」が あった。2000ねんの ジスで「けいかいしゃ」と「ミニサイクル」の なまえは なくなった',
    svg: `
      <path d="M30 100H290" style="stroke:${INK};stroke-width:2.4"/>
      <circle cx="80" cy="100" r="8" class="yellow"/><circle class="ln thin" cx="80" cy="100" r="8"/>
      <circle cx="240" cy="100" r="8" class="gray"/><circle class="ln thin" cx="240" cy="100" r="8"/>
      ${T(80, 76, '1967ねん', 'tx')}${tag(80, 140, 120, 'けいかいしゃ', 'blue', 'tx-w')}
      ${T(80, 176, 'つうきん・かいもの', 'tx-s')}
      ${T(240, 76, '2000ねん', 'tx')}${T(240, 136, 'なまえが', 'tx-s')}${T(240, 152, 'なくなる', 'tx-s')}`,
    box: '0 0 320 190',
  };

  F['bicycle-words-look'] = {
    alt: 'ちゅうりんじょうの じてんしゃで、まえかご・どろよけ・チェーンカバー・てまえに あがった ハンドルが よっつとも そろった かたちが なんだい あるか、そろって いない じてんしゃと くらべて かぞえる。さわらず、とおる ひとの じゃまに ならない ところから みるだけ',
    svg: `
      ${ground(164)}
      ${mama(26, 140, 0.62)}${ok(56, 50, 12)}
      ${bike(130, 140, 0.68, { crank: 40, color: '#2e8a63' })}${ng(162, 50, 12)}
      ${mama(220, 140, 0.62)}${ok(250, 50, 12)}
      ${T(160, 190, 'よっつ そろって いるのは なんだい？', 'tx-s')}`,
    box: '0 0 320 200',
  };

  // ================= しるし =================

  // はんしゃばんの ついた じてんしゃ。hi: 'front' | 'rear' | 'pedal' | 'side' | 'all' | 'q'
  const rbike = (x, y, s, hi = 'all') => {
    const P = (a, b) => [x + a * s, y + b * s];
    const mark = (k, px, py, cls, w = 10, h = 7) => {
      const on = hi === 'all' || hi === k;
      if (hi === 'q') return q(px, py);
      return `<rect x="${f1(px - w * s / 2)}" y="${f1(py - h * s / 2)}" width="${f1(w * s)}" height="${f1(h * s)}" rx="2" class="${cls}" ${on ? '' : 'opacity=".35"'}/><rect x="${f1(px - w * s / 2)}" y="${f1(py - h * s / 2)}" width="${f1(w * s)}" height="${f1(h * s)}" rx="2" class="ln thin" style="fill:none"/>${on && hi !== 'all' ? `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(14 * s)}" style="fill:none;stroke:${RED};stroke-width:2.4"/>` : ''}`;
    };
    const fr = P(96, -40), rr = P(-6, -34), pd = P(40 + 13 * Math.cos(70 * Math.PI / 180), 4 + 13 * Math.sin(70 * Math.PI / 180)), sd = P(96, -16);
    return `${bike(x, y, s, { crank: 70 })}
      ${mark('front', fr[0], fr[1], 'white')}
      ${mark('rear', rr[0], rr[1], 'red')}
      ${mark('pedal', pd[0], pd[1], 'yellow', 8, 5)}
      ${mark('side', sd[0], sd[1], 'yellow', 5, 10)}`;
  };

  F['bicycle-rules'] = {
    alt: 'じてんしゃの はんしゃばん。まえは しろ、うしろは あか、ペダルは きいろ、しゃりんの よこは しろか きいろ',
    svg: `
      ${ground(170)}
      ${rbike(70, 140, 1.5, 'all')}
      ${T(252, 30, 'まえ しろ', 'tx-s')}${T(36, 30, 'うしろ あか', 'tx-s', 'start')}
      ${T(170, 196, 'ペダル きいろ', 'tx-s')}${T(300, 120, 'よこ', 'tx-s', 'end')}`,
    box: '0 0 320 204',
  };
  F['bicycle-rules-front'] = {
    alt: 'まえの はんしゃばん（フロントリフレクター）の はんしゃこうは しろ',
    svg: `${ground(170)}${rbike(70, 140, 1.5, 'front')}${T(250, 30, 'まえ ＝ しろ', 'tx')}`,
    box: '0 0 320 196',
  };
  F['bicycle-rules-rear'] = {
    alt: 'うしろの はんしゃばん（リアリフレクター）の はんしゃこうは あか',
    svg: `${ground(170)}${rbike(70, 140, 1.5, 'rear')}${T(80, 30, 'うしろ ＝ あか', 'tx')}`,
    box: '0 0 320 196',
  };
  F['bicycle-rules-pedal'] = {
    alt: 'ペダルの はんしゃばん（ペダルリフレクター）の はんしゃこうは きいろ。こぐと ペダルと いっしょに うえしたに うごく',
    svg: `${ground(170)}${rbike(70, 140, 1.5, 'pedal')}${T(240, 30, 'ペダル ＝ きいろ', 'tx')}`,
    box: '0 0 320 196',
  };
  F['bicycle-rules-side'] = {
    alt: 'よこの はんしゃばん（サイドリフレクター）は じてんしゃの よこか しゃりんに つけ、はんしゃこうは 1しょくで しろ または きいろ',
    svg: `${ground(170)}${rbike(70, 140, 1.5, 'side')}${T(150, 30, 'よこ ＝ しろ か きいろ', 'tx')}`,
    box: '0 0 320 196',
  };

  F['bicycle-rules-100m'] = {
    alt: 'よる、うしろ 100メートルの ところから じどうしゃの ライトで てらした とき、はんしゃした ひかりが よく みえる こと。ひかりを きた ほうへ かえして、うんてんする ひとに みせる',
    svg: `
      <rect x="0" y="0" width="320" height="200" rx="8" style="fill:#3d4650"/>
      <rect x="8" y="150" width="304" height="40" rx="6" style="fill:#59616b"/>
      <g transform="translate(20 124)"><rect x="0" y="0" width="70" height="26" rx="8" class="blue"/><rect x="12" y="-14" width="40" height="16" rx="6" class="glass"/><circle cx="16" cy="28" r="8" class="coal"/><circle cx="56" cy="28" r="8" class="coal"/><circle cx="68" cy="10" r="5" class="yellow"/></g>
      <path d="M92 132L250 120V150L92 138Z" style="fill:#f6e9a8;opacity:.5"/>
      ${ln('M250 130L96 128', RED, 2.6, ';stroke-dasharray:6 4')}${A('M108 128h-12')}
      <g opacity=".95">${bike(256, 146, 0.42, { crank: 40, color: '#c8ccd0' })}</g>
      <rect x="248" y="126" width="9" height="7" rx="2" class="red"/>
      <path d="M100 176H250" style="stroke:#fff;stroke-width:2"/><path d="M100 170v12M250 170v12" style="stroke:#fff;stroke-width:2"/>
      <text class="tx-w" x="175" y="168" text-anchor="middle">100メートル</text>
      <text class="tx-w" x="160" y="40" text-anchor="middle">ライトの ひかりを かえす</text>`,
  };

  F['bicycle-rules-brake'] = {
    alt: 'ブレーキは まえの タイヤと うしろの タイヤの りょうほうに かかり、じそく 10キロで はしって いる とき 3メートル いないで とまれる こと',
    svg: `
      ${ground(150)}
      ${bike(40, 124, 1.0, { crank: 40 })}
      <rect x="126" y="88" width="10" height="16" rx="2" class="red"/><rect x="34" y="88" width="10" height="16" rx="2" class="red"/>
      ${T(40, 64, 'うしろ', 'tx-s')}${T(132, 64, 'まえ', 'tx-s')}
      ${ln('M176 172H296', RED, 4)}<path d="M176 164v16M296 164v16" style="stroke:${RED};stroke-width:3"/>
      ${T(236, 194, '3メートル いない', 'tx-s')}
      <rect x="290" y="96" width="8" height="54" class="gray"/>
      ${T(240, 40, 'じそく 10キロ', 'tx')}`,
    box: '0 0 320 204',
  };

  F['bicycle-rules-brake25'] = {
    alt: 'ジスの かいせいあんの しけんでは、かわいた みちを じそく 25キロで はしり、まえと うしろの ブレーキで 7メートル いない、うしろ だけなら 15メートル いないで とまる こと',
    svg: `
      ${T(16, 36, 'ほうりつ 10キロ', 'tx-s', 'start')}<rect x="130" y="24" width="${f1(3 * 11)}" height="16" rx="3" class="blue"/>${T(170, 37, '3メートル', 'tx-s', 'start')}
      ${T(16, 86, 'ジス 25キロ', 'tx-s', 'start')}${T(16, 102, 'まえと うしろ', 'tx-s', 'start')}<rect x="130" y="80" width="${f1(7 * 11)}" height="16" rx="3" class="orange"/>${T(214, 93, '7メートル', 'tx-s', 'start')}
      ${T(16, 146, 'ジス 25キロ', 'tx-s', 'start')}${T(16, 162, 'うしろ だけ', 'tx-s', 'start')}<rect x="130" y="140" width="${f1(15 * 11)}" height="16" rx="3" class="red"/>${T(296, 172, '15メートル', 'tx-s', 'end')}
      <path d="M130 16V186" style="stroke:${INK};stroke-width:2"/>
      ${T(200, 194, 'とまるまでの ながさ', 'tx-s')}`,
    box: '0 0 320 204',
  };

  F['bicycle-rules-bell'] = {
    alt: 'ジスは「じてんしゃには ベル または ブザーを そなえなければ ならない」と きめて いる',
    svg: `
      <g transform="translate(110 100) scale(1.6)">
        <path d="M-26 14a26 26 0 0 1 52 0Z" class="yellow"/><path class="ln thin" d="M-26 14a26 26 0 0 1 52 0Z"/>
        <rect x="-30" y="14" width="60" height="8" rx="4" class="gray"/><circle cx="0" cy="-14" r="4" class="gray"/>
        <rect x="-6" y="22" width="12" height="20" class="gray"/>
      </g>
      ${ok(220, 70, 14)}
      ${T(240, 120, 'ベル または', 'tx-s')}${T(240, 136, 'ブザーを つける', 'tx-s')}`,
  };

  F['bicycle-rules-bell-no'] = {
    alt: 'ベルは、ほうれいで ならす ように きめられて いる ばあいと、きけんを ふせぐ ために しかたが ない とき いがいは ならしては いけない。まえを あるく ひとを ベルで どかすのは いはん',
    svg: `
      ${ground(160)}
      ${bike(40, 136, 0.9, { rider: true, crank: 40 })}
      ${T(118, 50, 'チリン', 'tx-s')}${ng(150, 44, 12)}
      ${person(236, 160, 1.0, 'pink')}${person(276, 160, 0.9, 'green')}
      ${T(160, 188, 'ベルで ひとを どかすのは だめ', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['bicycle-rules-five'] = {
    alt: 'じてんしゃ あんぜんりよう ごそく。しゃどうが げんそくで ひだりがわ、ほどうは れいがいで ほこうしゃ ゆうせん。こうさてんでは しんごうと いちじていし。よるは ライト。のんで のらない。ヘルメット',
    svg: `
      ${[['1', 'しゃどうの ひだり', 'blue'], ['2', 'しんごうと いちじていし', 'red'], ['3', 'よるは ライト', 'yellow'], ['4', 'のんだら のらない', 'purple'], ['5', 'ヘルメット', 'green']].map(([n, t, c], i) => `<circle cx="40" cy="${30 + i * 34}" r="12" class="${c}"/>${T(40, 35 + i * 34, n, 'tx-k')}${T(62, 35 + i * 34, t, 'tx-s', 'start')}`).join('')}
      ${T(250, 196, 'ほどうは れいがい', 'tx-s')}`,
    box: '0 0 320 204',
  };

  F['bicycle-rules-sidewalk'] = {
    alt: 'ほどうを はしって よいのは、ひょうしきで みとめられて いる とき、13さい みまんの こどもや 70さい いじょうの ひと、からだの ふじゆうな ひとが のる ときなど。ほどうでは しゃどうよりを ゆっくり はしる',
    svg: `
      <rect x="8" y="120" width="304" height="40" style="fill:#d8d4cc"/>
      <rect x="8" y="70" width="304" height="50" style="fill:#efe7d4"/><path class="ln thin" d="M8 120H312"/>
      <path d="M8 104H312" style="stroke:${GRAY};stroke-width:1.4;stroke-dasharray:6 6"/>
      ${bike(40, 110, 0.48, { crank: 40 })}${kid(100, 112, 0.9, 'yellow')}
      ${T(150, 150, 'しゃどう', 'tx-s')}${T(260, 90, 'ほどう', 'tx-s')}
      ${sign(270, 36, 26)}
      ${T(84, 30, '13さい みまん', 'tx-s')}${T(84, 50, '70さい いじょう', 'tx-s')}
      ${T(160, 186, 'しゃどうよりを ゆっくり', 'tx-s')}${A('M120 176L84 112')}`,
    box: '0 0 320 196',
  };

  F['bicycle-rules-1970'] = {
    alt: 'じてんしゃが ほどうを はしれる ように なったのは 1970ねんの どうろこうつうほうの かいせい。こうつうじこの しぼうしゃが しじょう さいたの 1まん6765にんに なった ころで、じてんしゃを じどうしゃと わける きんきゅうたいさく だった',
    svg: `
      <path d="M30 160H170" class="ln thin"/>
      ${[[40, 70], [70, 90], [100, 110], [130, 128]].map(([x, h], i) => `<rect x="${x}" y="${160 - h}" width="22" height="${h}" rx="3" class="${i === 3 ? 'red' : 'gray'}"/>`).join('')}
      ${T(140, 24, '1まん6765にん', 'tx-s')}${A('M140 30V60')}
      ${T(100, 182, 'じこの しぼうしゃが ふえた', 'tx-s')}
      ${A('M180 100h20')}
      ${sign(256, 90, 36)}
      ${T(256, 150, '1970ねん', 'tx')}${T(256, 172, 'ほどうへ わける', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['bicycle-rules-helmet'] = {
    alt: '2023ねん4がつ1にちから、すべての ねんれいの じてんしゃに のる ひとに、ヘルメットを かぶる ように つとめる ぎむ（どりょくぎむ）が できた',
    svg: `
      <g transform="translate(110 120)">
        <path d="M-70 0a70 64 0 0 1 140 0Z" class="green"/><path class="ln thin" d="M-70 0a70 64 0 0 1 140 0Z"/>
        <path d="M-40 -46q40 -20 80 0" style="fill:none;stroke:#fff;stroke-width:4;opacity:.7"/>
        <rect x="-74" y="-2" width="148" height="10" rx="5" class="gray"/>
        <path d="M-50 8q50 50 100 0" style="fill:none;stroke:${INK};stroke-width:2.4"/>
      </g>
      ${T(256, 76, '2023ねん', 'tx')}${T(256, 100, '4がつ1にち', 'tx-s')}
      ${T(256, 130, 'すべての ねんれい', 'tx-s')}${T(256, 150, 'どりょくぎむ', 'tx-s')}`,
  };

  F['bicycle-rules-bouhan'] = {
    alt: 'じてんしゃを かったら、ぼうはんとうろくを うける ことが ほうりつで りようしゃの ぎむに なって いる',
    svg: `
      ${ln('M40 150L150 40H290', TIRE, 14)}
      <g transform="rotate(-45 95 95)"><rect x="55" y="80" width="80" height="30" rx="5" class="yellow"/><rect x="55" y="80" width="80" height="30" rx="5" class="ln thin" style="fill:none"/>${T(95, 100, 'ぼうはん', 'tx-k')}</g>
      ${T(220, 120, 'ぼうはんとうろくは', 'tx-s')}${T(220, 146, 'ぎむ', 'tx')}`,
    box: '0 0 320 190',
  };

  F['bicycle-rules-look'] = {
    alt: 'とめて ある じてんしゃの はんしゃばんを さがす。まえ・うしろ・ペダル・しゃりんの 4かしょの いろを、しろ・あか・きいろの どれか よそうしてから みて たしかめる。さわらず みるだけ',
    svg: `
      ${ground(170)}
      ${rbike(80, 140, 1.4, 'q')}
      ${eyeL(36, 60)}
      ${T(230, 196, 'なにいろ？ よそうしてから みる', 'tx-s')}`,
    box: '0 0 320 204',
  };
})();
