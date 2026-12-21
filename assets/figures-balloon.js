// ふうせんの絵（blb- きほん、blm- つくりかた、blh- ヘリウム、blhi- れきし、blw- ことば、blc- くるまの なか）。部品は figures-kit2.js。
// 色の約束：ふうせん＝あか、ゴムの えき（ラテックス）＝しろっぽい クリーム、ヘリウム＝きいろの つぶ、くうき＝みずいろの つぶ、いおうの はし＝きいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow, clock, sun, moon } = window.AHA_KIT2;
  const LATEX = '#f4eedf', HE = C.yellow, AIR = C.water;
  // ふうせん（ひも つき）。x,y は まるの まんなか
  const bal = (x, y, r = 30, col = C.red, o = {}) => `<g>${o.string === false ? '' : `<path d="M${x} ${y + r * 1.15 + 6}q-6 12 0 24t0 18" style="fill:none;stroke:${C.gray};stroke-width:1.5"/>`}
      <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" style="fill:${col}"/><path d="M${x - 4} ${y + r * 1.15}l4 6l4 -6z" style="fill:${col}"/>
      <ellipse cx="${x - r * 0.35}" cy="${y - r * 0.45}" rx="${r * 0.18}" ry="${r * 0.3}" style="fill:#ffffff;opacity:.45"/></g>`;
  // ふくらませる まえの ふうせん
  const flat = (x, y, s = 1, col = C.red) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -40Q-16 -10 -6 6V20H6V6Q16 -10 12 -40Q0 -50 -12 -40Z" style="fill:${col}"/><rect x="-8" y="18" width="16" height="6" rx="3" style="fill:${col};stroke:#9a3f30;stroke-width:1"/></g>`;
  const tree = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-10" y="-20" width="20" height="110" style="fill:${C.brown}"/><circle cx="0" cy="-34" r="40" style="fill:${C.green}"/><path d="M-10 40l20 -12M-10 52l20 -12" style="stroke:#7a5636;stroke-width:2"/><path d="M10 52q10 4 10 16" style="fill:none;stroke:#ffffff;stroke-width:4"/><path d="M8 70h26v20h-26z" style="fill:#e8e0d0;stroke:${C.gray};stroke-width:1.5"/></g>`;
  const chainP = (x0, y, n, col = C.brown, w = 22) => Array.from({ length: n }, (_, i) => `<circle cx="${x0 + i * w}" cy="${y + (i % 2 ? 6 : -6)}" r="7" style="fill:${col}"/>${i ? `<path d="M${x0 + (i - 1) * w} ${y + ((i - 1) % 2 ? 6 : -6)}L${x0 + i * w} ${y + (i % 2 ? 6 : -6)}" style="stroke:${col};stroke-width:3"/>` : ''}`).join('');
  const mold = (x, y, s = 1, col = '#d8dcdc') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-80" width="12" height="30" style="fill:${C.gray}"/><path d="M-14 -50H14V-36Q30 -20 26 6Q20 34 0 36Q-20 34 -26 6Q-30 -20 -14 -36Z" style="fill:${col};stroke:${C.gray};stroke-width:2"/></g>`;
  const tank = (x, y, w, h, col) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:${col};stroke:${C.gray};stroke-width:2"/>`;
  const dots = (pts, col, r = 4) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col}"/>`).join('');
  const yearTag = (x, y, s) => { const w = s.length * 10 + 30; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };

  // ---------- きほん（blb-） ----------
  F['balloon-basics'] = {
    alt: 'ふくらませる まえの ちいさな ふうせんと、ふくらませた おおきな ふうせん',
    svg: `${flat(80, 110, 1.2)}${A('M120 100H160')}${bal(230, 80, 48)}
      ${cap('ぷうっと ふくらむ')}`,
  };
  F['blb-tree'] = {
    alt: 'ゴムの きの みきに きりめを いれると、しろい しる「ラテックス」が でて くる',
    svg: `${tree(100, 86)}${A('M150 150H200')}${flat(250, 140, 1.1)}
      ${cap('きの しるから つくる')}`,
  };
  F['blb-latex'] = {
    alt: 'ラテックスは、ゴムの ちいさな つぶが みずの なかに ちらばった えき。すを いれると つぶが くっついて かたまる',
    svg: `${tank(30, 60, 110, 90, '#eef3f5')}${dots([[50, 80], [80, 100], [110, 76], [60, 126], [100, 130], [124, 110]], LATEX, 7).replace(/fill:#f4eedf/g, 'fill:#efe3c4;stroke:#c9b98f;stroke-width:1')}
      ${A('M150 104H186')}${T(168, 90, 'す', 'tx-s')}
      ${tank(196, 60, 110, 90, '#eef3f5')}<ellipse cx="250" cy="120" rx="30" ry="18" style="fill:#efe3c4;stroke:#c9b98f;stroke-width:1.5"/>
      ${T(85, 172, 'ちらばる', 'tx-s')}${T(251, 172, 'かたまる', 'tx-s')}
      ${cap('つぶが くっついて ゴムに')}`,
  };
  F['blb-chain'] = {
    alt: 'ゴムは、イソプレンと いう ちいさな つぶが、ながい くさりの ように つながった もの',
    svg: `${chainP(40, 70, 12)}${chainP(50, 120, 12, '#c79a6b')}
      ${T(160, 40, 'イソプレンの くさり', 'tx-s')}
      ${cap('ながい くさりの ように つながる')}`,
  };
  F['blb-bridge'] = {
    alt: 'くさりどうしに いおうの はしを かけると、ひっぱっても はなすと もとに もどる',
    svg: `${chainP(30, 70, 6, C.brown, 20)}${chainP(30, 130, 6, '#c79a6b', 20)}${[50, 90].map(x => `<path d="M${x} ${76}V${124}" style="stroke:${HE};stroke-width:5"/>`).join('')}
      ${A('M150 100H180')}
      ${chainP(190, 80, 6, C.brown, 22)}${chainP(190, 120, 6, '#c79a6b', 22)}${[212, 256].map(x => `<path d="M${x} ${86}V${114}" style="stroke:${HE};stroke-width:5"/>`).join('')}
      ${T(90, 170, 'いおうの はし', 'tx-s')}${T(250, 170, 'のびても もどる', 'tx-s')}
      ${cap('いおうの はしで もとに もどる')}`,
  };
  F['blb-float'] = {
    alt: 'ヘリウムの ふうせんは うかぶ。いきで ふくらませた ふうせんは うかばない',
    svg: `${bal(90, 50, 28, C.red)}${dots([[82, 44], [96, 56], [92, 38]], HE, 3)}${A('M90 130V100')}${T(90, 160, 'ヘリウム', 'tx-s')}
      ${bal(230, 130, 28, C.blue, { string: false })}<path d="M150 170H310" style="stroke:${C.gray};stroke-width:3"/>${T(230, 70, 'いき', 'tx-s')}
      ${cap('ヘリウムは くうきより かるい')}`,
  };
  F['blb-safe'] = {
    alt: 'われた ふうせんの かけらや、ふくらませる まえの ふうせんは、くちに いれない',
    svg: `${[[60, 80, 20], [90, 110, -30], [50, 130, 60], [100, 74, 100]].map(([x, y, r]) => `<path d="M${x} ${y}l18 -6l6 14l-16 8z" transform="rotate(${r} ${x} ${y})" style="fill:${C.red}"/>`).join('')}
      ${adult(220, 60, 0.8)}${A('M130 100H180')}
      ${T(80, 170, 'かけら', 'tx-s')}${T(220, 172, 'おとなに わたす', 'tx-s')}
      ${cap('くちに いれない')}`,
  };
  F['blb-look'] = {
    alt: 'ふくらませる まえと ふくらませた あとで、いろの こさを くらべる。くちの ふちの まきも みる',
    svg: `${flat(80, 110, 1.2)}${bal(220, 76, 46, '#e8907f')}<circle cx="220" cy="135" r="14" style="fill:none;stroke:${C.gray};stroke-width:2.5"/>
      ${T(80, 160, 'まえ', 'tx-s')}${T(270, 150, 'くちの ふち', 'tx-s')}
      ${cap('いろの こさは どう かわる？')}`,
  };

  // ---------- つくりかた（blm-） ----------
  F['balloon-making'] = {
    alt: 'ふうせんの かたちの かたを、ゴムの えきに ひたして つくる',
    svg: `${[0, 1, 2, 3].map(i => mold(70 + i * 60, 96, 0.9, i % 2 ? '#f0c5bc' : '#d8dcdc')).join('')}<path d="M30 28H290" style="stroke:${C.gray};stroke-width:4"/>
      ${tank(40, 140, 240, 40, LATEX)}
      ${cap('かたを えきに ひたす')}`,
  };
  F['blm-mix'] = {
    alt: 'こい ラテックスに、いおうや いろの もとを まぜて、1にちほど おく',
    svg: `${tank(90, 70, 140, 90, LATEX)}<path d="M160 40V110M140 110h40" style="stroke:${C.gray};stroke-width:5"/>
      ${dot(120, 56, 8, HE)}${T(110, 40, 'いおう', 'tx-s')}${dot(210, 56, 8, C.red)}${T(220, 40, 'いろ', 'tx-s')}
      ${cap('まぜて 1にち ねかせる')}`,
  };
  F['blm-coag'] = {
    alt: 'きれいに した かたを、カルシウムの しおの「かためる えき」に ひたして かわかす',
    svg: `${mold(110, 110, 1)}${tank(60, 120, 100, 60, '#e6eef6')}${T(110, 160, 'かためる えき', 'tx-s')}
      ${A('M180 100H210')}${mold(250, 120, 1, '#e6eef6')}
      ${cap('さきに かためる えき')}`,
  };
  F['blm-dip'] = {
    alt: 'かたを ラテックスに ひたすと、かたの ひょうめんで ゴムの つぶが かたまり、うすい まくが つく',
    svg: `${mold(110, 100, 1)}${tank(50, 110, 120, 70, LATEX)}
      ${A('M186 100H216')}${mold(256, 110, 1, '#f0c5bc')}${T(256, 170, 'まくが つく', 'tx-s')}
      ${cap('ひたすと まくが つく')}`,
  };
  F['blm-lip'] = {
    alt: 'かわかしたら、くちに なる ふちを ローラーで くるくる まいて、ふとい ふちに する',
    svg: `${mold(140, 136, 1.2, '#f0c5bc')}<circle cx="100" cy="66" r="14" style="fill:${C.gray}"/><circle cx="180" cy="66" r="14" style="fill:${C.gray}"/>
      <path d="M122 84q0 -10 18 -10t18 10" style="fill:none;stroke:${C.red};stroke-width:8;stroke-linecap:round"/>
      ${T(260, 70, 'くるくる', 'tx-s')}
      ${cap('くちの ふちを まく')}`,
  };
  F['blm-cure'] = {
    alt: 'のこった えきを みずで あらって から、あたためて ゴムを つよく する（かりゅう）',
    svg: `${[0, 1, 2].map(i => mold(90 + i * 70, 110, 0.9, '#f0c5bc')).join('')}<rect x="40" y="20" width="240" height="140" rx="10" style="fill:none;stroke:${C.orange};stroke-width:3;stroke-dasharray:8 6"/>
      ${T(160, 180, '120どより ひくく あたためる', 'tx-s')}`,
  };
  F['blm-strip'] = {
    alt: 'こなを まぶしたり せっけんみずで あらったり して、ローラーで かたから はがす',
    svg: `${mold(110, 110, 1)}<circle cx="80" cy="120" r="12" style="fill:${C.gray}"/><circle cx="140" cy="120" r="12" style="fill:${C.gray}"/>
      ${A('M170 110H210')}${flat(250, 120, 1.3)}
      ${cap('かたから はがす')}`,
  };
  F['blm-many'] = {
    alt: 'おなじ いろ・おなじ おおきさを まとめて つくる。ドイツの こうじょうでは 1にちに 100まんこ まで',
    svg: `${Array.from({ length: 21 }, (_, i) => flat(40 + (i % 7) * 40, 50 + Math.floor(i / 7) * 52, 0.55)).join('')}
      ${cap('1にちに 100まんこ まで')}`,
  };
  F['blm-band'] = {
    alt: 'ふうせんは えきに ひたして まくに する。わゴムは かたまりを ホースに おしだして わぎりに する',
    svg: `${tank(30, 100, 90, 50, LATEX)}${mold(75, 90, 0.8, '#f0c5bc')}${T(75, 172, 'えきから', 'tx-s')}
      <rect x="170" y="80" width="120" height="30" rx="15" style="fill:#d9b27c"/>${[0, 1, 2, 3].map(i => `<ellipse cx="${200 + i * 22}" cy="140" rx="9" ry="14" style="fill:none;stroke:#d9b27c;stroke-width:5"/>`).join('')}${T(230, 172, 'かたまりから', 'tx-s')}
      ${cap('えきから か、かたまりから か')}`,
  };
  F['blm-look'] = {
    alt: 'ふくらませる まえの ふうせんと ゴムてぶくろを くらべ、つなぎめが ないか、くちの ふちが まいて あるか みる',
    svg: `${flat(90, 110, 1.4)}<path d="M200 150V80q0 -14 10 -14t10 14v-14q0 -12 10 -12t10 12v12q0 -10 10 -10t10 10v60q0 20 -30 20h-20q-20 0 -20 -20" style="fill:#f0d9a8;stroke:${C.gray};stroke-width:2"/>
      ${T(90, 170, 'ふうせん', 'tx-s')}${T(236, 186, 'てぶくろ', 'tx-s')}`,
  };

  // ---------- ヘリウム（blh-） ----------
  const memb = (x, h = 120) => `<rect x="${x}" y="${100 - h / 2}" width="16" height="${h}" style="fill:#f0b3a6"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${x}" y="${100 - h / 2 + 8 + i * (h - 16) / 5}" width="16" height="4" style="fill:#ffffff"/>`).join('')}`;
  F['balloon-helium'] = {
    alt: 'ヘリウムの ふうせんは うかぶが、つぎの ひには しぼんで おちて くる',
    svg: `${bal(90, 60, 32)}${T(90, 182, 'きょう', 'tx-s')}${A('M140 100H180')}
      <ellipse cx="240" cy="150" rx="22" ry="18" style="fill:${C.red}"/><path d="M262 154q20 4 40 2" style="fill:none;stroke:${C.gray};stroke-width:1.5"/><path d="M190 170H310" style="stroke:${C.gray};stroke-width:3"/>${T(240, 116, 'つぎの ひ', 'tx-s')}`,
  };
  F['blh-pores'] = {
    alt: 'ゴムの まくには、ちいさな つぶから みると すきまが ある。なかの きたいが すこしずつ そとへ でる',
    svg: `${memb(150)}${dots([[60, 60], [90, 100], [70, 140], [110, 70], [120, 130]], HE, 5)}${dots([[200, 80], [240, 120]], HE, 5)}${A('M130 104H196')}
      ${T(80, 40, 'なか', 'tx-s')}${T(240, 40, 'そと', 'tx-s')}
      ${cap('すきまから ぬける')}`,
  };
  F['blh-size'] = {
    alt: 'ヘリウムは げんし ひとつで とても ちいさい。くうきの ちっそや さんそは げんしが ふたつ つながって いる',
    svg: `${dot(90, 96, 8, HE)}${T(90, 140, 'ヘリウム', 'tx-s')}
      ${dot(200, 96, 16, AIR)}${dot(224, 96, 16, AIR)}${T(212, 140, 'ちっそ', 'tx-s')}
      ${dot(270, 70, 15, '#a9c9dc')}${dot(292, 70, 15, '#a9c9dc')}${T(281, 104, 'さんそ', 'tx-s')}
      ${cap('ヘリウムは とても ちいさい')}`,
  };
  F['blh-graham'] = {
    alt: 'かるい ヘリウムは、くうきの やく 3ばいの はやさで ゴムを ぬけて いく',
    svg: `${bar(110, 60, 180, 26, HE, 'ヘリウム', '')}${bar(110, 110, 60, 26, AIR, 'くうき', '')}${T(280, 54, '3ばい', 'tx-s')}
      ${cap('かるい ほど はやく ぬける')}`,
  };
  F['blh-night'] = {
    alt: 'ひとばん たつと、ヘリウムの ふうせんは しぼみ、くうきの ふうせんは ほとんど そのまま',
    svg: `${bal(80, 70, 34, C.red, { string: false })}${A('M126 70H150')}${bal(184, 80, 22, C.red, { string: false })}${T(130, 150, 'ヘリウム', 'tx-s')}
      ${bal(270, 70, 30, C.blue, { string: false })}${T(270, 150, 'くうき', 'tx-s')}
      ${cap('ひとばんで ちがいが でる')}`,
  };
  F['blh-stretch'] = {
    alt: 'ふくらませると ゴムが うすく のびて、すきまが ひろがり、なかから おし だす ちからも かかる',
    svg: `${memb(70, 100)}${T(78, 170, 'のびる まえ', 'tx-s')}<rect x="200" y="60" width="8" height="80" style="fill:#f0b3a6"/>${Array.from({ length: 4 }, (_, i) => `<rect x="200" y="${66 + i * 20}" width="8" height="8" style="fill:#ffffff"/>`).join('')}${T(204, 170, 'のびた あと', 'tx-s')}
      ${A('M120 100H170')}
      ${cap('のびると ぬけやすい')}`,
  };
  F['blh-foil'] = {
    alt: 'ぎんいろの ふうせんは、プラスチックの まくに きんぞくを つけた もので、ヘリウムが とおりにくい',
    svg: `${bal(90, 70, 34)}${T(90, 160, 'ゴム', 'tx-s')}
      <path d="M230 30Q270 30 270 70Q270 100 230 120Q190 100 190 70Q190 30 230 30Z" style="fill:#d5dbde;stroke:${C.gray};stroke-width:2"/><path d="M206 50q10 -10 24 -8" style="fill:none;stroke:#ffffff;stroke-width:4"/><path d="M230 120q-6 20 0 40" style="fill:none;stroke:${C.gray};stroke-width:1.5"/>${T(230, 170, 'ぎんいろ', 'tx-s')}
      ${cap('ぎんいろは ながもち')}`,
  };
  F['blh-warm'] = {
    alt: 'しぼみかけた ふうせんを あたためると、なかの つぶが はやく うごいて、すこし ふくらむ',
    svg: `${bal(90, 90, 26, C.red, { string: false })}${A('M130 90H170')}${bal(230, 86, 34, C.red, { string: false })}${dots([[220, 80], [240, 96], [232, 70]], HE, 4)}
      ${[0, 1, 2].map(i => `<path d="M${200 + i * 30} 160q-6 -8 0 -16t0 -16" style="fill:none;stroke:${C.orange};stroke-width:2.5"/>`).join('')}
      ${cap('あたためると すこし ふくらむ')}`,
  };
  F['blh-look'] = {
    alt: 'ヘリウムの ふうせんと いきの ふうせんを ならべ、よると あさで おおきさを くらべる',
    svg: `${bal(90, 70, 30)}${bal(160, 70, 30, C.blue, { string: false })}${moon(260, 50, 16)}${sun(270, 140, 12)}
      ${T(90, 170, 'ヘリウム', 'tx-s')}${T(160, 120, 'いき', 'tx-s')}
      ${cap('よると あさで くらべよう')}`,
  };

  // ---------- れきし（blhi-） ----------
  F['balloon-history'] = {
    alt: '1824ねん、ファラデーが ゴムの いた 2まいで、すいその ふくろを つくった',
    svg: `${yearTag(56, 34, '1824')}${adult(90, 74, 0.85)}<ellipse cx="200" cy="96" rx="50" ry="40" style="fill:#e9c9a0;stroke:#b9926a;stroke-width:3"/>${T(200, 100, 'すいそ', 'tx-s')}
      ${cap('ゴムの いたの ふくろ')}`,
  };
  F['blhi-faraday'] = {
    alt: 'ゴムの いたを 2まい かさねて、ふちを おしつけた。うちがわには こむぎこを まぶした',
    svg: `${yearTag(56, 34, '1824')}<ellipse cx="110" cy="100" rx="60" ry="40" style="fill:#e9c9a0"/><ellipse cx="116" cy="94" rx="60" ry="40" style="fill:#f1d9b8;stroke:#b9926a;stroke-width:3;stroke-dasharray:6 4"/>
      ${dots([[100, 90], [120, 100], [110, 80], [130, 88]], '#ffffff', 4)}${T(116, 160, 'こむぎこ', 'tx-s')}
      ${A('M190 96H220')}<ellipse cx="260" cy="96" rx="40" ry="48" style="fill:#e9c9a0;stroke:#b9926a;stroke-width:3"/>
      ${cap('2まいの ゴムを くっつける')}`,
  };
  F['blhi-hancock'] = {
    alt: '1825ねん、ゴムを あぶらに とかした えきを ちゅうしゃきの ような どうぐで ふくらませる セット。べたべたで においが した',
    svg: `${yearTag(56, 34, '1825')}<rect x="60" y="70" width="40" height="70" rx="6" style="fill:#d9c38f;stroke:${C.gray};stroke-width:2"/>${T(80, 160, 'ゴムの えき', 'tx-s')}
      <path d="M130 110H190M190 100v20" style="stroke:${C.gray};stroke-width:6"/><ellipse cx="230" cy="110" rx="34" ry="30" style="fill:#d9c38f"/>
      ${[0, 1, 2].map(i => `<path d="M${270 + i * 10} 80q-6 -10 0 -20" style="fill:none;stroke:${C.purple};stroke-width:2"/>`).join('')}
      ${cap('べたべた、においも')}`,
  };
  F['blhi-vulcan'] = {
    alt: '1839ねん、ゴムに いおうを いれて ねっすると、あつさ さむさに つよい ゴムに なった',
    svg: `${yearTag(56, 34, '1839')}<rect x="60" y="80" width="80" height="50" rx="8" style="fill:#c9a66b"/>${dot(100, 70, 10, HE)}${A('M150 105H190')}
      ${[0, 1, 2].map(i => `<path d="M${80 + i * 20} 160q-6 -8 0 -16" style="fill:none;stroke:${C.orange};stroke-width:3"/>`).join('')}
      ${chainP(200, 90, 5, C.brown, 20)}${chainP(200, 130, 5, '#c79a6b', 20)}<path d="M220 96V124M260 96V124" style="stroke:${HE};stroke-width:5"/>
      ${cap('いおうで つよい ゴムに')}`,
  };
  F['blhi-latex'] = {
    alt: 'むかしは ゴムを あぶらに とかした えき、いまは ゴムの つぶが みずに ちらばった ラテックスに ひたす',
    svg: `${tank(40, 80, 100, 70, '#d9c38f')}${T(90, 172, 'むかし：とかした ゴム', 'tx-s')}
      ${tank(190, 80, 100, 70, LATEX)}${dots([[210, 100], [240, 120], [270, 96], [220, 136], [262, 138]], '#e6d6ae', 6)}${T(240, 172, 'いま：ラテックス', 'tx-s')}
      ${A('M150 115H180')}`,
  };
  F['blhi-japan'] = {
    alt: 'にほんでは 1868ねんに よこはまで うられ、1876ねんから おまつりの やたいで うられる ように なった',
    svg: `${yearTag(56, 34, '1876')}<path d="M110 70h120l-10 20h-100z" style="fill:${C.red}"/><rect x="120" y="90" width="100" height="70" style="fill:#f6ead2;stroke:${C.gray};stroke-width:2"/>
      ${bal(140, 70, 14, C.yellow, { string: false })}${bal(170, 60, 14, C.blue, { string: false })}${bal(200, 70, 14, C.green, { string: false })}
      ${cap('おまつりの やたいへ')}`,
  };
  F['blhi-export'] = {
    alt: '1905ねんごろに くにの なかで つくりはじめ、1917ねんには やく 50まん グロス を がいこくへ うった',
    svg: `${yearTag(70, 34, '1905ごろ')}${yearTag(240, 34, '1917')}
      ${Array.from({ length: 12 }, (_, i) => flat(40 + (i % 6) * 22, 100 + Math.floor(i / 6) * 40, 0.4, [C.red, C.blue, C.yellow][i % 3])).join('')}
      <path d="M190 120q30 -30 70 -10" style="fill:none;stroke:${C.gray};stroke-width:2"/><path d="M200 140h90l-10 20h-70z" style="fill:${C.brown}"/>
      ${cap('くにで つくって、がいこくへ')}`,
  };
  F['blhi-table'] = {
    alt: 'ふうせんの れきし。1824ねん ファラデー、1825ねん ハンコックの セット、1839ねん かりゅう、1876ねん にほんの やたい、1905ねんごろ こくさん',
    svg: `<path d="M24 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[40, '1824', 'すいその ふくろ'], [100, '1825', 'セット'], [160, '1839', 'いおう'], [220, '1876', 'やたい'], [282, '1905', 'こくさん']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.brown, C.orange, C.yellow, C.red, C.green][i]}"/>${T(x, 78, y, 'tx-s')}${T(x, i % 2 ? 150 : 126, l, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの ふうせんに')}`,
  };
  F['blhi-look'] = {
    alt: 'ふうせんの ふくろの ひょうじで、つくった くにと ざいりょうを さがす',
    svg: `<rect x="70" y="40" width="120" height="120" rx="8" style="fill:#e8eef0;stroke:${C.gray};stroke-width:2"/>${flat(110, 100, 0.7)}${flat(150, 100, 0.7, C.blue)}<rect x="84" y="130" width="92" height="20" rx="3" style="fill:#ffffff"/>${T(130, 145, 'ざいりょう：？', 'tx-s')}
      <circle cx="240" cy="110" r="26" style="fill:none;stroke:${C.gray};stroke-width:3"/><path d="M258 128l20 20" style="stroke:${C.gray};stroke-width:5"/>
      ${cap('どこの くにで つくった？')}`,
  };

  // ---------- ことば（blw-） ----------
  F['balloon-words'] = {
    alt: 'バルーンは イタリアごの パッローネ「おおきな ボール」から',
    svg: `${dot(90, 100, 22, '#c9a66b')}${T(90, 150, 'palla', 'tx')}${T(150, 104, '＋おおきい', 'tx-s')}${dot(240, 96, 44, '#c9a66b')}${T(240, 170, 'pallone', 'tx')}`,
  };
  F['blw-pallone'] = {
    alt: 'palla は ボール。おおきい と いう いみを つけて pallone「おおきな ボール」。そこから balloon',
    svg: `${dot(60, 90, 16, '#c9a66b')}${T(60, 136, 'palla', 'tx-s')}${A('M86 90H112')}${dot(150, 90, 30, '#c9a66b')}${T(150, 140, 'pallone', 'tx-s')}${A('M190 90H216')}${bal(258, 80, 30)}${T(258, 160, 'balloon', 'tx-s')}
      ${cap('「おおきな ボール」から')}`,
  };
  F['blw-meaning'] = {
    alt: 'balloon の いみの うつりかわり。1570ねんだい かわの ボールの きゅうぎ、1784ねん ききゅう、1858ねん おもちゃの ふうせん',
    svg: `${dot(60, 86, 22, '#b0835a')}${T(60, 136, '1570ねんだい', 'tx-s')}${T(60, 154, 'きゅうぎ', 'tx-s')}
      <path d="M140 50q20 -24 40 0q4 30 -20 46q-24 -16 -20 -46z" style="fill:${C.blue}"/><rect x="152" y="100" width="16" height="12" style="fill:${C.brown}"/>${T(160, 136, '1784ねん', 'tx-s')}${T(160, 154, 'ききゅう', 'tx-s')}
      ${bal(260, 70, 22)}${T(260, 136, '1858ねん', 'tx-s')}${T(260, 154, 'おもちゃ', 'tx-s')}
      ${cap('ボール → ききゅう → ふうせん')}`,
  };
  F['blw-speech'] = {
    alt: 'まんがの ふきだしも えいごで balloon と いう（1844ねんから）',
    svg: `${face(90, 120, 1.6)}${say(140, 40, 140, 60, 'balloon', 120, 110)}
      ${cap('ふきだしも バルーン')}`,
  };
  F['blw-kikyu'] = {
    alt: 'にほんごの「ふうせん」には、そらを とぶ「ききゅう」の いみも ある',
    svg: `${bal(80, 80, 30)}${T(80, 170, 'ゴムの ふうせん', 'tx-s')}
      <path d="M200 40q30 -36 60 0q6 44 -30 70q-36 -26 -30 -70z" style="fill:${C.yellow}"/><path d="M216 112h28v18h-28z" style="fill:${C.brown}"/><path d="M220 110l-4 -8M240 110l4 -8" style="stroke:${C.gray};stroke-width:2"/>${T(230, 170, 'ききゅう', 'tx-s')}`,
  };
  F['blw-spring'] = {
    alt: '「ふうせん」は はるの きご',
    svg: `${bal(160, 70, 34, C.pink)}${[[60, 60], [90, 140], [250, 50], [270, 130], [220, 160]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-6" rx="4" ry="7" transform="rotate(${a})" style="fill:#f4c6cf"/>`).join('')}</g>`).join('')}
      ${cap('はるの ことば')}`,
  };
  F['blw-kami'] = {
    alt: 'いろがみを はなびらの かたちに はりあわせ、ちいさな あなから いきを ふきこむ かみふうせん',
    svg: `<circle cx="160" cy="96" r="56" style="fill:#f6ead2"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M160 40Q${120 + i * 16} 96 160 152" style="fill:none;stroke:${[C.red, C.yellow, C.blue, C.green, C.pink, C.purple][i]};stroke-width:10;opacity:.75"/>`).join('')}<circle cx="160" cy="42" r="5" style="fill:#ffffff;stroke:${C.gray}"/>
      ${cap('かみふうせん')}`,
  };
  F['blw-look'] = {
    alt: 'おみせの かんばんや えほんで、「バルーン」と「ふうせん」の どっちが つかわれて いるか さがす',
    svg: `<rect x="40" y="40" width="110" height="50" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(95, 72, 'バルーン', 'tx-s')}
      <rect x="170" y="40" width="110" height="50" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(225, 72, 'ふうせん', 'tx-s')}
      ${bal(95, 126, 18)}${bal(225, 126, 18, C.blue)}
      ${cap('どっちの ことば？')}`,
  };

  // ---------- くるまの なか（blc-） ----------
  const car = (inner = '') => `<rect x="30" y="40" width="260" height="120" rx="18" style="fill:#f3f6f7;stroke:${C.gray};stroke-width:3"/><path d="M30 160H290" style="stroke:${C.gray};stroke-width:3"/><circle cx="80" cy="168" r="14" style="fill:#4a4a4a"/><circle cx="240" cy="168" r="14" style="fill:#4a4a4a"/>${T(300, 30, 'まえ→', 'tx-s', 'end')}${inner}`;
  const pend = (ang) => { const r = ang * Math.PI / 180, x = 110 + 50 * Math.sin(r), y = 44 + 50 * Math.cos(r); return `<path d="M110 44L${x} ${y}" style="stroke:${C.gray};stroke-width:2"/><circle cx="${x}" cy="${y}" r="9" style="fill:#4a4a4a"/>`; };
  const tball = (ang) => { const r = ang * Math.PI / 180, x = 220 + 70 * Math.sin(r), y = 158 - 70 * Math.cos(r); return `<path d="M220 158L${x} ${y + 22}" style="stroke:${C.gray};stroke-width:1.5"/><ellipse cx="${x}" cy="${y}" rx="18" ry="21" style="fill:${C.red}"/>`; };
  const airDots = (dir) => Array.from({ length: 28 }, (_, i) => { const col = i % 7, row = Math.floor(i / 7); const t = Math.pow(col / 6, 1.7); const x = dir > 0 ? 48 + 228 * t : 276 - 228 * t; return `<circle cx="${x}" cy="${60 + row * 26}" r="3" style="fill:${AIR}"/>`; }).join('');
  F['blc-weight'] = {
    alt: 'くるまが はしりだすと、つるした おもりは とりのこされて うしろに ふれる',
    svg: `${car(`${pend(-24)}`)}${A('M210 100H270')}${T(240, 90, 'はしりだす', 'tx-s')}
      ${cap('おもりは うしろへ')}`,
  };
  F['blc-forward'] = {
    alt: 'くるまが はしりだすと、ゆかに つないだ ヘリウム ふうせんは まえに かたむく',
    svg: `${car(`${pend(-24)}${tball(24)}`)}
      ${cap('ふうせんは まえへ')}`,
  };
  F['blc-air'] = {
    alt: 'くるまの なかの くうきも とりのこされて うしろに より、うしろの あつりょくが たかく なる',
    svg: `${car(airDots(1.4))}${T(70, 30, 'こみあう', 'tx-s')}
      ${cap('くうきが うしろに よる')}`,
  };
  F['blc-push'] = {
    alt: 'うしろから おす くうきの ちからが、まえから おす ちからより すこし つよく、ふうせんは まえに おされる',
    svg: `${car(`${airDots(1.4)}${tball(20)}`)}${A('M150 90H185')}${A('M150 110H185')}<path d="M290 100H262" class="arw" style="stroke-width:1.2"/>
      ${cap('うしろから つよく おす')}`,
  };
  F['blc-same'] = {
    alt: 'ふだんは したの くうきの あつりょくが たかく、ふうせんは うえに おされて うかぶ。はしりだすと たかい ところが うしろにも ずれる',
    svg: `<rect x="30" y="30" width="110" height="140" rx="8" style="fill:#f3f6f7;stroke:${C.gray};stroke-width:2"/>${[44, 80, 108, 128, 144, 156].map(y => [44, 72, 100, 128].map(x => `<circle cx="${x}" cy="${y}" r="3" style="fill:${AIR}"/>`).join('')).join('')}${bal(85, 90, 16, C.red, { string: false })}${A('M85 140V116')}
      <rect x="180" y="30" width="110" height="140" rx="8" style="fill:#f3f6f7;stroke:${C.gray};stroke-width:2"/>${bal(250, 80, 16, C.red, { string: false })}<path d="M210 140L240 106" class="arw"/>
      ${T(85, 186, 'ふだん：うえへ', 'tx-s')}${T(235, 186, 'はしりだす：ななめまえ', 'tx-s')}`,
  };
  F['blc-brake'] = {
    alt: 'ブレーキを かけると、くうきが まえに より、ふうせんは うしろへ、おもりは まえへ ふれる',
    svg: `${car(`${airDots(-1.4)}${pend(24)}${tball(-22)}`)}${T(200, 30, 'ブレーキ', 'tx-s')}
      ${cap('ブレーキでは ぎゃく')}`,
  };
})();
