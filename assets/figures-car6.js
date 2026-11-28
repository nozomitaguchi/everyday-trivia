// くるま (6): くるまの ことば（わ → ぎっしゃ → じんりきしゃ → じどうしゃ）、ハンドルの ロック、ばんごうとう。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, car, rear, person, kid, eye, plate } = window.AHA_CAR;
  // しゃりん。まんなかの ぼう（しんぼう）の まわりを まわる
  const wheel = (x, y, r = 30, spokes = 8, cls = 'brown') => {
    let s = '';
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2;
      s += `M${x} ${y}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`;
    }
    return `<circle class="ln" cx="${x}" cy="${y}" r="${r}" style="stroke-width:5"/><path class="ln thin" d="${s}"/><circle class="${cls}" cx="${x}" cy="${y}" r="${r * 0.2}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r * 0.2}"/>`;
  };
  const spin = (x, y, r) => `<path class="ln thin s-red" d="M${x + r + 8} ${y - 10}a${r + 10} ${r + 10} 0 0 1 -6 ${r + 4}" style="stroke-width:2.5"/><path d="M${x + r - 2} ${y + r - 2}l10 -2 -4 9Z" style="fill:#c9634e"/>`;
  // うし
  const ox = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="coal" d="M-30 -30h44q8 0 10 8l2 22h-6l-2-14h-40l-2 14h-6l0-22q0-8 0-8Z"/>
    <path class="coal" d="M18 -32q10-6 18 0l4 12q-4 6-12 4l-10-6Z"/><path class="ln thin" d="M24 -34l-2-8M32 -34l4-7"/>
    <circle class="white" cx="31" cy="-25" r="2"/></g>`;
  // ぎっしゃ（うしが ひく きぞくの くるま）
  const gissha = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="purple" d="M-40 -70h70l6 10v40h-82v-40Z"/><path class="ln thin" d="M-40 -70h70l6 10v40h-82v-40Z"/>
    <path class="pale" d="M-48 -74q38-14 88 0v6h-88Z"/><path class="ln thin" d="M-48 -74q38-14 88 0v6h-88Z"/>
    <path class="ln" d="M36 -30h56"/>
    ${wheel(-6, -14, 22, 10)}</g>`;
  // じんりきしゃ
  const rickshaw = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="red" d="M-36 -60q-6 26 6 36h30v-10h-24q-6-10 0-26Z"/><path class="ln thin" d="M-36 -60q-6 26 6 36h30v-10h-24q-6-10 0-26Z"/>
    <path class="ln" d="M-4 -30h70"/>
    ${wheel(-16, -18, 22, 10)}
    <g transform="translate(78 0)"><circle class="pale" cx="0" cy="-58" r="8"/><circle class="ln thin" cx="0" cy="-58" r="8"/>
    <path class="blue" d="M-8 -48h14l2 22h-16Z"/><path class="ln thin" d="M-8 -48h14l2 22h-16Z"/><path class="ln thin" d="M-4 -26l-6 26M4 -26l8 26M-6 -42l-12 10"/></g></g>`;
  const card = (x, y, w, h, cls = 'bg') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>`;

  // ---------- くるまの ことば ----------
  F['car-words'] = {
    alt: 'くるまは、もとはまわるわ（しゃりん）のこと。しゃりんですすむのりもの、そしていまはじどうしゃをさすようになった',
    box: '0 0 320 170',
    svg: `
      ${wheel(56, 80, 32)}${spin(56, 80, 32)}
      ${T(56, 140, 'もとは「わ」', 'tx')}
      ${A('M104 80h40')}
      ${car(170, 110, 0.85, 'blue', false)}
      ${T(232, 140, 'いまは じどうしゃ', 'tx')}`,
  };
  F['car-words-wheel-first'] = {
    alt: 'じしょのいちばんめのくるまのいみは、しんぼうのまわりをまわるわ。のりものはにばんめのいみ',
    box: '0 0 320 200',
    svg: `
      ${card(10, 10, 145, 180)}${card(165, 10, 145, 180)}
      ${T(82, 36, '1ばんめの いみ', 'tx')}${T(238, 36, '2ばんめの いみ', 'tx')}
      ${wheel(82, 104, 36)}${spin(82, 104, 36)}
      ${T(82, 170, 'まわる わ', 'tx-s')}
      <path class="yellow" d="M196 120h70v-30h-70Z"/><path class="ln thin" d="M196 120h70v-30h-70Z"/><path class="ln" d="M266 104h30"/>
      ${wheel(214, 132, 16, 8)}${wheel(250, 132, 16, 8)}
      ${T(238, 170, 'わで すすむ のりもの', 'tx-s')}`,
  };
  F['car-words-nara'] = {
    alt: 'ならじだいのしょうそういんのもんじょでは、かんじのおとをかりて「くるま」とかいている',
    box: '0 0 320 190',
    svg: `
      <rect class="pale" x="40" y="20" width="110" height="150" rx="4"/><rect class="ln thin" x="40" y="20" width="110" height="150" rx="4"/>
      ${[0, 1].map(i => `<path class="ln thin s-soft" d="M${54 + i * 86} 36v118"/>`).join('')}
      <rect class="white" x="74" y="40" width="36" height="120" rx="4"/><rect class="ln thin" x="74" y="40" width="36" height="120" rx="4"/>
      <text class="tx-b" x="92" y="72" text-anchor="middle" style="font-size:26px">久</text><text class="tx-b" x="92" y="110" text-anchor="middle" style="font-size:26px">流</text><text class="tx-b" x="92" y="148" text-anchor="middle" style="font-size:26px">末</text>
      ${T(124, 68, 'く', 'tx-s')}${T(124, 106, 'る', 'tx-s')}${T(124, 144, 'ま', 'tx-s')}
      ${T(230, 60, 'ならじだいの', 'tx-s')}${T(230, 78, 'かきもの', 'tx-s')}
      ${T(230, 112, 'かんじの おとを', 'tx')}${T(230, 132, 'かりて「くるま」', 'tx')}`,
  };
  F['car-words-timeline'] = window.AHA_TIMELINE([
    { y: 'むかし', t: 'まわる わ（しゃりん）', c: 'brown' },
    { y: 'なら', t: 'わで すすむ のりもの' },
    { y: 'へいあん', t: 'うしが ひく ぎっしゃ', c: 'purple' },
    { y: '1872', t: 'めいじは じんりきしゃ（「俥」）', c: 'red' },
    { y: '1935', t: 'じどうしゃを「クルマ」と よむ', c: 'blue' },
    { y: 'いま', t: 'くるま ＝ じどうしゃ', c: 'green' },
  ], 'くるまのいみのうつりかわり。もとはまわるわ。ならじだいにわですすむのりもの。へいあんはうしがひくぎっしゃ。1872ねんのめいじはじんりきしゃ。1935ねんごろじどうしゃをクルマとよむ。いまはくるまといえばじどうしゃ');
  F['car-words-gissha'] = {
    alt: 'へいあんじだいのものがたりで「みくるま」といえば、うしがひくきぞくののりもの、ぎっしゃのこと',
    box: '0 0 320 170',
    svg: `
      ${ox(250, 130, 1.1)}${gissha(110, 140, 1.1)}
      ${T(160, 30, 'へいあんの「くるま」＝ ぎっしゃ', 'tx')}
      ${T(270, 160, 'うし', 'tx-s')}`,
  };
  F['car-words-jinrikisha'] = {
    alt: 'めいじじだいのくるまはじんりきしゃ。ひとがひいてはしる。じんりきしゃを1じでかく「俥」は、にほんでつくったじ',
    box: '0 0 320 190',
    svg: `
      ${rickshaw(70, 150, 1.05)}
      ${T(100, 30, 'めいじの「くるま」', 'tx')}
      ${card(220, 40, 84, 96, 'pale')}<rect class="ln thin" x="220" y="40" width="84" height="96" rx="10"/>
      <text class="tx-b" x="262" y="104" text-anchor="middle" style="font-size:44px">俥</text>
      ${T(262, 160, 'にほんで', 'tx-s')}${T(262, 176, 'つくった じ', 'tx-s')}`,
  };
  F['car-words-kuruma-ruby'] = {
    alt: '1935ねんごろのしょうせつでは、かんじは「じどうしゃ」なのに、よみを「クルマ」とふっている',
    box: '0 0 320 180',
    svg: `
      <rect class="pale" x="110" y="14" width="100" height="156" rx="4"/><rect class="ln thin" x="110" y="14" width="100" height="156" rx="4"/>
      <text class="tx-b" x="150" y="62" text-anchor="middle" style="font-size:30px">自</text>
      <text class="tx-b" x="150" y="106" text-anchor="middle" style="font-size:30px">動</text>
      <text class="tx-b" x="150" y="150" text-anchor="middle" style="font-size:30px">車</text>
      ${T(186, 72, 'ク', 'tx-s')}${T(186, 106, 'ル', 'tx-s')}${T(186, 140, 'マ', 'tx-s')}
      <path class="ln s-red" d="M196 52v100" style="stroke-width:2"/>
      ${T(56, 80, 'じは', 'tx-s')}${T(56, 98, 'じどうしゃ', 'tx')}
      ${T(268, 80, 'よみは', 'tx-s')}${T(268, 98, 'クルマ', 'tx')}`,
  };
  F['car-words-kanji'] = {
    alt: 'かんじの「車」は、くるまのかたちをえにかいてできたじ。ふるいじたいには、うしやうまをつなぐながいぼう（ながえ）もかきくわえてある',
    box: '0 0 320 190',
    svg: `
      ${card(10, 10, 145, 170)}${card(165, 10, 145, 170)}
      ${T(82, 36, 'くるまの かたち', 'tx')}
      <path class="ln" d="M82 52v100"/>
      <rect class="brown" x="60" y="82" width="44" height="40" rx="3"/><rect class="ln thin" x="60" y="82" width="44" height="40" rx="3"/>
      <rect class="coal" x="54" y="56" width="56" height="10" rx="4"/><rect class="coal" x="54" y="138" width="56" height="10" rx="4"/>
      ${T(82, 172, 'くるまの え', 'tx-s')}
      ${A('M150 100h26')}
      <text class="tx-b" x="238" y="122" text-anchor="middle" style="font-size:64px">車</text>
      ${T(238, 166, 'かたちから できた じ', 'tx-s')}`,
  };
  F['car-words-1898'] = {
    alt: '1898ねん2がつのしんぶんに「ばしゃのかわりのじどうしゃ」とでたのが、じどうしゃということばのいちばんふるいれい',
    box: '0 0 320 190',
    svg: `
      <rect class="pale" x="20" y="16" width="130" height="160" rx="4"/><rect class="ln thin" x="20" y="16" width="130" height="160" rx="4"/>
      ${T(85, 40, 'しんぶん', 'tx-s')}
      ${[0, 1, 2, 3, 4].map(i => `<path class="ln thin s-soft" d="M36 ${60 + i * 22}h98"/>`).join('')}
      <rect class="yellow" x="34" y="92" width="102" height="26" rx="4"/>${T(85, 110, 'じどうしゃ', 'tx-k')}
      ${T(235, 40, '1898ねん', 'tx-b')}
      <g transform="translate(176 120)"><path class="ln" d="M0 0h44"/>${wheel(36, 6, 12, 6)}<path class="gray" d="M20 -30h36v26h-36Z"/><path class="ln thin" d="M20 -30h36v26h-36Z"/></g>
      ${T(250, 160, 'ばしゃの かわり', 'tx')}`,
  };
  F['car-words-two-kanji'] = {
    alt: 'じどうしゃは「どう」のじを「はたらく」の「働」でかくこともあった。1920ねんのあくたがわりゅうのすけのしょうせつにも「じどうしゃ（働）」',
    box: '0 0 320 170',
    svg: `
      ${card(10, 14, 145, 140)}${card(165, 14, 145, 140)}
      <text class="tx-b" x="82" y="86" text-anchor="middle" style="font-size:34px">自動車</text>
      ${T(82, 124, 'いまの かきかた', 'tx-s')}
      <text class="tx-b" x="238" y="86" text-anchor="middle" style="font-size:34px">自働車</text>
      ${T(238, 124, '1920ねんの', 'tx-s')}${T(238, 140, 'しょうせつにも', 'tx-s')}`,
  };
  F['car-words-automobile'] = {
    alt: 'えいごのオートモービルは、オート（みずから）とモービル（うごきうる）のくみたて。にほんごのじ・どう・しゃとおなじくみたて',
    box: '0 0 320 190',
    svg: `
      <rect class="blue" x="20" y="30" width="120" height="44" rx="8"/>${T(80, 58, 'オート', 'tx-w')}
      <rect class="green" x="180" y="30" width="120" height="44" rx="8"/>${T(240, 58, 'モービル', 'tx-w')}
      ${T(160, 58, '＋', 'tx-b')}
      ${T(80, 96, 'みずから', 'tx')}${T(240, 96, 'うごきうる', 'tx')}
      <path class="ln thin dash" d="M80 106v20M240 106v20"/>
      <rect class="pale" x="40" y="128" width="80" height="44" rx="8"/>${T(80, 156, 'じ', 'tx-b')}
      <rect class="pale" x="140" y="128" width="80" height="44" rx="8"/>${T(180, 156, 'どう', 'tx-b')}
      <rect class="pale" x="240" y="128" width="64" height="44" rx="8"/>${T(272, 156, 'しゃ', 'tx-b')}`,
  };
  F['car-words-definition'] = {
    alt: 'じしょのじどうしゃは、エンジンなどをのせてみちをはしるくるま。わが2ついじょうのもののまとめたなまえなので、オートバイもなかま。レールをつかうでんしゃははいらない',
    box: '0 0 320 200',
    svg: `
      ${car(20, 80, 0.7, 'blue', false)}
      <g transform="translate(150 80)"><path class="red" d="M0 -26h30l14 12h-50Z"/><path class="ln thin" d="M0 -26h30l14 12h-50Z"/>${wheel(-4, -6, 12, 6)}${wheel(40, -6, 12, 6)}</g>
      <circle class="green" cx="250" cy="52" r="14"/><path class="ln" style="stroke:#fff" d="M243 52l5 5 9-9"/>
      ${T(130, 112, 'みちを はしる ＝ じどうしゃの なかま', 'tx-s')}
      <path class="ln" d="M20 172h200" style="stroke-width:3"/><path class="ln thin" d="M30 176v8M60 176v8M90 176v8M120 176v8M150 176v8M180 176v8M210 176v8"/>
      <rect class="yellow" x="40" y="136" width="150" height="32" rx="6"/><rect class="ln thin" x="40" y="136" width="150" height="32" rx="6"/>
      <circle class="red" cx="250" cy="152" r="14"/><path class="ln" style="stroke:#fff" d="M244 146l12 12M256 146l-12 12"/>
      ${T(282, 190, 'レールは べつ', 'tx-s')}`,
  };
  F['car-words-look'] = {
    alt: 'まちの「車」のじをさがす。ちゅうしゃじょうはじどうしゃ。はぐるまやかざぐるまは、まわるわのほう',
    box: '0 0 320 210',
    svg: `
      ${card(10, 10, 145, 168)}${card(165, 10, 145, 168)}
      ${T(82, 34, 'のりもの', 'tx')}${T(238, 34, 'まわる わ', 'tx')}
      <rect class="blue" x="52" y="54" width="60" height="60" rx="8"/><text class="tx-w" x="82" y="98" text-anchor="middle" style="font-size:34px">P</text>
      ${T(82, 140, 'ちゅうしゃじょう', 'tx-s')}
      <g transform="translate(206 86)">${wheel(0, 0, 20, 8, 'gray')}</g>
      <g transform="translate(272 86)"><path class="red" d="M0 0l-22-6 4-16Z"/><path class="yellow" d="M0 0l6-22 16 4Z"/><path class="green" d="M0 0l22 6-4 16Z"/><path class="blue" d="M0 0l-6 22-16-4Z"/><path class="ln thin" d="M0 0v50"/></g>
      ${T(206, 140, 'はぐるま', 'tx-s')}${T(272, 160, 'かざぐるま', 'tx-s')}
      ${T(160, 200, 'どっちの「くるま」？', 'tx')}`,
  };

  // ---------- ハンドルの ロック ----------
  F['car-key-steering-lock'] = {
    alt: 'かぎをロックにしてぬくと、エンジンだけでなくハンドルもうごかないようにロックされる',
    box: '0 0 320 204',
    svg: `
      <circle class="ln" cx="100" cy="100" r="56" style="stroke-width:10"/><path class="ln" d="M100 100V44M100 100l-48 28M100 100l48 28" style="stroke-width:7"/>
      <circle class="gray" cx="100" cy="100" r="14"/><circle class="ln thin" cx="100" cy="100" r="14"/>
      <g transform="translate(100 100)"><rect class="yellow" x="-14" y="-6" width="28" height="22" rx="3"/><path class="ln" d="M-8 -6v-8a8 8 0 0 1 16 0v8"/></g>
      <path class="ln thin s-red" d="M70 176a80 80 0 0 0 60 0" style="stroke-width:3"/>
      <circle class="red" cx="100" cy="184" r="11"/><path class="ln" style="stroke:#fff" d="M94 178l12 12M106 178l-12 12"/>
      ${T(240, 70, 'ロックで', 'tx')}${T(240, 92, 'ぬくと', 'tx')}
      ${T(240, 130, 'ハンドルも', 'tx')}${T(240, 152, 'まわらない', 'tx')}`,
  };

  // ---------- ばんごうとう ----------
  F['plate-lamp-white'] = {
    alt: 'よるでもナンバーがよめるように、ナンバーのうえなどにしろいばんごうとうがあり、プレートをてらす',
    box: '0 0 320 200',
    svg: `
      <rect class="coal" x="0" y="0" width="320" height="200" rx="10"/>
      <rect class="gray" x="60" y="40" width="200" height="130" rx="14"/>
      <rect class="white" x="140" y="58" width="40" height="10" rx="3"/>
      <path d="M144 68l-34 70h100l-34-70Z" style="fill:#fff6cf;opacity:.55"/>
      ${plate(112, 104, '#ffffff', '#2e8a63', '12-34', 96)}
      ${T(160, 190, 'しろい ばんごうとう', 'tx-w')}`,
  };
})();
