// き（きほん tkb-・みず tkw-・ねんりん tkr-・ながいき tko-）の絵。部品は figures-kit2.js。（ふゆの はっぱは figures-tree.js）
// 色の約束：みき＝ちゃいろ、は＝みどり、みず＝みずいろ、ねんりん＝こい ちゃ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, bar, sun, ok, ng } = window.AHA_KIT2;
  const BARK = '#8a5a3a', WOOD = '#e8c99a', RING = '#a8743a', LEAF = '#5f9e58', LEAFD = '#3f7a3a', WATER = '#6fb3d9', SOIL = '#b89a72', MOSS = '#7aa860';
  const tree = (x, y, s = 1, crown = LEAF) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0V-70H8V0Z" style="fill:${BARK}"/><path d="M0 -60L-24 -84M0 -50L22 -76" style="stroke:${BARK};stroke-width:5"/><circle cx="0" cy="-100" r="40" style="fill:${crown}"/><circle cx="-30" cy="-80" r="22" style="fill:${crown}"/><circle cx="30" cy="-82" r="24" style="fill:${crown}"/></g>`;
  const roots = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-10 20 -40 30M0 0Q10 24 36 36M0 0V40M-4 10Q-20 30 -24 46M4 12Q20 30 18 48" style="fill:none;stroke:${BARK};stroke-width:3"/></g>`;
  const ground = (y = 150) => `<rect x="0" y="${y}" width="320" height="${200 - y}" style="fill:${SOIL}"/>`;
  const stump = (cx, cy, r = 70, n = 7, wide = []) => {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r + 6}" style="fill:${BARK}"/><circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${WOOD}"/>`;
    for (let i = 1; i <= n; i++) s += `<circle cx="${cx}" cy="${cy}" r="${(r * i) / (n + 0.5)}" style="fill:none;stroke:${RING};stroke-width:2"/>`;
    return s + `<circle cx="${cx}" cy="${cy}" r="3" style="fill:${RING}"/>`;
  };

  // ---------- きほん ----------
  F['tree-basics'] = {
    alt: 'きは、ね、みき、えだ、はで できて いる',
    svg: `${ground(150)}${tree(160, 150, 1.1)}${roots(160, 150, 1)}${T(250, 60, 'は', 'tx-s')}${T(210, 120, 'みき', 'tx-s')}${T(240, 182, 'ね', 'tx-s')}${A('M240 64L200 70')}${A('M200 116L172 116')}${A('M228 178L196 176')}`,
  };
  F['tkb-roots'] = {
    alt: 'ねは つちの なかに ふかく ひろく のびて、つちを しっかり つかまえる。だから つちが くずれにくい',
    svg: `${ground(80)}<path d="M152 0V80H168V0Z" style="fill:${BARK}"/>${roots(160, 80, 2)}${sub('つちを つかまえる ね', 192)}`,
  };
  F['tkb-trunk'] = {
    alt: 'ねから すった みずは、みきの なかの くだ（どうかん）を とおって こずえまで はこばれる',
    svg: `${ground(160)}<rect x="130" y="20" width="60" height="140" style="fill:${BARK}"/><rect x="146" y="20" width="10" height="140" style="fill:${WATER};opacity:.8"/><rect x="164" y="20" width="10" height="140" style="fill:${WATER};opacity:.8"/>${A('M240 150V40')}${T(260, 100, 'みず', 'tx-s', 'start')}${sub('みきの なかの くだ', 192)}`,
  };
  F['tkb-leaf'] = {
    alt: 'きは にさんかたんそを すって さんそを つくる',
    svg: `${tree(110, 170, 1.1)}${chip(250, 60, 'にさんか たんそ', '#e6e6e6', 40)}${A('M210 70L160 80')}${chip(250, 140, 'さんそ', '#d6ecf5', 32)}${A('M160 110L216 134')}${sub('はで くうきを かえる', 196)}`,
  };
  F['tkb-look'] = {
    alt: 'みてみよう。こうえんの きを みて、ね、みき、えだ、はを さがす',
    svg: `${ground(160)}${tree(110, 160, 1)}${kid(250, 90, 0.9)}${sub('ね・みき・はを さがそう', 192)}`,
  };

  // ---------- みず ----------
  F['tree-water'] = {
    alt: 'ねから すった みずは みきを のぼり、はの あなから じょうはつする。その ぶん、したの みずが ひっぱりあげられる',
    svg: `${ground(160)}${tree(150, 160, 1.1)}<path d="M150 186V70" style="stroke:${WATER};stroke-width:4;stroke-dasharray:6 5"/>${A('M150 120V96')}<path d="M196 40q8 -10 0 -20M210 46q8 -10 0 -20" style="fill:none;stroke:${WATER};stroke-width:3"/>${T(260, 40, 'じょうはつ', 'tx-s')}`,
  };
  F['tkw-rootpush'] = {
    alt: 'ねの さいぼうの なかの みずの ちからで、みずを うえへ おしあげる（こんあつ）',
    svg: `${ground(100)}${roots(160, 100, 1.8)}<path d="M152 0V100H168V0Z" style="fill:${BARK}"/>${A('M160 140V60')}${T(220, 80, 'おしあげる', 'tx-s')}${sub('ねが おす', 192)}`,
  };
  F['tkw-thin'] = {
    alt: 'ほそい くだほど、みずは たかく あがる（もうさいかんげんしょう）',
    svg: `<rect x="40" y="140" width="240" height="30" style="fill:${WATER};opacity:.5"/>${[[80, 24, 110], [160, 14, 70], [240, 6, 30]].map(([x, w, top]) => `<rect x="${x - w / 2}" y="40" width="${w}" height="130" style="fill:none;stroke:#888;stroke-width:2"/><rect x="${x - w / 2 + 2}" y="${top}" width="${w - 4}" height="${170 - top}" style="fill:${WATER}"/>`).join('')}${sub('ほそいほど たかく', 192)}`,
  };
  F['tkw-chain'] = {
    alt: 'くだの なかの みずの つぶは たがいに ひっぱりあって、ひとつながりに なって いる',
    svg: `${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="160" cy="${30 + i * 24}" r="10" style="fill:${WATER}"/>`).join('')}<path d="M160 30V150" style="stroke:${WATER};stroke-width:3"/><rect x="140" y="16" width="40" height="150" style="fill:none;stroke:#888;stroke-width:2"/>${T(240, 90, 'ひっぱりあう', 'tx-s')}${sub('みずの つぶが つながる', 192)}`,
  };
  F['tkw-pull'] = {
    alt: 'はの あな（きこう）から みずが じょうはつすると、その ぶんを おぎなうように くだの みずが ひきあげられる',
    svg: `<ellipse cx="160" cy="70" rx="90" ry="40" style="fill:${LEAF}"/><ellipse cx="160" cy="70" rx="8" ry="4" style="fill:${LEAFD}"/><path d="M160 60q8 -14 0 -28" style="fill:none;stroke:${WATER};stroke-width:3"/><path d="M160 110V180" style="stroke:${BARK};stroke-width:8"/>${A('M180 170V120')}${T(240, 150, 'ひきあげ', 'tx-s')}${T(230, 26, 'じょうはつ', 'tx-s')}`,
  };
  F['tkw-look'] = {
    alt: 'みてみよう。はっぱに ふくろを かぶせて しばらく おくと、ふくろの うちがわに みずの つぶが つくか みる',
    svg: `<path d="M60 160L160 60" style="stroke:${BARK};stroke-width:6"/><ellipse cx="170" cy="60" rx="40" ry="20" style="fill:${LEAF}"/><path d="M120 40Q170 0 220 40L220 90Q170 110 120 90Z" style="fill:#ffffff;opacity:.5;stroke:#9ab"/>${[140, 170, 200].map(x => `<circle cx="${x}" cy="88" r="3" style="fill:${WATER}"/>`).join('')}${kid(270, 100, 0.8)}${sub('ふくろを かぶせて みよう', 192)}`,
  };

  // ---------- ねんりん ----------
  F['tree-rings'] = {
    alt: 'きを わぎりに すると、いろの こい わの すじが みえる。1ねんに 1ぽんずつ できるので「ねんりん」という',
    svg: `${stump(120, 100, 72, 7)}${chip(260, 90, '1ねんに 1ぽん', '#f6e2a8', 46)}${sub('ねんりん', 192)}`,
  };
  F['tkr-cells'] = {
    alt: 'はるから なつに できる さいぼうは おおきくて まくが うすい。あきに ちかづくと ちいさくて まくが あつい さいぼうに なり、こい すじに みえる',
    svg: `${[0, 1, 2, 3, 4].map(i => `<rect x="${30 + i * 26}" y="60" width="24" height="24" style="fill:#f6e8cc;stroke:${RING};stroke-width:1"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${164 + i * 14}" y="64" width="12" height="16" style="fill:#e0bd86;stroke:${RING};stroke-width:3"/>`).join('')}${T(90, 116, 'はる〜なつ', 'tx-s')}${T(90, 134, 'おおきい・うすい', 'tx-s')}${T(212, 116, 'あき', 'tx-s')}${T(212, 134, 'ちいさい・あつい', 'tx-s')}${sub('こい すじの しょうたい', 192)}`,
  };
  F['tkr-winter'] = {
    alt: 'きは はるから なつに よく ふとり、ふゆは ほとんど ふとらない',
    svg: `${bar(110, 50, 180, 22, LEAF, 'はる・なつ', '')}${bar(110, 90, 60, 22, '#c9a06a', 'あき', '')}${bar(110, 130, 6, 22, '#9ab', 'ふゆ', '')}${sub('きの ふとりかた', 192)}`,
  };
  F['tkr-tropics'] = {
    alt: 'きせつの ある にほんの きには ねんりんが できる。1ねんじゅう おなじように そだつ ねったいの きには できない',
    svg: `${stump(90, 96, 50, 6)}${T(90, 172, 'にほん', 'tx-s')}<circle cx="236" cy="96" r="56" style="fill:${BARK}"/><circle cx="236" cy="96" r="50" style="fill:${WOOD}"/>${T(236, 172, 'ねったい', 'tx-s')}${sub('きせつが あると できる', 194)}`,
  };
  F['tkr-ate'] = {
    alt: 'かぜや さかで ちからが かかると、その がわの ねんりんの はばが ひろく なる。ねんりんの はばは ほうがくでは なく ちからの かかった ところを しめす',
    svg: `${[1, 2, 3, 4, 5, 6].map(i => `<ellipse cx="${140 - i * 4}" cy="100" rx="${i * 12}" ry="${i * 11}" style="fill:none;stroke:${RING};stroke-width:2"/>`).join('')}${A('M250 100H214')}${T(270, 80, 'ちから', 'tx-s')}${sub('ちからが かかると ひろく なる', 192)}`,
  };
  F['tkr-look'] = {
    alt: 'みてみよう。きりかぶを みつけたら、ねんりんを かぞえて なんさいか しらべる',
    svg: `${stump(110, 100, 60, 6)}${kid(250, 90, 0.9)}${sub('ねんりんを かぞえよう', 192)}`,
  };

  // ---------- ながいき ----------
  F['tree-old'] = {
    alt: 'やくしまの じょうもんすぎは、1966ねんに みつかった おおきな スギ',
    svg: `${ground(170)}<path d="M130 170Q120 120 136 60H184Q200 120 190 170Z" style="fill:${BARK}"/><path d="M136 70Q110 40 90 50M184 64Q220 40 240 56" style="stroke:${BARK};stroke-width:8;fill:none"/><circle cx="90" cy="44" r="20" style="fill:${LEAFD}"/><circle cx="240" cy="48" r="22" style="fill:${LEAFD}"/><circle cx="160" cy="40" r="26" style="fill:${LEAFD}"/>${kid(240, 130, 0.4)}${sub('じょうもんすぎ', 192)}`,
  };
  F['tko-yakusugi'] = {
    alt: 'やくしまで 1000ねんいじょう いきて いる スギを やくすぎと よぶ。わかい ものは こすぎ',
    svg: `${chip(100, 90, '1000ねん いじょう', '#d8e8cc', 50)}${T(100, 164, 'やくすぎ', 'tx-s')}${chip(240, 90, 'わかい', '#eef4e8', 34)}${T(240, 164, 'こすぎ', 'tx-s')}`,
  };
  F['tko-slow'] = {
    alt: 'やくしまの つちは うすくて えいようが すくないので、スギは ゆっくり そだつ。ゆっくり そだつと やにが おおく、くさりにくい',
    svg: `<rect x="0" y="130" width="320" height="70" style="fill:#c8c4bc"/><rect x="0" y="120" width="320" height="12" style="fill:${SOIL}"/>${stump(160, 70, 46, 12)}${T(160, 150, 'うすい つち', 'tx-s')}${sub('ゆっくり そだつ', 192)}`,
  };
  F['tko-size'] = {
    alt: 'じょうもんすぎの たかさは 22.2メートル、みきの まわりは 16.1メートル',
    svg: `${bar(110, 60, 22.2 * 7, 26, LEAFD, 'たかさ', '22.2メートル')}${bar(110, 110, 16.1 * 7, 26, BARK, 'まわり', '16.1メートル')}${sub('じょうもんすぎの おおきさ', 192)}`,
  };
  F['tko-age'] = {
    alt: 'じょうもんすぎの としは、しらべると 1300ねんから 3600ねん、まんなかの あたいで 2400ねんと みつもられて いる',
    svg: `<path d="M40 100H280" style="stroke:#888;stroke-width:2"/><rect x="${40 + 1300 / 3600 * 240}" y="86" width="${(3600 - 1300) / 3600 * 240}" height="28" rx="6" style="fill:#d8e8cc"/><path d="M${40 + 2400 / 3600 * 240} 80V120" style="stroke:${LEAFD};stroke-width:4"/>${T(40 + 1300 / 3600 * 240, 140, '1300', 'tx-s')}${T(40 + 2400 / 3600 * 240, 70, '2400', 'tx-s')}${T(280, 140, '3600', 'tx-s')}${sub('みつもった とし（ねん）', 192)}`,
  };
  F['tko-look'] = {
    alt: 'みてみよう。ちかくの じんじゃや こうえんで、いちばん ふとい きを さがして だきついて みる',
    svg: `${ground(170)}<rect x="110" y="30" width="80" height="140" style="fill:${BARK}"/>${kid(230, 100, 0.8)}${sub('ふとい きを さがそう', 192)}`,
  };
  F['tkb-co2'] = {
    alt: '36〜40ねんせいの スギは、1ぽんが 1ねんに やく 8.8キログラムの にさんかたんそを すう',
    svg: `${ground(170)}${tree(110, 170, 1, LEAFD)}${A('M260 70H180', C.gray)}${chip(270, 60, 'にさんか たんそ', C.grayL, 40)}${T(240, 120, '1ねんに', 'tx-s')}${T(240, 140, 'やく 8.8キロ', 'tx-s')}`,
  };
  F['tkw-poplar'] = {
    alt: 'たかさ 13メートルの ポプラが、1にちに さいだい 130リットルの みずを じょうさんした れいも ある',
    svg: `${ground(170)}<path d="M100 170V40" style="stroke:${BARK};stroke-width:8"/><ellipse cx="100" cy="70" rx="26" ry="60" style="fill:${LEAF}"/>${[0, 1, 2].map(i => `<path d="M${140 + i * 18} ${80 - i * 10}q6 -10 0 -20" style="fill:none;stroke:${WATER};stroke-width:3"/>`).join('')}${T(240, 110, '1にちに', 'tx-s')}${T(240, 130, 'さいだい 130リットル', 'tx-s')}`,
  };
  F['tkw-limit'] = {
    alt: 'きは 122〜130メートルくらいまでしか のびられないと みつもられた。いちばん たかい きは 112.7メートル',
    svg: `${ground(180)}<path d="M40 30H300" style="stroke:#d9534f;stroke-width:2;stroke-dasharray:6 4"/>${T(250, 24, '122〜130メートル', 'tx-s')}<path d="M110 180V46" style="stroke:${BARK};stroke-width:8"/><ellipse cx="110" cy="80" rx="18" ry="40" style="fill:${LEAFD}"/>${T(190, 70, '112.7メートル', 'tx-s')}${kid(220, 168, 0.3)}`,
  };
  F['tkr-dating'] = {
    alt: 'としが わかって いる きと ふるい きの ねんりんの ならびを くらべると、いつ きられたかが わかる',
    svg: `${[0, 1].map(r => `<rect x="30" y="${50 + r * 60}" width="260" height="30" rx="4" style="fill:${WOOD}"/>${[6, 14, 18, 30, 34, 50, 58, 62, 80, 96, 100, 120, 128, 150, 170, 176, 200, 220, 226].map(x => `<path d="M${(r ? 80 : 30) + x} ${52 + r * 60}V${78 + r * 60}" style="stroke:${RING};stroke-width:2"/>`).join('')}`).join('')}${sub('ならびを くらべる', 186)}`,
  };
  F['tko-giant'] = {
    alt: 'じめんから 1.3メートルの たかさで、みきの まわりが 3メートル いじょうの きを きょじゅと いう',
    svg: `${ground(170)}<rect x="120" y="40" width="70" height="130" style="fill:${BARK}"/><path d="M110 120H200" style="stroke:#ffffff;stroke-width:3;stroke-dasharray:6 4"/>${T(250, 124, '1.3メートル', 'tx-s')}${T(250, 90, 'まわり 3メートル', 'tx-s')}${T(250, 106, 'いじょう', 'tx-s')}${kid(60, 160, 0.6)}`,
  };
  F['tree-words'] = {
    alt: '「き」と いう じは、えだの ある きの かたちから できた',
    svg: `${ground(170)}${tree(90, 170, 0.9)}${A('M150 100H190')}${T(250, 112, '木', 'tx-b')}${sub('きの かたちの じ', 194)}`,
  };
  F['tkw2-tsukue'] = {
    alt: '「き」は ざいもくの いみでも つかう。きの つくえ',
    svg: `<rect x="70" y="80" width="180" height="20" rx="4" style="fill:${WOOD};stroke:${RING};stroke-width:2"/><rect x="85" y="100" width="14" height="60" style="fill:${WOOD};stroke:${RING}"/><rect x="221" y="100" width="14" height="60" style="fill:${WOOD};stroke:${RING}"/>${sub('きの つくえ', 186)}`,
  };
  F['tkw2-old'] = {
    alt: '712ねんの『こじき』の うたにも「き」が でて くる',
    svg: `<rect x="70" y="40" width="180" height="110" rx="4" style="fill:#f1e3c4;stroke:#b0835a;stroke-width:2"/>${T(160, 85, 'き', 'tx-b')}<path d="M100 110H220M100 125H200" style="stroke:#c8bba0;stroke-width:2"/>${sub('712ねんの ほん', 186)}`,
  };
  F['tkw2-ko'] = {
    alt: 'こかげ・こもれび・このはのように「こ」と よむ ことも ある',
    svg: `${ground(170)}${tree(100, 170, 0.9)}<ellipse cx="120" cy="172" rx="50" ry="8" style="fill:#7a6a50;opacity:.5"/>${chip(240, 60, 'こかげ', '#dfeedd', 32)}${chip(240, 130, 'このは', '#dfeedd', 32)}`,
  };
  F['tkw2-kodama'] = {
    alt: 'こだまは、もとは きに やどる せいれいの こと',
    svg: `${ground(170)}${tree(110, 170, 1)}<circle cx="110" cy="80" r="14" style="fill:#ffffff;opacity:.85"/><circle cx="106" cy="78" r="2" style="fill:#333"/><circle cx="114" cy="78" r="2" style="fill:#333"/>${T(240, 90, 'こだま', 'tx')}${sub('きに やどる せいれい', 194)}`,
  };
  F['tkw2-tree'] = {
    alt: 'えいごの ツリーは、「かたい・しっかりした」と いう いみの ことばに つながる',
    svg: `${T(90, 96, 'ツリー', 'tx')}${A('M140 90H180')}${chip(250, 90, 'かたい', '#e8d5b5', 40, 'tx')}${sub('もとは「しっかりした」', 186)}`,
  };
  F['tkw2-look'] = {
    alt: 'みてみよう。こかげ、こもれび、きのこ。「き」や「こ」の つく ことばを さがす',
    svg: `${kid(60, 110, 1)}${chip(165, 52, 'こかげ', '#dfeedd', 36)}${chip(265, 92, 'こもれび', '#f6e7b5', 40)}${chip(170, 140, 'きのこ', '#e8d5b5', 36)}${sub('「き」「こ」を さがそう', 196)}`,
  };
  // ---------- あげ（れきし） ----------
  const rings = (x, y, r, n = 6) => Array.from({ length: n }, (_, i) => `<circle cx="${x}" cy="${y}" r="${r * (n - i) / n}" style="fill:${i % 2 ? '#e9cf9a' : '#d9b77a'};stroke:#a8843a;stroke-width:1"/>`).join('');
  F['tkr-douglass'] = {
    alt: 'てんもんがくしゃの ダグラスは、たいようと てんきの つながりを しりたくて、1904ねんから ねんりんを しらべた',
    svg: `${sun(60, 60, 24)}${A('M95 75L130 95')}${rings(170, 110, 46, 7)}${T(272, 90, '1904ねん', 'tx-b')}${T(272, 120, 'ダグラス', 'tx-s')}${sub('たいようと てんきと ねんりん', 192)}`,
  };
  F['tkr-1929'] = {
    alt: 'いせきの きの ねんりんと、いきて いる きの ねんりんを つなげて、いせきが いつ たてられたかが わかった',
    svg: `<rect x="30" y="70" width="130" height="30" style="fill:#d9b77a"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${40 + i * 15} 70V100" style="stroke:#a8843a"/>`).join('')}<rect x="130" y="120" width="160" height="30" style="fill:#e9cf9a"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${140 + i * 15} 120V150" style="stroke:#a8843a"/>`).join('')}${T(95, 60, 'いせきの き', 'tx-s')}${T(210, 170, 'いきて いる き', 'tx-s')}${sub('ならびを つなげる', 30)}`,
  };
  F['tkr-letter'] = {
    alt: 'かたちや もようから むかしの てんきを よむ みかたは、ゆきの けっしょうにも つかえる',
    svg: `${rings(80, 95, 50, 6)}${T(80, 170, 'ねんりん', 'tx-s')}${[0, 60, 120].map(a => `<path d="M240 55V135" transform="rotate(${a} 240 95)" style="stroke:#8ab4d0;stroke-width:4"/>`).join('')}${T(240, 170, 'ゆきの けっしょう', 'tx-s')}${sub('てんきの てがみ', 194)}`,
  };
})();
