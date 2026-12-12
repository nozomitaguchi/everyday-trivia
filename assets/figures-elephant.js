// ゾウ（きほん epb-・みみ epe-・は epq-・れきし eph-）の絵。部品は figures-kit2.js。（はなの えは figures-nature6.js の el-）
// 色の約束：ゾウ＝はいいろ、ち＝あか、きば＝クリーム。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, drop, sun, bar, ok, ng, flow, say } = window.AHA_KIT2;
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

  // ---------- みがきで たした え ----------
  F['epb-japan'] = {
    alt: 'にほんに ゾウが きた いちばん ふるい きろくは 1408ねん。どうぶつえんでは 1888ねんに うえので 2とう',
    svg: `${chip(80, 80, '1408ねん', IVORY, 40)}${T(80, 140, 'わかさに 1とう', 'tx-s')}${A('M124 80H190')}${chip(240, 80, '1888ねん', IVORY, 40)}${T(240, 140, 'うえので 2とう', 'tx-s')}${sub('にほんの ゾウの きろく', 186)}`,
  };
  F['ept-units'] = {
    alt: 'ゾウの はなの きんにくは、たてと わの かたちに ならぶ。かぞえかたで やく 4まんとも、15まんとも いわれる',
    svg: `<rect x="40" y="70" width="240" height="56" rx="28" style="fill:${G}"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${64 + i * 24} 74V122" style="stroke:${GD};stroke-width:3"/>`).join('')}<path d="M44 98H276" style="stroke:#fff;stroke-width:2;stroke-dasharray:6 4"/>${T(160, 50, 'たて と わ', 'tx-s')}${sub('かぞえかたで ちがう かず', 180)}`,
  };
  F['epe-skin'] = {
    alt: 'ゾウの ひふは あつさ やく 18ミリ。せなかは 20〜30ミリ、みみは 2ミリより うすい。アジアゾウには あせを だす ところが ほとんど ない',
    svg: `${bar(110, 50, 25 * 6, 24, GD, 'せなか', '20〜30ミリ')}${bar(110, 90, 18 * 6, 24, G, 'へいきん', '18ミリ')}${bar(110, 130, 2 * 6, 24, '#d9a0a0', 'みみ', '2ミリより うすい')}${sub('みみは とても うすい', 186)}`,
  };
  F['epq-ivory'] = {
    alt: 'きばは ぞうげしつ（デンティン）で できて いて、1ねんに やく 17センチ のびる。おおきい ものは 1.8メートル',
    svg: `<path d="M40 140Q160 150 280 60" style="fill:none;stroke:#b9ad8c;stroke-width:22;stroke-linecap:round"/><path d="M40 140Q160 150 280 60" style="fill:none;stroke:${IVORY};stroke-width:18;stroke-linecap:round"/>${T(160, 60, '1ねんに 17センチ', 'tx')}${sub('ぞうげしつで できて いる', 186)}`,
  };
  F['epq-ages'] = {
    alt: 'おくばが はえかわるのは、だいたい 2さい、6さい、10さい、25さい、60さいの ころ。おくば 1ぽんは 5キロより おもい ことも ある',
    svg: `${[['2', 40], ['6', 90], ['10', 140], ['25', 200], ['60', 270]].map(([a, x], i) => `<rect x="${x - 14}" y="${120 - (i + 1) * 12}" width="28" height="${(i + 1) * 12}" rx="4" style="fill:${IVORY};stroke:#b9ad8c"/>${T(x, 140, a + 'さい', 'tx-s')}`).join('')}${sub('あとの はほど おおきい', 186)}`,
  };
  F['eph-boom'] = {
    alt: 'ゾウが にほんに きたのは このとき 5かいめ。でも おおくの ひとが ほんものを みたのは はじめてで、ゾウの ほんが なんさつも でた',
    svg: `${ele(110, 100, 0.8)}${[0, 1, 2].map(i => `<rect x="${200 + i * 30}" y="${70 + i * 6}" width="26" height="70" rx="3" style="fill:${['#c9634e', '#6a98bd', '#e5b844'][i]}"/>`).join('')}${T(245, 160, 'ほんが でた', 'tx-s')}${sub('はじめて みた ゾウ', 192)}`,
  };
  // ---------- ことば ----------
  F['elephant-words'] = {
    alt: 'かんじの「ぞう」は、ながい はなの けものの すがたを えに した もじ',
    svg: `${ele(100, 100, 0.8)}${A('M170 100H210')}${T(256, 120, '象', 'tx-b')}${sub('ゾウの すがたから できた もじ', 186)}`,
  };
  F['epw-kisa'] = {
    alt: 'むかしの にほんでは ゾウを「きさ」と よんだ',
    svg: `${ele(100, 100, 0.8)}${say(180, 50, 110, 50, '', 150, 90)}${T(235, 82, 'きさ', 'tx-b')}${sub('むかしの よびかた', 186)}`,
  };
  F['epw-shape'] = {
    alt: '「象」は かたち と いう いみでも つかう。いんしょう、げんしょう、たいしょう',
    svg: `${chip(70, 90, 'いんしょう', IVORY, 40)}${chip(160, 90, 'げんしょう', IVORY, 40)}${chip(250, 90, 'たいしょう', IVORY, 40)}${sub('「かたち」の いみの 象', 180)}`,
  };
  F['epw-greek'] = {
    alt: 'えいごの エレファントは ギリシャごの エレファスから。エレファスは ゾウと ぞうげの りょうほうの いみ',
    svg: `${chip(80, 90, 'ゾウ', '#e6e8ea', 36)}${chip(240, 90, 'ぞうげ', IVORY, 36)}${T(160, 96, 'エレファス', 'tx-s')}${sub('ひとつの ことばで ふたつ', 180)}`,
  };
  F['epw-look'] = {
    alt: 'みてみよう。「象」の じが はいった ことばを さがす。ぞうげ、きしょう、しょうちょう',
    svg: `${kid(70, 50, 1.1)}${T(210, 80, '象', 'tx-b')}${T(210, 130, 'どこに あるかな', 'tx-s')}${sub('「象」の じを さがそう', 192)}`,
  };

  F['epq-last'] = {
    alt: 'さいごの おくばが すりへると、かたい くさを こなせなく なる。ゾウは あごを まえと うしろに うごかして かむ',
    svg: `${ele(110, 100, 0.8)}${A('M210 80H280')}${A('M280 110H210')}${T(245, 140, 'まえ うしろ', 'tx-s')}${sub('6くみめが さいご', 192)}`,
  };
  F['eph-hiroshima'] = {
    alt: 'ゾウが とおる くにでは、えさや みず、とまる ところの せわに おおくの おかねが かかった',
    svg: `${ele(100, 110, 0.7)}${chip(210, 70, 'えさ', IVORY, 28)}${chip(270, 100, 'みず', '#cde2e8', 28)}${chip(220, 140, 'やど', '#e6e8ea', 28)}${sub('とおる くにの おおしごと', 192)}`,
  };
})();
