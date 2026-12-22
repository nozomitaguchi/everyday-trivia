// 場面の図 おうちのなか その17（ばんそうこう・コンセント・ふうせん・ピアノの1まい目）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const wood = (h, y, c = '#cfa577', d = '#bd9062') => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/>${[0, 1, 2, 3, 4, 5, 6].map(i => y + 20 + i * 38).filter(v => v < h).map((v, i) => `<path d="M0 ${v}H320M${[70, 210, 130, 260, 40, 180, 90][i]} ${v}v38" stroke="${d}" stroke-width="1.4" opacity=".6"/>`).join('')}`;
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const wall = (h, y, c, f) => room(h, y, c, f);
  // コンセントの いた。k は あなの かたち
  const HOLE = {
    two: '<rect x="18" y="30" width="6" height="27" rx="1"/><rect x="41" y="33" width="6" height="21" rx="1"/>',
    il: '<path d="M17 30h6v21h11v6H17Z"/><rect x="43" y="33" width="6" height="21" rx="1"/>',
    tandem: '<rect x="9" y="32" width="20" height="6" rx="1"/><rect x="35" y="32" width="20" height="6" rx="1"/><path d="M27 52h10v8a5 5 0 0 1-10 0Z"/>',
    elbow: '<path d="M9 32h20v6h-6v10h-6v-10h-8Z"/><rect x="35" y="32" width="20" height="6" rx="1"/><path d="M27 54h10v8a5 5 0 0 1-10 0Z"/>',
  };
  const plate = (x, y, s, k) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="3" y="4" width="64" height="90" rx="8" fill="#2a2924" opacity=".16"/><rect width="64" height="90" rx="8" fill="#d9d4c6"/><rect width="62.500" height="88" rx="7.500" fill="${WHITE}"/><rect x="6" y="14" width="52" height="60" rx="6" fill="#ebe6d8"/><rect x="6" y="14" width="51" height="58.500" rx="6" fill="#f6f2e7"/><g fill="#3a3833">${HOLE[k]}</g></g>`;

  // ---------- 絆・創・膏 ----------
  {
    const card = (x, k, a, b, art) => `<rect x="${x + 3}" y="21" width="96" height="172" rx="7" fill="#2a2924" opacity=".18"/><rect x="${x}" y="16" width="96" height="172" rx="7" fill="${WHITE}"/><path d="M${x} 78H${x + 96}V138H${x}Z" fill="${art[0]}"/><text class="tx-k" x="${x + 48}" y="65" text-anchor="middle" style="font-size:46px;fill:${INK}">${k}</text>${art[1]}${T(x + 48, 157, a, 12.5)}${T(x + 48, 175, b, 12.5)}`;
    const L = 10, M = 112, R = 214;
    add('bandage-words', '320 236', 'ばんそうこうのじは、つなぎとめる、くちのあいたきず、あぶらでねったくすり', `
      ${bg(236, '#c49a6c')}${[34, 74, 114, 154, 194].map(y => `<path d="M0 ${y}H320" stroke="#b08657" stroke-width="1.500"/>`).join('')}
      ${card(L, '絆', 'つなぎ', 'とめる', ['#dfe9dc', `${line('M18 108C34 104 40 98 50 98C64 98 66 118 56 118C46 118 44 106 60 106C76 107 84 110 98 106', '#8a6449', 8)}${line('M18 107C34 103 40 97 50 97C64 97 66 117 56 117C46 117 44 105 60 105C76 106 84 109 98 105', '#cfa577', 5)}${line('M24 107l3 -3M32 104.500l3 -3M40 100l3 -3M72 106l3 3M81 107l3 3M89 107l3 2', '#a98a63', 1.4)}`])}
      ${card(M, '創', 'くちの', 'あいた きず', ['#dcebee', `<path d="M112 96C134 88 158 87 178 92C194 96 200 104 198 112C196 124 180 128 160 128C142 128 126 126 112 128Z" fill="#f3cfae"/><path d="M112 118C134 118 160 122 197 114C194 124 180 128 160 128C142 128 126 126 112 128Z" fill="#e8b993"/><path d="M182 99C190 99 196 104 196 110C190 114 183 112 180 108Z" fill="#fbe3d3"/><path d="M134 106Q147 97 161 105Q148 114 134 106Z" fill="#e3978b"/><path d="M138 106Q148 101 157 105.500Q148 110 138 106Z" fill="#c9634e"/>`])}
      ${card(R, '膏', 'あぶらで', 'ねった くすり', ['#f3e6d6', `<ellipse cx="256" cy="130" rx="32" ry="4" fill="#2a2924" opacity=".15"/><path d="M230 104H280V122Q280 130 272 130H238Q230 130 230 122Z" fill="#6a98bd"/><path d="M268 104H280V122Q280 130 272 130H264Q269 126 268 118Z" fill="#4f7fa8"/><ellipse cx="255" cy="104" rx="25" ry="7" fill="#dbe7ee"/><ellipse cx="255" cy="104.500" rx="21" ry="5" fill="#e5c98a"/><path d="M243 103Q248 94 256 97Q264 88 266 99Q270 101 268 104Q256 108 243 103Z" fill="#f0dba6"/>${line('M264 98L296 84', '#8a6449', 5)}<path d="M252 104Q256 96 267 95L268 100Q262 106 252 104Z" fill="#b0835a"/>`])}
      ${tag(160, 213, 'きずを つなぎとめる ねり ぐすり', null, null, 13)}`);
  }

  // ---------- ばんそうこうの かたち ----------
  {
    const k = 3.3, y0 = 86, w = 19 * k, x0 = 68, L = 72 * k, x1 = x0 + L, py = y0 + 3 * k, px = x0 + 24 * k;
    let dots = '';
    for (let i = 0; i < 28; i++) for (let j = 0; j < 6; j++) { const x = x0 + 8.5 + i * 8.15, y = y0 + 7 + j * 9.7, e = Math.min(x - x0, x1 - x); if (x > px - 3 && x < px + 24 * k + 3) continue; if (e < 25 && Math.hypot(25 - e, Math.max(0, Math.abs(y - y0 - w / 2) - (w / 2 - 25))) > 21) continue; dots += `M${x.toFixed(1)} ${y.toFixed(1)}h0`; }
    let ticks = ''; for (let i = 0; i <= 30; i++) ticks += `M44 ${(y0 + i * k).toFixed(1)}h${i % 10 ? (i % 5 ? -5 : -8) : -12}`;
    let net = ''; for (let i = 1; i < 12; i++) net += `M${(px + i * 6.6).toFixed(1)} ${py.toFixed(1)}v${13 * k}`; for (let j = 1; j < 7; j++) net += `M${px} ${(py + j * 6.1).toFixed(1)}h${24 * k}`;
    add('bandage-holes', '320 236', 'ばんそうこうには、ちいさなあな、まるいかど、パッドのあみ、はば19ミリのなぞがある', `
      ${bg(236, '#a8c3b4')}<path d="M0 0H320V46Q200 58 0 40Z" fill="#b6cfc1"/>
      <path d="M205 0H300V26L292 34H197V8Z" fill="#2a2924" opacity=".12"/><path d="M206 0H296V24H206Z" fill="${WHITE}"/><path d="M206 15H296V24H206Z" fill="#d98472"/><path d="M296 0h8v18l-8 6z" fill="#d9d4c6"/>
      <rect x="13" y="${y0 - 14}" width="36" height="136" rx="3" fill="#2a2924" opacity=".15"/><rect x="10" y="${y0 - 18}" width="36" height="136" rx="3" fill="#e5c98a"/><rect x="10" y="${y0 - 18}" width="5" height="136" rx="2" fill="#f0dba6"/>
      <path d="${ticks}" stroke="#6b5a4c" stroke-width="1"/>${T(24, y0 + 4, '0', 11.5)}${T(24, y0 + 10 * k + 4, '10', 11.5)}${T(24, y0 + 30 * k + 4, '30', 11.5)}
      <rect x="${x0 + 4}" y="${y0 + 6}" width="${L}" height="${w}" rx="25" fill="#2a2924" opacity=".18"/>
      <rect x="${x0}" y="${y0}" width="${L}" height="${w}" rx="25" fill="#c98f5e"/><rect x="${x0}" y="${y0}" width="${L}" height="${w - 3}" rx="24" fill="#e6bd90"/><path d="M${x0 + 24} ${y0 + 3}H${x1 - 26}" stroke="#f3d9b6" stroke-width="3" stroke-linecap="round"/>
      <path d="${dots}" stroke="#a9713f" stroke-width="2.800" stroke-linecap="round"/>
      <rect x="${px + 1}" y="${py + 2}" width="${24 * k}" height="${13 * k}" rx="3" fill="#b57e4e"/><rect x="${px}" y="${py}" width="${24 * k}" height="${13 * k}" rx="3" fill="${WHITE}"/><path d="${net}" stroke="#cfd3cb" stroke-width="1.300"/>
      <path d="M47 ${y0}H${x0 + 24}M47 ${y0 + w}H${x0 + 24}" stroke="#b8503c" stroke-width="1.300" stroke-dasharray="3 2.500"/>
      ${line(`M56 ${y0 + 3}V${y0 + w - 3}M53 ${y0 + 7}L56 ${y0 + 3}L59 ${y0 + 7}M53 ${y0 + w - 7}L56 ${y0 + w - 3}L59 ${y0 + w - 7}`, '#b8503c', 2)}
      ${tag(112, 58, 'ちいさな あな', x0 + 8.5 + 6 * 8.15, y0 + 7 + 9.7)}${tag(272, 58, 'まるい かど', x1 - 5, y0 + 10)}${tag(206, 180, 'パッドの あみ', px + 46.2, py + 30.5)}
      ${tag(99, 180, 'はば 19ミリ', 56, y0 + w - 14)}
      ${T(180, 220, 'どれにも わけが ある', 14)}`);
  }

  // ---------- コンセントの れきし ----------
  {
    const PW = 152, PH = 98, X = [4, 164], Y = i => 4 + i * 103;
    const pan = (n, x, y, w, c, d, yr, l1, l2, art) => `<clipPath id="outlet-history-${n}"><rect x="${x}" y="${y}" width="${w}" height="${PH}" rx="8"/></clipPath><g clip-path="url(#outlet-history-${n})"><rect x="${x}" y="${y}" width="${w}" height="${PH}" fill="${c}"/>${d ? `<rect x="${x}" y="${y + 62}" width="${w}" height="36" fill="${d}"/>` : ''}<g transform="translate(${x} ${y})">${art}</g></g>${d ? T(x + w / 2, y + 76, l1, 12) + T(x + w / 2, y + 91, l2, 12) : ''}<rect x="${x + 5}" y="${y + 5}" width="${yr.length > 5 ? 88 : 42}" height="19" rx="9.500" fill="#4f7fa8"/>${T(x + (yr.length > 5 ? 49 : 26), y + 19, yr, 12.5, '#fff', 'middle', 700)}`;
    const screw = (x, y) => `<rect x="${x - 7}" y="${y}" width="14" height="14" rx="2" fill="#cfa24a"/><path d="M${x - 8} ${y + 3.500}l16 1.500M${x - 8} ${y + 7.500}l16 1.500M${x - 8} ${y + 11.500}l16 1.500" stroke="#a87f32" stroke-width="1.500"/><rect x="${x - 3}" y="${y - 3}" width="6" height="4" rx="1" fill="#8d9ca4"/>`;
    const sock = (x, y) => `<path d="M${x} -2V${y}" stroke="#4a4f52" stroke-width="2.500"/><path d="M${x - 10} ${y + 6}Q${x - 10} ${y} ${x} ${y}T${x + 10} ${y + 6}V${y + 20}H${x - 10}Z" fill="#4a4f52"/><path d="M${x - 10} ${y + 6}Q${x - 9} ${y + 1} ${x - 4} ${y + .5}V${y + 20}H${x - 10}Z" fill="#6b7276"/>`;
    const bulb = (x, y, lit) => `${lit ? `<circle cx="${x}" cy="${y + 12}" r="17" fill="#fff3b8" opacity=".8"/>` : ''}<path d="M${x - 4} ${y}H${x + 4}Q${x + 5} ${y + 4} ${x + 9} ${y + 9}A10 10 0 1 1 ${x - 9} ${y + 9}Q${x - 5} ${y + 4} ${x - 4} ${y}Z" fill="${lit ? '#f7dc7a' : '#eef3f3'}"/><path d="M${x - 5} ${y + 10}q-1 5 3 8" stroke="${WHITE}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const iron = (x, y) => `<path d="M${x} ${y}H${x + 30}V${y - 6}Q${x + 26} ${y - 13} ${x + 14} ${y - 12}Q${x + 4} ${y - 10} ${x} ${y}Z" fill="#8d9ca4"/><path d="M${x} ${y}H${x + 30}V${y - 3}H${x + 2}Z" fill="#5d6c75"/>${line(`M${x + 12} ${y - 13}V${y - 19}H${x + 26}V${y - 11}`, '#6b4a35', 3.500)}`;
    add('outlet-history', '320 416', 'コンセントのれきし。でんきゅうのソケットにねじこんだじだいから、1904ねんのさしてぬくプラグ、1912ねんのいまのかたち、にほんのふたまたソケット、ジス、そっけつたんしへ', `
      ${bg(416, '#e2cfae')}
      ${pan(1, 4, Y(0), 312, '#e9d3b0', '', '1880ねんだい', '', '', `<rect width="312" height="6" fill="#b99b76"/><rect y="86" width="312" height="12" fill="#b0835a"/><rect x="262" y="18" width="34" height="36" rx="2" fill="#b7d3d8"/><path d="M279 18V54M262 36H296" stroke="${WHITE}" stroke-width="2.500"/>
        ${sock(172, 10)}<rect x="165" y="30" width="14" height="5" fill="#cfa24a"/><path d="M163 35H181L178 47H166Z" fill="#3a3833"/>
        ${line('M172 47C172 53 164 52 165 57C166 61 178 58 178 63C178 68 166 65 167 70C168 74 186 73 192 71', '#6b4a35', 2)}
        <rect x="184" y="77" width="62" height="5" rx="2" fill="#8a6449"/><path d="M190 82V88M240 82V88" stroke="#8a6449" stroke-width="4"/><path d="M196 77h44v-3h-44z" fill="${WHITE}"/>${iron(200, 74)}
        ${person(256, 90, 1.12, { top: '#7d9a8a', bottom: '#8a6449', long: true, hair: '#4a3b30', arm: `${line('M-6 -21.500L-12 -15L-20 -20', '#7d9a8a', 3.6)}<circle cx="-22" cy="-21" r="2" fill="#f3cfae"/>${line('M6 -21.500L8.600 -13.500', '#7d9a8a', 3.6)}<circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>` })}`)}
      ${T(12, 51, 'でんきゅうの', 12, '', 'start')}${T(12, 68, 'ソケットに', 12, '', 'start')}${T(12, 85, 'ねじこんで つなぐ', 12, '', 'start')}
      ${pan(2, X[0], Y(1), PW, '#d3e2dd', '#b9d0c8', '1904', 'ハベルの', 'さして ぬく プラグ', `${sock(92, 2)}<rect x="85" y="22" width="14" height="3" fill="#cfa24a"/><path d="M80 25H104V30H80Z" fill="#a24d3c"/><rect x="80" y="25" width="8" height="5" fill="#c9634e"/>
        <path d="M84 38h7v9h-7zM94 38h7v9h-7z" fill="#cfa24a"/><path d="M80 47H105Q104 56 97 58H88Q81 56 80 47Z" fill="#3a3833"/><path d="M80 47H88Q88 55 91 58H88Q81 56 80 47Z" fill="#5d5a52"/>${line('M92 58V62', '#6b4a35', 3)}${arrow(120, 31, 0, 11, '#e09d62', 6)}${arrow(134, 53, 180, 11, '#e09d62', 6)}`)}
      ${pan(3, X[1], Y(1), PW, '#f0dcc0', '#e2c69d', '1912', 'へいこうに 2まいの', 'いまの かたち', `<path d="M58 24L76 32V37L58 29Z" fill="#a87f32"/><path d="M58 19L76 27V34L58 26Z" fill="#cfa24a"/><path d="M50 32L70 41V46L50 37Z" fill="#a87f32"/><path d="M50 27L70 36V43L50 34Z" fill="#e0b95e"/>
        <path d="M70 32L88 22L112 33L94 44Z" fill="#6b7276"/><path d="M70 32L94 44V60L70 48Z" fill="#4a4f52"/><path d="M94 44L112 33V49L94 60Z" fill="#33383b"/>${line('M112 45C126 52 130 40 154 48', '#33383b', 5)}`)}
      ${pan(4, X[0], Y(2), PW, '#e8d2c8', '#d9b8ab', '1918', 'まつしたの', 'アタッチメントプラグ', `${screw(94, 9)}<path d="M82 23H106L104 40Q102 47 94 47T84 40Z" fill="#3a3833"/><path d="M82 23H90Q88 40 92 47Q85 46 84 40Z" fill="#5d5a52"/><path d="M83 29H105" stroke="#6b7276" stroke-width="1.500"/>${line('M94 47C94 58 106 54 116 50C130 45 140 52 154 48', '#a24d3c', 3)}`)}
      ${pan(5, X[1], Y(2), PW, '#cfdbe6', '#b4c8d8', '1920', 'ふたまた', 'ソケット', `<path d="M92 -2V4" stroke="#4a4f52" stroke-width="3"/>${screw(92, 5)}<path d="M80 18H104L118 34H100L92 27L84 34H66Z" fill="#3a3833"/><path d="M80 18H88L74 34H66Z" fill="#5d5a52"/>${bulb(75, 34, 1)}<rect x="102" y="34" width="14" height="4" fill="#cfa24a"/><path d="M101 38H117L114 46H104Z" fill="#a24d3c"/>${line('M109 46C109 60 124 52 154 54', '#6b4a35', 2.6)}`)}
      ${pan(6, X[0], Y(3), PW, '#e5e0c4', '#d0c99d', '1950', 'ジス シー 8303 が', 'できる', `<path d="M66 8L128 12L124 62H62Z" fill="#2a2924" opacity=".14"/><path d="M64 6L124 10L121 62H62Z" fill="${WHITE}"/><g transform="translate(80 13) scale(.4) rotate(3)"><rect width="64" height="90" rx="8" fill="#dcebee"/><g fill="#4f7fa8">${HOLE.two}</g></g>${line('M74 15V46M72 15h4M72 46h4M80 53H104M80 51v4M104 51v4', '#b8503c', 1.3)}<path d="M136 14l5 3l-15 30l-6 5l1 -8z" fill="#cfa24a"/><path d="M121 44l5 3l-6 5z" fill="#3a3833"/>`)}
      ${pan(7, X[1], Y(3), PW, '#dbe6d3', '#bfd3b4', '1971', 'さすだけで つなぐ', 'コンセント', `<path d="M56 14L64 8H112L104 14Z" fill="${WHITE}"/><path d="M104 14L112 8V50L104 56Z" fill="#b9b4a5"/><rect x="56" y="14" width="48" height="42" rx="2" fill="#e6e1d2"/><path d="M60 20h40v3h-40zM60 48h40v3h-40z" fill="#8d9ca4"/>
        <circle cx="72" cy="35" r="6" fill="#cbc5b4"/><circle cx="72" cy="35" r="3.500" fill="#3a3833"/><circle cx="90" cy="35" r="6" fill="#cbc5b4"/><circle cx="90" cy="35" r="3.500" fill="#3a3833"/>${line('M72 35L52 43', '#c98f5e', 3)}${line('M54 42.500C40 48 24 40 -4 50', '#fffdf8', 6)}${line('M90 35L112 40', '#c98f5e', 3)}${line('M111 40C126 44 136 40 156 46', '#33383b', 6)}${arrow(48, 32, 70, 10, '#e09d62', 6)}${arrow(116, 28, -78, 10, '#e09d62', 6)}`)}
      ${[1, 2, 3].map(i => next(157, Y(i) + 48)).join('')}`);
  }

  // ---------- コンセントの よびかた ----------
  add('outlet-words', '320 264', 'にほんでは「コンセント」。アメリカでは「レセプタクル」や「アウトレット」、イギリスでは「ソケットアウトレット」とよぶ', `
    ${room(264, 212, '#d9e4e2', '#cfa577')}<path d="M0 0H106V208H0Z" fill="#ecd9cf"/><path d="M214 0H320V208H214Z" fill="#d5dcea"/><path d="M106 0V208M214 0V208" stroke="${WHITE}" stroke-width="3"/>
    <ellipse cx="160" cy="233" rx="150" ry="13" fill="#bd9062" opacity=".55"/>
    ${plate(130, 12, 0.95, 'two')}
    <path d="M10 60a9 9 0 0 1 9 -9H92a9 9 0 0 1 9 9V96a9 9 0 0 1 -9 9H64L57 120L48 105H19a9 9 0 0 1 -9 -9Z" fill="${WHITE}"/>
    <path d="M219 60a9 9 0 0 1 9 -9H301a9 9 0 0 1 9 9V96a9 9 0 0 1 -9 9H274L266 120L257 105H228a9 9 0 0 1 -9 -9Z" fill="${WHITE}"/>
    <path d="M112 119a9 9 0 0 1 9 -9H199a9 9 0 0 1 9 9V131a9 9 0 0 1 -9 9H167L160 152L151 140H121a9 9 0 0 1 -9 -9Z" fill="${WHITE}"/>
    ${T(55, 36, 'アメリカ', 14, '', 'middle', 700)}${T(55.500, 74, 'レセプタクル', 13)}${T(55.500, 94, 'アウトレット', 13)}
    ${T(265, 36, 'イギリス', 14, '', 'middle', 700)}${T(264.500, 74, 'ソケット', 13)}${T(264.500, 94, 'アウトレット', 13)}
    ${T(160, 131, 'コンセント', 16, '', 'middle', 700)}
    ${shadow(57, 230, 24)}${shadow(160, 232, 22)}${shadow(266, 230, 24)}
    ${person(57, 230, 2.35, { top: '#5f9f7f', bottom: '#4f6f8c', hair: '#b98243', skin: '#f3cfae' })}
    ${person(160, 232, 1.8, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#3f3a36' })}
    ${person(266, 230, 2.35, { top: '#6a98bd', bottom: '#5a5f70', hair: '#5a4334', skin: '#c99670' })}
    ${T(160, 255, 'コンセントは にほんで できた よびかた', 13)}`);

  // ---------- ひだりの あなは ながい ----------
  add('outlet-long-slot', '320 262', 'コンセントのひだりのあなはやく9ミリ、みぎのあなはやく7ミリで、ひだりが2ミリながい', `
    ${room(262, 206, '#cfdedd', '#d0a87a')}<path d="M0 0H60L0 120Z" fill="#dce8e6"/>
    <rect x="98" y="17" width="136" height="172" rx="14" fill="#2a2924" opacity=".15"/><rect x="92" y="12" width="136" height="172" rx="14" fill="#d5cfbf"/><rect x="92" y="12" width="133" height="168" rx="13" fill="${WHITE}"/><rect x="108" y="38" width="104" height="116" rx="11" fill="#dfd9c9"/><rect x="108" y="38" width="101.500" height="113" rx="10" fill="#f4efe3"/>
    <rect x="130" y="58" width="13" height="72" rx="2" fill="#c9c2b0"/><rect x="132" y="58" width="11" height="72" rx="1.500" fill="#33302c"/>
    <rect x="177" y="66" width="13" height="56" rx="2" fill="#c9c2b0"/><rect x="179" y="66" width="11" height="56" rx="1.500" fill="#33302c"/>
    <path d="M143 66H179M143 122H179" stroke="#b8503c" stroke-width="1.300" stroke-dasharray="3 2.500"/><path d="M143 58h12v8h-12zM143 122h12v8h-12z" fill="#e09d62" opacity=".55"/>
    ${line('M84 58V130M79 58H126M79 130H126M80 63L84 58L88 63M80 125L84 130L88 125', '#b8503c', 1.8)}
    ${line('M234 66V122M238 66H196M238 122H196M230 71L234 66L238 71M230 117L234 122L238 117', '#4f7fa8', 1.8)}
    ${tag(42, 94, 'やく9ミリ')}${tag(278, 94, 'やく7ミリ')}
    <g transform="translate(40 226)"><ellipse cx="8" cy="8" rx="44" ry="5" fill="#2a2924" opacity=".14"/><path d="M-32 -18H-4V4H-32Z" fill="#c9634e"/><path d="M-32 -18H-4V-13H-32Z" fill="#d98472"/><path d="M-28 -34H-8V-18H-28Z" fill="#e5b844"/><rect x="-23" y="-30" width="10" height="9" fill="#dcebee"/><path d="M-4 -9H20V4H-4Z" fill="#6a98bd"/><path d="M10 -20h7v11h-7z" fill="#4f7fa8"/><circle cx="-23" cy="4" r="5.500" fill="#4a4f52"/><circle cx="-9" cy="4" r="5.500" fill="#4a4f52"/><circle cx="12" cy="4" r="5.500" fill="#4a4f52"/><path d="M24 -2H34" stroke="#8a6449" stroke-width="3"/><path d="M34 -12H58V4H34Z" fill="#5f9f7f"/><path d="M34 -12H58V-8H34Z" fill="#86b999"/><circle cx="40" cy="4" r="5" fill="#4a4f52"/><circle cx="53" cy="4" r="5" fill="#4a4f52"/></g>
    ${T(200, 240, 'ひだりが 2ミリ ながい', 15)}`);

  // ---------- エアコンの コンセント ----------
  add('outlet-shapes', '320 268', 'エアコンのそばのコンセントは、あながエルのじにまがっていたり、3つあったりする', `
    ${room(268, 236, '#f0e2cf', '#cfa577')}
    <rect x="18" y="16" width="54" height="66" rx="3" fill="${WHITE}"/><rect x="22" y="20" width="46" height="58" fill="#b9d9e4"/><path d="M22 66Q34 56 46 64T68 60V78H22Z" fill="#8cb99b"/><path d="M45 20V78" stroke="${WHITE}" stroke-width="3"/>
    <rect x="94" y="24" width="148" height="44" rx="8" fill="#2a2924" opacity=".13"/><rect x="90" y="18" width="148" height="46" rx="8" fill="#d8d3c5"/><path d="M98 18H230Q238 18 238 26V46H90V26Q90 18 98 18Z" fill="${WHITE}"/><path d="M96 51H232L226 60H102Z" fill="#6b7276"/><path d="M98 54H230" stroke="#a9b9c0" stroke-width="2"/><circle cx="226" cy="40" r="2" fill="#5f9f7f"/>
    ${[106, 132, 158].map(x => line(`M${x} 70q-5 5 0 10t0 10`, '#8fc0dc', 2.4, 'opacity=".8"')).join('')}
    ${line('M238 48C250 48 262 42 270 39', '#cfc9ba', 4.5)}
    <rect x="266" y="24" width="24" height="33" rx="3" fill="#cfc9ba"/><rect x="266" y="24" width="23" height="31.500" rx="3" fill="${WHITE}"/><rect x="268" y="33" width="18" height="14" rx="3" fill="#8d9ca4"/>
    <path d="M266 57L8 112H312L290 57Z" fill="${WHITE}" opacity=".5"/><rect x="8" y="112" width="304" height="112" rx="12" fill="#a9c4c2"/><rect x="8" y="112" width="304" height="108" rx="12" fill="#bdd3cf"/>
    ${plate(19, 121, 1, 'two')}${plate(92, 121, 1, 'il')}${plate(165, 121, 1, 'tandem')}${plate(238, 121, 1, 'elbow')}
    ${tag(212, 84, 'エアコン', 196, 40)}
    ${T(160, 257, 'あなの かたちで でんきの しゅるいが わかる', 13.5)}`);

  // ---------- プラグの まるい あな ----------
  {
    const blade = (x, y) => `<path d="M${x} ${y + 4}Q${x} ${y} ${x + 5} ${y}H${x + 122}V${y + 44}H${x + 5}Q${x} ${y + 44} ${x} ${y + 40}Z" fill="#cfa24a"/><path d="M${x + 1} ${y + 3}Q${x + 2} ${y} ${x + 5} ${y}H${x + 122}V${y + 13}H${x}Z" fill="#ecd08a"/><path d="M${x + 2} ${y}L${x + 9} ${y - 7}H${x + 122}V${y}Z" fill="#b98d3a"/><circle cx="${x + 40}" cy="${y + 22}" r="11" fill="#8a6a2c"/><path d="M${x + 33} ${y + 30.500}A11 11 0 0 0 ${x + 49} ${y + 15}A14 14 0 0 1 ${x + 33} ${y + 30.500}Z" fill="#f3dfa9"/>`;
    add('outlet-plug-hole', '320 244', 'プラグの2まいのいたには、どちらにもちいさなまるいあながあいている', `
      ${wood(244, 0, '#a9c0b4', '#94ad9f')}
      <path d="M38 164H150V200L226 210H294L280 176L226 190Z" fill="#2a2924" opacity=".15"/>
      ${line('M268 142C312 142 300 190 324 200', '#d5cfbf', 13)}${line('M268 139C314 139 302 187 326 197', '#f6f2e7', 8)}
      ${blade(76, 60)}${blade(30, 118)}
      <path d="M150 108L196 46H262Q270 46 266 52L226 108Z" fill="${WHITE}"/><path d="M226 108L267 50Q272 48 272 56V148L226 200Z" fill="#c9c2b0"/><path d="M150 108H226V200H158Q150 200 150 192Z" fill="#ebe6d8"/><path d="M160 122v64M172 122v64M184 122v64" stroke="#cfc9ba" stroke-width="4" stroke-linecap="round"/>
      <g class="lb"><path d="M56 32L65 131M56 32L109 75" stroke="${INK}" stroke-width="1.300"/><circle cx="65" cy="131" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><circle cx="109" cy="75" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
      ${tag(58, 30, 'まるい あな', null, null, 13)}`);
  }

  // ---------- ほこりが たまる ----------
  {
    const S = 3.4, P = (u, v, n) => `${(104 + (u * 0.87 + n * 0.87) * S).toFixed(1)} ${(88 + (v - u * 0.5 + n * 0.5) * S).toFixed(1)}`;
    const Q = (c, ...p) => `<path d="M${p.map(a => P(...a)).join('L')}Z" fill="${c}"/>`;
    const fluff = (x, y, r, c = '#8f8a80') => `<path d="M${x - r} ${y}q${-r * .4} ${-r * .7} ${r * .5} ${-r * .8}q${r * .4} ${-r * .8} ${r} ${-r * .1}q${r} ${-r * .2} ${r * .7} ${r * .7}q${r * .4} ${r * .8} ${-r * .6} ${r * .8}q${-r * .8} ${r * .6} ${-r * 1.1} 0q${-r * .8} ${r * .1} ${-r * .5} ${-r * .6}z" fill="${c}"/>`;
    const bl = u => Q('#cfa24a', [u, -3.2, 2], [u, -3.2, 18], [u, 3.2, 18], [u, 3.2, 2]) + Q('#ecd08a', [u, -3.2, 2], [u, -3.2, 18], [u + 1.6, -3.2, 18], [u + 1.6, -3.2, 2]);
    add('outlet-tracking', '320 268', 'さしっぱなしのプラグのいたのあいだにほこりがたまると、でんきのとおりみちができてしまうことがある', `
      <rect width="320" height="268" fill="#d3b795"/><path d="M0 0H262V60L0 212Z" fill="#e4cdb0"/><path d="M0 212L262 60V70L0 224Z" fill="#f6ecd9"/><path d="M0 224L262 70H320V268H0Z" fill="#b0835a"/><path d="M0 262L320 84M60 268L320 124M150 268L320 172" stroke="#9c714b" stroke-width="1.400"/>
      <path d="M236 0H320V206L236 158Z" fill="#8fa3ad"/><path d="M236 0H244V162L236 158Z" fill="#b5c4cb"/><path d="M256 20L320 38M256 34L320 52M256 48L320 66M256 62L320 80" stroke="#6f7f88" stroke-width="3"/><path d="M236 158L320 206V218L236 170Z" fill="#5d6c75"/>
      ${Q('#c4a681', [-15, -13, 0], [19, -13, 0], [19, 16, 0], [-15, 16, 0])}
      ${Q('#d5cfbf', [-15, -15, 0], [-15, -15, 2], [-15, 14, 2], [-15, 14, 0])}${Q(WHITE, [-15, -15, 0], [15, -15, 0], [15, -15, 2], [-15, -15, 2])}${Q('#f6f2e7', [-15, -15, 2], [15, -15, 2], [15, 14, 2], [-15, 14, 2])}${Q('#dfd9c9', [-11, -10, 2], [11, -10, 2], [11, 10, 2], [-11, 10, 2])}
      ${bl(6)}
      ${fluff(134, 90, 10, '#a39d92')}${fluff(152, 96, 11, '#8f8a80')}${fluff(120, 100, 10, '#b5afa4')}${fluff(138, 107, 13, '#a39d92')}${fluff(152, 112, 9, '#b5afa4')}
      ${bl(-6)}
      ${fluff(100, 97, 7, '#b5afa4')}${fluff(114, 107, 7, '#a39d92')}${fluff(134, 120, 6, '#b5afa4')}${fluff(162, 93, 6, '#b5afa4')}
      <path d="M112 109L124 95L125 102L137 89L136 83L152 80L143 90L145 97L132 109L131 102Z" fill="#f7dc7a"/>
      ${Q('#4a4f52', [-10, -7, 18], [-10, -7, 34], [-10, 7, 34], [-10, 7, 18])}${Q('#7b868b', [-10, -7, 18], [10, -7, 18], [10, -7, 34], [-10, -7, 34])}${Q('#33383b', [-10, -7, 34], [10, -7, 34], [10, 7, 34], [-10, 7, 34])}
      ${line(`M${P(0, 0, 34)}C228 158 236 206 200 222C176 232 170 250 164 272`, '#33383b', 8)}${line(`M${P(0, -1, 34)}C228 155 236 203 200 219C174 229 168 248 162 270`, '#5d6c75', 2)}
      ${fluff(262, 226, 11, '#d2cabd')}${fluff(280, 236, 8, '#c2b9ab')}
      ${tag(32, 90, 'かべ', 38, 140)}${tag(214, 22, 'ほこりが たまる', 153, 97, 13)}${tag(84, 236, 'さしっぱなしの プラグ', 160, 160)}`);
  }

  // 風船。(x, y) が まん中、r は よこの はんぶん
  const ball = (x, y, r, rot = 0, c = '#c9634e', l = '#d98472', d = '#a94a38') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${(r / 32).toFixed(3)})"><path d="M0 -40C20 -40 33 -26 33 -6C33 16 14 32 0 40C-14 32 -33 16 -33 -6C-33 -26 -20 -40 0 -40Z" fill="${c}"/><path d="M12 -38C26 -33 33 -21 33 -6C33 16 14 32 0 40C-2 40 -4 38 -5 37C20 22 26 -8 12 -38Z" fill="${d}"/><path d="M-3 38L-7 47H7L3 38Z" fill="${d}"/><path d="M-22 -8C-22 -20 -16 -28 -8 -31" stroke="${l}" stroke-width="7" stroke-linecap="round" fill="none"/></g>`;

  // ---------- ふうせんを つくる ----------
  {
    const mold = (x, y, film) => `<rect x="${x - 4}" y="${y - 84}" width="8" height="38" fill="#7f8f97"/><rect x="${x - 4}" y="${y - 84}" width="3" height="38" fill="#b5c4cb"/><rect x="${x - 11}" y="${y - 94}" width="22" height="13" rx="3" fill="#5d6c75"/><path d="M${x - 9} ${y - 48}H${x + 9}V${y - 34}Q${x + 25} ${y - 20} ${x + 23} ${y + 2}Q${x + 19} ${y + 26} ${x} ${y + 28}Q${x - 19} ${y + 26} ${x - 23} ${y + 2}Q${x - 25} ${y - 20} ${x - 9} ${y - 34}Z" fill="#cbd3d6"/><path d="M${x + 3} ${y - 48}H${x + 9}V${y - 34}Q${x + 25} ${y - 20} ${x + 23} ${y + 2}Q${x + 19} ${y + 26} ${x} ${y + 28}Q${x + 17} ${y + 8} ${x + 9} ${y - 20}Q${x + 3} ${y - 30} ${x + 3} ${y - 48}Z" fill="#9fb0b8"/>${film ? `<path d="M${x - 9.500} ${y - 38}H${x + 9.500}V${y - 34}Q${x + 26} ${y - 20} ${x + 24} ${y + 2}Q${x + 20} ${y + 27} ${x} ${y + 30}Q${x - 20} ${y + 27} ${x - 24} ${y + 2}Q${x - 26} ${y - 20} ${x - 9.500} ${y - 34}Z" fill="#d98472"/><path d="M${x + 4} ${y - 38}H${x + 9.500}V${y - 34}Q${x + 26} ${y - 20} ${x + 24} ${y + 2}Q${x + 20} ${y + 27} ${x} ${y + 30}Q${x + 18} ${y + 8} ${x + 10} ${y - 20}Q${x + 5} ${y - 30} ${x + 4} ${y - 38}Z" fill="#b8503c"/>` : ''}<path d="M${x - 15} ${y - 4}Q${x - 15} ${y - 16} ${x - 8} ${y - 22}" stroke="${film ? '#eeb3a6' : WHITE}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    const rail = 'M-6 34H72C92 34 90 72 110 72H210C230 72 228 34 248 34H326';
    add('balloon-making', '320 268', 'ふうせんの かたちの かたを、ゴムの えきに ひたして つくる', `
      ${bg(268, '#d9e3e0')}<rect y="226" width="320" height="42" fill="#b3a68f"/><rect y="222" width="320" height="5" fill="#8f9a9a"/>
      <path d="M14 0V222M306 0V222" stroke="#bfcdc9" stroke-width="9"/><rect x="128" y="8" width="64" height="34" rx="3" fill="#b9d9e4"/><path d="M160 8V42" stroke="${WHITE}" stroke-width="3"/>
      ${line(rail, '#5d6c75', 9)}${line('M-6 32H72C92 32 90 70 110 70H210C230 70 228 32 248 32H326', '#9fb0b8', 3)}
      <rect x="86" y="126" width="148" height="96" rx="6" fill="#5d6c75"/><rect x="92" y="126" width="136" height="89" rx="3" fill="#e6eceb"/>
      ${mold(36, 124, 0)}${mold(124, 164, 0)}${mold(196, 164, 0)}${mold(284, 124, 1)}
      <path d="M92 146Q102 142 112 146T132 146T152 146T172 146T192 146T212 146T228 146V212Q228 215 225 215H95Q92 215 92 212Z" fill="#c9634e" opacity=".82"/><path d="M92 146Q102 142 112 146T132 146T152 146T172 146T192 146T212 146T228 146V151Q212 147 192 151T152 151T112 151T92 151Z" fill="#eeb3a6"/>
      <path d="M97 132V210" stroke="${WHITE}" stroke-width="3" opacity=".5" stroke-linecap="round"/>
      ${drop(284, 164, 3.5, 0, '#c9634e')}${drop(283, 180, 2.6, 0, '#c9634e')}<ellipse cx="284" cy="219" rx="16" ry="3" fill="#c9634e"/>
      <path d="M94 222v6h14v-6zM212 222v6h14v-6z" fill="#4a5860"/>
      ${arrow(75, 98, 125, 20, '#e09d62', 8)}${arrow(248, 92, 45, 20, '#e09d62', 8)}
      ${tag(40, 188, 'かた', 36, 146, 13)}${tag(160, 197, 'ゴムの えき', null, null, 13)}
      ${T(160, 253, 'かたを えきに ひたす', 15)}`);
  }

  // ---------- くるまの なかの ふうせん ----------
  {
    let air = ''; const xs = [41, 47, 54, 63, 75, 91, 111, 136, 166, 202, 232];
    for (let i = 0; i < 7; i++) xs.forEach((x, k) => { const y = 72 + i * 15 + (k % 2) * 6; if (x > 205 && y < 96) return; air += `M${x} ${y}h0`; });
    add('balloon-car', '320 256', 'くるまが はしりだすと ふうせんは どちらに いくの？ はしりだすと、つるした おもりは うしろへ、ふうせんは まえへ かたむく', `
      ${bg(256, '#cfe3ea')}${cloud(288, 60, 0.7)}<path d="M0 150Q60 118 130 144T320 128V200H0Z" fill="#a9c9a4"/><rect y="186" width="320" height="70" fill="#8d979c"/><rect y="184" width="320" height="6" fill="#d8d3c5"/><path d="M10 222H60M130 222H190M250 222H300" stroke="#e8e6dd" stroke-width="4"/>
      ${shadow(158, 214, 146, 8, 0.25)}
      <path d="M22 66Q22 46 42 46H206Q220 46 229 58L254 106L290 118Q304 122 304 138V194Q304 202 296 202H28Q20 202 20 194Z" fill="#e5b844"/><path d="M20 176H304V194Q304 202 296 202H28Q20 202 20 194Z" fill="#c4972d"/><path d="M26 58Q30 50 42 50H206Q214 50 220 56" stroke="#f2d584" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M34 72Q34 60 46 60H200Q212 60 219 72L240 116V178H34Z" fill="#eef5f4"/><path d="M34 172H240V182H34Z" fill="#8a7a69"/>
      <path d="M34 72Q34 60 46 60H92V172H34Z" fill="#b9d9e4" opacity=".7"/><path d="M34 72Q34 60 46 60H60V172H34Z" fill="#8dbbd3" opacity=".6"/>
      <path d="${air}" stroke="#4f86b0" stroke-width="4" stroke-linecap="round"/>
      <path d="M196 142Q196 136 202 136Q208 136 209 142L213 164H232V172H200Z" fill="#a94a38"/>${person(220, 178, 1.15, { legs: false, top: '#5f9f7f', hair: '#3f3a36', arm: `${line('M-6 -21L2 -14L13 -17', '#4c8469', 4)}<circle cx="14" cy="-17" r="2.200" fill="#f3cfae"/>` })}${line('M240 166L234 150', '#4a4f52', 3.5)}${line('M230 153L238 146', '#3a3833', 4)}
      ${line('M106 60L84 128', '#3a3833', 2)}<circle cx="106" cy="61" r="3" fill="#6b7276"/><circle cx="82" cy="135" r="12" fill="#4a4f52"/><circle cx="79" cy="131" r="6" fill="#7b868b"/>
      ${line('M122 172L148 128', '#3a3833', 2)}<rect x="115" y="168" width="14" height="5" rx="2" fill="#6b7276"/>${ball(165, 99, 23, 30)}
      <path d="M288 128h14v12h-10z" fill="${WHITE}"/><path d="M20 128h7v18h-7z" fill="#b8503c"/><rect x="298" y="178" width="12" height="9" rx="3" fill="#5d6c75"/><rect x="14" y="178" width="12" height="9" rx="3" fill="#5d6c75"/>
      ${[74, 250].map(x => `<circle cx="${x}" cy="200" r="20" fill="#3a3833"/><circle cx="${x}" cy="200" r="10" fill="#cbd3d6"/><circle cx="${x}" cy="200" r="3.500" fill="#6b7276"/>`).join('')}
      ${line('M4 92H14M2 112H14M6 160H14', WHITE, 3)}
      ${arrow(248, 24, 90, 24, '#c9634e', 9)}
      ${tag(166, 24, 'はしりだす', null, null, 14)}
      ${tag(60, 24, 'おもりは うしろ', 81, 128)}${tag(166, 236, 'ふうせんは まえ', 163, 108)}${tag(278, 94, 'くうき', 232, 132)}`);
  }

  // ---------- ヘリウムの ふうせん ----------
  add('balloon-helium', '320 244', 'ヘリウムの ふうせんは うかぶが、つぎの ひには しぼんで おちて くる', `
    <clipPath id="balloon-helium-b"><rect x="162" width="158" height="244"/></clipPath>
    <rect width="162" height="244" fill="#f7dfbf"/><rect x="162" width="158" height="244" fill="#d5e4ea"/><path d="M0 192H162V244H0Z" fill="#d0a87a"/><path d="M162 192H320V244H162Z" fill="#bfa182"/><rect y="188" width="320" height="5" fill="${WHITE}"/>
    <rect x="14" y="58" width="44" height="58" rx="3" fill="${WHITE}"/><rect x="18" y="62" width="36" height="50" fill="#eaa877"/><circle cx="36" cy="94" r="9" fill="#f7dc7a"/><path d="M18 102H54V112H18Z" fill="#8f7f8c"/><path d="M36 62V112" stroke="${WHITE}" stroke-width="3"/>
    <rect x="252" y="42" width="52" height="58" rx="3" fill="${WHITE}"/><rect x="256" y="46" width="44" height="50" fill="#b9dcea"/><circle cx="289" cy="58" r="7" fill="#f2cf6b"/><path d="M256 86Q270 76 282 84T300 82V96H256Z" fill="#8cb99b"/><path d="M278 46V96" stroke="${WHITE}" stroke-width="3"/>
    ${shadow(66, 224, 24)}
    ${line('M108 104C100 122 114 134 104 150C100 158 100 160 99 166', '#8a7a69', 1.8)}
    ${ball(110, 58, 33)}
    ${person(66, 224, 1.75, { top: '#5f9f7f', bottom: '#4f6f8c', arm: `${line('M-6 -21.500L-8.600 -13.500', '#4c8469', 3.6)}<circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>${line('M6 -21.500L12 -22.500L17.500 -29', '#4c8469', 3.6)}<circle cx="18.600" cy="-31" r="2.200" fill="#f3cfae"/>` })}
    <g clip-path="url(#balloon-helium-b)">${shadow(208, 224, 24)}${person(204, 224, 1.75, { top: '#5f9f7f', bottom: '#4f6f8c', mouth: 'M-1.800 -26.400Q0 -27.800 1.800 -26.400' })}
    ${shadow(272, 223, 25, 4, 0.2)}${line('M250 217C240 222 246 230 262 230S292 236 306 230', '#8a7a69', 1.8)}
    <g transform="translate(273 210) rotate(82) scale(.5)"><path d="M0 -34C18 -34 27 -22 26 -4C25 14 12 28 0 38C-12 28 -25 14 -26 -4C-27 -22 -18 -34 0 -34Z" fill="#c9634e"/><path d="M12 -32C23 -26 27 -16 26 -4C25 14 12 28 0 38C14 18 20 -8 12 -32Z" fill="#a94a38"/><path d="M-3 36L-8 47H8L3 36Z" fill="#a94a38"/><path d="M-6 28L-9 12M3 29L6 14M-14 18L-18 6" stroke="#a94a38" stroke-width="3" stroke-linecap="round"/><path d="M-17 -6C-17 -15 -13 -21 -7 -24" stroke="#d98472" stroke-width="6" stroke-linecap="round" fill="none"/></g></g>
    <circle cx="162" cy="122" r="15" fill="${WHITE}"/>${next(159, 122)}
    ${tag(36, 24, 'きょう', null, null, 14)}${tag(210, 24, 'つぎの ひ', null, null, 14)}`);

  // ---------- ふうせんの れきし（ファラデー） ----------
  add('balloon-history', '320 262', '1824ねん、ファラデーが ゴムの いた 2まいで、すいその ふくろを つくった', `
    ${bg(262, '#cbbda2')}<rect y="196" width="320" height="66" fill="#8a6449"/>
    <rect x="14" y="44" width="62" height="96" rx="31" fill="#8a6449"/><rect x="19" y="49" width="52" height="86" rx="26" fill="#cfe0e2"/><path d="M45 49V135M19 92H71" stroke="#8a6449" stroke-width="3"/>
    <path d="M196 50H312V56H196Z" fill="#8a6449"/>${[[206, '#6a98bd', 18], [224, '#c9634e', 24], [246, '#5f9f7f', 16], [266, '#e5c98a', 22], [288, '#8f7f8c', 18]].map(([x, c, h]) => `<rect x="${x}" y="${50 - h}" width="14" height="${h}" rx="3" fill="${c}"/><rect x="${x + 4}" y="${45 - h}" width="6" height="6" fill="#b99b76"/><rect x="${x + 2}" y="${53 - h}" width="3" height="${h - 7}" rx="1.500" fill="${WHITE}" opacity=".45"/>`).join('')}
    <g transform="translate(80 230) scale(3.1)"><path d="M-8 -22Q-13 -18 -12 0H12Q13 -18 8 -22Z" fill="#4a4f52"/><path d="M-3.500 -24H3.500L2 0H-2Z" fill="#c9b48a"/><path d="M-4.500 -24.500H4.500L2 -17L0 -19L-2 -17Z" fill="${WHITE}"/><path d="M-5 -24L-1.500 -10L-6 -14Z" fill="#33383b"/><path d="M5 -24L1.500 -10L6 -14Z" fill="#33383b"/>${line('M7.500 -20L13 -14L23 -17.500', '#3d4245', 4.4)}<circle cx="25" cy="-18" r="2.300" fill="#f3cfae"/>
    <circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M-8 -28C-11 -27 -11.500 -32 -10 -35C-9 -41 -4 -42.500 0 -40.500C4 -42.500 9 -41 10 -35C11.500 -32 11 -27 8 -28C8.500 -33 5 -36 0 -37.500C-5 -36 -8.500 -33 -8 -28Z" fill="#6b4a35"/><circle cx="-3" cy="-30.400" r="1" fill="${INK}"/><circle cx="3" cy="-30.400" r="1" fill="${INK}"/><circle cx="-5.200" cy="-28" r="1.500" fill="#e3aab2"/><circle cx="5.200" cy="-28" r="1.500" fill="#e3aab2"/>${line('M-1.800 -27.600Q0 -26 1.800 -27.600', INK, 0.9)}</g>
    <rect y="196" width="320" height="10" fill="#b0835a"/><path d="M0 206H320V262H0Z" fill="#8a6449"/><rect y="196" width="320" height="4" fill="#c99b6d"/>
    <path d="M150 158C142 140 150 104 172 94C196 82 236 82 262 94C286 104 296 126 290 146C284 166 262 176 226 178C190 180 158 176 150 158Z" fill="#b9854f"/><path d="M158 154C152 140 158 110 176 101C198 90 234 90 258 101C280 111 287 128 282 143C276 160 256 168 226 170C194 172 164 168 158 154Z" fill="#dcae78"/><path d="M282 143C276 160 256 168 226 170C194 172 164 168 158 154C190 164 244 160 270 112C282 120 286 132 282 143Z" fill="#c9965e"/><path d="M172 124Q176 108 196 102" stroke="#f0d3a8" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M22 192L38 182H86L74 192Z" fill="#b9854f"/><path d="M22 188L38 178H86L74 188Z" fill="#dcae78"/><path d="M34 183L48 173H98L86 183Z" fill="#b9854f"/><path d="M34 180L48 170H98L86 180Z" fill="#e6bf8d"/>
    <rect x="6" y="6" width="96" height="26" rx="13" fill="#4f7fa8"/>${T(54, 24.500, '1824ねん', 15, '#fff', 'middle', 700)}
    ${tag(222, 134, 'すいそ', null, null, 14)}${tag(120, 222, 'ゴムの いた 2まい', 70, 182, 12)}
    ${T(236, 250, 'ゴムの いたの ふくろ', 14, '#fff')}`);

  // ---------- バルーンの ことば ----------
  {
    const leather = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#b07a45"/><path d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x - r * .3} ${y + r * .95}A${r} ${r} 0 0 1 ${x} ${y - r}Z" fill="#b07a45"/><path d="M${x - r * .87} ${y + r * .5}A${r} ${r} 0 0 1 ${x + r * .5} ${y - r * .87}A${r * 1.25} ${r * 1.25} 0 0 1 ${x - r * .87} ${y + r * .5}Z" fill="#cf9a62"/><path d="M${x - r * .98} ${y - r * .1}Q${x} ${y - r * .5} ${x + r * .98} ${y - r * .1}M${x - r * .96} ${y + r * .25}Q${x} ${y + r * .6} ${x + r * .96} ${y + r * .25}M${x} ${y - r}Q${x - r * .25} ${y - r * .6} ${x - r * .1} ${y - r * .3}M${x} ${y + r}Q${x + r * .25} ${y + r * .7} ${x + r * .1} ${y + r * .43}" stroke="#80552c" stroke-width="${Math.max(1.2, r / 22).toFixed(1)}" fill="none"/><path d="M${x - r * .6} ${y - r * .5}Q${x - r * .4} ${y - r * .76} ${x - r * .1} ${y - r * .8}" stroke="#e6c090" stroke-width="${(r / 9).toFixed(1)}" stroke-linecap="round" fill="none"/>`;
    const cyp = (x, y, h) => `<path d="M${x} ${y}V${y - h}Q${x + h * .2} ${y - h * .4} ${x + 6} ${y - 4}H${x - 6}Q${x - h * .2} ${y - h * .4} ${x} ${y - h}Z" fill="#4c8469"/>`;
    const arch = (x, w, c, d) => `<rect x="${x}" y="74" width="${w}" height="82" fill="${c}"/><path d="M${x - 4} 76L${x + w / 2} 58L${x + w + 4} 76Z" fill="#b8604a"/>${[0.25, 0.75].map(f => `<path d="M${x + w * f - 7} 156V132a7 7 0 0 1 14 0V156Z" fill="${d}"/><rect x="${x + w * f - 5}" y="88" width="10" height="15" rx="1" fill="${d}"/>`).join('')}`;
    add('balloon-words', '320 264', 'バルーンは イタリアごの パッローネ「おおきな ボール」から', `
      ${bg(264, '#cfe3ea')}${cloud(150, 40, 0.9)}<path d="M0 140Q90 104 180 134T320 116V170H0Z" fill="#b5cba0"/>
      ${arch(6, 62, '#ecd2a8', '#a98a63')}${arch(74, 46, '#e3b48f', '#8f6a50')}${cyp(134, 158, 62)}${cyp(152, 158, 48)}${cyp(306, 158, 70)}
      <rect y="154" width="320" height="110" fill="#dcc49c"/><path d="M0 178H320M0 208H320M40 154L10 264M110 154L96 264M180 154L186 264M250 154L276 264" stroke="#cbb087" stroke-width="1.500"/>
      ${shadow(66, 211, 24, 4)}${shadow(230, 212, 58, 8)}
      ${leather(66, 190, 20)}${leather(228, 152, 58)}
      ${shadow(294, 214, 14, 3)}${person(294, 214, 1.15, { top: '#c9634e', bottom: '#4f6f8c', arm: `${line('M-6 -21.500L-13 -26', '#a94a38', 3.6)}<circle cx="-14.500" cy="-27" r="2" fill="#f3cfae"/>${line('M6 -21.500L8.600 -13.500', '#a94a38', 3.6)}<circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>` })}
      ${arrow(148, 194, 90, 32, '#c97f3e', 9)}${tag(125, 172, '＋おおきい', null, null, 13)}
      ${tag(66, 226, 'palla', null, null, 14)}${tag(228, 226, 'pallone', null, null, 14)}
      ${tag(210, 20, 'おおきな ボール', 226, 100, 13)}
      ${T(160, 256, 'イタリアごの パッローネ → バルーン', 13)}`);
  }

  // ---------- ピアノの なか ----------
  add('piano-action', '320 264', 'ピアノの なかで なにが うごくの？ けんばんを おすと ハンマーが げんを うち、ダンパーが あがって、おとが ひびく', `
    ${bg(264, '#d9b98f')}<path d="M0 0H320V34H0Z" fill="#33383b"/><path d="M0 30H320V34H0Z" fill="#5d6c75"/><path d="M56 34H320V244H56Z" fill="#8a6449"/><path d="M56 34H320V42H56Z" fill="#6f4e37"/><rect y="226" width="320" height="38" fill="#33383b"/><rect y="226" width="320" height="4" fill="#5d6c75"/><path d="M56 34H70V150H56Z" fill="#33383b"/><path d="M56 34H60V150H56Z" fill="#5d6c75"/>
    <path d="M70 96H120V108H70Z" fill="#cfa24a"/><path d="M70 96H120V99H70Z" fill="#ecd08a"/><path d="M288 96H320V108H288Z" fill="#cfa24a"/><path d="M288 96H320V99H288Z" fill="#ecd08a"/><path d="M106 86h5v12h-5zM296 86h5v12h-5z" fill="#cbd3d6"/>
    <path d="M109 90Q202 68 298 90Q202 112 109 90Z" fill="#8fc0dc" opacity=".45"/>${line('M109 90Q202 68 298 90M109 90Q202 112 298 90', '#8fc0dc', 1.8)}${line('M109 90Q202 79 298 90', '#eef3f3', 2.6)}
    <g transform="rotate(-4 134 206)"><rect x="8" y="194" width="262" height="18" rx="2" fill="#e5c08c"/><rect x="8" y="207" width="262" height="5" rx="2" fill="#c39a64"/><rect x="8" y="190" width="58" height="8" rx="2" fill="${WHITE}"/><path d="M8 196H11V212H8Z" fill="#ebe6d8"/><rect x="180" y="177" width="7" height="18" rx="2" fill="#a9b9c0"/><rect x="262" y="180" width="6" height="15" rx="2" fill="#a94a38"/></g>
    <path d="M134 212L143 226H125Z" fill="#6f4e37"/>
    <path d="M136 166L232 160V168L186 176L136 173Z" fill="#cfa577"/><path d="M136 171L186 174L232 166V168L186 176L136 173Z" fill="#a98050"/><circle cx="232" cy="164" r="5" fill="#5d6c75"/><path d="M229 168H236V178H229Z" fill="#5d6c75"/>
    <path d="M142 168L139 146H147L150 168Z" fill="#e5c08c"/><circle cx="146" cy="168" r="3" fill="#5d6c75"/>
    <path d="M100 144H118V156H100Z" fill="#5d6c75"/>${line('M118 149L199 131', '#e5c08c', 5)}<circle cx="142" cy="146" r="4.500" fill="#a94a38"/><circle cx="117" cy="149" r="4" fill="#cbd3d6"/>
    <path d="M194 140L190 121H207L206 138Z" fill="#c39a64"/><path d="M184 124C182 110 190 103 199 102C209 103 216 111 213 125C211 131 206 129 204 121H193C191 130 186 130 184 124Z" fill="#f6f2e7"/><path d="M199 102C209 103 216 111 213 125C211 131 206 129 204 121C208 114 204 106 199 102Z" fill="#d9d4c6"/>
    ${line('M256 66V186', '#cbd3d6', 2.4)}<path d="M242 54H270V64H242Z" fill="#33383b"/><path d="M242 64H270L266 76L256 71L246 76Z" fill="#c9634e"/><path d="M256 64H270L266 76L256 71Z" fill="#a94a38"/>
    <path d="M-2 118C16 122 32 140 40 164C45 178 46 190 42 194C38 198 33 195 31 188C27 176 20 172 12 176C6 180 2 182 -2 182Z" fill="#f3cfae"/><path d="M-2 160C10 158 22 160 31 188C27 176 20 172 12 176C6 180 2 182 -2 182Z" fill="#e8b993"/><path d="M38 188Q42 184 44 188Q44 194 41 195Q37 194 38 188Z" fill="#fbe3d3"/>
    <path d="M0 114Q14 117 18 122V160Q8 158 0 160Z" fill="#4f6f8c"/><path d="M14 118Q22 121 24 125V162Q19 160 14 160Z" fill="#fffdf8"/>${arrow(28, 106, 180, 22, '#c9634e', 8)}${arrow(226, 116, 0, 18, '#f0b27a', 7)}${arrow(284, 54, 0, 14, '#f0b27a', 7)}
    ${[[146, 64], [192, 58]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.800" transform="rotate(-18 ${x} ${y})" fill="#f7dc7a"/><path d="M${x + 4.5} ${y - 1}V${y - 17}Q${x + 6} ${y - 11} ${x + 12} ${y - 9}" stroke="#f7dc7a" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')}
    ${tag(166, 18, 'おとが ひびく', null, null, 14)}
    ${tag(92, 74, 'げん', 132, 85, 13)}${tag(284, 134, 'ハンマー', 209, 116)}${tag(278, 26, 'ダンパー', 262, 68)}${tag(84, 246, 'けんばん', 58, 207)}`);

  // ---------- ピアノの ざいりょう ----------
  {
    const harp = (x, y, sx = 1, sy = 1) => { const p = (a, b) => `${(x + a * sx).toFixed(1)} ${(y + b * sy).toFixed(1)}`; return `M${p(0, 130)}V${(y + 20 * sy).toFixed(1)}Q${p(0, 0)} ${p(20, 0)}Q${p(42, 0)} ${p(47, 24)}C${p(52, 48)} ${p(64, 56)} ${p(80, 65)}Q${p(100, 76)} ${p(100, 100)}V${(y + 130 * sy).toFixed(1)}Z`; };
    const sheep = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 4v8M-3 5v8M5 5v8M9 4v8" stroke="#4a4f52" stroke-width="2.200"/><path d="M-10 4C-16 2 -14 -6 -9 -6C-7 -12 1 -12 3 -8C9 -12 15 -6 12 -2C16 4 10 8 6 6C2 9 -6 9 -10 4Z" fill="${WHITE}"/><ellipse cx="-13" cy="-3" rx="4.500" ry="5.500" fill="#4a4f52"/><path d="M-16 -8Q-12 -12 -8 -8Q-10 -5 -14 -6Z" fill="${WHITE}"/></g>`;
    const ham = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 10L0 44H5L4 10Z" fill="#cfa577"/><path d="M-5 -2L-3 16H5L8 -2Z" fill="#b0835a"/><path d="M-10 2C-13 -12 -5 -20 1 -21C8 -20 16 -12 13 2C11 9 6 7 5 -3H-2C-3 7 -8 9 -10 2Z" fill="${WHITE}"/><path d="M1 -21C8 -20 16 -12 13 2C11 9 6 7 5 -3C9 -10 5 -17 1 -21Z" fill="#dcd6c6"/></g>`;
    add('piano-materials', '320 296', 'ピアノは てつ（フレーム）、はがね（げん）、き（きょうばん）、ひつじの け（ハンマー）で できて いる', `
      ${bg(296, '#c9d6cf')}<rect y="176" width="320" height="120" fill="#a97a50"/><rect y="176" width="320" height="8" fill="#cf9f6f"/><rect y="184" width="320" height="3" fill="#8a6449"/><rect y="187" width="320" height="75" fill="#b98a5e"/><rect y="260" width="320" height="36" fill="#7a5638"/>
      <rect x="252" y="62" width="62" height="56" rx="3" fill="${WHITE}"/><rect x="256" y="66" width="54" height="48" fill="#b9dcea"/><path d="M256 94Q276 84 310 92V114H256Z" fill="#8cb99b"/>${sheep(286, 96, 1.15)}
      <path d="${harp(20, 46, 1.02, 1.02)}" fill="#2a2924" opacity=".14"/><path d="${harp(14, 44, 1.02, 1.02)}" fill="#a87f32"/><path d="${harp(14, 44, 1, 1)}" fill="#d9b24f"/>
      <path d="M22 152V66Q22 52 33 52Q43 53 46 68L34 152ZM42 152L51 82Q56 94 66 102L58 152ZM66 152L73 107L88 116Q92 119 94 124L88 152ZM96 152L102 128Q106 134 106 144V152Z" fill="#b7c7bf"/><path d="M20 162H108" stroke="#a87f32" stroke-width="3"/>${line('M18 66Q18 48 33 48', '#f3dfa9', 3)}<path d="M22 168h0M34 168h0M46 168h0M58 168h0M70 168h0M82 168h0M94 168h0M104 168h0" stroke="#7a5a20" stroke-width="3.500" stroke-linecap="round"/>
      <path d="${harp(142, 46, 1.02, 1.02)}" fill="#2a2924" opacity=".14"/><path d="${harp(136, 44, 1.02, 1.02)}" fill="#b98a52"/><path d="${harp(136, 44, 1, 1)}" fill="#ecca95"/><path d="M146 172V54M158 172V46M170 172V48M182 172V72M194 172V94M206 172V104M218 172V110M228 172V122" stroke="#d3aa70" stroke-width="1.500"/><path d="M150 100q3 -8 5 0t3 30M188 130q4 -8 5 4t3 20" stroke="#d3aa70" stroke-width="1.200" fill="none"/>
      ${shadow(72, 226, 46, 7)}${[0, 1, 2, 3].map(i => `<ellipse cx="72" cy="${218 - i * 3.500}" rx="${40 - i}" ry="13" fill="none" stroke="${['#7f8f97', '#9fb0b8', '#b5c4cb', '#e6eceb'][i]}" stroke-width="2.600"/>`).join('')}${line('M110 212C124 214 126 202 138 206', '#b5c4cb', 2.6)}
      ${shadow(230, 230, 74, 5)}${ham(176, 196, 0.86)}${ham(212, 194, 0.8)}${ham(246, 198, 0.72)}${ham(278, 200, 0.64)}
      ${tag(62, 24, 'てつの フレーム', 60, 108, 13)}${tag(196, 24, 'きの きょうばん', 176, 88, 13)}${tag(72, 246, 'はがねの げん', 58, 219, 13)}${tag(228, 246, 'ひつじの けの ハンマー', 178, 190, 12)}
      ${T(160, 284, 'てつ と き と ひつじの け', 14, '#fff')}`);
  }

  // ---------- けんばん ----------
  {
    const W = 21, X = 13; let ws = '', bs = '';
    for (let i = 0; i < 14; i++) ws += `<rect x="${X + i * W + 0.7}" y="116" width="${W - 1.4}" height="92" rx="2.500" fill="${WHITE}"/><path d="M${X + i * W + 0.7} 202h${W - 1.4}v3q0 3 -3 3h${-(W - 7.4)}q-3 0 -3 -3z" fill="#d5cfbf"/>`;
    for (let i = 0; i < 13; i++) if (![2, 6].includes(i % 7)) { const x = X + (i + 1) * W - 6.5; bs += `<rect x="${x + 2}" y="116" width="13" height="58" rx="2" fill="#2a2924" opacity=".2"/><rect x="${x}" y="116" width="13" height="56" rx="2" fill="#2a2a2e"/><rect x="${x + 2}" y="116" width="6" height="49" rx="2" fill="#55565e"/>`; }
    const br = (a, b) => { const x0 = X + a * W + 13, x1 = X + b * W + 8, m = (x0 + x1) / 2; return line(`M${x0} 110V104H${x1}V110M${m} 104V98`, '#f2cf6b', 2.4); };
    const mid = (a, b) => X + (a + b) / 2 * W + 10.5;
    add('piano-keys', '320 252', 'しろと くろの けんばん。くろは 2つと 3つの くみに なって いる', `
      ${bg(252, '#e2c9ad')}<rect y="66" width="320" height="50" fill="#8f3f33"/><rect y="66" width="320" height="6" fill="#b8604a"/><rect y="112" width="320" height="4" fill="#6f2d25"/><rect y="116" width="320" height="136" fill="#7a3329"/>
      <path d="M100 8L158 12V60L96 58ZM162 12L220 8L224 58L162 60Z" fill="${WHITE}"/><path d="M158 12h4v48h-4z" fill="#d5cfbf"/>${[20, 38].map(y => [0, 3.5, 7, 10.5].map(d => `<path d="M106 ${y + d}L152 ${y + d + 1.5}M168 ${y + d + 1.5}L214 ${y + d}" stroke="#a9a496" stroke-width=".9"/>`).join('')).join('')}${[[114, 30], [126, 26], [140, 30], [116, 46], [134, 44], [174, 28], [188, 32], [203, 27], [178, 48], [196, 44]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="2.200" fill="${INK}"/><path d="M${x + 2.6} ${y}V${y - 10}" stroke="${INK}" stroke-width="1.200"/>`).join('')}<rect x="88" y="59" width="144" height="7" rx="2" fill="#6f2d25"/>
      <path d="M22 66L30 16H46L54 66Z" fill="#8a6449"/><path d="M38 16H46L54 66H38Z" fill="#6f4e37"/><path d="M31 54L35 24H41L45 54Z" fill="#e5c98a"/>${line('M38 52L46 20', '#8d9ca4', 2)}<circle cx="43.500" cy="30" r="3.500" fill="#cfa24a"/>${plant(276, 66)}
      <rect y="116" width="11" height="104" fill="#a24d3c"/><rect x="309" y="116" width="11" height="104" fill="#5f261f"/><rect x="11" y="114" width="298" height="4" fill="#c9634e"/>
      ${ws}${bs}<rect y="210" width="320" height="42" fill="#8f3f33"/><rect y="210" width="320" height="5" fill="#b8604a"/>
      ${br(0, 1)}${br(3, 5)}${br(7, 8)}${br(10, 12)}
      ${tag(mid(0, 1), 88, '2つ', null, null, 13)}${tag(mid(3, 5), 88, '3つ', null, null, 13)}${tag(mid(7, 8), 88, '2つ', null, null, 13)}${tag(mid(10, 12), 88, '3つ', null, null, 13)}
      ${T(160, 238, 'しろと くろの けんばん', 15, '#fff')}`);
  }

  // ---------- ピアノの れきし ----------
  add('piano-history', '320 288', 'はじく チェンバロから、ハンマーで うつ ピアノへ', `
    <rect width="160" height="288" fill="#e6d0a8"/><rect x="160" width="160" height="288" fill="#c3d5da"/><path d="M0 222H160V288H0Z" fill="#b98a5e"/><path d="M160 222H320V288H160Z" fill="#a98f7a"/><rect y="218" width="320" height="5" fill="${WHITE}"/>
    ${shadow(84, 246, 70, 7)}${shadow(242, 246, 70, 7)}
    ${line('M26 190L22 246M66 190L68 246M136 190L140 246', '#7a4528', 5)}
    <path d="M34 160L148 122L152 128L40 166Z" fill="#7a4528"/><path d="M38 160L60 124Q110 104 150 122L146 160Z" fill="#d98472"/><path d="M44 158L64 128Q108 111 144 125L140 158Z" fill="#8cb99b"/><path d="M44 158L58 137Q90 142 141 146L140 158Z" fill="#6fa58a"/>
    <path d="M14 162H150V184Q150 192 142 192H14Z" fill="#a24d3c"/><path d="M14 162H150V167H14Z" fill="#c9634e"/><path d="M38 172H142V185H38Z" fill="none" stroke="#e5b844" stroke-width="1.800"/><rect x="8" y="172" width="26" height="6" fill="#3a3833"/><path d="M14 172h3v3h-3zM20 172h3v3h-3zM26 172h3v3h-3z" fill="${WHITE}"/><rect x="6" y="178" width="30" height="14" rx="2" fill="#8f3f33"/>
    <path d="M192 192H200L198 246H194ZM234 192H242L240 246H236ZM292 192H300L298 246H294Z" fill="#23272a"/>
    <path d="M204 164L290 104Q304 112 306 164Z" fill="#33383b"/><path d="M212 162L288 110Q298 118 300 162Z" fill="#4a5157"/>${line('M284 162L272 124', '#cfa24a', 3)}
    <path d="M182 162H308Q312 162 312 168V186Q312 196 302 196H182Z" fill="#33383b"/><path d="M196 158H308V163H196Z" fill="#cfa24a"/><path d="M182 163H312V168H182Z" fill="#5d6c75"/><rect x="170" y="172" width="28" height="7" fill="${WHITE}"/><path d="M174 172h3v4h-3zM180 172h3v4h-3zM188 172h3v4h-3z" fill="#23272a"/><rect x="168" y="179" width="32" height="15" rx="2" fill="#23272a"/>
    <path d="M56 98L74 128L88 100ZM224 98L244 130L256 100Z" fill="${WHITE}"/>
    <circle cx="66" cy="60" r="46" fill="${WHITE}"/><circle cx="66" cy="60" r="42" fill="#f3e6d6"/><circle cx="240" cy="60" r="46" fill="${WHITE}"/><circle cx="240" cy="60" r="42" fill="#e3ecee"/>
    ${line('M25 50H50L68 41L107 50', '#7f8f97', 2.8)}<path d="M54 52H68V101Q61 102 54 100.500Z" fill="#cfa577"/><path d="M54 52H58V101L54 100.500Z" fill="#e5c08c"/><path d="M64 54L81 40L84 43L68 60Z" fill="#3a3833"/>${arrow(94, 64, 0, 18, '#c97f3e', 7)}
    ${line('M199 46Q240 34 281 46M199 46Q240 58 281 46', '#8fc0dc', 2)}${line('M199 46H281', '#7f8f97', 2.8)}${line('M206 90L246 82', '#cfa577', 5)}<path d="M241 88L238 70H252L252 87Z" fill="#b0835a"/><path d="M232 74C230 63 237 56 245 55C253 56 260 64 257 75C255 80 251 78 250 71H239C238 79 233 79 232 74Z" fill="${WHITE}"/><path d="M245 55C253 56 260 64 257 75C255 80 251 78 250 71C253 65 250 59 245 55Z" fill="#cfcabb"/>${arrow(270, 62, 0, 18, '#c97f3e', 7)}
    <circle cx="160" cy="150" r="15" fill="${WHITE}"/>${next(157, 150)}
    ${tag(130, 24, 'はじく', null, null, 14)}${tag(293, 24, 'うつ', null, null, 14)}
    ${tag(80, 208, 'チェンバロ', null, null, 13)}${tag(246, 208, 'ピアノ', null, null, 13)}
    ${T(160, 274, 'はじく から うつ へ', 15)}`);
})();
