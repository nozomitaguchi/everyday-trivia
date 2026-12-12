// くちびる（きほん・いろが かわる・ぬる ものの れきし・ことば）の絵。
// 色の約束：くちびる＝あかい ピンク、ちの くだ＝あか、さむい＝あお、ろう・あぶら＝うすい きいろ、むかし＝うす ちゃ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const C = { lip: '#d9757a', lipD: '#b5525a', purple: '#8f83bf', skin: '#f3d9c2', skinD: '#e2bfa3', hair: '#4a3b30', blood: '#c9634e', bloodD: '#6b4a8a', wax: '#f0e2b0', old: '#efe3c8', cold: '#6a98bd' };

  // かおの したはんぶんと くちびる（まえ）
  const lipsShape = (x, y, s = 1, col = C.lip) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-60 0Q-30 -26 -8 -20Q0 -16 8 -20Q30 -26 60 0Q30 6 0 4Q-30 6 -60 0Z" style="fill:${col}"/>
      <path d="M-60 0Q-30 6 0 4Q30 6 60 0Q30 34 0 32Q-30 34 -60 0Z" style="fill:${col};opacity:.9"/>
      <path d="M-60 0Q-30 6 0 4Q30 6 60 0" style="fill:none;stroke:${C.lipD};stroke-width:2"/></g>`;
  const face = (x, y, s = 1, lip = C.lip) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="70" ry="84" style="fill:${C.skin}"/><path d="M-70 -20Q-70 -96 0 -96Q70 -96 70 -20Q50 -70 -70 -20Z" style="fill:${C.hair}"/>
      <circle cx="-26" cy="-14" r="5" class="coal"/><circle cx="26" cy="-14" r="5" class="coal"/><path d="M0 0Q-6 18 4 20" class="ln thin"/>${lipsShape(0, 42, 0.5, lip)}</g>`;
  const kid = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-30" r="12" style="fill:${C.skin}"/><path d="M-12 -32Q-12 -44 0 -44Q12 -44 12 -34Q4 -40 -12 -32Z" style="fill:${C.hair}"/><path d="M-13 -16H13L15 22H-15Z" class="yellow"/><path d="M-9 22V44M9 22V44" style="stroke:#555;stroke-width:6"/></g>`;
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="10" style="fill:none;stroke:#2e8a63;stroke-width:3"/>`;
  const ng = (x, y) => `<path d="M${x - 8} ${y - 8}L${x + 8} ${y + 8}M${x + 8} ${y - 8}L${x - 8} ${y + 8}" style="stroke:#c9634e;stroke-width:3.5;stroke-linecap:round"/>`;
  const vessel = (x, y, w, col = C.blood, th = 4) => `<path d="M${x} ${y}q${w / 4} -8 ${w / 2} 0t${w / 2} 0" style="fill:none;stroke:${col};stroke-width:${th}"/>`;

  // ---------- きほん ----------
  F['lips-basics'] = {
    alt: 'かおの くちびる。そとがわの ひふと、あかい ところと、くちの なかの 3つに わかれる',
    svg: `${face(110, 104, 1)}${L('M150 150L210 150')}${T(216, 154, 'あかい ところ', 'tx-s', 'start')}${L('M140 130L210 120')}${T(216, 124, 'ひふ', 'tx-s', 'start')}`,
  };
  F['lpb-parts'] = {
    alt: 'くちびるの だんめん。そとの ひふ、まんなかの あかい ところ、うちがわの くちの なかの ねんまく',
    svg: `<path d="M60 40Q200 20 230 100Q200 180 60 160Z" style="fill:${C.skin}"/><path d="M180 40Q250 60 250 100Q250 140 180 160Q210 100 180 40Z" style="fill:${C.lip}"/><path d="M60 160Q150 150 180 160Q120 100 60 100Z" style="fill:#e8a0a8"/>
      ${T(90, 74, 'ひふ', 'tx-s')}${T(270, 60, 'あかい ところ', 'tx-s', 'end')}${T(110, 140, 'くちの なか', 'tx-s')}${T(160, 192, 'よこから みた くちびる', 'tx-s')}`,
  };
  F['lpb-no-glands'] = {
    alt: 'ほおの ひふには けと あせの でぐちと あぶらの でぐちが ある。くちびるの あかい ところには どれも ない',
    svg: `<rect x="20" y="70" width="130" height="60" rx="6" style="fill:${C.skin}"/><rect x="170" y="70" width="130" height="60" rx="6" style="fill:${C.lip}"/>
      ${[40, 80, 120].map(x => `<path d="M${x} 70V44" style="stroke:${C.hair};stroke-width:2"/>`).join('')}${[60, 100].map(x => `<circle cx="${x}" cy="76" r="4" style="fill:#cde2e8"/>`).join('')}
      ${T(85, 156, 'ほお：け・あせ・あぶら', 'tx-s')}${T(235, 156, 'くちびる：どれも ない', 'tx-s')}${ok(85, 30)}${ng(235, 40)}`,
  };
  F['lpb-red'] = {
    alt: 'くちびるの あかい ところは、いちばん そとの かたい そうが うすく、すぐ したに ほそい ちの くだが たくさん ある',
    svg: `<rect x="20" y="40" width="130" height="16" style="fill:#e9d4b8"/><rect x="20" y="56" width="130" height="90" style="fill:${C.skin}"/>${vessel(30, 120, 110)}
      <rect x="170" y="40" width="130" height="5" style="fill:#e9d4b8"/><rect x="170" y="45" width="130" height="101" style="fill:#f0c8c8"/>${vessel(180, 62, 110)}${vessel(180, 82, 110)}${vessel(180, 102, 110)}
      ${T(85, 170, 'ほお：あつい ふた', 'tx-s')}${T(235, 170, 'くちびる：うすい ふた', 'tx-s')}${T(235, 188, 'ちの いろが すける', 'tx-s')}`,
  };
  F['lpb-muscle'] = {
    alt: 'くちの まわりを わの ように とりまく きんにく。ちぢむと くちが とじる',
    svg: `${lipsShape(110, 100, 1.2)}<ellipse cx="110" cy="104" rx="90" ry="44" style="fill:none;stroke:#b0835a;stroke-width:8;opacity:.6"/>
      ${lipsShape(260, 104, 0.6)}<ellipse cx="260" cy="106" rx="40" ry="20" style="fill:none;stroke:#b0835a;stroke-width:6;opacity:.6"/>${A('M206 104H222')}${T(160, 180, 'わの きんにくが ぎゅっ', 'tx-s')}`,
  };
  F['lpb-sense'] = {
    alt: 'くちびるには かんじる しんけいが たくさん きて いて、ふれた ことに とても びんかん',
    svg: `${face(100, 104, 0.95)}<path d="M100 140Q60 110 40 60M100 140Q90 90 110 40M100 140Q140 110 160 70" style="fill:none;stroke:#e5b844;stroke-width:3"/>
      <path d="M220 90Q240 70 266 84L280 100" style="fill:${C.skin};stroke:#a88;stroke-width:1"/>${T(250, 140, 'さわると すぐ わかる', 'tx-s')}`,
  };
  F['lpb-jobs'] = {
    alt: 'くちびるの しごと。たべる・のむ、はなす、いきを する、かおの ひょうじょう',
    svg: `${[['たべる', 40], ['はなす', 120], ['いき', 200], ['えがお', 280]].map(([s, x], i) => `${lipsShape(x, 80, 0.5, C.lip)}${T(x, 140, s, 'tx-s')}`).join('')}
      <rect x="30" y="56" width="20" height="8" rx="3" class="brown"/>${[0, 1, 2].map(i => `<path d="M${142 + i * 6} ${70 - i * 4}q6 4 0 8" class="ln thin"/>`).join('')}<path d="M226 80h20" class="ln thin dash"/><path d="M256 90Q280 104 304 90" class="ln"/>`,
  };
  F['lpb-baby'] = {
    alt: 'あかちゃんの くちびるは、おちちを すうのに むいた かたちを して いる',
    svg: `<circle cx="130" cy="100" r="56" style="fill:${C.skin}"/><circle cx="110" cy="86" r="4" class="coal"/><circle cx="150" cy="86" r="4" class="coal"/>${lipsShape(130, 128, 0.32)}
      <path d="M190 120Q230 110 260 130" style="fill:none;stroke:#fff;stroke-width:14"/><ellipse cx="262" cy="130" rx="20" ry="12" class="white"/>${T(160, 190, 'おちちを すう', 'tx-s')}`,
  };
  F['lpb-human'] = {
    alt: 'あかい くちびるが はっきり あるのは ひとだけ。ことばの こまかい おとと かんけいが あるのかも しれない',
    svg: `${face(90, 104, 0.9)}<g transform="translate(240 110)"><ellipse rx="54" ry="60" style="fill:#8a6a4a"/><ellipse cy="20" rx="34" ry="26" style="fill:#c9a07a"/><path d="M-20 30Q0 36 20 30" class="ln"/><circle cx="-18" cy="-14" r="5" class="coal"/><circle cx="18" cy="-14" r="5" class="coal"/></g>
      ${T(90, 196, 'ひと：あかい', 'tx-s')}${T(240, 196, 'サル：めだたない', 'tx-s')}`,
  };
  F['lpb-look'] = {
    alt: 'みてみよう。かがみで、くちびるの あかい ところと ほおの ひふの さかいめを みる。こまかい しわや けが あるか くらべる',
    svg: `<ellipse cx="130" cy="100" rx="90" ry="80" style="fill:#cde2e8"/><ellipse cx="130" cy="100" rx="90" ry="80" class="ln"/>${lipsShape(130, 110, 0.9)}
      <circle cx="210" cy="90" r="20" style="fill:none;stroke:#b0835a;stroke-width:3"/>${T(270, 60, 'さかいめ', 'tx-s')}${T(270, 80, 'どこ？', 'tx-s')}`,
  };

  // ---------- いろが かわる ----------
  F['lips-color'] = {
    alt: 'いつもの あかい くちびると、さむい ときの むらさきっぽい くちびる',
    svg: `${lipsShape(80, 100, 0.9)}${lipsShape(240, 100, 0.9, C.purple)}${T(80, 160, 'いつも', 'tx-s')}${T(240, 160, 'さむい とき', 'tx-s')}
      ${[0, 1, 2].map(i => `<path d="M${226 + i * 14} 50l-6 10h12z" style="fill:#cde2e8"/>`).join('')}`,
  };
  F['lpc-blood'] = {
    alt: 'さんそを たくさん もった ちは あかるい あか。さんそが へった ちは くらい あおむらさき',
    svg: `${vessel(30, 80, 120, C.blood, 14)}${vessel(170, 80, 120, C.bloodD, 14)}
      ${[0, 1, 2, 3].map(i => `<circle cx="${50 + i * 26}" cy="${110}" r="6" style="fill:#cde2e8"/>`).join('')}<circle cx="210" cy="110" r="6" style="fill:#cde2e8"/>
      ${T(90, 150, 'さんそ たっぷり：あか', 'tx-s')}${T(230, 150, 'さんそ すくない', 'tx-s')}${T(230, 168, '：くらい むらさき', 'tx-s')}`,
  };
  F['lpc-cold'] = {
    alt: 'さむいと、ちの くだが ほそく ちぢむ。ながれる ちが へって、くちびるが むらさきっぽく みえる',
    svg: `<rect x="20" y="40" width="120" height="100" rx="8" style="fill:#f0c8c8"/>${vessel(30, 90, 100, C.blood, 12)}
      <rect x="180" y="40" width="120" height="100" rx="8" style="fill:#d9cde8"/>${vessel(190, 90, 100, C.bloodD, 4)}${A('M146 90H174')}
      ${T(80, 164, 'あたたかい', 'tx-s')}${T(240, 164, 'さむい：ほそく なる', 'tx-s')}`,
  };
  F['lpc-hands'] = {
    alt: 'さむい ときに あおく なるのは、たいてい てや あしの さきなど、からだの はし',
    svg: `${kid(160, 110, 2)}<circle cx="124" cy="126" r="9" style="fill:${C.purple};opacity:.7"/><circle cx="196" cy="126" r="9" style="fill:${C.purple};opacity:.7"/><ellipse cx="142" cy="198" rx="12" ry="6" style="fill:${C.purple};opacity:.7"/><ellipse cx="178" cy="198" rx="12" ry="6" style="fill:${C.purple};opacity:.7"/>
      ${T(280, 100, 'からだの はし', 'tx-s')}`,
  };
  F['lpc-emergency'] = {
    alt: 'きゅうに くちびるや かおが あおく なって、いきが くるしそうな ときは、すぐ おとなが 119ばんに でんわ',
    svg: `${face(90, 104, 0.9, C.purple)}<rect x="190" y="50" width="90" height="100" rx="12" class="white"/><rect class="ln" x="190" y="50" width="90" height="100" rx="12"/>${T(235, 108, '119', 'tx-b')}
      ${T(160, 192, 'きゅうに ＋ いきが くるしい', 'tx-s')}`,
  };
  F['lpc-skin'] = {
    alt: 'はだの いろが こい ひとは、いろの かわりかたが くちびる・はぐき・まぶたの うらで みやすい',
    svg: `<g transform="translate(110 104)"><ellipse rx="62" ry="76" style="fill:#7a5236"/><circle cx="-22" cy="-12" r="5" class="coal"/><circle cx="22" cy="-12" r="5" class="coal"/>${lipsShape(0, 36, 0.45, '#b06470')}</g>
      ${T(260, 70, 'くちびる', 'tx-s')}${T(260, 100, 'はぐき', 'tx-s')}${T(260, 130, 'まぶたの うら', 'tx-s')}${L('M222 70L140 136')}`,
  };
  F['lpc-look'] = {
    alt: 'みてみよう。プールや おふろの あとに かがみで くちびるの いろを みる。むらさきなら からだを ふいて あたたまる',
    svg: `<ellipse cx="100" cy="100" rx="70" ry="70" style="fill:#cde2e8"/>${lipsShape(100, 104, 0.7, C.purple)}${A('M180 100H210')}
      <rect x="222" y="70" width="80" height="60" rx="10" class="orange"/>${T(262, 104, 'あたたまる', 'tx-s')}${T(160, 190, 'いろが もどるかな', 'tx-s')}`,
  };

  // ---------- ぬる ものの れきし ----------
  F['lips-history'] = {
    alt: 'くちびるに ぬる ものの ねんぴょう。むかしの ろうと あぶら、江戸の べに、1890ねんだいの ろうそくの ような スティック、つつに いれた リップ',
    svg: `<path d="M20 110H300" style="stroke:#b0835a;stroke-width:4"/>
      ${[[50, 'ずっと むかし', 'ろう・あぶら'], [130, 'えど', 'べに'], [210, '1890ねんだい', 'スティック'], [280, '1912ねん〜', 'つつ']].map(([x, a, b], i) => `<circle cx="${x}" cy="110" r="7" class="${['pale', 'red', 'yellow', 'pink'][i]}"/>${T(x, i % 2 ? 150 : 84, a, 'tx-s')}${T(x, i % 2 ? 168 : 66, b, 'tx-s')}`).join('')}`,
  };
  F['lph-ancient'] = {
    alt: 'ずっと むかしの ひとは、つぼの みずもれを ふせぐ のに ミツバチの ろうを つかった。くちびるにも ろうや あぶらを ぬったかも しれない',
    svg: `<path d="M50 60Q40 150 90 160Q140 150 130 60Z" class="brown"/><path d="M52 70Q90 80 128 70" style="fill:none;stroke:${C.wax};stroke-width:6"/>
      <g transform="translate(210 90)"><ellipse rx="14" ry="10" class="yellow"/><path d="M-6 -8V8M2 -9V9" class="ln thin"/><ellipse cx="-6" cy="-14" rx="10" ry="6" class="white" style="opacity:.8"/></g>
      ${lipsShape(250, 150, 0.4)}${T(90, 186, 'つぼに ろう', 'tx-s')}${T(250, 186, 'くちびるにも？', 'tx-s')}`,
  };
  F['lph-salve'] = {
    alt: '1500ねんだいの ほんにも、さむさや かぜで ひびわれた くちびるの ための ぬりぐすりの つくりかたが ある',
    svg: `<rect x="40" y="30" width="110" height="140" rx="4" style="fill:${C.old}"/><rect class="ln thin" x="40" y="30" width="110" height="140" rx="4"/>${[0, 1, 2, 3, 4].map(i => L(`M56 ${60 + i * 20}H134`)).join('')}
      ${lipsShape(240, 90, 0.6)}<path d="M216 86l6 6l-4 4l6 6M252 84l-4 6l6 4" style="stroke:#8a3a3a;stroke-width:1.5;fill:none"/>${T(240, 150, 'ひびわれ', 'tx-s')}${T(95, 192, '1500ねんだいの ほん', 'tx-s')}`,
  };
  F['lph-earwax'] = {
    alt: '1800ねんだいの アメリカの くらしの ほんには、くちびるに みみあかを ぬると いう いまでは おどろく ちえも あった',
    svg: `<rect x="40" y="30" width="110" height="140" rx="4" style="fill:${C.old}"/><rect class="ln thin" x="40" y="30" width="110" height="140" rx="4"/>${T(95, 100, '1800ねんだい', 'tx-s')}
      <path d="M220 60Q190 60 190 100Q190 140 220 140Q240 120 236 100Q240 80 220 60Z" style="fill:${C.skin}"/><path d="M214 84Q206 100 216 116" class="ln thin"/>${T(240, 170, 'みみあか？！', 'tx')}`,
  };
  F['lph-chapstick'] = {
    alt: '1890ねんだいの おわりごろ、アメリカの くすりやの フリートさんが つくった リップは、しんの ない ちいさな ろうそくを ぎんがみで つつんだ ような かたち',
    svg: `<g transform="translate(110 100)"><rect x="-14" y="-50" width="28" height="100" rx="4" style="fill:${C.wax}"/><rect class="ln thin" x="-14" y="-50" width="28" height="100" rx="4"/><rect x="-16" y="0" width="32" height="50" rx="3" class="gray"/></g>
      <g transform="translate(230 100)"><rect x="-10" y="-30" width="20" height="70" rx="3" style="fill:${C.wax}"/><path d="M0 -30V-46" style="stroke:#555;stroke-width:2"/><path d="M0 -46q-6 -10 0 -18q6 8 0 18z" class="orange"/></g>
      ${T(110, 176, 'ぎんがみで つつむ', 'tx-s')}${T(230, 176, 'ろうそくに にてる', 'tx-s')}`,
  };
  F['lph-tube'] = {
    alt: '1912ねん、モートンさんが 5ドルで つくりかたを かった。おくさんが しんちゅうの つつに ながしこむ ことを おもいついた',
    svg: `<rect x="40" y="60" width="90" height="56" rx="6" style="fill:#d8f0d0"/>${T(85, 94, '5ドル', 'tx-b')}${A('M140 90H170')}
      <g transform="translate(240 100)"><rect x="-14" y="-10" width="28" height="70" rx="4" style="fill:#d4a94a"/><rect x="-12" y="-50" width="24" height="42" rx="10" class="pink"/></g>${T(160, 186, 'しんちゅうの つつに ながす', 'tx-s')}`,
  };
  F['lph-beni'] = {
    alt: 'くちびるを あかく いろどる べには、610ねんに こうくりの おぼうさん どんちょうが もって きたと いう いいつたえが ある',
    svg: `<g transform="translate(100 100)"><circle r="40" style="fill:${C.old}"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<ellipse cx="${Math.cos(i * 0.785) * 24}" cy="${Math.sin(i * 0.785) * 24}" rx="10" ry="5" transform="rotate(${i * 45} ${Math.cos(i * 0.785) * 24} ${Math.sin(i * 0.785) * 24})" style="fill:#e58a3a"/>`).join('')}<circle r="10" style="fill:#e5b844"/></g>
      ${lipsShape(240, 100, 0.6, '#c9304e')}${A('M150 100H192')}${T(100, 170, 'あかい いろの もと', 'tx-s')}${T(240, 170, 'べに', 'tx-s')}${T(160, 30, '610ねん？（いいつたえ）', 'tx-s')}`,
  };
  F['lph-sasabeni'] = {
    alt: 'えど じだいには、べにを なんども かさねて みどりがかった きんいろに ひからせる「ささいろべに」が はやった',
    svg: `${lipsShape(90, 100, 0.9, '#c9304e')}${lipsShape(240, 100, 0.9, '#5e8a4a')}<path d="M190 88Q240 70 290 88" style="fill:none;stroke:#e5d36a;stroke-width:4;opacity:.8"/>
      ${A('M150 100H176')}${T(90, 160, 'べに', 'tx-s')}${T(240, 160, 'かさねると ささいろ', 'tx-s')}`,
  };
  F['lph-stick'] = {
    alt: 'めいじの おわりごろから、ぼうの かたちの くちべにが よく つかわれる ように なった。ろうや あぶらに いろを まぜて つくる',
    svg: `<g transform="translate(110 110)"><rect x="-16" y="0" width="32" height="60" rx="4" class="gray"/><path d="M-12 0V-40L12 -56V0Z" style="fill:#c9304e"/></g>
      <rect x="190" y="60" width="40" height="40" rx="6" style="fill:${C.wax}"/>${T(260, 86, '＋', 'tx-b')}<rect x="190" y="110" width="40" height="40" rx="6" style="fill:#c9304e"/>${T(210, 172, 'ろう・あぶら・いろ', 'tx-s')}${T(110, 192, 'めいじの おわり〜', 'tx-s')}`,
  };
  F['lph-look'] = {
    alt: 'みてみよう。いえの リップクリームの うらの「ぜんせいぶん」を おとなに よんで もらい、ろうや あぶらの なまえを さがす。たべない',
    svg: `<g transform="translate(90 100)"><rect x="-18" y="-10" width="36" height="80" rx="4" class="white"/><rect class="ln" x="-18" y="-10" width="36" height="80" rx="4"/><rect x="-14" y="-50" width="28" height="40" rx="10" style="fill:${C.wax}"/></g>
      <rect x="160" y="50" width="130" height="100" rx="6" class="white"/><rect class="ln thin" x="160" y="50" width="130" height="100" rx="6"/>${T(225, 76, 'ぜんせいぶん', 'tx-s')}${T(225, 104, '〜ろう', 'tx-s')}${T(225, 128, '〜あぶら', 'tx-s')}`,
  };

  // ---------- ことば ----------
  F['lips-words'] = {
    alt: '「くちびる」は「くち」の「へり（ふち）」から',
    svg: `${lipsShape(100, 100, 1)}<path d="M40 100Q100 60 160 100Q100 140 40 100Z" style="fill:none;stroke:#e5b844;stroke-width:3;stroke-dasharray:4 4"/>${T(240, 90, 'くち ＋ へり', 'tx-b')}${T(240, 124, '（ふち）', 'tx-s')}`,
  };
  F['lpw-edge'] = {
    alt: '「へり」は ふちの こと。おぼんの へり、たたみの へり と おなじ',
    svg: `<ellipse cx="90" cy="110" rx="70" ry="30" class="brown"/><ellipse cx="90" cy="104" rx="60" ry="22" class="pale"/>${T(90, 168, 'おぼんの へり', 'tx-s')}
      <rect x="190" y="70" width="110" height="70" style="fill:#d8e0a0"/><rect x="190" y="70" width="110" height="70" style="fill:none;stroke:#2e8a63;stroke-width:8"/>${T(245, 168, 'たたみの へり', 'tx-s')}`,
  };
  F['lpw-oldest'] = {
    alt: '750ねんの もんじょに「くちびるに ほくろ」と かかれて いる。ひとの みわけかたの きろく',
    svg: `<rect x="40" y="30" width="120" height="150" rx="4" style="fill:${C.old}"/><rect class="ln thin" x="40" y="30" width="120" height="150" rx="4"/>${T(100, 70, '750ねん', 'tx-s')}${T(100, 110, 'くちびるに', 'tx-s')}${T(100, 134, 'ほくろ', 'tx-s')}
      ${lipsShape(240, 110, 0.7)}<circle cx="268" cy="88" r="4" class="coal"/>`,
  };
  F['lpw-kanji'] = {
    alt: 'かんじの「唇」は、「くち」と、おとを あらわす「辰（しん）」を あわせた じ',
    svg: `<text class="tx-b" x="90" y="130" text-anchor="middle" style="font-size:80px">唇</text>${T(210, 80, '辰（しん）＝おと', 'tx')}${T(210, 130, '口 ＝ くち', 'tx')}`,
  };
  F['lpw-lip'] = {
    alt: 'えいごの リップは、ふるい えいごの リッパ から。ラテンごの ラビウムとも たぶん なかま',
    svg: `${['リッパ', 'リップ'].map((s, i) => `<rect x="${40 + i * 130}" y="70" width="100" height="40" rx="8" class="${i ? 'yellow' : 'pale'}"/>${T(90 + i * 130, 96, s, 'tx-s')}`).join('')}${A('M144 90H166')}
      ${T(90, 136, 'ふるい えいご', 'tx-s')}${T(220, 136, 'いま', 'tx-s')}${T(160, 176, 'ラテンご ラビウムと なかま？', 'tx-s')}`,
  };
  F['lpw-look'] = {
    alt: 'みてみよう。「パ・バ・マ」と いうとき、くちびるが どう うごくか かがみで みる。「タ・カ」と くらべる',
    svg: `${lipsShape(90, 100, 0.6)}<path d="M54 100H126" style="stroke:${C.lipD};stroke-width:4"/>${T(90, 150, 'パ・バ・マ：とじる', 'tx-s')}
      ${lipsShape(240, 100, 0.6)}<ellipse cx="240" cy="102" rx="18" ry="8" style="fill:#6b2a2a"/>${T(240, 150, 'タ・カ：ひらいた まま', 'tx-s')}`,
  };
})();
