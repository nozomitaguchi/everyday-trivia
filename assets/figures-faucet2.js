// じゃぐち (2): きほん（faucet-basics）、なにで できてる（faucet-materials）、レバーの しくみ（faucet-single-lever）。
// みずは あお、おゆは あか、きんぞくは はいいろ、どう（せいどう）は ちゃいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, person, kid, eye, ok, ng, q } = window.AHA_CAR;
  const BR = '#b0835a', CU = '#c98a4e', HOT = '#c9634e', COLD = '#6a98bd';
  const water = (x, y, h, w = 10, cls = 'blue') => `<path class="${cls}" d="M${x - w / 2} ${y}h${w}l${w * 0.1} ${h}h-${w * 1.2}Z" opacity=".75"/>`;
  // かべから でる じゃぐち（よこから、みぎむき）。x,y＝かべの つけね
  const tap = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="${o.body || 'gray'}" x="0" y="-8" width="44" height="16" rx="4"/><rect class="ln thin" x="0" y="-8" width="44" height="16" rx="4"/>
    <path class="${o.body || 'gray'}" d="M40 -6h22q10 0 10 10v20h-12V8H40Z"/><path class="ln thin" d="M40 -6h22q10 0 10 10v20h-12V8H40Z"/>
    <rect class="gray" x="18" y="-26" width="8" height="18"/><rect class="ln thin" x="18" y="-26" width="8" height="18"/>
    <rect class="${o.handle || 'gray'}" x="4" y="-32" width="36" height="8" rx="4"/><rect class="ln thin" x="4" y="-32" width="36" height="8" rx="4"/>
    ${o.flow ? water(66, 24, o.flow, 10, o.hot ? 'red' : 'blue') : ''}</g>`;
  // レバーの じゃぐち（よこから、みぎむき）。up＝レバーを あげて いる
  const lever = (x, y, s = 1, up = false, flow = up) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="gray" x="-16" y="-6" width="32" height="8" rx="2"/>
    <rect class="gray" x="-12" y="-56" width="24" height="52" rx="6"/><rect class="ln thin" x="-12" y="-56" width="24" height="52" rx="6"/>
    <path class="gray" d="M4 -46h44q10 0 10 10v10h-10v-8H4Z"/><path class="ln thin" d="M4 -46h44q10 0 10 10v10h-10v-8H4Z"/>
    <g transform="rotate(${up ? -28 : 0} -6 -58)"><rect class="gray" x="-10" y="-64" width="46" height="9" rx="4"/><rect class="ln thin" x="-10" y="-64" width="46" height="9" rx="4"/></g>
    ${flow ? water(53, -26, 30, 9) : ''}</g>`;
  // まえから みた 2ハンドル
  const two = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="gray" x="-46" y="-14" width="92" height="20" rx="8"/><rect class="ln thin" x="-46" y="-14" width="92" height="20" rx="8"/>
    <rect class="gray" x="-7" y="-4" width="14" height="30" rx="4"/><rect class="ln thin" x="-7" y="-4" width="14" height="30" rx="4"/>
    <circle class="gray" cx="-34" cy="-22" r="12"/><circle class="ln thin" cx="-34" cy="-22" r="12"/><circle cx="-34" cy="-22" r="5" style="fill:${HOT}"/>
    <circle class="gray" cx="34" cy="-22" r="12"/><circle class="ln thin" cx="34" cy="-22" r="12"/><circle cx="34" cy="-22" r="5" style="fill:${COLD}"/></g>`;
  // セラミックの えんばん（うえから）。holes: [[dx,dy,r,cls]]
  const disc = (cx, cy, r, holes, op = 1) => `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:#f4f1ea;stroke:#8c979b;stroke-width:1.5" opacity="${op}"/>
    ${holes.map(([dx, dy, w, h, c]) => `<rect x="${cx + dx - w / 2}" y="${cy + dy - h / 2}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}" style="fill:${c || '#cde2e8'};stroke:#5b5a52;stroke-width:1"/>`).join('')}`;
  const box = (x, y, w, h, cls = 'pale', o = 0.55) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8" opacity="${o}"/>`;
  const house = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="pale" d="M-34 0v-44l34-26 34 26V0Z"/><path class="ln thin" d="M-34 0v-44l34-26 34 26V0Z"/>
    <rect class="glass" x="-22" y="-36" width="16" height="14"/><rect class="ln thin" x="-22" y="-36" width="16" height="14"/></g>`;
  const meter = (x, y) => `<rect class="white" x="${x - 12}" y="${y - 9}" width="24" height="18" rx="3"/><rect class="ln thin" x="${x - 12}" y="${y - 9}" width="24" height="18" rx="3"/><circle class="ln thin" cx="${x}" cy="${y}" r="5"/>`;

  // ---------- きほん ----------
  F['faucet-basics'] = {
    alt: 'じゃぐちは、みちの したの くだから いえまで つづく すいどうの いちばん さき。なかの ぶひんで みずを だしたり とめたり する',
    box: '0 0 320 190',
    svg: `${tap(70, 70, 1.6, { flow: 50 })}${T(110, 170, 'すいどうの いちばん さき', 'tx')}
      ${two(250, 70, 0.9)}${lever(250, 150, 0.8, true)}${T(250, 178, 'いろいろな かたち', 'tx-s')}`,
  };
  F['fb-supply-device'] = {
    alt: 'みちの したの はいすいかんから わかれた きゅうすいかんと、それに つながる じゃぐちなどを まとめて「きゅうすいそうち」と いう。じゃぐちは その いちばん さき',
    box: '0 0 320 200',
    svg: `<path class="ln" d="M0 140h320"/>${T(60, 160, 'みちの した', 'tx-s')}
      <path d="M0 176h320" style="stroke:#6a98bd;stroke-width:10"/>${T(160, 196, 'はいすいかん（すいどうきょく）', 'tx-s')}
      <path d="M200 176V100h56v-30" style="fill:none;stroke:#2e8a63;stroke-width:6;stroke-linejoin:round"/>
      ${meter(200, 140)}${house(270, 140, 1.2)}
      ${tap(240, 66, 0.6, { flow: 16 })}
      <rect x="178" y="40" width="130" height="146" rx="10" style="fill:none;stroke:#2e8a63;stroke-width:2;stroke-dasharray:6 4"/>
      ${T(242, 30, 'きゅうすいそうち', 'tx')}${T(60, 90, 'わかれた くだから', 'tx-s')}${T(60, 106, 'じゃぐちまで', 'tx-s')}${A('M110 100h64')}`,
  };
  F['fb-owner'] = {
    alt: 'きゅうすいそうちは いえの ひとの もちもの。すいどうきょくが つけた メーターだけは すいどうきょくの もの',
    box: '0 0 320 170',
    svg: `${box(10, 20, 140, 130, 'green', 0.18)}${box(170, 20, 140, 130, 'blue', 0.18)}
      ${T(80, 44, 'いえの ひと', 'tx')}${T(240, 44, 'すいどうきょく', 'tx')}
      ${tap(40, 90, 0.9)}${T(80, 138, 'じゃぐち・くだ', 'tx-s')}
      <g transform="translate(240 92) scale(1.8)">${meter(0, 0)}</g>${T(240, 138, 'メーターだけ', 'tx-s')}`,
  };
  F['fb-types-table'] = {
    alt: 'じゃぐちの 4つの しゅるい。たんすいせん、2ハンドル、シングルレバー、サーモスタット',
    box: '0 0 320 200',
    svg: `${box(4, 4, 152, 92)}${box(164, 4, 152, 92)}${box(4, 104, 152, 92)}${box(164, 104, 152, 92)}
      ${tap(36, 46, 0.9)}${T(80, 88, 'たんすいせん（みず だけ）', 'tx-s')}
      ${two(240, 54, 0.95)}${T(240, 88, '2ハンドル（ゆと みず）', 'tx-s')}
      ${lever(56, 172, 0.7, true)}${T(124, 150, 'レバー', 'tx-s')}${T(124, 166, '1ぽん', 'tx-s')}
      <g transform="translate(240 150)"><rect class="gray" x="-56" y="-14" width="112" height="22" rx="8"/><rect class="ln thin" x="-56" y="-14" width="112" height="22" rx="8"/>
      <circle class="gray" cx="-40" cy="-3" r="14"/><circle class="ln thin" cx="-40" cy="-3" r="14"/>${T(-40, 1, '40', 'tx-s')}
      <circle class="gray" cx="40" cy="-3" r="14"/><circle class="ln thin" cx="40" cy="-3" r="14"/></g>${T(240, 188, 'サーモスタット（おんど いってい）', 'tx-s')}`,
  };
  F['fb-single-kinds'] = {
    alt: 'たんすいせんにも、かべから よこに でる よこすいせん、だいから たちあがる たてすいせん、くちの むきを うごかせる じざいすいせんが ある',
    box: '0 0 320 170',
    svg: `<rect class="gray" x="4" y="20" width="10" height="110" opacity=".5"/>${tap(14, 64, 0.9, { flow: 26 })}${T(60, 156, 'よこすいせん', 'tx-s')}
      <path class="ln" d="M110 130h80"/><rect class="gray" x="144" y="72" width="12" height="58"/><rect class="ln thin" x="144" y="72" width="12" height="58"/>
      <path class="gray" d="M150 72q0-10 10-10h14v10h-10Z"/><path class="ln thin" d="M150 72q0-10 10-10h14v10h-10Z"/>
      <rect class="gray" x="134" y="52" width="32" height="8" rx="4"/>${T(150, 156, 'たてすいせん', 'tx-s')}
      <rect class="gray" x="214" y="20" width="10" height="110" opacity=".5"/>
      <rect class="gray" x="224" y="56" width="28" height="14" rx="4"/><path class="gray" d="M248 60l50 14-3 10-50-14Z"/><path class="ln thin" d="M248 60l50 14-3 10-50-14Z"/>
      <path class="arw" d="M300 104q-20 16-44 4"/>${T(266, 156, 'じざいすいせん', 'tx-s')}`,
  };
  F['fb-auto'] = {
    alt: 'てを だすと みずが でる じどうすいせん。TOTOは 1984ねんに うりだした',
    box: '0 0 320 160',
    svg: `<path class="gray" d="M70 130V70q0-20 20-20h50q14 0 14 14v10h-20V70h-44v60Z"/><path class="ln thin" d="M70 130V70q0-20 20-20h50q14 0 14 14v10h-20V70h-44v60Z"/>
      <circle class="coal" cx="144" cy="78" r="4"/>${water(144, 84, 40, 9)}
      <path class="pale" d="M180 100q-24-4-28 10l-6 10 30 4 30-6v-14Z"/><path class="ln thin" d="M180 100q-24-4-28 10l-6 10 30 4 30-6v-14Z"/>
      <path class="ln thin s-soft dash" d="M150 84l14 14"/>
      ${T(250, 70, '1984ねん', 'tx-b')}${T(250, 92, 'じどうすいせん', 'tx')}`,
  };
  F['fb-koma-gap'] = {
    alt: 'ハンドルを ひだりへ まわすと スピンドルが あがり、こまと べんざの あいだに すきまが できて みずが でる。みぎへ まわすと こまが べんざを おさえて とまる',
    box: '0 0 320 200',
    svg: `${[0, 1].map(i => { const x = 20 + i * 160, open = i === 1, ky = open ? 78 : 96; return `
      <path class="gray" d="M${x} 110h40v-40h40v40h40v30h-40v-10h-40v10h-40Z" opacity=".5"/><path class="ln thin" d="M${x} 110h40v-40h40v40h40v30h-40v-10h-40v10h-40Z"/>
      <path class="blue" d="M${x} 114h36v22h-36Z" opacity=".7"/>${open ? `<path class="blue" d="M${x + 44} 92h32v14h-32Z M${x + 124} 114h36v22h-36Z" opacity=".7"/>` : ''}
      <rect class="gray" x="${x + 52}" y="104" width="6" height="8"/><rect class="gray" x="${x + 62}" y="104" width="6" height="8"/>
      <rect class="coal" x="${x + 48}" y="${ky}" width="24" height="8" rx="2"/>
      <rect class="gray" x="${x + 56}" y="20" width="8" height="${ky - 20}"/><rect class="ln thin" x="${x + 56}" y="20" width="8" height="${ky - 20}"/>
      <rect class="red" x="${x + 36}" y="14" width="48" height="10" rx="5"/>`; }).join('')}
      ${T(80, 170, 'みぎへ：とまる', 'tx')}${T(240, 170, 'ひだりへ：でる', 'tx')}
      ${T(80, 188, 'こまが べんざを おさえる', 'tx-s')}${T(240, 188, 'すきまから みずが とおる', 'tx-s')}
      <path class="arw" d="M250 10q-14-8-26 2"/>${A('M182 125h20')}${A('M262 125h18')}`,
  };
  F['fb-turn-direction'] = {
    alt: 'JISの きまりで、じゃぐちは とけいと はんたいまわり（ひだりまわり）で ひらき、とけいまわりで しまる',
    box: '0 0 320 170',
    svg: `${[0, 1].map(i => { const cx = 90 + i * 140; return `<circle class="gray" cx="${cx}" cy="80" r="18"/><circle class="ln thin" cx="${cx}" cy="80" r="18"/>
      <rect class="gray" x="${cx - 46}" y="74" width="92" height="12" rx="6"/><rect class="ln thin" x="${cx - 46}" y="74" width="92" height="12" rx="6"/>
      <rect class="gray" x="${cx - 6}" y="34" width="12" height="92" rx="6"/><rect class="ln thin" x="${cx - 6}" y="34" width="12" height="92" rx="6"/>`; }).join('')}
      <path class="arw" style="stroke:#2e8a63" d="M120 40q-30-24-60 0"/><path class="arw" style="stroke:#c9634e" d="M200 40q30-24 60 0"/>
      ${T(90, 150, 'ひだりまわり＝ひらく', 'tx')}${T(230, 150, 'みぎまわり＝しまる', 'tx')}${T(160, 166, 'うえから みた ハンドル', 'tx-s')}`,
  };
  F['fb-cartridge'] = {
    alt: 'レバーの じゃぐちの なかには、こまの かわりに、あなの あいた セラミックの いたを かさねた カートリッジが はいって いる',
    box: '0 0 320 180',
    svg: `${lever(80, 150, 1.2, true)}
      <rect class="pale" x="62" y="70" width="36" height="34" rx="4" opacity=".9"/><rect class="ln thin" x="62" y="70" width="36" height="34" rx="4"/>
      ${A('M104 86h60')}
      <g transform="translate(240 90)">
        <ellipse cx="0" cy="-20" rx="56" ry="16" style="fill:#f4f1ea;stroke:#8c979b;stroke-width:1.5"/><ellipse cx="-14" cy="-20" rx="12" ry="5" class="glass"/>
        <ellipse cx="0" cy="10" rx="56" ry="16" style="fill:#f4f1ea;stroke:#8c979b;stroke-width:1.5"/><ellipse cx="-20" cy="10" rx="12" ry="5" class="red" opacity=".7"/><ellipse cx="20" cy="10" rx="12" ry="5" class="blue" opacity=".7"/>
      </g>${T(240, 140, 'あなの あいた セラミックの いた', 'tx-s')}${T(240, 156, '（カートリッジの なか）', 'tx-s')}`,
  };
  F['fb-seven-rules'] = {
    alt: 'きゅうすいそうちが まもる 7つの きまり。たいあつ、しんしゅつ、すいげき、ぼうしょく、ぎゃくりゅう ぼうし、たいかん、たいきゅう',
    box: '0 0 320 236',
    svg: `${[['たいあつ', 'みずの ちからで こわれない'], ['しんしゅつ', 'わるい ものが とけださない'], ['すいげき', 'きゅうに とめても へいき'], ['ぼうしょく', 'さびない・くさらない'], ['ぎゃくりゅうぼうし', 'よごれた みずが もどらない'], ['たいかん', 'こおっても こわれない'], ['たいきゅう', 'なんども あけしめ できる']].map(([a, b], i) => { const y = 14 + i * 31; return `${box(6, y, 308, 27, i % 2 ? 'glass' : 'pale', 0.6)}<circle class="blue" cx="22" cy="${y + 13.5}" r="9"/>${T(22, y + 18, i + 1, 'tx-w')}${T(40, y + 18, a, 'tx', 'start')}${T(168, y + 18, b, 'tx-s', 'start')}`; }).join('')}`,
  };
  F['fb-aerator'] = {
    alt: 'じゃぐちの さきの あみの キャップ。さきから そとの くうきを とりこみ、みずに くうきを まぜて だすので、てに あたっても はねにくい',
    box: '0 0 320 190',
    svg: `<rect class="gray" x="120" y="10" width="80" height="40" rx="6"/><rect class="ln thin" x="120" y="10" width="80" height="40" rx="6"/>
      <rect class="white" x="126" y="50" width="68" height="14" rx="3"/><path class="ln thin" d="M126 50h68v14h-68Z M134 50v14M144 50v14M154 50v14M164 50v14M174 50v14M184 50v14"/>
      <path class="arw" d="M90 46q20 0 32 10"/><path class="arw" d="M230 46q-20 0-32 10"/>${T(70, 40, 'くうき', 'tx-s')}${T(250, 40, 'くうき', 'tx-s')}
      <path class="blue" d="M134 66h52l4 70h-60Z" opacity=".55"/>
      ${Array.from({ length: 16 }, (_, i) => `<circle class="white" cx="${138 + (i * 37) % 46}" cy="${74 + (i * 23) % 58}" r="2.6"/>`).join('')}
      ${T(160, 160, 'くうきを まぜた みず', 'tx')}${T(160, 178, 'てに あたっても はねにくい', 'tx-s')}`,
  };
  F['fb-look-types'] = {
    alt: 'だいどころ、せんめんじょ、おふろの じゃぐちが、4つの しゅるいの どれかを みて くらべる。おゆの でる じゃぐちは さわらない',
    box: '0 0 320 190',
    svg: `${box(4, 10, 100, 120)}${box(110, 10, 100, 120)}${box(216, 10, 100, 120)}
      ${lever(54, 110, 0.8, false, false)}${T(54, 30, 'だいどころ', 'tx-s')}
      ${two(160, 90, 0.75)}${T(160, 30, 'せんめんじょ', 'tx-s')}
      ${tap(234, 80, 0.7)}${T(266, 30, 'おふろ', 'tx-s')}
      ${kid(140, 178, 0.9)}${eye(180, 150)}${q(214, 150)}${T(260, 178, 'どれかな？', 'tx-s')}`,
  };
  F['fb-look-tip'] = {
    alt: 'おとなが みずを だした とき、じゃぐちの さきに あみの キャップが あるか したから のぞき、あみの ある じゃぐちと ない じゃぐちで みずの みえかたを くらべる',
    box: '0 0 320 190',
    svg: `${tap(20, 50, 1.2, { flow: 70 })}${tap(180, 50, 1.2, { flow: 70 })}
      <rect class="white" x="100" y="72" width="16" height="6"/><path class="ln thin" d="M100 72h16v6h-16Z M104 72v6M108 72v6M112 72v6"/>
      ${Array.from({ length: 8 }, (_, i) => `<circle class="white" cx="${103 + (i * 5) % 11}" cy="${86 + i * 7}" r="2"/>`).join('')}
      ${T(100, 172, 'あみ あり', 'tx')}${T(260, 172, 'あみ なし', 'tx')}${eye(160, 130)}${T(160, 188, 'みずの みえかたを くらべる', 'tx-s')}`,
  };

  // ---------- なにで できてる ----------
  F['faucet-materials'] = {
    alt: 'ぎんいろの じゃぐちの なかみは どうの ごうきん。ひょうめんに ニッケルと クロムの めっきを かけて いる',
    box: '0 0 320 180',
    svg: `<g transform="translate(24 70) scale(2)"><path d="M0 -8h40v-2h22q14 0 14 14v22h-16V8H0Z" style="fill:${CU};stroke:#9aa3a8;stroke-width:3;stroke-linejoin:round"/></g>
      ${T(90, 150, 'なかは どうの ごうきん', 'tx')}${T(250, 54, 'そとは めっき', 'tx-s')}${T(250, 70, 'ニッケル＋クロム', 'tx-s')}${A('M196 62h-28')}`,
  };
  F['fm-bronze-body'] = {
    alt: 'せいどう いもの（CAC406）は、とかして かたに ながしやすい、さびにくい、けずりやすい、みずの ちからに つよい',
    box: '0 0 320 170',
    svg: `${[['ながしやすい', 'とかして かたへ'], ['さびにくい', 'みずに ふれても'], ['けずりやすい', 'ねじも きれる'], ['あつりょくに つよい', 'みずに おされても']].map(([a, b], i) => { const x = 8 + (i % 2) * 156, y = 8 + Math.floor(i / 2) * 78; return `<rect x="${x}" y="${y}" width="148" height="70" rx="8" style="fill:${CU}" opacity=".25"/>${ok(x + 20, y + 24, 10)}${T(x + 36, y + 29, a, 'tx', 'start')}${T(x + 74, y + 54, b, 'tx-s')}`; }).join('')}`,
  };
  F['fm-bronze-recipe'] = {
    alt: 'CAC406の なかみは、どうを ちゅうしんに、すずや なまりなど。なまりは 4〜6パーセントで、けずりやすく する',
    box: '0 0 320 160',
    svg: `<rect x="20" y="40" width="200" height="40" rx="6" style="fill:${CU}"/>${T(120, 66, 'どうが ちゅうしん', 'tx-k')}
      <rect class="gray" x="220" y="40" width="40" height="40"/>${T(240, 66, 'なまり', 'tx-s')}
      <rect class="pale" x="260" y="40" width="40" height="40"/>${T(280, 66, 'すず', 'tx-s')}<rect class="ln thin" x="20" y="40" width="280" height="40" rx="6"/>
      ${T(240, 104, 'なまり 4〜6％', 'tx')}${T(240, 122, 'けずりやすく なる', 'tx-s')}`,
  };
  F['fm-brass'] = {
    alt: 'おうどう（しんちゅう）は どうと あえんの ごうきん。あえんが ぬけにくい おうどうは すいせんかなぐに つかわれる',
    box: '0 0 320 150',
    svg: `<circle cx="70" cy="60" r="34" style="fill:${CU}"/>${T(70, 65, 'どう', 'tx-k')}${T(130, 66, '＋', 'tx-b')}
      <circle class="gray" cx="190" cy="60" r="34"/>${T(190, 65, 'あえん', 'tx-k')}${T(240, 66, '＝', 'tx-b')}
      <rect x="258" y="34" width="54" height="52" rx="6" style="fill:#e5b844"/>${T(285, 65, 'おうどう', 'tx-k')}
      ${T(160, 124, 'しんちゅう とも いう', 'tx')}${T(160, 142, 'あえんが ぬけにくい ものを すいせんに', 'tx-s')}`,
  };
  F['fm-lead-leach'] = {
    alt: 'せいどうに ふくまれる なまりは、ふれて いる すいどうすいに とけだす せいしつが ある',
    box: '0 0 320 160',
    svg: `<rect x="20" y="40" width="280" height="70" rx="10" style="fill:${CU}" opacity=".35"/><rect class="blue" x="40" y="58" width="240" height="34" rx="6" opacity=".6"/>
      ${[70, 130, 190, 250].map(x => `<circle class="gray" cx="${x}" cy="48" r="5"/><path class="arw" d="M${x} 54v14"/>`).join('')}
      ${T(160, 80, 'すいどうすい', 'tx-k')}${T(160, 30, 'くだの なかの なまりが とけだす', 'tx-s')}${T(160, 136, 'だから へらしたい', 'tx')}`,
  };
  F['fm-lead-rule'] = {
    alt: '2003ねん4がつから、じゃぐちから とけだす なまりの きじゅんが 1リットルあたり 0.005ミリグラムから 0.001ミリグラムに きびしく なった。どうごうきんの ものは 0.047から 0.007に',
    box: '0 0 320 170',
    svg: `${T(160, 22, '1リットルあたりの なまり（ミリグラム）', 'tx-s')}
      ${T(14, 60, 'ふつう', 'tx', 'start')}<rect class="gray" x="108" y="46" width="90" height="18"/>${T(153, 59, '0.005', 'tx-k')}${A('M202 55h18')}<rect class="green" x="226" y="46" width="18" height="18"/>${T(276, 59, '0.001', 'tx')}
      ${T(14, 104, 'どうごうきん', 'tx', 'start')}<rect class="gray" x="108" y="90" width="90" height="18"/>${T(153, 103, '0.047', 'tx-k')}${A('M202 99h18')}<rect class="green" x="226" y="90" width="14" height="18"/>${T(276, 103, '0.007', 'tx')}
      ${T(160, 146, '2003ねん4がつ1にちから', 'tx')}${T(160, 164, '（ぼうの ながさは ぎょうごとの くらべ）', 'tx-s')}`,
  };
  F['fm-bismuth'] = {
    alt: 'なまりの かわりに、ビスマスや ケイそを いれた どうごうきんが つかわれて いる',
    box: '0 0 320 140',
    svg: `<rect class="gray" x="40" y="40" width="70" height="40" rx="6"/>${T(75, 65, 'なまり', 'tx-k')}${ng(110, 40, 10)}
      ${A('M126 60h50')}
      <rect class="purple" x="190" y="24" width="96" height="30" rx="6"/>${T(238, 44, 'ビスマス', 'tx-w')}
      <rect class="pale" x="190" y="64" width="96" height="30" rx="6"/>${T(238, 84, 'ケイそ', 'tx-k')}
      ${T(160, 122, 'なまりの かわりに いれる', 'tx')}`,
  };
  const step = (n, label, sub, art) => ({ box: '0 0 320 170', svg: `<circle class="orange" cx="24" cy="24" r="14"/>${T(24, 29, n, 'tx-w')}${T(46, 29, label, 'tx', 'start')}${art}${sub ? T(160, 160, sub, 'tx-s') : ''}` });
  F['fm-step-sand'] = { alt: '1. すなを かためて、じゃぐちの かたちの くうどうを つくる（すながた）', ...step(1, 'すなの かたを つくる', 'すなを かためて じゃぐちの かたちの あなに', `
    <rect class="pale" x="60" y="50" width="200" height="90" rx="4"/><rect x="60" y="50" width="200" height="90" rx="4" style="fill:none;stroke:#b0835a;stroke-width:2"/>
    ${Array.from({ length: 40 }, (_, i) => `<circle class="brown" cx="${68 + (i * 47) % 186}" cy="${56 + (i * 29) % 78}" r="1.6"/>`).join('')}
    <path class="white" d="M90 86h60v-8h40q14 0 14 14v26h-14v-18h-40v8H90Z"/><path class="ln thin" d="M90 86h60v-8h40q14 0 14 14v26h-14v-18h-40v8H90Z"/>`) };
  F['fm-step-pour'] = { alt: '2. やく 1160ど に とけた きんぞくを かたに ながしこむ', ...step(2, 'とけた きんぞくを ながす', 'ながしこむ ときの おんど へいきん やく1160ど', `
    <rect class="pale" x="70" y="96" width="180" height="50" rx="4"/><rect x="70" y="96" width="180" height="50" rx="4" style="fill:none;stroke:#b0835a;stroke-width:2"/>
    <path class="orange" d="M110 116h60v-6h30v18h-90Z"/><path class="gray" d="M120 50h60l-10 20h-40Z"/><path class="ln thin" d="M120 50h60l-10 20h-40Z"/>
    <path class="orange" d="M150 70q4 16 2 40h-6q-2-24 4-40Z"/>${T(250, 70, '1160ど', 'tx-b')}`) };
  F['fm-step-cut'] = { alt: '3. かたまったら きかいで けずって かたちを しあげる（かこう）', ...step(3, 'けずる', 'きかいで けずって しあげる', `
    <g transform="translate(70 70) scale(1.6)"><rect x="0" y="-8" width="44" height="16" rx="4" style="fill:${CU}"/><path d="M40 -6h22q10 0 10 10v20h-12V8H40Z" style="fill:${CU}"/><path class="ln thin" d="M0 -8h44v16H0Z M40 -6h22q10 0 10 10v20h-12V8H40Z"/></g>
    <path class="gray" d="M40 50h20v40H40Z"/><path class="ln thin" d="M40 50h20v40H40Z"/>${A('M58 70h10')}
    ${[0, 1, 2].map(i => `<path class="ln thin s-soft" d="M${66 + i * 4} ${60 - i * 6}l-6 -8"/>`).join('')}`) };
  F['fm-step-polish'] = { alt: '4. めっきの まえに ひょうめんを みがく。この とき ちいさな きずが みつかったら なおす', ...step(4, 'みがく', 'みがいて、ちいさな きずを なおす', `
    <g transform="translate(70 70) scale(1.6)"><rect x="0" y="-8" width="44" height="16" rx="4" style="fill:${CU}"/><path d="M40 -6h22q10 0 10 10v20h-12V8H40Z" style="fill:${CU}"/><path class="ln thin" d="M0 -8h44v16H0Z M40 -6h22q10 0 10 10v20h-12V8H40Z"/></g>
    <circle class="gray" cx="240" cy="80" r="30"/><circle class="ln thin" cx="240" cy="80" r="30"/><path class="arw" d="M262 50q20 30 0 60"/>
    <path class="ln thin" style="stroke:#fff" d="M84 60l8 0M100 60l8 0"/>`) };
  F['fm-step-plate'] = { alt: '5. ニッケルの めっきの うえに クロムの めっきを かさねる', ...step(5, 'めっき', 'どうの うえに ニッケル、その うえに クロム', `
    <rect x="60" y="110" width="200" height="30" style="fill:${CU}"/>${T(160, 130, 'どうの ごうきん', 'tx-k')}
    <rect class="pale" x="60" y="92" width="200" height="18"/>${T(160, 105, 'ニッケル', 'tx-s')}
    <rect class="glass" x="60" y="82" width="200" height="10"/>${T(290, 90, 'クロム', 'tx-s')}<path class="ln thin" d="M60 82h200v58H60Z"/>`) };
  F['fm-step-assemble'] = { alt: '6. ハンドル、こまや カートリッジ、パッキンを いれて くみたてる', ...step(6, 'くみたてる', 'ぶひんを いれて じゃぐちに', `
    ${tap(150, 100, 1.3)}<rect class="coal" x="24" y="60" width="26" height="8" rx="2"/>${T(37, 84, 'こま', 'tx-s')}
    <circle cx="92" cy="64" r="8" style="fill:none;stroke:#33322e;stroke-width:4"/>${T(92, 84, 'パッキン', 'tx-s')}${A('M110 64h30')}`) };
  F['fm-miyama'] = {
    alt: 'ぎふけん やまがたしの みやま ちくは、すいせんバルブの いちだい さんちとして しられて きた',
    box: '0 0 320 160',
    svg: `<path class="green" d="M0 120q60-80 120-40q50-60 110 0q40-30 90 10v30H0Z" opacity=".35"/><path class="ln thin" d="M0 120q60-80 120-40q50-60 110 0q40-30 90 10"/>
      ${[90, 140, 190].map(x => `<rect class="pale" x="${x}" y="98" width="34" height="26"/><path class="ln thin" d="M${x} 98h34v26h-34Z M${x} 98l17-12 17 12"/>`).join('')}
      ${tap(250, 40, 0.6)}${T(160, 146, 'ぎふけん やまがたし みやま', 'tx')}`,
  };
  F['fm-look-mirror'] = {
    alt: 'いえの じゃぐちの ひょうめんに じぶんの かおが うつるか みる。めっきの めん。さわらず すこし はなれて みる',
    box: '0 0 320 180',
    svg: `${tap(40, 70, 2)}<ellipse class="white" cx="104" cy="72" rx="14" ry="5" opacity=".9"/>
      <circle class="pale" cx="104" cy="56" r="5"/>${kid(250, 160, 1.3)}${eye(200, 90)}${T(110, 160, 'かおが うつるかな', 'tx')}`,
  };
  F['fm-look-worn'] = {
    alt: 'こうえんや がっこうの ふるい じゃぐちで、めっきが すりへった ところの したの いろが ぎんいろと ちがうか みくらべる',
    box: '0 0 320 180',
    svg: `${tap(30, 70, 1.8)}<path d="M50 60q10-6 24 0q6 8-6 12q-14 4-18-12Z" style="fill:${CU}"/>
      <circle cx="62" cy="64" r="26" style="fill:none;stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>
      ${eye(220, 70)}${T(230, 110, 'すりへった ところ', 'tx')}${T(230, 128, 'したの いろは？', 'tx-s')}${q(270, 70)}`,
  };

  // ---------- レバーの しくみ ----------
  const H = '#e8a598', C2 = '#9fc0da';
  F['faucet-single-lever'] = {
    alt: 'レバーの じゃぐちは、レバーを あげると みずが でて、さげると とまる。なかで あなの あいた セラミックの いたが ずれる',
    box: '0 0 320 180',
    svg: `${lever(70, 150, 1.3, false, false)}${lever(230, 150, 1.3, true)}${T(80, 172, 'さげる：とまる', 'tx')}${T(240, 172, 'あげる：でる', 'tx')}`,
  };
  F['fl-discs'] = {
    alt: 'セラミックの えんばんが かさなって いて、レバーで うえの いたを ずらすと、あなの かさなりが かわる',
    box: '0 0 320 190',
    svg: `${disc(90, 90, 56, [[-20, 18, 22, 30, H], [20, 18, 22, 30, C2], [0, -26, 40, 16]])}${T(90, 166, 'したの いた（うごかない）', 'tx-s')}
      ${disc(230, 90, 56, [[-20, 18, 22, 30, H], [20, 18, 22, 30, C2], [0, -26, 40, 16]], 0.6)}
      <circle cx="230" cy="80" r="56" style="fill:#f4f1ea;stroke:#5b5a52;stroke-width:1.5;stroke-dasharray:5 3" opacity=".7"/><rect x="214" y="78" width="32" height="34" rx="10" style="fill:#5ba3c7;stroke:#5b5a52" opacity=".5"/>
      ${T(230, 166, 'うえの いたを ずらす', 'tx-s')}${T(160, 20, 'あか＝おゆ あお＝みず', 'tx-s')}<path class="arw" d="M280 30q14 10 4 26"/>`,
  };
  F['fl-move'] = {
    alt: 'レバーを うえしたに うごかすと みずの りょう、ひだりみぎに うごかすと おんどが かわる',
    box: '0 0 320 190',
    svg: `<circle class="gray" cx="160" cy="96" r="14"/><circle class="ln thin" cx="160" cy="96" r="14"/>
      <path class="arw" d="M160 76V30"/><path class="arw" d="M160 116v46"/><path class="arw" style="stroke:#c9634e" d="M140 96H80"/><path class="arw" style="stroke:#6a98bd" d="M180 96h60"/>
      ${T(160, 20, 'うえ：たくさん でる', 'tx')}${T(160, 180, 'した：とまる', 'tx')}${T(56, 84, 'ひだり', 'tx')}${T(56, 116, 'おゆ', 'tx-s')}${T(264, 84, 'みぎ', 'tx')}${T(264, 116, 'みず', 'tx-s')}`,
  };
  F['fl-alumina'] = {
    alt: 'えんばんの ざいりょうは アルミナや たんかケイそ。こなを プレスして かためて たくさん つくる',
    box: '0 0 320 160',
    svg: `${Array.from({ length: 30 }, (_, i) => `<circle class="white" cx="${40 + (i * 13) % 60}" cy="${70 + (i * 7) % 36}" r="3"/><circle class="ln thin" cx="${40 + (i * 13) % 60}" cy="${70 + (i * 7) % 36}" r="3"/>`).join('')}
      ${T(70, 130, 'アルミナの こな', 'tx-s')}${A('M114 88h30')}
      <rect class="gray" x="156" y="30" width="50" height="24"/><path class="arw" d="M181 56v10"/><rect class="gray" x="150" y="100" width="62" height="16"/>
      <ellipse cx="181" cy="88" rx="28" ry="8" style="fill:#f4f1ea;stroke:#8c979b;stroke-width:1.5"/>${T(181, 136, 'プレスで かためる', 'tx-s')}${A('M220 88h20')}
      ${disc(278, 88, 26, [[0, 0, 14, 14]])}${T(278, 136, 'えんばん', 'tx-s')}`,
  };
  F['fl-flat'] = {
    alt: 'えんばんの ひょうめんは、でこぼこ Ra0.2マイクロメートル いか、たいらさ 0.3マイクロメートル いかに みがく。0.3マイクロメートルは 1ミリの やく3300ぶんの1',
    box: '0 0 320 170',
    svg: `<rect x="30" y="70" width="260" height="30" style="fill:#f4f1ea;stroke:#8c979b;stroke-width:1.5"/><rect x="30" y="40" width="260" height="30" style="fill:#f4f1ea;stroke:#8c979b;stroke-width:1.5"/>
      <path class="ln" d="M30 70h260"/>${ok(300, 70, 9)}${T(160, 28, 'ぴったり かさなって みずを とめる', 'tx-s')}
      ${T(160, 126, 'たいらさ 0.3マイクロメートル いか', 'tx')}${T(160, 146, '1ミリの やく 3300ぶんの1', 'tx-s')}`,
  };
  F['fl-why-ceramic'] = {
    alt: 'セラミックは きんぞくより かたく、さびにくく、すりへりにくい。みずを とめる ちからが ながもちする',
    box: '0 0 320 170',
    svg: `${[['かたい', 'H'], ['さびにくい', 'S'], ['すりへりにくい', 'W']].map(([a], i) => { const x = 54 + i * 106; return `${disc(x, 70, 36, [[0, 0, 16, 16]])}${ok(x + 28, 40, 10)}${T(x, 130, a, 'tx')}`; }).join('')}${T(160, 158, 'だから みずを ながく とめられる', 'tx-s')}`,
  };
  F['fl-jis-down-stop'] = {
    alt: 'いまの JIS B 2061は、レバーを さげて とめる ほうしきと きめて いる。さげると とまる、あげると でる',
    box: '0 0 320 180',
    svg: `${lever(80, 140, 1.2, true)}${lever(230, 140, 1.2, false, false)}
      <path class="arw" d="M54 52q-16-8-10-26"/><path class="arw" d="M206 52q-16 8-10 24"/>
      ${T(90, 166, 'あげる＝でる', 'tx')}${T(240, 166, 'さげる＝とまる', 'tx')}${T(160, 20, 'きかく（ジス）の きまり', 'tx-s')}`,
  };
  F['fl-2000'] = {
    alt: 'むかしは さげると でる じゃぐちと あげると でる じゃぐちが まざって いた。1997ねんに きめて、2000ねん3がつ31にちで あげると でるに そろった',
    box: '0 0 320 190',
    svg: `${box(6, 10, 148, 120, 'pale')}${box(166, 10, 148, 120, 'green', 0.2)}
      ${T(80, 32, '2000ねん3がつまで', 'tx-s')}${lever(50, 100, 0.7, false, true)}${lever(110, 100, 0.7, true)}${T(80, 126, 'まざって いた', 'tx-s')}
      ${T(240, 32, '2000ねん4がつから', 'tx-s')}${lever(210, 100, 0.7, true)}${lever(270, 100, 0.7, true)}${T(240, 126, 'あげると でる', 'tx-s')}
      ${T(160, 160, '1997ねんに きめる', 'tx')}${T(160, 180, '3ねん かけて きりかえ', 'tx-s')}`,
  };
  F['fl-myth'] = {
    alt: 'しんさいの とき おちた ものが レバーを さげたから、と いわれる ことが ある。でも きかくを つくった がわは、かいがいの せいひんに あわせた と せつめいして いる',
    box: '0 0 320 190',
    svg: `${box(6, 10, 148, 140, 'pale')}${box(166, 10, 148, 140, 'blue', 0.18)}
      ${T(80, 30, 'よく いわれる', 'tx-s')}${lever(70, 122, 0.8, false, true)}<rect class="brown" x="60" y="54" width="22" height="16" transform="rotate(20 71 62)"/><path class="arw" d="M72 40v10"/>${q(130, 50)}
      ${T(80, 142, 'しんさいで おちた もの？', 'tx-s')}
      ${T(240, 30, 'きかくを つくった がわ', 'tx-s')}<circle class="blue" cx="240" cy="80" r="30" opacity=".6"/><path class="ln thin" d="M210 80h60M240 50q-16 30 0 60q16-30 0-60"/>
      ${T(240, 142, 'かいがいに あわせた', 'tx-s')}${T(160, 176, 'りゆうは いくつか いわれて いる', 'tx-s')}`,
  };
  F['fl-hot-left'] = {
    alt: '2ハンドルの じゃぐちは、むかって みぎが みず、ひだりが おゆと JISで きまって いる',
    box: '0 0 320 170',
    svg: `${two(160, 104, 1.6)}${T(106, 24, 'ひだり＝おゆ', 'tx')}${T(214, 24, 'みぎ＝みず', 'tx')}${T(160, 162, 'むかって みた とき', 'tx-s')}`,
  };
  F['fl-mark'] = {
    alt: 'おゆと みずの くべつが いる ものには、くべつが かんたんに わかる ひょうじを する。いろの していは きかくに みあたらない',
    box: '0 0 320 150',
    svg: `<circle class="gray" cx="100" cy="70" r="34"/><circle class="ln thin" cx="100" cy="70" r="34"/><circle cx="100" cy="70" r="14" style="fill:${HOT}"/>${T(100, 74, 'ゆ', 'tx-w')}
      <circle class="gray" cx="220" cy="70" r="34"/><circle class="ln thin" cx="220" cy="70" r="34"/><circle cx="220" cy="70" r="14" style="fill:${COLD}"/>${T(220, 74, 'みず', 'tx-w')}
      ${T(160, 132, 'みて わかる しるしを つける', 'tx')}`,
  };
  F['fl-hammer'] = {
    alt: 'みずを きゅうに とめると、くだの なかの あつりょくが きゅうに あがって「ドン」と なる。2〜3びょう かけて ゆっくり とめる',
    box: '0 0 320 180',
    svg: `<path d="M10 120h220v-50" style="fill:none;stroke:#6a98bd;stroke-width:14"/>${lever(250, 80, 0.8, false, false)}
      ${[40, 80, 120, 160].map(x => `<path class="arw" d="M${x} 120h22"/>`).join('')}
      <path class="ln s-red" d="M196 96l10-10M206 106l14-4M196 132l12 8"/>${T(150, 60, 'ドン！', 'tx-b')}
      ${T(160, 160, '2〜3びょう かけて ゆっくり とめる', 'tx')}`,
  };
  F['fl-hammer-rule'] = {
    alt: 'きゅうに とまった ときに あがる あつりょくは 1.5メガパスカル いか、と くにの しょうれいと JISで きめて いる',
    box: '0 0 320 150',
    svg: `<rect class="pale" x="40" y="30" width="60" height="90"/><rect class="red" x="40" y="60" width="60" height="60" opacity=".6"/><path class="ln thin" d="M40 30h60v90H40Z"/>
      <path class="ln s-red" d="M30 60h80"/>${T(180, 64, '1.5メガパスカル いか', 'tx')}${T(180, 86, 'しょうれい・ジス', 'tx-s')}`,
  };
  F['fl-100k'] = {
    alt: 'JISは 10まんかい あけしめした あとも せいのうを たもつ ことを もとめて いる。くにの たいきゅうの きじゅんは すいせんには あてはめない',
    box: '0 0 320 160',
    svg: `${T(160, 50, '10まんかい', 'tx-b')}${T(160, 72, 'あけしめの しけん（ジス）', 'tx')}
      ${lever(40, 140, 0.6, true)}${lever(86, 140, 0.6, false, false)}<path class="arw" d="M126 112h14"/>${ok(156, 112, 12)}
      ${T(244, 106, 'しょうれいの きじゅんは', 'tx-s')}${T(244, 122, 'すいせんには つかわない', 'tx-s')}`,
  };
  F['fl-look-lever'] = {
    alt: 'おとなが レバーの じゃぐちを つかう とき、あげて だし、さげて とめるのを みる。ひだりみぎの どちらに おゆの しるしが あるかも みる',
    box: '0 0 320 180',
    svg: `${lever(110, 140, 1.4, true)}<circle cx="96" cy="64" r="5" style="fill:${HOT}"/><circle cx="124" cy="64" r="5" style="fill:${COLD}"/>
      ${person(290, 150, 1)}${kid(244, 166, 1)}${eye(222, 96)}${T(110, 172, 'あげて でる？', 'tx')}`,
  };
  F['fl-look-two'] = {
    alt: '2ハンドルの じゃぐちを みつけたら、おゆの ハンドルが どちらに あるか よそうしてから しるしを みる',
    box: '0 0 320 180',
    svg: `<g transform="translate(160 70) scale(1.5)"><rect class="gray" x="-46" y="-14" width="92" height="20" rx="8"/><rect class="gray" x="-7" y="-4" width="14" height="30" rx="4"/>
      <circle class="gray" cx="-34" cy="-22" r="12"/><circle class="gray" cx="34" cy="-22" r="12"/></g>${q(109, 37)}${q(211, 37)}
      ${kid(160, 170, 1)}${T(70, 150, 'よそう', 'tx')}${T(250, 150, 'しるしを みる', 'tx')}`,
  };
})();
