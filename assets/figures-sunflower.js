// ひまわり（きほん sfb-・はなの かたち sff-・たね sfs-・れきし sfh-）の絵。部品は figures-kit2.js。（ひがしを むく えは figures-nature6.js の sf-）
// 色の約束：ぜっじょうか＝きいろ、とうじょうか＝こげちゃ、たね＝しまもよう。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, drop, sun, bar, ok, ng, flow } = window.AHA_KIT2;
  const PET = '#f2c230', DISK = '#6b4a2a', STEM = '#5d8a3e';
  // ひまわりの はな（まえから）
  const head = (x, y, r = 30, n = 16) => `<g transform="translate(${x} ${y})">${Array.from({ length: n }, (_, i) => `<ellipse cx="0" cy="${-r * 1.3}" rx="${r * 0.28}" ry="${r * 0.55}" transform="rotate(${(360 / n) * i})" style="fill:${PET}"/>`).join('')}<circle r="${r}" style="fill:${DISK}"/></g>`;
  const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V120" style="stroke:${STEM};stroke-width:6"/><path d="M0 60q-30 -10 -36 10q20 6 36 -10M0 90q30 -10 36 10q-20 6 -36 -10" style="fill:${STEM}"/>${head(0, -10, 18, 14)}</g>`;
  const seed = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -14Q9 -4 6 10Q0 16 -6 10Q-9 -4 0 -14Z" style="fill:#3a3a3a"/><path d="M-2 -10V10M2 -10V10" style="stroke:#d8d8d8;stroke-width:1"/></g>`;

  // ---------- きほん ----------
  F['sunflower-basics'] = {
    alt: 'ひまわりは キクの なかまで、きたアメリカ うまれ。せの たかさは 1〜3メートル、はなは さしわたし 10〜40センチ',
    svg: `${plant(110, 50, 1.1)}${kid(220, 100, 0.8)}${T(250, 60, '1〜3メートル', 'tx-s')}${sub('せが たかい はな', 192)}`,
  };
  F['sfb-family'] = {
    alt: 'ひまわりは キクの なかま',
    svg: `${head(100, 96, 34)}<g transform="translate(230 96)">${Array.from({ length: 20 }, (_, i) => `<ellipse cx="0" cy="-30" rx="5" ry="18" transform="rotate(${18 * i})" style="fill:#ffffff;stroke:#ddd"/>`).join('')}<circle r="14" style="fill:${PET}"/></g>${T(100, 176, 'ひまわり', 'tx-s')}${T(230, 176, 'キク', 'tx-s')}`,
  };
  F['sfb-home'] = {
    alt: 'ひまわりの ふるさとは きたアメリカ',
    svg: `<path d="M60 40Q120 20 170 50Q200 80 170 110Q150 140 130 170Q110 150 100 120Q60 100 60 40Z" style="fill:#d7e4cf"/>${head(120, 80, 12, 12)}${sub('きたアメリカ', 192)}`,
  };
  F['sfb-size'] = {
    alt: 'はなの さしわたしは 10〜40センチ。ひとの かおより おおきい ことも ある',
    svg: `${head(110, 96, 44, 18)}${face(240, 96, 1.6)}${sub('かおより おおきい ことも', 192)}`,
  };
  F['sfb-look'] = {
    alt: 'みてみよう。ひまわりの せの たかさを、じぶんの せと くらべる',
    svg: `${plant(110, 40, 1.2)}${kid(220, 90, 0.9)}<path d="M180 46H260" style="stroke:${C.gray};stroke-dasharray:4 4"/>${sub('せくらべ しよう', 192)}`,
  };

  // ---------- はなの かたち ----------
  F['sunflower-florets'] = {
    alt: 'ひまわりの おおきな はなは、ちいさな はなの あつまり。まわりの きいろい ぜつじょうかと、まんなかの こげちゃの とうじょうか',
    svg: `${head(110, 96, 40, 18)}${T(240, 60, 'きいろ：ぜつじょうか', 'tx-s')}${T(240, 140, 'こげちゃ：とうじょうか', 'tx-s')}${L('M180 60L150 56')}${L('M170 136L130 110')}`,
  };
  F['sff-ray'] = {
    alt: 'まわりの きいろい 1まい 1まいが、ぜつじょうかと いう ひとつの はな',
    svg: `<ellipse cx="110" cy="96" rx="20" ry="50" style="fill:${PET}"/>${T(220, 96, 'これで ひとつの はな', 'tx-s')}${sub('ぜつじょうか', 186)}`,
  };
  F['sff-disk'] = {
    alt: 'まんなかには、ちいさな とうじょうかが なんびゃくも ある',
    svg: `<circle cx="120" cy="96" r="60" style="fill:${DISK}"/>${Array.from({ length: 40 }, (_, i) => { const a = i * 2.4, r = 6 * Math.sqrt(i + 1); return `<circle cx="${120 + r * Math.cos(a)}" cy="${96 + r * Math.sin(a)}" r="3" style="fill:#a5793f"/>`; }).join('')}${T(250, 96, 'なんびゃくも', 'tx-s')}${sub('とうじょうか', 186)}`,
  };
  F['sff-seeds'] = {
    alt: 'はなが おわると、まんなかに たねが ぎっしり。1ぽんで なんびゃくもの たねが できる',
    svg: `<circle cx="120" cy="96" r="62" style="fill:#c9b48a"/>${Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, r = 9 * Math.sqrt(i + 1); return seed(120 + r * Math.cos(a), 96 + r * Math.sin(a), 0.45, (a * 180 / Math.PI) + 90); }).join('')}${T(250, 96, 'ぎっしり', 'tx-s')}`,
  };
  F['sff-season'] = {
    alt: 'ひまわりの はなは 7〜9がつに さく',
    svg: `${sun(70, 60, 20)}${plant(170, 60, 0.9)}${T(260, 100, '7〜9がつ', 'tx')}`,
  };
  F['sff-look'] = {
    alt: 'みてみよう。ひまわりの まんなかを むしめがねで みて、ちいさな はなを さがす',
    svg: `${head(110, 96, 40, 18)}<circle cx="220" cy="80" r="34" style="fill:none;stroke:${C.gray};stroke-width:5"/><path d="M244 104L276 136" style="stroke:${C.gray};stroke-width:8;stroke-linecap:round"/>${sub('ちいさな はなを さがそう', 192)}`,
  };

  // ---------- たね ----------
  F['sunflower-seeds'] = {
    alt: 'ひまわりの たねは、たべたり、しぼって あぶらに したり する',
    svg: `${seed(70, 96, 2.2)}${A('M100 80L150 56')}${A('M100 112L150 136')}<path d="M180 30h40v50h-40z" style="fill:#f4e7a8;stroke:${C.gray}"/>${T(260, 60, 'あぶら', 'tx-s')}${chip(200, 140, 'たべる', '#efe3cf', 28)}`,
  };
  F['sfs-oil'] = {
    alt: 'たねの なかみの 2〜3わりが あぶら',
    svg: `${seed(110, 96, 4)}${bar(190, 80, 3 * 30, 26, '#f2c230', '', 'やく 3わり')}${T(230, 130, 'あぶら', 'tx-s')}`,
  };
  F['sfs-uses'] = {
    alt: 'ひまわりの あぶらは、たべる あぶら、せっけん、とりょうに つかわれる',
    svg: `${chip(70, 96, 'りょうり', '#f4e7a8', 34)}${chip(160, 96, 'せっけん', '#e6eef0', 34)}${chip(250, 96, 'ペンキ', '#e6e6e6', 34)}${sub('あぶらの つかいみち', 186)}`,
  };
  F['sfs-most'] = {
    alt: 'せかいの ひまわりの ほとんどは、あぶらを とる ために そだてられる',
    svg: `<circle cx="110" cy="96" r="60" style="fill:#f4e7a8"/><path d="M110 96L110 36A60 60 0 0 0 66 55Z" style="fill:#efe3cf"/>${T(130, 116, 'あぶら', 'tx-s')}${sub('ほとんど あぶらに', 186)}`,
  };
  F['sfs-bird'] = {
    alt: 'たねは、おやつや とりの えさにも なる',
    svg: `<g transform="translate(110 100)"><ellipse rx="34" ry="24" style="fill:#c9a98a"/><circle cx="28" cy="-20" r="16" style="fill:#c9a98a"/><path d="M42 -20L56 -16L42 -12Z" style="fill:${C.orange}"/><circle cx="32" cy="-24" r="2" class="coal"/></g>${seed(200, 120, 0.8)}${seed(222, 126, 0.8, 30)}${seed(244, 118, 0.8, -20)}${sub('とりの えさにも', 186)}`,
  };
  F['sfs-look'] = {
    alt: 'みてみよう。スーパーで「ひまわりあぶら」や ひまわりの たねの おやつを さがす',
    svg: `<rect x="70" y="40" width="50" height="110" rx="10" style="fill:#f4e7a8;stroke:${C.gray}"/>${head(95, 90, 10, 10)}${kid(220, 60, 1)}${sub('おみせで さがそう', 190)}`,
  };

  // ---------- れきし ----------
  F['sunflower-history'] = {
    alt: 'やく 3500ねん まえ、きたアメリカの ひとびとが ひまわりを そだてはじめた。そこから ヨーロッパ、ロシア、にほんへ ひろがった',
    svg: `${flow(['アメリカ', 'スペイン', 'ロシア', 'にほん'], 90, 50, 74, 30, ['#d7e4cf', '#f6dcc0', '#e6eef0', '#fbe3e8'])}${sub('せかいへ ひろがった', 180)}`,
  };
  F['sfh-native'] = {
    alt: 'きたアメリカの ひとびとは、やく 3500ねん まえから、たねの おおきい ひまわりを えらんで そだてた。たねを いったり こなに したり して たべた',
    svg: `${adult(80, 40, 1)}${plant(180, 50, 0.9)}${seed(250, 110, 1.2)}${seed(274, 116, 1.2, 30)}${sub('やく 3500ねん まえ', 192)}`,
  };
  F['sfh-spain'] = {
    alt: '1500ねんだい、スペインの いしゃ モナルデスが ひまわりを スペインの しょくぶつえんに もちこんだ',
    svg: `<path d="M40 130H180L160 160H60Z" style="fill:#8a6a4a"/><path d="M110 130V50L160 110Z" style="fill:#f4efe6"/>${plant(240, 60, 0.8)}<path d="M0 166Q80 156 160 166T320 166" style="fill:none;stroke:${C.blue};stroke-width:4"/>${sub('ヨーロッパへ', 192)}`,
  };
  F['sfh-russia'] = {
    alt: 'ロシアでは、きょうかいの だんじきの きまりに ひまわりが はいって いなかったので、のうみんが たねを よく たべた',
    svg: `<path d="M80 60Q100 30 120 60V150H80Z" style="fill:#e6eef0;stroke:${C.gray}"/><circle cx="100" cy="40" r="10" style="fill:${PET}"/>${seed(200, 100, 1.4)}${seed(230, 110, 1.4, 30)}${ok(215, 104, 40)}${sub('たべて よかった', 192)}`,
  };
  F['sfh-japan'] = {
    alt: 'にほんには やく 300ねん まえに つたわった。1666ねんの ほんに「じょうぎく」の なまえで のって いる',
    svg: `<rect x="70" y="40" width="100" height="120" rx="4" style="fill:#f2efe6;stroke:${C.gray};stroke-width:2"/><path d="M120 40V160" style="stroke:${C.gray}"/>${head(145, 90, 12, 12)}${T(250, 90, 'じょうぎく', 'tx')}${sub('1666ねんの ほん', 192)}`,
  };
  F['sfh-name'] = {
    alt: '「ひまわり」は、おひさまの うごきに あわせて はなが まわると みられた ことから ついた なまえ',
    svg: `${sun(60, 50, 16)}<path d="M80 40Q160 10 250 40" style="fill:none;stroke:${C.gray};stroke-dasharray:6 5"/>${head(160, 120, 24, 14)}${T(250, 120, 'ひ＋まわり', 'tx-s')}`,
  };
  F['sfh-look'] = {
    alt: 'みてみよう。ずかんで、ひまわりの むかしの なまえ「ひぐるま」などを さがす',
    svg: `<rect x="60" y="40" width="120" height="120" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${head(120, 96, 18, 12)}${kid(240, 60, 1)}${sub('ずかんで しらべよう', 192)}`,
  };
  F['sfb-record'] = {
    alt: 'せかいいち たかい ひまわりは 2025ねんの 10.90メートル。それまでは 2014ねんの 9.17メートル',
    svg: `<path d="M40 180H300" style="stroke:#8b8b8b;stroke-width:2"/><path d="M110 180V80" style="stroke:${STEM};stroke-width:5"/>${head(110, 66, 12)}<path d="M220 180V44" style="stroke:${STEM};stroke-width:5"/>${head(220, 30, 12)}${T(150, 120, '9.17メートル', 'tx-s')}${T(270, 90, '10.90', 'tx-s')}${T(270, 108, 'メートル', 'tx-s')}${kid(60, 160, 0.4)}`,
  };
  F['sf-kansas'] = {
    alt: 'カンザスしゅうでも、わかい ひまわりは ひるの あいだ おひさまの ほうへ かおを むける ことが しられて いた',
    svg: `${sun(270, 50, 20)}${plant(110, 60, 0.9)}${A('M150 60L230 50')}${sub('わかい うちは おひさまを おう', 190)}`,
  };
  F['sff-spiral'] = {
    alt: 'たねの ならびの らせんの かずは、やく 74パーセントが 34・55・89のような フィボナッチすう',
    svg: `<g transform="translate(90 95)">${Array.from({ length: 160 }, (_, i) => { const a = i * 2.39996, r = 4.2 * Math.sqrt(i); return `<circle cx="${(r * Math.cos(a)).toFixed(1)}" cy="${(r * Math.sin(a)).toFixed(1)}" r="2.6" style="fill:${DISK}"/>`; }).join('')}</g>${T(240, 70, '1・1・2・3・5', 'tx-s')}${T(240, 92, '8・13・21・34', 'tx-s')}${T(240, 114, '55・89…', 'tx-s')}${sub('やく 74パーセント', 190)}`,
  };
  F['sff-turing'] = {
    alt: 'すうがくしゃの アラン・チューリングも、1950ねんだいに しょくぶつの ならびかたを けんきゅうした',
    svg: `${adult(80, 88, 0.85)}<rect x="150" y="50" width="140" height="100" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${head(220, 100, 18)}${sub('1950ねんだい チューリング', 190)}`,
  };
  F['sfs-export'] = {
    alt: '2021ねん、ひまわりの たねと ひまわりあぶらの ゆしゅつで、ロシアや ウクライナが じょうい 3かこくに はいって いた',
    svg: `${seed(70, 90, 1.6)}<rect x="120" y="60" width="40" height="70" rx="6" style="fill:#f6d860;stroke:${C.gray}"/>${A('M180 95H220')}${chip(260, 95, 'せかいへ', C.grayL, 34)}${sub('2021ねんの ゆしゅつ', 186)}`,
  };
  F['sfh-kansas'] = {
    alt: 'カンザスしゅうは 1903ねんに ひまわりを しゅうの はなに きめた',
    svg: `<rect x="60" y="60" width="140" height="90" style="fill:#e8d9a8;stroke:#b8a060;stroke-width:2"/>${T(130, 112, 'カンザス', 'tx')}${head(250, 80, 22)}${sub('1903ねん しゅうの はな', 190)}`,
  };
  F['sunflower-words'] = {
    alt: '「ひまわり」は「ひ（おひさま）」と「まわる」を あわせた ことば',
    svg: `${sun(70, 80, 24)}${T(140, 86, '＋', 'tx')}${A('M190 60Q230 40 250 80', C.gray)}${T(220, 120, 'まわる', 'tx')}${sub('ひまわり', 180)}`,
  };
  F['sfw-names'] = {
    alt: 'ひぐるま（にちぐるま）、にちりんそう という なまえも ある',
    svg: `${head(160, 90, 24)}${chip(60, 60, 'ひぐるま', '#fbe7a6', 36)}${chip(260, 60, 'にちりんそう', '#fbe7a6', 42)}${sub('べつの なまえ', 186)}`,
  };
  F['sfw-old'] = {
    alt: '1666ねんの ほんでは「じょうぎく」と よばれた',
    svg: `<rect x="70" y="40" width="180" height="110" rx="4" style="fill:#f1e3c4;stroke:#b0835a;stroke-width:2"/>${T(160, 80, 'じょうぎく', 'tx-b')}${head(160, 115, 10)}${sub('1666ねんの ほん', 186)}`,
  };
  F['sfw-english'] = {
    alt: 'えいごの サンフラワーは「おひさま」と「はな」を あわせた ことば',
    svg: `${chip(80, 90, 'サン', '#fbe7a6', 36)}${T(140, 96, '＋', 'tx')}${chip(200, 90, 'フラワー', C.grayL, 40)}${T(80, 146, 'おひさま', 'tx-s')}${T(200, 146, 'はな', 'tx-s')}${sub('1590ねんだいから ひまわりの なまえ', 190)}`,
  };
  F['sfw-state'] = {
    alt: 'カンザスしゅうの あだなは「ひまわりの しゅう」',
    svg: `<rect x="70" y="60" width="180" height="80" style="fill:#e8d9a8;stroke:#b8a060;stroke-width:2"/>${head(120, 100, 16)}${T(200, 106, 'カンザス', 'tx-s')}${sub('ひまわりの しゅう', 186)}`,
  };
  F['sfw-look'] = {
    alt: 'みてみよう。ひまわり、ひぐるま、サンフラワー。ずかんで なまえを さがす',
    svg: `${kid(60, 110, 1)}${chip(165, 52, 'ひまわり', '#fbe7a6', 38)}${chip(265, 92, 'ひぐるま', '#f2d98a', 38)}${chip(170, 140, 'サンフラワー', C.grayL, 42)}${sub('なまえを さがそう', 196)}`,
  };
})();
