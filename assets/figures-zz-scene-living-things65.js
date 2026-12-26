// 場面の図：いきもの（はちの話・ミツバチの ダンス・はちみつの とりかたの歴史）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const P = (c, d, o = '') => `<path d="${d}" fill="${c}"${o}/>`;
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s * f} ${s})">${svg}</g>`;
  const f1 = n => +n.toFixed(1);
  const lb = s => `<g class="lb">${s}</g>`;
  const paint = (svg, l) => l.reduce((a, [p, q]) => a.replaceAll(p, q), svg);
  const DK = '#4a3a30', RED = '#c9634e', BLUE = '#4f7fa8';
  // よこから見たハチ（左むき）。胸のまんなかが (0,0)、頭の先 -24、おなかの先 40
  const wings = `${P('#bfd3dd', 'M4 -7C6 -26 18 -38 26 -33C32 -26 20 -11 6 -6ZM7 -6C16 -20 32 -24 35 -18C35 -11 20 -5 8 -4Z')}${P('#f7fbfb', 'M-1 -7C-10 -26 -6 -42 3 -42C13 -40 10 -20 2 -7ZM3 -7C8 -24 18 -30 23 -26C27 -19 15 -9 5 -5Z')}${line('M0 -10Q-2 -26 3 -36M5 -8Q11 -18 19 -23', '#b9ccd6', 1)}`;
  const head = `${line('M-19 -6L-25 -14L-31 -14M-15 -7L-18 -17L-24 -20', DK, 1.900)}<circle cx="-15" cy="1" r="9.500" fill="#e5b44a"/><path d="M-22 7.500A9.500 9.500 0 0 0 -6 4Q-13 10 -22 7.500Z" fill="#c99238"/><ellipse cx="-18" cy="0" rx="3" ry="3.800" fill="#33291f"/><circle cx="-19" cy="-1.500" r="1.100" fill="#fff"/><circle cx="-12.500" cy="5" r="2" fill="#dd9a88"/>`;
  const legs = `${line('M-3 7L-7 14L-5 19M3 8L3 15L6 19M8 7L13 13L13 18', '#7a6350', 1.800)}${line('M-6 7L-11 14L-9 20M0 9L-1 16L2 21M5 8L9 15L8 21', DK, 2.100)}`;
  const abd = `${P('#e5b44a', 'M4 -8C16 -16 34 -8 40 5C30 16 12 16 3 8Z')}${P(DK, 'M12 -10.800L18 -11Q22 1 18 13.600L12 12.700Q16 1 12 -10.800ZM23.500 -9.800L28.500 -7.400Q32 3 28.500 12.300L23 13.400Q27 2 23.500 -9.800ZM35 -2.500Q38 1 40 5L46 8L36 8.800Q38 3 35 -2.500Z')}${P('#8a5a20', 'M40 5C30 16 12 16 3 8C16 12 30 11 40 5Z', ' opacity=".35"')}`;
  const thorax = `<ellipse cx="0" cy="0" rx="10.500" ry="10" fill="#c98f45"/><path d="M-10 2A10.500 10 0 0 0 10 3Q0 9 -10 2Z" fill="#a66f30"/>${line('M-5 -6l1 4M0 -7l0 4M5 -5l-1 4M-3 0l1 3M3 0l0 3', '#ecc78c', 1.200)}`;
  const SB = wings + legs + abd + thorax + head;
  const pollen = '<ellipse cx="8.500" cy="16" rx="6" ry="5.500" fill="#e8893c"/><circle cx="7.500" cy="14.800" r="1.500" fill="#f4b070"/>';
  // うえから見たハチ（上むき）
  const TB = `${line('M-6 -4L-15 -10M-7 0L-17 2M-6 4L-14 12M6 -4L15 -10M7 0L17 2M6 4L14 12M-3 -17L-8 -25M3 -17L8 -25', DK, 1.800)}${P('#e8b545', 'M0 4C10 4 12 14 10 22Q6 32 0 34Q-6 32 -10 22C-12 14 -10 4 0 4Z')}${P(DK, 'M-11 13H11V17.500H-11ZM-10 22H10L8 26.500H-8ZM-5 30H5L0 36Z')}<circle r="8.500" fill="#c98f45"/><circle cx="-2" cy="-2" r="5" fill="#dfab66"/><ellipse cy="-13" rx="7" ry="5.500" fill="${DK}"/>${P('#dfeaec', 'M-3 3C-10 8 -15 20 -9 24C-4 22 -2 12 -1 4ZM3 3C10 8 15 20 9 24C4 22 2 12 1 4Z', ' opacity=".85"')}${P(WHITE, 'M-3 0C-17 1 -27 13 -22 20C-14 22 -5 11 -1 2ZM3 0C17 1 27 13 22 20C14 22 5 11 1 2Z', ' opacity=".88"')}`;
  const hornet = s => paint(s, [['#e5b44a', '#e58f35'], ['#c99238', '#c57426'], ['#c98f45', '#5b4232'], ['#a66f30', '#463226'], ['#ecc78c', '#7a5b46'], ['#f7fbfb', '#e8dcc0'], ['#bfd3dd', '#d3c09a'], ['#dd9a88', '#e58f35']]);
  const defs = (n, s) => `<defs><g id="f-${n}-x">${s}</g></defs>`;
  const use = (n, x, y, s = 1, r = 0, f = 1) => `<use href="#f-${n}-x" transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s * f} ${s})"/>`;
  // すの 六角もよう
  const comb = (n, s = 14, c = '#edcf86', l = '#d3a04a', w = 3) => { const W = f1(s * 1.732), h = f1(W / 2); return `<defs><pattern id="f-${n}-px" width="${W}" height="${s * 3}" patternUnits="userSpaceOnUse"><rect width="${W}" height="${s * 3}" fill="${c}"/><path d="M${h} 0L${W} ${s * .5}V${s * 1.5}L${h} ${s * 2}L0 ${s * 1.5}V${s * .5}ZM${h} ${s * 2}V${s * 3}" stroke="${l}" stroke-width="${w}" fill="none"/></pattern></defs>`; };
  const fill = (n, x, y, w, h, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#f-${n}-px)"/>`;
  const frame = (n, x, y, w, h) => `<rect x="${x - 7}" y="${y - 7}" width="${w + 14}" height="${h + 14}" rx="4" fill="#9a6b45"/><path d="M${x - 7} ${y - 3}q0 -4 4 -4h${w + 6}q4 0 4 4z" fill="#c08d60"/>${fill(n, x, y, w, h)}`;
  const flower = (x, y, s, c = '#e8a0b0', stem = 0) => at(x, y, s, `${stem ? `${line(`M0 4V${stem}`, '#6a9a55', 3)}<path d="M0 ${stem * .7}q9 -9 14 -4q-4 8 -14 4z" fill="#6a9a55"/>` : ''}${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cy="-9" rx="5.500" ry="7.500" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#e9b93c"/><circle cx="-1.500" cy="-1.500" r="2.500" fill="#f5d777"/>`);
  // 木の すばこ。(x, y) が そこの まんなか
  const hive = (x, y, s) => at(x, y, s, `${shadow(3, 0, 27, 4)}<path d="M-17 -7h5v7h-5zM12 -7h5v7h-5z" fill="#7a553b"/><rect x="-21" y="-38" width="42" height="33" fill="#d9b483"/><rect x="11" y="-38" width="10" height="33" fill="#b98d5c"/><path d="M-21 -22H21" stroke="#b98d5c" stroke-width="1.500"/><rect x="-26" y="-44" width="52" height="8" rx="2" fill="#8a6449"/><rect x="-26" y="-44" width="52" height="3" rx="1.500" fill="#a98363"/><rect x="-12" y="-13" width="20" height="5" rx="2" fill="#4a3428"/>`);
  const hills = (y, h, a = '#a9cc88', b = '#8fb870') => `<path d="M0 ${y}Q70 ${y - 14} 150 ${y - 2}T320 ${y - 8}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 24}Q100 ${y + 12} 190 ${y + 24}T320 ${y + 18}V${h}H0Z" fill="${b}"/>`;
  // しりふりの まっすぐ：(0,0) が まんなか、上むき
  const wag = (l, c = RED, w = 3.500) => { const n = Math.round(l / 9), h = l / 2; let d = `M0 ${h}`; for (let i = 1; i < n; i++) d += `L${i % 2 ? 6 : -6} ${f1(h - i * 9)}`; return line(`${d}L0 ${f1(h - n * 9 + 2)}`, c, w); };
  const loops = (h, w, c = WHITE) => line(`M0 ${-h}C${-w * 1.3} ${-h * 1.5} ${-w * 1.3} ${h * 1.5} 0 ${h}M0 ${-h}C${w * 1.3} ${-h * 1.5} ${w * 1.3} ${h * 1.5} 0 ${h}`, c, 3.500, ' stroke-dasharray="1 7"');
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="#3f8f68"/>${line(`M${x - 5} ${y}l4 4l7 -8`, '#fff', 3)}`;
  const ng = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="${RED}"/>${line(`M${x - 4.5} ${y - 4.5}l9 9M${x + 4.5} ${y - 4.5}l-9 9`, '#fff', 3)}`;

  // ================= はちって どんな むし =================
  {
    const n = 'bk-species', kinds = [
      [], [['#e5b44a', '#3f3a3a'], ['#c98f45', '#e9b93c']], [['#e5b44a', '#6aa58c'], ['#c98f45', '#4f8a72'], ['#a66f30', '#3a6b58']], [['#e5b44a', '#b8774a'], ['#c98f45', '#8a5a3c']]];
    const b = (x, y, s, k, f = 1, r = 0) => at(x, y, s, paint(SBs, kinds[k]), r, f);
    const SBs = `${P('#f7fbfb', 'M-1 -7C-10 -26 -6 -42 3 -42C13 -40 10 -20 2 -7ZM3 -7C8 -24 18 -30 23 -26C27 -19 15 -9 5 -5Z')}${line('M-6 7L-9 17M0 9V18M5 8L9 17M-18 -7L-25 -15M-14 -7L-17 -17', DK, 2.400)}${P('#e5b44a', 'M4 -8C16 -16 34 -8 40 5C30 16 12 16 3 8Z')}${P(DK, 'M12 -10.800L18 -11Q22 1 18 13.600L12 12.700Q16 1 12 -10.800ZM23.500 -9.800L28.500 -7.400Q32 3 28.500 12.300L23 13.400Q27 2 23.500 -9.800Z')}<circle r="10" fill="#c98f45"/><circle cx="-15" cy="1" r="9" fill="#e5b44a"/><circle cx="-18" cy="0" r="3" fill="#33291f"/>`;
    add(n, '320 236', 'みつや かふんを あつめる ハナバチは、せかいに 2まんしゅ いじょう。にほんでは 391しゅが しられて いる', `${bg(236, '#d5e6ea')}${cloud(196, 26, .7)}${hills(180, 236)}
      ${flower(18, 204, .8, '#e8a0b0', 40)}${flower(300, 190, .8, '#b9a3d6', 40)}
      <circle cx="98" cy="94" r="66" fill="#7fb2cf"/>${P('#8dbb7c', 'M50 50C62 34 84 30 92 38C98 48 84 54 82 64C78 76 66 70 62 82C56 78 44 70 50 50ZM70 92C82 88 94 98 92 110C88 126 80 142 76 140C70 128 64 104 70 92ZM106 40C124 32 146 44 154 62C160 74 150 84 142 80C136 92 130 82 124 74C116 72 108 66 110 58ZM108 80C122 76 134 88 128 102C126 118 118 128 112 122C110 110 102 96 108 80ZM140 112C150 106 158 110 156 116C152 126 142 126 140 112Z')}
      <path d="M98 28A66 66 0 0 1 98 160A66 66 0 0 0 144 47A66 66 0 0 0 98 28Z" fill="#2f5f86" opacity=".18"/><path d="M48 62Q58 42 78 34" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".45"/>
      ${b(38, 34, .62, 0)}${b(100, 30, .55, 1, -1)}${b(156, 46, .6, 2)}${b(24, 96, .55, 3, -1)}${b(116, 92, .62, 0, -1)}${b(166, 122, .55, 3)}${b(48, 134, .58, 2, -1)}${b(108, 140, .55, 0)}
      <circle cx="252" cy="98" r="46" fill="#7fb2cf"/>${P('#6f9f5e', 'M272 60L280 65L288 66L282 73L274 74L270 80L267 73ZM268 82Q276 90 272 102Q272 112 264 114L250 118L236 122L230 121Q238 113 250 109Q260 104 264 94ZM240 124L250 121L252 126L244 129ZM224 122L232 124L232 134L227 138L222 129Z')}
      ${b(236, 84, .55, 0)}${b(290, 112, .52, 1)}
      ${tag(98, 176, 'せかい 2まんしゅ いじょう', null, null, 12.5)}${tag(252, 162, 'にほん 391しゅ', null, null, 12.5)}${tag(160, 217, 'ハナバチの しゅるい', null, null, 13)}`);
  }
  {
    const n = 'bk-two-honeybees', jp = paint(SB, [['#e5b44a', '#cf9f45'], ['#c98f45', '#8f6a45'], ['#a66f30', '#6d4e33'], ['#c99238', '#a97a30']]);
    add(n, '320 226', 'ニホンミツバチは にほんに もとから いる ミツバチで、はたらきばちの からだは やく 12ミリと セイヨウミツバチより ちいさい。セイヨウミツバチは めいじに がいこくから いれられた', `${bg(226, '#d5e6ea')}<path d="M0 118L50 74L92 104L128 82L176 128V170H0Z" fill="#a9c4b4"/>${hills(140, 226)}
      ${P('#8a6449', 'M-4 0H30C28 60 30 110 44 160L-4 166Z')}${P('#6f4e38', 'M-4 0H8C10 60 8 120 14 166L-4 166Z')}${P('#4a3428', 'M14 52C24 48 28 60 26 74C24 84 16 84 14 74Z')}
      ${hive(292, 156, .8)}
      ${at(86, 96, 1.4, jp)}${at(214, 90, 1.85, SB)}
      ${line('M52.400 132V142M52.400 137H142M142 132V142', INK, 1.600)}${tag(97, 154, 'やく 12ミリ')}
      ${tag(206, 154, 'めいじに やってきた')}
      ${tag(84, 184, 'ニホンミツバチ', null, null, 13)}${tag(224, 184, 'セイヨウミツバチ', null, null, 13)}${tag(84, 208, 'もとから にほんに いる')}${tag(236, 208, 'がいこくから')}`);
  }
  {
    const n = 'bk-heat-ball', ring = (r, k, o, s) => [...Array(k)].map((_, i) => { const a = (o + 360 / k * i) * Math.PI / 180; return use(n, f1(92 + r * Math.cos(a)), f1(116 + r * Math.sin(a)), s, f1(o + 360 / k * i - 90)); }).join('');
    const y = t => 180 - (t - 45) * 30, card = (cy, c, a, b, t) => lb(`<path d="M188 ${y(t)}L206 ${cy}" stroke="${c}" stroke-width="2"/><rect x="202" y="${cy - 19}" width="112" height="38" rx="9" fill="${WHITE}"/>${T(258, cy - 3, a, 13, c, 'middle', 700)}${T(258, cy + 13, b, 12)}`);
    add(n, '320 236', 'ニホンミツバチは、すに きた オオスズメバチを おおぜいで とりかこんで「はちの たま」を つくる。なかは 46〜47ど。オオスズメバチは やく 45どで しぬが、ニホンミツバチは やく 49どまで たえる', `${comb(n, 13, '#dcb36a', '#bf8c45')}${defs(n, TB)}${fill(n, 0, 0, 320, 236)}<circle cx="92" cy="116" r="100" fill="#e58a4a" opacity=".22"/><circle cx="92" cy="116" r="84" fill="#dd6f3c" opacity=".3"/><circle cx="92" cy="116" r="66" fill="#8a4a2a"/>
      ${ring(64, 17, 0, .72)}<circle cx="92" cy="116" r="43" fill="#f0a35c"/><circle cx="92" cy="116" r="36" fill="#f6bf7a"/>${ring(51, 13, 14, .58)}
      ${at(84, 120, 1.1, hornet(SB))}
      <rect x="173" y="30" width="16" height="172" rx="8" fill="${WHITE}"/><circle cx="181" cy="206" r="13" fill="${WHITE}"/><circle cx="181" cy="206" r="9" fill="${RED}"/><rect x="177.500" y="${y(46.5)}" width="7" height="70" fill="${RED}"/><rect x="173" y="${y(47)}" width="16" height="30" fill="#f0a35c" opacity=".45"/>${[45, 46, 47, 48, 49].map(t => line(`M184 ${y(t)}h5`, '#8a7a69', 1.500)).join('')}
      ${card(60, BLUE, '49ど', 'ミツバチが しぬ', 49)}${card(130, '#b8692a', '46〜47ど', 'たまの なか', 46.5)}${card(182, '#b04a38', '45ど', 'スズメバチが しぬ', 45)}`);
  }
  {
    const n = 'bk-safety';
    const low = `<path d="M-6 -16L-1 -8L-9 -1.500M-6 -16L4 -9L3 -1.500" stroke="#8fa9bd" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -1.200h4M2 -1.200h4.500" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -17.500L7 -25" stroke="#f6edcf" stroke-width="11" stroke-linecap="round"/><path d="M-7 -13L8 -20" stroke="#dccfa4" stroke-width="2.500" stroke-linecap="round"/><path d="M6 -23L11 -13" stroke="#fbf5e0" stroke-width="3.600" stroke-linecap="round"/><circle cx="11.500" cy="-12" r="1.900" fill="#f3cfae"/><circle cx="16" cy="-28" r="8.400" fill="#f3cfae"/><path d="M8 -24C5 -33 10 -38 17 -37.500C22 -37 24 -34 24 -31C19 -34 16 -31 14 -27Q11 -22 8 -24Z" fill="#6b4a35"/><circle cx="20.500" cy="-27" r="1" fill="${INK}"/><circle cx="18" cy="-24.500" r="1.500" fill="#e3aab2"/>`;
    add(n, '320 220', 'ハチが ちかくに きたら、てで はらったり はしったり せず、あたまを ひくくして しずかに はなれる。ハチは くろい いろに むかって くるので、あかるい いろの ふくが よい', `${bg(220, '#f1dccb')}<rect x="160" width="160" height="220" fill="#d5e6ea"/><path d="M0 140Q80 130 160 138V220H0Z" fill="#c3bd84"/><path d="M160 138Q240 130 320 138V220H160Z" fill="#a9cc88"/><path d="M0 176Q80 168 160 176V220H0Z" fill="#b0aa70"/><path d="M160 176Q240 168 320 176V220H160Z" fill="#8fb870"/><rect x="158.500" width="3" height="220" fill="${WHITE}"/>${flower(182, 150, .7, '#e8a0b0', 36)}${flower(18, 150, .7, '#e8a0b0', 36)}
      ${shadow(70, 180, 28)}${person(70, 180, 2.1, { top: '#3a3a42', bottom: '#4a4a55', hair: '#3f3029', mouth: 'M-1.800 -26.500Q0 -28.500 1.800 -26.500', arm: '<path d="M-6 -21.500L-14 -32M6 -21.500L14 -33" stroke="#3a3a42" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14.800" cy="-33.500" r="2" fill="#f3cfae"/><circle cx="14.800" cy="-34.500" r="2" fill="#f3cfae"/>' })}
      ${line('M28 104Q22 94 28 84M112 104Q120 94 114 82', WHITE, 3)}${at(120, 62, .7, SB)}${line('M146 46Q142 28 128 30', WHITE, 2, ' stroke-dasharray="1 5"')}
      ${shadow(252, 180, 34)}${at(248, 180, 1.9, low)}${at(200, 76, .75, SB, 0, -1)}${arrow(312, 96, 90, 24, '#5f9f7f', 9)}
      ${ng(22, 24)}${ok(182, 24)}${tag(80, 202, 'てで はらう', null, null, 13)}${tag(240, 202, 'しずかに はなれる', null, null, 13)}`);
  }
  {
    const n = 'bk-look';
    const wasp = `${line('M-4 7L-9 20L-7 36M2 8L0 22L4 40M7 7L9 22L15 38', '#a86a2c', 2)}${line('M-6 7L-13 18L-12 33M0 8L-3 24L-1 42M5 7L6 24L10 42', '#d98f35', 2.200)}${P('#d8c79c', 'M3 -6C14 -22 34 -30 42 -25C42 -17 20 -7 5 -3Z')}${P('#eddfb8', 'M0 -7C2 -26 16 -42 24 -38C27 -30 14 -12 4 -5ZM2 -5C16 -14 32 -16 36 -11C32 -5 16 -2 4 -2Z')}<path d="M8 1L17 1" stroke="${DK}" stroke-width="2.600"/>${P('#e8b545', 'M15 1C20 -8 34 -9 50 5C36 14 20 11 15 1Z')}${P(DK, 'M20 -4.500L24.500 -6.300Q28 1 25 9.300L20.500 7.300Q23 1 20 -4.500ZM31 -5.300L35 -3.900Q38 2 35.500 9.200L31 9.900Q34 2 31 -5.300ZM43 0L50 5L42.500 8.300Q44.500 4 43 0Z')}<ellipse rx="10" ry="8" fill="#5b4232"/>${line('M-5 -4Q0 -7 5 -4M-4 3Q0 5 5 3', '#e8b545', 1.800)}${line('M-15 -5L-22 -16M-12 -5L-15 -18', '#d98f35', 1.900)}<circle cx="-14" cy="1" r="7" fill="#e5a03c"/><ellipse cx="-16.500" cy="0" rx="2.500" ry="3.500" fill="#33291f"/>`;
    add(n, '320 236', 'はなに きた ハチを、すこし はなれた ところから みる。とんで いる ときに あしを だらんと さげて いれば アシナガバチ。ミツバチは うしろあしに かふんの だんごを つけて いる ことが ある', `${bg(236, '#d5e6ea')}${cloud(34, 30, .8)}${hills(150, 236)}${tree(22, 152, 1.2)}<path d="M112 236Q120 186 220 182T320 186V236Z" fill="#a98056"/><path d="M112 236Q124 196 220 190T320 194V236Z" fill="#8f6a47"/>
      ${flower(272, 150, 1.5, '#e8a0b0', 38)}${flower(220, 178, 1.1, '#b9a3d6', 30)}${flower(304, 190, 1.1, '#f0c06a', 24)}${flower(166, 192, .9, '#e8a0b0', 26)}
      ${at(254, 118, 1.15, SB + pollen)}${at(150, 72, 1.1, wasp)}
      ${shadow(52, 214, 22)}${person(52, 214, 1.7, { top: '#f1e6c0', bottom: '#6a98bd', hair: '#4a3a30' })}
      ${line('M78 196H126', WHITE, 2.500, ' stroke-dasharray="1 7"')}
      ${tag(74, 126, 'はなれて みる', null, null, 13)}${tag(66, 92, 'あしを さげる？', 137, 106)}${tag(186, 152, 'かふんの だんご？', 259, 139)}`);
  }

  // ================= ミツバチの ダンス =================
  {
    const n = 'bdn-round';
    add(n, '320 220', 'すの ちかく（50メートルより ちかい）で みつを みつけた ハチは、ちいさく まるく、みぎ・ひだりと むきを かえながら まわる「まるい ダンス」を する', `${comb(n, 15)}${defs(n, TB)}${fill(n, 0, 0, 320, 220)}
      <g transform="translate(-10 0)">${line('M66 52A54 54 0 1 1 51 118', RED, 5)}${P(RED, 'M51 103L42 120L61 119Z')}${line('M121 78A36 36 0 1 0 124 107', BLUE, 5)}${P(BLUE, 'M131 95L129 114L114 103Z')}
      ${at(150, 90, 1, `<ellipse cx="3" cy="14" rx="15" ry="22" fill="#7a5522" opacity=".22"/>`)}${use(n, 149, 84, 1.15, 172)}</g>${use(n, 26, 176, .8, 40)}${use(n, 24, 40, .8, 120)}
      <path d="M184 18H320V178H184Q172 178 172 166V30Q172 18 184 18Z" fill="#cfe4ea"/><path d="M172 112Q250 100 320 110V178H184Q172 178 172 166Z" fill="#a9cc88"/><path d="M172 144Q250 132 320 142V178H184Q172 178 172 166Z" fill="#8fb870"/>${cloud(286, 42, .6)}
      ${hive(216, 142, .95)}${flower(286, 114, .95, '#e8a0b0', 34)}${line('M240 116Q256 94 272 106', WHITE, 2.500, ' stroke-dasharray="1 6"')}
      ${tag(242, 162, '50メートルより ちかい', null, null, 11.5)}${tag(96, 200, 'まるい ダンス', null, null, 13.5)}`);
  }
  {
    const n = 'bdn-eight';
    add(n, '320 252', 'とおくの はなを みつけた ハチは、まっすぐ すすみながら おしりを ふり、はんえんを かいて もどる。こんどは はんたいがわに もどり、8のじを かく', `${comb(n, 15)}${defs(n, TB)}${fill(n, 0, 0, 320, 252)}
      <g transform="translate(0 9)">
      ${line('M168 40C250 8 292 56 290 112C288 170 244 206 176 194', '#e07b3a', 6)}${P('#e07b3a', 'M164 191L182 183L180 204Z')}${line('M152 40C70 8 28 56 30 112C32 170 76 206 144 194', BLUE, 6)}${P(BLUE, 'M156 191L138 183L140 204Z')}
      ${at(160, 118, 1, wag(144, RED, 5))}${P(RED, 'M160 34L170 52H150Z')}
      <g opacity=".35">${use(n, 160, 110, 1.5, 13)}${use(n, 160, 110, 1.5, -13)}</g>${use(n, 160, 110, 1.5)}${line('M134 152Q130 160 135 168M186 152Q190 160 185 168', WHITE, 3)}</g>
      ${tag(84, 172, 'ひだりに もどる')}${tag(236, 172, 'みぎに もどる')}${tag(160, 20, 'しりを ふって まっすぐ')}${tag(160, 232, '8のじ（しりふり）ダンス', null, null, 13.5)}`);
  }
  const field = (w, h, y) => `<rect width="${w}" height="${h}" fill="#cfe4ea"/><path d="M0 ${y}Q${w / 2} ${y - 8} ${w} ${y}V${h}H0Z" fill="#b4d294"/><path d="M0 ${y + 34}Q${w / 2} ${y + 24} ${w} ${y + 34}V${h}H0Z" fill="#a0c680"/><path d="M0 ${y + 78}Q${w / 2} ${y + 68} ${w} ${y + 78}V${h}H0Z" fill="#8fb870"/>`;
  const ray = (x0, y0, x1, y1, c = WHITE) => line(`M${x0} ${y0}L${x1} ${y1}`, c, 3, ' stroke-dasharray="1 7"');
  {
    const n = 'bdn-direction';
    add(n, '320 230', 'たてに たった すの うえで、まっすぐ うえに しりふりを すると「たいようの ほうへ とべ」と いう いみに なる', `${field(320, 230, 78)}${sun(78, 36, 16)}${cloud(24, 58, .6)}${cloud(134, 30, .6)}
      ${P('#dcebc4', 'M62 156L75 92H81L94 156Z')}${ray(78, 146, 78, 112)}${flower(78, 88, .9, '#e8a0b0', 18)}${hive(78, 194, 1.1)}${at(78, 130, .55, TB)}
      ${comb(n, 12)}${defs(n, TB)}${P('#8f6a47', 'M186 206h8v14h-8zM280 206h8v14h-8z')}${frame(n, 172, 24, 130, 178)}
      ${at(237, 122, 1, loops(48, 46) + wag(96))}${use(n, 237, 118, 1.15)}${arrow(237, 48, 0, 20, RED, 9)}
      ${tag(276, 46, 'まうえ', 242, 55)}${tag(78, 212, 'そと', null, null, 13)}${tag(237, 190, 'すの なか', null, null, 13)}`);
  }
  {
    const n = 'bdn-40', a = 40 * Math.PI / 180, X = r => f1(-r * Math.sin(a)), Y = r => f1(-r * Math.cos(a));
    add(n, '320 236', 'はなが たいようより ひだりに 40どの ほうこうに あれば、しりふりの まっすぐな ぶぶんを まうえから ひだりに 40ど かたむける', `${field(320, 236, 62)}${sun(104, 32, 15)}${cloud(40, 34, .7)}
      ${ray(104, 150, 104, 60)}${ray(104 + X(20), 168 + Y(20), 104 + X(86), 168 + Y(86), RED)}${line(`M104 116A52 52 0 0 0 ${104 + X(52)} ${168 + Y(52)}`, '#e07b3a', 3.500)}${flower(104 + X(110), 168 + Y(110), 1, '#e8a0b0', 22)}${hive(104, 196, 1.05)}
      ${comb(n, 12)}${defs(n, TB)}${P('#8f6a47', 'M194 208h8v14h-8zM284 208h8v14h-8z')}${frame(n, 180, 24, 124, 180)}
      ${ray(242, 126, 242, 40, '#7a5522')}${at(242, 126, 1, loops(46, 42) + wag(92), -40)}${use(n, 242, 126, 1.05, -40)}${at(242, 126, 1, arrow(0, -74, 0, 18, RED, 9), -40)}${line(`M242 60A66 66 0 0 0 ${242 + X(66)} ${126 + Y(66)}`, '#e07b3a', 3.500)}
      ${tag(78, 97, '40ど', null, null, 12.5)}${tag(218, 46, '40ど', null, null, 12.5)}${tag(272, 38, 'まうえ')}${tag(104, 214, 'そと', null, null, 13)}${tag(242, 192, 'すの なか', null, null, 13)}`);
  }
  {
    const n = 'bdn-distance', k = 46; // 1びょう = 46
    const z = (x, y, s) => { const m = Math.round(s * k / 6.5); let d = `M${x} ${y}`; for (let i = 1; i <= m; i++) d += `L${f1(x + i * s * k / m)} ${i === m ? y : y + (i % 2 ? -6 : 6)}`; return line(d, RED, 3.5); };
    const row = (y, s) => `${fill(n, 0, y, 320, 46)}<rect y="${y}" width="320" height="3" fill="#a87a35" opacity=".5"/><rect x="58" y="${y + 13}" width="${s * k}" height="20" rx="4" fill="${WHITE}" opacity=".7"/>${z(58, y + 23, s)}${use(n, 40, y + 23, .72, 90)}`;
    add(n, '320 250', 'はなまでの きょりは、しりふりを する じかんの ながさで つたえる。200メートルで やく 0.5びょう、4500メートルで やく 4びょう', `${comb(n, 11)}${defs(n, TB)}${bg(250, '#cfe4ea')}
      <path d="M0 44Q90 36 180 42T320 40V64H0Z" fill="#a9cc88"/>${hive(34, 58, .8)}${flower(76, 34, .75, '#e8a0b0', 26)}${ray(52, 34, 64, 32)}${tag(142, 34, '200メートル', null, null, 12.5)}${cloud(252, 22, .7)}${row(62, .5)}${tag(130, 85, '0.5びょう', null, null, 12.5)}
      <rect y="108" width="320" height="60" fill="#cfe4ea"/><path d="M150 150L196 122L226 138L262 118L320 146V160H130Z" fill="#a9c4b4"/><path d="M0 150Q90 138 180 146T320 140V170H0Z" fill="#a9cc88"/>${tree(190, 150, .45)}${tree(224, 148, .4)}${tree(243, 148, .38)}${hive(34, 164, .8)}${ray(54, 138, 276, 126)}${flower(294, 128, .5, '#e8a0b0', 28)}${tag(112, 156, '4500メートル', null, null, 12.5)}
      ${row(168, 4)}${tag(282, 191, '4びょう', null, null, 12.5)}<rect y="214" width="320" height="36" fill="#b98a4a"/>${tag(160, 232, 'とおいほど ながく しりを ふる', null, null, 13)}`);
  }
  {
    const n = 'bdn-dark';
    add(n, '320 224', 'ダンスは くらい すの なかで おこなわれる。なかまは おどる ハチの すぐ うしろに ついて いき、しょっかくで さわったり、はねの ブーンと いう おとを かんじたり する', `${comb(n, 15, '#4b3d3f', '#6a5245', 3)}${defs(n, TB)}${fill(n, 0, 0, 320, 224)}<ellipse cx="160" cy="100" rx="120" ry="92" fill="#c98f45" opacity=".13"/><ellipse cx="160" cy="100" rx="78" ry="70" fill="#e0a85a" opacity=".15"/>
      ${use(n, 160, 64, 1.5)}<g fill="none" stroke="#f1d79a" stroke-width="3" stroke-linecap="round"><path d="M202 62Q210 76 204 92M214 54Q226 76 217 100M118 62Q110 76 116 92M106 54Q94 76 103 100"/></g>
      ${use(n, 160, 152, 1.2)}${use(n, 122, 133, 1.2, 48)}${use(n, 198, 133, 1.2, -48)}
      <g opacity=".45">${use(n, 32, 60, 1, 100)}${use(n, 292, 56, 1, -110)}${use(n, 24, 176, 1, 60)}${use(n, 298, 172, 1, -60)}</g>
      ${tag(262, 22, 'はねの おと', 214, 56)}${tag(50, 108, 'さわる', 138, 107)}${tag(160, 206, 'くらやみで さわって・きいて わかる', null, null, 13)}`);
  }
  {
    const n = 'bdn-sun-move', d = (x, r) => `${frame(n, x - 48, 144, 96, 82)}${ray(x, 184, x, 150, '#7a5522')}${at(x, 186, 1, line('M0 28V-26', RED, 4) + P(RED, 'M0 -36L8 -22H-8Z'), r)}${use(n, x, 186, .72, r)}`;
    add(n, '320 262', 'たいようは じかんと ともに うごく。すると ダンスの むきも、たいようが うごいた ぶんだけ かわる', `${comb(n, 10, '#edcf86', '#d3a04a', 2.4)}${defs(n, TB)}${field(320, 262, 82)}<defs><linearGradient id="f-${n}-gx"><stop stop-color="#f6dcae"/><stop offset=".4" stop-color="#cfe4ea"/><stop offset=".6" stop-color="#cfe4ea"/><stop offset="1" stop-color="#efb48a"/></linearGradient></defs><rect width="320" height="90" fill="url(#f-${n}-gx)"/><path d="M0 82Q160 74 320 82V120H0Z" fill="#b4d294"/>
      ${line('M66 58Q160 -26 254 58', WHITE, 3, ' stroke-dasharray="1 8"')}${P(WHITE, 'M170 9L170 23L182 16Z')}${sun(66, 56, 13)}${at(254, 56, 1, '<circle r="20" fill="#e58a4a" opacity=".3"/><circle r="13" fill="#e8934f"/>')}
      ${ray(148, 112, 84, 66, '#e0a030')}${ray(172, 112, 236, 66, '#d9763a')}${flower(160, 62, .9, '#e8a0b0', 24)}${hive(160, 130, .85)}
      ${d(66, 55)}${d(254, -55)}${next(156, 186, RED)}
      ${tag(28, 24, 'あさ', null, null, 13)}${tag(280, 24, 'ゆうがた', null, null, 13)}${tag(160, 248, 'ダンスの むきも かわる', null, null, 13)}`);
  }
  {
    const n = 'bdn-polarized', sx = 236, sy = 58; let arcs = '';
    for (let r = 62; r < 270; r += 26) arcs += `<circle cx="${sx}" cy="${sy}" r="${r}" stroke-dasharray="${15} ${11}"/>`;
    add(n, '320 224', 'たいようが くもに かくれても、ハチは あおぞらの ひかりの むき（へんこう）を みて ほうがくが わかる。ハチには あおぞらが もようの ように みえて いる', `${bg(224, '#a9d0e4')}<circle cx="${sx}" cy="${sy}" r="150" fill="#c2dfec"/><circle cx="${sx}" cy="${sy}" r="90" fill="#d6eaf1"/><g fill="none" stroke="#7a8fc9" stroke-width="5" stroke-linecap="round" opacity=".75">${arcs}</g>
      <circle cx="${sx}" cy="${sy - 6}" r="30" fill="#f6e2a0"/>${cloud(sx - 2, sy + 4, 2.1, '#b9c6d0')}${cloud(sx - 6, sy, 1.9, '#f3f5f4')}
      ${hills(182, 224)}${flower(20, 182, .8, '#e8a0b0', 30)}${flower(298, 180, .8, '#f0c06a', 30)}${at(94, 116, 1.5, SB, 0, -1)}
      ${tag(236, 116, 'くもに かくれた たいよう', null, null, 12)}${tag(160, 206, 'ハチには そらの もようが みえる', null, null, 13)}`);
  }
  {
    const n = 'bdn-marked', b = (x, y, c, f = 1, s = .85) => `${use(n, x, y, s, 0, f)}<circle cx="${x}" cy="${y - 6 * s}" r="4.200" fill="${c}" stroke="#fff" stroke-width="1"/>`;
    add(n, '320 230', 'フォン・フリッシュは、えさばに きた ハチに 1ぴきずつ いろの てんで しるしを つけ、どの ハチが どう おどるかを しらべた', `${defs(n, SB)}${bg(230, '#d5e6ea')}${cloud(150, 26, .7)}${hills(120, 230)}${tree(22, 124, 1.3)}${hive(66, 126, .75)}
      ${person(256, 206, 3.3, { top: '#8d8f86', bottom: '#5a5f70', hair: '#b9b4a8', arm: '<path d="M6 -21.500L10 -13" stroke="#8d8f86" stroke-width="3.600" stroke-linecap="round"/><path d="M-6 -21.500L-13 -15.500" stroke="#7c7e76" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14.200" cy="-15" r="2" fill="#f3cfae"/><path d="M-13.500 -16L-20 -13" stroke="#8a6449" stroke-width="1"/><path d="M-20 -13l-2.500 1" stroke="#c9634e" stroke-width="1.600" stroke-linecap="round"/>' })}
      <circle cx="246" cy="105.500" r="6" fill="none" stroke="${INK}" stroke-width="1.300"/><circle cx="266" cy="105.500" r="6" fill="none" stroke="${INK}" stroke-width="1.300"/><path d="M252 105.500h8" stroke="${INK}" stroke-width="1.300"/>
      <rect y="176" width="320" height="54" fill="#b98a5e"/><rect y="176" width="320" height="6" fill="#d6ab7c"/>${line('M0 204H320', '#a5774d', 1.500)}
      ${shadow(100, 194, 74, 8)}<ellipse cx="98" cy="186" rx="72" ry="13" fill="#dfe6e6"/><ellipse cx="98" cy="183" rx="72" ry="13" fill="${WHITE}"/><ellipse cx="98" cy="183" rx="52" ry="7.500" fill="#e0a540"/><path d="M58 181Q80 176 104 177" stroke="#f4cf80" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      ${b(54, 164, BLUE, -1)}${b(108, 164, '#4f9f6f')}${b(166, 157, RED)}${b(112, 92, '#a07cc0', 1, .7)}
      ${tag(118, 48, 'いろの てんで しるし', 112, 86, 12.5)}${tag(98, 212, 'えさば', null, null, 13)}${tag(248, 212, 'フォン・フリッシュ', null, null, 12.5)}`);
  }
  {
    const n = 'bdn-nobel', medal = x => `<path d="M${x - 10} 128L${x} 144L${x + 10} 128" stroke="${BLUE}" stroke-width="3" fill="none"/><circle cx="${x}" cy="148" r="7.500" fill="#c99238"/><circle cx="${x - .8}" cy="147.200" r="5.800" fill="#eec45a"/>`;
    const man = (x, o) => `${shadow(x, 184, 26)}${person(x, 184, 2.55, { bottom: '#33343c', top: '#33343c', ...o })}${P(WHITE, `M${x - 8} 126L${x} 150L${x + 8} 126Z`)}${medal(x)}`;
    add(n, '320 226', '1973ねん、カール・フォン・フリッシュは、コンラート・ローレンツ、ニコ・ティンバーゲンと いっしょに ノーベルしょうを うけた', `${bg(226, '#e6d3bd')}<path d="M0 0H42Q46 90 26 168H0ZM320 0H278Q274 90 294 168H320Z" fill="#a94f48"/><path d="M12 0Q18 90 10 168M28 0Q34 90 20 168M308 0Q302 90 310 168M292 0Q286 90 300 168" stroke="#8c3d3a" stroke-width="4" fill="none"/><rect y="166" width="320" height="60" fill="#b98a5e"/><path d="M34 166H286L312 200H8Z" fill="#6a85ad"/><path d="M42 170H278" stroke="#8fa6c6" stroke-width="3"/>
      ${man(62, { hair: '#d9d5ca' })}${man(160, { hair: '#ece9e0' })}${man(258, { hair: '#c4beb0' })}
      <path d="M144 111Q144 129 160 130Q176 129 176 111Q170 117 160 116Q150 117 144 111Z" fill="#ece9e0"/><path d="M156 119Q160 121 164 119" stroke="${INK}" stroke-width="1.600" fill="none" stroke-linecap="round"/>
      ${[54.500, 69.500].map(x => `<circle cx="${x}" cy="106.500" r="5" fill="none" stroke="${INK}" stroke-width="1.200"/>`).join('')}<path d="M59.500 106.500h5" stroke="${INK}" stroke-width="1.200"/>
      ${tag(160, 28, '1973ねん ノーベルしょう', null, null, 14)}${tag(64, 208, 'フォン・フリッシュ', null, null, 11.5)}${tag(166, 208, 'ローレンツ', null, null, 11.5)}${tag(262, 208, 'ティンバーゲン', null, null, 11.5)}`);
  }
  {
    const n = 'bdn-wenner';
    add(n, '320 226', '1967ねん、アメリカの ウェナーは、ハチは ダンスでは なく においだけで えさを みつけて いると はんろん した', `${comb(n, 12)}${fill(n, 0, 0, 160, 226)}<rect x="160" width="160" height="226" fill="#d5e6ea"/><path d="M160 150Q240 138 320 148V226H160Z" fill="#a9cc88"/><path d="M160 184Q240 172 320 182V226H160Z" fill="#8fb870"/><rect x="158.500" width="3" height="226" fill="${WHITE}"/>
      ${at(62, 106, 1, loops(44, 40) + wag(88))}${at(62, 102, 1, TB)}
      ${flower(280, 140, 1.35, '#e8a0b0', 34)}<g fill="none" stroke="#a07cc0" stroke-width="3.500" stroke-linecap="round" opacity=".8"><path d="M262 116q-8 -8 0 -16t0 -16M280 108q-8 -8 0 -16t0 -16M298 116q-8 -8 0 -16t0 -16"/></g>${at(224, 88, .9, SB, 0, -1)}
      ${shadow(160, 196, 28)}${person(160, 196, 2.3, { top: '#5f8f9f', bottom: '#6b5a4c', hair: '#6b4a35', arm: '<path d="M-6 -21.500L-9 -13" stroke="#5f8f9f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9.300" cy="-11.800" r="1.900" fill="#f3cfae"/><path d="M6 -21L16 -24" stroke="#5f8f9f" stroke-width="3.600" stroke-linecap="round"/><circle cx="17.800" cy="-24.500" r="1.900" fill="#f3cfae"/>' })}
      ${tag(160, 24, '1967ねんの はんろん', null, null, 13.5)}${tag(56, 176, 'ダンス？', null, null, 13)}${tag(262, 196, 'においだけ？', null, null, 13)}${tag(160, 212, 'ウェナー')}`);
  }
  {
    const n = 'bdn-radar';
    add(n, '320 230', '2005ねん、ライリーたちは ハチに ちいさな アンテナを つけて レーダーで とびかたを おった。ダンスを みた ハチは、おしえられた ばしょの ちかくへ まっすぐ とんだ', `${bg(230, '#d5e6ea')}${cloud(60, 60, .7)}${hills(128, 230)}${tree(104, 132, .7)}${tree(122, 130, .55)}
      ${line('M62 138L258 92', RED, 3.500, ' stroke-dasharray="7 7"')}${P(RED, 'M270 89L256 85L259 99Z')}${flower(290, 96, 1.05, '#e8a0b0', 40)}${hive(38, 162, 1.1)}
      ${at(150, 106, 1, `${SB}${line('M2 -9V-52', '#5d6c75', 1.8)}<circle cx="2" cy="-53" r="3" fill="${RED}"/>`, -13, -1)}
      <g fill="none" stroke="#8f83bf" stroke-width="3" stroke-linecap="round"><path d="M202 158Q196 148 204 138M190 160Q180 146 192 130M178 162Q164 144 180 122"/></g>
      ${shadow(246, 206, 34)}<path d="M236 204L244 168H252L262 204Z" fill="#7d8d95"/><path d="M228 204H270V209H228Z" fill="#5d6c75"/>${at(238, 160, 1, '<ellipse rx="12" ry="31" fill="#8d9ca4"/><ellipse cx="-4" rx="10" ry="30" fill="#dfe6e8"/><ellipse cx="-2" rx="7" ry="24" fill="#c3ced3"/><path d="M-3 0L-20 -3M-5 -20L-20 -3L-5 20" stroke="#5d6c75" stroke-width="2" fill="none"/><circle cx="-20" cy="-3" r="3.500" fill="#4f5d65"/>', 18)}
      ${tag(214, 32, 'まっすぐ はなの ちかくへ', null, null, 13)}${tag(84, 32, 'アンテナ', 137, 54)}${tag(190, 200, 'レーダー', 241, 190)}`);
  }
  {
    const n = 'bdn-learn';
    add(n, '320 224', '2023ねんの けんきゅうでは、おどる まえに ほかの ハチの ダンスを みられなかった ハチは、みだれた ダンスを した。きょりの つたえかたは、いちど きまると いっしょう かわらなかった', `${comb(n, 13)}${defs(n, TB)}${fill(n, 0, 0, 320, 224)}<rect x="160" width="160" height="224" fill="#8f83bf" opacity=".2"/><rect x="158" width="4" height="224" fill="${WHITE}"/>
      ${at(80, 84, 1, loops(46, 42) + wag(92))}${P(RED, 'M80 28L88 41H72Z')}${use(n, 80, 78, 1)}${use(n, 80, 147, .85)}${use(n, 38, 138, .8, 40)}
      ${line('M240 142L226 132L238 122L214 112L236 100L222 84L250 78L238 60L262 50', RED, 3.500)}${line('M262 50C304 36 312 90 270 96C240 104 296 128 276 146C258 160 214 158 206 128C198 104 210 84 192 70C184 48 220 32 226 58', WHITE, 3.500, ' stroke-dasharray="1 7"')}${use(n, 240, 88, 1, 24)}
      ${ok(22, 22)}${ng(182, 22)}${tag(80, 202, 'みて ならった', null, null, 13)}${tag(240, 202, 'みて いない', null, null, 13)}`);
  }
  {
    const n = 'bdn-look', cr = (x, y, r, c, d) => at(x, y, 1, `<rect x="-6" y="0" width="12" height="46" rx="2" fill="${c}"/><rect x="2" y="0" width="4" height="46" fill="${d}"/><path d="M-6 0L-2 -10H2L6 0Z" fill="${c}"/><rect x="-6" y="10" width="12" height="26" fill="${WHITE}" opacity=".45"/>`, r);
    add(n, '320 236', 'かみに すと はなと たいようを かいて、じぶんが ハチなら しりふりを どの むきに するか よそうする。たいようの ほうが まうえ', `${bg(236, '#cda577')}${line('M0 58H320M0 124H320M0 190H320', '#b98f62', 2)}<path d="M26 24L262 16L270 192L32 198Z" fill="#8a6440" opacity=".3"/><path d="M22 18L258 12L264 186L28 192Z" fill="${WHITE}"/>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">${`<circle cx="104" cy="52" r="15" fill="#f0c04a" stroke="#e0a030" stroke-width="3"/><path d="M104 28v-6M84 40l-6 -4M124 40l6 -4M80 58l-7 2M128 58l7 2" stroke="#e0a030" stroke-width="4"/><path d="M104 128V80" stroke="#e0a030" stroke-width="3" stroke-dasharray="2 8"/><path d="M118 132L180 92" stroke="${RED}" stroke-width="3" stroke-dasharray="2 8"/><path d="M104 104A40 40 0 0 1 137 120" stroke="${BLUE}" stroke-width="3.500"/>`}
      <path d="M86 136H122V166H86Z" fill="#d9b483" stroke="#8a6449" stroke-width="3.500"/><path d="M80 134H128" stroke="#8a6449" stroke-width="5"/><path d="M98 156H110" stroke="#4a3428" stroke-width="4"/><path d="M200 94V124M200 118Q210 106 214 112" stroke="#6a9a55" stroke-width="4"/></g>${flower(200, 80, 1.1)}
      ${at(290, 150, 1, '<path d="M-26 90C-22 40 -20 24 -14 14L-46 -8Q-50 -16 -40 -15L-8 0Q10 6 14 26L34 90Z" fill="#f3cfae"/><path d="M-10 16Q4 20 8 40" stroke="#dba987" stroke-width="2.500" fill="none"/>')}${at(268, 142, 1, `<rect x="-5" y="0" width="10" height="56" rx="2" fill="${RED}"/><rect x="2" y="0" width="3" height="56" fill="#a94f3e"/><path d="M-5 0L-1 -9H1L5 0Z" fill="${RED}"/>`, -58)}
      ${cr(286, 24, 14, '#e0a030', '#c08020')}${cr(302, 86, -10, '#6a9a55', '#4f7d3e')}
      ${tag(192, 154, 'まうえから なんど？', 128, 111, 12.5)}${tag(142, 214, 'じぶんが ハチに なって よそう', null, null, 13)}`);
  }

  // ================= はちみつの とりかたの れきし =================
  {
    const n = 'bhy-cave', c = '#9c4a32';
    add(n, '320 240', 'スペインの アラーニャどうくつの かべの えには、がけの すから はちみつを あつめる ひとが かかれて いる', `${bg(240, '#4d3f38')}<path d="M18 240C6 150 20 60 74 26C130 0 220 2 262 34C312 72 314 170 300 240Z" fill="#c9a578"/><path d="M40 210C30 140 46 72 90 44C140 20 212 24 246 52C286 90 288 160 276 210Z" fill="#dcbc90"/><path d="M66 74Q100 48 130 52M236 176Q262 160 264 130M60 160Q74 150 72 130" stroke="#b9946a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0 206Q60 192 150 204T320 196V240H0Z" fill="#6b5548"/>
      ${line('M150 30C140 80 150 120 132 200M164 30C158 80 168 130 152 200', c, 3.200)}
      <ellipse cx="166" cy="76" rx="8" ry="9.500" fill="${c}"/>${P(c, 'M160 84C154 96 150 108 148 122L162 126C168 112 172 98 172 86Z')}${line('M170 90L198 82M160 92L142 102L132 122', c, 5)}${line('M150 120L140 140L152 154M158 122L164 142L156 160', c, 5.500)}
      ${line('M132 120Q132 112 128 122', c, 2)}${P(c, 'M120 124Q130 118 140 124L136 146Q130 150 124 146Z')}
      ${P('#7a3524', 'M206 66C220 60 232 72 230 88C228 102 212 104 206 94C202 86 200 72 206 66Z')}
      ${[[246, 62], [256, 82], [244, 104], [222, 46], [240, 124], [214, 122], [262, 104], [194, 50]].map(([x, y], i) => at(x, y, 1, `<ellipse rx="4.500" ry="2" fill="${c}"/><path d="M-1 0L-4 -5M1 0L4 -5" stroke="${c}" stroke-width="1.600"/>`, i * 37)).join('')}
      ${shadow(48, 216, 22)}${person(48, 216, 1.45, { top: '#6a98bd', bottom: '#5a5f70', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -30" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="14" cy="-31.200" r="1.800" fill="#f3cfae"/>' })}
      ${tag(266, 164, 'がけの す', 219, 92)}${tag(84, 88, 'ひと', 157, 104)}${tag(178, 222, 'どうくつの えの まね', null, null, 13)}`);
  }
  const chunk = (n, x, y, w, h, r = 0) => at(x, y, 1, `<path d="M0 6L${w * .3} 0L${w * .6} 5L${w} 2L${w - 4} ${h * .5}L${w} ${h}L${w * .55} ${h - 4}L${w * .2} ${h}L3 ${h * .6}Z" fill="#b9782c" transform="translate(2 3)"/><path d="M0 6L${w * .3} 0L${w * .6} 5L${w} 2L${w - 4} ${h * .5}L${w} ${h}L${w * .55} ${h - 4}L${w * .2} ${h}L3 ${h * .6}Z" fill="url(#f-${n}-px)"/>`, r);
  {
    const n = 'bhy-crush';
    add(n, '320 226', 'むかしの やりかたでは、しぜんに できた すを さがして とり、くだいて はちみつを しぼりとった', `${comb(n, 6, '#d99a3a', '#f0cf86', 2.2)}${bg(226, '#d9e4c8')}<path d="M0 104Q80 88 170 100T320 92V170H0Z" fill="#a9cc88"/>${tree(292, 106, 1.6)}${tree(262, 102, 1.1, '#6fae88')}
      ${P('#7a553b', 'M0 0H26C24 50 26 90 40 130H0Z')}${P('#8f6a4c', 'M10 0H26C24 50 26 90 40 130H26C14 90 16 40 10 0Z')}${P('#4a3428', 'M6 30C18 24 24 40 22 62C20 78 8 78 6 62Z')}${P('#d99a3a', 'M9 36Q18 34 18 52Q14 66 10 60Z')}
      <rect y="150" width="320" height="76" fill="#a97c55"/><rect y="150" width="320" height="6" fill="#c99d72"/>${line('M0 186H320', '#94693f', 1.500)}
      ${shadow(96, 178, 60, 7)}${chunk(n, 56, 112, 34, 30, -12)}${chunk(n, 92, 106, 40, 34, 10)}${chunk(n, 76, 116, 34, 28)}${P('#8a5f3e', 'M36 132H156Q152 176 118 178H74Q40 176 36 132Z')}${P('#a5774f', 'M36 132H156L154.500 140H37.500Z')}${P('#6f4a30', 'M156 132Q152 176 118 178H100Q136 170 140 132Z', ' opacity=".5"')}
      ${line('M118 118L146 50', '#8f6a47', 11)}${line('M116 117L143 50', '#b38a60', 4)}${line('M58 100l-7 -8M78 96l-2 -11M136 104l9 -6', RED, 3)}
      ${next(180, 136)}
      ${at(248, 46, 1, `${line('M-46 2H46', '#8f6a47', 7)}${line('M0 2V14', '#d8c6a0', 5)}${P('#efe3c6', 'M-6 12H6C10 22 26 30 26 46C26 62 8 66 0 74C-8 66 -26 62 -26 46C-26 30 -10 22 -6 12Z')}${P('#d9a548', 'M-24 50C-18 62 -6 66 0 74C8 66 26 62 26 46Q8 58 -24 50Z', ' opacity=".8"')}${line('M-5 16C-10 28 4 38 -8 56M5 16C12 30 -2 38 10 54', '#d3c19a', 2.500)}`)}
      ${line('M206 48V150M290 48V150', '#8f6a47', 6)}${line('M248 120V146', '#e0a030', 5)}${shadow(250, 180, 34, 5)}${P('#dfeaea', 'M222 134H274L270 180H226Z')}${P('#e0a030', 'M223.500 152H272.500L270 180H226Z')}${P('#f0c060', 'M223.500 152H272.500L272 157H224Z')}${line('M230 140L232 172', '#fff', 3, ' opacity=".6"')}
      ${tag(96, 204, 'すを くだく', null, null, 13)}${tag(248, 204, 'しぼって とる', null, null, 13)}`);
  }
  {
    const n = 'bhy-egypt', tube = `<rect width="42" height="21" rx="10" fill="#a4623e"/><rect width="42" height="15" rx="7.500" fill="#bf7a50"/><path d="M10 4H32" stroke="#dba07a" stroke-width="3" stroke-linecap="round"/><ellipse cx="7" cy="10.500" rx="6.500" ry="10" fill="#d3946a"/><circle cx="6.500" cy="11" r="2.800" fill="#4a2f22"/>`;
    const bee = (x, y, f = 1) => at(x, y, .9, '<path d="M-2 -3L4 -16L10 -13L4 -2Z" fill="#f3e6c8"/><ellipse cx="8" cy="1" rx="11" ry="5" fill="#d9a03c"/><path d="M5 -4V6M11 -4V6" stroke="#6b3f2a" stroke-width="2.500"/><circle cx="-5" r="4.500" fill="#6b3f2a"/><path d="M-7 -3L-13 -9M-1 5L-3 11M5 6L5 12M11 6L13 12" stroke="#6b3f2a" stroke-width="1.600"/>', 0, f);
    add(n, '320 240', 'エジプトでは、きげんぜん 2400ねんごろの たいようしんでんの かべに、やきものの つつの すばこが かかれて いる', `${defs(n, tube)}${bg(240, '#e0c391')}<path d="M0 54H320M0 108H320M0 162H320M60 0V54M190 0V54M290 54V108M36 108V162M284 108V162" stroke="#cdab76" stroke-width="2"/>
      <rect x="54" y="44" width="212" height="146" fill="#c8a56e"/><rect x="58" y="48" width="208" height="142" fill="#ecd6a8"/><path d="M58 182H266" stroke="#a87a4a" stroke-width="4"/>
      <circle cx="162" cy="70" r="15" fill="#cf7a3c"/><circle cx="160" cy="68" r="11" fill="#e09a4c"/>${line('M162 90V100M144 86L138 96M180 86L186 96', '#cf7a3c', 3)}${bee(92, 82)}${bee(232, 82, -1)}
      ${[0, 1, 2].map(r => [0, 1, 2, 3].map(i => use(n, 72 + i * 45, 110 + r * 23)).join('')).join('')}
      ${[24, 296].map(x => `<rect x="${x - 19}" y="18" width="38" height="190" fill="#d2ad74"/><rect x="${x - 19}" y="18" width="13" height="190" fill="#e9cd98"/><rect x="${x + 10}" y="18" width="9" height="190" fill="#b48d56"/><path d="M${x - 24} 0H${x + 24}V10L${x + 19} 24H${x - 19}L${x - 24} 10Z" fill="#dcb980"/><path d="M${x - 19} 40H${x + 19}M${x - 19} 48H${x + 19}" stroke="#b9694a" stroke-width="3"/>`).join('')}
      <path d="M0 202H320V240H0Z" fill="#b28a58"/><path d="M0 202H320V207H0Z" fill="#cfa874"/>
      ${tag(160, 24, 'きげんぜん 2400ねんごろ', null, null, 13.5)}${tag(160, 223, 'つちの つつを つみかさねた すばこ', null, null, 13)}`);
  }
  // わらの かご：(0,0) が そこの まんなか、高さ 84
  const skep = (door = true) => `${P('#d3a850', 'M-44 0C-46 -44 -30 -84 0 -84S46 -44 44 0Z')}${P('#b98a38', 'M8 -83C34 -78 46 -40 44 0H22C28 -34 24 -66 8 -83Z')}${P('#ecca7c', 'M-36 -20C-36 -48 -26 -68 -12 -76C-22 -56 -28 -38 -28 -20Z')}${line('M-43.500 -14Q0 -5 43.500 -14M-42 -29Q0 -20 42 -29M-38 -44Q0 -35 38 -44M-31.500 -58Q0 -50 31.500 -58M-21 -72Q0 -66 21 -72', '#9a7030', 2.600)}${line('M-32 -7l3 -10M-14 -4l3 -10M10 -4l3 -10M30 -7l3 -10M-26 -23l3 -11M-4 -20l3 -11M20 -22l3 -11M-20 -38l3 -10M6 -36l3 -11M-10 -53l3 -9M12 -53l3 -9', '#b98a38', 1.600)}${door ? P('#4a3428', 'M-10 0V-8Q-9 -16 0 -16T10 -8V0Z') : ''}`;
  {
    const n = 'bhy-skep';
    add(n, '320 230', 'ヨーロッパでは、わらを まいて つくった かご（スケップ）を さかさに して すばこに した', `${defs(n, SB)}${bg(230, '#d5e6ea')}${cloud(270, 26, .8)}<path d="M176 128V84L212 58L248 84V128Z" fill="#ddcdb4"/><path d="M168 88L212 54L256 88L250 94L212 66L174 94Z" fill="#a98a5a"/>${hills(118, 230)}${tree(146, 124, 1)}
      ${shadow(72, 188, 52, 7)}${at(72, 102, .95, `<g transform="scale(1 -1)">${skep(false)}</g><ellipse rx="44" ry="9" fill="#8a6428"/><path d="M-44 0A44 9 0 0 0 44 0A44 13 0 0 1 -44 0Z" fill="#ecca7c"/>`)}${line('M122 190l34 -10M120 186l36 0M124 195l34 -4M126 182l28 10M18 190l22 2', '#e0be70', 3)}
      <path d="M140 74Q164 44 190 62" stroke="${RED}" stroke-width="5" fill="none" stroke-linecap="round"/>${P(RED, 'M202 74L182 68L195 54Z')}
      ${shadow(244, 200, 62, 6)}${P('#7a553b', 'M196 170h9v30h-9zM284 170h9v30h-9z')}<rect x="184" y="162" width="122" height="10" rx="2" fill="#94694a"/><rect x="184" y="162" width="122" height="4" rx="2" fill="#b98d66"/>${at(244, 162, 1, skep())}
      ${use(n, 292, 60, .55)}${use(n, 184, 126, .5, 0, -1)}${use(n, 270, 140, .42)}
      ${tag(72, 34, 'わらを まく')}${tag(166, 38, 'さかさに')}${tag(178, 214, 'わらの かご（スケップ）', null, null, 13)}`);
  }
  {
    const n = 'bhy-sulfur', puff = (x, y, s, o = .75) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-24 9C-32 9 -32 -1 -24 -2C-24 -11 -12 -14 -7 -8C-2 -18 14 -15 14 -4C24 -6 28 9 18 9Z" fill="#d9d3a4" opacity="${o}"/>`;
    add(n, '320 230', 'わくの ない すばこでは、はちみつを とるときに すを こわすしか なかった。いおうの けむりで ハチを ころす やりかたも あった', `${comb(n, 8, '#d99a3a', '#f0cf86', 2.8)}${bg(230, '#e3d3bb')}<path d="M0 92Q90 80 180 88T320 84V130H0Z" fill="#b7b98a"/>${tree(166, 98, 1.1, '#7f9a6a')}<path d="M0 122Q90 114 180 120T320 116V230H0Z" fill="#a08a5c"/><path d="M0 172Q160 160 320 172V230H0Z" fill="#8c764c"/>
      ${puff(62, 42, 1.1, .5)}${puff(122, 28, .9, .4)}
      <ellipse cx="90" cy="174" rx="56" ry="13" fill="#5b4636"/><ellipse cx="90" cy="177" rx="44" ry="8" fill="#443329"/>${P('#e8c93c', 'M72 178L78 168L88 172L96 166L106 178Z')}${P('#7f9fd0', 'M80 168Q78 160 84 154Q90 162 87 169ZM94 167Q93 159 99 155Q103 163 100 169Z')}
      ${line('M38 170L48 142M142 170L132 142', '#7a553b', 6)}${at(90, 144, 1.05, skep(false))}
      <g fill="none" stroke="#e6e0b4" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M64 166q-8 -8 0 -16t-4 -14M90 158q-8 -8 0 -16t0 -14M116 166q8 -8 0 -16t4 -14"/></g>${puff(34, 128, .8)}${puff(146, 126, .8)}
      ${next(180, 140)}
      ${shadow(254, 180, 56, 7)}<path d="M200 172H308L302 184H206Z" fill="#7a553b"/><path d="M200 168H308V174H200Z" fill="#a5774f"/>${chunk(n, 204, 122, 48, 46, -6)}${chunk(n, 260, 112, 46, 52, 14)}${chunk(n, 238, 148, 26, 22, 12)}${line('M228 166V178M280 166V182', '#e0a030', 5)}${line('M254 116l-4 -14M266 106l3 -12M242 112l-9 -9', RED, 3.500)}
      ${tag(90, 208, 'けむりで ころす', null, null, 13)}${tag(254, 208, 'すも こわれる', null, null, 13)}`);
  }
})();
