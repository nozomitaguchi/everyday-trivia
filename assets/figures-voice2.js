// こえ（れきし：こえを のこす vrh-）の絵。部品は figures-kit2.js。
// 色の約束：おとの なみ＝あか、すす＝くろ、すずはく＝ぎんいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, say } = window.AHA_KIT2;
  const FOIL = '#c9ced4', SOOT = '#333', BRASS = '#c9a24a';
  const wave = (x, y, w, amp = 10, col = C.red) => `<path d="M${x} ${y}${Array.from({ length: Math.floor(w / 10) }, (_, i) => `q5 ${i % 2 ? amp : -amp} 10 0`).join('')}" style="fill:none;stroke:${col};stroke-width:2.5"/>`;
  // ラッパと まわる つつ（ちくおんき）
  const phono = (x, y, s = 1, col = FOIL) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="10" width="140" height="14" rx="3" style="fill:${C.brown}"/><rect x="-50" y="-24" width="100" height="34" rx="16" style="fill:${col};stroke:#8a96a0;stroke-width:1.5"/>
      ${[-36, -24, -12, 0, 12, 24, 36].map(d => `<path d="M${d} -22V8" style="stroke:#9aa5a9;stroke-width:1"/>`).join('')}<path d="M50 -6H74" style="stroke:#555;stroke-width:3"/><path d="M74 -6V14" style="stroke:#555;stroke-width:3"/>
      <path d="M-10 -24L-20 -54L-50 -74L-40 -46Z" style="fill:${BRASS}"/></g>`;

  F['voice-history'] = {
    alt: 'こえを のこす れきし。1860ねん すすの かみに なみを かく、1877ねん エジソンの ちくおんき、1878ねん にほんで はじめて ろくおん',
    svg: `<path d="M20 140H300" class="ln"/>${[[60, '1860'], [160, '1877'], [260, '1878']].map(([x, y]) => `<circle cx="${x}" cy="140" r="6" class="coal"/>${T(x, 170, y + 'ねん', 'tx-s')}`).join('')}
      <rect x="30" y="70" width="60" height="40" style="fill:${SOOT}"/>${wave(36, 90, 48, 6, '#fff')}${phono(160, 100, 0.5)}${phono(260, 100, 0.5)}`,
  };
  F['vrh-soot'] = {
    alt: '1860ねんごろ、フランスの スコットさんは、すすを ぬった かみに、こえの ふるえを なみの せんで かいた',
    svg: `<rect x="40" y="60" width="240" height="80" rx="4" style="fill:${SOOT}"/>${wave(50, 100, 220, 14, '#fff')}${sub('すすの かみに かいた こえの なみ', 176)}`,
  };
  F['vrh-noplay'] = {
    alt: 'スコットさんの きかいは、こえを めで みる ための もので、おとに もどして きく ことは できなかった',
    svg: `<rect x="40" y="60" width="120" height="70" rx="4" style="fill:${SOOT}"/>${wave(48, 95, 104, 10, '#fff')}${face(240, 90, 1.6)}<path d="M268 70q14 20 0 40" style="fill:none;stroke:${C.gray};stroke-width:3"/>${T(240, 160, 'きこえない', 'tx-s')}`,
  };
  F['vrh-2008'] = {
    alt: '2008ねん、いまの きかいで その なみを おとに もどすと、1860ねん 4がつ 9かに うたった フランスの うた「月の ひかりに」が きこえた',
    svg: `<rect x="30" y="60" width="120" height="70" rx="4" style="fill:${SOOT}"/>${wave(38, 95, 104, 10, '#fff')}${A('M160 95H200')}<rect x="210" y="60" width="80" height="60" rx="8" style="fill:#555"/><circle cx="250" cy="90" r="18" style="fill:#888"/>${T(160, 170, '2008ねんに はじめて きこえた', 'tx-s')}`,
  };
  F['vrh-edison'] = {
    alt: '1877ねん、エジソンさんは すずはくを まいた つつを てで まわし、はりで こえの ふるえを きざむ ちくおんきを つくった',
    svg: `${phono(160, 110, 1.3)}${T(160, 180, 'すずはくの つつを てで まわす', 'tx-s')}`,
  };
  F['vrh-lamb'] = {
    alt: 'エジソンさんは「メリーさんの ひつじ」を ふきこんだ。きかいが しゃべって、みた ひとは おどろいた',
    svg: `${adult(70, 50, 0.95)}${phono(220, 120, 0.9)}${say(170, 20, 130, 40, 'メリーさんの…', 220, 66)}`,
  };
  F['vrh-tokyo'] = {
    alt: '1878ねん 11がつ、とうきょうだいがくで ユーイングさんが にほんで はじめて こえを ろくおんして ならした',
    svg: `${adult(80, 50, 0.95)}${phono(220, 120, 0.9)}${T(80, 186, 'ユーイング', 'tx-s')}${T(220, 186, '1878ねん とうきょう', 'tx-s')}`,
  };
  F['vrh-newspaper'] = {
    alt: 'しんぶんしゃの しゃちょうは「こんな きかいが できると しんぶんやは こまる」と ふきこんだ',
    svg: `${phono(90, 120, 0.9)}<rect x="190" y="50" width="100" height="110" rx="3" style="fill:#fff;stroke:${C.gray}"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M200 ${70 + i * 14}H280" style="stroke:#ccc;stroke-width:4"/>`).join('')}${T(160, 30, 'しんぶんやは こまる', 'tx-s')}`,
  };
  F['vrh-museum'] = {
    alt: 'その ちくおんき「そげんき」は じゅうようぶんかざいに なり、こくりつ かがく はくぶつかんに ある',
    svg: `<path d="M40 70L160 30L280 70Z" style="fill:${C.gray}"/><rect x="50" y="70" width="220" height="100" style="fill:#f5f1ea;stroke:${C.gray}"/>${phono(160, 130, 0.7)}${T(160, 190, 'そげんき', 'tx-s')}`,
  };
  F['vrh-look'] = {
    alt: 'みてみよう。スマホで じぶんの こえを ろくおんして きく。むかしの ひとが はじめて じぶんの こえを きいた ときを そうぞう する',
    svg: `<rect x="60" y="40" width="70" height="120" rx="10" style="fill:#333"/><circle cx="95" cy="100" r="16" style="fill:${C.red}"/>${kid(230, 70, 1.2, { mouth: 'o' })}${sub('じぶんの こえ、どう きこえる？', 190)}`,
  };
})();
