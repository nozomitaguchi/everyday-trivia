// いぬ（2）: きほん。オオカミから うまれた → しゅるいと かず → たいおんと は → はな（いでんし・2つの みち・はく いき・ぬれた はな）→ みみ → め（2しゅるいの すいたい・あかと みどり・しりょく）。
// 色の約束：いぬ＝ちゃいろ、オオカミ＝はいいろ、すう いき＝あお、はく いき＝オレンジ、におい＝みどり。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const D = window.AHA_DOG || {};
  const dog = D.dog || (() => ''), kid = D.kid || (() => ''), panel = D.panel || (() => ''), dash = D.dash || (() => ''), drop = D.drop || (() => '');
  const C = D.C || { dog: '#d9a46c', dogD: '#a8743f', water: '#6a98bd', warm: '#e09d62', green: '#2e8a63', tongue: '#e88a96', mouth: '#7a3b3b' };
  const A = D.A || (() => '');
  const WOLF = '#9b9a92';
  const ln = 'class="ln thin"';
  const smell = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" class="green"/>`;

  // いぬの あたまを よこから きった え（みぎむき）。うえに においの へや。
  const headCut = () => `
    <path d="M30 160Q20 70 100 52Q170 40 236 58L296 78Q306 92 294 102L240 112L240 124L282 140Q286 154 270 158L170 166Q100 182 30 160Z" style="fill:${C.dog}"/>
    <path ${ln} d="M30 160Q20 70 100 52Q170 40 236 58L296 78Q306 92 294 102L240 112L240 124L282 140Q286 154 270 158L170 166Q100 182 30 160Z"/>
    <path d="M118 70Q190 60 290 82Q296 90 290 96L120 104Z" style="fill:#f4ead8"/><path ${ln} d="M118 70Q190 60 290 82Q296 90 290 96L120 104Z"/>
    <path d="M96 62Q120 52 150 62L148 76Q122 80 100 78Z" style="fill:#f0dcc0"/><path ${ln} d="M96 62Q120 52 150 62L148 76Q122 80 100 78Z"/>
    <circle cx="296" cy="84" r="5" class="coal"/><circle cx="92" cy="86" r="4" class="coal"/>`;

  F['dog-basics'] = {
    alt: 'いぬを よこから みた え。はな、みみ、め、は に しるしが ある。いぬは オオカミから うまれた どうぶつ',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, '#f6ecd9', 0.6)}
      ${dog(130, 132, 1.5, 1, { pant: false })}
      ${dash('M252 84L284 62')}${T(306, 56, 'はな', 'tx', 'end')}
      ${dash('M176 78L150 38')}${T(146, 32, 'みみ', 'tx', 'end')}
      ${dash('M201 82L222 34')}${T(226, 30, 'め', 'tx', 'start')}
      ${T(24, 190, 'においの いでんしは ひとの 2ばい', 'tx-s', 'start')}`,
  };

  F['db-wolf'] = {
    alt: 'ハイイロオオカミから いぬが うまれた。がくめいは カニス・ファミリアリス',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${dog(70, 104, 0.85, 1, { pant: false, fill: WOLF })}
      <path class="arw" d="M150 96H180"/>
      ${dog(234, 104, 0.85, 1, { pant: true })}
      ${T(82, 160, 'ハイイロオオカミ', 'tx')}${T(246, 160, 'いぬ', 'tx')}
      ${T(160, 30, 'カニス・ファミリアリス', 'tx-b')}
      ${T(160, 178, 'オオカミの かちくに なった かたち', 'tx-s')}`,
  };

  F['db-wolf-when'] = {
    alt: 'オオカミから いぬが うまれた ことは はっきり して いる。でも、いつ、どこで、どのように かは、まだ わかって いない',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${dog(70, 96, 0.7, 1, { pant: false, fill: WOLF })}<path class="arw" d="M134 90H160"/>${dog(214, 96, 0.7, 1, { pant: false })}
      ${T(160, 30, 'オオカミ → いぬ は はっきり', 'tx')}
      ${['いつ？', 'どこで？', 'どうやって？'].map((s, i) => `<rect x="${22 + i * 96}" y="138" width="84" height="32" rx="16" class="pale"/>${T(64 + i * 96, 159, s, 'tx-k')}`).join('')}`,
  };

  F['db-first'] = {
    alt: 'いぬは ひとが さいしょに かちくに した どうぶつ。ウシや ヒツジなどの かちくより なんぜんねんも はやい',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, '#ffffff', 0.5)}
      <path class="ln thin s-soft" d="M20 110H300"/><path class="arw" d="M280 110H300"/>
      ${dog(70, 72, 0.6, 1, { pant: false })}
      <rect x="200" y="62" width="60" height="30" rx="12" class="white"/><rect ${ln} x="200" y="62" width="60" height="30" rx="12"/>
      <path class="ln thin" d="M208 92v14M252 92v14"/><circle class="coal" cx="210" cy="74" r="4"/><circle class="coal" cx="240" cy="70" r="5"/>
      ${T(80, 132, 'いぬ（さいしょ）', 'tx')}${T(230, 132, 'ほかの かちく', 'tx')}
      ${T(160, 30, 'なんぜんねんも はやい', 'tx-b')}
      ${T(160, 156, 'はたけを つくりはじめる より まえ', 'tx-s')}`,
  };

  F['db-breeds'] = {
    alt: 'ちいさな いぬも おおきな いぬも、おなじ いぬ。こくさい ちくけん れんめいは 364の いぬの しゅるいを みとめて いる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${dog(60, 132, 0.45, 1, { pant: false })}
      ${dog(150, 124, 0.75, 1, { pant: false, fill: '#e8d2a8' })}
      ${dog(250, 108, 1.15, 1, { pant: true, fill: '#b98a5e' })}
      <path class="ln thin s-soft" d="M12 152H308"/>
      ${T(160, 32, '364しゅるい', 'tx-b')}
      ${T(160, 178, 'みんな おなじ いぬ', 'tx-s')}`,
  };

  F['db-japan'] = {
    alt: 'にっぽんで かわれて いる いぬは やく 682まんとう。まえの としより 2まん4せんとうほど ふえた',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, '#ffffff', 0.5)}
      ${[0, 1, 2, 3, 4, 5].map((i) => dog(40 + i * 48, 116, 0.38, 1, { pant: i % 2 === 0, fill: i % 3 === 1 ? '#e8d2a8' : C.dog })).join('')}
      ${T(160, 40, 'にっぽんに やく 682まんとう', 'tx-b')}
      ${T(160, 156, 'まえの としより 2まん4せんとう ふえた', 'tx-s')}`,
  };

  F['db-temp'] = {
    alt: 'いぬの へいねつは、おしりで はかる たいおんで 37.5ど から 39.2ど',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <rect x="146" y="20" width="28" height="118" rx="14" class="white"/><rect ${ln} x="146" y="20" width="28" height="118" rx="14"/>
      <circle cx="160" cy="146" r="20" class="red"/><circle ${ln} cx="160" cy="146" r="20"/>
      <rect x="154" y="60" width="12" height="80" class="red"/>
      <rect x="176" y="54" width="20" height="30" rx="3" class="orange" opacity="0.8"/>
      <path class="ln thin" d="M174 54h28M174 84h28"/>
      ${T(208, 58, '39.2ど', 'tx', 'start')}${T(208, 88, '37.5ど', 'tx', 'start')}
      ${T(120, 74, 'へいねつ', 'tx', 'end')}
      ${T(160, 190, 'おしりで はかる たいおん', 'tx-s')}`,
  };

  // は の ならび（うえから みた アーチ）
  const arch = (cx, n, r, c) => Array.from({ length: n }, (_, i) => {
    const a = Math.PI * (0.08 + (0.84 * i) / (n - 1));
    const tx = (cx - Math.cos(a) * r - 4).toFixed(1), ty = (100 - Math.sin(a) * r * 1.1 - 4).toFixed(1);
    return `<rect x="${tx}" y="${ty}" width="8" height="8" rx="3" class="${c}"/><rect class="ln thin" x="${tx}" y="${ty}" width="8" height="8" rx="3"/>`;
  }).join('');
  F['db-teeth'] = {
    alt: 'こいぬの は（にゅうし）は 28ほん、おとなの いぬの は（えいきゅうし）は 42ほん。7かげつまでに おとなの はが そろう',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${arch(80, 14, 56, 'white')}${arch(240, 21, 64, 'white')}
      ${T(80, 96, '28ほん', 'tx-b')}${T(240, 96, '42ほん', 'tx-b')}
      ${T(80, 176, 'こいぬ', 'tx-s')}${T(240, 176, 'おとな（7かげつまでに）', 'tx-s')}
      ${T(80, 140, 'うえと したの あご', 'tx-s')}${T(240, 140, 'うえと したの あご', 'tx-s')}`,
  };

  const bars = (rows, max, y0 = 50) => rows.map((r, i) => {
    const y = y0 + i * 46;
    return `${T(16, y - 6, r.l, 'tx-s', 'start')}
      <rect x="16" y="${y}" width="${(r.a / max) * 220}" height="14" rx="4" style="fill:${C.dog}"/>${T(24 + (r.a / max) * 220, y + 12, r.at, 'tx-s', 'start')}
      <rect x="16" y="${y + 16}" width="${(r.b / max) * 220}" height="14" rx="4" class="green"/>${T(24 + (r.b / max) * 220, y + 28, r.bt, 'tx-s', 'start')}`;
  }).join('');
  F['db-table'] = {
    alt: 'ひとと いぬの くらべ。においの いでんしは いぬ 811 ひと 387。きこえる たかい おとは いぬ 4まん5せん ヘルツ、ひと 2まん3せん ヘルツ。しりょくは いぬ 20/75、ひと 20/20',
    box: '0 0 320 220',
    svg: `${panel(4, 4, 312, 212, '#ffffff', 0.5)}
      <rect x="196" y="12" width="12" height="10" rx="2" style="fill:${C.dog}"/>${T(212, 21, 'いぬ', 'tx-s', 'start')}
      <rect x="246" y="12" width="12" height="10" rx="2" class="green"/>${T(262, 21, 'ひと', 'tx-s', 'start')}
      ${bars([{ l: 'においの いでんし', a: 811, b: 387, at: '811', bt: '387' }], 811, 46)}
      ${bars([{ l: 'きこえる たかい おと', a: 45, b: 23, at: '4まん5せん', bt: '2まん3せん' }], 45, 112)}
      ${T(16, 172, 'こまかい ものを みる ちから', 'tx-s', 'start')}
      <rect x="16" y="178" width="${220 * 20 / 75}" height="14" rx="4" style="fill:${C.dog}"/>${T(24 + 220 * 20 / 75, 190, '20/75', 'tx-s', 'start')}
      <rect x="16" y="194" width="220" height="14" rx="4" class="green"/>${T(244, 206, '20/20', 'tx-s', 'start')}`,
  };

  F['db-genes'] = {
    alt: 'においを つかまえる うけとりてを つくる いでんしは、はたらく ものが いぬ 811、ひと 387。いぬは ひとの 2ばい',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      <rect x="70" y="${150 - 811 / 7}" width="60" height="${811 / 7}" rx="4" style="fill:${C.dog}"/><rect ${ln} x="70" y="${150 - 811 / 7}" width="60" height="${811 / 7}" rx="4"/>
      <rect x="190" y="${150 - 387 / 7}" width="60" height="${387 / 7}" rx="4" class="green"/><rect ${ln} x="190" y="${150 - 387 / 7}" width="60" height="${387 / 7}" rx="4"/>
      ${T(100, 28, '811', 'tx-b')}${T(220, 86, '387', 'tx-b')}
      ${T(100, 168, 'いぬ', 'tx')}${T(220, 168, 'ひと', 'tx')}
      ${T(310, 22, 'においの いでんし', 'tx-s', 'end')}`,
  };

  F['db-cells'] = {
    alt: 'いぬの はなの おくには、においを かんじる しんけいの さいぼうが なんおくこも ある',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}${headCut()}
      ${Array.from({ length: 40 }, (_, i) => `<circle cx="${124 + (i % 10) * 9 + ((i / 10) | 0) % 2 * 4}" cy="${66 + ((i / 10) | 0) * 4}" r="1.6" class="green"/>`).join('')}
      ${dash('M124 64L80 28')}${T(70, 24, 'においを かんじる さいぼう', 'tx-s', 'start')}
      ${T(160, 192, 'なんおくこも ある', 'tx')}`,
  };

  F['db-airflow'] = {
    alt: 'いぬが いきを すうと、はなの なかで くうきが 2つの みちに わかれる。せなかがわの みちは においを おくの へやへ、のこりは はいへ むかう いきの みちへ',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}${headCut()}
      ${A('M300 90Q240 80 200 72Q160 64 132 68', C.green, 3)}
      ${A('M300 92Q230 96 170 98Q110 102 70 122', C.water, 3)}
      ${smell(220, 76)}${smell(180, 70)}
      ${T(122, 40, 'においの みち → おくの へや', 'tx-s', 'middle')}
      ${T(150, 192, 'いきの みち → はいへ', 'tx-s')}
      ${T(310, 124, 'すう', 'tx-s', 'end')}`,
  };

  F['db-exhale'] = {
    alt: 'いきを はく とき、くうきは はなの あなから ななめ したと よこへ ふきだす。はなの すぐ まえの においを ふきとばしにくい',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <ellipse cx="160" cy="70" rx="70" ry="46" style="fill:${C.dog}"/><ellipse ${ln} cx="160" cy="70" rx="70" ry="46"/>
      <path d="M126 70Q160 48 194 70Q194 96 160 100Q126 96 126 70Z" class="coal"/>
      <path d="M140 80q6-8 10 2M180 80q-6-8-10 2" style="fill:none;stroke:#fff;stroke-width:2"/>
      ${A('M140 92Q110 120 70 140', C.warm, 3)}${A('M180 92Q210 120 250 140', C.warm, 3)}
      ${[150, 160, 170].map((x) => smell(x, 150)).join('')}
      ${T(160, 176, 'まえの においは のこる', 'tx-s')}
      ${T(40, 160, 'ななめ したへ', 'tx-s', 'start')}${T(280, 160, 'よこへ', 'tx-s', 'end')}
      ${T(160, 192, 'まえから みた はな', 'tx-s')}`,
  };

  F['db-wetnose'] = {
    alt: 'いぬの はなは みずっぽい えきで しっとり して いる。くうきの なかの においを つかまえやすい。したで はなに ぬりひろげる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      <path d="M40 150Q30 60 120 50L250 70Q290 80 288 110Q284 140 240 146L120 160Z" style="fill:${C.dog}"/><path ${ln} d="M40 150Q30 60 120 50L250 70Q290 80 288 110Q284 140 240 146L120 160Z"/>
      <ellipse cx="270" cy="92" rx="22" ry="18" class="coal"/>
      ${drop(262, 84, 0.9, '#cde2e8')}${drop(280, 100, 0.8, '#cde2e8')}${drop(256, 104, 0.7, '#cde2e8')}
      <path d="M236 140Q270 150 286 122" style="fill:none;stroke:${C.tongue};stroke-width:8;stroke-linecap:round"/>
      ${smell(220, 40)}${smell(196, 30)}${smell(240, 26)}
      ${A('M200 40Q236 50 256 72', C.green, 2)}
      ${T(30, 30, 'しっとりした はな', 'tx', 'start')}${T(30, 48, 'においが くっつきやすい', 'tx-s', 'start')}
      ${T(200, 178, 'したで ぬりひろげる', 'tx-s')}`,
  };

  F['db-hearing'] = {
    alt: 'きこえる おとの たかさ。ひとは 64〜2まん3せん ヘルツ、いぬは 67〜4まん5せん ヘルツ。たかい おとは いぬの ほうが 2ばい ちかく うえまで きこえる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      <path class="ln thin s-soft" d="M40 140H300"/>
      ${[0, 10, 20, 30, 40, 50].map((k) => `<path class="ln thin s-soft" d="M${40 + k * 5} 136v8"/>${T(40 + k * 5, 158, k === 0 ? '0' : `${k}せん`.replace('10せん', '1まん').replace('20せん', '2まん').replace('30せん', '3まん').replace('40せん', '4まん').replace('50せん', '5まん'), 'tx-s')}`).join('')}
      ${T(40, 58, 'いぬ 67〜4まん5せん', 'tx-s', 'start')}<rect x="40" y="64" width="${45 * 5}" height="16" rx="5" style="fill:${C.dog}"/>
      ${T(40, 100, 'ひと 64〜2まん3せん', 'tx-s', 'start')}<rect x="40" y="106" width="${23 * 5}" height="16" rx="5" class="green"/>
      ${T(160, 32, 'きこえる いちばん たかい おと', 'tx')}
      ${T(300, 172, 'ヘルツ', 'tx-s', 'end')}`,
  };

  const curve = (peak, c) => {
    const x = 40 + ((peak - 400) / 300) * 240;
    return `<path d="M${Math.max(20, x - 60)} 140Q${x} 0 ${x + 60} 140" style="fill:${c};fill-opacity:0.35;stroke:${c};stroke-width:2"/>`;
  };
  F['db-cones'] = {
    alt: 'いぬの めの いろを かんじる さいぼう（すいたい）は 2しゅるい。ひとつは むらさきの ひかり、もうひとつは きみどりの ひかりに いちばん よく はんのうする',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      <defs><linearGradient id="dbspec" x1="0" x2="1"><stop offset="0" stop-color="#8f83bf"/><stop offset="0.3" stop-color="#6a98bd"/><stop offset="0.55" stop-color="#2e8a63"/><stop offset="0.75" stop-color="#e5b844"/><stop offset="1" stop-color="#c9634e"/></linearGradient></defs>
      ${['#8f83bf', '#6a98bd', '#2e8a63', '#9bb84a', '#e5b844', '#e09d62', '#c9634e'].map((c, i) => `<rect x="${40 + i * 240 / 7}" y="146" width="${240 / 7 + 0.5}" height="12" style="fill:${c}"/>`).join('')}
      ${curve(432, '#8f83bf')}${curve(555, '#9bb84a')}
      ${T(70, 30, 'むらさき', 'tx-s')}${T(70, 44, '430くらい', 'tx-s')}
      ${T(250, 30, 'きみどり', 'tx-s')}${T(250, 44, '555くらい', 'tx-s')}
      ${T(160, 176, 'いぬの すいたいは 2しゅるい（ナノメートル）', 'tx-s')}`,
  };

  const grass = (x, w) => `<rect x="${x}" y="110" width="${w}" height="56" rx="6" style="fill:#5c9a4e"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${x + 8 + i * (w - 16) / 9} 112l-3 -10M${x + 12 + i * (w - 16) / 9} 112l3 -9" style="stroke:#3f7a36;stroke-width:2"/>`).join('')}`;
  F['db-redgreen'] = {
    alt: 'しばふの うえの あかい ボール。ひとには あかが めだつ。いぬは あかと みどりの ちがいが みえにくい（ひだりは ひとの いろ、みぎは あかと みどりが にて みえる ようすを あらわした そうぞうの え）',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 150, 172, '#ffffff', 0.5)}${panel(166, 4, 150, 172, '#ffffff', 0.5)}
      ${grass(14, 130)}<circle cx="79" cy="132" r="14" style="fill:#d9443a"/>
      <g style="filter:saturate(0.15)">${grass(176, 130)}</g><rect x="176" y="110" width="130" height="56" rx="6" style="fill:#8f8a5a" opacity="0.85"/><circle cx="241" cy="132" r="14" style="fill:#8a8455"/>
      ${T(79, 40, 'ひと', 'tx')}${T(241, 40, 'いぬ（そうぞう）', 'tx')}
      ${T(79, 60, 'あかが めだつ', 'tx-s')}${T(241, 60, 'にて みえる', 'tx-s')}
      ${T(160, 194, 'あかと みどりの ちがいが みえにくい', 'tx-s')}`,
  };

  F['db-acuity'] = {
    alt: 'しりょく 20/75。ひとが 75フィート（やく23メートル）はなれても みわけられる ものを、いぬは 20フィート（やく6メートル）まで ちかづかないと みわけられない',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      <rect x="284" y="50" width="26" height="70" rx="3" class="white"/><rect ${ln} x="284" y="50" width="26" height="70" rx="3"/>
      ${[[297, 68, 8], [297, 90, 6], [297, 108, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:#2a2924;stroke-width:${r / 2.5}"/><rect x="${x + r - 2}" y="${y - r / 5}" width="5" height="${r / 2.5}" class="white"/>`).join('')}
      <path class="ln thin s-soft" d="M20 150H284"/>
      ${kid(56, 98, 1, 0.75)}${T(60, 172, 'ひと 23メートル', 'tx-s')}
      ${dog(196, 126, 0.5, 1, { pant: false })}${T(218, 172, 'いぬ 6メートル', 'tx-s')}
      ${T(160, 30, 'おなじ ものが みえる きょり', 'tx')}`,
  };

  F['db-look-sniff'] = {
    alt: 'さんぽの いぬを はなれた ところから みる。じめんの においを かぐ とき、はなの あなの まわりが ひくひく うごき、みじかい いきを なんかいも くりかえす',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#e3efe2', 0.6)}
      <rect x="4" y="160" width="312" height="36" style="fill:${C.green}" opacity="0.25"/>
      ${kid(40, 96, 1, 0.9, -4)}${dash('M58 92L170 140')}
      <g transform="rotate(24 220 120)">${dog(200, 116, 0.8, 1, { pant: false })}</g>
      ${smell(270, 166)}${smell(282, 162)}${smell(258, 170)}
      ${T(300, 150, 'クンクン', 'tx-s', 'end')}
      ${T(24, 30, 'はなを みる', 'tx', 'start')}${T(24, 48, 'とおくから そっと', 'tx-s', 'start')}`,
  };

  F['db-look-toys'] = {
    alt: 'しばふの うえの あかい ボールと あおい ボール。ひとには あかが めだつが、いぬには あかと みどりの ちがいが みえにくい。いぬの おもちゃの いろを みせで みて みよう',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${grass(20, 280)}
      <circle cx="110" cy="134" r="14" style="fill:#d9443a"/><circle ${ln} cx="110" cy="134" r="14"/>
      <circle cx="210" cy="134" r="14" style="fill:#3f78c4"/><circle ${ln} cx="210" cy="134" r="14"/>
      ${T(110, 96, 'あか', 'tx')}${T(210, 96, 'あお', 'tx')}
      ${T(160, 36, 'いぬには どう みえる？', 'tx')}
      ${T(160, 182, 'おもちゃの いろを みせで みよう', 'tx-s')}`,
  };
})();
