// しょうぼうしゃ の つづき（きほん ftb-・あか ftr-・みず ftw-・はしご ftl-・れきし fth-・ことば ftk-）。部品は figures-kit2.js。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, sub, box, kid, adult, chip, bar, ok, ng, say } = window.AHA_KIT2;
  const RED = '#d9442e', WATER = '#6fb3d9', BLD = '#b8bec4', WIN = '#e8eef2', LIME = '#c8dc3c';
  const wheel = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#333"/><circle cx="${x}" cy="${y}" r="${r * 0.4}" style="fill:#999"/>`;
  const truck = (x, y, s = 1, col = RED, top = '') => `<g transform="translate(${x} ${y}) scale(${s})">${top}<rect x="-70" y="-30" width="100" height="50" rx="6" style="fill:${col}"/><path d="M30 -20H56L70 0V20H30Z" style="fill:${col}"/><rect x="38" y="-14" width="18" height="14" rx="2" style="fill:#d6ecf5"/><rect x="40" y="-28" width="14" height="8" rx="3" style="fill:#ff4040"/>${wheel(-46, 22)}${wheel(46, 22)}<rect x="-60" y="-4" width="80" height="6" style="fill:#ffffff;opacity:.85"/></g>`;
  const bld = (x, y, w, h, floors = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${BLD}"/>${Array.from({ length: floors }, (_, i) => `<rect x="${x + 8}" y="${y + 8 + i * 14}" width="${w - 16}" height="7" style="fill:${WIN}"/>`).join('')}`;
  const tank = (x, y) => `<rect x="${x - 30}" y="${y - 20}" width="60" height="40" rx="4" style="fill:${WATER};opacity:.8"/>`;

  F['ftb-heli'] = {
    alt: 'とうきょう しょうぼうちょうには、しょうぼうヘリコプターが 8き、しょうぼうていが 9そう ある',
    svg: `<ellipse cx="90" cy="70" rx="40" ry="18" style="fill:${RED}"/><path d="M40 48H140M90 48V54M130 70H170" style="stroke:#555;stroke-width:4"/>${T(90, 112, 'ヘリ 8き', 'tx-s')}<path d="M190 140L290 140L276 160H204Z" style="fill:${RED}"/><rect x="215" y="118" width="40" height="22" style="fill:#ffffff"/><path d="M170 166H310" style="stroke:${WATER};stroke-width:6"/>${T(240, 105, 'ふね 9そう', 'tx-s')}${sub('そらや みずの うえにも', 192)}`,
  };
  F['fth-tank'] = {
    alt: '1950ねんだいに タンクつきの ポンプしゃ、1969ねんに きゅうじょの くるまが くわわった',
    svg: `${truck(90, 100, 0.8, RED, '<rect x="-64" y="-46" width="84" height="18" rx="8" style="fill:#c23a26"/>')}${T(90, 150, '1950ねんだい', 'tx-s')}${truck(235, 100, 0.8)}<path d="M210 70L235 50" style="stroke:#555;stroke-width:4"/>${T(235, 150, '1969ねん', 'tx-s')}${sub('タンクつき → きゅうじょの くるま', 186)}`,
  };
  F['ftr-yellow'] = {
    alt: 'ダラスでは しょうぼうしゃを きみどりがかった きいろに した。くらい ところでは きみどりの いろが いちばん みえやすい',
    svg: `<rect x="0" y="0" width="320" height="200" rx="10" style="fill:#2b3350"/>${truck(95, 95, 0.8, '#7a2a20')}${truck(235, 95, 0.8, LIME)}<text class="tx-s" x="95" y="160" text-anchor="middle" style="fill:#ffffff">あか</text><text class="tx-s" x="235" y="160" text-anchor="middle" style="fill:#ffffff">ライムイエロー</text><text class="tx-s" x="160" y="186" text-anchor="middle" style="fill:#ffffff">くらいと きみどりが みえやすい</text>`,
  };
  F['ftr-know'] = {
    alt: 'いろよりも「これは しょうぼうしゃだ」と すぐ わかる ことが だいじ',
    svg: `${truck(110, 110, 0.9)}${say(190, 40, 110, 46, 'しょうぼうしゃだ！', 220, 100)}${kid(250, 140, 0.7)}${sub('すぐ わかる ことが だいじ', 192)}`,
  };
  F['ftw-rule'] = {
    alt: 'しょうぼうの みずの ばしょは、40りっぽうメートル いじょう ためるか、1ぷんに 1りっぽうメートル いじょうを 40ぷん いじょう だせる こと',
    svg: `${tank(90, 90)}${T(90, 140, '40りっぽうメートル', 'tx-s')}${T(160, 96, 'または', 'tx-s')}<circle cx="235" cy="90" r="26" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M235 90V70M235 90L250 98" style="stroke:#333;stroke-width:2"/>${T(235, 140, '1ぷんに 1りっぽう', 'tx-s')}${T(235, 158, '40ぷん いじょう', 'tx-s')}${sub('みずの ばしょの きまり', 190)}`,
  };
  F['ftw-dist'] = {
    alt: 'たてものから みずの ばしょまで、100メートルや 120メートルなど きまった きょりより ちかく する',
    svg: `${bld(40, 60, 60, 90, 5)}<path d="M110 140H230" style="stroke:#555;stroke-width:2;stroke-dasharray:6 5"/>${A('M220 140H232')}<circle cx="260" cy="140" r="16" style="fill:#e5b93a"/>${T(260, 145, 'しょう', 'tx-s')}${T(170, 128, '100〜120メートル', 'tx-s')}${sub('ちかくに みずが ある', 186)}`,
  };
  F['ftw-quake'] = {
    alt: '10トンすいそうしゃは、じしんで みずが でない ばしょや こうそくどうろの かじで、すぐに みずを だせる',
    svg: `${truck(110, 100, 1, RED, '<rect x="-68" y="-58" width="96" height="30" rx="12" style="fill:#c23a26"/>')}<text class="tx-s" x="100" y="62" text-anchor="middle" style="fill:#ffffff">10トン</text><path d="M210 140L240 110L260 130L290 100" style="fill:none;stroke:#8a6a4a;stroke-width:4"/>${sub('みずが でない ところでも', 186)}`,
  };
  F['ftl-wheel'] = {
    alt: 'くるまいすの まま かごに のれる はしごしゃも ある',
    svg: `<path d="M60 170L230 60" style="stroke:#c8c8c8;stroke-width:8"/><rect x="210" y="30" width="80" height="50" rx="4" style="fill:none;stroke:#888;stroke-width:3"/><circle cx="240" cy="66" r="10" style="fill:none;stroke:#555;stroke-width:3"/><circle cx="242" cy="44" r="7" style="fill:#e8c4a0"/><path d="M242 51V64H258" style="stroke:#6a98bd;stroke-width:5"/>${sub('くるまいすの まま のれる', 186)}`,
  };
  F['ftl-54'] = {
    alt: 'こくないで いちばん ながい はしごしゃは 54メートル',
    svg: `${bld(220, 20, 70, 160, 10)}<path d="M60 150L205 25" style="stroke:#c8c8c8;stroke-width:6"/>${truck(70, 150, 0.6)}${T(110, 80, '54メートル', 'tx-b')}${sub('いちばん ながい はしご', 196)}`,
  };
  F['ftl-31'] = {
    alt: '31メートルを こえる たてものには ひじょうようエレベーターを つける。しょうぼうたいが のって かじの かいへ むかう',
    svg: `${bld(110, 20, 100, 160, 10)}<rect x="145" y="40" width="30" height="140" style="fill:#ffffff;stroke:${RED};stroke-width:2"/><rect x="149" y="90" width="22" height="22" style="fill:${RED}"/><path d="M90 72H230" style="stroke:${RED};stroke-width:2;stroke-dasharray:6 4"/>${T(260, 76, '31メートル', 'tx-s')}${T(60, 130, 'ひじょうよう', 'tx-s')}${T(60, 148, 'エレベーター', 'tx-s')}`,
  };
  F['fth-hand'] = {
    alt: '1884ねん、ししょには ドイツから かった、てで こいで みずを だす うでようポンプが 40だい そなえられた',
    svg: `<rect x="90" y="90" width="80" height="50" rx="6" style="fill:${RED}"/><path d="M60 80H200" style="stroke:#8a6a4a;stroke-width:6"/><path d="M130 80V90" style="stroke:#555;stroke-width:4"/>${wheel(105, 146)}${wheel(155, 146)}${adult(240, 95, 0.7)}${sub('1884ねん うでようポンプ 40だい', 192)}`,
  };
  F['fire-truck-words'] = {
    alt: 'しょうぼうは、ひを けして、ひろがるのを ふせぐ こと',
    svg: `${chip(90, 90, 'けす', '#d7e8f2', 40, 'tx')}${T(160, 96, '＋', 'tx')}${chip(230, 90, 'ふせぐ', '#f3d2c8', 40, 'tx')}${sub('しょうぼう', 176)}`,
  };
  F['ftk-1814'] = {
    alt: '「しょうぼう」と いう ことばは、えどじだいの 1814ねんの ほんにも でて くる',
    svg: `<rect x="70" y="40" width="180" height="110" rx="4" style="fill:#f1e3c4;stroke:#b0835a;stroke-width:2"/>${T(160, 85, 'しょうぼう', 'tx-b')}${L(100, 110, 220, 110)}${L(100, 125, 200, 125)}${sub('1814ねんの ほん', 186)}`,
  };
  F['ftk-edo'] = {
    alt: 'えどの まちびけしは、とびの ひとたちで、「えどの はな」と よばれた',
    svg: `${adult(100, 95, 0.85)}<path d="M180 40V160" style="stroke:#8a6a4a;stroke-width:5"/><path d="M180 40h50v40h-50z" style="fill:#ffffff;stroke:#555;stroke-width:2"/><path d="M180 80q25 30 50 0" style="fill:#e8e8e8;stroke:#555;stroke-width:2"/>${T(250, 140, 'まちびけし', 'tx-s')}${sub('えどの はな', 192)}`,
  };
  F['ftk-1880'] = {
    alt: 'めいじに なると まちびけしは しょうぼうぐみに かわり、1880ねんに とうきょうに しょうぼうほんぶが できた',
    svg: `${bld(110, 60, 100, 90, 0)}<rect x="135" y="72" width="50" height="22" rx="4" style="fill:#ffffff"/>${T(160, 88, 'ほんぶ', 'tx-s')}<rect x="145" y="110" width="30" height="40" style="fill:#7a6a5a"/>${sub('1880ねん しょうぼうほんぶ', 186)}`,
  };
  F['ftk-engine'] = {
    alt: 'えいごの ファイヤーエンジンは 1680ねんだいからの ことば。エンジンの もとの ことばは「うまれつきの さいのう」',
    svg: `${chip(85, 80, 'ファイヤー', '#f7c6a8', 42)}${T(145, 86, '＋', 'tx')}${chip(210, 80, 'エンジン', C.grayL, 42)}${T(210, 144, 'もとは「さいのう」', 'tx-s')}${sub('1680ねんだいからの ことば', 186)}`,
  };
  F['ftk-look'] = {
    alt: 'みてみよう。しょうぼうし、しょうぼうしょ、しょうぼうだん。「しょうぼう」の つく ことばを さがす',
    svg: `${kid(60, 110, 1)}${chip(165, 52, 'しょうぼうし', '#f3d2c8', 42)}${chip(265, 92, 'しょうぼうしょ', C.grayL, 48)}${chip(170, 140, 'しょうぼうだん', '#d7e8f2', 44)}${sub('「しょうぼう」を さがそう', 196)}`,
  };
})();
