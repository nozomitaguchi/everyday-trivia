// あめと ゆき（あまつぶの かたち rds-・なかや うきちろう rnk-）の絵。部品は figures-kit2.js。（ほかは figures-rain-snow.js など）
// 色の約束：あまつぶ＝みずいろ、ゆき＝しろと うすい あお、くうきの ちから＝はいいろの やじるし。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, bar, ok, ng, drop } = window.AHA_KIT2;
  const WATER = '#8fc6e0', WATERD = '#4f8fb8', SNOW = '#e8f2f8', SNOWD = '#8ab4d0', CREAM = '#f4efe2', NIGHT = '#2f3e5a';
  const ball = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${WATER};stroke:${WATERD};stroke-width:2"/>`;
  const bun = (x, y, w, h) => `<path d="M${x - w / 2} ${y + h / 2}Q${x - w / 2} ${y - h / 2} ${x} ${y - h / 2}Q${x + w / 2} ${y - h / 2} ${x + w / 2} ${y + h / 2}Z" style="fill:${WATER};stroke:${WATERD};stroke-width:2"/>`;
  const chute = (x, y, w, h) => `<path d="M${x - w / 2} ${y + h / 2}Q${x - w / 2} ${y - h / 2} ${x} ${y - h / 2}Q${x + w / 2} ${y - h / 2} ${x + w / 2} ${y + h / 2}Q${x} ${y} ${x - w / 2} ${y + h / 2}Z" style="fill:${WATER};stroke:${WATERD};stroke-width:2"/>`;
  const flake = (x, y, r = 20, col = SNOWD) => [0, 60, 120].map(a => `<path d="M${x} ${y - r}V${y + r}" transform="rotate(${a} ${x} ${y})" style="stroke:${col};stroke-width:3"/>`).join('') + [0, 60, 120, 180, 240, 300].map(a => `<path d="M${x} ${y - r * 0.6}l-5 -6M${x} ${y - r * 0.6}l5 -6" transform="rotate(${a} ${x} ${y})" style="stroke:${col};stroke-width:2;fill:none"/>`).join('');

  // ---------- あまつぶの かたち ----------
  F['rain-drop-shape'] = {
    alt: 'あまつぶは なみだの かたちでは ない。ちいさい つぶは まるく、おおきい つぶは したが ひらたい おまんじゅうの かたち',
    svg: `${drop(70, 96, 4, WATER)}${ng(70, 50, 12)}${T(70, 150, 'なみだがた', 'tx-s')}${ball(160, 96, 16)}${T(160, 150, 'ちいさい：まる', 'tx-s')}${bun(260, 100, 54, 34)}${T(260, 150, 'おおきい：まんじゅう', 'tx-s')}${sub('あまつぶの ほんとうの かたち', 192)}`,
  };
  F['rds-size'] = {
    alt: 'ふつうの あめの つぶは ちょっけい やく 2ミリ。なつの にゅうどうぐもの おおつぶの あめは やく 5ミリ',
    svg: `${ball(100, 96, 10)}${T(100, 150, 'ふつう：2ミリ', 'tx-s')}${bun(230, 96, 40, 26)}${T(230, 150, 'おおつぶ：5ミリ', 'tx-s')}${sub('あまつぶの おおきさ', 192)}`,
  };
  F['rds-speed'] = {
    alt: 'ふつうの あめは 1びょうに やく 7メートル、おおつぶの あめは 1びょうに やく 10メートルの はやさで おちる',
    svg: `${bar(110, 60, 7 * 13, 26, WATER, 'ふつう', '7メートル')}${bar(110, 110, 10 * 13, 26, WATERD, 'おおつぶ', '10メートル')}${sub('1びょうに おちる ながさ', 192)}`,
  };
  F['rds-forces'] = {
    alt: 'みずの ひょうめんは まるく なろうと ひっぱる。おちる はやさが ますと、したから くうきに おされて ひらたく なる',
    svg: `${bun(160, 90, 90, 56)}${A('M120 72L140 82')}${A('M200 72L180 82')}${T(160, 40, 'まるく なろうと ひっぱる', 'tx-s')}${A('M130 160V124')}${A('M160 160V124')}${A('M190 160V124')}${T(250, 160, 'くうきが おす', 'tx-s')}`,
  };
  F['rds-break'] = {
    alt: 'もっと おおきく なると、したが くぼんで パラシュートの ように なり、ちいさい つぶに わかれる',
    svg: `${bun(60, 100, 40, 26)}${A('M88 100H112')}${chute(150, 100, 60, 44)}${A('M186 100H210')}${ball(240, 90, 8)}${ball(262, 108, 6)}${ball(280, 88, 7)}${ball(250, 118, 5)}${sub('おおきすぎると わかれる', 192)}`,
  };
  F['rds-look'] = {
    alt: 'みてみよう。まどに ついた あめの つぶや、はっぱの うえの つぶの かたちを よく みる',
    svg: `<rect x="40" y="30" width="140" height="130" rx="6" style="fill:#e6f2f8;stroke:#9ab;stroke-width:3"/>${ball(80, 70, 6)}${ball(120, 100, 8)}${ball(150, 60, 5)}${kid(250, 90, 0.9)}${sub('つぶを よく みよう', 192)}`,
  };

  // ---------- なかや うきちろう ----------
  F['snow-nakaya'] = {
    alt: 'なかや うきちろうは、ゆきの けっしょうを くわしく しらべ、1936ねんに せかいで はじめて じんこうの ゆきを つくった',
    svg: `${adult(80, 50, 1.1)}${flake(220, 90, 40)}${sub('ゆきを しらべた なかや うきちろう', 192)}`,
  };
  F['rnk-photo'] = {
    alt: 'とかちだけで ゆきの けっしょうの しゃしんを 3000まいいじょう とった',
    svg: `${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${40 + (i % 3) * 84}" y="${36 + Math.floor(i / 3) * 70}" width="70" height="58" rx="4" style="fill:${NIGHT}"/>${flake(75 + (i % 3) * 84, 65 + Math.floor(i / 3) * 70, 18, '#ffffff')}`).join('')}${sub('しゃしん 3000まい いじょう', 192)}`,
  };
  F['rnk-lab'] = {
    alt: '1936ねん 1がつ、ほっかいどうだいがくに いつも さむい へや（じょうじ ていおん けんきゅうしつ）が できた',
    svg: `<rect x="60" y="50" width="200" height="110" rx="6" style="fill:${SNOW};stroke:${SNOWD};stroke-width:3"/>${flake(110, 90, 16)}${flake(210, 110, 14)}${adult(160, 70, 0.7)}${sub('さむい けんきゅうしつ', 192)}`,
  };
  F['rnk-rabbit'] = {
    alt: '1936ねん 3がつ、うさぎの けの さきに ゆきの けっしょうを つくる ことに せいこうした',
    svg: `<path d="M160 180V40" style="stroke:#d8cfc0;stroke-width:4"/><path d="M160 40q-6 -10 0 -20" style="stroke:#d8cfc0;stroke-width:4;fill:none"/>${flake(160, 60, 30)}${T(250, 120, 'うさぎの け', 'tx-s')}${A('M226 120H170')}${sub('1936ねん じんこうの ゆき', 192)}`,
  };
  F['rnk-diagram'] = {
    alt: 'ナカヤ・ダイヤグラム：きおんと しつどで、どんな かたちの けっしょうが できるかが わかる',
    svg: `<path d="M50 160H290M50 160V30" style="stroke:#666;stroke-width:2"/>${T(170, 182, 'きおん', 'tx-s')}${T(36, 96, 'しつど', 'tx-s', 'middle')}${flake(100, 120, 14)}<rect x="170" y="110" width="20" height="20" style="fill:none;stroke:${SNOWD};stroke-width:3"/>${flake(240, 60, 18)}<path d="M120 60h20v30h-20z" style="fill:none;stroke:${SNOWD};stroke-width:3"/>`,
  };
  F['rnk-letter'] = {
    alt: '「ゆきは てんから おくられた てがみで ある」。けっしょうの かたちから、そらの うえの ようすが わかる',
    svg: `<rect x="70" y="60" width="180" height="100" rx="4" style="fill:${CREAM};stroke:#a89c86;stroke-width:2"/><path d="M70 60L160 120L250 60" style="fill:none;stroke:#a89c86;stroke-width:2"/>${flake(160, 40, 22)}${sub('てんから おくられた てがみ', 192)}`,
  };
  F['rnk-look'] = {
    alt: 'みてみよう。ゆきの ひに、くろい ぬのや てぶくろに ゆきを うけて、ルーペで けっしょうを みる',
    svg: `<rect x="50" y="80" width="140" height="80" rx="6" style="fill:${NIGHT}"/>${flake(90, 120, 12, '#ffffff')}${flake(150, 110, 10, '#ffffff')}<circle cx="230" cy="70" r="26" style="fill:none;stroke:#555;stroke-width:5"/><path d="M248 88L280 120" style="stroke:#555;stroke-width:8"/>${sub('くろい ぬので うけよう', 192)}`,
  };
})();
