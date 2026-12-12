// カメレオン（きほん cmb-・した cmt-・れきし cmh-・ことば cmw-）の絵。部品は figures-kit2.js。（いろの かわる しくみの えは figures-nature6.js）
// 色の約束：カメレオン＝みどり、した＝ピンク、えだ＝ちゃいろ、むし＝オレンジ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, bug, ng, ok, bar, chip, drop, sun } = window.AHA_KIT2;
  const GR = '#5fa04e', GRD = '#3f7a34', TONGUE = '#e3aab2', BR = '#8a6a4a';
  const branch = (x1, y, x2) => `<path d="M${x1} ${y}H${x2}" style="stroke:${BR};stroke-width:8;stroke-linecap:round"/>`;
  // えだに とまる カメレオン（みぎむき）。o.tongue: したの ながさ
  const cham = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-40 0Q-60 10 -58 28Q-50 40 -40 30Q-46 22 -40 16" style="fill:none;stroke:${o.col || GR};stroke-width:7;stroke-linecap:round"/>
      <path d="M-42 -4Q-30 -34 10 -30Q34 -28 44 -16L40 4Q10 12 -42 4Z" style="fill:${o.col || GR}"/>
      <path d="M30 -32L44 -40L46 -20Z" style="fill:${o.col || GR}"/><circle cx="36" cy="-18" r="7" style="fill:${GRD}"/><circle cx="${o.eye === 'back' ? 34 : 38}" cy="-18" r="2.5" class="coal"/>
      ${o.tongue ? `<path d="M44 -8H${44 + o.tongue}" style="stroke:${TONGUE};stroke-width:4"/><circle cx="${48 + o.tongue}" cy="-8" r="6" style="fill:${TONGUE}"/>` : ''}
      <path d="M-24 4l-6 16M-24 4l2 16M18 6l-4 14M18 6l4 14" style="stroke:${o.col || GR};stroke-width:4;stroke-linecap:round"/></g>`;

  // ---------- きほん ----------
  F['chameleon-basics'] = {
    alt: 'カメレオンは トカゲの なかまの はちゅうるい。えだに つかまって くらし、めを べつべつに うごかし、ながい したで むしを とる',
    svg: `${branch(20, 130, 300)}${cham(140, 110, 1.6)}${T(160, 186, 'えだで くらす トカゲの なかま', 'tx-s')}`,
  };
  F['cmb-species'] = {
    alt: 'カメレオンは 200しゅるい いじょう。そのうち 76しゅるいは マダガスカルにだけ すむ',
    svg: `${[0, 1, 2, 3, 4].map(i => cham(50 + i * 56, 80 + (i % 2) * 24, 0.45, { col: ['#5fa04e', '#e09d62', '#6a98bd', '#c9634e', '#8f83bf'][i] })).join('')}${T(160, 160, '200しゅるい いじょう', 'tx-s')}${T(160, 184, 'マダガスカルだけに 76', 'tx-s')}`,
  };
  F['cmb-size'] = {
    alt: 'いちばん ちいさい カメレオンは やく 2センチ、おおきい ものは やく 67センチ',
    svg: `${cham(50, 100, 0.2)}${T(50, 150, 'やく 2センチ', 'tx-s')}${cham(210, 100, 1.6)}${T(210, 170, 'やく 67センチ', 'tx-s')}`,
  };
  F['cmb-feet'] = {
    alt: 'あしの ゆびは 5ほん。2ほんと 3ほんに わかれて、えだを はさむように つかむ',
    svg: `${branch(40, 100, 280)}<path d="M160 40V86" style="stroke:${GR};stroke-width:10"/><path d="M160 86Q130 96 136 116M160 86Q124 100 132 122" style="fill:none;stroke:${GR};stroke-width:7;stroke-linecap:round"/><path d="M160 86Q190 96 184 116M160 86Q194 98 190 120M160 86Q200 92 196 112" style="fill:none;stroke:${GRD};stroke-width:7;stroke-linecap:round"/>${T(100, 160, '2ほん', 'tx-s')}${T(220, 160, '3ほん', 'tx-s')}`,
  };
  F['cmb-tail'] = {
    alt: 'しっぽを えだに まきつけて、からだを ささえる',
    svg: `${branch(40, 150, 280)}${cham(160, 80, 1.5)}<circle cx="80" cy="140" r="22" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(250, 186, 'しっぽで まきつく', 'tx-s')}`,
  };
  F['cmb-eyes'] = {
    alt: 'めは みぎと ひだりで べつべつに うごく。よこに やく 180ど、たてに やく 90ど みられる',
    svg: `<circle cx="120" cy="100" r="36" style="fill:${GR}"/><circle cx="132" cy="90" r="6" class="coal"/><circle cx="210" cy="100" r="36" style="fill:${GR}"/><circle cx="198" cy="114" r="6" class="coal"/>${A('M120 40Q150 30 170 44')}${A('M200 160Q170 170 150 156')}${T(160, 190, 'みぎと ひだりで べつべつ', 'tx-s')}`,
  };
  F['cmb-look'] = {
    alt: 'みてみよう。どうぶつえんの カメレオンが、めを べつべつに うごかす ところを さがす',
    svg: `${branch(30, 130, 200)}${cham(110, 110, 1.3, { eye: 'back' })}${kid(260, 70, 1.1)}${T(160, 186, 'めは どっちを みてる？', 'tx-s')}`,
  };

  // ---------- した ----------
  F['chameleon-tongue'] = {
    alt: 'カメレオンは ながい したを いっしゅんで のばし、さきに むしを くっつけて とる',
    svg: `${branch(10, 130, 140)}${cham(70, 110, 1.2, { tongue: 150 })}${bug(290, 96, 1.4)}${sub('したを のばして むしを とる', 186)}`,
  };
  F['cmt-length'] = {
    alt: 'したは からだの やく 2ばい。ちいさい カメレオンでは 2.5ばいの ものも ある',
    svg: `${bar(40, 60, 80, 20, GR, '', 'からだ')}${bar(40, 100, 160, 20, TONGUE, '', '2ばい')}${bar(40, 140, 200, 20, '#d98a90', '', '2.5ばい')}${sub('したの ながさ', 190)}`,
  };
  F['cmt-cup'] = {
    alt: 'したの さきは すいつく ように むしを つかまえる。からだの おもさの 3わりくらいの えものも とれる',
    svg: `<path d="M20 100H200" style="stroke:${TONGUE};stroke-width:10"/><circle cx="220" cy="100" r="26" style="fill:${TONGUE}"/>${bug(258, 100, 2)}${sub('さきが すいつく', 170)}`,
  };
  F['cmt-fast'] = {
    alt: 'ちいさな カメレオンの したは、いちばん はやい ときで じゅうりょくの 264ばいの いきおいで とびだす',
    svg: `${cham(60, 110, 0.6, { tongue: 220 })}${[0, 1, 2].map(i => `<path d="M${120 + i * 50} ${80 - i * 0}h30" style="stroke:${C.gray};stroke-width:2"/>`).join('')}${T(160, 160, 'じゅうりょくの 264ばい', 'tx-b')}`,
  };
  F['cmt-spring'] = {
    alt: 'したの なかの のびちぢみ する ところに ちからを ためて、ゴムの ように いっきに はなつ',
    svg: `<path d="M40 100${Array.from({ length: 10 }, (_, i) => `l10 ${i % 2 ? 20 : -20}`).join('')}" style="fill:none;stroke:${TONGUE};stroke-width:5"/>${A('M150 100H260')}${T(200, 80, 'いっきに！', 'tx-s')}${sub('ゴムの ように ためて はなつ', 170)}`,
  };
  F['cmt-small'] = {
    alt: 'からだが ちいさい カメレオンほど、からだに くらべて したを うちだす しくみが おおきく、いきおいが つよい',
    svg: `${cham(80, 100, 0.5, { tongue: 70 })}${T(90, 150, 'ちいさい：つよい', 'tx-s')}${cham(240, 100, 1.1, { tongue: 30 })}${T(240, 160, 'おおきい：ふつう', 'tx-s')}`,
  };
  F['cmt-look'] = {
    alt: 'みてみよう。どうがで カメレオンが したを のばす ところを ゆっくり さいせいして みる',
    svg: `<rect x="40" y="40" width="240" height="120" rx="10" style="fill:#333"/>${cham(110, 110, 0.8, { tongue: 90 })}<path d="M140 176l16 8l-16 8z" style="fill:${C.gray}"/>${T(200, 190, 'ゆっくり', 'tx-s')}`,
  };

  // ---------- れきし ----------
  F['chameleon-history'] = {
    alt: 'カメレオンの れきし。むかしは くうきを たべて いきると しんじられたが、おなかから むしが みつかった',
    svg: `${cham(80, 100, 1)}${[0, 1, 2].map(i => `<path d="M${140 + i * 10} 80q10 -10 20 0" style="fill:none;stroke:#9cc6d8;stroke-width:3"/>`).join('')}${ng(160, 80, 18)}${bug(250, 90, 1.6)}${ok(250, 90, 26)}${sub('くうきでは なく むしを たべる', 186)}`,
  };
  F['cmh-aristotle'] = {
    alt: '2300ねんほど まえ、ギリシャの アリストテレスは、カメレオンが めを いろいろな ほうへ うごかし、いろを かえる ことを かいた',
    svg: `${adult(80, 50, 0.95, { shirt: '#f5f1ea' })}<rect x="150" y="50" width="140" height="100" rx="4" style="fill:#f0e6d0;stroke:#a89060"/>${cham(220, 110, 0.7)}${T(160, 186, 'アリストテレス', 'tx-s')}`,
  };
  F['cmh-air'] = {
    alt: 'むかしの ヨーロッパでは、カメレオンは くうきだけを たべて いきて いると いわれて いた',
    svg: `${cham(110, 110, 1.4)}${[0, 1, 2, 3].map(i => `<path d="M${190 + i * 22} ${70 + (i % 2) * 12}q10 -10 20 0" style="fill:none;stroke:#9cc6d8;stroke-width:3"/>`).join('')}${T(240, 140, 'くうきを たべる？', 'tx-s')}`,
  };
  F['cmh-browne'] = {
    alt: '1646ねん、イギリスの ブラウンは、カメレオンの おなかから ハエや いもむしが みつかった ことから、くうきだけでは ないと かいた',
    svg: `<rect x="40" y="50" width="110" height="110" rx="4" style="fill:#f0e6d0;stroke:#a89060"/>${T(95, 100, '1646ねん', 'tx-s')}${[0, 1, 2].map(i => bug(200 + i * 34, 100 + (i % 2) * 20, 1.2)).join('')}${T(240, 160, 'おなかに むし', 'tx-s')}`,
  };
  F['cmh-look'] = {
    alt: 'みてみよう。どうぶつえんで、カメレオンが なにを たべて いるか かかりの ひとに きく',
    svg: `${adult(80, 50, 0.95)}${kid(160, 80, 1)}${bug(250, 90, 1.6)}${bug(280, 120, 1.2)}${T(200, 186, 'なにを たべるの？', 'tx-s')}`,
  };

  // ---------- ことば ----------
  F['chameleon-words'] = {
    alt: 'カメレオンの なまえは、ギリシャごで「じめんの ライオン」',
    svg: `${cham(90, 110, 1.3)}<path d="M126 70l8 -16l8 16l8 -16l8 16" style="fill:none;stroke:${C.yellow};stroke-width:4"/>${T(240, 90, 'じめんの', 'tx-s')}${T(240, 120, 'ライオン', 'tx-b')}`,
  };
  F['cmw-crest'] = {
    alt: 'ライオンと よばれたのは、あたまの かざりが ライオンの たてがみに にて いたから かも しれない',
    svg: `${cham(100, 120, 1.4)}<circle cx="148" cy="74" r="26" style="fill:none;stroke:${C.red};stroke-width:3"/><circle cx="250" cy="90" r="34" style="fill:${C.yellow}"/><circle cx="250" cy="90" r="20" style="fill:#e8c890"/>${T(250, 150, 'たてがみ？', 'tx-s')}`,
  };
  F['cmw-person'] = {
    alt: 'えいごでは、ようすや かんがえを すぐ かえる ひとの ことも カメレオンと いう。1580ねんだいから',
    svg: `${face(80, 100, 1.8, { mouth: 'smile' })}${A('M130 100H180')}${face(240, 100, 1.8, { mouth: 'flat' })}${sub('すぐ かわる ひと', 186)}`,
  };
  F['cmw-look'] = {
    alt: 'みてみよう。カメレオンの あたまの かたちを しゃしんで みて、ライオンに にて いるか かんがえる',
    svg: `${cham(110, 120, 1.4)}<circle cx="250" cy="90" r="34" style="fill:${C.yellow}"/>${T(180, 186, 'にてる？', 'tx-s')}`,
  };
  // ---------- みがき ----------
  F['cmb-match'] = {
    alt: 'いちばん ちいさい リーフカメレオンは やく16ミリで、マッチの あたまに のるほど',
    svg: `<rect x="40" y="120" width="200" height="10" rx="3" style="fill:#e8d2a0"/><ellipse cx="250" cy="125" rx="16" ry="12" style="fill:#c9634e"/>${cham(244, 110, 0.32, { col: '#a08a5a' })}${T(150, 160, 'マッチ', 'tx-s')}${T(250, 80, 'やく16ミリ', 'tx-s')}${sub('マッチの あたまに のる', 192)}`,
  };
  F['cmb-mood'] = {
    alt: 'いろを かえるのは、きもちや ひかり、おんど、しめりけに よる',
    svg: `${cham(90, 100, 1, { col: '#c9634e' })}${chip(220, 50, 'きもち', '#f8dcd6', 30)}${chip(270, 110, 'ひかり', '#f6e08a', 30)}${chip(200, 140, 'おんど', '#d6e2ea', 30)}${sub('きもちや てんきで いろが かわる', 192)}`,
  };
  F['cmb-casque'] = {
    alt: 'エボシカメレオンは あたまの かぶとで よるの みずてきを あつめる。たまごは 1かいに 20〜70こ',
    svg: `${branch(30, 130, 180)}${cham(100, 110, 1.1)}<path d="M120 76L140 50L150 80Z" style="fill:${GRD}"/>${drop(146, 40, 0.6, C.water)}${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${220 + (i % 3) * 22}" cy="${110 + Math.floor(i / 3) * 24}" rx="8" ry="10" style="fill:#f5f1ea;stroke:#c9b48a"/>`).join('')}${T(242, 80, '20〜70こ', 'tx-s')}${sub('かぶとで みずを あつめる', 192)}`,
  };
  F['cmt-25'] = {
    alt: 'からだ 47ミリの ちいさな カメレオンの したは、からだの 2.5ばいまで のびた',
    svg: `${branch(20, 130, 90)}${cham(60, 110, 0.6, { tongue: 180 })}<path d="M40 150H90" class="ln"/>${T(65, 170, 'からだ', 'tx-s')}<path d="M90 150H300" class="ln" style="stroke-dasharray:5 4"/>${T(200, 170, 'した 2.5ばい', 'tx-s')}${sub('からだの 2.5ばいの した', 192)}`,
  };
  F['cmw-dict'] = {
    alt: 'いまの じしょでも、カメレオンには かんがえを よく かえる ひと と いう いみが ある',
    svg: `<rect x="50" y="40" width="110" height="130" rx="6" style="fill:#6a98bd"/><rect x="60" y="50" width="90" height="110" style="fill:#ffffff"/>${[70, 90, 110, 130].map(y => `<path d="M70 ${y}H140" style="stroke:${C.gray};stroke-width:2"/>`).join('')}${face(240, 90, 1)}${T(240, 150, 'よく かわる ひと', 'tx-s')}${sub('じしょの いみ', 192)}`,
  };
  F['cmw-route'] = {
    alt: 'ギリシャごから ラテンご、フランスごを へて えいごに はいった',
    svg: `${['ギリシャ', 'ラテン', 'フランス', 'えいご'].map((t, i) => `${chip(50 + i * 74, 90, t, i === 3 ? '#d6ecd0' : '#eeeeee', 30)}${i < 3 ? T(87 + i * 74, 96, '→', 'tx-s') : ''}`).join('')}${T(272, 140, '1300ねんだい', 'tx-s')}${sub('ことばの たび', 192)}`,
  };
  F['cmw-lion'] = {
    alt: 'えいごの ライオンも ギリシャごの レオンから。ダンデライオンは 「ライオンの は」',
    svg: `<circle cx="90" cy="90" r="40" style="fill:#d9a04a"/><circle cx="90" cy="90" r="26" style="fill:#f0c878"/><circle cx="82" cy="86" r="3" class="coal"/><circle cx="98" cy="86" r="3" class="coal"/>${T(90, 160, 'ライオン', 'tx-s')}<circle cx="230" cy="80" r="20" style="fill:#f2c94c"/><path d="M230 100V150" style="stroke:#5d8a3e;stroke-width:4"/><path d="M230 140l-30 -10l10 -6l-14 -8M230 140l30 -10l-10 -6l14 -8" style="fill:none;stroke:#5d8a3e;stroke-width:3"/>${T(230, 170, 'ダンデライオン', 'tx-s')}${sub('どちらも 「ライオン」', 192)}`,
  };
})();
