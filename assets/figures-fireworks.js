// はなび（きほん fwb-・おと fws-・せんこうはなび fwk-・れきし fwh-）の絵。部品は figures-kit2.js。（いろの えは fireworks-colors の fw-）
// 色の約束：よぞら＝こん、ほし＝きいろ・あか・みどり、たまかわ＝ちゃいろ、わりやく＝はいいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, drop, sun, bar, ok, ng, flow, clock, star } = window.AHA_KIT2;
  const NIGHT = '#2b3350', SHELL = '#b0835a', CORE = '#8b8b8b', STARS = ['#f2c230', '#e0625a', '#5fb36f', '#6a98bd'];
  const sky = (x = 0, y = 0, w = 320, h = 200) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${NIGHT}"/>`;
  const burst = (x, y, r = 50, n = 16, col) => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI / n) * i; return `<path d="M${x + r * 0.3 * Math.cos(a)} ${y + r * 0.3 * Math.sin(a)}L${x + r * Math.cos(a)} ${y + r * Math.sin(a)}" style="stroke:${col || STARS[i % 4]};stroke-width:3;stroke-linecap:round"/><circle cx="${x + r * Math.cos(a)}" cy="${y + r * Math.sin(a)}" r="3" style="fill:${col || STARS[i % 4]}"/>`; }).join('');
  const shell = (x, y, r = 50) => `<g transform="translate(${x} ${y})"><circle r="${r}" style="fill:${SHELL}"/><circle r="${r - 6}" style="fill:#e8d5b5"/>${Array.from({ length: 14 }, (_, i) => { const a = (2 * Math.PI / 14) * i; return `<circle cx="${(r - 14) * Math.cos(a)}" cy="${(r - 14) * Math.sin(a)}" r="6" style="fill:${STARS[i % 4]}"/>`; }).join('')}<circle r="${r * 0.45}" style="fill:${CORE}"/><path d="M0 ${-r}V${-r - 16}" style="stroke:#5b3a26;stroke-width:3"/></g>`;
  const tube = (x, y, h = 80) => `<rect x="${x - 14}" y="${y}" width="28" height="${h}" rx="3" style="fill:#5b6770"/>`;
  const senko = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -60L0 0" style="stroke:#d47ca0;stroke-width:3"/><circle cx="0" cy="6" r="6" style="fill:#e9572f"/></g>`;

  // ---------- きほん ----------
  F['fireworks-basics'] = {
    alt: 'うちあげはなびの たまの なかには、ひかる つぶ「ほし」と、たまを わる かやく「わりやく」が つまって いる',
    svg: `${shell(110, 100, 62)}${T(240, 60, 'ほし：ひかる', 'tx-s')}${T(240, 110, 'わりやく：わる', 'tx-s')}${T(240, 160, 'たまかわ', 'tx-s')}${L('M200 56L160 70')}${L('M196 106L136 100')}${L('M210 156L160 140')}`,
  };
  F['fwb-round'] = {
    alt: 'にほんの はなびの たまは まるい。がいこくでは つつの かたちが おおい',
    svg: `<circle cx="100" cy="96" r="44" style="fill:${SHELL}"/>${T(100, 166, 'にほん', 'tx-s')}<rect x="200" y="56" width="70" height="80" rx="8" style="fill:${SHELL}"/>${T(235, 166, 'がいこく', 'tx-s')}`,
  };
  F['fwb-size'] = {
    alt: 'たまの おおきさは「ごう」で いう。2ごう（やく 6センチ）から 40ごう（やく 120センチ）まで。10ごうが しゃくだま（やく 29センチ）',
    svg: `<circle cx="50" cy="120" r="8" style="fill:${SHELL}"/>${T(50, 160, '2ごう', 'tx-s')}<circle cx="130" cy="110" r="22" style="fill:${SHELL}"/>${T(130, 160, '10ごう', 'tx-s')}<circle cx="250" cy="96" r="56" style="fill:${SHELL}"/>${T(250, 176, '40ごう', 'tx-s')}`,
  };
  F['fwb-launch'] = {
    alt: 'つつに うちあげの かやくと たまを いれて ひを つける。ガスの ちからで たまが あがり、どうかせんにも ひが つく',
    svg: `${sky()}${tube(80, 110, 80)}<circle cx="80" cy="60" r="16" style="fill:${SHELL}"/><path d="M80 44V30" style="stroke:#f2c230;stroke-width:3"/>${A('M80 100V80')}${burst(230, 70, 50)}${T(230, 160, 'そらで わる', 'tx-s', 'middle').replace('class="tx-s"', 'class="tx-s" style="fill:#ffffff"')}`,
  };
  F['fwb-open'] = {
    alt: 'そらで わりやくに ひが つくと、たまが われて ほしが とびちり、ひかる',
    svg: `${sky()}${burst(160, 96, 70, 20)}<circle cx="160" cy="96" r="10" style="fill:#e8d5b5"/>`,
  };
  F['fwb-look'] = {
    alt: 'みてみよう。はなびたいかいで、まるく ひらく はなびを さがす',
    svg: `${sky()}${burst(110, 70, 46)}${burst(230, 90, 34)}${kid(160, 120, 0.6)}`,
  };

  // ---------- おと ----------
  F['fireworks-sound'] = {
    alt: 'はなびは ひかってから すこし おくれて「ドーン」と きこえる',
    svg: `${sky()}${burst(90, 70, 46)}${T(230, 80, 'ピカッ', 'tx')}<text class="tx" x="230" y="130" text-anchor="middle" style="fill:#ffffff">…ドーン</text>`.replace(/class="tx" x="230" y="80"/, 'class="tx" x="230" y="80" style="fill:#f2c230"'),
  };
  F['fws-speed'] = {
    alt: 'ひかりは 1びょうに やく 30まんキロ。おとは 1びょうに やく 340メートルしか すすまない',
    svg: `${bar(110, 60, 190, 26, '#f2c230', 'ひかり', '')}${T(205, 104, 'やく 30まんキロ', 'tx-s')}${bar(110, 130, 6, 26, '#6a98bd', 'おと', 'やく 340メートル')}${sub('1びょうに すすむ みちのり', 186)}`,
  };
  F['fws-count'] = {
    alt: 'ひかってから おとが きこえるまでの びょうすうを かぞえると、どのくらい とおいか わかる',
    svg: `${clock(80, 90, 34, 0, 15)}${T(170, 96, '×', 'tx')}${T(250, 96, '340メートル', 'tx-s')}${sub('びょうすう × 340メートル', 180)}`,
  };
  F['fws-3sec'] = {
    alt: '3びょう おくれたら、やく 1キロ はなれて いる',
    svg: `${burst(60, 70, 30)}${kid(270, 90, 0.8)}<path d="M60 140H270" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:6 4"/>${T(165, 130, 'やく 1キロ', 'tx-s')}${sub('3びょう おくれ', 186)}`,
  };
  F['fws-look'] = {
    alt: 'みてみよう。はなびが ひかってから おとが するまで、いち、に、さん…と かぞえる',
    svg: `${sky()}${burst(100, 70, 40)}<text class="tx" x="230" y="100" text-anchor="middle" style="fill:#ffffff">いち、に…</text>`,
  };

  // ---------- せんこうはなび ----------
  F['fireworks-senko'] = {
    alt: 'せんこうはなびは、つぼみ、ぼたん、まつば、ちりぎくの 4つの すがたに かわる',
    svg: `${sky()}${[0, 1, 2, 3].map(i => `${senko(50 + i * 74, 90, 0.9)}`).join('')}<circle cx="198" cy="95" r="2" style="fill:#f2c230"/>${[0, 1, 2, 3].map(i => `<text class="tx-s" x="${50 + i * 74}" y="170" text-anchor="middle" style="fill:#ffffff">${['つぼみ', 'ぼたん', 'まつば', 'ちりぎく'][i]}</text>`).join('')}${[0, 1, 2, 3, 4, 5].map(i => { const a = i * 1.05; return `<path d="M124 96l${14 * Math.cos(a)} ${14 * Math.sin(a)}" style="stroke:#f2c230;stroke-width:2"/>`; }).join('')}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const a = i * 0.63; return `<path d="M198 96l${26 * Math.cos(a)} ${26 * Math.sin(a)}" style="stroke:#f2c230;stroke-width:1.5"/>`; }).join('')}${[0, 1, 2].map(i => `<path d="M${266 + (i - 1) * 8} ${100 + i * 4}v14" style="stroke:#f2c230;stroke-width:1.5"/>`).join('')}`,
  };
  F['fwk-tsubomi'] = {
    alt: 'つぼみ：ひを つけると、ひの たまが だんだん おおきく なる',
    svg: `${sky()}${senko(120, 100, 1.3)}<circle cx="120" cy="108" r="12" style="fill:#e9572f"/><text class="tx" x="230" y="100" text-anchor="middle" style="fill:#ffffff">つぼみ</text>`,
  };
  F['fwk-botan'] = {
    alt: 'ぼたん：パチパチと ちからづよい ひばなが ひとつずつ はじける。まつば：ひばなが しほうはっぽうに ひろがる',
    svg: `${sky()}${senko(90, 90, 1.2)}${[0, 1, 2, 3, 4].map(i => { const a = i * 1.25; return `<path d="M90 98l${18 * Math.cos(a)} ${18 * Math.sin(a)}" style="stroke:#f2c230;stroke-width:2"/>`; }).join('')}${senko(230, 90, 1.2)}${Array.from({ length: 14 }, (_, i) => { const a = i * 0.45; return `<path d="M230 98l${40 * Math.cos(a)} ${40 * Math.sin(a)}l6 -6M230 98" style="stroke:#f2c230;stroke-width:1.5;fill:none"/>`; }).join('')}<text class="tx-s" x="90" y="180" text-anchor="middle" style="fill:#ffffff">ぼたん</text><text class="tx-s" x="230" y="180" text-anchor="middle" style="fill:#ffffff">まつば</text>`,
  };
  F['fwk-chirigiku'] = {
    alt: 'ちりぎく：ひばなが 1ぽんずつ おちて、ひの たまの いろが かわり、ひかりが きえる',
    svg: `${sky()}${senko(140, 90, 1.3)}<circle cx="140" cy="98" r="7" style="fill:#a4462a"/>${[0, 1, 2].map(i => `<path d="M${124 + i * 16} ${110 + i * 6}v20" style="stroke:#f2c230;stroke-width:1.5"/>`).join('')}<text class="tx" x="240" y="100" text-anchor="middle" style="fill:#ffffff">ちりぎく</text>`,
  };
  F['fwk-east-west'] = {
    alt: 'かんとうの「ながてぼたん」は かみで かやくを つつむ。かんさいの「すぼてぼたん」は わらの さきに かやくを つける',
    svg: `<path d="M80 30L90 150" style="stroke:#d47ca0;stroke-width:6"/><circle cx="91" cy="156" r="6" style="fill:#555"/>${T(85, 186, 'ながて（かみ）', 'tx-s')}<path d="M230 170L240 50" style="stroke:#c9a06a;stroke-width:4"/><circle cx="240" cy="46" r="7" style="fill:#555"/>${T(235, 190, 'すぼて（わら）', 'tx-s')}`,
  };
  F['fwk-look'] = {
    alt: 'みてみよう。おとなと せんこうはなびを して、4つの すがたを さがす',
    svg: `${sky()}${senko(110, 80, 1.3)}${Array.from({ length: 8 }, (_, i) => { const a = i * 0.8; return `<path d="M110 88l${26 * Math.cos(a)} ${26 * Math.sin(a)}" style="stroke:#f2c230;stroke-width:1.5"/>`; }).join('')}<text class="tx-s" x="230" y="100" text-anchor="middle" style="fill:#ffffff">おとなと いっしょに</text>`,
  };

  // ---------- れきし ----------
  F['fireworks-history'] = {
    alt: 'えどじだい、りょうごくの すみだがわで はなびが うちあげられた。かぎやと たまやが うけもった',
    svg: `${sky()}<path d="M0 160Q160 150 320 160V200H0Z" style="fill:#3e5a8a"/><path d="M60 150Q160 110 260 150" style="fill:none;stroke:#8a6a4a;stroke-width:8"/>${burst(90, 60, 34)}${burst(230, 64, 30)}<text class="tx-s" x="90" y="120" text-anchor="middle" style="fill:#ffffff">たまや</text><text class="tx-s" x="230" y="120" text-anchor="middle" style="fill:#ffffff">かぎや</text>`,
  };
  F['fwh-1613'] = {
    alt: '1613ねん、すんぷじょうで ちゅうごく（みん）の ひとが はなびを あげ、とくがわ いえやすが みた',
    svg: `${sky()}<path d="M200 170V120L240 100L280 120V170Z" style="fill:#e8e0d0"/><path d="M190 120L240 90L290 120" style="fill:none;stroke:#5b6770;stroke-width:6"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${90 + (i - 2.5) * 10} 150l${(i - 2.5) * 6} -40" style="stroke:#f2c230;stroke-width:2"/>`).join('')}<text class="tx-s" x="90" y="186" text-anchor="middle" style="fill:#ffffff">1613ねん</text>`,
  };
  F['fwh-1733'] = {
    alt: '1733ねん 5がつ 28にち、かぎやが りょうごくで おおはなびを あげた。えどの うちあげはなびの はじまりと される',
    svg: `${sky()}${burst(160, 80, 60)}<text class="tx" x="160" y="180" text-anchor="middle" style="fill:#ffffff">1733ねん りょうごく</text>`,
  };
  F['fwh-tamaya'] = {
    alt: '1810ねんに たまやが はじまった。りょうごくばしの かみてを たまや、しもてを かぎやが うけもった',
    svg: `<path d="M20 120H300" style="stroke:#6a98bd;stroke-width:40"/><path d="M160 60V180" style="stroke:#8a6a4a;stroke-width:12"/>${T(80, 60, 'たまや（かみて）', 'tx-s')}${T(240, 60, 'かぎや（しもて）', 'tx-s')}${A('M290 120H240')}${sub('りょうごくばし', 192)}`,
  };
  F['fwh-look'] = {
    alt: 'みてみよう。はなびの ときに「たまやー」「かぎやー」と こえを かけて みる',
    svg: `${sky()}${burst(100, 70, 40)}${face(230, 120, 1.4, { mouth: 'open' })}<text class="tx-s" x="230" y="70" text-anchor="middle" style="fill:#ffffff">たまやー！</text>`,
  };
})();
