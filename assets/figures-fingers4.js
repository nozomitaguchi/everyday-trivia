// ゆび (4): あとから たした 絵。くすりゆびの うごかしにくさ、ふくらみの たかさと しもんの かたち、フォールズの てがみ、ハンブルクしき、じどうで くらべる しくみ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const BRN = '#9a6f45';
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-60" r="13"/><circle class="ln thin" cx="0" cy="-60" r="13"/><path class="ln thin" d="M-5 -62h2M3 -62h2M-4 -55c3 2 5 2 8 0"/><path class="${cls}" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-8 -4v20M8 -4v20"/></g>`;
  const whorl = (cx, cy, r = 10, col = BRN) => [1, 2, 3, 4, 5].map(k => `<ellipse cx="${cx}" cy="${cy}" rx="${(r * k) / 5}" ry="${(r * 1.25 * k) / 5}" style="fill:none;stroke:${col};stroke-width:1.4"/>`).join('');
  const loop = (cx, cy, r = 10, col = BRN) => [1, 2, 3].map(k => { const h = (r * 1.2 * k) / 3.4; const w = (r * k) / 3.4; return `<path d="M${cx + r} ${cy - h}H${cx}a${w} ${h} 0 0 0 0 ${2 * h}H${cx + r}" style="fill:none;stroke:${col};stroke-width:1.4"/>`; }).join('');
  const arch = (cx, cy, r = 20, col = BRN) => [0, 1, 2, 3, 4, 5].map(k => { const off = -r + (k * r * 2) / 5; return `<path d="M${cx - r} ${cy + off + 6}Q${cx} ${cy + off - r * 0.5} ${cx + r} ${cy + off + 6}" style="fill:none;stroke:${col};stroke-width:1.4"/>`; }).join('');

  // てのひらを まえに むけた みぎて（おやゆびは ひだり）
  const FX = [-27, -9, 9, 27];
  const FH = [58, 66, 60, 46];
  const FTOP = i => -70 - FH[i];
  const hand = (x, y, s = 1, lift = [0, 0, 0, 0]) => {
    let g = '';
    for (let i = 0; i < 4; i++) {
      const ty = FTOP(i) - lift[i];
      g += `<rect class="pale" x="${FX[i] - 8}" y="${ty}" width="16" height="${FH[i] + 14}" rx="8"/><rect class="ln thin" x="${FX[i] - 8}" y="${ty}" width="16" height="${FH[i] + 14}" rx="8"/>`;
    }
    g += `<g transform="rotate(-36 -32 -30)"><rect class="pale" x="-41" y="-80" width="18" height="50" rx="9"/><rect class="ln thin" x="-41" y="-80" width="18" height="50" rx="9"/></g>`;
    g += `<path class="pale" d="M-36 -64q0-10 10-10h52q10 0 10 10v50q0 14-14 14h-44q-14 0-14-14Z"/><path class="ln thin" d="M-36 -40v26q0 14 14 14h44q14 0 14-14v-50"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  };

  F['fx-independence'] = {
    alt: '1ぽんの ゆびだけ うごかそうと しても、ほかの ゆびも すこし うごいて しまう。おやゆび・ひとさしゆび・こゆびは うごかしやすく、なかゆびと くすりゆびは うごかしにくい',
    box: '0 0 320 220',
    svg: `
      ${hand(150, 196, 1.2, [0, 0, 14, 0])}
      ${[[76, 111, 'green'], [150 - 27 * 1.2, 196 - 128 * 1.2 - 12, 'green'], [150 - 9 * 1.2, 196 - 136 * 1.2 - 12, 'orange'], [150 + 9 * 1.2, 196 - 130 * 1.2 - 30, 'orange'], [150 + 27 * 1.2, 196 - 116 * 1.2 - 12, 'green']].map(([x, y, c]) => `<circle class="${c}" cx="${x}" cy="${y}" r="7"/><circle class="ln thin" cx="${x}" cy="${y}" r="7"/>`).join('')}
      <circle class="green" cx="232" cy="176" r="6"/>${T(244, 181, 'うごかしやすい', 'tx-s', 'start')}
      <circle class="orange" cx="232" cy="200" r="6"/>${T(244, 205, 'うごかしにくい', 'tx-s', 'start')}`,
  };

  F['fx-pad-height'] = {
    alt: 'ゆびさきの ふくらみが たかいと、すじは ふくらみに そって うずに なる。ふくらみが ひくいと、ゆみのような もように なる',
    box: '0 0 320 210',
    svg: `
      <path class="pink" d="M20 120q60-80 120 0Z" opacity=".8"/><path class="ln thin" d="M20 120q60-80 120 0"/>
      <path class="pink" d="M180 120q60-24 120 0Z" opacity=".8"/><path class="ln thin" d="M180 120q60-24 120 0"/>
      <path class="ln thin" d="M14 120h132M174 120h132"/>
      ${A('M80 126v10')}${A('M240 126v10')}
      ${whorl(80, 170, 20)}${arch(240, 168, 22)}
      ${T(80, 30, 'たかい ふくらみ', 'tx')}${T(240, 30, 'ひくい ふくらみ', 'tx')}
      ${T(122, 176, 'うず', 'tx', 'start')}${T(300, 206, 'ゆみ', 'tx', 'end')}`,
  };

  F['fx-greasy'] = {
    alt: 'フォールズは おなじ てがみで、ちの ついた ゆびの あとや、ねんど・ガラスに のこった ゆびの あとから、はんにんを みわけられるかも しれないと かいた。あぶらっぽい ゆびの あとから、だれが アルコールを のんで いたかが わかった ことも かいた',
    box: '0 0 320 196',
    svg: `
      <path class="glass" d="M60 40h60v20q20 10 20 30v70q0 10-10 10H50q-10 0-10-10V90q0-20 20-30Z" opacity=".8"/><path class="ln thin" d="M60 40h60v20q20 10 20 30v70q0 10-10 10H50q-10 0-10-10V90q0-20 20-30Z"/>
      <g opacity=".9">${loop(84, 116, 16, '#6d5d46')}</g>
      ${A('M156 110h30')}
      ${person(240, 150, 1.1, 'blue')}${T(240, 60, '？', 'tx-b')}
      ${T(90, 190, 'あぶらっぽい ゆびの あと', 'tx-s')}${T(240, 190, 'だれが のんだ？', 'tx-s')}`,
  };

  F['fx-hamburg'] = {
    alt: 'しほうしょうの しらべの かいは、イギリスの ヘンリーしきは てまが かかると して、ドイツの ハンブルクしきを えらんだ',
    box: '0 0 320 190',
    svg: `
      ${box(30, 40, 110, 100, 'white', 6)}${[0, 1, 2, 3].map(i => `<path class="ln thin s-soft" d="M44 ${62 + i * 18}h82"/>`).join('')}
      ${T(85, 30, 'ヘンリーしき', 'tx')}${T(85, 162, 'てまが かかる', 'tx-s')}
      ${A('M150 90h20')}
      ${box(180, 40, 110, 100, 'yellow', 6)}${whorl(210, 90, 14, '#5a3e22')}${loop(246, 90, 16, '#5a3e22')}
      ${T(235, 30, 'ハンブルクしき', 'tx')}${T(235, 162, 'こちらを えらんだ', 'tx-s')}
      ${T(160, 186, '1908ねん にほんの けいむしょ', 'tx-s')}`,
  };

  F['fx-afis'] = {
    alt: '1982ねん、けいさつちょうは、つかまった ひとの しもんを コンピューターに いれて、げんばの しもんと じどうで くらべる しくみを いれた',
    box: '0 0 320 190',
    svg: `
      ${box(30, 50, 60, 70, 'white', 4)}${loop(52, 85, 16)}
      ${A('M98 86h30')}
      ${box(136, 36, 150, 100, 'gray', 8)}<rect class="glass" x="148" y="48" width="126" height="72" rx="4"/>
      ${whorl(184, 84, 16)}${T(211, 90, '＝', 'tx')}${whorl(238, 84, 16)}
      <path class="gray" d="M196 136h30v14h-30Z"/>
      ${T(60, 142, 'げんばの しもん', 'tx-s')}${T(211, 176, '1982ねん じどうで くらべる', 'tx-s')}`,
  };
})();
