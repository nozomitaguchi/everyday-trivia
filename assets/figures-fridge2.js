// れいぞうこ（2）：きほん（trivia/fridge-basics.md）と れいばいの しるし（trivia/fridge-refrigerant.md）
// きほん：ひやすと ながもち → きかいと はこの くみあわせ → かべの サンドイッチ（はっぽうウレタン・しんくう だんねつざい）→ じしゃくの パッキン → しめた すぐは おもい → へやごとの おんど。
// しるし：いまの れいばいは イソブタン → すうじゅうグラム → うつりかわり → あたためる ちから → だんねつざいの ガス → ドアの うちがわの ラベル → すてる とき。
// 色の約束：つめたい＝あお、ねつ＝あか、ウレタン＝うすき、しんくう だんねつざい＝はいいろ、むかしの フロン＝むらさき、イソブタン＝みどり。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = { cold: '#6a98bd', coldL: '#cde2e8', coldD: '#3f6f99', hot: '#c9634e', body: '#f6f7f4', inside: '#e3eff3', wall: '#efe6d2', foam: '#f0e2b0', vip: '#a7adb0', metal: '#a7adb0', warm: '#f6e3d0', green: '#2e8a63', purple: '#8f83bf', yellow: '#e5b844', skin: '#f3d9c2', hair: '#4a3b30' };
  const ln = 'class="ln thin"';
  const panel = (x, y, w, h, fill, o = 0.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`;
  const box = (x, y, w, h, fill, rx = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${fill}"/><rect ${ln} x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const arrow = (x1, y1, x2, y2, c = '#5b5a52', w = 2.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.3;
    const p1 = [x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)];
    const p2 = [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)];
    const bx = x2 - h * 0.7 * Math.cos(a), by = y2 - h * 0.7 * Math.sin(a);
    return `<path d="M${x1} ${y1}L${bx.toFixed(1)} ${by.toFixed(1)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/><path d="M${x2} ${y2}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}Z" style="fill:${c}"/>`;
  };
  const heatH = (x, y, len = 16, dir = 1, c = C.hot) => `<path d="M${x} ${y}q${dir * len / 4} -3 ${dir * len / 2} 0t${dir * len / 2} 0" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round"/>`;
  const heat = (x, y, h = 16, c = C.hot) => `<path d="M${x} ${y}q-3 ${-h / 4} 0 ${-h / 2}t0 ${-h / 2}" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round"/>`;
  const flake = (x, y, r = 6, c = C.cold) => `<g transform="translate(${x} ${y})" style="stroke:${c};stroke-width:1.6;stroke-linecap:round">${[0, 60, 120].map(d => `<path transform="rotate(${d})" d="M0 ${-r}V${r}M-2 ${-r + 2}L0 ${-r + 4}L2 ${-r + 2}M-2 ${r - 2}L0 ${r - 4}L2 ${r - 2}"/>`).join('')}</g>`;
  const cross = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r + 3}" style="fill:#fffdf8"/><path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke:${C.hot};stroke-width:3;stroke-linecap:round"/>`;
  const thermo = (x, y, level = 0.5, c = C.hot, h = 46) => `<g transform="translate(${x} ${y})">
    <rect x="-5" y="${-h}" width="10" height="${h}" rx="5" style="fill:#fffdf8"/><rect ${ln} x="-5" y="${-h}" width="10" height="${h}" rx="5"/>
    <rect x="-2.2" y="${-h * level}" width="4.4" height="${h * level}" style="fill:${c}"/>
    <circle cx="0" cy="4" r="7" style="fill:${c}"/><circle ${ln} cx="0" cy="4" r="7"/></g>`;
  // ばいきん（まるい つぶ。zzz で ねている）
  const germ = (x, y, r = 7, c = '#8fb07a', sleep = false) => `<g transform="translate(${x} ${y})"><circle r="${r}" style="fill:${c}"/><circle ${ln} r="${r}"/>
    ${[0, 60, 120, 180, 240, 300].map(d => `<path transform="rotate(${d})" d="M0 ${-r}V${-r - 3}" style="stroke:#5b5a52;stroke-width:1.2"/>`).join('')}
    ${sleep ? `<path d="M${-r * 0.5} -1h3M${r * 0.5 - 3} -1h3" style="stroke:#2a2924;stroke-width:1.3"/>` : `<circle cx="${-r * 0.35}" cy="-1" r="1.2" class="coal"/><circle cx="${r * 0.35}" cy="-1" r="1.2" class="coal"/>`}</g>`;
  // れいぞうこ（まえから、とじている）
  const fridge = (x, y, w = 96, h = 160) => {
    const sp = y + h * 0.6;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" style="fill:${C.body}"/><rect ${ln} x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/><path ${ln} d="M${x} ${sp}H${x + w}"/>
      <rect x="${x + w - 14}" y="${y + 18}" width="5" height="34" rx="2.5" style="fill:${C.metal}"/><rect x="${x + w * 0.3}" y="${sp + 10}" width="${w * 0.4}" height="5" rx="2.5" style="fill:${C.metal}"/>`;
  };
  // ガスの びん（ラベルつき）
  const can = (x, y, c, s) => `<rect x="${x - 18}" y="${y - 34}" width="36" height="52" rx="8" style="fill:${c}"/><rect ${ln} x="${x - 18}" y="${y - 34}" width="36" height="52" rx="8"/><rect x="${x - 6}" y="${y - 42}" width="12" height="9" rx="2" style="fill:${C.metal}"/>${T(x, y - 4, s, 'tx-k')}`;

  // ================= きほん =================
  F['fridge-basics'] = {
    alt: 'れいぞうこは、なかの ねつを そとへ はこぶ きかいと、そとの ねつを なかへ いれない あつい かべの はこの くみあわせ',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, C.warm, 0.4)}
      <rect x="92" y="20" width="136" height="170" rx="10" style="fill:${C.foam}"/><rect ${ln} x="92" y="20" width="136" height="170" rx="10"/>
      <rect x="108" y="36" width="104" height="138" rx="5" style="fill:${C.inside}"/><rect ${ln} x="108" y="36" width="104" height="138" rx="5"/>
      ${flake(134, 70, 8)}${flake(186, 130, 8)}
      <rect x="150" y="96" width="22" height="26" rx="4" style="fill:${C.yellow}"/><circle cx="132" cy="146" r="10" style="fill:${C.hot}" opacity="0.85"/>
      ${heatH(40, 70, 22, 1)}${heatH(40, 100, 22, 1)}${heatH(40, 130, 22, 1)}${cross(76, 100, 7)}
      ${T(44, 162, 'ねつを', 'tx-s')}${T(44, 178, 'いれない', 'tx-s')}
      ${heatH(256, 70, 22, 1)}${heatH(256, 100, 22, 1)}
      ${T(276, 130, 'ねつを', 'tx-s')}${T(276, 146, 'だす', 'tx-s')}
      ${T(160, 14, 'あつい かべ ＋ ねつを はこぶ きかい', 'tx-s')}`,
  };

  F['fb-bacteria-temp'] = {
    alt: 'ばいきんの おおくは、10どでは ふえかたが ゆっくりに なり、マイナス15どでは ふえるのが とまる。でも しんだ わけでは ない',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, '#ffffff', 0.5)}
      ${[['へやの おんど', 52, C.warm, 7], ['10ど', 160, C.coldL, 3], ['マイナス15ど', 268, '#b9d3e6', 2]].map(([s, x, c, n], i) => `
        ${panel(x - 50, 40, 100, 120, c, 0.8)}${T(x, 30, s, 'tx-s')}
        ${Array.from({ length: n }, (_, k) => germ(x - 30 + (k % 3) * 30, 70 + Math.floor(k / 3) * 32, 9, '#8fb07a', i === 2)).join('')}`).join('')}
      ${T(52, 180, 'どんどん ふえる', 'tx-s')}${T(160, 180, 'ゆっくり', 'tx-s')}${T(268, 180, 'とまる', 'tx-s')}
      ${T(268, 198, '（しんでは いない）', 'tx-s')}`,
  };

  F['fb-seventy'] = {
    alt: 'れいぞうこは 10どいか、れいとうこは マイナス15どいかが めやす。つめこみすぎず、7わりくらいに する',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${box(40, 24, 110, 150, C.inside, 6)}
      ${[0, 1, 2, 3].map(i => `<path ${ln} d="M40 ${54 + i * 30}H150"/>`).join('')}
      ${[[50, 34, 28, C.yellow], [86, 38, 24, C.hot], [50, 64, 40, C.green], [96, 66, 30, C.yellow], [50, 94, 30, C.hot], [88, 96, 34, '#e3aab2'], [52, 126, 36, C.green]].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="18" rx="3" style="fill:${c}" opacity="0.85"/>`).join('')}
      ${arrow(124, 140, 124, 160, C.cold, 1.6)}${T(95, 190, '7わり くらい', 'tx')}
      ${thermo(210, 120, 0.25, C.cold)}${T(210, 150, 'れいぞうこ', 'tx-s')}${T(210, 166, '10ど いか', 'tx-s')}
      ${thermo(276, 120, 0.08, C.coldD)}${T(276, 150, 'れいとうこ', 'tx-s')}${T(276, 166, 'マイナス15ど', 'tx-s')}`,
  };

  F['fb-two-parts'] = {
    alt: 'れいぞうこは、ねつを はこぶ きかい（れいばいの くだと あっしゅくき）と、ねつを とおしにくい はこの 2つで できて いる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${panel(14, 24, 136, 130, C.coldL, 0.7)}${T(82, 18, 'ねつを はこぶ きかい', 'tx-s')}
      <path d="M40 60H120V130H40Z" style="fill:none;stroke:${C.cold};stroke-width:4;stroke-linejoin:round"/>
      <rect x="62" y="116" width="36" height="26" rx="10" style="fill:#7d8589"/>${arrow(120, 90, 120, 74, C.hot, 2)}
      ${heatH(124, 60, 14, 1)}
      ${T(82, 172, 'くだと あっしゅくき', 'tx-s')}
      ${T(160, 96, '＋', 'tx-b')}
      ${panel(170, 24, 136, 130, C.warm, 0.7)}${T(238, 18, 'ねつを とおさない はこ', 'tx-s')}
      <rect x="190" y="40" width="96" height="100" rx="6" style="fill:${C.foam}"/><rect ${ln} x="190" y="40" width="96" height="100" rx="6"/>
      <rect x="204" y="54" width="68" height="72" rx="3" style="fill:${C.inside}"/><rect ${ln} x="204" y="54" width="68" height="72" rx="3"/>
      ${T(238, 172, 'あつい かべ', 'tx-s')}`,
  };

  F['fb-wall-layers'] = {
    alt: 'れいぞうこの かべは サンドイッチ。そとがわの きんぞくの いた（そとばこ）と、なかの プラスチック（うちばこ）の あいだに、ねつを とおしにくい かべが ある',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <rect x="60" y="30" width="14" height="140" style="fill:${C.metal}"/><rect ${ln} x="60" y="30" width="14" height="140"/>
      <rect x="74" y="30" width="96" height="140" style="fill:${C.foam}"/><rect ${ln} x="74" y="30" width="96" height="140"/>
      <rect x="170" y="30" width="14" height="140" style="fill:#fffdf8"/><rect ${ln} x="170" y="30" width="14" height="140"/>
      ${T(56, 22, 'そとばこ', 'tx-s')}${T(122, 190, 'だんねつの かべ', 'tx-s')}${T(184, 22, 'うちばこ', 'tx-s')}
      ${T(36, 100, 'へや', 'tx-s')}${heatH(20, 120, 22, 1)}
      ${panel(196, 30, 110, 140, C.inside, 0.9)}${T(251, 100, 'れいぞうこの', 'tx-s')}${T(251, 116, 'なか', 'tx-s')}${flake(251, 140, 8)}
      ${T(36, 160, '（きんぞく）', 'tx-s')}`,
  };

  F['fb-vip-10x'] = {
    alt: 'だんねつの かべは はっぽうウレタンと しんくう だんねつざい。しんくう だんねつざいは、ウレタンの やく10ばい ねつを とおしにくい',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <rect x="30" y="40" width="120" height="44" rx="4" style="fill:${C.foam}"/><rect ${ln} x="30" y="40" width="120" height="44" rx="4"/>
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${40 + (i % 7) * 16}" cy="${52 + Math.floor(i / 7) * 20}" r="5" style="fill:#fffdf8" opacity="0.8"/>`).join('')}
      ${T(90, 30, 'はっぽうウレタン', 'tx-s')}
      <rect x="180" y="40" width="110" height="44" rx="4" style="fill:${C.vip}"/><rect ${ln} x="180" y="40" width="110" height="44" rx="4"/>
      ${T(235, 30, 'しんくう だんねつざい', 'tx-s')}
      ${T(90, 112, 'ねつの とおりにくさ', 'tx-s')}
      <rect x="40" y="150" width="14" height="22" style="fill:${C.foam}"/><rect ${ln} x="40" y="150" width="14" height="22"/>
      <rect x="70" y="150" width="140" height="22" style="fill:${C.vip}"/><rect ${ln} x="70" y="150" width="140" height="22"/>
      ${T(47, 142, '1', 'tx-s')}${T(140, 142, 'やく 10ばい', 'tx')}
      ${T(230, 166, 'うすくても', 'tx-s', 'start')}${T(230, 182, 'よく ふせぐ', 'tx-s', 'start')}`,
  };

  F['fb-foam-in-place'] = {
    alt: 'はっぽうウレタンは、そとばこと うちばこの すきまに えきを ながしこみ、なかで あわだてて ふくらませて つめる。かたちが くずれないよう かたで おさえる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${[0, 1, 2].map(i => {
        const x = 18 + i * 100, lv = [0.15, 0.55, 1][i];
        return `<rect x="${x}" y="40" width="84" height="120" rx="6" style="fill:#fffdf8"/><rect ${ln} x="${x}" y="40" width="84" height="120" rx="6"/>
          <rect x="${x + 16}" y="56" width="52" height="88" rx="3" style="fill:${C.inside}"/><rect ${ln} x="${x + 16}" y="56" width="52" height="88" rx="3"/>
          <path d="M${x + 2} ${160 - 118 * lv}V158H${x + 14}V${160 - 118 * lv}Z M${x + 70} ${160 - 118 * lv}V158H${x + 82}V${160 - 118 * lv}Z" style="fill:${C.foam}"/>
          ${T(x + 42, 180, ['えきを いれる', 'あわが ふくらむ', 'すきまが うまる'][i], 'tx-s')}`;
      }).join('')}
      ${arrow(26, 14, 26, 36, C.coldD, 1.8)}${T(60, 20, 'ながしこむ', 'tx-s')}
      ${arrow(104, 100, 116, 100, '#5b5a52', 1.6)}${arrow(204, 100, 216, 100, '#5b5a52', 1.6)}`,
  };

  F['fb-vip-inside'] = {
    alt: 'しんくう だんねつざいは、グラスウールの しんを フィルムで つつみ、なかの くうきを ぬいて しんくうに した いた。4ミリで、100ミリの グラスウールと おなじくらい ねつを ふせぐ',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <rect x="24" y="40" width="120" height="50" rx="10" style="fill:#e8e4dc"/><rect ${ln} x="24" y="40" width="120" height="50" rx="10"/>
      ${Array.from({ length: 10 }, (_, i) => `<path d="M${34 + i * 10} 48q4 10 -2 20t2 16" style="fill:none;stroke:#c9b98f;stroke-width:1.5"/>`).join('')}
      ${T(84, 30, 'グラスウールの しん', 'tx-s')}${T(84, 108, 'フィルムで つつみ くうきを ぬく', 'tx-s')}
      ${arrow(150, 64, 172, 64, '#5b5a52', 1.8)}
      <rect x="182" y="54" width="120" height="20" rx="4" style="fill:${C.vip}"/><rect ${ln} x="182" y="54" width="120" height="20" rx="4"/>
      ${T(242, 42, 'しんくうの いた', 'tx-s')}
      <rect x="40" y="140" width="10" height="44" style="fill:${C.vip}"/><rect ${ln} x="40" y="140" width="10" height="44"/>${T(45, 132, '4ミリ', 'tx-s')}
      ${T(100, 166, '＝', 'tx-b')}
      <rect x="140" y="140" width="150" height="44" style="fill:#f3ead0"/><rect ${ln} x="140" y="140" width="150" height="44"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M${148 + i * 12} 146q4 12 -2 20t2 14" style="fill:none;stroke:#c9b98f;stroke-width:1.5"/>`).join('')}
      ${T(215, 132, 'グラスウール 100ミリ', 'tx-s')}`,
  };

  F['fb-gasket'] = {
    alt: 'ドアの ふちの ゴムの パッキンには じしゃくが はいって いて、ドアを はこに すいつけて すきまを ふさぐ',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <rect x="40" y="30" width="60" height="150" style="fill:${C.foam}"/><rect ${ln} x="40" y="30" width="60" height="150"/>${T(70, 22, 'はこ', 'tx-s')}
      <rect x="100" y="60" width="12" height="90" style="fill:${C.metal}"/>
      <rect x="128" y="30" width="40" height="150" style="fill:${C.body}"/><rect ${ln} x="128" y="30" width="40" height="150"/>${T(148, 22, 'ドア', 'tx-s')}
      <path d="M128 64h-10q-6 0 -6 6v70q0 6 6 6h10" style="fill:#e8e8e2"/><path ${ln} d="M128 64h-10q-6 0 -6 6v70q0 6 6 6h10"/>
      <rect x="114" y="92" width="12" height="26" rx="2" style="fill:${C.hot}"/>
      ${arrow(110, 80, 104, 80, C.hot, 1.6)}${arrow(110, 130, 104, 130, C.hot, 1.6)}
      ${T(240, 70, 'ゴムの パッキン', 'tx')}${T(240, 90, 'の なかに', 'tx-s')}${T(240, 108, 'じしゃく', 'tx')}
      <path d="M180 100H200" class="ln thin s-soft"/>
      ${T(240, 150, 'ぴたっと', 'tx-s')}${T(240, 166, 'すいつく', 'tx-s')}`,
  };

  F['fb-door-pressure'] = {
    alt: 'ドアを あけると へやの あたたかい くうきが はいる。しめると その くうきが きゅうに ひえて ちぢみ、なかの くうきの おす ちからが さがって、1ぷんくらい ドアが おもく なる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${box(30, 40, 100, 120, C.inside, 6)}${T(80, 30, 'あけた とき', 'tx-s')}
      ${[0, 1, 2].map(i => `<circle cx="${60 + i * 22}" cy="${80 + (i % 2) * 30}" r="13" style="fill:${C.warm}"/><circle ${ln} cx="${60 + i * 22}" cy="${80 + (i % 2) * 30}" r="13"/>`).join('')}
      ${arrow(10, 100, 28, 100, C.hot, 2)}${T(80, 180, 'あたたかい くうき', 'tx-s')}
      ${arrow(140, 100, 168, 100, '#5b5a52', 1.8)}
      ${box(180, 40, 100, 120, C.inside, 6)}${T(230, 30, 'しめた すぐ あと', 'tx-s')}
      ${[0, 1, 2].map(i => `<circle cx="${210 + i * 22}" cy="${80 + (i % 2) * 30}" r="7" style="fill:${C.coldL}"/><circle ${ln} cx="${210 + i * 22}" cy="${80 + (i % 2) * 30}" r="7"/>`).join('')}
      ${flake(258, 138, 7)}
      <rect x="280" y="70" width="8" height="40" rx="3" style="fill:${C.metal}"/>
      ${T(230, 180, 'ひえて ちぢむ', 'tx-s')}${T(300, 60, 'おもい', 'tx-s')}`,
  };

  F['fb-rooms-table'] = {
    alt: 'へやごとの おんどの めやす（パナソニック、せってい「なか」）。れいぞうしつ 3〜6ど、やさいしつ 3〜8ど、チルド 0ど、パーシャル マイナス3ど、れいとうしつ マイナス20〜18ど',
    box: '0 0 320 220',
    svg: `${panel(4, 4, 312, 212, '#ffffff', 0.5)}
      <rect x="40" y="16" width="120" height="196" rx="8" style="fill:${C.body}"/><rect ${ln} x="40" y="16" width="120" height="196" rx="8"/>
      ${[['れいぞうしつ', 20, 66, C.inside, '3〜6ど'], ['チルド', 86, 18, '#d6e7ee', '0ど'], ['パーシャル', 104, 18, '#c5dbe7', 'マイナス3ど'], ['れいとうしつ', 122, 44, '#b3cfe1', 'マイナス20〜18ど'], ['やさいしつ', 166, 42, '#dfeedd', '3〜8ど']].map(([s, y, h, c, t]) => `
        <rect x="46" y="${y}" width="108" height="${h - 3}" rx="3" style="fill:${c}"/><rect ${ln} x="46" y="${y}" width="108" height="${h - 3}" rx="3"/>
        ${T(100, y + h / 2 + 3, s, 'tx-k')}
        <path d="M156 ${y + h / 2 - 1}H176" class="ln thin s-soft"/>${T(182, y + h / 2 + 3, t, 'tx-s', 'start')}`).join('')}`,
  };

  F['fb-look-door'] = {
    alt: 'ドアを あけた ときに、ドアの ふちの ゴムの パッキンと、ドアの あつみを みる。そとの きんぞくと なかの プラスチックの あいだが あつい。みたら すぐ しめる',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, '#ffffff', 0.5)}
      <rect x="40" y="20" width="110" height="170" rx="6" style="fill:${C.inside}"/><rect ${ln} x="40" y="20" width="110" height="170" rx="6"/>
      ${flake(80, 60, 7)}${flake(110, 130, 7)}
      <path d="M150 20L218 34V176L150 190Z" style="fill:${C.body}"/><path ${ln} d="M150 20L218 34V176L150 190Z"/>
      <path d="M150 20L162 22V188L150 190Z" style="fill:${C.foam}"/><path ${ln} d="M150 20L162 22V188L150 190Z"/>
      <path d="M162 30V180" style="stroke:#d8d8d0;stroke-width:5"/>
      <circle cx="156" cy="105" r="22" style="fill:none;stroke:${C.yellow};stroke-width:3;stroke-dasharray:5 4"/>
      ${T(264, 80, 'ドアの あつみ', 'tx-s')}${T(264, 98, 'と ゴム', 'tx-s')}
      <path d="M180 92H222" class="ln thin s-soft"/>
      ${T(264, 150, 'みたら', 'tx-s')}${T(264, 166, 'すぐ しめる', 'tx-s')}`,
  };

  // ================= れいばいの しるし =================
  F['fridge-refrigerant'] = {
    alt: 'れいぞうこの ドアの うちがわの ラベルに、「れいばい イソブタン」「だんねつ はっぽうガス シクロペンタン」と かいて ある',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, '#ffffff', 0.5)}
      <path d="M40 16H150V194H40Z" style="fill:${C.body}"/><path ${ln} d="M40 16H150V194H40Z"/>
      <rect x="56" y="40" width="78" height="60" rx="3" style="fill:#fffdf8"/><rect ${ln} x="56" y="40" width="78" height="60" rx="3"/>
      ${[50, 60, 70, 80, 90].map(y => `<path d="M62 ${y}H128" style="stroke:#c8c4b8;stroke-width:2"/>`).join('')}
      <path d="M62 70H128" style="stroke:${C.green};stroke-width:3"/>
      <circle cx="95" cy="70" r="30" style="fill:none;stroke:${C.yellow};stroke-width:3;stroke-dasharray:5 4"/>
      ${T(95, 130, 'ドアの うちがわ', 'tx-s')}
      <path d="M126 70H170" class="ln thin s-soft"/>
      <rect x="170" y="34" width="140" height="120" rx="6" style="fill:#fffdf8"/><rect ${ln} x="170" y="34" width="140" height="120" rx="6"/>
      ${T(180, 56, 'れいばい：', 'tx-s', 'start')}${T(196, 76, 'イソブタン', 'tx', 'start')}
      ${T(180, 104, 'はっぽうガス：', 'tx-s', 'start')}${T(196, 124, 'シクロペンタン', 'tx', 'start')}`,
  };

  F['fr2-isobutane'] = {
    alt: 'いまの いえの れいぞうこの くだの なかを めぐる れいばいは、ほとんどが イソブタン という ガス',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${fridge(30, 20, 92, 150)}
      <path d="M140 40H290V150H140Z" style="fill:none;stroke:${C.green};stroke-width:5;stroke-linejoin:round"/>
      ${arrow(200, 40, 230, 40, C.green, 2.4)}${arrow(230, 150, 200, 150, C.green, 2.4)}
      ${T(215, 92, 'イソブタン', 'tx')}${T(215, 112, 'が めぐる', 'tx-s')}
      ${T(215, 176, 'いまの れいぞうこの ほとんど', 'tx-s')}`,
  };

  F['fr2-tens-of-grams'] = {
    alt: 'イソブタンは もえる ガスだが、つかう りょうは すうじゅうグラムくらいと すこしで、くだの なかに とじこめて ある',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      <path d="M30 60H130V140H30Z" style="fill:none;stroke:${C.green};stroke-width:5;stroke-linejoin:round"/>
      ${T(80, 104, 'とじた くだ', 'tx-s')}${T(80, 166, 'もれない ように', 'tx-s')}
      <path d="M150 140H290" class="ln"/><path d="M180 140L220 120L260 140Z" style="fill:#d8d8d0"/><path ${ln} d="M180 140L220 120L260 140"/>
      <path d="M150 110H290" style="stroke:#7d8589;stroke-width:4"/>
      <circle cx="190" cy="98" r="10" style="fill:${C.green}" opacity="0.85"/><circle ${ln} cx="190" cy="98" r="10"/>
      ${T(220, 60, 'すうじゅう グラム', 'tx')}${T(220, 80, 'くらい', 'tx-s')}`,
  };

  F['fr2-change-table'] = {
    alt: 'れいばいの うつりかわり。むかしは シーエフシー12（とくていフロン）、1993ねんから エイチエフシー134エー（だいたいフロン）、2002ねんから イソブタン（ノンフロン）',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${[['とくてい フロン', 'シーエフシー12', '〜1995ねん', C.purple], ['だいたい フロン', 'エイチエフシー134エー', '1993ねん〜', C.cold], ['ノンフロン', 'イソブタン', '2002ねん〜', C.green]].map(([a, b, y, c], i) => {
        const yy = 24 + i * 58;
        return `${can(46, yy + 38, c, '')}${T(84, yy + 16, a, 'tx', 'start')}${T(84, yy + 34, b, 'tx-s', 'start')}${T(300, yy + 26, y, 'tx-s', 'end')}
          ${i < 2 ? arrow(46, yy + 58, 46, yy + 66, '#5b5a52', 1.6) : ''}`;
      }).join('')}`,
  };

  F['fr2-gwp'] = {
    alt: 'フロンを やめた わけ。とくていフロンは オゾンそうを こわし、だいたいフロンは ちきゅうを あたためる ちからが にさんかたんその 1430ばい。イソブタンは その やく400ぶんの1',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, '#ffffff', 0.5)}
      ${T(160, 22, 'ちきゅうを あたためる ちから', 'tx-s')}
      <rect x="30" y="40" width="250" height="26" rx="3" style="fill:${C.cold}"/>${T(40, 58, 'だいたいフロン 1430', 'tx-w', 'start')}
      <rect x="30" y="84" width="3" height="26" style="fill:${C.green}"/>${T(42, 102, 'イソブタン（やく 400ぶんの1）', 'tx-s', 'start')}
      ${T(30, 132, '（にさんかたんそを 1と した とき）', 'tx-s', 'start')}
      ${panel(30, 148, 260, 50, C.purple, 0.18)}
      <path d="M50 188A26 26 0 0 1 102 188" style="fill:none;stroke:${C.purple};stroke-width:5;stroke-dasharray:8 5"/>
      ${T(120, 170, 'とくていフロンは', 'tx-s', 'start')}${T(120, 186, 'オゾンそうを こわす', 'tx-s', 'start')}`,
  };

  F['fr2-150g'] = {
    alt: '1995ねんの れいぞうこは、だいたいフロンを 1だいに 150グラム いれて いた。いまの イソブタンは すうじゅうグラム',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${T(90, 28, '1995ねん', 'tx')}${T(230, 28, 'いま', 'tx')}
      ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${50 + (i % 3) * 40}" cy="${70 + Math.floor(i / 3) * 40}" r="15" style="fill:${C.cold}" opacity="0.8"/>`).join('')}
      ${T(90, 160, '150グラム', 'tx')}
      ${[0, 1].map(i => `<circle cx="${212 + i * 36}" cy="90" r="15" style="fill:${C.green}" opacity="0.8"/>`).join('')}
      ${T(230, 160, 'すうじゅう グラム', 'tx')}
      <path d="M160 40V170" class="ln thin s-soft"/>`,
  };

  F['fr2-2008'] = {
    alt: '2008ねんからは、くにで つくる いえの れいぞうこに だいたいフロンを いれる りょうが 0に なった',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      ${fridge(40, 30, 70, 110)}${can(150, 96, C.cold, '')}
      ${T(110, 166, 'まえは だいたいフロン', 'tx-s')}
      ${arrow(180, 86, 206, 86, '#5b5a52', 1.8)}
      ${T(262, 70, '2008ねんから', 'tx')}${T(262, 104, '0', 'tx-b')}${T(262, 130, 'だいたいフロンは', 'tx-s')}${T(262, 146, 'いれない', 'tx-s')}`,
  };

  F['fr2-foam-gas'] = {
    alt: 'かべの はっぽうウレタンを ふくらませる ガスも、とくていフロンから だいたいフロン、そして シクロペンタンへ かわった',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${[['とくていフロン', C.purple], ['だいたいフロン', C.cold], ['シクロペンタン', C.green]].map(([s, c], i) => {
        const x = 20 + i * 100;
        return `<rect x="${x}" y="50" width="80" height="70" rx="6" style="fill:${C.foam}"/><rect ${ln} x="${x}" y="50" width="80" height="70" rx="6"/>
          ${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${x + 16 + (k % 3) * 24}" cy="${70 + Math.floor(k / 3) * 28}" r="8" style="fill:${c}" opacity="0.6"/>`).join('')}
          ${T(x + 40, 140, s, 'tx-s')}${i < 2 ? arrow(x + 82, 85, x + 98, 85, '#5b5a52', 1.6) : ''}`;
      }).join('')}
      ${T(160, 30, 'あわの なかの ガス', 'tx-s')}${T(160, 170, 'かべを ふくらませる ガスも かわった', 'tx-s')}`,
  };

  F['fr2-label'] = {
    alt: 'れいぞうしつの ドアの うちがわの ひょうじの ラベルに、れいばいと だんねつ はっぽうガスの なまえ、もえる ガスを つかって いる ちゅういが かいて ある',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <rect x="40" y="20" width="240" height="160" rx="8" style="fill:#fffdf8"/><rect ${ln} x="40" y="20" width="240" height="160" rx="8"/>
      ${T(160, 44, 'ひょうじ ラベル（れい）', 'tx')}
      <path d="M52 54H268" class="ln thin s-soft"/>
      ${T(60, 76, 'ないようせき', 'tx-s', 'start')}<path d="M150 72H260" style="stroke:#c8c4b8;stroke-width:2"/>
      ${T(60, 100, 'でんきの りょう', 'tx-s', 'start')}<path d="M150 96H260" style="stroke:#c8c4b8;stroke-width:2"/>
      <rect x="54" y="110" width="212" height="22" rx="3" style="fill:${C.green}" opacity="0.18"/>
      ${T(60, 126, 'れいばい：イソブタン', 'tx-s', 'start')}
      <rect x="54" y="136" width="212" height="22" rx="3" style="fill:${C.green}" opacity="0.18"/>
      ${T(60, 152, 'はっぽうガス：シクロペンタン', 'tx-s', 'start')}
      ${T(160, 174, 'もえる ガスを つかって います', 'tx-s')}`,
  };

  F['fr2-recycle'] = {
    alt: 'れいぞうこを すてる ときは、かでんリサイクルほうで、れいばいの フロンを とりだして、もう いちど つかうか こわす',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${fridge(24, 30, 76, 124)}
      ${arrow(108, 92, 140, 92, '#5b5a52', 2)}
      <rect x="148" y="56" width="70" height="72" rx="8" style="fill:#d8d8d0"/><rect ${ln} x="148" y="56" width="70" height="72" rx="8"/>${T(183, 96, 'こうじょう', 'tx-s')}
      ${arrow(222, 80, 248, 62, '#5b5a52', 1.8)}${arrow(222, 104, 248, 122, '#5b5a52', 1.8)}
      ${can(276, 70, C.cold, '')}${T(276, 26, 'つかう', 'tx-s')}
      ${cross(276, 142, 9)}${T(276, 174, 'こわす', 'tx-s')}
      ${T(62, 174, 'フロンを とりだす', 'tx-s')}`,
  };

  F['fr2-tons'] = {
    alt: '2022ねんどに とりだした フロンは、れいばいが やく132トン、だんねつざいの なかが やく226トン。かべの なかの ほうが おおい',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      ${T(160, 24, '2022ねんど に とりだした フロン', 'tx-s')}
      ${T(20, 64, 'れいばい', 'tx-s', 'start')}<rect x="100" y="48" width="${132 * 0.8}" height="24" rx="3" style="fill:${C.cold}"/>${T(214, 66, '132トン', 'tx-s', 'start')}
      ${T(20, 112, 'だんねつざい', 'tx-s', 'start')}<rect x="100" y="96" width="${226 * 0.8}" height="24" rx="3" style="fill:${C.foam}"/><rect ${ln} x="100" y="96" width="${226 * 0.8}" height="24" rx="3"/>${T(196, 113, '226トン', 'tx-k')}
      ${T(160, 156, 'かべの なかの ほうが おおい', 'tx')}`,
  };

  F['fr2-look'] = {
    alt: 'れいぞうしつの ドアを あけて、うちがわの ラベルで「れいばい」「はっぽうガス」の もじを さがす。よんだら すぐ しめる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <rect x="30" y="20" width="100" height="160" rx="6" style="fill:${C.inside}"/><rect ${ln} x="30" y="20" width="100" height="160" rx="6"/>
      ${flake(80, 70, 8)}
      <path d="M130 20L196 34V166L130 180Z" style="fill:${C.body}"/><path ${ln} d="M130 20L196 34V166L130 180Z"/>
      <rect x="150" y="46" width="34" height="26" style="fill:#fffdf8"/><rect ${ln} x="150" y="46" width="34" height="26"/>
      <path d="M154 54H180M154 60H176M154 66H178" style="stroke:${C.green};stroke-width:2"/>
      <circle cx="167" cy="59" r="22" style="fill:none;stroke:${C.yellow};stroke-width:3;stroke-dasharray:5 4"/>
      ${T(256, 70, 'れいばい？', 'tx')}${T(256, 92, 'はっぽうガス？', 'tx-s')}
      ${T(256, 150, 'よんだら', 'tx-s')}${T(256, 166, 'すぐ しめる', 'tx-s')}`,
  };
})();
