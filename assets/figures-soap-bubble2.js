// シャボンだま（きほん bbb-・れきし bbh-・ながもち bbl-）の絵。部品は figures-kit2.js。
// 色の約束：まく＝にじいろの ふち、みず＝みずいろ、せっけんの つぶ＝オレンジの あたまと はいいろの しっぽ、くうき＝しろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, sun, clock, ng, ok } = window.AHA_KIT2;
  const WATER = '#cde2e8', HEAD = '#e09d62', TAIL = '#9aa5a9';
  const bubble = (x, y, r = 30) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#eef6fa;opacity:.7"/><circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:#b9a6e0;stroke-width:2"/><path d="M${x - r * 0.5} ${y - r * 0.4}a${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.4} ${-r * 0.3}" style="fill:none;stroke:#fff;stroke-width:3"/>`;
  // せっけんの つぶ（あたまが みずの ほう）
  const mol = (x, y, up = true) => `<circle cx="${x}" cy="${y}" r="4" style="fill:${HEAD}"/><path d="M${x} ${y + (up ? -4 : 4)}v${up ? -14 : 14}" style="stroke:${TAIL};stroke-width:3"/>`;
  const film = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="30" style="fill:${WATER}"/>${Array.from({ length: Math.floor(w / 16) }, (_, i) => `${mol(x + 8 + i * 16, y, true)}${mol(x + 8 + i * 16, y + 30, false)}`).join('')}`;
  const wand = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="0" r="16" style="fill:none;stroke:${C.pink};stroke-width:4"/><path d="M0 16V70" style="stroke:${C.pink};stroke-width:4"/></g>`;

  // ---------- きほん ----------
  F['soap-bubble-basics'] = {
    alt: 'シャボンだまは、うすい せっけん みずの まくで くうきを つつんだ もの',
    svg: `${bubble(110, 90, 60)}${T(110, 96, 'くうき', 'tx-s')}${T(250, 80, 'うすい まく', 'tx-s')}${L('M230 86L168 92')}${wand(250, 130, 0.8)}`,
  };
  F['bbb-layers'] = {
    alt: 'まくは 3だん。みずの そうを、せっけんの つぶの そうが りょうがわから はさんで いる',
    svg: `${film(30, 80, 260)}${T(160, 50, 'せっけんの つぶ', 'tx-s')}${T(160, 100, 'みず', 'tx-s')}${T(160, 150, 'せっけんの つぶ', 'tx-s')}${sub('みずを はさんだ 3だん', 186)}`,
  };
  F['bbb-mol'] = {
    alt: 'せっけんの つぶは、みずが すきな あたまと、みずが きらいな しっぽで できて いる。あたまを みずの ほうに むけて ならぶ',
    svg: `<circle cx="100" cy="110" r="16" style="fill:${HEAD}"/><path d="M100 94V30" style="stroke:${TAIL};stroke-width:8"/>${T(170, 116, 'みずが すき', 'tx-s', 'start')}${T(170, 50, 'みずが きらい', 'tx-s', 'start')}${L('M166 112H118')}${L('M166 46H106')}`,
  };
  F['bbb-air'] = {
    alt: 'わを ふくと、まくが のびて くうきを つつみ、はなれて とんで いく',
    svg: `${face(50, 100, 1.5, { mouth: 'o' })}${A('M90 100H120')}${wand(140, 100, 0.8).replace('rotate', '')}${bubble(220, 90, 30)}${bubble(280, 60, 18)}`,
  };
  F['bbb-pop'] = {
    alt: 'まくの みずが すぐ じょうはつして、まくが よわく なると われる',
    svg: `${bubble(100, 100, 40)}${[0, 1, 2].map(i => `<path d="M${90 + i * 12} 52q-4 -10 0 -20" style="fill:none;stroke:${WATER};stroke-width:3"/>`).join('')}${A('M160 100H190')}${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${230 + (i % 3) * 20}" cy="${88 + Math.floor(i / 3) * 24}" r="3" style="fill:#b9a6e0"/>`).join('')}${sub('みずが へると われる', 186)}`,
  };
  F['bbb-look'] = {
    alt: 'みてみよう。みずだけの えきと、せっけんを まぜた えきで、シャボンだまが できるか くらべる',
    svg: `<rect x="50" y="80" width="80" height="70" rx="6" style="fill:${WATER}"/>${T(90, 170, 'みずだけ', 'tx-s')}<rect x="190" y="80" width="80" height="70" rx="6" style="fill:${WATER}"/>${[0, 1, 2].map(i => `<circle cx="${210 + i * 18}" cy="74" r="7" style="fill:#eef6fa;stroke:#b9a6e0"/>`).join('')}${T(230, 170, 'せっけん いり', 'tx-s')}`,
  };

  // ---------- れきし ----------
  F['soap-bubble-history'] = {
    alt: 'シャボンだまの れきし。1660ねんごろ ボイル、1704ねん ニュートン、えどじだいの しゃぼんだまや',
    svg: `<path d="M20 140H300" class="ln"/>${[[70, '1660'], [160, '1704'], [260, 'えど']].map(([x, y]) => `<circle cx="${x}" cy="140" r="6" class="coal"/>${T(x, 170, y, 'tx-s')}`).join('')}${bubble(70, 90, 26)}${bubble(160, 90, 26)}${bubble(260, 90, 26)}`,
  };
  F['bbh-newton'] = {
    alt: '1704ねん、ニュートンは「こうがく」と いう ほんに、シャボンだまの いろを くわしく しらべた きろくを のこした',
    svg: `<rect x="40" y="50" width="100" height="120" rx="4" style="fill:#f0e6d0;stroke:#a89060"/>${T(90, 100, 'こうがく', 'tx-s')}${T(90, 130, '1704', 'tx-s')}${bubble(230, 100, 50)}<path d="M190 110a40 40 0 0 0 80 0" style="fill:none;stroke:#e3aab2;stroke-width:4"/><path d="M196 124a36 36 0 0 0 68 0" style="fill:none;stroke:#9cc6d8;stroke-width:4"/>`,
  };
  F['bbh-boyle'] = {
    alt: '1660ねんごろには、きたいの きまりで なを のこした ボイルも シャボンだまを しらべた',
    svg: `${adult(90, 50, 0.95)}${bubble(220, 90, 44)}${T(220, 170, '1660ねんごろ', 'tx-s')}`,
  };
  F['bbh-edo'] = {
    alt: 'えどじだいには、なつに シャボンだまを うりあるく「しゃぼんだまや」が いた',
    svg: `${adult(90, 50, 0.95, { shirt: C.blue })}<rect x="112" y="80" width="30" height="40" rx="4" style="fill:${C.pale}"/>${[0, 1, 2, 3].map(i => bubble(180 + i * 30, 70 + (i % 2) * 30, 14)).join('')}${sun(280, 30, 12)}${T(200, 180, 'えど・おおさかで うりあるく', 'tx-s')}`,
  };
  F['bbh-mukuroji'] = {
    alt: 'せっけんは とても たかかったので、ムクロジの みから でる あわの でる しるを つかった',
    svg: `<path d="M120 40V70" style="stroke:${C.brown};stroke-width:3"/>${[[100, 90], [140, 92], [120, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="18" style="fill:#c9a24a"/>`).join('')}${A('M170 100H210')}<rect x="220" y="80" width="60" height="60" rx="6" style="fill:${WATER}"/>${[0, 1, 2].map(i => `<circle cx="${236 + i * 14}" cy="78" r="6" style="fill:#fff;stroke:#ccc"/>`).join('')}${T(120, 170, 'ムクロジの み', 'tx-s')}`,
  };
  F['bbh-dewar'] = {
    alt: 'デュワーは、わに はった シャボンの まくを きれいな くうきの びんに とじこめ、1ねん いじょう われない ように した',
    svg: `<rect x="100" y="30" width="120" height="150" rx="30" style="fill:#eef6fa;stroke:${C.gray};stroke-width:3"/><circle cx="160" cy="105" r="36" style="fill:#f5f0ff;stroke:#b9a6e0;stroke-width:3"/>${T(270, 90, '1ねん', 'tx-b')}${T(270, 120, 'いじょう', 'tx-s')}`,
  };
  F['bbh-look'] = {
    alt: 'みてみよう。シャボンだまを ひかりに すかして、いろが うごいて いくのを みる',
    svg: `${bubble(140, 100, 60)}<path d="M96 100a44 44 0 0 0 88 0" style="fill:none;stroke:#e3aab2;stroke-width:5"/><path d="M104 120a36 36 0 0 0 72 0" style="fill:none;stroke:#9cc6d8;stroke-width:5"/>${sun(270, 50, 18)}${sub('いろが うごく？', 186)}`,
  };

  // ---------- ながもち ----------
  F['soap-bubble-long'] = {
    alt: 'シャボンだまを ながもち させるには、まくの みずが じょうはつ しにくい ように する',
    svg: `${bubble(100, 100, 50)}${clock(240, 90, 34, 0, 20)}${sub('みずを にがさない', 186)}`,
  };
  F['bbl-evaporate'] = {
    alt: 'シャボンだまの まくの みずは すぐに じょうはつして、まくが よわく なる',
    svg: `${film(40, 100, 240)}${[0, 1, 2, 3, 4].map(i => `<path d="M${70 + i * 44} 70q-6 -12 0 -24" style="fill:none;stroke:${WATER};stroke-width:4"/>`).join('')}${A('M160 60V30')}${sub('みずが にげる', 186)}`,
  };
  F['bbl-glycerin'] = {
    alt: 'グリセリンや さとうを まぜると、じょうはつが ゆっくりに なり、ながもち する',
    svg: `<rect x="40" y="70" width="70" height="80" rx="8" style="fill:#f5f1ea;stroke:${C.gray}"/>${T(75, 116, 'グリセリン', 'tx-s')}<rect x="130" y="80" width="60" height="70" rx="8" style="fill:#fff;stroke:${C.gray}"/>${T(160, 120, 'さとう', 'tx-s')}${A('M200 110H230')}${bubble(270, 100, 32)}${sub('ゆっくり じょうはつ', 186)}`,
  };
  F['bbl-recipe'] = {
    alt: 'しゃぼんだまの えきには、せんたくのり（PVA）や グリセリンを まぜる つくりかたも ある。つくる ときは おとなと いっしょに',
    svg: `<rect x="40" y="60" width="60" height="90" rx="6" style="fill:${WATER}"/>${T(70, 170, 'みず', 'tx-s')}<rect x="130" y="60" width="60" height="90" rx="6" style="fill:#f0e2b0"/>${T(160, 170, 'せんざい', 'tx-s')}<rect x="220" y="60" width="60" height="90" rx="6" style="fill:#f5f1ea;stroke:${C.gray}"/>${T(250, 170, 'のり', 'tx-s')}`,
  };
  F['bbl-look'] = {
    alt: 'みてみよう。ふつうの えきと グリセリンを たした えきで、シャボンだまが われるまでの じかんを くらべる',
    svg: `${bubble(90, 90, 36)}${T(90, 160, 'ふつう', 'tx-s')}${bubble(230, 90, 36)}${T(230, 160, 'グリセリン いり', 'tx-s')}${sub('なんびょう もつ？', 190)}`,
  };
  // ---------- みがき・ことば ----------
  F['bbb-strong'] = {
    alt: 'せっけんが はいると、みずの まくが のびても きれにくい じょうぶな まくに なる。みずだけだと すぐ われる',
    svg: `${wand(70, 55, 1)}${ng(70, 155, 12)}${T(70, 186, 'みずだけ', 'tx-s')}${wand(220, 55, 1)}${bubble(258, 45, 24)}${ok(220, 155, 12)}${T(230, 186, 'せっけん いり', 'tx-s')}`,
  };
  F['bbh-1677'] = {
    alt: '1677ねんごろ、えどに シャボンだまやが あらわれたと いわれる',
    svg: `${adult(80, 110)}${bubble(150, 60, 18)}${bubble(190, 90, 12)}${T(240, 120, '1677ねん', 'tx-b')}${T(240, 150, 'えど', 'tx-s')}${sub('シャボンだまやの はじまり', 28)}`,
  };
  F['bbh-tabako'] = {
    alt: 'むかしは ムクロジの みの ほか、いもがらや タバコの くきを やいた こなも つかった',
    svg: `${[['ムクロジ', '#c9a24a'], ['いもがら', '#9a7b55'], ['タバコ', '#7a8a50']].map(([w, c], i) => `<circle cx="${60 + i * 100}" cy="90" r="30" style="fill:${c}"/>${T(60 + i * 100, 150, w, 'tx-s')}`).join('')}${sub('あわの もとに した もの', 190)}`,
  };
  F['soap-bubble-words'] = {
    alt: '「シャボン」は せっけんの こと。せっけんの みずで つくる たまで「シャボンだま」',
    svg: `<rect x="30" y="70" width="80" height="50" rx="12" style="fill:#f3e9d2;stroke:#c9b48a;stroke-width:2"/>${T(70, 100, 'シャボン', 'tx-s')}${T(140, 104, '＋', 'tx-b')}${T(180, 104, 'たま', 'tx-b')}${bubble(255, 95, 36)}${sub('せっけんの たま', 186)}`,
  };
  F['bbw-tama'] = {
    alt: 'いまでは「シャボン」は、ほとんど「シャボンだま」の なかだけに のこって いる',
    svg: `${bubble(160, 90, 50)}${T(160, 96, 'シャボン', 'tx-s')}${sub('ことばが たまの なかに のこった', 186)}`,
  };
  F['bbw-spring'] = {
    alt: 'はいくでは、シャボンだまは はるの ことば',
    svg: `${[[60, 60], [90, 80], [250, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" style="fill:#f6d6de"/>`).join('')}${kid(150, 110)}${bubble(220, 80, 22)}${bubble(250, 120, 14)}${sub('はるの きご', 28)}`,
  };
  F['bbw-haiku'] = {
    alt: '1680ねんの くしゅうに「しゃぼん ふかれて」と いう くが ある',
    svg: `<rect x="110" y="30" width="100" height="140" rx="4" style="fill:#fbf6ea;stroke:#b9a27a;stroke-width:2"/>${['そらや', 'みどり', 'しゃぼん', 'ふかれて'].map((w, i) => T(160, 60 + i * 28, w, 'tx-s')).join('')}${bubble(250, 70, 20)}${T(60, 100, '1680ねん', 'tx-s')}`,
  };
  F['bbw-uri'] = {
    alt: 'えどの シャボンだまうりは「たまや たまや」と こえを かけて うりあるいた',
    svg: `${adult(70, 110)}${bubble(120, 50, 14)}<path d="M140 80Q190 50 240 80Q260 110 230 125Q190 135 150 120Q130 105 140 80Z" style="fill:#fff;stroke:#999;stroke-width:1.5"/>${T(192, 104, 'たまや たまや', 'tx-s')}${sub('えどの うりごえ', 192)}`,
  };
  F['bbw-goshiki'] = {
    alt: '「ふけば ごしきの たまが でる」。ごしきは にじいろの こと',
    svg: `${['#e88a8a', '#f2c46d', '#8fd08a', '#7fb3e6', '#b49be0'].map((c, i) => `<circle cx="${50 + i * 55}" cy="90" r="22" style="fill:${c};opacity:.75"/>`).join('')}${T(160, 150, 'ごしきの たま', 'tx-b')}${sub('にじいろに みえる', 190)}`,
  };
  F['bbw-bubble'] = {
    alt: 'えいごの バブルは、あわの おとを まねて できた ことばらしい',
    svg: `${bubble(80, 100, 40)}${T(210, 80, 'bubble', 'tx-b')}${T(210, 120, 'バブル', 'tx-s')}${sub('あわの おとから', 186)}`,
  };
  F['bbw-look'] = {
    alt: 'みてみよう。シャボンだまが われる おとを くちで まねして みる',
    svg: `${kid(80, 120)}${bubble(220, 80, 34)}${T(220, 150, 'ぱちん？', 'tx-b')}${sub('おとを まねして みよう', 28)}`,
  };
  F['sb-raindrop'] = {
    alt: 'ひょうめんが ちぢもうとして まるく なる みかたは、あまつぶにも つかえる。ちいさい あまつぶも まるい',
    svg: `${bubble(80, 95, 40)}${T(80, 165, 'シャボンだま', 'tx-s')}${T(160, 100, '＝', 'tx-b')}<circle cx="240" cy="95" r="22" style="fill:#8fc6e0;stroke:#4f8fb8;stroke-width:2"/>${T(240, 165, 'ちいさい あまつぶ', 'tx-s')}${sub('どちらも まるく なる', 30)}`,
  };
})();
