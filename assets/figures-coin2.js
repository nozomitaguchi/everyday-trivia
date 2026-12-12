// こうか (2): きほん（だれが つくって だれが だす、きんぞく、にじゅうまい）と つくりかた（とかす→のばす→うちぬく→ふち→やわらかく→あらう→もよう→かぞえる）。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, eye, ok, ng, q, person } = window.AHA_CAR;
  const SIL = '#cfd3cf', ALU = '#e8ebe8', BRASS = '#e5b844', BRONZE = '#b0835a', NB = '#d8c27a';
  const cp = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const coin = (cx, cy, r, fill, h = 0, giza = false, sq = false) => {
    const hole = h ? (sq ? `M${cx - h} ${cy - h}h${2 * h}v${2 * h}h${-2 * h}Z` : cp(cx, cy, h)) : '';
    let g = '';
    if (giza) {
      const n = Math.round(r * 1.6);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
        g += `M${(cx + c * r).toFixed(1)} ${(cy + s * r).toFixed(1)}L${(cx + c * (r - 3)).toFixed(1)} ${(cy + s * (r - 3)).toFixed(1)}`;
      }
    }
    return `<path d="${cp(cx, cy, r)}${hole}" style="fill:${fill};fill-rule:evenodd"/>
      <circle class="ln thin" cx="${cx}" cy="${cy}" r="${r}"/>
      <circle class="ln thin s-soft" cx="${cx}" cy="${cy}" r="${(r * 0.82).toFixed(1)}" style="opacity:.5"/>
      ${h ? (sq ? `<rect class="ln thin" x="${cx - h}" y="${cy - h}" width="${2 * h}" height="${2 * h}"/>` : `<circle class="ln thin" cx="${cx}" cy="${cy}" r="${h}"/>`) : ''}
      ${g ? `<path class="ln thin" d="${g}" style="stroke-width:1"/>` : ''}`;
  };
  const gizaLines = (cx, cy, r) => { let g = ''; const n = Math.round(r * 1.6); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a); g += `M${(cx + c * r).toFixed(1)} ${(cy + sn * r).toFixed(1)}L${(cx + c * (r - 3)).toFixed(1)} ${(cy + sn * (r - 3)).toFixed(1)}`; } return `<path class="ln thin" d="${g}" style="stroke-width:1"/>`; };
  // ごひゃくえん（そとの リングと なかの いろが ちがう）
  const c500 = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${NB}"/><circle cx="${cx}" cy="${cy}" r="${(r * 0.66).toFixed(1)}" style="fill:${SIL}"/>
    <circle class="ln thin" cx="${cx}" cy="${cy}" r="${r}"/><circle class="ln thin" cx="${cx}" cy="${cy}" r="${(r * 0.66).toFixed(1)}"/>${gizaLines(cx, cy, r)}`;
  const MM = 2.9;
  const yen = { 1: [20, ALU, 0, false], 5: [22, BRASS, 5, false], 10: [23.5, BRONZE, 0, false], 50: [21, SIL, 4, true], 100: [22.6, SIL, 0, true] };
  const nowCoin = (k, cx, cy, s = MM) => (k === 500 ? c500(cx, cy, (26.5 * s) / 2) : (([d, f, h, gz]) => coin(cx, cy, (d * s) / 2, f, (h * s) / 2, gz))(yen[k]));
  const name = { 1: 'いちえん', 5: 'ごえん', 10: 'じゅうえん', 50: 'ごじゅうえん', 100: 'ひゃくえん', 500: 'ごひゃくえん' };
  // こうじょう
  const factory = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="gray" d="M0 0v-50l24-16v16l24-16v16l24-16v66Z"/><path class="ln thin" d="M0 0v-50l24-16v16l24-16v16l24-16v66Z"/>
    <rect class="brown" x="56" y="-96" width="10" height="30"/><rect class="ln thin" x="56" y="-96" width="10" height="30"/>
    <rect class="glass" x="8" y="-30" width="14" height="12"/><rect class="glass" x="30" y="-30" width="14" height="12"/><rect class="glass" x="52" y="-30" width="14" height="12"/></g>`;
  const bank = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="pale" d="M-36 -44l36-20 36 20Z"/><path class="ln thin" d="M-36 -44l36-20 36 20Z"/>
    <rect class="white" x="-32" y="-44" width="64" height="44"/><rect class="ln thin" x="-32" y="-44" width="64" height="44"/>
    <path class="ln thin" d="M-22 -38v32M-8 -38v32M8 -38v32M22 -38v32"/></g>`;
  const bill = (x, y, w = 70, h = 36, cls = 'pale') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><circle class="ln thin s-soft" cx="${x + w * 0.72}" cy="${y + h / 2}" r="${h * 0.3}"/>`;
  window.AHA_COIN = { coin, c500, nowCoin, name, factory, bank, bill, SIL, ALU, BRASS, BRONZE, NB, MM };

  // ---------- きほん ----------
  F['coin-basics'] = {
    alt: 'いまの にほんの こうかは ろくしゅるい。いちえん・ごえん・じゅうえん・ごじゅうえん・ひゃくえん・ごひゃくえん',
    box: '0 0 320 220',
    svg: `
      ${nowCoin(1, 60, 54)}${nowCoin(5, 160, 54)}${nowCoin(10, 260, 54)}
      ${T(60, 102, 'いちえん', 'tx-s')}${T(160, 102, 'ごえん', 'tx-s')}${T(260, 102, 'じゅうえん', 'tx-s')}
      ${nowCoin(50, 60, 152)}${nowCoin(100, 160, 152)}${nowCoin(500, 260, 152)}
      ${T(60, 204, 'ごじゅうえん', 'tx-s')}${T(160, 204, 'ひゃくえん', 'tx-s')}${T(260, 204, 'ごひゃくえん', 'tx-s')}`,
  };

  F['coin-basics-six-law'] = {
    alt: 'こうかの しゅるいは ほうりつで ろくしゅるいと きまって いる',
    box: '0 0 320 190',
    svg: `
      <rect class="white" x="22" y="30" width="96" height="124" rx="4"/><rect class="ln thin" x="22" y="30" width="96" height="124" rx="4"/>
      ${T(70, 54, 'ほうりつ', 'tx')}
      <path class="ln thin s-soft" d="M36 72h68M36 88h68M36 104h68M36 120h50"/>
      ${A('M130 92h26')}
      ${[1, 5, 10, 50, 100, 500].map((k, i) => nowCoin(k, 190 + (i % 3) * 46, 66 + Math.floor(i / 3) * 56, 1.55)).join('')}
      ${T(236, 176, 'ろくしゅるい', 'tx')}`,
  };

  F['coin-basics-metals'] = {
    alt: 'こうかの いろは まぜる きんぞくで ちがう。いちえんは アルミニウム、ごえんは おうどう、じゅうえんは せいどう、ごじゅうえんと ひゃくえんは はくどう',
    box: '0 0 320 200',
    svg: `
      ${nowCoin(1, 44, 70, 2.3)}${nowCoin(5, 120, 70, 2.3)}${nowCoin(10, 196, 70, 2.3)}${nowCoin(100, 272, 70, 2.3)}
      ${T(44, 116, 'アルミ', 'tx-s')}${T(120, 116, 'おうどう', 'tx-s')}${T(196, 116, 'せいどう', 'tx-s')}${T(272, 116, 'はくどう', 'tx-s')}
      ${T(44, 134, 'いちえん', 'tx-s')}${T(120, 134, 'ごえん', 'tx-s')}${T(196, 134, 'じゅうえん', 'tx-s')}${T(272, 134, '50・100えん', 'tx-s')}
      ${T(160, 176, 'まぜる きんぞくで いろが ちがう', 'tx')}`,
  };

  const bar = (x, y, w, parts) => { let cx = x; return parts.map(([v, cls, lab]) => { const ww = (w * v) / 1000; const r = `<rect class="${cls}" x="${cx}" y="${y}" width="${ww}" height="18"/><rect class="ln thin" x="${cx}" y="${y}" width="${ww}" height="18"/>${ww > 34 ? T(cx + ww / 2, y + 13, lab, 'tx-k') : ''}`; cx += ww; return r; }).join(''); };
  F['coin-basics-copper-color'] = {
    alt: 'いちえんの ほかは、どれも どうが はんぶんより おおい。ごえんは 1000の うち 600から700、じゅうえんは 950、ごじゅうえんと ひゃくえんは 750が どう',
    box: '0 0 320 190',
    svg: `
      ${T(160, 22, 'どうの わりあい（1000の うち）', 'tx-s')}
      ${coin(30, 52, 13, BRASS)}${bar(56, 43, 250, [[650, 'brown', 'どう'], [350, 'yellow', 'あえん']])}
      ${coin(30, 92, 13, BRONZE)}${bar(56, 83, 250, [[950, 'brown', 'どう'], [50, 'gray', '']])}
      ${coin(30, 132, 13, SIL, 0, true)}${bar(56, 123, 250, [[750, 'brown', 'どう'], [250, 'gray', 'ニッケル']])}
      <path class="ln thin dash s-red" d="M181 36v112"/>${T(181, 168, 'はんぶん', 'tx-s')}`,
  };

  F['coin-basics-500-layers'] = {
    alt: 'いまの ごひゃくえんだまは、2しゅるいの きんぞくを かさねた えんばんを、べつの きんぞくの リングに はめこんで いる',
    box: '0 0 320 200',
    svg: `
      <rect class="gray" x="30" y="58" width="90" height="10" rx="2"/><rect class="brown" x="30" y="68" width="90" height="12"/><rect class="gray" x="30" y="80" width="90" height="10" rx="2"/>
      <rect class="ln thin" x="30" y="58" width="90" height="32" rx="2"/>
      ${T(75, 44, 'かさねた えんばん', 'tx-s')}
      ${A('M128 74h22')}
      ${c500(220, 80, 50)}
      <path class="ln thin s-soft" d="M262 40l20-16M220 80l52 60"/>
      ${T(286, 20, 'リング', 'tx-s')}${T(282, 154, 'なか', 'tx-s')}
      ${T(160, 186, 'みっつの きんぞく', 'tx')}`,
  };

  F['coin-basics-who-makes'] = {
    alt: 'こうかを つくるのは ぞうへいきょく。だすのは くに。つくった こうかを にっぽんぎんこうに わたす',
    box: '0 0 320 200',
    svg: `
      ${factory(16, 140, 1)}${T(52, 164, 'ぞうへいきょく', 'tx-s')}${T(52, 180, 'つくる', 'tx')}
      ${coin(118, 112, 12, BRASS, 3)}${coin(132, 122, 12, SIL)}
      ${A('M150 116h40')}
      ${bank(250, 140, 1)}${T(250, 164, 'にっぽんぎんこう', 'tx-s')}
      ${T(160, 30, 'だすのは くに', 'tx')}
      <path class="ln thin dash s-soft" d="M160 40v52"/>`,
  };

  F['coin-basics-becomes-money'] = {
    alt: 'ぞうへいきょくの なかに ある あいだは、みためは こうかでも まだ おかねでは ない。にっぽんぎんこうに わたした とき、はじめて おかねに なる',
    box: '0 0 320 200',
    svg: `
      <rect class="ln thin dash" x="12" y="40" width="124" height="110" rx="8"/>
      ${T(74, 30, 'ぞうへいきょくの なか', 'tx-s')}
      ${coin(56, 92, 22, SIL)}${coin(96, 98, 20, BRASS, 5)}
      ${T(74, 140, 'まだ おかねでは ない', 'tx-s')}
      ${A('M144 94h34')}
      ${bank(240, 120, 0.9)}
      ${coin(240, 58, 18, SIL)}${ok(270, 40, 10)}
      ${T(240, 150, 'わたした とき', 'tx-s')}${T(240, 168, 'おかねに なる', 'tx')}`,
  };

  F['coin-basics-plan'] = {
    alt: 'なんまい つくるかは、くにが ねんどごとに きめる。ぞうへいきょくは その けいかくの とおりに つくる',
    box: '0 0 320 190',
    svg: `
      <rect class="white" x="24" y="34" width="90" height="110" rx="4"/><rect class="ln thin" x="24" y="34" width="90" height="110" rx="4"/>
      ${T(69, 56, 'けいかく', 'tx')}
      <path class="ln thin s-soft" d="M38 74h40M38 92h52M38 110h34M38 128h46"/>
      ${A('M124 90h30')}
      ${factory(170, 140, 1)}
      ${T(69, 168, 'くにが きめる', 'tx-s')}${T(206, 168, 'その とおり つくる', 'tx-s')}`,
  };

  F['coin-basics-bill-vs-coin'] = {
    alt: 'こうかを だすのは くに、おさつを だすのは にっぽんぎんこう。だす ひとが ちがう',
    box: '0 0 320 190',
    svg: `
      ${coin(80, 80, 40, SIL, 0, true)}
      ${T(80, 146, 'こうか', 'tx')}${T(80, 166, 'だすのは くに', 'tx-s')}
      ${bill(190, 56, 100, 52)}
      ${T(240, 146, 'おさつ', 'tx')}${T(240, 166, 'だすのは にっぽんぎんこう', 'tx-s')}
      <path class="ln thin s-soft" d="M160 40v120"/>`,
  };

  const stack = (cx, base, n, fill, r = 16, h = 4) => Array.from({ length: n }, (_, i) => `<ellipse cx="${cx}" cy="${base - i * h}" rx="${r}" ry="5" style="fill:${fill}"/><ellipse class="ln thin" cx="${cx}" cy="${base - i * h}" rx="${r}" ry="5"/>`).join('');
  F['coin-basics-twenty'] = {
    alt: 'おなじ こうかで はらうのは 20まいまで。おおすぎると しまうのも かぞえるのも たいへん。おさつは なんまいでも よい',
    box: '0 0 320 210',
    svg: `
      ${stack(70, 170, 20, BRONZE)}
      ${T(70, 196, '20まいまで', 'tx')}${ok(104, 80, 11)}
      ${stack(180, 170, 28, BRONZE)}
      ${T(180, 196, 'それより おおい', 'tx-s')}${q(214, 50)}
      ${bill(250, 120, 56, 30)}${bill(256, 112, 56, 30)}
      ${T(282, 196, 'おさつ', 'tx-s')}${T(282, 98, 'なんまいでも', 'tx-s')}`,
  };

  F['coin-basics-twenty-ok'] = {
    alt: 'うけとる ひとが いいと いえば、20まいより おおく つかっても かまわない',
    box: '0 0 320 200',
    svg: `
      ${person(70, 160, 1, 'blue')}${person(250, 160, 1, 'green')}
      ${stack(160, 150, 26, BRONZE, 14)}
      <path class="white" d="M200 48h96v34h-60l-10 10v-10h-26Z"/><path class="ln thin" d="M200 48h96v34h-60l-10 10v-10h-26Z"/>
      ${T(248, 70, 'いいですよ', 'tx-s')}${ok(160, 28, 10)}
      ${T(160, 194, 'あいてが よければ つかえる', 'tx-s')}`,
  };

  F['coin-basics-count'] = {
    alt: '2026ねんどに つくる よていの かず。ごひゃくえん 2おく5000まん、じゅうえん 2おく、ひゃくえん 1おく1000まん、いちえん 2000まん、ごえんと ごじゅうえん 100まんずつ',
    box: '0 0 320 230',
    svg: `
      ${[[500, 250], [10, 200], [100, 110], [1, 20], [5, 1], [50, 1]].map(([k, v], i) => {
        const y = 24 + i * 34, w = Math.max(2, (v / 250) * 190);
        return `${nowCoin(k, 24, y + 10, 0.9)}${T(48, y + 15, name[k], 'tx-s', 'start')}<rect class="blue" x="122" y="${y + 2}" width="${w}" height="16" rx="2"/><rect class="ln thin" x="122" y="${y + 2}" width="${w}" height="16" rx="2"/>`;
      }).join('')}
      ${T(300, 39, '2おく5せんまん', 'tx-k', 'end')}${T(300, 141, '2せんまん', 'tx-s', 'end')}${T(300, 209, '100まん', 'tx-s', 'end')}`,
  };

  F['coin-basics-count-ratio'] = {
    alt: 'ごえんだまと ごじゅうえんだまは 100まんまいずつで、ごひゃくえんだまの 250ぶんの1',
    box: '0 0 320 190',
    svg: `
      ${Array.from({ length: 250 }, (_, i) => `<rect x="${20 + (i % 25) * 8}" y="${30 + Math.floor(i / 25) * 12}" width="6" height="9" style="fill:${NB}"/>`).join('')}
      <rect x="20" y="30" width="6" height="9" style="fill:${BRASS};stroke:#c9634e;stroke-width:1.5"/>
      ${T(240, 60, 'ごひゃくえん', 'tx-s', 'start')}${T(240, 76, '250', 'tx', 'start')}
      ${T(240, 112, 'ごえん', 'tx-s', 'start')}${T(240, 128, '1', 'tx', 'start')}
      <path class="ln thin s-soft" d="M30 36l206 72"/>
      ${T(120, 176, '1こ ぶんが ごえんの かず', 'tx-s')}`,
  };

  F['coin-basics-look-colors'] = {
    alt: 'むっつの こうかを いろで ぎんいろ・きいろ・ちゃいろに わけて みる。こうかは くちに いれない',
    box: '0 0 320 200',
    svg: `
      <rect class="ln thin dash" x="10" y="30" width="140" height="100" rx="8"/>${T(80, 24, 'ぎんいろ', 'tx-s')}
      ${nowCoin(1, 40, 64, 1.7)}${nowCoin(50, 82, 64, 1.7)}${nowCoin(100, 122, 64, 1.7)}${nowCoin(500, 80, 106, 1.5)}
      <rect class="ln thin dash" x="164" y="30" width="66" height="100" rx="8"/>${T(197, 24, 'きいろ', 'tx-s')}
      ${nowCoin(5, 197, 80, 1.9)}
      <rect class="ln thin dash" x="242" y="30" width="66" height="100" rx="8"/>${T(275, 24, 'ちゃいろ', 'tx-s')}
      ${nowCoin(10, 275, 80, 1.9)}
      ${eye(60, 164)}${T(190, 170, 'くちに いれない', 'tx')}`,
  };

  F['coin-basics-look-nihonkoku'] = {
    alt: 'こうかの りょうめんを みて「にほんこく」の じを さがす',
    box: '0 0 320 190',
    svg: `
      ${coin(110, 92, 62, BRONZE)}
      <path class="ln thin" d="M110 112v-30l-26 0 26-18 26 18h-26" style="stroke-width:2"/>
      <path class="ln" d="M66 50q44-30 88 0" style="stroke-width:5;stroke-dasharray:7 5"/>
      ${T(110, 20, 'にほんこく', 'tx')}
      ${eye(250, 92)}${A('M232 92h-46')}
      ${T(250, 140, 'じを さがす', 'tx-s')}`,
  };

  // ---------- つくりかた ----------
  const step = (n, label) => `<circle class="yellow" cx="22" cy="22" r="14"/><circle class="ln thin" cx="22" cy="22" r="14"/>${T(22, 27, String(n), 'tx-k')}${T(44, 28, label, 'tx', 'start')}`;
  F['coin-making'] = {
    alt: 'こうかが できるまで。とかす、のばす、うちぬく、ふちを つける、やわらかく する、あらう、もようを つける、かぞえる',
    box: '0 0 320 230',
    svg: `
      ${['とかす', 'のばす', 'うちぬく', 'ふちを つける', 'やわらかく', 'あらう', 'もようを つける', 'かぞえる'].map((s, i) => {
        const x = i < 4 ? 20 : 170, y = 30 + (i % 4) * 50;
        return `<circle class="${i === 6 ? 'orange' : 'yellow'}" cx="${x + 14}" cy="${y}" r="13"/><circle class="ln thin" cx="${x + 14}" cy="${y}" r="13"/>${T(x + 14, y + 5, String(i + 1), 'tx-k')}${T(x + 34, y + 5, s, 'tx-s', 'start')}`;
      }).join('')}
      ${A('M150 180l12-130')}`,
  };

  F['coin-make-melt'] = {
    alt: 'どうや ニッケルを でんきろで とかし、きんぞくの かたまりを つくる',
    box: '0 0 320 190',
    svg: `
      ${step(1, 'とかす')}
      <rect class="gray" x="40" y="60" width="90" height="90" rx="8"/><rect class="ln thin" x="40" y="60" width="90" height="90" rx="8"/>
      <path class="orange" d="M52 110q34-14 66 0v28h-66Z"/>
      ${T(85, 172, 'でんきろ', 'tx-s')}
      ${A('M140 116h34')}
      <path class="brown" d="M190 96h100l-10 28h-100Z"/><path class="ln thin" d="M190 96h100l-10 28h-100Z"/>
      ${T(240, 150, 'きんぞくの かたまり', 'tx-s')}`,
  };

  F['coin-make-roll'] = {
    alt: 'かたまりを あたためて のばし、さらに ふつうの おんどで こうかの あつさまで のばして まきとる',
    box: '0 0 320 190',
    svg: `
      ${step(2, 'のばす')}
      <rect class="brown" x="14" y="98" width="70" height="26"/><rect class="ln thin" x="14" y="98" width="70" height="26"/>
      <circle class="gray" cx="100" cy="88" r="16"/><circle class="gray" cx="100" cy="134" r="16"/><circle class="ln thin" cx="100" cy="88" r="16"/><circle class="ln thin" cx="100" cy="134" r="16"/>
      <path class="brown" d="M100 104h120v14h-120Z"/><path class="ln thin" d="M100 104h120v14h-120Z"/>
      <circle class="brown" cx="262" cy="104" r="34"/><circle class="ln thin" cx="262" cy="104" r="34"/><circle class="ln thin" cx="262" cy="104" r="24"/><circle class="ln thin" cx="262" cy="104" r="14"/>
      ${T(100, 172, 'ローラーで のばす', 'tx-s')}${T(262, 160, 'まきとる', 'tx-s')}`,
  };

  F['coin-make-blank'] = {
    alt: 'のばした いたから まるい かたちを うちぬく。これを えんぎょうと よぶ',
    box: '0 0 320 200',
    svg: `
      ${step(3, 'うちぬく')}
      <rect class="brown" x="20" y="60" width="170" height="100" rx="2" opacity=".9"/><rect class="ln thin" x="20" y="60" width="170" height="100" rx="2"/>
      ${[0, 1, 2, 3].map(i => `<circle class="bg" cx="${50 + i * 38}" cy="90" r="15"/><circle class="ln thin" cx="${50 + i * 38}" cy="90" r="15"/>`).join('')}
      ${[0, 1, 2].map(i => `<circle class="ln thin dash" cx="${69 + i * 38}" cy="130" r="15"/>`).join('')}
      ${A('M198 110h22')}
      ${coin(266, 110, 34, BRONZE)}
      ${T(266, 172, 'えんぎょう', 'tx')}`,
  };

  F['coin-make-rim'] = {
    alt: 'えんぎょうの まわりに ふくらみ（ふち）を つける',
    box: '0 0 320 190',
    svg: `
      ${step(4, 'ふちを つける')}
      ${T(84, 64, 'まえ', 'tx-s')}
      <rect class="brown" x="34" y="90" width="100" height="14"/><rect class="ln thin" x="34" y="90" width="100" height="14"/>
      ${A('M146 98h28')}
      ${T(244, 64, 'あと', 'tx-s')}
      <path class="brown" d="M190 106v-16q0-6 6-6h4v6h88v-6h4q6 0 6 6v16Z"/><path class="ln thin" d="M190 106v-16q0-6 6-6h4v6h88v-6h4q6 0 6 6v16Z"/>
      <circle class="ln s-red" cx="196" cy="88" r="10"/><circle class="ln s-red" cx="292" cy="88" r="10"/>
      ${T(160, 150, 'よこから みた ところ', 'tx-s')}${T(244, 132, 'まわりが たかい', 'tx-s')}`,
  };

  F['coin-make-anneal'] = {
    alt: 'えんぎょうに ねつを くわえて やわらかく する',
    box: '0 0 320 190',
    svg: `
      ${step(5, 'やわらかく する')}
      <rect class="gray" x="70" y="56" width="180" height="90" rx="8"/><rect class="ln thin" x="70" y="56" width="180" height="90" rx="8"/>
      ${[0, 1, 2, 3].map(i => coin(110 + i * 34, 104, 13, BRONZE)).join('')}
      <path class="ln s-red" d="M100 82q4-8 0-14M150 82q4-8 0-14M200 82q4-8 0-14" style="opacity:.8"/>
      ${T(160, 172, 'ねつで やわらかく', 'tx-s')}`,
  };

  F['coin-make-wash'] = {
    alt: 'えんぎょうを あらう',
    box: '0 0 320 190',
    svg: `
      ${step(6, 'あらう')}
      <path class="glass" d="M80 80h160l-14 70h-132Z"/><path class="ln thin" d="M80 80h160l-14 70h-132Z"/>
      ${[0, 1, 2].map(i => coin(124 + i * 36, 120, 13, BRONZE)).join('')}
      ${[0, 1, 2, 3, 4].map(i => `<circle class="ln thin s-blue" cx="${110 + i * 26}" cy="${96 - (i % 2) * 8}" r="4"/>`).join('')}
      ${T(160, 172, 'みずで あらう', 'tx-s')}`,
  };

  F['coin-make-press'] = {
    alt: 'うえと したの かたで はさんで おし、おもてと うらの もようと ふちの ギザを いちどに つける。そのあと けんさする',
    box: '0 0 320 200',
    svg: `
      ${step(7, 'もようを つける')}
      <rect class="gray" x="100" y="46" width="80" height="34" rx="3"/><rect class="ln thin" x="100" y="46" width="80" height="34" rx="3"/>${T(140, 68, 'かた', 'tx-k')}
      <rect class="gray" x="100" y="114" width="80" height="34" rx="3"/><rect class="ln thin" x="100" y="114" width="80" height="34" rx="3"/>${T(140, 136, 'かた', 'tx-k')}
      <rect class="brown" x="110" y="88" width="60" height="18" rx="3"/><rect class="ln thin" x="110" y="88" width="60" height="18" rx="3"/>
      ${A('M76 40v34')}${A('M76 154v-34')}
      ${coin(254, 98, 34, BRONZE)}
      <path class="ln thin" d="M240 108v-20h28v20M244 88l10-10 10 10" style="stroke-width:1.6"/>
      ${T(254, 154, 'もようが ついた', 'tx-s')}
      ${T(140, 180, 'ガシャン', 'tx')}`,
  };

  F['coin-make-bag'] = {
    alt: 'ごうかくした こうかは かずを かぞえて ふくろに つめる',
    box: '0 0 320 190',
    svg: `
      ${step(8, 'かぞえる')}
      ${[0, 1, 2, 3, 4].map(i => coin(48 + i * 20, 110 - (i % 2) * 6, 12, SIL, 0, true)).join('')}
      ${A('M160 104h30')}
      <path class="pale" d="M214 70q30-10 60 0l10 80h-80Z"/><path class="ln thin" d="M214 70q30-10 60 0l10 80h-80Z"/>
      <path class="ln thin" d="M220 70q24 10 48 0"/>
      ${T(244, 172, 'ふくろに つめる', 'tx-s')}${T(90, 172, 'かぞえる', 'tx-s')}`,
  };

  F['coin-make-rim-why'] = {
    alt: 'ふちを つけるのは もようを だしやすく する ため。そのあと ねつで やわらかく してから おす',
    box: '0 0 320 190',
    svg: `
      <path class="brown" d="M24 96v-14q0-5 5-5h3v5h56v-5h3q5 0 5 5v14Z"/><path class="ln thin" d="M24 96v-14q0-5 5-5h3v5h56v-5h3q5 0 5 5v14Z"/>
      ${T(60, 122, 'ふちを つける', 'tx-s')}
      ${A('M104 88h18')}
      <path class="ln s-red" d="M146 76q4-8 0-14M162 76q4-8 0-14" />
      <path class="brown" d="M130 96v-14q0-5 5-5h3v5h40v-5h3q5 0 5 5v14Z"/><path class="ln thin" d="M130 96v-14q0-5 5-5h3v5h40v-5h3q5 0 5 5v14Z"/>
      ${T(158, 122, 'やわらかく', 'tx-s')}
      ${A('M196 88h18')}
      ${coin(262, 88, 32, BRONZE)}<path class="ln thin" d="M250 98v-18h24v18M253 80l9-9 9 9" style="stroke-width:1.6"/>
      ${T(262, 140, 'もようが でる', 'tx-s')}
      ${T(160, 176, 'もようを だしやすく する ため', 'tx')}`,
  };

  F['coin-make-three-faces'] = {
    alt: 'おもて・うら・よこの ギザの みっつの めんが、いっかい おすだけで できる',
    box: '0 0 320 190',
    svg: `
      ${coin(64, 80, 40, SIL, 0, true)}${T(64, 140, 'おもて', 'tx-s')}
      ${coin(160, 80, 40, SIL, 0, true)}${T(160, 140, 'うら', 'tx-s')}
      <rect x="230" y="60" width="70" height="40" rx="4" style="fill:${SIL}"/><rect class="ln thin" x="230" y="60" width="70" height="40" rx="4"/>
      <path class="ln thin" d="${Array.from({ length: 14 }, (_, i) => `M${234 + i * 5} 62v36`).join('')}"/>
      ${T(265, 140, 'よこの ギザ', 'tx-s')}
      ${T(160, 176, 'いっかいで みっつの めん', 'tx')}`,
  };

  F['coin-make-giza-secret'] = {
    alt: 'ごひゃくえんだまの ななめの ギザは にせもの よけ。ギザの かずは ひみつ',
    box: '0 0 320 190',
    svg: `
      <rect x="20" y="60" width="130" height="44" rx="4" style="fill:${NB}"/><rect class="ln thin" x="20" y="60" width="130" height="44" rx="4"/>
      <path class="ln thin" d="${Array.from({ length: 15 }, (_, i) => `M${26 + i * 8} 100l8-36`).join('')}"/>
      ${T(85, 132, 'ななめの ギザ', 'tx-s')}
      ${coin(236, 80, 40, SIL, 0, true)}${q(236, 80)}
      ${T(236, 140, 'ギザの かずは ひみつ', 'tx-s')}
      ${T(160, 176, 'にせもの よけ', 'tx')}`,
  };

  F['coin-make-1871'] = {
    alt: '1871ねん、おおさかの ぞうへいきょくに、ホンコンから かった きかいが おかれ、じょうききかんで うごいた',
    box: '0 0 320 190',
    svg: `
      ${T(160, 24, '1871ねん おおさか', 'tx')}
      <rect class="gray" x="30" y="70" width="70" height="80" rx="4"/><rect class="ln thin" x="30" y="70" width="70" height="80" rx="4"/>
      <rect class="brown" x="56" y="40" width="16" height="30"/><rect class="ln thin" x="56" y="40" width="16" height="30"/>
      <path class="ln s-soft" d="M64 36q-6-8 2-14q8-6 0-14"/>
      ${T(65, 172, 'じょうききかん', 'tx-s')}
      ${A('M110 110h26')}
      <rect class="gray" x="160" y="76" width="44" height="74" rx="3"/><rect class="ln thin" x="160" y="76" width="44" height="74" rx="3"/>
      <rect class="gray" x="230" y="76" width="44" height="74" rx="3"/><rect class="ln thin" x="230" y="76" width="44" height="74" rx="3"/>
      <circle class="ln thin" cx="182" cy="96" r="10"/><circle class="ln thin" cx="252" cy="96" r="10"/>
      ${T(217, 172, 'ホンコンの きかい', 'tx-s')}`,
  };

  F['coin-make-1871-table'] = {
    alt: '1871ねんの きかい。あつえんき 8だい、あっせんき 5だい、あつえんき（ふち）2だい、あついんき 8だい、じょうききかん 2だい',
    box: '0 0 320 200',
    svg: `
      ${[['のばす', 8, 'brown'], ['うちぬく', 5, 'gray'], ['ふち', 2, 'pale'], ['もよう', 8, 'orange'], ['じょうき', 2, 'blue']].map(([s, n, c], i) => {
        const y = 22 + i * 36;
        return `${T(70, y + 18, s, 'tx-s', 'end')}${Array.from({ length: n }, (_, j) => `<rect class="${c}" x="${84 + j * 22}" y="${y + 4}" width="16" height="20" rx="2"/><rect class="ln thin" x="${84 + j * 22}" y="${y + 4}" width="16" height="20" rx="2"/>`).join('')}${T(272, y + 19, n + 'だい', 'tx-s', 'start')}`;
      }).join('')}`,
  };

  F['coin-make-look-rim'] = {
    alt: 'じゅうえんだまを めの たかさで よこから みると、ふちが まんなかより すこし たかい',
    box: '0 0 320 190',
    svg: `
      ${eye(40, 96)}
      <path class="ln thin dash s-soft" d="M56 96h80"/>
      <path class="brown" d="M150 110v-16q0-6 6-6h6v8h96v-8h6q6 0 6 6v16Z"/><path class="ln thin" d="M150 110v-16q0-6 6-6h6v8h96v-8h6q6 0 6 6v16Z"/>
      <circle class="ln s-red" cx="159" cy="90" r="11"/><circle class="ln s-red" cx="261" cy="90" r="11"/>
      ${T(210, 66, 'ふちが たかい', 'tx-s')}
      ${T(210, 140, 'じゅうえんだまを よこから', 'tx-s')}
      ${q(210, 168)}`,
  };

  F['coin-make-look-giza'] = {
    alt: 'ひゃくえんだまの まっすぐな ギザと、ごひゃくえんだまの ななめの ギザを くらべる。こうかは くちに いれない',
    box: '0 0 320 190',
    svg: `
      <rect x="20" y="56" width="120" height="44" rx="4" style="fill:${SIL}"/><rect class="ln thin" x="20" y="56" width="120" height="44" rx="4"/>
      <path class="ln thin" d="${Array.from({ length: 15 }, (_, i) => `M${26 + i * 8} 60v36`).join('')}"/>
      ${T(80, 126, 'ひゃくえん', 'tx-s')}
      <rect x="180" y="56" width="120" height="44" rx="4" style="fill:${NB}"/><rect class="ln thin" x="180" y="56" width="120" height="44" rx="4"/>
      <path class="ln thin" d="${Array.from({ length: 14 }, (_, i) => `M${186 + i * 8} 96l8-36`).join('')}"/>
      ${T(240, 126, 'ごひゃくえん', 'tx-s')}
      ${eye(160, 30)}
      ${T(160, 170, 'くちに いれない', 'tx')}`,
  };
  F['coin-basics-smell'] = {
    alt: '10えんだまを にぎった あとの きんぞくの においは、てつぼうの においと おなじ しくみで できる',
    svg: `<circle cx="80" cy="90" r="34" style="fill:${BRONZE}"/>${T(80, 96, '10', 'tx')}${T(80, 150, '10えんだま', 'tx-s')}<rect x="190" y="84" width="110" height="12" rx="6" style="fill:#9aa5a9"/>${T(245, 150, 'てつぼう', 'tx-s')}${T(160, 96, '＝', 'tx')}${T(160, 188, 'おなじ しくみの におい', 'tx-s')}`,
  };
})();
