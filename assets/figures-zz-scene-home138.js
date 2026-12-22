// 場面の図：ピアノの アクション・ざいりょう・けんばんの かず
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, tree, plant, person, add } = window.AHA_SCENE;
  const line = (d, c, w = 2) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const at = (x, y, s, g, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${g}</g>`;
  const cap = (y, s, c = '#fff', z = 14) => T(160, y, s, z, c);
  const range = n => [...Array(n)].map((_, i) => i);
  const note = (x, y, c = '#f7dc7a', s = 1) => at(x, y, s, `<ellipse rx="5" ry="3.800" transform="rotate(-18)" fill="${c}"/>${line('M4.500 -1V-17Q6 -11 12 -9', c, 2)}`);
  // ピアノの なか（きの かべ・くろい わく）
  const inside = (x, w, h, y1 = 0, c = '#8a6449') => `<rect x="${x}" y="${y1}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${y1}" width="${w}" height="22" fill="#33383b"/><rect x="${x}" y="${y1 + 20}" width="${w}" height="4" fill="#5d6c75"/><rect x="${x}" y="${y1 + 24}" width="${w}" height="8" fill="#2a2924" opacity=".18"/>`;
  const foot = (y, h) => `<rect y="${y}" width="320" height="${h - y}" fill="#33383b"/><rect y="${y}" width="320" height="4" fill="#5d6c75"/>`;
  const split = (h, c = WHITE) => `<rect x="158" width="4" height="${h}" fill="${c}"/>`;
  // よこむきの げん
  const pins = (a, b, y) => `<path d="M${a - 2} ${y - 5}h5v14h-5zM${b - 3} ${y - 5}h5v14h-5z" fill="#cbd3d6"/><path d="M${a - 8} ${y + 7}h16v8h-16zM${b - 8} ${y + 7}h16v8h-16z" fill="#cfa24a"/><path d="M${a - 8} ${y + 7}h16v3h-16zM${b - 8} ${y + 7}h16v3h-16z" fill="#ecd08a"/>`;
  const vib = (a, b, y, k = 18) => { const m = (a + b) / 2; return `<path d="M${a} ${y}Q${m} ${y - k} ${b} ${y}Q${m} ${y + k} ${a} ${y}Z" fill="#8fc0dc" opacity=".45"/>${line(`M${a} ${y}Q${m} ${y - k} ${b} ${y}M${a} ${y}Q${m} ${y + k} ${b} ${y}`, '#8fc0dc', 1.6)}${line(`M${a} ${y}Q${m} ${y - k / 2} ${b} ${y}`, '#eef3f3', 2.4)}`; };
  const still = (a, b, y) => line(`M${a} ${y}H${b}`, '#eef3f3', 2.8);
  // ハンマーの あたま：(0,0) が うつ ところ
  const headG = `<path d="M-6 18L-5 42H6L7 18Z" fill="#b0835a"/><path d="M2 18V42H6L7 18Z" fill="#966b45"/><path d="M-11 23C-14 9 -6 1 0 0C8 1 16 9 13 23C11 30 6 28 5 18H-3C-4 28 -9 30 -11 23Z" fill="#f6f2e7"/><path d="M0 0C8 1 16 9 13 23C11 30 6 28 5 18C9 11 5 4 0 0Z" fill="#d9d4c6"/>`;
  // うでを ふる ハンマー：rot 0 で (px+len, py-41) を うつ
  const swing = (px, py, len, rot, o = 1) => `<g transform="translate(${px} ${py}) rotate(${rot})"${o < 1 ? ` opacity="${o}"` : ''}>${line(`M0 0H${len + 4}`, '#e5c08c', 5)}${line(`M2 2H${len}`, '#b98f5c', 1.4)}<g transform="translate(${len} -41)">${headG}</g><circle r="4.500" fill="#cbd3d6"/><circle r="1.800" fill="#5d6c75"/></g>`;
  // ダンパー：y が フェルトの した
  const damp = (x, y, yb) => `${yb ? line(`M${x} ${y - 14}V${yb}`, '#cbd3d6', 2.2) : ''}<rect x="${x - 15}" y="${y - 24}" width="30" height="12" rx="2" fill="#33383b"/><rect x="${x - 15}" y="${y - 24}" width="30" height="4" rx="2" fill="#5d6c75"/><path d="M${x - 14} ${y - 12}H${x + 14}L${x + 10} ${y}H${x - 10}Z" fill="#c9634e"/><path d="M${x} ${y - 12}H${x + 14}L${x + 10} ${y}H${x}Z" fill="#a94a38"/>`;
  // ひだりから でる て。(x, y) が ゆびさき
  const hand = (x, y) => `<g transform="translate(${x - 41} ${y - 195})"><path d="M-2 118C16 122 32 140 40 164C45 178 46 190 42 194C38 198 33 195 31 188C27 176 20 172 12 176C6 180 2 182 -2 182Z" fill="#f3cfae"/><path d="M-2 160C10 158 22 160 31 188C27 176 20 172 12 176C6 180 2 182 -2 182Z" fill="#e8b993"/><path d="M38 188Q42 184 44 188Q44 194 41 195Q37 194 38 188Z" fill="#fbe3d3"/><path d="M-2 114Q14 117 18 122V160Q8 158 -2 160Z" fill="#4f6f8c"/><path d="M14 118Q22 121 24 125V162Q19 160 14 160Z" fill="${WHITE}"/></g>`;
  // よこから みた けんばん 1ぽん（x から w、ささえは x+w*.45）
  const keySide = (x, y, w, rot) => { const p = x + w * 0.45; return `<path d="M${p} ${y + 13}L${p + 9} ${y + 28}H${p - 9}Z" fill="#6f4e37"/><g transform="rotate(${rot} ${p} ${y + 8})"><rect x="${x}" y="${y}" width="${w}" height="15" rx="2" fill="#e5c08c"/><rect x="${x}" y="${y + 11}" width="${w}" height="4" rx="2" fill="#c39a64"/><rect x="${x}" y="${y - 4}" width="${w * 0.3}" height="7" rx="2" fill="${WHITE}"/><path d="M${x} ${y + 1}h3v14h-3z" fill="#ebe6d8"/></g>`; };
  // ペダル（ひく ひとから みた ゆかの うえ）と くつ
  const pedals = (y, on) => `<path d="M88 ${y - 22}H232V${y}H88Z" fill="#33383b"/><path d="M88 ${y - 22}H232V${y - 17}H88Z" fill="#5d6c75"/>${shadow(160, y + 3, 78, 5)}${[118, 160, 202].map((x, i) => { const d = i === on ? 5 : 0; return `<path d="M${x - 6} ${y - 6}H${x + 6}L${x + 11} ${y + 22}Q${x + 11} ${y + 34} ${x} ${y + 34}T${x - 11} ${y + 22}Z" transform="translate(3 ${d ? 1 : 7})" fill="#2a2924" opacity=".2"/><path d="M${x - 6} ${y - 6 + d}H${x + 6}L${x + 11} ${y + 22 + d}Q${x + 11} ${y + 34 + d} ${x} ${y + 34 + d}T${x - 11} ${y + 22 + d}Z" fill="${d ? '#e8bd4e' : '#cfa24a'}"/><path d="M${x - 5} ${y + d}H${x - 1}L${x - 3} ${y + 26 + d}Q${x - 8} ${y + 26 + d} ${x - 8} ${y + 20 + d}Z" fill="#f3dfa9"/>`; }).join('')}`;
  const shoe = (x, y) => `<path d="M${x - 11} ${y + 40}V${y + 90}H${x + 14}V${y + 40}Z" fill="#4f6f8c"/><path d="M${x + 4} ${y + 40}V${y + 90}H${x + 14}V${y + 40}Z" fill="#3f5a73"/><path d="M${x - 13} ${y + 18}Q${x - 14} ${y} ${x} ${y}T${x + 14} ${y + 18}V${y + 46}Q${x} ${y + 54} ${x - 12} ${y + 46}Z" fill="#8a4a3a"/><path d="M${x + 4} ${y + 1}Q${x + 14} ${y + 4} ${x + 14} ${y + 18}V${y + 46}Q${x + 9} ${y + 50} ${x + 4} ${y + 50}Z" fill="#6f3a2d"/><path d="M${x - 8} ${y + 28}H${x + 9}M${x - 8} ${y + 34}H${x + 9}" stroke="#f3e6d6" stroke-width="1.800"/>`;
  const wood = (y, h, c = '#c9a27c', d = '#b58d66') => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/><path d="M0 ${y + 22}H320M0 ${y + 50}H320M50 ${y}V${y + 22}M270 ${y}V${y + 22}M24 ${y + 22}V${y + 50}M296 ${y + 22}V${y + 50}" stroke="${d}" stroke-width="1.500"/>`;
  // うえから みた 3ぼんの げんと ダンパー
  const dampTop = (x, y, up, ring) => `${ring ? `<path d="M${x - 9} 26Q${x - 17} ${y} ${x - 9} 112H${x + 9}Q${x + 17} ${y} ${x + 9} 26Z" fill="#8fc0dc" opacity=".55"/>` : ''}<path d="M${x - 5} 24V114M${x} 24V114M${x + 5} 24V114" stroke="#eef3f3" stroke-width="1.700"/>${up ? `<rect x="${x - 10}" y="${y + 6}" width="24" height="17" rx="3" fill="#2a2924" opacity=".28"/>` : ''}<g transform="translate(${x} ${y - (up ? 20 : 0)})"><rect x="-12" y="-6" width="24" height="15" rx="2" fill="#33383b"/><rect x="-12" y="-6" width="24" height="5" rx="2" fill="#5d6c75"/><rect x="-11" y="9" width="22" height="7" rx="1" fill="#c9634e"/><rect x="-11" y="13" width="22" height="3" fill="#a94a38"/></g>`;
  // グランドピアノ よこ（はば 130）と アップライト
  const grand = (x, y, s) => at(x, y, s, `<path d="M20 34L18 66H23L27 34ZM112 34L114 66H109L106 34ZM60 34h4v26h-4z" fill="#23272a"/><path d="M54 58h14v3h-14z" fill="#cfa24a"/><path d="M24 6L118 -40Q130 -30 130 6Z" fill="#33383b"/><path d="M32 4L116 -36Q124 -28 125 4Z" fill="#4a5157"/>${line('M100 4L92 -23', '#cfa24a', 2.4)}<path d="M22 4H128Q132 4 132 10V26Q132 36 122 36H14V22H22Z" fill="#33383b"/><path d="M22 4H129L131 9H22Z" fill="#5d6c75"/><rect x="2" y="14" width="22" height="6" fill="${WHITE}"/><path d="M5 14h3v3H5zM10 14h3v3h-3zM17 14h3v3h-3z" fill="#23272a"/><rect y="20" width="26" height="12" rx="2" fill="#23272a"/>`);
  const harp = (x, y, sx = 1, sy = 1) => { const p = (a, b) => `${(x + a * sx).toFixed(1)} ${(y + b * sy).toFixed(1)}`; return `M${p(0, 130)}V${(y + 20 * sy).toFixed(1)}Q${p(0, 0)} ${p(20, 0)}Q${p(42, 0)} ${p(47, 24)}C${p(52, 48)} ${p(64, 56)} ${p(80, 65)}Q${p(100, 76)} ${p(100, 100)}V${(y + 130 * sy).toFixed(1)}Z`; };
  // きんいろの フレーム（100×130）
  const frame = (x, y, s, hole = '#b7c7bf') => at(x, y, s, `<path d="${harp(2, 2)}" fill="#a87f32"/><path d="${harp(0, 0)}" fill="#d9b24f"/><path d="M8 108V22Q8 8 19 8Q29 9 32 24L20 108ZM28 108L37 38Q42 50 52 58L44 108ZM52 108L59 63L74 72Q78 75 80 80L74 108ZM82 108L88 84Q92 90 92 100V108Z" fill="${hole}"/><path d="M6 118H94" stroke="#a87f32" stroke-width="3"/>${line('M4 22Q4 4 19 4', '#f3dfa9', 3)}<path d="M8 124h0M20 124h0M32 124h0M44 124h0M56 124h0M68 124h0M80 124h0M92 124h0" stroke="#7a5a20" stroke-width="3.400" stroke-linecap="round"/>`);
  // けんばん：いちばん ひだりの おと st（ド＝0）から n けん。1けん＝u
  const isB = k => [1, 3, 6, 8, 10].includes(((k % 12) + 12) % 12);
  const strip = (x, y, n, st, u, h) => { let b = '', g = ''; for (let i = 0; i < n; i++) { if (isB(st + i)) { b += `M${(x + i * u).toFixed(1)} ${y}h${(u * 0.95).toFixed(2)}v${(h * 0.6).toFixed(1)}h-${(u * 0.95).toFixed(2)}z`; g += `M${(x + (i + 0.5) * u).toFixed(1)} ${y}v${h}`; } else if (i && !isB(st + i - 1)) g += `M${(x + i * u).toFixed(1)} ${y}v${h}`; } return `<rect x="${x}" y="${y}" width="${(n * u).toFixed(1)}" height="${h}" fill="${WHITE}"/><path d="${g}" stroke="#b9b3a4" stroke-width=".7"/><path d="${b}" fill="#2a2a2e"/><rect x="${x}" y="${y}" width="${(n * u).toFixed(1)}" height="2.500" fill="#2a2924" opacity=".3"/>`; };

  // ================= アクション =================
  add('pia-a-lever', '320 236', 'けんばんは おくまで つづく ながい てこ。てまえを おすと おくが あがり、ぶひんを つたって ハンマーを はねあげる', `
    ${bg(236, '#d9b98f')}${inside(54, 266, 210)}<path d="M54 20H70V118H54Z" fill="#33383b"/><path d="M54 24H58V118H54Z" fill="#5d6c75"/>${foot(202, 236)}
    ${pins(92, 306, 46)}${still(92, 306, 46)}
    <rect x="8" y="164" width="290" height="15" rx="2" fill="${WHITE}" opacity=".16"/>
    ${keySide(8, 164, 290, -4)}
    <path d="M241 160L240 138H247V160Z" fill="#cbd3d6"/>
    <path d="M176 131L282 122V131L240 141L176 137Z" fill="#cfa577"/><path d="M176 135L240 138L282 128V131L240 141L176 137Z" fill="#a98050"/><path d="M276 126h12v14h-12z" fill="#5d6c75"/><circle cx="282" cy="126" r="5" fill="#5d6c75"/>
    <path d="M181 134L176 104H184L190 134Z" fill="#e5c08c"/><path d="M186 134L181 104H184L190 134Z" fill="#c39a64"/><circle cx="186" cy="134" r="3" fill="#5d6c75"/>
    <path d="M132 98h22v12h-22z" fill="#5d6c75"/>${swing(152, 98, 86, 2)}<circle cx="181" cy="102" r="4.500" fill="#a94a38"/>
    ${hand(42, 170)}${arrow(26, 86, 180, 20, '#c9634e', 8)}${arrow(262, 66, 0, 24, '#f0b27a', 7)}${arrow(222, 142, 0, 14, '#f0b27a', 6)}
    ${tag(27, 52, 'おす', null, null, 13)}${tag(98, 134, 'ぶひん', 179, 120, 13)}${tag(178, 74, 'ハンマー', 230, 72, 12)}${tag(98, 192, 'ささえ', 136, 186, 12)}
    ${cap(224, 'ながい てこで ハンマーへ')}`);

  {
    const p = (x, hit) => `${pins(x + 16, x + 146, 62)}${hit ? still(x + 16, x + 146, 62) : vib(x + 16, x + 146, 62, 20)}<path d="M${x + 12} ${98}h16v14h-16z" fill="#5d6c75"/>${hit ? '' : swing(x + 24, 103, 66, 0, 0.25)}${swing(x + 24, 103, 66, hit ? 0 : 27)}`;
    add('pia-a-escape', '320 236', 'ハンマーは げんを うつと すぐに はなれて もどる。くっついた ままだと ふるえを とめて しまう', `
      ${inside(0, 320, 184)}<rect y="24" width="160" height="160" fill="#f7dc7a" opacity=".1"/>${foot(180, 236)}
      ${p(0, 1)}${p(160, 0)}${split(182, '#33383b')}
      ${line('M76 44L70 34M90 40V29M104 44L110 34', '#f7dc7a', 3)}${note(192, 46)}${note(272, 48)}
      ${arrow(128, 84, 0, 38, '#f0b27a', 8)}${arrow(286, 146, 180, 38, '#f0b27a', 8)}
      ${tag(80, 160, 'うつ', null, null, 14)}${tag(240, 166, 'すぐ はなれる', null, null, 13)}
      ${cap(203, 'うったら すぐ はなれる')}${cap(224, 'くっついた ままだと、ふるえが とまる', '#e6d9bd', 12)}`);
  }

  {
    const p = (x, on) => `${pins(x + 54, x + 148, 86)}${on ? vib(x + 54, x + 148, 86, 16) : still(x + 54, x + 148, 86)}${damp(x + 124, on ? 68 : 86, on ? 158 : 166)}${keySide(x + 8, 166, 144, on ? -6 : 0)}${on ? hand(x + 42, 171) : hand(x + 42, 146)}`;
    add('pia-a-damper', '320 246', 'フェルトの ダンパーが げんの うえに のって いる。けんばんを おすと はなれ、ゆびを はなすと もどって ふるえを とめる', `
      ${inside(0, 160, 200)}${inside(160, 160, 200, 0, '#75594a')}${foot(194, 246)}
      ${p(0, 1)}${p(160, 0)}${split(196, '#33383b')}
      ${arrow(148, 42, 0, 18, '#f0b27a', 6)}${arrow(308, 72, 180, 18, '#f0b27a', 6)}${arrow(62, 152, 180, 18, '#c9634e', 7)}${arrow(222, 126, 0, 18, '#8fc0dc', 7)}${note(66, 78)}
      ${tag(38, 36, 'ダンパー', 113, 62, 12)}${tag(80, 212, 'おすと はなれる', null, null, 13)}${tag(240, 212, 'はなすと のる', null, null, 13)}${tag(216, 44, 'おとが とまる', null, null, 12)}
      ${cap(238, 'ダンパーが おとを とめる')}`);
  }

  add('pia-a-pinch', '320 220', 'いとでんわの いとを ゆびで つまむと ふるえが とまる。ピアノの ダンパーも げんを おさえて とめる', `
    <rect width="160" height="220" fill="#cfe3ea"/><path d="M0 130Q60 108 160 126V220H0Z" fill="#a9c98f"/>${tree(24, 152, 0.9)}
    <path d="M10 62L18 114Q34 122 50 114L58 62Z" transform="rotate(-90 34 90)" fill="${WHITE}"/><path d="M8 100L64 96Q62 104 60 106L8 114Z" fill="#d9d4c6"/><ellipse cx="8" cy="90" rx="6" ry="24" fill="#c9634e"/><ellipse cx="8" cy="90" rx="4" ry="20" fill="#8f3f33"/>
    ${line('M64 90H106', '#8a6449', 2)}${vib(108, 158, 90, 14)}
    <g transform="rotate(27 106 88)"><path d="M152 98L150 160L200 250L250 190Z" fill="#c9634e"/><path d="M147 96L144 160L154 170L159 100Z" fill="#fffdf8"/><path d="M160 142Q140 104 122 92Q112 84 104 90Q100 95 108 99Q112 104 114 116Q120 140 142 160L160 168Z" fill="#f3cfae"/><path d="M106 88Q102 78 110 72Q116 70 122 76L142 96L160 110V146Q138 126 122 98Q114 88 106 88Z" fill="#e8b993"/><path d="M104 84Q101 77 107 73Q110 78 108 86Z" fill="#fbe3d3"/></g>${inside(160, 160, 220)}
    ${pins(178, 306, 90)}${still(178, 306, 90)}${damp(242, 90)}${line('M242 66V40', '#cbd3d6', 2.4)}
    ${split(220)}<rect y="184" width="320" height="36" fill="#4f6f58"/>
    ${tag(80, 48, 'つまむ', 109, 77, 13)}${tag(242, 134, 'ダンパー', 242, 84, 13)}${tag(56, 172, 'いとでんわ', null, null, 12)}
    ${cap(207, 'おさえると ふるえが とまる')}`);

  const bed = `<rect width="320" height="136" fill="#b98a5e"/><rect width="320" height="26" fill="#cfa24a"/><rect width="320" height="5" fill="#ecd08a"/><rect y="112" width="320" height="24" fill="#33383b"/><rect y="112" width="320" height="4" fill="#5d6c75"/>`;
  add('pia-a-right', '320 256', 'みぎの ペダルを ふむと ダンパーが ぜんぶ あがり、ゆびを はなしても おとが のこる', `
    ${bg(256, '#c9a27c')}${bed}${wood(136, 256)}
    ${range(8).map(i => dampTop(27 + i * 38, 74, 1, 1)).join('')}
    ${range(7).map(i => arrow(46 + i * 38, 44, 0, 12, '#c9634e', 5.5)).join('')}
    ${pedals(168, 2)}${shoe(203, 184)}${note(60, 128, '#f7dc7a')}${note(264, 128, '#f7dc7a')}${note(284, 130, '#f7dc7a', 0.8)}
    ${tag(268, 186, 'みぎ', 210, 180, 13)}${tag(160, 126, 'おとが のこる', null, null, 13)}${tag(48, 200, 'ペダル', 117, 190, 12)}
    <rect y="230" width="320" height="26" fill="#7a5638"/>${cap(248, 'ダンパーが ぜんぶ あがる')}`);

  {
    const p = (x, hx, n) => `<path d="M${x - 58} 22H${x + 58}V122H${x - 58}Z" fill="#b98a5e"/><rect x="${x - 58}" y="22" width="116" height="10" fill="#cfa24a"/><rect x="${x - 58}" y="22" width="116" height="3" fill="#ecd08a"/>${range(3).map(i => { const sx = x - 14 + i * 14, on = i >= 3 - n; return `${on ? `<path d="M${sx} 34Q${sx - 8} 60 ${sx} 90Q${sx + 8} 60 ${sx} 34Z" fill="#8fc0dc" opacity=".7"/>` : ''}<path d="M${sx} 32V122" stroke="#eef3f3" stroke-width="2.400"/>`; }).join('')}<g transform="translate(${hx} 80)"><path d="M-5 26H5V42H-5Z" fill="#cfa577"/><rect x="-19" y="0" width="38" height="28" rx="8" fill="#f6f2e7"/><path d="M8 0H11Q19 0 19 8V20Q19 28 11 28H8Z" fill="#d9d4c6"/><rect x="-19" y="20" width="38" height="8" rx="4" fill="#d9d4c6"/></g>`;
    add('pia-a-left', '320 256', 'ひだりの ペダルは、グランドでは アクションを よこに ずらして うつ げんを へらし、おとを ちいさく やわらかく する', `
      ${bg(256, '#33383b')}${p(80, 80, 3)}${p(240, 253, 2)}${wood(136, 256)}
      <rect y="122" width="320" height="16" fill="#5d6c75"/>
      ${next(158, 72, '#f2cf6b')}${arrow(293, 96, 90, 14, '#c9634e', 6)}
      ${pedals(168, 0)}${shoe(117, 184)}
      ${tag(80, 132, '3ぼん うつ', null, null, 12)}${tag(240, 132, '2ほん うつ', null, null, 12)}${tag(46, 190, 'ひだり', 110, 180, 13)}
      ${T(268, 178, 'おとが', 12)}${T(268, 194, 'ちいさく', 12)}${T(268, 210, 'やわらかく', 12)}
      <rect y="230" width="320" height="26" fill="#7a5638"/>${cap(248, 'ずらして ちいさい おと')}`);
  }

  add('pia-a-middle', '320 276', 'まんなかの ペダルは、グランドでは ふんだ ときに おさえて いた おとだけ のこす', `
    ${bg(276, '#c9a27c')}${bed}${wood(176, 276)}
    ${range(7).map(i => dampTop(40 + i * 40, 74, i === 3, i === 3)).join('')}
    <rect y="114" width="320" height="5" fill="#8f3f33"/><rect y="119" width="320" height="50" fill="${WHITE}"/><path d="M20 119V169M60 119V169M100 119V169M140 119V169M180 119V169M220 119V169M260 119V169M300 119V169" stroke="#b9b3a4" stroke-width="1.500"/><rect x="141" y="119" width="38" height="50" fill="#e9d9b4"/><path d="M141 119h4v50h-4z" fill="#b9b3a4"/>
    ${[20, 60, 140, 180, 220, 300].map(x => `<rect x="${x - 10}" y="119" width="20" height="28" rx="2" fill="#2a2a2e"/><rect x="${x - 7}" y="119" width="9" height="23" rx="2" fill="#55565e"/>`).join('')}
    <rect y="169" width="320" height="10" fill="#33383b"/>
    ${pedals(196, 1)}${shoe(160, 212)}
    ${tag(254, 180, 'おさえて いた けん', 168, 158, 12)}${tag(230, 24, 'この おとだけ のこる', 169, 52, 12)}${tag(48, 214, 'まんなか', 153, 206, 12)}
    <rect y="250" width="320" height="26" fill="#7a5638"/>${cap(268, 'えらんだ おとだけ のこす')}`);

  {
    const p = (x, r) => `${pins(x + 14, x + 146, 50)}${still(x + 14, x + 146, 50)}<path d="M${x + 6} ${86}h16v14h-16z" fill="#5d6c75"/>${swing(x + 18, 91, 68, 0, 0.28)}${swing(x + 18, 91, 68, r)}`;
    add('pia-a-repeat', '320 246', '1821ねん、エラールの ダブルエスケープメント。ハンマーが とちゅうまで もどれば また うてる。1びょうに さいこう 15かい ほど', `
      ${inside(0, 160, 200, 0, '#b08a62')}${inside(160, 160, 200)}${foot(192, 246)}
      ${p(0, 42)}${p(160, 14)}${split(194, '#33383b')}
      <path d="M52 142H90V148H52Z" fill="#a94a38"/><path d="M48 147H94V154H48Z" fill="#6f4e37"/>
      ${arrow(120, 74, 0, 60, '#f7f1df', 7)}${arrow(281, 74, 0, 16, '#f2cf6b', 8)}
      ${tag(54, 22, 'むかし', null, null, 13)}${tag(80, 172, 'したまで もどって から', null, null, 11.5)}
      ${tag(240, 22, '1821ねん エラール', null, null, 12)}${tag(240, 146, 'とちゅうから また', null, null, 12)}${tag(240, 174, '1びょうに 15かい', null, null, 13, '#4f7fa8')}
      ${cap(216, 'とちゅうまで もどれば また うてる')}${cap(236, 'さいこう 15かい ほど', '#e6d9bd', 12)}`);
  }

  add('pia-a-grand-upright', '320 290', 'グランドは 1びょうに やく 14かい、アップライトは やく 7かい うてる。グランドの ハンマーは おもさで もどり、アップライトは ばねで もどす', `
    <rect width="160" height="290" fill="#e6d3c0"/><rect x="160" width="160" height="290" fill="#cfdcd6"/><rect y="244" width="320" height="46" fill="#b98a5e"/><rect y="240" width="320" height="5" fill="${WHITE}"/>
    ${shadow(78, 262, 68, 6)}${grand(20, 202, 0.9)}
    ${shadow(240, 262, 56, 6)}<path d="M190 178H290V260H190Z" fill="#33383b"/><path d="M186 174H294V181H186Z" fill="#5d6c75"/><path d="M196 186H284V212H196Z" fill="#454c51"/><path d="M182 216H298V230H182Z" fill="#23272a"/>${strip(188, 217, 36, 0, 2.89, 9)}<path d="M184 230h7v30h-7zM289 230h7v30h-7z" fill="#23272a"/><path d="M228 252h8v5h-8zM238 252h8v5h-8zM248 252h8v5h-8z" fill="#cfa24a"/>
    <circle cx="80" cy="84" r="58" fill="${WHITE}"/><circle cx="80" cy="84" r="54" fill="#8a6449"/><circle cx="240" cy="84" r="58" fill="${WHITE}"/><circle cx="240" cy="84" r="54" fill="#8a6449"/>
    ${line('M33 58H127', '#eef3f3', 2.8)}<path d="M36 98h12v12h-12z" fill="#5d6c75"/>${swing(46, 99, 46, 0, 0.28)}${swing(46, 99, 46, 18)}${arrow(116, 100, 180, 22, '#f0b27a', 7)}
    ${line('M272 42V126', '#eef3f3', 2.8)}<g transform="translate(262 72) rotate(90)">${headG}</g><path d="M224 69h8v52h-8z" fill="#e5c08c"/><circle cx="228" cy="121" r="5" fill="#cbd3d6"/>${line('M196 106l5 -5l3 10l4 -10l3 10l4 -10l3 10l6 -5', '#8fc0dc', 2.4)}<path d="M191 96h6v20h-6z" fill="#5d6c75"/>${arrow(200, 84, -90, 14, '#f0b27a', 7)}
    ${tag(80, 20, 'おもさで もどる', null, null, 12)}${tag(240, 20, 'ばねで もどす', 210, 101, 12)}${tag(297, 44, 'げん', 272, 58, 12)}
    ${tag(80, 153, '1びょうに やく 14かい', null, null, 12)}${tag(240, 158, '1びょうに やく 7かい', null, null, 12)}
    ${T(80, 281, 'グランド', 14, '#fff')}${T(240, 281, 'アップライト', 14, '#fff')}`);

  {
    const k = [0, 1, 2, 3, 4, 5, 6];
    add('pia-a-look', '320 250', 'えいぞうで、てが はなれる しゅんかんと、みぎあしが あがる しゅんかんの おとを くらべる', `
      ${room(250, 206, '#d5dfd3', '#c9a27c')}${plant(302, 206)}<path d="M40 190H280V212H40Z" fill="#8a6449"/><path d="M40 190H280V195H40Z" fill="#b0835a"/><path d="M52 212h8v10h-8zM260 212h8v10h-8z" fill="#6f4e37"/><path d="M130 180H190V190H130Z" fill="#2f3336"/>
      <rect x="14" y="12" width="292" height="170" rx="8" fill="#2f3336"/><rect x="20" y="18" width="137" height="158" rx="3" fill="#8f3f33"/><rect x="163" y="18" width="137" height="158" rx="3" fill="#c9a27c"/>
      ${k.map(i => `<rect x="${22.500 + i * 19}" y="98" width="18" height="60" rx="2" fill="${WHITE}"/><path d="M${22.500 + i * 19} 154h18v4h-18z" fill="#d5cfbf"/>`).join('')}${k.slice(0, 6).filter(i => i !== 2).map(i => `<rect x="${35.500 + i * 19}" y="98" width="11" height="37" rx="2" fill="#2a2a2e"/><rect x="${37 + i * 19}" y="98" width="5" height="32" rx="2" fill="#55565e"/>`).join('')}<path d="M20 92H157V98H20Z" fill="#c9634e"/><path d="M20 158H157V176H20Z" fill="#6f2d25"/>
      <ellipse cx="78" cy="130" rx="32" ry="5" fill="#2a2924" opacity=".22"/><path d="M157 34Q124 40 110 52Q78 48 62 66Q48 80 50 92Q54 98 58 90L66 80Q58 94 62 104Q67 106 70 96L78 82Q74 98 79 106Q84 107 86 96L91 82Q90 96 95 103Q100 102 101 92L106 80Q122 84 134 74L157 70Z" fill="#f3cfae"/><path d="M106 80Q122 84 134 74L157 70V60Q130 72 106 74Z" fill="#e8b993"/><path d="M157 26L132 36L138 78L157 74Z" fill="#33383b"/><path d="M132 36L138 78L133 79L127 38Z" fill="${WHITE}"/>${arrow(38, 48, 0, 22, '#f2cf6b', 8)}
      <path d="M163 18H300V66H163Z" fill="#33383b"/><path d="M163 62H300V67H163Z" fill="#5d6c75"/>${[186, 214, 242].map(x => `<path d="M${x - 8} 90Q${x} 84 ${x + 8} 90L${x + 13} 142Q${x} 152 ${x - 9} 142Z" transform="translate(0 -20)" fill="#2a2924" opacity=".18"/><path d="M${x - 6} 62H${x + 6}L${x + 10} 112Q${x} 122 ${x - 10} 112Z" fill="#cfa24a"/><path d="M${x - 5} 66H${x - 1}L${x - 3} 110Q${x - 7} 112 ${x - 7} 108Z" fill="#f3dfa9"/>`).join('')}
      <ellipse cx="252" cy="140" rx="24" ry="7" fill="#2a2924" opacity=".2"/><path d="M262 100Q282 100 300 84V128Q284 134 270 132Z" fill="#33383b"/><path d="M228 106Q226 94 240 92Q256 92 268 98L276 130Q250 132 234 120Q229 114 228 106Z" fill="#8a4a3a"/><path d="M228 108Q242 122 275 124L276 131Q250 133 234 120Q229 114 228 108Z" fill="#5a2f25"/>${arrow(282, 40, 0, 24, '#f2cf6b', 8)}
      ${tag(88, 166, 'てが はなれる', null, null, 13)}${tag(231, 166, 'あしが あがる', null, null, 13)}
      ${T(160, 240, 'どっちで きえる？', 15)}`);
  }

  {
    const p = (x, on) => `${shadow(x + 72, 210, 60, 5)}${grand(x + 10, 154, 0.82)}${person(x + 134, 212, 1.05, on ? { top: '#e5b844', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-11 -29M6 -21.500L11 -29" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-11.500" cy="-30" r="2" fill="#f3cfae"/><circle cx="11.500" cy="-30" r="2" fill="#f3cfae"/>' } : { top: '#e5b844', bottom: '#4f6f8c', mouth: 'M-1.500 -27.200H1.500' })}<path d="M${x + 74} 122L${x + 92} 122L${x + 90} 142Z" fill="${WHITE}"/><circle cx="${x + 80}" cy="68" r="59" fill="${WHITE}"/><circle cx="${x + 80}" cy="68" r="55" fill="#8a6449"/>${on ? vib(x + 27, x + 133, 72, 22) : still(x + 26, x + 134, 72)}${damp(x + 100, on ? 48 : 72)}${line(`M${x + 100} ${on ? 24 : 48}V${on ? 19 : 22}`, '#cbd3d6', 2.2)}<g transform="translate(${x + 60} ${on ? 84 : 88}) scale(.75)">${headG}</g>`;
    add('piano-action-compare', '320 250', 'おとが ひびく と おとが とまる', `
      <rect width="160" height="250" fill="#f0d9a8"/><rect x="160" width="160" height="250" fill="#b9c7cf"/><rect y="194" width="320" height="56" fill="#b98a5e"/><rect y="190" width="320" height="5" fill="${WHITE}"/>
      ${p(0, 1)}${p(160, 0)}${split(222)}<rect y="220" width="320" height="30" fill="#7a5638"/>
      ${note(16, 146, '#c9634e')}${note(140, 146, '#c9634e')}${note(52, 40, '#f7dc7a')}
      ${T(80, 240, 'おとが ひびく', 14, '#fff')}${T(240, 240, 'おとが とまる', 14, '#fff')}`);
  }

  // ================= ざいりょう =================
  add('pia-m-string', '320 226', 'げんは はがね。ひくい おとの げんは まわりに どうの せんを まいた まきせん', `
    ${bg(226, '#d9b27a')}<path d="M0 12H320M0 40H320M0 96H320M0 124H320M0 176H320" stroke="#c99c62" stroke-width="1.500"/>
    <rect width="320" height="16" fill="#cfa24a"/><rect width="320" height="4" fill="#ecd08a"/><path d="M0 92H320V104H0Z" fill="#cfa24a"/><path d="M0 92H320V96H0Z" fill="#ecd08a"/><path d="M0 101H320V104H0Z" fill="#a87f32"/>
    ${[52, 60, 68].map(y => `<path d="M0 ${y + 5}H320" stroke="#2a2924" stroke-width="2.400" opacity=".16"/><path d="M0 ${y}H320" stroke="#8d9ca4" stroke-width="3"/><path d="M0 ${y - 0.7}H320" stroke="#eef3f3" stroke-width="1.200"/>`).join('')}
    <path d="M0 158H320" stroke="#2a2924" stroke-width="20" opacity=".16"/><path d="M0 146H320" stroke="#8d9ca4" stroke-width="9"/><path d="M0 143.500H320" stroke="#eef3f3" stroke-width="2.500"/>
    <path d="M92 146H320" stroke="#a8622f" stroke-width="22"/><path d="M92 140H320" stroke="#cf8347" stroke-width="10"/><path d="M92 138H320" stroke="#eeb27c" stroke-width="3"/><path d="${range(29).map(i => `M${92 + i * 8} 157q4 -11 3 -22`).join('')}" stroke="#7d4520" stroke-width="1.500" fill="none"/>
    ${line('M94 150Q86 160 74 154Q62 148 58 134Q56 124 44 126', '#cf8347', 5)}
    ${tag(160, 34, 'たかい・まんなか：はだかの せん', 160, 58, 12)}${tag(40, 178, 'はがね', 30, 147, 12)}${tag(200, 178, 'ひくい：どうを まいた まきせん', 200, 150, 12)}
    <rect y="196" width="320" height="30" fill="#7a5638"/>${cap(216, 'ひくい おとは どうを まく')}`);

  {
    const spr = (x, y, s, c = '#4c8469', d = '#3b6b55') => at(x, y, s, `<path d="M-4 -14H4V2H-4Z" fill="#8a6449"/>${[[0, 30, 44], [-26, 25, 40], [-52, 19, 36], [-76, 13, 32]].map(([o, w, h]) => `<path d="M0 ${o - h - 8}L${w} ${o - 10}Q${w / 2} ${o - 5} 0 ${o - 8}Q${-w / 2} ${o - 5} ${-w} ${o - 10}Z" fill="${c}"/><path d="M0 ${o - h - 8}L${w} ${o - 10}Q${w / 2} ${o - 5} 0 ${o - 8}Z" fill="${d}"/>`).join('')}`);
    add('pia-m-spruce', '320 236', 'きょうばんの きは スプルースなど エゾマツの なかま', `
      ${bg(236, '#cfe3ea')}<path d="M0 104L46 60L84 92L134 44L196 100L250 70L320 108V160H0Z" fill="#a9bfca"/><path d="M134 44L152 61L140 58L132 66L122 56ZM46 60L58 71L48 70L38 68Z" fill="${WHITE}"/><path d="M0 146Q90 116 200 140T320 134V236H0Z" fill="#9fbf8c"/><path d="M0 172Q120 150 320 172V236H0Z" fill="#86ab78"/>
      ${spr(66, 148, 0.55, '#6f9f86', '#5d8b74')}${spr(140, 146, 0.6, '#6f9f86', '#5d8b74')}${spr(180, 150, 0.5, '#6f9f86', '#5d8b74')}
      ${spr(40, 186, 1.05)}${spr(104, 190, 1.2)}
      ${shadow(252, 192, 62, 6)}${arrow(188, 142, 90, 26, '#c97f3e', 9)}
      <path d="${harp(208, 62, 0.98, 1)}" fill="#b98a52"/><path d="${harp(204, 60, 0.98, 1)}" fill="#ecca95"/><path d="M214 188V68M226 188V62M238 188V64M250 188V96M262 188V112M274 188V120M286 188V128" stroke="#d3aa70" stroke-width="1.500"/>
      ${tag(74, 26, 'スプルース', 98, 72, 13)}${tag(252, 34, 'きの きょうばん', 232, 84, 13)}
      <rect y="204" width="320" height="32" fill="#4c6b50"/>${cap(225, 'エゾマツの なかまの き')}`);
  }

  add('pia-m-filter', '320 246', 'きの きょうばんは ひくい おとを おおきく し、みみざわりな たかい おとを すいとる', `
    <rect width="170" height="246" fill="#8a6449"/><rect width="150" height="22" fill="#33383b"/><rect x="150" width="170" height="246" fill="#f0dcc0"/><rect x="150" y="194" width="170" height="52" fill="#c9a27c"/>
    ${line('M10 56V194', '#eef3f3', 2.8)}<g transform="translate(14 118) rotate(-90)">${headG}</g>${line('M53 118V196', '#e5c08c', 5)}${line('M14 100L22 92M14 136L22 144', '#f7dc7a', 2.6)}
    <path d="M138 22L176 14V204L138 212Z" fill="#c39a64"/><path d="M138 22L166 16V206L138 212Z" fill="#ecca95"/><path d="M145 21V210M152 19V209M159 18V207" stroke="#d3aa70" stroke-width="1.400"/>
    ${line('M24 72Q38 56 52 72T80 72T108 72T134 72', '#8fc0dc', 4)}${line('M184 74Q202 30 220 74T256 74T292 74', '#4f7fa8', 7)}
    <path d="M301 60L316 73L300 84Z" fill="#4f7fa8"/>
    ${line('M70 152L74 144L78 160L82 142L86 162L90 144L94 160L98 142L102 162L106 144L110 160L114 142L118 162L122 146L126 158L130 150L136 152', '#e0705a', 2.6)}
    ${line('M144 152l3 -4l3 7l3 -5l3 3', '#c9634e', 1.8)}
    ${shadow(280, 211, 18, 4)}${person(280, 212, 1.35, { top: '#5f9f7f', bottom: '#5a5f70', long: true })}
    ${tag(82, 40, 'ひくい おと', 80, 70, 12)}${tag(238, 114, 'おおきく ひびく', null, null, 12)}${tag(94, 184, 'たかい ざわざわ', 98, 158, 12)}${tag(208, 148, 'すいとる', 157, 152, 12)}${tag(212, 20, 'きょうばん', 166, 34, 12)}
    <rect y="218" width="320" height="28" fill="#7a5638"/>${cap(237, 'ひびかせ、ひびかせない いた')}`);

  {
    const O = 'M10 196V122C10 98 30 92 62 84C96 76 108 66 134 50C160 34 190 30 228 30H262Q290 30 290 58V196Z';
    add('pia-m-ribs', '320 246', 'きょうばんの うらには「きょうぼう」と いう ほそい きを もくめと ちょっかくに はる', `
      ${bg(246, '#a9b8ae')}<rect y="168" width="320" height="78" fill="#a08a72"/><path d="M0 168H320" stroke="#c4b594" stroke-width="4"/>
      <path d="M24 44V8H96V44Z" fill="#dcebee"/><path d="M60 8V44M24 26H96" stroke="${WHITE}" stroke-width="3"/>
      <clipPath id="pia-m-ribs-c"><path d="${O}"/></clipPath>
      <path d="M44 190L34 214H42L54 190ZM248 190L258 214H266L258 190Z" fill="#6f4e37"/>
      <path d="${O}" transform="translate(5 6)" fill="#2a2924" opacity=".2"/><path d="${O}" transform="translate(2 3)" fill="#a97a45"/><path d="${O}" fill="#ecca95"/>
      <g clip-path="url(#pia-m-ribs-c)"><path d="${range(20).map(i => `M${-170 + i * 26} 220l200 -200`).join('')}" stroke="#d0a469" stroke-width="1.700"/>
      ${[-70, -20, 30, 80, 130, 180, 230].map(x => `<path d="M${x} 20l190 190" stroke="#2a2924" stroke-width="11" opacity=".15" transform="translate(-1 5)"/><path d="M${x} 20l190 190" stroke="#8a5d38" stroke-width="10"/><path d="M${x + 1.5} 18.500l190 190" stroke="#b98457" stroke-width="5"/>`).join('')}</g>
      ${tag(258, 16, 'きょうぼう', 216, 56, 13)}${tag(156, 24, 'もくめ', 176, 50, 13)}${tag(62, 66, 'きょうばんの うら', 88, 90, 12)}
      <rect y="206" width="320" height="40" fill="#5d4a3a"/>${T(160, 222, 'もくめと ちょっかくに きょうぼう', 13, '#fff')}${T(160, 239, 'うらに ほそい きを はる', 12, '#f0dcc0')}`);
  }

  add('pia-m-cast', '320 256', 'とかした てつを すなの かたに ながしこみ、ひやして かためる。おもさ 100〜150キロ', `
    ${bg(256, '#6d5a50')}<rect y="150" width="320" height="106" fill="#8f7a66"/><path d="M0 0H320V18H0Z" fill="#4a3f3a"/><path d="M20 18h10v132h-10zM290 18h10v132h-10z" fill="#5a4a42"/><ellipse cx="90" cy="120" rx="110" ry="90" fill="#f0a24a" opacity=".22"/>
    ${line('M66 18V36M66 36L44 52M66 36L90 52', '#a9b9c0', 3)}
    <path d="M34 50H98L90 88Q66 98 44 88Z" transform="rotate(20 66 66)" fill="#5d6c75"/><path d="M70 50H98L90 88Q80 94 70 94Z" transform="rotate(20 66 66)" fill="#3f4a50"/><ellipse cx="66" cy="50" rx="32" ry="7" transform="rotate(20 66 66)" fill="#f7b84e"/>
    <path d="M10 134H172L190 206H-8Z" fill="#d8bd8a"/><path d="M-8 206H190V226H-8Z" fill="#a98a5c"/><path d="M10 134H172L174 141H8Z" fill="#8a6449"/>
    <path d="M24 196L34 158Q38 148 56 148H78Q92 150 96 158Q104 166 128 170Q152 176 156 196Z" fill="#b9966a"/><path d="M28 196L37 160Q41 152 56 152H76Q88 153 92 160Q100 170 126 174Q148 179 151 196Z" fill="#f0843a"/><path d="M46 188L52 162Q55 158 62 159L64 188ZM74 188L76 162Q82 162 86 166L92 188ZM102 188L100 176L124 179L130 188Z" fill="#d8bd8a"/><path d="M34 192H146" stroke="#fbd56a" stroke-width="3"/><ellipse cx="113" cy="172" rx="11" ry="3.500" fill="#fbd56a"/>
    ${line('M101 64Q114 78 113 170', '#f0843a', 9)}${line('M101 64Q113 78 112.500 170', '#fbd56a', 4)}
    ${shadow(256, 212, 54, 6)}${frame(206, 74, 1.03, '#76655a')}${arrow(202, 116, 90, 24, '#f0b27a', 8)}
    ${tag(152, 36, 'とかした てつ', 108, 82, 12)}${tag(80, 217, 'すなの かた', 40, 203, 12)}${tag(170, 90, 'ひやす', null, null, 12)}${tag(249, 60, '100〜150キロ', null, null, 13)}
    <rect y="228" width="320" height="28" fill="#4a3f3a"/>${cap(247, 'すなの かたで いものに')}`);

  {
    const wheel = (x, y) => `<circle cx="${x}" cy="${y}" r="25" fill="#33383b"/><circle cx="${x}" cy="${y}" r="18" fill="#a9b9c0"/><circle cx="${x}" cy="${y}" r="15.500" fill="#d5dadb"/><path d="M${x - 15} ${y}H${x + 15}M${x} ${y - 15}V${y + 15}M${x - 11} ${y - 11}L${x + 11} ${y + 11}M${x + 11} ${y - 11}L${x - 11} ${y + 11}" stroke="#7f8f97" stroke-width="1.500"/><circle cx="${x}" cy="${y}" r="5" fill="#5d6c75"/>`;
    add('pia-m-engine', '320 246', 'フレームには かたさと ほどよい やわらかさが いる。オートバイの エンジンの いものと おなじ くみあわせに なった', `
      ${bg(246, '#c5d0cc')}<path d="M0 30H320M0 76H320M0 122H320M60 0V30M200 0V30M20 30V76M160 30V76M290 30V76M90 76V122M230 76V122" stroke="#b3c0bb" stroke-width="2"/><rect y="168" width="320" height="78" fill="#9a938a"/><rect y="166" width="320" height="4" fill="#7f8a86"/>
      ${shadow(66, 196, 56, 6)}${frame(12, 48, 1.12, '#aebbb6')}
      ${shadow(236, 199, 76, 6)}${wheel(186, 172)}${wheel(288, 172)}
      ${line('M186 172L222 160L250 172L288 172M222 160L214 118M288 172L268 104L262 92', '#5d6c75', 5)}${line('M262 92L250 86', '#33383b', 5)}<circle cx="273" cy="108" r="7" fill="#f7e8c4"/>
      <path d="M212 114Q222 98 246 100Q264 102 264 114Q256 124 232 124Z" fill="#c9634e"/><path d="M212 114Q236 122 264 113Q256 124 232 124Z" fill="#a94a38"/><path d="M172 110Q190 104 214 114L212 124Q190 124 174 118Z" fill="#33383b"/><path d="M166 146Q172 132 194 140" stroke="#c9634e" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M216 160Q216 152 226 152H254Q262 154 260 166Q256 180 240 180H226Q216 176 216 160Z" fill="#7f8f97"/><circle cx="234" cy="167" r="8" fill="#a9b9c0"/><path d="M228 126H252V154H228Z" fill="#b7c3c8"/><path d="M224 129H256M224 135H256M224 141H256M224 147H256" stroke="#5d6c75" stroke-width="3"/>${line('M254 152Q268 184 226 187H180', '#b7c3c8', 5)}
      ${tag(66, 24, 'ピアノの フレーム', 40, 56, 12)}${tag(236, 56, 'エンジン', 240, 138, 13)}<g class="lb"><rect x="131" y="82" width="34" height="26" rx="13" fill="#4f7fa8"/>${T(148, 101, '＝', 16, '#fff')}</g>${tag(238, 24, 'おなじ くみあわせ', null, null, 12)}
      <rect y="210" width="320" height="36" fill="#5a5650"/>${cap(233, 'そとは かたく、なかは すこし やわらかく', '#fff', 13)}`);
  }

  {
    const h = (x, s) => `${at(x, 176 - 50 * s, s, `${headG}<path d="M-1 42h4v8h-4z" fill="#cfa577"/>`)}`;
    add('pia-m-hammer', '320 246', 'ハンマーの あたまは ひつじの け 100％の フェルトを きって、きの しんを つつんで つくる。たかい おとほど ちいさい', `
      ${bg(246, '#cfdcc8')}<rect x="18" y="14" width="104" height="74" rx="4" fill="${WHITE}"/><rect x="23" y="19" width="94" height="64" fill="#b9dcea"/><path d="M23 60Q60 46 117 58V83H23Z" fill="#8cb99b"/>
      ${at(74, 58, 1.9, `<path d="M-7 4v8M-3 5v8M5 5v8M9 4v8" stroke="#4a4f52" stroke-width="2.200"/><path d="M-10 4C-16 2 -14 -6 -9 -6C-7 -12 1 -12 3 -8C9 -12 15 -6 12 -2C16 4 10 8 6 6C2 9 -6 9 -10 4Z" fill="${WHITE}"/><path d="M-10 4C-4 5 4 4 12 -2C16 4 10 8 6 6C2 9 -6 9 -10 4Z" fill="#e2ddcf"/><ellipse cx="-13" cy="-3" rx="4.500" ry="5.500" fill="#4a4f52"/><circle cx="-14.500" cy="-4" r=".8" fill="${WHITE}"/><path d="M-16 -8Q-12 -12 -8 -8Q-10 -5 -14 -6Z" fill="${WHITE}"/>`)}
      <rect y="150" width="320" height="96" fill="#b98a5e"/><rect y="150" width="320" height="5" fill="#d9b083"/>
      <path d="M12 188L34 158H112L104 188Z" fill="#f6f2e7"/><path d="M12 188H104V196H12Z" fill="#d9d4c6"/><path d="M104 188L112 158V166L104 196Z" fill="#c4beae"/><path d="M34 188L56 158M58 188L56 158M58 188L80 158M82 188L80 158" stroke="#a9a496" stroke-width="1.600" stroke-dasharray="4 3"/>
      ${arrow(148, 170, 90, 24, '#7a4528', 8)}
      ${shadow(236, 178, 78, 5)}${h(176, 1.75)}${h(220, 1.45)}${h(258, 1.15)}${h(290, 0.88)}
      ${tag(70, 106, 'ひつじの け 100％', 64, 172, 12)}${tag(172, 62, 'きの しん', 177, 132, 12)}${tag(236, 196, 'たかい おとほど ちいさい', null, null, 12)}${tag(258, 36, 'フェルト', 222, 114, 12)}
      <rect y="212" width="320" height="34" fill="#7a5638"/>${cap(234, 'フェルトで きの しんを つつむ')}`);
  }

  add('pia-m-keys', '320 246', 'けんばんも エゾマツや スプルースの き。しろい ひょうめんには じんこうぞうげや アクリルを はる', `
    ${bg(246, '#a9bcb4')}<path d="M0 34H320" stroke="#8a6449" stroke-width="7"/><path d="M36 38h6v34h-6z" fill="#b0835a"/><path d="M30 68h18v18H30z" fill="#5d6c75"/><path d="M70 38h5v22h-5z" fill="#c9634e"/><path d="M71 60h3v30h-3z" fill="#cbd3d6"/>
    <rect y="96" width="320" height="150" fill="#b98a5e"/><rect y="96" width="320" height="5" fill="#d9b083"/><path d="M0 130H320M0 176H320" stroke="#a97a50" stroke-width="1.500"/>
    <path d="M22 158L300 116L306 134L30 182Z" fill="#2a2924" opacity=".2"/>
    <path d="M16 142L288 92L304 100L34 152Z" fill="#f0d3a0"/><path d="M34 152L304 100V116L34 174Z" fill="#d3a86c"/><path d="M16 142L34 152V174L16 163Z" fill="#b98a52"/><path d="M60 153L296 107M110 151L300 113" stroke="#bd9058" stroke-width="1.400"/>
    <path d="M16 140L110 122.500L128 132L34 150Z" fill="#c39a64"/>
    <path d="M14 126L108 102L128 111L34 136Z" fill="${WHITE}"/><path d="M34 136L128 111V115L34 140Z" fill="#c9c4b6"/><path d="M14 126L34 136V140L14 130Z" fill="#e2ddcf"/>${arrow(76, 146, 180, 12, '#c9634e', 6)}
    ${shadow(226, 188, 46, 5)}<path d="M178 172L264 164V172L222 184L178 180Z" fill="#cfa577"/><path d="M178 177L222 180L264 169V172L222 184L178 180Z" fill="#a98050"/><circle cx="260" cy="168" r="4" fill="#cbd3d6"/><path d="M184 174L181 152H189L193 174Z" fill="#e5c08c"/>
    <path d="M200 150H298V157H200ZM206 157h8v18l-8 -6zM228 157h8v12l-8 6z" fill="#8d9ca4"/><path d="M200 150H298V152.500H200Z" fill="#cbd3d6"/><path d="M242 157v-3M250 157v-4M258 157v-3M266 157v-4M274 157v-3M282 157v-4M290 157v-3" stroke="#3f4a50" stroke-width="1.200"/>
    ${tag(86, 66, 'しろい おもて', 84, 114, 13)}${tag(230, 66, 'エゾマツや スプルースの き', 214, 114, 12)}${tag(196, 202, 'ぶひんは 100ぶんの 5ミリの こまかさ', null, null, 11.5)}
    <rect y="216" width="320" height="30" fill="#7a5638"/>${cap(236, 'けんばんも き で できて いる')}`);

  {
    const R = 'M22 176V92C22 44 34 34 62 34C104 34 112 60 124 82C140 108 188 98 200 134V176';
    const cl = (x, y, r) => at(x, y, 1, `<path d="M-15 -5H15V5H-15Z" fill="#4f7fa8"/><path d="M-15 -5H15V-2H-15Z" fill="#8fb6d3"/><path d="M-22 -8H-14V8H-22Z" fill="#3a5f7f"/><path d="M12 -7H18V7H12Z" fill="#3a5f7f"/>`, r);
    add('pia-m-rim', '320 246', 'グランドの まがった そとがわは、そとが マホガニー、うちがわは 6〜10まいの いたを はりあわせ、かたに いれて まげる', `
      ${bg(246, '#c4b7a4')}<path d="M0 48H320M0 98H320M0 148H320M0 198H320" stroke="#b5a690" stroke-width="2"/>
      <path d="${R}Z" transform="translate(6 8)" fill="#2a2924" stroke="#2a2924" stroke-width="16" opacity=".18"/>
      <path d="${R}Z" fill="#7f8f97"/><path d="M34 176V96C34 54 44 46 62 46C94 46 100 66 112 88C132 118 178 112 188 138V176Z" fill="#a9b9c0"/>
      <path d="${R}" fill="none" stroke="#e5c08c" stroke-width="17"/><path d="${R}" fill="none" stroke="#c39a64" stroke-width="11"/><path d="${R}" fill="none" stroke="#efd3a4" stroke-width="8"/><path d="${R}" fill="none" stroke="#c39a64" stroke-width="4"/><path d="${R}" fill="none" stroke="#efd3a4" stroke-width="1.600"/>
      <path d="M13 176V92C13 34 28 25 62 25C110 25 120 54 132 77C146 100 196 88 209 133V176" fill="none" stroke="#8a4530" stroke-width="5"/>
      ${cl(14, 128, 0)}${cl(62, 26, 90)}${cl(125, 68, 151)}${cl(208, 168, 180)}
      <path d="M190 126L212 92" stroke="${INK}" stroke-width="1.300"/><circle cx="254" cy="76" r="54" fill="${WHITE}"/><clipPath id="pia-m-rim-c"><circle cx="254" cy="76" r="50"/></clipPath><g clip-path="url(#pia-m-rim-c)"><rect x="200" y="22" width="110" height="110" fill="#a9b9c0"/>${range(8).map(i => `<rect x="${213 + i * 8}" y="22" width="8.200" height="110" fill="${i % 2 ? '#d3a86c' : '#f0d3a0'}"/>`).join('')}<rect x="277" y="22" width="13" height="110" fill="#8a4530"/><rect x="277" y="22" width="4" height="110" fill="#a9604a"/><rect x="290" y="22" width="20" height="110" fill="#c4b7a4"/></g>
      ${tag(100, 152, 'かた', 84, 116, 13)}${tag(238, 144, '6〜10まい', 238, 96, 13)}${tag(252, 14, 'そとは マホガニー', 284, 56, 12)}
      <rect y="194" width="320" height="52" fill="#7a5638"/>${cap(215, 'はりあわせて、かたに いれて まげる', '#fff', 13)}${cap(235, 'いたを まげて そとがわに', '#f0dcc0', 13)}`);
  }

  {
    // けんばんが ひだり、ひくい おとが うえ。ふたは うえに ひらく
    const P = 'M56 58H262Q300 58 300 88C300 122 270 124 238 128C206 132 206 176 160 178H56Z';
    const xs = [286, 284, 280, 272, 256, 236, 222, 212, 206, 200, 194, 186, 176, 166];
    const back = (x, y, s, c, h, long) => at(x, y, s, `<path d="M-15 34Q-15 14 0 14T15 34V46H-15Z" fill="${c}"/>${long ? `<path d="M-12 0H12L13 22H-13Z" fill="${h}"/>` : ''}<circle r="12.500" fill="${h}"/><circle cx="-12" cy="3" r="2.600" fill="#f3cfae"/><circle cx="12" cy="3" r="2.600" fill="#f3cfae"/>`);
    add('pia-m-look', '320 266', 'ふたを あけて もらい、きんいろの フレーム、きの きょうばん、しろい ハンマーを みわける', `
      ${bg(266, '#dcc7a6')}<path d="M0 30H320M0 80H320M0 130H320M0 180H320M0 230H320" stroke="#ccb48f" stroke-width="2"/>
      <path d="${P}" transform="translate(6 9)" fill="#2a2924" opacity=".2"/>
      <path d="M34 48L52 6H286Q306 8 304 48Z" fill="#33383b"/><path d="M42 48L58 12H282Q298 14 296 48Z" fill="#4a5157"/>
      <path d="M18 48H266Q310 48 310 88C310 132 276 134 242 138C216 142 214 188 164 188H18Z" fill="#33383b"/><path d="M18 48H266Q310 48 310 88L306 88Q306 52 266 52H18Z" fill="#5d6c75"/>
      <path d="${P}" fill="#dcae72"/><path d="M70 72H292M70 88H298M70 104H296M70 120H270M70 136H212M70 152H204M70 168H190" stroke="#c99659" stroke-width="1.300"/>
      <path d="${P}" fill="none" stroke="#d9b24f" stroke-width="11"/><path d="M84 58V178" stroke="#d9b24f" stroke-width="7"/>${line('M88 104L284 72M88 142L236 128', '#d9b24f', 7)}${line('M62 55H262Q292 56 296 74', '#f3dfa9', 2)}
      ${xs.map((x, i) => `<path d="M62 ${67 + i * 8}H${x}" stroke="${i < 4 ? '#b5673a' : '#f7f4ea'}" stroke-width="${i < 4 ? 2.800 : 1.500}"/>`).join('')}
      ${xs.map((x, i) => `<rect x="${68}" y="${63.800 + i * 8}" width="13" height="6.400" rx="3" fill="${WHITE}"/><rect x="77" y="${63.800 + i * 8}" width="4" height="6.400" rx="2" fill="#d9d4c6"/>`).join('')}
      <rect x="24" y="56" width="26" height="124" fill="${WHITE}"/><path d="${range(14).map(i => `M24 ${64.860 + i * 8.857}h26`).join('')}" stroke="#b9b3a4" stroke-width="1"/>${range(13).filter(i => ![2, 6].includes(i % 7)).map(i => `<rect x="34" y="${(62.400 + i * 8.857).toFixed(1)}" width="16" height="5" fill="#2a2a2e"/>`).join('')}
      ${back(232, 190, 1.35, '#4f6f8c', '#4a3a30')}${back(276, 200, 1.05, '#e5b844', '#6b4a35', 1)}
      ${tag(188, 24, 'きんいろの フレーム', 196, 57, 12)}${tag(118, 206, 'きの きょうばん', 150, 157, 12)}${tag(59, 24, 'しろい ハンマー', 74, 75, 12)}
      <rect y="232" width="320" height="34" fill="#7a5638"/>${cap(254, '3つの ざいりょうを みつけよう')}`);
  }

  // ================= けんばんの かず =================
  {
    const U = 2.15, rows = [['1720ねん', 54, 0, '#b0835a', '#8a6449'], ['そのあと', 61, 5, '#a9704a', '#7f4f33'], ['1800ねん〜', 82, 5, '#8f3f33', '#6f2d25'], ['いま', 88, 9, '#33383b', '#23272a']];
    add('pia-k-grow', '320 256', 'けんばんの かずは 54 から 61、82、そして 88 へ ふえた', `
      ${bg(256, '#dfe3d3')}${rows.map(([l, n, st, c, d], i) => { const y = 14 + i * 52, w = n * U; return `<rect y="${y + 38}" width="320" height="6" fill="#c9a27c"/><rect y="${y + 44}" width="320" height="4" fill="#a98a63"/><rect x="78" y="${y + 4}" width="${w + 8}" height="34" rx="2" fill="${c}"/><rect x="78" y="${y + 33}" width="${w + 8}" height="5" fill="${d}"/><rect x="78" y="${y + 4}" width="${w + 8}" height="3" fill="${WHITE}" opacity=".25"/>${strip(82, y + 12, n, st, U, 21)}${T(39, y + 26, l, i === 2 ? 12.5 : 13)}${T(w + 104, y + 28, n, 18, i === 3 ? '#c9634e' : '#3a3833', 'middle', 700)}`; }).join('')}
      <rect y="222" width="320" height="34" fill="#7a5638"/>${cap(244, 'すこしずつ ふえた')}`);
  }

  {
    const slow = 'M22 82Q52 40 81 82T140 82'; let fast = 'M179 82'; for (let i = 1; i <= 33; i++) fast += `L${(179 + i * 3.6).toFixed(1)} ${i % 2 ? 66 : 98}`;
    add('pia-k-range', '320 240', 'いちばん ひくい ラは 1びょうに 27.5かい、いちばん たかい ドは 4186かい ふるえる', `
      ${bg(240, '#8f3f33')}<rect y="0" width="320" height="8" fill="#b8604a"/><rect x="8" y="42" width="146" height="66" rx="8" fill="#6f2d25"/><rect x="166" y="42" width="146" height="66" rx="8" fill="#6f2d25"/>
      ${line(slow, '#8fc0dc', 5)}${line(fast, '#f7dc7a', 1.8)}
      <rect y="124" width="320" height="6" fill="#c9634e"/><rect y="130" width="320" height="78" fill="#6f2d25"/>${strip(8, 134, 88, 9, 3.4545, 62)}
      <rect x="8" y="134" width="5.182" height="62" fill="#8fc0dc"/><rect x="${(8 + 87 * 3.4545).toFixed(1)}" y="134" width="3.500" height="62" fill="#e8b63a"/>
      <rect y="200" width="320" height="40" fill="#5f261f"/><rect y="200" width="320" height="4" fill="#b8604a"/>
      ${tag(74, 120, 'ひくい ラ', 10.6, 176, 13)}${tag(246, 120, 'たかい ド', 310, 176, 13)}
      ${T(160, 25, '1びょうに ふるえる かず', 14, '#fff')}
      ${tag(81, 46, '27.5かい', null, null, 13)}${tag(239, 46, '4186かい', null, null, 13)}
      ${cap(226, '88の けんばんの はしと はし', '#fff', 13)}`);
  }

  add('pia-k-ear', '320 246', 'ひとの みみが おとの たかさを ききわけられるのは 4000ヘルツ くらいまで。それより たかいと ざわざわした おとに きこえる', `
    ${bg(246, '#d3e2df')}<rect x="226" width="94" height="246" fill="#c5bfb8"/>
    <path d="M0 210V168Q26 168 40 178Q62 186 66 210Z" fill="#e5b844"/><path d="M14 134H46V172Q30 184 14 172Z" fill="#e8b993"/><path d="M0 48Q40 34 66 60Q82 80 78 100L88 118Q88 123 80 124Q82 146 66 150Q50 154 30 150L0 154Z" fill="#f3cfae"/><path d="M0 34Q44 22 72 52Q82 64 78 78Q60 80 48 66Q46 90 38 92V118Q24 140 0 140Z" fill="#6b4a35"/><circle cx="67" cy="96" r="3" fill="${INK}"/><path d="M68 134Q74 134 78 130" stroke="${INK}" stroke-width="1.800" fill="none" stroke-linecap="round"/><circle cx="60" cy="118" r="7" fill="#e3aab2" opacity=".7"/>
    <path d="M24 116Q12 82 34 82Q52 84 48 104Q44 112 40 122Q32 134 25 126Z" fill="#f3cfae"/><path d="M29 98Q32 88 40 94Q44 102 36 110Q32 116 34 121" stroke="#d9a27d" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    ${[[108, 142], [136, 124], [164, 106], [192, 88]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="6.500" transform="rotate(-18 ${x} ${y})" fill="${['#4f7fa8', '#3f8a7a', '#5f9f7f', '#c97f3e'][i]}"/>${line(`M${x + 8} ${y - 2}V${y - 32}Q${x + 10} ${y - 22} ${x + 19} ${y - 18}`, ['#4f7fa8', '#3f8a7a', '#5f9f7f', '#c97f3e'][i], 3)}`).join('')}
    ${[[62, 0], [84, 5], [106, -3], [128, 4]].map(([y, d]) => line(`M240 ${y}${range(9).map(i => `l${7} ${(i % 2 ? 1 : -1) * (9 + ((i * 5 + d) % 7))}`).join('')}`, '#a9604a', 2.4)).join('')}
    <path d="M226 40V178" stroke="#c9634e" stroke-width="2.600" stroke-dasharray="5 4"/>
    <rect x="96" y="160" width="130" height="16" fill="#3f8a7a"/><path d="M226 160H300V153L316 168L300 183V176H226Z" fill="#a39a90"/>
    ${tag(158, 32, 'たかさが わかる', null, null, 13)}${tag(272, 32, 'ざわざわ', null, null, 13)}${tag(212, 194, '4000ヘルツ', 226, 170, 13)}${T(114, 199, 'ひくい', 12)}${T(296, 199, 'たかい', 12)}
    <rect y="210" width="320" height="36" fill="#4f6b66"/>${cap(233, 'みみの げんかい')}`);
})();
