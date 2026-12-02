// せっけん の つづき (4)：せっけんで てを あらうと、ウイルスは どれくらい へる？（trivia/soap-handwashing.md）の え。
// いろの やくそく：て＝うすい はだいろ、あわ＝しろ、みず＝みずいろ、ウイルス＝むらさき（まくは きいろの わ）、あらいのこし＝あか。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const f1 = n => (+n).toFixed(1);
  // せっけんの つぶ（あたま＋しっぽ）。ang は しっぽの むき
  const sm = (x, y, ang = 90, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${s})">
    <path d="M5 0l4 -3 4 3 4 -3 4 3 4 -3 4 3" style="fill:none;stroke:#33322e;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/>
    <circle class="red" cx="0" cy="0" r="5"/><circle class="ln thin" cx="0" cy="0" r="5"/></g>`;
  // しぼうさんの くさり（ジグザグ）。n は おれめの かず
  const chain = (x, y, n, step = 9, h = 6, col = '#33322e', w = 2.5) => {
    let d = `M${x} ${y}`;
    for (let i = 1; i <= n; i++) d += `L${x + i * step} ${y + (i % 2 ? -h : 0)}`;
    return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  };
  const dot = (x, y, r, cls) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>`;
  // かたい せっけん
  const bar = (x, y, w = 80, h = 40, cls = 'pink') => `<rect class="white" x="${x}" y="${y}" width="${w}" height="${h}" rx="13"/><rect class="${cls}" x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="9" opacity=".6"/><rect class="ln" x="${x}" y="${y}" width="${w}" height="${h}" rx="13"/>`;
  // ポンプの いれもの（えきたいの せっけん）。x は まんなか、y は そこ
  const pump = (x, y, cls = 'blue', h = 90) => `<rect class="${cls}" x="${x - 26}" y="${y - h}" width="52" height="${h}" rx="10" opacity=".75"/><rect class="ln" x="${x - 26}" y="${y - h}" width="52" height="${h}" rx="10"/>
    <rect class="white" x="${x - 10}" y="${y - h - 14}" width="20" height="14" rx="3"/><rect class="ln thin" x="${x - 10}" y="${y - h - 14}" width="20" height="14" rx="3"/>
    <path class="ln" d="M${x - 4} ${y - h - 14}v-10h-24"/><rect class="white" x="${x - 18}" y="${y - h + 26}" width="36" height="30" rx="4"/><rect class="ln thin" x="${x - 18}" y="${y - h + 26}" width="36" height="30" rx="4"/>`;
  // ラベルの カード
  const card = (x, y, w, h, cls = 'white') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  // めだま（みる）
  const eye = (x, y) => `<g transform="translate(${x} ${y})"><path class="white" d="M-14 0c6-9 22-9 28 0c-6 9-22 9-28 0Z"/><path class="ln thin" d="M-14 0c6-9 22-9 28 0c-6 9-22 9-28 0Z"/><circle class="coal" cx="0" cy="0" r="4"/></g>`;
  // 3れつの ひょう（いろの おびつき）。rows: [[a, b, c, cls]]
  const table3 = (head, rows, xs = [12, 112, 212]) => {
    const h = 44 + rows.length * 38 + 8;
    return {
      box: `0 0 320 ${h}`,
      svg: `${head.map((t, i) => T(xs[i], 28, t, 'tx-s', 'start')).join('')}
        <path class="ln thin s-soft" d="M6 38h308"/>
        ${rows.map(([a, b, c, cls], i) => { const y = 44 + i * 38; return `<rect class="${cls || 'pale'}" x="6" y="${y}" width="308" height="32" rx="6" opacity=".55"/>${T(xs[0], y + 21, a, 'tx-k', 'start')}${T(xs[1], y + 21, b, 'tx-k', 'start')}${T(xs[2], y + 21, c, 'tx-k', 'start')}`; }).join('')}`,
    };
  };
  // おおきな かま（よこから）。x は まんなか、y は そこ
  const kama = (x, y, w = 120, h = 90, fill = 'yellow') => `<path class="${fill}" d="M${x - w / 2 + 6} ${y - h + 22}h${w - 12}v${h - 34}q0 12-12 12H${x - w / 2 + 18}q-12 0-12-12Z" opacity=".85"/>
    <path class="ln" d="M${x - w / 2} ${y - h}h${w}M${x - w / 2 + 4} ${y - h}v${h - 12}q0 12 12 12H${x + w / 2 - 16}q12 0 12-12V${y - h}"/>`;
  const fire = (x, y) => `<path class="orange" d="M${x - 8} ${y}q-4-12 4-20q0 8 6 10q2-8-2-14q12 8 8 24Z"/><path class="red" d="M${x - 2} ${y}q-2-6 2-10q2 5 4 6q2-3 0-6q5 5 3 10Z"/>`;
  const stir = (x, y) => `<path class="ln" d="M${x} ${y - 80}l-18 70"/><path class="ln thin" d="M${x - 36} ${y - 28}q18 10 40 0"/>${A(`M${x + 2} ${y - 30}q6-2 10-6`)}`;
  const SKIN = '#f3d9bf';
  // て（てのひらを こちらに むけた みぎて）。x,y は てのひらの まんなか
  const hand = (x, y, s = 1, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})">
    <g style="fill:${SKIN};stroke:#8a7a68;stroke-width:1.6;stroke-linejoin:round">
      <rect x="-34.5" y="-26" width="13" height="40" rx="6.5" transform="rotate(-35 -28 14)"/>
      <rect x="-30" y="-56" width="13" height="50" rx="6.5"/>
      <rect x="-15" y="-66" width="13" height="60" rx="6.5"/>
      <rect x="0" y="-62" width="13" height="56" rx="6.5"/>
      <rect x="15" y="-48" width="12" height="44" rx="6"/>
      <path d="M-32 -14h60q2 30-8 44q-6 10-22 10q-18 0-26-10q-6-10-4-44Z"/>
      <rect x="-20" y="38" width="38" height="26" rx="4"/>
    </g>${extra}</g>`;
  // ウイルス（まく つき／なし）
  const virus = (x, y, r = 10, env = true) => `${env ? `<circle cx="${x}" cy="${y}" r="${r + 5}" style="fill:none;stroke:#e5b844;stroke-width:4"/>` : ''}<circle class="purple" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>
    ${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<path class="ln thin" d="M${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}L${f1(x + (r + (env ? 9 : 5)) * Math.cos(a))} ${f1(y + (r + (env ? 9 : 5)) * Math.sin(a))}"/>`; }).join('')}`;
  const bub = (x, y, r) => `<circle class="white" cx="${x}" cy="${y}" r="${r}" opacity=".95"/><circle class="ln thin s-soft" cx="${x}" cy="${y}" r="${r}"/>`;
  const foam = (pts) => pts.map(([x, y, r]) => bub(x, y, r)).join('');
  const tap = (x, y) => `<path class="gray" d="M${x - 40} ${y - 30}h50q12 0 12 12v14h-14v-8h-48Z"/><path class="ln thin" d="M${x - 40} ${y - 30}h50q12 0 12 12v14h-14v-8h-48Z"/>`;
  const stream = (x, y, h) => `<rect class="glass" x="${x - 6}" y="${y}" width="12" height="${h}" rx="5" opacity=".8"/>`;
  const spot = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#c9634e;opacity:.75"/>`;
  const turn = (x, y, r = 14) => `<path class="ln" d="M${x + r} ${y}a${r} ${r} 0 1 1 -${r * 0.6} -${r * 0.8}" style="fill:none"/>${A(`M${x + r * 0.2} ${y - r * 1.02}l-6 2`)}`;

  F['soap-handwashing'] = {
    alt: 'てに ついた ウイルスを、せっけんの あわで つつんで、みずで ながす',
    box: '0 0 320 190',
    svg: `${hand(110, 110, 1.05, `${foam([[-20, 0, 9], [-4, 10, 11], [14, 2, 9], [-12, -26, 7], [8, -30, 8]])}`)}
      ${virus(240, 60, 9)}${virus(270, 110, 7, false)}
      ${A('M220 70q-30 10-50 30')}
      ${T(255, 160, 'あわで つつんで', 'tx-s')}${T(255, 176, 'ながす', 'tx-s')}`,
  };

  F['shw-experiment'] = {
    alt: 'ノロウイルスの かわりに、おなじ なかまで ふやせる ネコカリシウイルスを てに つけて、あらった あとに のこった かずを かぞえた',
    box: '0 0 320 190',
    svg: `${virus(50, 70, 12, false)}${T(50, 110, 'ノロウイルス', 'tx-s')}${ng(70, 50, 9)}
      ${virus(150, 70, 12, false)}${T(150, 110, 'ネコカリシ', 'tx-s')}${ok(170, 50, 9)}
      ${T(100, 140, 'おなじ なかま。ふやせる ほうを つかった', 'tx-s')}
      ${hand(260, 120, 0.8, `${[[-10, -10], [10, 6], [-4, 16]].map(([x, y]) => `<circle class="purple" cx="${x}" cy="${y}" r="4"/>`).join('')}`)}
      ${T(260, 184, 'あらって かぞえる', 'tx-s')}`,
  };

  // のこった ウイルスの かずを ぼうで（ログの めもり）
  F['shw-table'] = (() => {
    const rows = [['あらわない', 6, '100まん'], ['みず 15びょう', 4, '1まん'], ['せっけん＋みず', 2.5, 'すうひゃく'], ['せっけん 60びょう', 1.5, 'すうじゅう'], ['2かい くりかえす', 0.5, 'すうこ']];
    return {
      alt: 'のこった ウイルスは、あらわないと やく 100まんこ、みずで 15びょうで やく 1まんこ、せっけんで もみあらいして すすぐと すうひゃくこ、60びょうで すうじゅっこ、2かい くりかえすと すうこ',
      box: '0 0 320 230',
      svg: `${T(160, 20, 'のこった ウイルス（めもりは 10ばいずつ）', 'tx-s')}
        ${rows.map(([t, v, n], i) => { const y = 40 + i * 38; const w = (v / 6) * 150; return `${T(10, y + 18, t, 'tx-s', 'start')}<rect class="${i ? (i === 1 ? 'blue' : 'green') : 'red'}" x="112" y="${y + 4}" width="${f1(Math.max(w, 4))}" height="22" rx="4" opacity=".8"/>${T(f1(118 + Math.max(w, 4)), y + 20, n, 'tx-s', 'start')}`; }).join('')}`,
    };
  })();

  F['shw-twice'] = {
    alt: '60びょう ながく あらうより、10びょうの もみあらいと すすぎを 2かい くりかえす ほうが、のこる ウイルスは すくない',
    box: '0 0 320 180',
    svg: `${card(10, 30, 140, 110)}${card(170, 30, 140, 110, 'pale')}
      ${T(80, 54, '60びょう 1かい', 'tx')}${T(240, 54, '10びょう×2かい', 'tx')}
      ${Array.from({ length: 12 }, (_, i) => `<circle class="purple" cx="${30 + (i % 6) * 20}" cy="${84 + Math.floor(i / 6) * 22}" r="5"/>`).join('')}
      ${Array.from({ length: 2 }, (_, i) => `<circle class="purple" cx="${226 + i * 28}" cy="96" r="5"/>`).join('')}
      ${T(80, 162, 'すうじゅっこ', 'tx-s')}${T(240, 162, 'すうこ', 'tx-s')}${ok(290, 122, 10)}`,
  };

  F['shw-envelope'] = {
    alt: 'あぶらの まく（エンベロープ）を きた ウイルスは、せっけんが まくの つながりを こわし、ミセルの なかに とかしこむ',
    box: '0 0 320 190',
    svg: `${virus(70, 90, 16)}${T(70, 150, 'あぶらの まく', 'tx-s')}
      ${[[30, 50, 40], [110, 50, 140], [110, 130, 220], [30, 130, 320]].map(([x, y, a]) => sm(x, y, a, 0.7)).join('')}
      ${A('M126 90h34')}
      <circle class="purple" cx="200" cy="96" r="14"/><circle class="ln thin" cx="200" cy="96" r="14"/>
      ${[[248, 60], [272, 120], [236, 140]].map(([x, y]) => `<circle class="yellow" cx="${x}" cy="${y}" r="8"/>${Array.from({ length: 8 }, (_, i) => { const t = (i * Math.PI) / 4; return sm(x + 20 * Math.cos(t), y + 20 * Math.sin(t), (t * 180) / Math.PI + 180, 0.45); }).join('')}`).join('')}
      ${T(220, 178, 'まくが こわれる', 'tx-s')}`,
  };

  F['shw-rinse'] = {
    alt: 'はがれた ウイルスや よごれは、すすぎの みずと いっしょに てから ながして いく',
    box: '0 0 320 200',
    svg: `${tap(150, 34)}${stream(150, 30, 70)}
      ${hand(150, 140, 0.85)}
      ${[[118, 168], [190, 176], [130, 190], [176, 192]].map(([x, y]) => `<circle class="purple" cx="${x}" cy="${y}" r="4"/>`).join('')}
      ${foam([[110, 180, 6], [196, 186, 7]])}
      ${A('M226 120v50')}${T(270, 110, 'ジャーッと', 'tx')}${T(270, 130, 'ながす', 'tx')}`,
  };

  F['shw-noro'] = {
    alt: 'ノロウイルスや ライノウイルスは まくが ない。せっけんは ウイルスを こわさないが、てに ついた あぶらよごれを おとして、ウイルスを はがれやすく する',
    box: '0 0 320 190',
    svg: `<path class="pale" d="M10 140h300v30H10Z"/><path class="ln thin" d="M10 140h300"/>${T(40, 162, 'て', 'tx-k')}
      <ellipse class="yellow" cx="100" cy="138" rx="50" ry="10" opacity=".85"/>${virus(90, 118, 10, false)}
      ${T(100, 60, 'あぶらで くっつく', 'tx-s')}${A('M100 66v26')}
      ${A('M160 120h30')}
      ${virus(240, 70, 10, false)}${[[214, 102, 6], [264, 104, 7], [240, 110, 5]].map(([x, y, r]) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/>`).join('')}
      ${A('M240 128v-26')}${T(240, 30, 'はがれる', 'tx')}`,
  };

  F['shw-two-kinds'] = table3(['ウイルス', 'まく', 'せっけんは'], [
    ['しんがたコロナ', 'ある', 'こわす＋ながす', 'yellow'],
    ['ノロ・ライノ', 'ない', 'はがして ながす', 'purple'],
  ], [12, 128, 186]);

  // ---- あらいかた 5つ ----
  const stepFig = (n, title, alt, art) => ({
    alt,
    box: '0 0 320 180',
    svg: `<circle class="blue" cx="34" cy="34" r="18"/>${T(34, 40, n, 'tx-w')}
      ${T(62, 40, title, 'tx', 'start')}${art}
      ${T(300, 170, '5かいずつ', 'tx-s', 'end')}`,
  });
  F['shw-step-palm'] = stepFig(1, 'てのひらと てのこう', '1. てのひらどうしを こすり、てのこうも こする', `${hand(110, 112, 0.7, foam([[-10, 0, 7], [10, 8, 8]]))}${turn(110, 104, 28)}
    ${hand(236, 112, 0.7, `${[[-23, -50], [-8, -60], [6, -56], [21, -42]].map(([x, y]) => `<rect x="${x - 4}" y="${y - 2}" width="8" height="9" rx="3" style="fill:#fff;stroke:#8a7a68;stroke-width:1.2"/>`).join('')}`)}${A('M196 100h-30')}${T(240, 50, 'こうも', 'tx-s')}`);
  F['shw-step-between'] = stepFig(2, 'ゆびの あいだ', '2. ゆびを くんで、ゆびの あいだを こする', `${hand(150, 128, 0.9, `${[[-14, -20], [1, -22], [16, -16]].map(([x, y]) => `<path class="ln" d="M${x} ${y}v30" style="stroke:#c9634e;stroke-width:3"/>`).join('')}${foam([[-8, -40, 5], [8, -38, 5]])}`)}`);
  F['shw-step-thumb'] = stepFig(3, 'おやゆび', '3. おやゆびを もう いっぽうの てで にぎって あらう', `${hand(150, 128, 0.9, `<circle cx="-40" cy="-4" r="16" style="fill:none;stroke:#c9634e;stroke-width:3"/>`)}`);
  F['shw-step-tips'] = stepFig(4, 'つめと ゆびさき', '4. つめと ゆびさきを あらう', `${hand(150, 128, 0.9, `${[[-23, -52], [-8, -62], [6, -58], [21, -44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" style="fill:none;stroke:#c9634e;stroke-width:3"/>`).join('')}`)}`);
  F['shw-step-wrist'] = stepFig(5, 'てくび', '5. てくびを あらう', `${hand(150, 112, 0.9, `<rect x="-24" y="36" width="46" height="30" rx="4" style="fill:none;stroke:#c9634e;stroke-width:3"/>`)}`);

  F['shw-missed'] = {
    alt: 'あらいのこしが おおいのは、ゆびの つけねの ふくらみ、ゆびさき、てのひらの しわ、てくび、つめと ひふの あいだ',
    box: '0 0 320 210',
    svg: `${hand(110, 120, 1.2, `${[[-22, -60], [-8, -72], [8, -68], [22, -52]].map(([x, y]) => spot(x, y, 6)).join('')}${spot(-20, 4, 9)}${spot(2, 16, 7)}${spot(0, 58, 9)}`)}
      ${T(230, 40, 'ゆびさき・つめ', 'tx-s', 'start')}${A('M226 38L148 52')}
      ${T(230, 112, 'ゆびの つけね', 'tx-s', 'start')}${A('M226 110L96 124')}
      ${T(230, 150, 'てのひらの しわ', 'tx-s', 'start')}${A('M226 148L122 140')}
      ${T(230, 196, 'てくび', 'tx-s', 'start')}${A('M226 194L122 190')}`,
  };

  F['shw-time'] = {
    alt: 'こする じかんの めやすは 20びょうから 30びょう いじょう。とけいが なければ「ハッピーバースデー」を はじめから おわりまで 2かい ハミング',
    box: '0 0 320 180',
    svg: `<circle class="white" cx="80" cy="90" r="50"/><circle class="ln" cx="80" cy="90" r="50"/>
      <path class="green" d="M80 90V40A50 50 0 0 1 80 140Z" opacity=".6"/>
      <path class="ln" d="M80 90V48M80 90l18 24"/>
      ${T(80, 166, '20〜30びょう いじょう', 'tx-s')}
      ${[[190, 60], [230, 50], [270, 66], [210, 110], [254, 104]].map(([x, y]) => `<path class="ln" d="M${x} ${y}v-22l12-4v22"/><ellipse class="coal" cx="${x - 4}" cy="${y}" rx="6" ry="4"/>`).join('')}
      ${T(240, 150, 'ハッピーバースデー', 'tx')}${T(240, 170, '×2かい', 'tx-s')}`,
  };

  F['shw-bar-shared'] = {
    alt: '1988ねんの じっけん。きんを やく 44まんこ つけた こけいせっけんで 16にんが てを あらっても、だれの てからも その きんは みつからなかった',
    box: '0 0 320 190',
    svg: `${bar(20, 60, 100, 50, 'pink')}${[[40, 76], [60, 92], [84, 72], [100, 94], [70, 80]].map(([x, y]) => `<circle class="green" cx="${x}" cy="${y}" r="4"/>`).join('')}
      ${T(70, 134, 'きん 44まんこ', 'tx-s')}
      ${A('M128 86h24')}
      ${Array.from({ length: 16 }, (_, i) => `<circle class="pale" cx="${172 + (i % 8) * 18}" cy="${66 + Math.floor(i / 8) * 34}" r="7"/><circle class="ln thin" cx="${172 + (i % 8) * 18}" cy="${66 + Math.floor(i / 8) * 34}" r="7"/>`).join('')}
      ${T(235, 134, '16にん みつからない', 'tx-s')}${ok(300, 40, 9)}
      ${T(160, 176, 'しらべたのは せっけんの かいしゃ', 'tx-s')}`,
  };

  F['shw-semmelweis'] = {
    alt: '1847ねん、ウィーンの びょういんで、しゅっさんごに なくなる おかあさんは いっぽうの びょうとうで 16パーセント、もう いっぽうで 7パーセント。えんその えきで てを こすると 3パーセントに さがった',
    box: '0 0 320 200',
    svg: `<path class="ln" d="M40 20v140h260"/>
      ${[['A', 16, 'red', 70], ['B', 7, 'blue', 140], ['あらった あと', 3, 'green', 230]].map(([t, v, c, x]) => `<rect class="${c}" x="${x}" y="${f1(160 - v * 8)}" width="44" height="${f1(v * 8)}" rx="3" opacity=".8"/>${T(x + 22, f1(152 - v * 8), v + '％', 'tx-s')}${T(x + 22, 178, t, 'tx-s')}`).join('')}
      ${T(230, 40, 'えんその えきで', 'tx-s')}${A('M200 50l30 30')}${T(117, 190, 'ふたつの びょうとう', 'tx-s')}`,
  };

  F['shw-day'] = {
    alt: '10がつ15にちは せかいてあらいの ひ。さいしょは 2008ねんで、70かこく いじょうの 1おく2000まんにん いじょうの こどもが せっけんで てを あらった',
    box: '0 0 320 180',
    svg: `<rect class="white" x="30" y="30" width="100" height="110" rx="6"/><rect class="red" x="30" y="30" width="100" height="26" rx="6"/><rect class="red" x="30" y="46" width="100" height="10"/><rect class="ln thin" x="30" y="30" width="100" height="110" rx="6"/>
      ${T(80, 48, '10がつ', 'tx-w')}<text class="tx-b" x="80" y="112" text-anchor="middle" style="font-size:40px">15</text>
      <circle class="glass" cx="230" cy="80" r="50" opacity=".6"/><circle class="ln" cx="230" cy="80" r="50"/>
      <path class="green" d="M200 60q20-10 30 10q-10 20-30 10Z M240 90q20-10 30 10q-10 20-30 10Z" opacity=".8"/>
      ${T(230, 152, '70かこく いじょう', 'tx-s')}${T(230, 170, 'さいしょは 2008ねん', 'tx-s')}`,
  };

  F['shw-look'] = {
    alt: 'てを あらう とき、あわが ゆびさき・おやゆびの つけね・てくびまで しろく ついて いるか、めで みて たしかめる',
    box: '0 0 320 200',
    svg: `${hand(120, 116, 1.1, `${foam([[-26, -50, 6], [-8, -60, 6], [6, -56, 6], [20, -40, 6], [-40, -14, 8], [0, 4, 10], [-14, 18, 8], [12, 18, 8], [-10, 52, 7], [8, 52, 7]])}`)}
      ${eye(250, 70)}${A('M232 80l-40 10')}
      ${T(250, 130, 'あわは', 'tx')}${T(250, 152, 'どこまで？', 'tx')}`,
  };
})();
(() => {
  const F = window.AHA_FIGURES || {};
  if (F['shw-two-kinds']) F['shw-two-kinds'].alt = 'しんがたコロナなど まくの ある ウイルスは、せっけんが まくを こわして ながす。ノロや ライノなど まくの ない ウイルスは、よごれごと はがして ながす';
})();
