// ねむり（きほん slb-・れきし slh-）の絵。部品は figures-kit2.js。
// 色の約束：あさい ねむり＝うす あお、ふかい ねむり＝こい あお、レムすいみん＝むらさき、よる＝こん、ひる＝きいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, sun, moon, clock, bar, star } = window.AHA_KIT2;
  const LIGHT = '#b9d3e6', DEEP = '#3f5f8f', REM = '#8f83bf';
  // ねて いる こ（よこむき）
  const sleeper = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="6" width="130" height="22" rx="8" style="fill:#e8e0cc"/><rect x="-62" y="-6" width="34" height="18" rx="8" style="fill:#ffffff;stroke:#ccc"/>
      <rect x="-24" y="-8" width="92" height="22" rx="10" style="fill:${o.blanket || C.blue}"/>${face(-40, -10, 0.8, { eyes: 'closed', mouth: 'flat' })}</g>`;
  const zz = (x, y) => `${T(x, y, 'Z', 'tx-s')}${T(x + 12, y - 12, 'Z', 'tx-s')}`;
  // ねむりの なみ（よるの あいだの ふかさ）
  const hyp = (x0 = 30, y0 = 40, w = 260) => {
    const seg = [[0, 0], [0.04, 1], [0.1, 3], [0.2, 3], [0.24, 1], [0.27, 0], [0.3, 0], [0.33, 2], [0.4, 3], [0.46, 2], [0.5, 0], [0.55, 0], [0.6, 2], [0.68, 2], [0.72, 0], [0.79, 0], [0.84, 1], [0.9, 1], [0.93, 0], [1, 0]];
    const d = seg.map(([t, lv], i) => `${i ? 'L' : 'M'}${x0 + t * w} ${y0 + lv * 30}`).join('');
    const rem = [[0.27, 0.3], [0.5, 0.55], [0.72, 0.79], [0.93, 1]].map(([a, b]) => `<rect x="${x0 + a * w}" y="${y0 - 6}" width="${(b - a) * w}" height="12" rx="3" style="fill:${REM}"/>`).join('');
    return `<path d="${d}" style="fill:none;stroke:${DEEP};stroke-width:3"/>${rem}`;
  };

  // ---------- きほん ----------
  F['sleep-basics'] = {
    alt: 'ねむって いる あいだに、からだと のうが やすみ、からだが そだち、おぼえる ことも たすける',
    svg: `${sleeper(120, 110, 1.4)}${zz(210, 60)}${T(270, 100, 'やすむ', 'tx-s')}${T(270, 124, 'そだつ', 'tx-s')}${T(270, 148, 'おぼえる', 'tx-s')}`,
  };
  F['slb-hours'] = {
    alt: 'ひつような ねむりの じかん。3〜5さいは ひるねも いれて 10〜13じかん、6〜13さいは 9〜12じかん、14〜17さいは 8〜10じかん',
    svg: `${bar(110, 40, 13 * 12, 22, REM, '3〜5さい', '10〜13')}${bar(110, 86, 12 * 12, 22, C.blue, '6〜13さい', '9〜12')}${bar(110, 132, 10 * 12, 22, LIGHT, '14〜17さい', '8〜10')}${sub('ねる じかん（じかん）', 188)}`,
  };
  F['slb-stages'] = {
    alt: 'ねむりには、あさい ねむり、ふかい ねむり、ゆめを みる レムすいみんが ある',
    svg: `${[['あさい', LIGHT, 0], ['ふかい', DEEP, 1], ['レム', REM, 2]].map(([s, c, i]) => `<rect x="${30 + i * 92}" y="60" width="80" height="60" rx="12" style="fill:${c}"/>${T(70 + i * 92, 96, s, 'tx-s').replace('class="tx-s"', `class="tx-s" style="fill:${i ? '#fff' : '#333'}"`)}`).join('')}
      ${T(70, 146, 'うとうと', 'tx-s')}${T(162, 146, 'ぐっすり', 'tx-s')}${T(254, 146, 'ゆめ', 'tx-s')}`,
  };
  F['slb-cycle'] = {
    alt: 'あさい ねむり、ふかい ねむり、レムすいみんの ひとまわりは やく 90ぷん。よるの あいだに なんかいも くりかえす',
    svg: `${hyp(30, 40, 260)}${T(30, 34, 'あさい', 'tx-s', 'start')}${T(30, 150, 'ふかい', 'tx-s', 'start')}${sub('ひとまわり やく 90ぷん、なんかいも', 186)}`,
  };
  F['slb-deep'] = {
    alt: 'いちばん ふかい ねむりの とき、からだを そだてる ホルモンが でる',
    svg: `${sleeper(110, 80, 1.2, { blanket: DEEP })}${A('M150 120V150')}${kid(240, 70, 1.1)}${A('M200 150L220 130')}${sub('ふかい ねむりで そだつ ホルモン', 186)}`,
  };
  F['slb-rem'] = {
    alt: 'レムすいみんの ときに ゆめを みる。レムすいみんは まなぶ ことや おぼえる ことに だいじ',
    svg: `${sleeper(110, 110, 1.2, { blanket: REM })}<rect x="180" y="30" width="120" height="70" rx="20" style="fill:#fff;stroke:${REM};stroke-width:2"/>${star(214, 62, 10)}${T(260, 70, 'ゆめ', 'tx-s')}${sub('おぼえる ことに だいじ', 186)}`,
  };
  F['slb-short'] = {
    alt: 'ねむりが たりないと、ちゅういが つづかず、きげんが かわりやすく、まなぶ ことが むずかしく なる',
    svg: `${face(90, 100, 2.2, { mouth: 'flat' })}${T(220, 70, 'ぼんやり', 'tx-s')}${T(220, 100, 'いらいら', 'tx-s')}${T(220, 130, 'おぼえにくい', 'tx-s')}`,
  };
  F['slb-routine'] = {
    alt: 'まいにち おなじ じかんに ねる。ねる まえは はを みがき、えほんを よみ、1じかん まえには がめんを けす',
    svg: `${clock(60, 80, 30, 8, 0)}${T(60, 140, 'おなじ じかん', 'tx-s')}<rect x="130" y="56" width="60" height="44" rx="4" style="fill:${C.pale};stroke:${C.brown}"/>${T(160, 140, 'えほん', 'tx-s')}
      <rect x="230" y="50" width="50" height="70" rx="6" style="fill:#333"/><path d="M240 60L270 110M270 60L240 110" style="stroke:${C.red};stroke-width:4"/>${T(255, 140, 'がめんは けす', 'tx-s')}`,
  };
  F['slb-look'] = {
    alt: 'みてみよう。1しゅうかん、ねた じかんと おきた じかんを かいて、なんじかん ねたか かぞえる',
    svg: `${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${30 + i * 38}" y="${150 - (60 + (i % 3) * 14)}" width="28" height="${60 + (i % 3) * 14}" rx="4" style="fill:${REM};opacity:.8"/>`).join('')}<path d="M20 150H300" class="ln"/>${sub('まいにち なんじかん？', 186)}`,
  };

  // ---------- れきし ----------
  F['sleep-history'] = {
    alt: 'ねむりを しらべた れきし。1938ねん どうくつの じっけん、1953ねん レムすいみんの はっけん、2017ねん たいないどけいで ノーベルしょう',
    svg: `<path d="M20 120H300" class="ln"/>${[[60, '1938'], [160, '1953'], [260, '2017']].map(([x, y]) => `<circle cx="${x}" cy="120" r="6" class="coal"/>${T(x, 150, y + 'ねん', 'tx-s')}`).join('')}
      <path d="M30 100Q60 50 90 100Z" style="fill:#7a6a50"/>${face(160, 80, 0.9, { eyes: 'closed', mouth: 'flat' })}<circle cx="260" cy="82" r="20" style="fill:${C.yellow}"/>`,
  };
  F['slh-passive'] = {
    alt: 'むかしは、ねて いる あいだ のうは スイッチを きったように やすんで いると かんがえられて いた',
    svg: `${sleeper(110, 110, 1.3)}<rect x="210" y="50" width="60" height="80" rx="8" style="fill:${C.grayL};stroke:${C.gray}"/><rect x="230" y="96" width="20" height="24" rx="4" style="fill:${C.gray}"/>${T(240, 150, 'オフ？', 'tx-s')}`,
  };
  F['slh-cave'] = {
    alt: '1938ねん、クライトマンさんと リチャードソンさんは、ひの ひかりが とどかない どうくつで ひとつきほど くらした。なかは いつも やく 12ど',
    svg: `<path d="M10 180Q20 40 160 30Q300 40 310 180Z" style="fill:#7a6a50"/><path d="M60 180Q70 80 160 70Q250 80 260 180Z" style="fill:#3d342a"/>
      <rect x="100" y="140" width="50" height="14" rx="3" style="fill:#c9b48a"/><rect x="170" y="140" width="50" height="14" rx="3" style="fill:#c9b48a"/>${T(160, 110, 'やく 12ど', 'tx-s').replace('class="tx-s"', 'class="tx-s" style="fill:#fff"')}`,
  };
  F['slh-28'] = {
    alt: '1にちを 28じかんに する じっけん。わかい リチャードソンさんは なれたが、クライトマンさんは 24じかんの ままだった',
    svg: `${clock(80, 80, 34, 4, 0)}${T(80, 140, '28じかん？', 'tx-s')}${adult(200, 40, 0.8)}${adult(270, 40, 0.8, { shirt: C.blue })}${T(200, 176, 'なれた', 'tx-s')}${T(270, 176, '24じかん', 'tx-s')}`,
  };
  F['slh-armond'] = {
    alt: '1951ねん、アセリンスキーさんは 8さいの むすこ アーモンドさんに でんきょくを つけて、ねて いる あいだの めの うごきを きろくした',
    svg: `${sleeper(110, 110, 1.3)}${[-14, -6, 2].map(d => `<path d="M${58 + d} 88L${150 + d * 3} 40" style="stroke:${C.gray};stroke-width:1.5"/>`).join('')}<rect x="150" y="20" width="140" height="50" rx="6" style="fill:#fff;stroke:${C.gray}"/>
      <path d="M160 46l10 -10l10 20l10 -20l10 20l10 -10h70" style="fill:none;stroke:${C.red};stroke-width:2"/>${T(220, 90, '8さいの むすこ', 'tx-s')}`,
  };
  F['slh-rem'] = {
    alt: 'ねて いる とちゅうで、めが きょろきょろ すばやく うごく じかんが あった。その ときに おこすと、ゆめを おぼえて いる ことが おおかった',
    svg: `<ellipse cx="90" cy="90" rx="50" ry="26" style="fill:#fff;stroke:#333;stroke-width:2"/><circle cx="76" cy="90" r="12" class="coal"/>${A('M60 130H120')}${A('M120 140H60')}
      ${T(90, 170, 'すばやく うごく', 'tx-s')}<rect x="180" y="50" width="120" height="70" rx="20" style="fill:#fff;stroke:${REM};stroke-width:2"/>${star(214, 82, 10)}${T(260, 90, 'ゆめ！', 'tx-s')}`,
  };
  F['slh-1953'] = {
    alt: '1953ねん、ねむりの なかには「レムすいみん」が あると はっぴょうした。ねむって いる のうは はたらいて いた',
    svg: `<rect x="40" y="40" width="110" height="130" rx="4" style="fill:#f0e6d0;stroke:#a89060"/>${T(95, 80, 'サイエンス', 'tx-s')}${T(95, 120, '1953ねん', 'tx-b')}
      ${hyp(170, 70, 130)}${T(235, 170, 'のうは はたらく', 'tx-s')}`,
  };
  F['slh-clock'] = {
    alt: '2017ねん、からだの なかの やく 24じかんの リズムの しくみを しらべた 3にんが ノーベルしょうを うけた',
    svg: `${sun(70, 80, 22)}${moon(250, 80, 22)}${A('M110 80H210')}${A('M210 100Q160 140 110 100')}${T(160, 160, 'やく 24じかんの リズム', 'tx-s')}${T(160, 186, '2017ねん ノーベルしょう', 'tx-s')}`,
  };
  F['slh-look'] = {
    alt: 'みてみよう。ねて いる かぞくの まぶたが ぴくぴく うごいて いないか、おこさないように そっと みる',
    svg: `${sleeper(130, 110, 1.6)}<circle cx="66" cy="94" r="16" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(250, 60, 'まぶたが', 'tx-s')}${T(250, 82, 'ぴくぴく？', 'tx-s')}`,
  };
})();
