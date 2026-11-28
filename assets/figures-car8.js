// くるま (8): かぎで かけなかった じだい・1949ねんの かぎ・キーレス、えいごで つうじない くるまの ことば。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, car, kid, q, ok, ng } = window.AHA_CAR;
  const timeline = window.AHA_TIMELINE;

  // かぎあな（まるい だいと くろい あな）
  const keyhole = (x, y, r = 30, rot = 0, key = true) => `<g transform="translate(${x} ${y})">
    <circle class="gray" r="${r}"/><circle class="ln thin" r="${r}"/>
    <g transform="rotate(${rot})"><rect class="coal" x="-3.5" y="${-r * 0.7}" width="7" height="${r * 1.4}" rx="3"/>
    ${key ? `<rect class="yellow" x="-5" y="${-r - 18}" width="10" height="22" rx="2"/><circle class="yellow" cx="0" cy="${-r - 26}" r="10"/><circle class="ln thin" cx="0" cy="${-r - 26}" r="10"/>` : ''}</g></g>`;
  // ハンドル（まえから みた）
  const wheel = (x, y, r = 46, cls = 'coal') => `<g transform="translate(${x} ${y})">
    <circle r="${r}" style="fill:none;stroke-width:9" class="ln"/>
    <circle class="gray" r="${r * 0.3}"/><circle class="ln thin" r="${r * 0.3}"/>
    <path class="ln" style="stroke-width:6" d="M${-r} 0H${-r * 0.3}M${r * 0.3} 0H${r}M0 ${r * 0.3}V${r}"/></g>`;
  const lock = (x, y, s = 1, cls = 'red') => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="ln" style="stroke-width:4" d="M-9 0v-8a9 9 0 0 1 18 0v8"/>
    <rect class="${cls}" x="-13" y="0" width="26" height="20" rx="3"/><circle class="white" cx="0" cy="9" r="3"/></g>`;
  const battery = (x, y, lvl = 1, cls = 'green') => `<g transform="translate(${x} ${y})">
    <rect class="white" x="-26" y="-16" width="52" height="32" rx="4"/><rect class="ln thin" x="-26" y="-16" width="52" height="32" rx="4"/>
    <rect class="coal" x="26" y="-6" width="5" height="12" rx="1"/>
    <rect class="${cls}" x="-22" y="-12" width="${44 * lvl}" height="24" rx="2"/></g>`;
  const btn = (x, y, r = 22, cls = 'white') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r * 0.7}"/>`;

  F['car-key-time-limit'] = {
    alt: 'スターターを まわして よい ながさは くるまで ちがう。ヤリスは 30びょう まで、アクティ・トラックは バッテリーあがりを ふせぐため 15びょう まで',
    box: '0 0 320 200',
    svg: `
      ${T(80, 26, 'ヤリス', 'tx')}${T(240, 26, 'けいトラック', 'tx')}
      <circle class="white" cx="80" cy="92" r="40"/><circle class="ln" cx="80" cy="92" r="40"/>
      <path class="orange" d="M80 92V52A40 40 0 0 1 80 132Z" opacity=".8"/>
      <circle class="white" cx="240" cy="92" r="40"/><circle class="ln" cx="240" cy="92" r="40"/>
      <path class="orange" d="M240 92V52A40 40 0 0 1 280 92Z" opacity=".8"/>
      <path class="ln thin" d="M80 92V58M240 92V58"/>
      ${T(80, 156, '30びょう まで', 'tx-b')}${T(240, 156, '15びょう まで', 'tx-b')}
      ${battery(240, 182, 0.25, 'red')}
      ${T(150, 186, 'でんきが へる →', 'tx-s', 'end')}`,
  };

  F['car-key-before-button'] = {
    alt: 'キーで かける まえは、ゆかの ボタンや けいきばんの ボタン、ペダルを ふみこむ やりかたで スターターを まわして いた',
    box: '0 0 320 200',
    svg: `
      ${T(160, 24, 'キーで かける まえ', 'tx')}
      <rect class="pale" x="20" y="46" width="130" height="62" rx="8"/><rect class="ln thin" x="20" y="46" width="130" height="62" rx="8"/>
      <circle class="white" cx="54" cy="76" r="16"/><circle class="ln thin" cx="54" cy="76" r="16"/>
      ${btn(112, 78, 12, 'red')}
      ${T(85, 128, 'けいきばんの ボタン', 'tx-s')}
      <path class="gray" d="M176 160h120v14H176Z"/><path class="ln thin" d="M176 160h120v14H176Z"/>
      ${btn(212, 152, 10, 'red')}
      <path class="ln" d="M262 100v40"/><rect class="yellow" x="250" y="136" width="24" height="16" rx="3"/><rect class="ln thin" x="250" y="136" width="24" height="16" rx="3"/>
      ${A('M262 108v22')}
      ${T(212, 194, 'ゆかの ボタン', 'tx-s')}${T(276, 194, 'ペダル', 'tx-s')}`,
  };

  F['car-key-1949'] = {
    alt: '1949ねん、クライスラーは ボタンを やめて、かぎを まわすと スターターが まわる ように した。ボタンだと こどもが うっかり かけられた',
    box: '0 0 320 210',
    svg: `
      ${T(80, 24, 'ボタン', 'tx')}${T(240, 24, '1949ねん〜 かぎ', 'tx')}
      ${btn(80, 90, 24, 'red')}
      ${kid(118, 150, 1)}
      <path class="ln thin" d="M110 120l-14-14"/>
      ${ng(46, 50, 12)}
      ${T(80, 180, 'だれでも おせる', 'tx-s')}${T(80, 196, 'こどもが うっかり', 'tx-s')}
      ${A('M140 96h30')}
      ${keyhole(240, 106, 30, 66)}
      ${ok(282, 52, 12)}
      ${T(240, 180, 'かぎを もつ ひと', 'tx-s')}${T(240, 196, 'だけが かけられる', 'tx-s')}`,
  };

  F['car-key-keyless'] = {
    alt: 'ポケットに かぎを いれた まま、ボタンを おすだけで エンジンが かかる くるまも ある',
    box: '0 0 320 200',
    svg: `
      <path class="blue" d="M40 60h70v90H40Z"/><path class="ln thin" d="M40 60h70v90H40Z"/>
      <rect class="white" x="54" y="76" width="28" height="18" rx="3"/><rect class="ln thin" x="54" y="76" width="28" height="18" rx="3"/>
      ${T(75, 172, 'ポケットの かぎ', 'tx-s')}
      <path class="ln thin s-soft" d="M124 90c10 6 10 18 0 24M136 82c16 10 16 30 0 40" style="stroke-width:2.5"/>
      ${btn(230, 100, 36)}
      ${T(230, 96, 'エンジン', 'tx-s')}${T(230, 112, 'スタート', 'tx-s')}
      ${A('M230 34v22')}
      ${T(230, 166, 'ボタンを ポチッ', 'tx')}`,
  };

  F['car-key-history-timeline'] = timeline([
    { y: '1912', t: 'でんきの スターター（キャデラック）', c: 'gray' },
    { y: '〜1949', t: 'ボタンや ペダルで かける', c: 'pale' },
    { y: '1949', t: 'かぎを まわして かける（クライスラー）', c: 'yellow' },
    { y: '1998', t: 'キーレスゴー（メルセデス・ベンツ）', c: 'blue' },
    { y: '2000', t: 'スマートキー（トヨタ・セルシオ）', c: 'green' },
    { y: '2003', t: 'ボタンで かける（トヨタ・プリウス）', c: 'green' },
  ], 'エンジンの かけかたの れきし。1912ねん でんきの スターター、1949ねん かぎで かける、1998ねん キーレスゴー、2000ねん スマートキー、2003ねん ボタンで かける');

  F['car-key-look-old'] = {
    alt: 'ふるい くるまの しゃしんや はくぶつかんで、うんてんせきの まわりに かぎあなが あるか、ボタンが あるかを さがす。さわらない',
    box: '0 0 320 200',
    svg: `
      <rect class="pale" x="20" y="40" width="280" height="100" rx="12"/><rect class="ln thin" x="20" y="40" width="280" height="100" rx="12"/>
      ${wheel(110, 100, 40)}
      <circle class="white" cx="200" cy="80" r="16"/><circle class="ln thin" cx="200" cy="80" r="16"/>
      ${keyhole(250, 112, 13, 0, false)}
      ${btn(200, 120, 9, 'red')}
      ${q(250, 66)}
      ${T(160, 172, 'かぎあな？ ボタン？ どこに ある？', 'tx')}
      ${T(160, 192, '（てんじの くるまには さわらない）', 'tx-s')}`,
  };

  F['car-w-wasei'] = {
    alt: 'バックミラーは えいごで リアビュー・ミラー、フロントガラスは ウインドシールド。にほんで つくった ことばは つうじない',
    box: '0 0 320 210',
    svg: `
      <path class="gray" d="M30 180V110q0-10 10-16l40-40h120l40 40q10 6 10 16v70Z"/><path class="ln thin" d="M30 180V110q0-10 10-16l40-40h120l40 40q10 6 10 16v70Z"/>
      <path class="glass" d="M84 62h112l30 34H54Z"/><path class="ln thin" d="M84 62h112l30 34H54Z"/>
      <rect class="white" x="122" y="66" width="36" height="10" rx="3"/><rect class="ln thin" x="122" y="66" width="36" height="10" rx="3"/>
      ${T(140, 26, 'バックミラー', 'tx')}${T(140, 44, '→ リアビュー・ミラー', 'tx-s')}
      <path class="ln thin" d="M140 48v16"/>
      ${T(140, 128, 'フロントガラス', 'tx')}${T(140, 146, '→ ウインドシールド', 'tx-s')}
      <path class="ln thin" d="M140 112v-24"/>
      ${T(290, 30, 'えいごでは', 'tx-s', 'end')}`,
  };

  F['car-w-klaxon'] = {
    alt: 'クラクションは けいてきの しょうひょう クラクソン から。かいしゃの なまえが さきか、けいてきの なまえが さきかは、はっきりしない',
    box: '0 0 320 200',
    svg: `
      <path class="yellow" d="M40 90l60-30v80l-60-30Z"/><path class="ln thin" d="M40 90l60-30v80l-60-30Z"/>
      <rect class="gray" x="20" y="88" width="22" height="24" rx="3"/>
      <path class="ln thin s-soft" d="M114 80c10 8 10 32 0 40M128 70c16 14 16 46 0 60" style="stroke-width:3"/>
      ${T(78, 168, 'クラクソン（1908ねん〜）', 'tx-s')}
      <rect class="white" x="180" y="40" width="120" height="40" rx="6"/><rect class="ln thin" x="180" y="40" width="120" height="40" rx="6"/>${T(240, 66, 'かいしゃの なまえ', 'tx-s')}
      <rect class="white" x="180" y="120" width="120" height="40" rx="6"/><rect class="ln thin" x="180" y="120" width="120" height="40" rx="6"/>${T(240, 146, 'けいてきの なまえ', 'tx-s')}
      <path class="arw" d="M228 84v32"/><path class="arw" d="M252 116v-32"/>
      ${q(296, 100)}
      ${T(240, 186, 'どっちが さき？', 'tx')}`,
  };

})();
