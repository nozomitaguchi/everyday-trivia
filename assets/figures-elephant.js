// ゾウ（きほん epb-・みみ epe-・は epq-・れきし eph-）の絵。部品は figures-kit2.js。（はなの えは figures-nature6.js の el-）
// 色の約束：ゾウ＝はいいろ、ち＝あか、きば＝クリーム。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, drop, sun, bar, ok, ng, flow } = window.AHA_KIT2;
  const G = '#a7adb4', GD = '#959ba3', IVORY = '#f3ead2';
  // ゾウ（よこむき、みぎむき）。ear: みみの おおきさ
  const ele = (x, y, s = 1, o = {}) => {
    const ear = o.ear || 1, flap = o.flap ? -16 : 0;
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-10" cy="10" rx="60" ry="40" style="fill:${G}"/>
    <rect x="-56" y="30" width="18" height="40" rx="6" style="fill:${G}"/><rect x="18" y="30" width="18" height="40" rx="6" style="fill:${G}"/>
    <circle cx="44" cy="-14" r="28" style="fill:${G}"/><ellipse cx="${24 + flap / 2}" cy="-10" rx="${18 * ear}" ry="${24 * ear}" transform="rotate(${flap} 30 -10)" style="fill:${GD}"/><circle cx="56" cy="-20" r="3" class="coal"/>
    <path d="M62 -4Q84 20 74 56" style="fill:none;stroke:${G};stroke-width:14;stroke-linecap:round"/>
    ${o.tusk ? `<path d="M58 6Q78 40 108 30" style="fill:none;stroke:#b9ad8c;stroke-width:10;stroke-linecap:round"/><path d="M58 6Q78 40 108 30" style="fill:none;stroke:${IVORY};stroke-width:7;stroke-linecap:round"/>` : ''}</g>`;
  };
  const molar = (x, y, w = 40, h = 24, col = IVORY) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6" style="fill:${col};stroke:#c9bfa3;stroke-width:2"/>${[-0.3, -0.1, 0.1, 0.3].map(t => `<path d="M${t * w} ${-h / 2 + 3}V${h / 2 - 3}" style="stroke:#c9bfa3;stroke-width:2"/>`).join('')}</g>`;

  // ---------- きほん ----------
  F['elephant-basics'] = {
    alt: 'ゾウは、りくに すむ どうぶつで いちばん おおきい。アジアゾウの おとなは やく 2750〜5420キロ',
    svg: `${ele(130, 80, 1.1)}${kid(270, 92, 0.7)}${sub('りくで いちばん おおきい', 192)}`,
  };
  F['epb-kinds'] = {
    alt: 'ゾウは、アフリカゾウと アジアゾウ。アフリカゾウの みみは おおきく、アジアゾウの みみは ちいさくて まるい',
    svg: `${ele(90, 80, 0.8, { ear: 1.5 })}${T(90, 160, 'アフリカゾウ', 'tx-s')}${ele(240, 84, 0.75, { ear: 0.9 })}${T(240, 160, 'アジアゾウ', 'tx-s')}`,
  };
  F['epb-weight'] = {
    alt: 'アジアゾウの おとなの おもさは やく 2750〜5420キロ',
    svg: `${ele(100, 80, 0.9)}${T(230, 90, 'やく 2750〜', 'tx-s')}${T(230, 110, '5420キロ', 'tx-s')}${sub('アジアゾウの おとな', 186)}`,
  };
  F['epb-eat'] = {
    alt: 'のせいの アジアゾウは、1にちに たべもの やく 74〜150キロ、みず やく 189リットル',
    svg: `${[0, 1, 2, 3].map(i => `<path d="M${40 + i * 30} 130q10 -50 20 0z" style="fill:${C.green}"/>`).join('')}${T(85, 160, 'やく 74〜150キロ', 'tx-s')}${[0, 1, 2].map(i => drop(210 + i * 30, 110, 2.2)).join('')}${T(240, 160, 'やく 189リットル', 'tx-s')}${sub('1にちに', 190)}`,
  };
  F['epb-day'] = {
    alt: 'アジアゾウは、1にちの やく 4ぶんの 3を、たべたり、たべものや みずを さがして あるいたり して すごす',
    svg: `<circle cx="110" cy="96" r="60" style="fill:${C.green}"/><path d="M110 96L110 36A60 60 0 0 0 50 96Z" style="fill:${C.grayL}"/>${T(126, 110, 'たべる', 'tx-s')}${T(84, 76, 'ほか', 'tx-s')}${T(240, 96, 'やく 4ぶんの3', 'tx-s')}${sub('1にちの ほとんど たべて いる', 186)}`,
  };
  F['epb-trunk'] = {
    alt: 'ゾウは はなで、たべる、のむ、においを かぐ、さわる、もちあげる、おとを だす',
    svg: `${chip(60, 70, 'たべる', C.grayL, 28)}${chip(130, 70, 'のむ', C.grayL, 26)}${chip(200, 70, 'かぐ', C.grayL, 26)}${chip(270, 70, 'さわる', C.grayL, 28)}${chip(95, 136, 'もつ', C.grayL, 26)}${chip(165, 136, 'おと', C.grayL, 26)}${chip(235, 136, 'すなあび', C.grayL, 32)}`,
  };
  F['epb-look'] = {
    alt: 'みてみよう。どうぶつえんで ゾウが はなで なにを して いるか、かぞえて みる',
    svg: `${ele(110, 80, 0.9)}${kid(260, 70, 0.9)}${sub('はなで なにを して いる？', 192)}`,
  };

  // ---------- みみ ----------
  F['elephant-ears'] = {
    alt: 'ゾウは おおきな みみを ぱたぱた うごかして、みみの けっかんの ちを ひやし、からだの ねつを にがす',
    svg: `${sun(40, 36, 14)}${ele(170, 90, 1.1, { ear: 1.4, flap: true })}${A('M110 60q-20 -10 -30 6')}${sub('みみで ねつを にがす', 192)}`,
  };
  F['epe-vessel'] = {
    alt: 'ゾウの みみには、ちの くだ（けっかん）が たくさん とおって いる',
    svg: `<ellipse cx="160" cy="96" rx="80" ry="70" style="fill:${GD}"/><path d="M100 96Q130 60 160 70T220 60M110 120Q150 100 180 110T226 100M130 150Q160 130 200 140" style="fill:none;stroke:${C.red};stroke-width:3"/>${sub('みみの けっかん', 192)}`,
  };
  F['epe-flap'] = {
    alt: 'みみを ぱたぱた うごかすと、けっかんの なかの ちから ねつが にげる',
    svg: `${ele(120, 90, 1, { ear: 1.4, flap: true })}<path d="M60 50q-14 10 -6 26M44 46q-16 14 -6 34" style="fill:none;stroke:${C.blue};stroke-width:2"/>${T(250, 90, 'ぱたぱた', 'tx-s')}`,
  };
  F['epe-kinds'] = {
    alt: 'アフリカゾウの みみは アジアゾウより おおきい',
    svg: `<ellipse cx="100" cy="96" rx="60" ry="72" style="fill:${GD}"/>${T(100, 186, 'アフリカゾウ', 'tx-s')}<ellipse cx="240" cy="96" rx="36" ry="42" style="fill:${GD}"/>${T(240, 186, 'アジアゾウ', 'tx-s')}`,
  };
  F['epe-rest'] = {
    alt: 'いちばん あつい じかんには、ゾウは やすんだり ひるねを したり する',
    svg: `${sun(60, 50, 18)}${ele(190, 96, 0.9)}<path d="M250 40h14l-14 14h14" class="ln" style="fill:none"/>${sub('あつい じかんは ひとやすみ', 192)}`,
  };
  F['epe-look'] = {
    alt: 'みてみよう。あつい ひと すずしい ひで、ゾウが みみを うごかす ようすを くらべる',
    svg: `${sun(50, 50, 14)}${ele(160, 96, 0.9, { ear: 1.3, flap: true })}${sub('みみの うごきを みて みよう', 192)}`,
  };

  // ---------- は ----------
  F['elephant-teeth'] = {
    alt: 'ゾウの きばは、うえの まえばが のびた もの',
    svg: `${ele(140, 90, 1.2, { tusk: true })}${T(250, 170, 'きば＝うえの まえば', 'tx-s')}${L('M250 156L262 134')}`,
  };
  F['epq-tusk'] = {
    alt: 'きばは まいとし すこしずつ のびる。アジアゾウでは、おおきな きばが あるのは オスの いちぶ',
    svg: `${ele(110, 90, 1, { tusk: true })}${A('M210 96h40')}${T(260, 80, 'のびる', 'tx-s')}${sub('きばは まいとし のびる', 192)}`,
  };
  F['epq-six'] = {
    alt: 'ゾウの おくばは、いっしょうで 6くみ。うまれた ときから ちいさく そろって いる',
    svg: `${[0, 1, 2, 3, 4, 5].map(i => molar(40 + i * 46, 96, 18 + i * 5, 14 + i * 3)).join('')}${T(160, 150, '1→6ばんめ だんだん おおきく', 'tx-s')}`,
  };
  F['epq-belt'] = {
    alt: 'すりへった おくばは まえへ おされて ぬけ、うしろから つぎの はが でて くる。ベルトコンベアの よう',
    svg: `<rect x="30" y="80" width="260" height="34" rx="17" style="fill:${C.grayL}"/>${molar(80, 97, 36, 22, '#e6dcc0')}${molar(150, 97, 40, 24)}${molar(225, 97, 44, 26)}${A('M260 140H60')}${T(50, 66, 'ぬける', 'tx-s')}${T(250, 66, 'つぎの は', 'tx-s')}${sub('うしろから まえへ', 186)}`,
  };
  F['epq-look'] = {
    alt: 'みてみよう。はくぶつかんで ゾウの おくばの ほねを みて、じぶんの はと おおきさを くらべる',
    svg: `${molar(110, 96, 100, 60)}${face(250, 96, 1.4, { mouth: 'open' })}${sub('おおきさを くらべよう', 186)}`,
  };

  // ---------- れきし ----------
  F['elephant-history'] = {
    alt: '1728ねん、ベトナムから ゾウが ながさきに きた。オスの ゾウは あるいて えどまで いった',
    svg: `<path d="M20 160Q120 120 300 60" style="fill:none;stroke:${C.gray};stroke-width:3;stroke-dasharray:6 6"/>${T(40, 180, 'ながさき', 'tx-s')}${T(280, 46, 'えど', 'tx-s')}${ele(170, 100, 0.6)}`,
  };
  F['eph-ship'] = {
    alt: 'しょうぐん よしむねの のぞみで、ベトナムから 2とうの ゾウが ふねで ながさきに きた',
    svg: `<path d="M40 130H280L250 160H70Z" style="fill:#8a6a4a"/><path d="M160 130V50L220 110Z" style="fill:#f4efe6"/>${ele(100, 104, 0.35)}${ele(130, 110, 0.3)}<path d="M0 166Q80 156 160 166T320 166" style="fill:none;stroke:${C.blue};stroke-width:4"/>${sub('ベトナムから ながさきへ', 192)}`,
  };
  F['eph-walk'] = {
    alt: 'オスの ゾウは、ながさきから えどまで、やく 80にち かけて あるいた',
    svg: `${ele(130, 90, 0.9)}${[0, 1, 2].map(i => `<ellipse cx="${30 + i * 24}" cy="${168 - i * 4}" rx="7" ry="4" style="fill:${GD}"/>`).join('')}${T(260, 90, 'やく 80にち', 'tx-s')}${sub('あるいて えどへ', 192)}`,
  };
  F['eph-kyoto'] = {
    alt: 'とちゅうの きょうとで てんのうに あい、「こうなん じゅしいの はくぞう」と いう くらいを もらった',
    svg: `${ele(110, 96, 0.8)}<rect x="210" y="40" width="80" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(250, 80, 'じゅ', 'tx-s')}${T(250, 104, 'しい', 'tx-s')}${sub('くらいを もらった', 186)}`,
  };
  F['eph-nakano'] = {
    alt: 'えどでは はまごてんで かわれ、のちに なかのむらの げんすけが ひきとって、みせものに した',
    svg: `<path d="M180 70L250 40L320 70V150H180Z" style="fill:#d9c7a8"/>${ele(250, 112, 0.5)}${adult(90, 40, 1)}${sub('なかのむらの ぞうごや', 192)}`,
  };
  F['eph-look'] = {
    alt: 'みてみよう。ちずで、ながさきから とうきょうまでの みちのりを ゆびで たどる',
    svg: `<rect x="40" y="30" width="240" height="140" rx="10" style="fill:#e6eef0;stroke:${C.gray};stroke-width:2"/><path d="M80 140Q160 110 250 60" style="fill:none;stroke:${C.red};stroke-width:3;stroke-dasharray:6 6"/>${T(80, 160, 'ながさき', 'tx-s')}${T(250, 50, 'とうきょう', 'tx-s')}${sub('ちずで たどろう', 192)}`,
  };
})();
