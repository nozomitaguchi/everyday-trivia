// バス（きほん bsb-・ひくい ゆか bsn-・すいそ bsf-・れきし bsh-）の絵。部品は figures-kit2.js。（プシューは figures-town6.js の bus-air-brake）
// 色の約束：バス＝あお、すいそ＝みずいろ、でんき＝きいろ、みず＝あお。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, bar, ok, drop } = window.AHA_KIT2;
  const BLUE = '#3f8fc9', GLASS = '#d6ecf5', H2 = '#8fd0e8', ELEC = '#e5b844', ROAD = '#c8c0b0';
  const wheel = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#333"/><circle cx="${x}" cy="${y}" r="${r * 0.4}" style="fill:#999"/>`;
  // よこむきの バス（みぎが まえ）
  const bus = (x, y, s = 1, col = BLUE) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="-46" width="180" height="70" rx="12" style="fill:${col}"/><rect x="-80" y="-38" width="120" height="26" rx="4" style="fill:${GLASS}"/><rect x="52" y="-38" width="28" height="56" rx="3" style="fill:${GLASS};stroke:#ffffff"/>${wheel(-56, 24)}${wheel(56, 24)}</g>`;
  const road = (y = 160) => `<rect x="0" y="${y}" width="320" height="8" style="fill:${ROAD}"/>`;
  const people = (x, y, n, dx = 16, s = 0.35) => Array.from({ length: n }, (_, i) => kid(x + i * dx, y, s)).join('');

  // ---------- きほん ----------
  F['bus-basics'] = {
    alt: 'バスは、たくさんの ひとを いっしょに のせて はしる おおきな くるま',
    svg: `${road(160)}${bus(160, 120, 1.2)}${people(80, 84, 6, 18, 0.28)}${sub('たくさん のせて はしる', 192)}`,
  };
  F['bsb-count'] = {
    alt: 'とうきょうとの とえいバスは 1436だい ある。1だいに のれる ひとは へいきんで 76.2にん',
    svg: `${bus(100, 90, 0.8)}${T(100, 150, 'とえいバス 1436だい', 'tx-s')}${chip(250, 84, '76にん', '#e6eef0', 40)}${T(250, 150, '1だいの ていいん', 'tx-s')}${sub('とうきょうの れい', 192)}`,
  };
  F['bsb-nonstep'] = {
    alt: 'とえいバスは、2012ねんどの おわりまでに ぜんぶ ノンステップバスに なった',
    svg: `${road(160)}${bus(160, 126, 1.1)}${T(160, 40, 'ぜんぶ ノンステップ', 'tx')}${sub('のりやすい バス', 192)}`,
  };
  F['bsb-fc'] = {
    alt: 'とえいバスには、すいその ちからで はしる ねんりょうでんちバスが 87だい ある',
    svg: `${road(160)}${bus(140, 120, 1, '#5fa8d9')}<text x="140" y="132" text-anchor="middle" class="tx-s" style="fill:#ffffff">すいそ</text>${chip(270, 80, '87だい', H2, 34)}${sub('ねんりょうでんちバス', 192)}`,
  };
  F['bsb-look'] = {
    alt: 'みてみよう。バスに のったら、なんにん くらい のって いるか かぞえて みる',
    svg: `${bus(130, 100, 1)}${kid(270, 90, 0.9)}${sub('なんにん のって いるかな', 192)}`,
  };

  // ---------- ひくい ゆか ----------
  const sideStep = (x, y, h, steps) => `<path d="M${x} ${y}H${x + 60}V${y - h}H${x + 140}" style="fill:none;stroke:#555;stroke-width:3"/>${steps}`;
  F['bus-nonstep'] = {
    alt: 'ノンステップバスは、ゆかが じめんから やく 30センチと ひくく、のりぐちに だんが ない',
    svg: `${road(160)}<rect x="60" y="70" width="200" height="90" rx="8" style="fill:${BLUE};opacity:.25"/><rect x="60" y="130" width="200" height="8" style="fill:${BLUE}"/><path d="M40 160V130" style="stroke:#555;stroke-width:2"/>${T(36, 150, 'やく30センチ', 'tx-s', 'end')}${kid(120, 96, 0.6)}${sub('だんが ない', 192)}`,
  };
  F['bsn-compare'] = {
    alt: 'ゆかの たかさ：ノンステップバスは やく 30センチ、ワンステップバスは やく 55センチ',
    svg: `${bar(140, 120 - 30 * 1.6, 50, 30 * 1.6, BLUE)}${bar(220, 120 - 55 * 1.6, 50, 55 * 1.6, '#9bb7cc')}<path d="M110 120H300" style="stroke:#888;stroke-width:2"/>${T(165, 140, 'ノンステップ', 'tx-s')}${T(165, 158, 'やく30センチ', 'tx-s')}${T(245, 140, 'ワンステップ', 'tx-s')}${T(245, 158, 'やく55センチ', 'tx-s')}${sub('ゆかの たかさ', 192)}`,
  };
  F['bsn-kneel'] = {
    alt: 'バスていで とまると、しゃたいを やく 5センチ さげる ことが できる',
    svg: `${road(166)}${bus(160, 120, 1.1)}<path d="M285 76V102" style="stroke:${C.red};stroke-width:3"/>${A('M285 94V106')}${T(285, 64, '5センチ', 'tx-s')}${sub('とまると さがる', 192)}`,
  };
  F['bsn-slope'] = {
    alt: 'なかの ドアには、くるまいすで のる ための スロープの いたが ある',
    svg: `${road(160)}<rect x="40" y="60" width="140" height="80" rx="8" style="fill:${BLUE}"/><rect x="120" y="70" width="40" height="70" style="fill:${GLASS}"/><path d="M140 140L220 160" style="stroke:#888;stroke-width:6"/><g transform="translate(250 130)"><circle cx="0" cy="18" r="14" style="fill:none;stroke:#555;stroke-width:4"/><rect x="-6" y="-30" width="14" height="36" rx="6" style="fill:${C.shirt}"/><circle cx="0" cy="-40" r="10" style="fill:${C.skin}"/></g>${sub('スロープの いた', 192)}`,
  };
  F['bsn-look'] = {
    alt: 'みてみよう。バスに のる とき、ゆかに だんが あるか みてみる',
    svg: `${road(160)}<rect x="60" y="70" width="140" height="90" rx="8" style="fill:${BLUE}"/><rect x="120" y="80" width="44" height="72" style="fill:${GLASS}"/>${kid(250, 100, 0.9)}${sub('のりぐちを みてみよう', 192)}`,
  };

  // ---------- すいそ ----------
  F['bus-fuel-cell'] = {
    alt: 'ねんりょうでんちバスは、すいそと くうきの なかの さんそから でんきを つくって、モーターで はしる',
    svg: `${chip(50, 70, 'すいそ', H2, 30)}${chip(50, 140, 'さんそ', '#e6eef0', 30)}${A('M82 76L120 100')}${A('M82 134L120 110')}${chip(160, 105, 'でんき', ELEC, 34)}${A('M196 105H222')}${chip(262, 105, 'モーター', '#e6eef0', 36)}${sub('でんきを つくって はしる', 192)}`,
  };
  F['bsf-water'] = {
    alt: 'でるのは みずだけ。にさんかたんそや からだに わるい ものを ださない',
    svg: `${bus(130, 100, 0.9)}${drop(230, 130, 1.6)}${drop(252, 140, 1.3)}${drop(272, 132, 1.5)}${T(250, 80, 'みずだけ', 'tx')}${sub('けむりを ださない', 192)}`,
  };
  F['bsf-quiet'] = {
    alt: 'エンジンが ないので しずかで、ゆれも すくない',
    svg: `${bus(140, 100, 1)}<path d="M260 70q10 30 0 60" style="fill:none;stroke:#bbb;stroke-width:3"/>${T(290, 104, 'しー', 'tx-s')}${sub('しずかに はしる', 192)}`,
  };
  F['bsf-power'] = {
    alt: 'ていでんの ときは、バスの でんきを ひなんじょで つかえる',
    svg: `${bus(100, 110, 0.8)}<path d="M170 110H220" style="stroke:#555;stroke-width:4"/><path d="M234 90L224 110H236L226 130" style="fill:none;stroke:${ELEC};stroke-width:4"/><path d="M250 140V90L280 70L310 90V140Z" style="fill:#e8e2d6"/>${T(280, 160, 'ひなんじょ', 'tx-s')}${sub('でんきを わけて あげる', 192)}`,
  };
  F['bsf-look'] = {
    alt: 'みてみよう。バスていで、バスの おとを きいて みる。しずかな バスは あるかな',
    svg: `${bus(130, 100, 1, '#5fa8d9')}${kid(270, 90, 0.9)}<path d="M244 70q-8 10 0 20" style="fill:none;stroke:#bbb;stroke-width:3"/>${sub('おとを きいて みよう', 192)}`,
  };

  // ---------- れきし ----------
  const oldcar = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="-20" width="90" height="26" rx="4" style="fill:#7a5a3a"/><path d="M-44 -20V-40M30 -20V-40" style="stroke:#555;stroke-width:3"/>${wheel(-32, 12, 13)}${wheel(26, 12, 13)}</g>`;
  F['bus-history'] = {
    alt: '1903ねん 9がつ 20にち、きょうとで にほんで はじめての バスが はしった。6にんのり だった',
    svg: `${road(160)}${oldcar(150, 134, 1.4)}${people(108, 98, 6, 14, 0.28)}${T(160, 40, '1903ねん きょうと', 'tx')}${sub('6にんのりの バス', 192)}`,
  };
  F['bsh-busday'] = {
    alt: '9がつ 20にちは「バスの ひ」。1987ねんに きまった',
    svg: `<rect x="110" y="40" width="100" height="110" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="110" y="40" width="100" height="26" rx="8" style="fill:${BLUE}"/>${T(160, 60, '9がつ', 'tx-s')}${T(160, 120, '20', 'tx')}${sub('バスの ひ', 192)}`,
  };
  F['bsh-1924'] = {
    alt: '1923ねんの かんとうだいしんさいで しでんが もえ、1924ねん とうきょうで しえいの バスが はしりはじめた',
    svg: `${chip(80, 90, 'しんさい', '#f2c2b8', 40)}${A('M124 90H180')}${oldcar(236, 100, 1)}${T(80, 150, '1923ねん', 'tx-s')}${T(236, 150, '1924ねん バス', 'tx-s')}${sub('でんしゃの かわりに', 192)}`,
  };
  F['bsh-entaro'] = {
    alt: 'トラックの だいに はこを のせて 11にんのりに した。「えんたろう」と よばれた',
    svg: `${road(160)}${oldcar(160, 134, 1.6)}<path d="M90 70H220V104H90Z" style="fill:none;stroke:#7a5a3a;stroke-width:3"/><path d="M110 70V104M130 70V104M150 70V104M170 70V104M190 70V104" style="stroke:#7a5a3a;stroke-width:2"/>${T(160, 50, 'えんたろう 11にんのり', 'tx-s')}`,
  };
  F['bsh-look'] = {
    alt: 'みてみよう。9がつ 20にちの「バスの ひ」に、バスに のって みる',
    svg: `${bus(130, 100, 1)}${kid(270, 90, 0.9)}${sub('バスの ひに のって みよう', 192)}`,
  };
})();
