// 場面の図 まちのなか その10（しんごうの ひかり・れきし・ことば）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const car = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-30 -6V-13Q-30 -18 -24 -19L-18 -20L-11 -30Q-9 -33 -5 -33H6Q9 -33 11 -30L18 -20L25 -18Q31 -17 31 -11V-6Z" fill="${c}"/><path d="M-30 -11H31V-6H-30Z" fill="${d}"/><path d="M-13 -20L-8 -28.500H-1V-20ZM2 -20V-28.500H7L13 -20Z" fill="#dcebee"/><path d="M27 -16h4v4h-4z" fill="#f2cf6b"/><circle cx="-17" cy="-6" r="6.500" fill="${INK}"/><circle cx="18" cy="-6" r="6.500" fill="${INK}"/><circle cx="-17" cy="-6" r="2.800" fill="#b7bdbf"/><circle cx="18" cy="-6" r="2.800" fill="#b7bdbf"/></g>`;
  const carF = (x, y, s, c, d, back = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${c}"/><path d="M-21 -9H21V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${d}"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/>${back ? `<rect x="-19" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/><rect x="12" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/>` : `<circle cx="-15" cy="-14.500" r="3.400" fill="#fbeeb4"/><circle cx="15" cy="-14.500" r="3.400" fill="#fbeeb4"/><rect x="-8" y="-16" width="16" height="3" rx="1.500" fill="${d}"/>`}<rect x="-5.500" y="-9" width="11" height="4" rx="1" fill="${WHITE}"/></g>`;
  const LC = { r: ['#d9503f', '#f3a295', '#7a4a42'], y: ['#e5b844', '#f8e3a0', '#85724a'], g: ['#25a58c', '#a5ebd9', '#3f6b62'] };
  const n1 = v => +v.toFixed(1);
  const lamp = (x, y, r, c, on, halo = on) => `${halo ? `<circle cx="${x}" cy="${y}" r="${n1(r * 1.9)}" fill="${LC[c][0]}" opacity=".25"/>` : ''}<circle cx="${x}" cy="${y}" r="${r}" fill="${LC[c][on ? 0 : 2]}"/>${on ? `<circle cx="${n1(x - r * 0.28)}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.42)}" fill="${LC[c][1]}"/>` : ''}<path d="M${n1(x - r * 1.05)} ${n1(y - r * 0.3)}a${n1(r * 1.09)} ${n1(r * 1.09)} 0 0 1 ${n1(r * 2.1)} 0" stroke="#36424a" stroke-width="${n1(r * 0.3)}" fill="none" stroke-linecap="round"/>`;
  const hsig = (x, y, s, on) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-52" y="-19" width="104" height="38" rx="18" fill="#48555c"/><rect x="-52" y="-19" width="104" height="33" rx="16.500" fill="#5d6c75"/>${['g', 'y', 'r'].map((c, i) => lamp(i * 31 - 31, 0, 12, c, c === on)).join('')}</g>`;
  const vsig = (x, y, s, on) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-19" y="-52" width="38" height="104" rx="18" fill="#48555c"/><rect x="-19" y="-52" width="33" height="104" rx="16.500" fill="#5d6c75"/>${['r', 'y', 'g'].map((c, i) => lamp(0, i * 31 - 31, 12, c, c === on)).join('')}</g>`;
  const town = (y, c, l) => `<path d="M0 ${y}${l.map(([x, h]) => `V${y - h}H${x}`).join('')}V${y}Z" fill="${c}"/>`;
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const pole = (x, y, h, w = 7) => `<path d="M${x - w / 2} ${y - h}h${w}v${h}h${-w}z" fill="#8d9ca4"/><path d="M${n1(x + w * 0.1)} ${y - h}h${n1(w * 0.4)}v${h}h${n1(-w * 0.4)}z" fill="#74848c"/>`;
  const bar = (x1, x2, y, w = 6) => `<path d="M${x1} ${y}H${x2}" stroke="#8d9ca4" stroke-width="${w}" stroke-linecap="round"/>`;
  const SKY = '#dcebee', FAR = '#c3d8de', WALK = '#e0d3ba', CURB = '#b7ab94', ROAD = '#6f7b82', GRASS = '#b9c9a8';
  const RED = ['#c9634e', '#a84c39'], BLUE = ['#6a98bd', '#4f7fa8'], GREEN = ['#5f9f7f', '#46806a'], YEL = ['#e5b844', '#c4972c'];
  // エルイーディーの つぶ
  const leds = (x, y, r, st, w, c) => { let p = ''; const k = Math.ceil(r / st); for (let j = -k; j <= k; j++) for (let i = -k; i <= k; i++) { const a = (i + (j & 1 ? 0.5 : 0)) * st, b = j * st * 0.87; if (Math.hypot(a, b) < r - w * 0.4) p += `M${n1(x + a)} ${n1(y + b)}h0`; } return `<path d="${p}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
  // 大きな まるい 灯の わくと ひさし
  const rim = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 9}" fill="#48555c"/><circle cx="${x - 1}" cy="${y - 1.5}" r="${r + 7}" fill="#5d6c75"/>`;
  const hood = (x, y, r) => `<path d="M${n1(x - r * 1.12)} ${n1(y - r * 0.2)}A${n1(r * 1.14)} ${n1(r * 1.14)} 0 0 1 ${n1(x + r * 1.12)} ${n1(y - r * 0.2)}Q${n1(x + r * 0.8)} ${n1(y - r * 0.86)} ${x} ${n1(y - r * 0.9)}T${n1(x - r * 1.12)} ${n1(y - r * 0.2)}Z" fill="#36424a"/>`;
  // ひとの うで（正面の person 用）
  const arms = (c, skin, ...l) => l.map(a => { const e = a[a.length - 1]; return `<path d="${pl(a)}" stroke="${c}" stroke-width="3.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.100" fill="${skin}"/>`; }).join('');
  const DOWN = [[-6, -21], [-8.6, -13]], DOWNR = [[6, -21], [8.6, -13]];
  // けいさつかん。uk は たかい ヘルメット、jp は ひらたい ぼうし
  const cop = (x, y, s, l, r, jp = false) => `${shadow(x, y, 11 * s, 2.4 * s)}${person(x, y, s, { top: '#3f5a7c', bottom: '#34435a', arm: arms('#3f5a7c', WHITE, l, r) })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -23V-13M-7 -15.500H7" stroke="#e5b844" stroke-width="1.300" stroke-dasharray="1.300 1.600"/>${jp ? `<path d="M-10 -39Q-10 -45 0 -45T10 -39L8.500 -35H-8.500Z" fill="#34435a"/><path d="M-8.500 -37.500H8.500V-34.500H-8.500Z" fill="#c9634e"/><path d="M-8 -34.500H8Q5 -31.500 0 -31.500T-8 -34.500Z" fill="#23303c"/>` : `<path d="M-9 -35Q-9 -49 0 -49T9 -35Z" fill="#34435a"/><path d="M-9 -35Q-9 -49 0 -49Q-5 -46 -4 -35Z" fill="#4f6a8c"/><path d="M-11 -34.500Q0 -38 11 -34.500" stroke="#23303c" stroke-width="2.600" stroke-linecap="round" fill="none"/>`}<circle cy="-40" r="1.700" fill="#e5b844"/></g>`;
  // スカートの ひと・ぼうしの ひと（むかしの ロンドン）
  const lady = (x, y, s, c, d) => `${shadow(x, y, 12 * s, 2.4 * s)}${person(x, y, s, { top: c, long: true, hair: '#7a4f35' })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 -15H6Q11 -8 12 0H-12Q-11 -8 -6 -15Z" fill="${c}"/><path d="M2 -15H6Q11 -8 12 0H5Z" fill="${d}"/><path d="M-11 -36Q0 -41 11 -36Q8 -44 0 -44T-11 -36Z" fill="${d}"/></g>`;
  const gent = (x, y, s, c) => `${shadow(x, y, 10 * s, 2.2 * s)}${person(x, y, s, { top: c, bottom: '#5a5f70' })}<path transform="translate(${x} ${y}) scale(${s})" d="M-11 -36.500H11V-34.500H-11ZM-7 -49H7L7.500 -36H-7.500Z" fill="#4a4240"/>`;
  // うま（右むき）と ばしゃ。(x, y) は 地面
  const horse = c => `<path d="M10 -26L12 -14L10 -1M-13 -28L-10 -14L-13 -1" stroke="${c[1]}" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M-21 -38Q-30 -36 -28 -18Q-22 -24 -19 -34Z" fill="${c[2]}"/><path d="M-22 -34Q-23 -43 -13 -43L6 -42Q13 -45 17 -54L22 -63L25 -68L28 -62L38 -51Q40 -46 35 -45L27 -49Q26 -40 20 -32Q16 -25 6 -25H-10Q-20 -24 -22 -34Z" fill="${c[0]}"/><path d="M-21 -32Q0 -26 22 -36Q17 -25 6 -25H-10Q-19 -24 -21 -32Z" fill="${c[1]}" opacity=".6"/><path d="M16 -30L18 -14L16 -1M-18 -32L-20 -15L-18 -1" stroke="${c[0]}" stroke-width="4.600" fill="none" stroke-linejoin="round"/><path d="M8 -42Q15 -50 21 -65L16 -61Q12 -52 5 -46Z" fill="${c[2]}"/><circle cx="28" cy="-56" r="1.200" fill="${INK}"/>`;
  const BAY = ['#a97b55', '#8a6449', '#4a3a30'], GREY = ['#c3c0ba', '#9d9a94', '#74706a'];
  const wheel = (x, r) => `<circle cx="${x}" cy="${-r}" r="${r - 1.2}" fill="none" stroke="#4a3a30" stroke-width="2.600"/><path d="M${x - r + 2} ${-r}h${2 * r - 4}M${x} ${-2 * r + 2}v${2 * r - 4}M${n1(x - r * 0.6)} ${n1(-r * 1.6)}l${n1(r * 1.2)} ${n1(r * 1.2)}M${n1(x + r * 0.6)} ${n1(-r * 1.6)}l${n1(-r * 1.2)} ${n1(r * 1.2)}" stroke="#4a3a30" stroke-width="1.300"/><circle cx="${x}" cy="${-r}" r="2.400" fill="#e5b844"/>`;
  const coach = (x, y, s, c, h = BAY, flip = 1) => `${shadow(x, y, 62 * s, 4 * s)}<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><g transform="translate(32 0)">${horse(h)}</g><path d="M-14 -22L46 -33" stroke="#4a3a30" stroke-width="2"/><path d="M-66 -56H-18Q-14 -56 -14 -50V-28Q-18 -17 -28 -17H-52Q-66 -19 -66 -32Z" fill="${c[0]}"/><path d="M-66 -34H-14V-28Q-18 -17 -28 -17H-52Q-66 -19 -66 -32Z" fill="${c[1]}"/><path d="M-68 -59H-14V-55H-68Z" fill="#4a3a30"/><path d="M-59 -51H-44V-38H-59ZM-38 -51H-23V-38H-38Z" fill="#cfe3ea"/><path d="M-14 -30H-3V-26H-14Z" fill="#4a3a30"/><path d="M-13 -30Q-14 -46 -8 -47Q-3 -47 -3 -32L4 -29L3 -20" stroke="none" fill="#5a5f70"/><path d="M-7 -43L5 -38" stroke="#5a5f70" stroke-width="3.500" stroke-linecap="round"/><circle cx="-8" cy="-52" r="5" fill="#f3cfae"/><path d="M-15 -55H-1V-53.500H-15ZM-12.500 -63H-3.500V-54.500H-12.500Z" fill="#4a3a30"/><path d="M5 -38Q30 -42 62 -52" stroke="#4a3a30" stroke-width="1" fill="none"/>${wheel(-50, 13)}${wheel(-18, 9)}</g>`;
  // ナイトの しんごう。a は うでの かたむき（0 が よこ）、c は 灯の いろ（'' なら きえている）
  const knight = (x, y, s, a, c, two = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0L-6 -14H6L9 0Z" fill="#46806a"/><path d="M-3.500 -118H3.500V-14H-3.500Z" fill="#5f9f7f"/><path d="M.8 -118H3.500V-14H.8Z" fill="#46806a"/><path d="M-6 -62H6V-58H-6ZM-6 -104H6V-100H-6Z" fill="#46806a"/>${(two ? [a, -180 - a] : [a]).map(r => `<g transform="translate(0 -92) rotate(${r})"><path d="M0 -5H48V5H0Z" fill="#c9634e"/><path d="M0 1H48V5H0Z" fill="#a84c39"/><path d="M36 -5h5V5h-5z" fill="${WHITE}"/></g>`).join('')}<circle cy="-92" r="5" fill="#46806a"/>${c ? `<circle cy="-130" r="30" fill="${LC[c][0]}" opacity=".3"/>` : ''}<path d="M-11 -142H11V-118H-11Z" fill="#4a5a63"/><path d="M-14 -141L0 -152L14 -141Z" fill="#36424a"/><circle cy="-130" r="8.500" fill="${c ? LC[c][0] : '#8d9ca4'}"/><circle cx="-2.500" cy="-132.500" r="3" fill="${c ? LC[c][1] : '#c3ccd0'}"/></g>`;
  // むかしの まち（れんがの いえ）
  const brick = (y, c, l) => l.map(([x, w, h, k]) => { let o = `<path d="M${x} ${y}V${y - h}H${x + w}V${y}Z" fill="${c[k]}"/><path d="M${x + w - 6} ${y}V${y - h}h6V${y}Z" fill="${INK}" opacity=".08"/><path d="M${x} ${y - h}h${w}v-4h${-w}zM${x + 6} ${y - h - 4}v-9h8v9z" fill="${c[2]}"/>`, p = ''; for (let j = y - h + 9; j < y - 24; j += 22) for (let i = x + 8; i < x + w - 14; i += 17) p += `M${i} ${j}h8v12h-8z`; return `${o}<path d="${p}" fill="${c[3]}"/>`; }).join('');
  const BRK = ['#d9b59a', '#cfa58a', '#a97b66', '#f3e6d6'];
  // いたの しんごう。(x, y) は いたの まんなか
  const board = (x, y, w, s, c, size = 20) => { const h = n1(size * 1.6), t = n1(y - size * 0.8); return `<rect x="${x - w / 2 + 2.5}" y="${t + 2.5}" width="${w}" height="${h}" rx="2" fill="#8a6449"/><rect x="${x - w / 2}" y="${t}" width="${w}" height="${h}" rx="2" fill="#f3e2c2"/><path d="M${x - w / 2} ${n1(y - size * 0.25)}h${w}M${x - w / 2} ${n1(y + size * 0.3)}h${w}" stroke="#e2c99f" stroke-width="1.200"/>${T(x, n1(y + size * 0.36), s, size, c, 'middle', 700)}`; };
  const wood = (x, y, h, w = 7) => `<path d="M${x - w / 2} ${y - h}h${w}v${h}h${-w}z" fill="#a97b55"/><path d="M${n1(x + w * 0.1)} ${y - h}h${n1(w * 0.4)}v${h}h${n1(-w * 0.4)}z" fill="#8a6449"/>`;

  // ---------- ぎじてんとう（かがみは ほうぶつせん。しょうてんまで 26） ----------
  {
    const X = 50, Y = 96, m = d => n1(X + d * d / 104);
    let pts = []; for (let d = -64; d <= 64; d += 8) pts.push(`${m(d)} ${Y + d}`);
    const bowl = 'M' + pts.join('L'), io = [[-60, 45.1], [-52, 52], [-45.1, 60]];
    add('phantom-light', '320 236', 'きえていても、ゆうひがレンズからはいるとおくのかがみではねかえり、ついているようにみえる。ぎじてんとう', `
      ${bg(236, '#f3c9a0')}<rect y="96" width="320" height="140" fill="#f0b98c"/>${cloud(222, 24, 0.7, '#f8e0c4')}${sun(286, 44, 17)}${town(186, '#d99f7c', [[160, 0], [184, 30], [208, 52], [232, 24], [288, 0], [304, 44], [320, 30]])}<rect y="184" width="320" height="52" fill="#c9a27c"/><rect y="184" width="320" height="4" fill="#b0835a"/>
      <rect x="16" width="12" height="188" fill="#74848c"/><rect x="16" width="6" height="188" fill="#a9b7be"/><path d="M26 86H44V108H26Z" fill="#5d6c75"/>
      <path d="M144 36H268V56H144Z" fill="#fbeeb4" opacity=".5"/><path d="M144 140L240 146V166L144 158Z" fill="#5fd0b0" opacity=".5"/>
      <rect x="38" y="22" width="104" height="148" rx="12" fill="#48555c"/><rect x="44" y="28" width="94" height="136" rx="8" fill="#23303c"/><path d="M136 26H176Q178 33 172 35H136Z" fill="#36424a"/>
      <path d="${bowl}" stroke="#8d9ca4" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${bowl}" stroke="#eef3f6" stroke-width="4" fill="none" stroke-linecap="round" transform="translate(2 0)"/>
      <path d="M48 ${Y - 6}H64V${Y + 6}H48Z" fill="#8a6449"/><circle cx="${X + 26}" cy="${Y}" r="11.500" fill="#8d9ca4"/><circle cx="${X + 23}" cy="${Y - 4}" r="4" fill="#c3ccd0"/>
      <path d="${io.map(([a, b]) => `M262 ${Y + a}H${m(a)}L${m(b)} ${Y + b}H138`).join('')}" stroke="#f7d75e" stroke-width="2.600" fill="none" stroke-linejoin="round"/>
      <path d="M134 34Q156 96 134 158Z" fill="#25a58c"/><path d="M136 42Q150 76 146 102Q144 68 136 42Z" fill="#a5ebd9"/>
      ${going(230, 44, 166, 44, '#e5b844', 5)}${going(158, 149, 222, 154, '#1c8f77', 5)}
      ${shadow(264, 224, 16, 3)}${kid(264, 190, 1.5, { flip: -1, head: -10, top: '#6a98bd', bottom: '#5a5f70' })}
      ${tag(286, 82, 'ゆうひ', null, null, 13)}${tag(206, 78, 'きえて いる', X + 32, Y)}${tag(40, 192, 'かがみ', m(56), Y + 56)}
      ${tag(122, 216, 'きえて いるのに ひかって みえる')}`);
  }

  // ---------- でんきゅうと エルイーディー（1ワット＝1.7、1ねん＝15） ----------
  {
    const col = (x, led) => {
      const rows = led ? [['12〜16ワット', 12 * 1.7, 16 * 1.7], ['6〜8ねん', 90, 120]] : [['60〜70ワット', 102, 119], ['はんとし〜1ねん', 7.5, 15]];
      const sig = led ? `<rect x="${x + 18}" y="38" width="124" height="46" rx="22" fill="#48555c"/><rect x="${x + 18}" y="38" width="124" height="40" rx="20" fill="#5d6c75"/>${[0, 1, 2].map(i => `<circle cx="${x + 43 + i * 37}" cy="60" r="15" fill="#23282c"/>${leds(x + 43 + i * 37, 60, 14, 5, 3.4, i ? '#46525a' : '#3fd0b2')}`).join('')}` : `<g transform="translate(${x + 80} 60) scale(1.192)"><rect x="-52" y="-19" width="104" height="38" rx="18" fill="#48555c"/><rect x="-52" y="-19" width="104" height="33" rx="16.500" fill="#5d6c75"/>${lamp(-31, 0, 12, 'g', 1)}${lamp(0, 0, 12, 'y', 1, 0)}${lamp(31, 0, 12, 'r', 1, 0)}</g>`;
      return `${T(x + 80, 25, led ? 'エルイーディー' : 'でんきゅう', 14.5, '', 'middle', 700)}${sig}${T(x + 80, 104, led ? 'ゆうひでも だいじょうぶ' : 'ゆうひで ぜんぶ ひかる', 12)}
      ${rows.map(([s, a, b], i) => { const y = 146 + i * 46, c = i ? ['#5f9f7f', '#a9cfb5'] : ['#e09d62', '#f3cfa2']; return `${i ? `<path d="M${x + 19} ${y - 15}h12l-5 6.500l5 6.500h-12l5 -6.500z" fill="#4f7fa8"/>` : `<path d="M${x + 27} ${y - 16}l-8 9h5l-2 7l8 -9h-5z" fill="#c97f3e"/>`}${T(x + 38, y - 4, s, 13, '', 'start')}<rect x="${x + 18}" y="${y + 3}" width="${n1(b)}" height="13" rx="2" fill="${c[1]}"/><rect x="${x + 18}" y="${y + 3}" width="${n1(a)}" height="13" rx="2" fill="${c[0]}"/>`; }).join('')}`;
    };
    add('bulb-vs-led', '320 222', 'でんきゅうはでんきが60〜70ワット、エルイーディーは12〜16ワット。エルイーディーはながもちで、ゆうひでひかってみえない', `
      ${bg(222, '#f7d3a8')}${town(122, '#e8b78e', [[0, 20], [22, 38], [46, 16], [90, 0], [118, 30], [140, 14], [186, 34], [208, 18], [262, 0], [288, 26], [320, 40]])}<rect y="118" width="320" height="104" fill="${WALK}"/><rect y="118" width="320" height="4" fill="${CURB}"/><rect x="159" width="2.500" height="222" fill="${WHITE}"/>${col(0, 0)}${col(160, 1)}`);
  }

  // ---------- ひろがりかた（ぜんぶ＝140） ----------
  {
    const c = (x, h, y, s) => `${shadow(x, 184, 36, 3)}<path d="M${x - 30} 40Q${x - 30} 34 ${x - 24} 34H${x + 24}Q${x + 30} 34 ${x + 30} 40V184H${x - 30}Z" fill="#5d6c75"/><path d="M${x - 24} 40h48v140h-48z" fill="#23282c"/><path d="M${x - 24} ${n1(180 - h)}h48v${h}h-48z" fill="#1c7a68"/>${h > 9 ? `<path d="${[...Array(Math.floor((h - 3) / 8))].map((_, j) => [0, 1, 2, 3, 4, 5].map(i => `M${x - 20 + i * 8} ${176 - j * 8}h0`).join('')).join('')}" stroke="#5fe0c2" stroke-width="4.600" stroke-linecap="round"/>` : ''}<path d="M${x - 34} 34H${x + 34}L${x + 28} 40H${x - 28}Z" fill="#36424a"/>${T(x, 206, y, 14.5, '', 'middle', 700)}${s}`;
    add('led-spread', '320 224', 'エルイーディーのしんごうは1994ねんにあいちけんととくしまけんではじまり、2017ねんにやく52.5パーセント、2026ねんにやく83パーセントになった', `
      ${bg(224, SKY)}${town(182, FAR, [[14, 40], [30, 70], [100, 26], [118, 90], [140, 50], [196, 96], [220, 38], [300, 70], [320, 110]])}<rect y="180" width="320" height="44" fill="${WALK}"/><rect y="180" width="320" height="4" fill="${CURB}"/>
      ${c(58, 2, '1994ねん', '')}${c(160, 73.5, '2017ねん', '')}${c(262, 116.2, '2026ねん', '')}
      ${T(160, 23, 'エルイーディーの わりあい', 14, '', 'middle', 700)}${tag(58, 152, 'はじまり', 58, 179)}${tag(160, 88, 'やく はんぶん')}${tag(262, 52, 'やく 8わり')}`);
  }

  // ---------- くろい いた ----------
  add('led-black-board', '320 236', 'あさやゆうがたのひくいたいようでエルイーディーがみえにくくなる。つぶのあいだにひかりをはねかえさないくろいいたをいれるとみやすい', `
    ${bg(236, '#f6d5ad')}<rect y="110" width="320" height="70" fill="#f3c08f"/>${sun(160, 154, 22)}${town(176, '#d9a27c', [[30, 20], [62, 44], [96, 14], [132, 8], [190, 0], [212, 10], [246, 38], [284, 18], [320, 34]])}<rect y="174" width="320" height="62" fill="#d8bd97"/>
    ${pole(8, 180, 152, 7)}${bar(8, 30, 82)}${pole(312, 180, 152, 7)}${bar(290, 312, 82)}
    ${rim(78, 82, 45)}<circle cx="78" cy="82" r="45" fill="#cfd6d4"/><circle cx="84" cy="90" r="34" fill="#f6f1e2"/>${leds(78, 82, 42, 10, 5.4, '#a4d8c8')}${hood(78, 82, 45)}
    ${rim(242, 82, 45)}<circle cx="242" cy="82" r="45" fill="#14181b"/>${leds(242, 82, 42, 10, 6, '#3fd0b2')}${hood(242, 82, 45)}
    ${going(144, 132, 122, 111, '#e5a23c', 6)}${going(176, 132, 198, 111, '#e5a23c', 6)}
    ${tag(160, 22, 'ひくい たいよう')}
    ${T(80, 198, 'あいだが しろっぽい', 13)}${T(240, 198, 'あいだに くろい いた', 13)}${T(80, 221, 'みえにくい', 15, '#a84c39', 'middle', 700)}${T(240, 221, 'みやすい', 15, '#2f7560', 'middle', 700)}${next(156, 216)}`);

  // ---------- ゆきが つく ----------
  {
    const th = (x, h) => `<rect x="${x - 6}" y="48" width="12" height="74" rx="6" fill="${WHITE}"/><circle cx="${x}" cy="122" r="10" fill="${WHITE}"/><circle cx="${x}" cy="122" r="6.500" fill="#d9503f"/><rect x="${x - 2.5}" y="${118 - h}" width="5" height="${h + 2}" fill="#d9503f"/><path d="M${x - 9} 104H${x + 9}" stroke="#4f7fa8" stroke-width="2.200" stroke-linecap="round"/>`;
    add('led-snow', '320 232', 'でんきゅうのレンズはそとのきおんより15〜20どあたたかくなってゆきをとかしたが、エルイーディーは1〜5どしかあたたかくならないので、ひかるところにゆきがつく', `
      ${bg(232, '#8fa9bd')}${town(160, '#7d97ad', [[24, 30], [60, 52], [92, 22], [150, 40], [184, 60], [216, 26], [264, 46], [320, 20]])}<path d="M0 160Q70 146 160 156T320 150V232H0Z" fill="#dfe8ec"/>
      <path d="${[[14, 20], [48, 14], [118, 30], [150, 84], [168, 24], [150, 132], [12, 140], [186, 134], [304, 18], [276, 12], [166, 58], [306, 140], [214, 12], [92, 12]].map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
      ${rim(62, 84, 36)}<circle cx="62" cy="84" r="60" fill="#d9503f" opacity=".16"/><circle cx="62" cy="84" r="36" fill="#d9503f"/><circle cx="54" cy="76" r="17" fill="#f3a295"/>${hood(62, 84, 36)}<path d="M24 58Q34 36 62 38T100 58Q84 44 62 45T24 58Z" fill="${WHITE}"/>
      <path d="M46 98q3 5 3 8a3 3 0 0 1 -6 0q0 -3 3 -8zM74 92q3 5 3 8a3 3 0 0 1 -6 0q0 -3 3 -8zM60 124q3 5 3 8a3 3 0 0 1 -6 0q0 -3 3 -8z" fill="#a9d4e8"/>
      ${rim(226, 84, 36)}<circle cx="226" cy="84" r="36" fill="#23282c"/>${leds(226, 84, 34, 8, 5, '#e0604f')}${hood(226, 84, 36)}<path d="M188 58Q198 36 226 38T264 58Q248 44 226 45T188 58Z" fill="${WHITE}"/><path d="M191 78Q204 68 216 75T238 72T261 80Q264 106 246 116Q234 126 220 120Q200 120 191 78Z" fill="#f4f8fa"/><path d="M196 98Q210 112 228 108T258 98Q254 112 246 116Q234 126 220 120Q204 118 196 98Z" fill="#d3e0e8"/>
      ${th(128, 44)}${th(292, 21)}
      ${T(72, 180, 'でんきゅう', 14.5, '', 'middle', 700)}${T(240, 180, 'エルイーディー', 14.5, '', 'middle', 700)}${T(78, 200, 'そとより 15〜20ど たかい', 11.5)}${T(240, 200, 'そとより 1〜5ど だけ', 12)}${T(160, 222, 'かぜの ない とき', 12)}<path d="M160 168V204" stroke="#b5c6d2" stroke-width="2"/>`);
  }

  // ---------- つぶつぶ ある？ ----------
  add('led-look', '320 244', 'みてみよう。しんごうをみあげて、ひかるところにちいさなつぶがならんでいるかみる', `
    ${bg(244, SKY)}${cloud(44, 74, 0.7)}${town(160, FAR, [[34, 24], [64, 46], [96, 20], [140, 34], [176, 0], [210, 26], [250, 44], [286, 16], [320, 32]])}<rect y="154" width="320" height="90" fill="${GRASS}"/><path d="M0 160H320V196H0Z" fill="${ROAD}"/><path d="M0 178H320" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="14 10"/><rect y="196" width="320" height="48" fill="${WALK}"/><rect y="196" width="320" height="4" fill="${CURB}"/>
    <path d="M65 18L236 24V148L65 42Z" fill="${WHITE}" opacity=".45"/>
    ${pole(20, 206, 188, 9)}${bar(20, 60, 30)}<rect x="44" y="12" width="100" height="38" rx="18" fill="#48555c"/><rect x="44" y="12" width="100" height="33" rx="16.500" fill="#5d6c75"/>${[0, 1, 2].map(i => `<circle cx="${65 + i * 29}" cy="30" r="12" fill="#23282c"/>${leds(65 + i * 29, 30, 11.5, 5, 3.2, i ? '#46525a' : '#3fd0b2')}`).join('')}
    <circle cx="236" cy="86" r="66" fill="#e09d62"/><circle cx="236" cy="86" r="61" fill="#23282c"/><circle cx="236" cy="86" r="61" fill="#25a58c" opacity=".28"/>${leds(236, 86, 58, 12, 8, '#3fd0b2')}${leds(235, 85, 55.8, 12, 2.6, '#c9f7ea')}<circle cx="65" cy="30" r="14" fill="none" stroke="#e09d62" stroke-width="3"/>
    ${shadow(76, 232, 18, 3)}${shadow(118, 234, 14, 3)}${kid(76, 196, 1.7, { head: -16, top: '#6a98bd', bottom: '#5a5f70' })}${kid(120, 206, 1.3, { flip: -1, head: -20, top: '#c9634e', long: true, happy: true, armN: [[0, -13], [7, -18], [12, -27]] })}
    ${tag(236, 218, 'つぶつぶ ある？', null, null, 15)}`);

  // ---------- けいさつかんの うで ----------
  add('before-signal-policeman', '320 230', 'しんごうができるまえは、こうさてんにたつけいさつかんのうでとみぶりだけがたよりだった', `
    ${bg(230, '#e8e0d0')}${brick(140, BRK, [[0, 56, 92, 0], [56, 46, 72, 1], [214, 50, 78, 1], [264, 60, 100, 0]])}<path d="M102 140V104H214V140Z" fill="#e0d3ba"/><path d="M118 140V116h20v24zM150 140V110h22v30zM182 140V118h20v22z" fill="#d3c3a4"/>
    <rect y="136" width="320" height="94" fill="#c9b89a"/><path d="M0 154H116L136 136H184L204 154H320V206H236L262 230H58L84 206H0Z" fill="#a99a84"/><path d="M12 176h16M40 192h16M120 160h14M214 170h16M282 192h14M110 216h18M196 214h18M262 164h14" stroke="#978872" stroke-width="3" stroke-linecap="round"/>
    ${coach(52, 194, 0.78, RED)}
    ${lady(286, 196, 1.15, '#6a98bd', '#4f7fa8')}${gent(248, 196, 1.15, '#8a6449')}${going(236, 214, 206, 214, '#f0b27a', 6)}
    ${cop(160, 200, 2, [[-6, -21], [-13, -23], [-20, -26]], [[6, -21], [12, -28], [13, -38]])}
    ${tag(160, 24, 'うでと みぶりで あいず', null, null, 14)}`);

  // ---------- こっかいの まえ ----------
  add('knight-westminster', '320 250', '1868ねん、ロンドンのこっかいぎじどうのまえのこうさてんに、ばしゃがいっぱいのみちをわたりやすくするしんごうがたった', `
    ${bg(250, '#dfe6e4')}${cloud(150, 34, 0.9)}${cloud(286, 26, 0.6)}
    <path d="M40 150V54H76V150Z" fill="#d9c08f"/><path d="M66 150V54H76V150Z" fill="#bfa470"/><path d="M36 54V48H80V54ZM40 48L58 8L76 48Z" fill="#8f9a8a"/><path d="M58 8L76 48H66Z" fill="#76826f"/><path d="M57 8V0h2V8Z" fill="#76826f"/><circle cx="58" cy="70" r="13" fill="#a88a55"/><circle cx="58" cy="70" r="10.500" fill="${WHITE}"/><path d="M58 70V62M58 70L64 73" stroke="${INK}" stroke-width="1.700" stroke-linecap="round"/><path d="M46 92h5v44h-5zM56 92h5v44h-5z" fill="#bfa470"/>
    <path d="M76 150V100H262V150Z" fill="#d9c08f"/><path d="M76 100V94H262V100Z" fill="#a88a55"/><path d="${[0, 1, 2, 3, 4, 5, 6].map(i => `M${84 + i * 27} 94l4 -13l4 13z`).join('')}" fill="#bfa470"/><path d="${[...Array(12)].map((_, i) => `M${84 + i * 15} 146V116q3.500 -9 7 0V146z`).join('')}" fill="#9fb4b8"/><path d="M262 150V70H296V150Z" fill="#d9c08f"/><path d="M286 150V70H296V150Z" fill="#bfa470"/><path d="M258 70V62h7v4h7v-4h7v4h7v-4h7v4h7v4z" fill="#a88a55"/><path d="M270 84h6v24h-6zM280 84h6v24h-6z" fill="#9fb4b8"/>
    <rect y="146" width="320" height="104" fill="#c9b89a"/><rect y="156" width="320" height="56" fill="#a99a84"/><path d="M12 170h14M96 166h14M172 204h16M292 204h14M150 172h12M226 166h14" stroke="#978872" stroke-width="3" stroke-linecap="round"/>
    <g id="knight-westminster-c">${coach(262, 180, 0.6, GREEN, GREY, -1)}</g><use href="#knight-westminster-c" transform="translate(328 0) scale(-1 1)"/>${coach(250, 206, 0.78, RED)}${coach(62, 208, 0.78, BLUE, GREY)}
    ${shadow(160, 214, 12, 3)}${knight(160, 214, 1.06, 0, '')}
    ${cop(138, 218, 0.95, DOWN, [[6, -21], [12, -20], [18, -20]])}
    ${tag(160, 234, '1868ねん ロンドン こっかいの まえ', null, null, 12)}`);

  // ---------- ひるは うで、よるは あかり ----------
  add('knight-arm-night', '320 236', 'ひるはうでのかくどで、よこにのばすととまれ、ななめしたでちゅうい。よるはガスのあかりで、あかがとまれ、みどりがちゅうい', `
    ${bg(236, SKY)}<rect x="160" width="160" height="236" fill="#34435a"/>${cloud(120, 48, 0.5)}
    ${town(188, FAR, [[0, 40], [24, 60], [48, 34], [92, 52], [118, 70], [140, 40], [160, 56]])}${town(188, '#28354a', [[160, 0], [180, 52], [214, 34], [238, 62], [262, 40], [300, 56], [320, 70]])}<path d="M168 146h6v8h-6zM222 134h6v8h-6zM304 128h6v8h-6z" fill="#e5b844"/><path d="M236 44h0M176 58h0M312 50h0M250 74h0" stroke="#fbeeb4" stroke-width="3" stroke-linecap="round"/>
    <rect y="184" width="160" height="52" fill="#c9b89a"/><rect x="160" y="184" width="160" height="52" fill="#4a5468"/>
    ${shadow(26, 190, 13, 2.500)}${knight(26, 190, 0.94, 0, '')}${shadow(100, 190, 13, 2.500)}${knight(100, 190, 0.94, 45, '')}
    ${knight(188, 190, 0.94, 0, 'r')}${knight(252, 190, 0.94, 45, 'g')}
    <rect x="158.500" width="3" height="236" fill="${WHITE}"/>
    ${T(80, 24, 'ひる：うで', 14.5, '', 'middle', 700)}${T(240, 24, 'よる：ガスの あかり', 14, WHITE, 'middle', 700)}
    ${tag(46, 212, 'とまれ', null, null, 13)}${tag(116, 212, 'ちゅうい', null, null, 13)}${tag(196, 212, 'とまれ', null, null, 13)}${tag(264, 212, 'ちゅうい', null, null, 13)}
    ${tag(220, 60, 'あか')}${tag(290, 60, 'みどり')}`);

  // ---------- ガスが ばくはつ ----------
  add('knight-gas-signal', '320 240', '1868ねんのロンドンのしんごう。ひるはうでをうごかし、よるはガスのあかりであかとみどりをみせた。ガスがばくはつした', `
    ${bg(240, '#4a5a78')}<rect y="110" width="320" height="100" fill="#5a6a88"/><path d="M132 58a13 13 0 1 0 14 18a11 11 0 0 1 -14 -18z" fill="#fbeeb4"/>${town(196, '#3c4a66', [[0, 40], [30, 74], [54, 50], [128, 64], [150, 90], [178, 44], [206, 70], [262, 50], [290, 84], [320, 60]])}<path d="M10 164h6v9h-6zM36 132h6v9h-6zM136 118h6v9h-6zM160 162h6v9h-6zM272 156h6v9h-6zM300 124h6v9h-6z" fill="#e5b844"/><rect y="192" width="320" height="48" fill="#6e7488"/><path d="M20 206h16M150 214h16M280 222h14M130 200h12" stroke="#5f6579" stroke-width="3" stroke-linecap="round"/>
    <rect x="158.500" width="3" height="240" fill="${WHITE}"/>
    ${shadow(70, 208, 16, 3)}${knight(70, 208, 1.12, 20, 'r', true)}<circle cx="86" cy="62" r="6" fill="#25a58c"/><circle cx="84.500" cy="60.500" r="2" fill="#a5ebd9"/><path d="M80 60h3v6h-3z" fill="#36424a"/>
    <path d="M224 5L232 26L254 10L248 38L278 36L256 56L280 74L250 74L256 102L234 84L222 110L214 84L190 100L200 72L170 70L196 54L176 32L206 38L200 10L218 28Z" fill="#e09d62"/><path d="M224 20L230 38L246 30L242 48L260 52L244 62L252 78L234 72L224 90L216 72L200 80L208 62L192 54L208 48L202 30L218 38Z" fill="#f7e08a"/><circle cx="224" cy="56" r="13" fill="${WHITE}"/>
    ${shadow(224, 208, 16, 3)}<g transform="translate(224 208) scale(1.12)"><path d="M-9 0L-6 -14H6L9 0Z" fill="#46806a"/><path d="M-3.500 -118L0 -114L3.500 -119V-14H-3.500Z" fill="#5f9f7f"/><path d="M.8 -115L3.500 -119V-14H.8Z" fill="#46806a"/><path d="M-6 -62H6V-58H-6Z" fill="#46806a"/><g transform="translate(0 -84) rotate(52)"><path d="M0 -5H46V5H0Z" fill="#c9634e"/><path d="M0 1H46V5H0Z" fill="#a84c39"/><path d="M34 -5h5V5h-5z" fill="${WHITE}"/></g></g><path d="M184 118l8 5l-6 6zM262 116l9 -3l-1 9zM192 24l5 6l-8 2z" fill="#36424a"/>
    ${cop(286, 212, 1.15, [[-6, -21], [-12, -27], [-9, -36]], [[6, -21], [12, -27], [9, -36]])}
    ${tag(88, 152, 'ひるは うで', 38, 119)}${tag(74, 18, 'よるは ガスの あかり', 70, 56)}${tag(238, 226, 'ガスが ばくはつ', null, null, 13)}`);

  // ---------- 2しょくから 3しょく ----------
  add('signal-two-to-three', '320 236', 'さいしょのでんきのしんごうはあかとみどりの2しょく。1920ねんにちゅういのきいろがくわわって3しょくになった', `
    ${bg(236, '#f3e6d6')}<rect x="160" width="160" height="236" fill="${SKY}"/>${town(200, '#e0cbb0', [[0, 50], [26, 96], [48, 64], [112, 84], [136, 120], [160, 60]])}${town(200, FAR, [[160, 0], [180, 90], [206, 130], [272, 70], [296, 150], [320, 104]])}<rect y="196" width="320" height="40" fill="#c9b89a"/><rect y="196" width="320" height="4" fill="#a99a84"/>
    <path d="M0 48H158" stroke="#5d6c75" stroke-width="2"/><path d="M66 48C62 62 72 66 70 78" stroke="#5d6c75" stroke-width="2" fill="none"/>${shadow(80, 202, 14, 3)}${wood(80, 202, 70, 9)}<path d="M48 78H112V148H48Z" fill="#e5b844"/><path d="M98 78H112V148H98Z" fill="#c4972c"/><path d="M40 82L80 54L120 82Z" fill="#a97b55"/><path d="M80 54L120 82H104Z" fill="#8a6449"/>${lamp(74, 97, 12, 'r', 1)}${lamp(74, 129, 12, 'g', 1)}
    ${shadow(246, 202, 18, 3)}<path d="M240 164h12v38h-12z" fill="#8d9ca4"/><path d="M247 164h5v38h-5z" fill="#74848c"/><path d="M214 52H262V168H214Z" fill="#5d6c75"/><path d="M262 52L280 60V160L262 168Z" fill="#36424a"/><path d="M210 52L246 38L284 58L262 53Z" fill="#48555c"/>${lamp(238, 74, 14, 'r', 1)}${lamp(238, 110, 14, 'y', 1)}${lamp(238, 146, 14, 'g', 1)}${[['r', 76], ['y', 110], ['g', 144]].map(([c, y]) => `<ellipse cx="271" cy="${y}" rx="5" ry="11" fill="${LC[c][0]}"/>`).join('')}
    ${going(132, 110, 184, 110, '#e09d62', 7)}${T(163, 93, '1920ねん', 13, '', 'middle', 700)}
    ${T(80, 28, 'さいしょ', 14.5, '', 'middle', 700)}${T(240, 28, 'きいろが ふえた', 14.5, '', 'middle', 700)}
    ${tag(80, 219, 'あか・みどり', null, null, 13)}${tag(176, 148, 'ちゅうい', 229, 114)}`);

  // ---------- モーガンの しんごう ----------
  {
    const old = (x, y, s, c, f = 1) => `${shadow(x, y, 36 * s, 3)}<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-30 -14H34V-9H-30Z" fill="${c[1]}"/><path d="M-28 -44H8V-14H-28Z" fill="${c[0]}"/><path d="M8 -28H30Q32 -28 32 -14H8Z" fill="${c[0]}"/><path d="M-28 -24H8V-14H-28ZM8 -19H32V-14H8Z" fill="${c[1]}"/><path d="M-32 -48H12V-43H-32Z" fill="#4a3a30"/><path d="M-23 -40H-12V-28H-23ZM-8 -40H4V-28H-8Z" fill="#cfe3ea"/><circle cx="33" cy="-24" r="3.500" fill="#f2cf6b"/>${wheel(-18, 9.500)}${wheel(22, 9.500)}</g>`;
    add('morgan-crank-signal', '320 254', '1923ねんのモーガンのしんごうは、てでハンドルをまわしてうでをあげさげし、ぜんぶのほうこうをいったんとめるじかんをつくった', `
      ${bg(254, '#e6efe6')}${brick(132, ['#dcc7a8', '#d3b998', '#a97b66', '#f8efdc'], [[0, 50, 58, 0], [50, 44, 74, 1], [226, 44, 66, 1], [270, 60, 86, 0]])}<rect y="130" width="320" height="124" fill="${WALK}"/><path d="M0 148H112L126 130H238L250 148H320V196H0Z" fill="#8f9694"/><path d="M0 172H104M216 172H320" stroke="${WHITE}" stroke-width="2" stroke-dasharray="10 8"/>
      ${old(48, 190, 0.98, BLUE)}${old(278, 190, 0.98, GREEN, -1)}${shadow(224, 154, 14, 2)}${carF(224, 154, 0.62, ...YEL)}
      ${shadow(150, 200, 16, 3)}<path d="M138 200L143 186H157L162 200Z" fill="#74848c"/><path d="M146 24h8v164h-8z" fill="#8d9ca4"/><path d="M151 24h3v164h-3z" fill="#74848c"/>${[80, 158].map(x => `<rect x="${x}" y="40" width="62" height="24" rx="3" fill="#a84c39"/><rect x="${x}" y="40" width="62" height="21" rx="3" fill="#c9634e"/>${T(x + 31, 56, 'とまれ', 14, WHITE, 'middle', 700)}`).join('')}<circle cx="150" cy="24" r="7" fill="#e5b844"/><path d="M142 44h16v14h-16z" fill="#5d6c75"/><path d="M72 62V44M72 40l-4 7h8zM72 66l-4 -7h8zM228 62V44M228 40l-4 7h8zM228 66l-4 -7h8z" fill="#e09d62" stroke="#e09d62" stroke-width="2"/>
      ${cop(192, 204, 1.6, [[-6, -21], [-10, -19], [-14, -21]], DOWNR, true)}<circle cx="150" cy="160" r="8" fill="#5d6c75"/><path d="M150 160L168 170H172" stroke="#4a3a30" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="171" cy="170" r="4" fill="#f3cfae"/><path d="M136 178A22 22 0 0 1 144 139" stroke="#e09d62" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M154 138L142 132V146Z" fill="#e09d62"/>
      ${tag(52, 24, '1923ねん', null, null, 13)}${tag(112, 116, 'ハンドル', 150, 160)}
      ${tag(160, 217, 'ぜんぶの ほうこうを いったん とめる', null, null, 13)}${T(160, 245, '（さいしょの しんごうでは ない）', 12)}`);
  }

  // ---------- トマレ・ススメの いた ----------
  // むかしの にほんの みせ（かわらの やね）
  const shop = (x, y, w, h, c, n) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}"/><path d="M${x - 5} ${y - h + 2}L${x + 7} ${y - h - 16}H${x + w - 7}L${x + w + 5} ${y - h + 2}Z" fill="#6b7276"/><path d="M${x - 5} ${y - h + 2}h${w + 10}v3h${-w - 10}z" fill="#4a5a63"/><path d="M${x - 3} ${y - 36}H${x + w + 3}L${x + w + 5} ${y - 30}H${x - 5}Z" fill="#6b7276"/><path d="M${x + 7} ${y - h + 12}h${w - 14}v${h - 58}h${14 - w}z" fill="#f3e6d6"/><path d="M${x + w / 2} ${y - h + 12}v${h - 58}M${x + 7} ${n1(y - h + 12 + (h - 58) / 2)}h${w - 14}" stroke="${c}" stroke-width="2"/><rect x="${x + 7}" y="${y - 28}" width="${w - 14}" height="28" fill="#5a4334"/><path d="M${x + 7} ${y - 28}h${w - 14}v11h${14 - w}z" fill="${n}"/>`;
  const kimono = (x, y, s, c, d) => `${shadow(x, y, 9 * s, 2 * s)}${person(x, y, s, { top: c, bottom: '#8a6449', hair: '#3a322c' })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -15H7L6 -3H-6Z" fill="${c}"/><path d="M-7.200 -18.500H7.200V-14H-7.200Z" fill="${d}"/><path d="M-3.500 -24L1 -18.500L4 -24" stroke="${WHITE}" stroke-width="1.500" fill="none"/></g>`;
  const RD = '#c0503c', GR = '#2f7560';
  add('tomare-susume-board', '320 236', '1919ねん、うえののこうさてんで、きのいたに「トマレ」「ススメ」とかいてまわしてあいずした', `
    ${bg(236, '#f0e2c8')}${shop(6, 148, 62, 92, '#a97b55', '#4f7fa8')}${shop(80, 148, 52, 74, '#b99b76', '#a84c39')}${shop(190, 148, 54, 78, '#a97b55', '#46806a')}${shop(256, 148, 70, 96, '#b99b76', '#4f7fa8')}
    <rect y="146" width="320" height="90" fill="#cdb78f"/><path d="M0 160H138L148 146H176L186 160H320V210H0Z" fill="#bfa67c"/><path d="M0 178H320M0 190H320" stroke="#a98f66" stroke-width="2"/>
    ${kimono(28, 172, 0.95, '#6a98bd', '#e5b844')}${kimono(290, 172, 0.95, '#c98a94', '#5f9f7f')}
    ${shadow(76, 204, 15, 3)}${wood(76, 204, 130, 8)}${board(76, 82, 104, 'トマレ', RD, 28)}
    ${shadow(244, 204, 15, 3)}${wood(244, 204, 130, 8)}${board(244, 82, 104, 'ススメ', GR, 28)}
    ${cop(112, 206, 1.6, [[-6, -21], [-13, -23], [-20, -25]], DOWNR, true)}
    <path d="M136 92Q160 116 180 96" stroke="#e09d62" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M188 84L186 103L172 92Z" fill="#e09d62"/>
    ${tag(160, 128, 'まわすと')}${tag(160, 24, '1919ねん うえの', null, null, 13)}`);

  // ---------- 1930ねんの しんぶん ----------
  add('aoshingou-newspaper', '320 240', 'しんぶんがしろくろのしゃしんでしんごうのいろを「あお、きいろ、あか」としょうかいしたので、みどりのひかりを「あおしんごう」とよぶようになった', `
    ${bg(240, SKY)}${cloud(204, 26, 0.6)}<path d="M160 176V84H214V176Z" fill="#d9c4a2"/><path d="M156 84h62v-7h-62z" fill="#b99b76"/><path d="M172 98h10v16h-10zM192 98h10v16h-10zM172 126h10v16h-10zM192 126h10v16h-10z" fill="#a9c8d4"/><path d="M276 176V60H320V176Z" fill="#cfa58a"/><path d="M272 60h48v-7h-48z" fill="#a97b66"/><path d="M284 74h10v16h-10zM304 74h10v16h-10zM284 104h10v16h-10zM304 104h10v16h-10z" fill="#f3e6d6"/>
    <rect y="174" width="320" height="66" fill="${ROAD}"/><path d="M150 174H320V188H150Z" fill="${WALK}"/>${shadow(248, 186, 15, 3)}${pole(248, 186, 40, 9)}${vsig(248, 94, 1.08, 'g')}
    <g transform="rotate(-3 80 110)"><path d="M10 14H156V206H10Z" fill="#c9c0ac"/><path d="M8 11H152V202H8Z" fill="#efe8d8"/><path d="M18 21H142V29H18Z" fill="#8d8a82"/><path d="M18 36H102V116H18Z" fill="#c3c0ba"/><path d="M18 98V74H30V62H46V84H56V98ZM74 98V70H90V80H102V98Z" fill="#a5a29b"/><path d="M18 98H102V116H18Z" fill="#8d8a82"/><path d="M61 92h6v20h-6z" fill="#5a5852"/><rect x="51" y="42" width="26" height="54" rx="8" fill="#4a4844"/><circle cx="64" cy="52" r="6.500" fill="#77746d"/><circle cx="64" cy="69" r="6.500" fill="#9a978f"/><circle cx="64" cy="86" r="6.500" fill="#d8d5cd"/>
      <path d="M112 40V114M122 40V114M132 40V106M142 40V114M18 158H142M18 168H142M18 178H142M18 188H110" stroke="#b5b0a4" stroke-width="3.500"/>${T(80, 142, 'あお、きいろ、あか', 15, '', 'middle', 700)}</g>
    <path d="M0 176Q18 168 26 176Q28 184 18 187L12 214H0Z" fill="#f3cfae"/><path d="M0 206H16L10 240H0Z" fill="#6a98bd"/><path d="M168 240L160 206Q142 196 140 180Q142 171 152 177L166 190Q178 200 180 240Z" fill="#f3cfae"/><path d="M160 222L184 216L190 240H162Z" fill="#6a98bd"/>
    <g class="lb"><rect x="14" y="213" width="128" height="21" rx="10" fill="${WHITE}"/>${T(78, 228, '1930ねんの しんぶん', 12)}</g>${tag(248, 202, 'みどりだけど')}${tag(248, 226, '「あお」', null, null, 14)}`);

  // ---------- ぶんしょの ことば ----------
  {
    const doc = (x, s, yr, c) => `<path d="M${x + 4} 27h118v142h-118z" fill="#2a2924" opacity=".16"/><path d="M${x} 22h118v142h-118z" fill="#f8f0de"/><path d="M${x + 104} 22h14v14z" fill="#e0d3ba"/><path d="M${x + 104} 22v14h14z" fill="#d3c3a4"/><path d="M${x + 14} 38h76M${x + 14} 48h90M${x + 14} 144h54M${x + 14} 154h40" stroke="#c9bda6" stroke-width="3.500"/><rect x="${x + 7}" y="101" width="104" height="26" rx="4" fill="${c}"/>${T(x + 59, 119, s, 13.5, '', 'middle', 700)}<circle cx="${x + 59}" cy="77" r="18" fill="#48555c"/>${lamp(x + 59, 77, 14, 'g', 1, 0)}<circle cx="${x + 97}" cy="145" r="10" fill="none" stroke="#c9634e" stroke-width="2.500"/><circle cx="${x + 97}" cy="145" r="5" fill="#c9634e" opacity=".55"/>${T(x + 59, 192, yr, 15, WHITE, 'middle', 700)}`;
    add('green-to-ao-law', '320 208', '1933ねんのこうしきなぶんしょではみどりしんごうとかかれ、1947ねんにほうれいのうえでもあおしんごうになった', `
      ${bg(208, '#a97b55')}<path d="M0 52H320M0 118H320M0 176H320" stroke="#97694a" stroke-width="2.500"/>${doc(16, 'みどりしんごう', '1933ねん', '#cfe3cf')}${doc(186, 'あおしんごう', '1947ねん', '#c9deee')}
      ${going(140, 114, 180, 114, '#f3cf9c', 8)}<g transform="translate(160 172) rotate(24)"><path d="M-3.500 -34H3.500V18L0 27L-3.500 18Z" fill="#4a3a30"/><path d="M-3.500 -34H0V18L-3.500 18Z" fill="#6b5a4c"/><path d="M-3.500 14H3.500V18L0 27L-3.500 18Z" fill="#e5b844"/></g>`);
  }

  // ---------- みどりでも あお ----------
  add('ao-midori-word', '320 226', 'むかしのにほんごのあおはみどりもふくんでいた。いまもあおな、あおむし、あおりんごとよぶ', `
    ${bg(226, '#e6efe6')}<path d="M0 104Q80 82 170 98T320 90V170H0Z" fill="#c9dcb9"/>${tree(20, 104, 0.8)}${tree(300, 98, 1)}${tree(150, 98, 0.6, '#7fb08a')}<rect y="156" width="320" height="70" fill="#c9a27c"/><rect y="156" width="320" height="5" fill="#dcb98f"/><path d="M0 192H320" stroke="#b58e68" stroke-width="2"/>
    ${shadow(58, 170, 42, 5)}<path d="M50 168Q36 146 18 128Q8 104 24 92Q42 86 50 108Q56 134 58 168Z" fill="#5f9f7f"/><path d="M62 168Q76 146 94 130Q106 108 90 94Q74 86 66 108Q58 134 56 168Z" fill="#46806a"/><path d="M50 168Q50 134 38 104Q36 74 56 66Q78 72 76 104Q66 134 66 168Z" fill="#7fb795"/><path d="M58 166V84M58 118L46 102M58 130L70 112M44 160Q36 130 24 108M72 160Q80 130 88 110" stroke="#e3f0d6" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M42 146Q50 156 58 156T74 146L70 172H46Z" fill="#eef3e2"/>
    ${shadow(164, 170, 46, 5)}<path d="M116 158Q120 128 160 126Q200 128 214 150Q196 172 160 170Q132 170 116 158Z" fill="#46806a"/><path d="M116 158Q150 142 214 150" stroke="#7fb795" stroke-width="2.500" fill="none"/>${[[132, 134], [146, 124], [161, 121], [176, 126]].map(([x, y], i) => `<path d="M${x - 3} ${y + 11}v4M${x + 3} ${y + 11}v4" stroke="#5a7a34" stroke-width="2.600" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="12" fill="${i % 2 ? '#a5cf6b' : '#93c05a'}"/><circle cx="${x - 3}" cy="${y - 4}" r="4.500" fill="#c4e294"/>`).join('')}<circle cx="191" cy="120" r="14" fill="#a5cf6b"/><circle cx="187" cy="115" r="5" fill="#c4e294"/><path d="M188 107q-1 -7 -5 -9M196 107q2 -6 6 -8" stroke="#5a7a34" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="190" cy="119" r="1.700" fill="${INK}"/><circle cx="199" cy="119" r="1.700" fill="${INK}"/><path d="M192 125q3 2.500 6 0" stroke="${INK}" stroke-width="1.300" fill="none" stroke-linecap="round"/>
    ${shadow(266, 170, 36, 5)}<path d="M266 104C240 92 230 116 234 138C238 162 254 172 266 166C278 172 294 162 298 138C302 116 292 92 266 104Z" fill="#a9cc62"/><path d="M282 100C292 104 292 136 284 152C278 162 270 166 266 166C278 172 294 162 298 138C301 118 294 102 282 100Z" fill="#8cb34a"/><path d="M244 112Q238 124 243 138" stroke="#dcedb0" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M256 106Q266 113 276 106Q266 100 256 106Z" fill="#7da03f"/><path d="M266 107Q265 96 271 88" stroke="#8a6449" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M269 97Q280 84 294 90Q286 101 269 97Z" fill="#5f9f7f"/>
    ${T(160, 30, 'みどりでも「あお」', 16, '', 'middle', 700)}${T(58, 187, 'あおな', 13.5)}${T(164, 187, 'あおむし', 13.5)}${T(266, 187, 'あおりんご', 13.5)}${tag(160, 209, 'むかしの「あお」は みどりも ふくむ', null, null, 13)}`);

  // ---------- みどり？ あお？ ----------
  {
    const g = [['#1f9fae', '#a5e6ee'], ['#25a58c', '#a5ebd9'], ['#45ab5e', '#b7ebc0'], ['#8cc043', '#dcf2ae']];
    const sg = (x, i) => `<circle cx="${x - 20}" cy="58" r="21" fill="${g[i][0]}" opacity=".25"/><path d="M${x - 2} 72h5v76h-5z" fill="#8d9ca4"/><rect x="${x - 34}" y="43" width="68" height="30" rx="14" fill="#48555c"/><rect x="${x - 34}" y="43" width="68" height="26" rx="13" fill="#5d6c75"/><circle cx="${x - 20}" cy="58" r="10.500" fill="${g[i][0]}"/><circle cx="${x - 23}" cy="55" r="4" fill="${g[i][1]}"/><circle cx="${x + 1}" cy="58" r="8.500" fill="${LC.y[2]}"/><circle cx="${x + 21}" cy="58" r="8.500" fill="${LC.r[2]}"/>`;
    add('history-look', '320 262', 'みてみよう。あおしんごうはみどりにみえるかあおにみえるか。しんごうによって、みどりがかったあおからきみどりまでばらつきがある', `
      ${bg(262, '#e9eef0')}${town(150, '#cfdde2', [[24, 40], [58, 66], [92, 30], [136, 54], [180, 26], [216, 62], [260, 44], [292, 74], [320, 36]])}<rect y="146" width="320" height="116" fill="${WALK}"/><path d="M0 154H320V186H0Z" fill="${ROAD}"/><path d="M0 170H320" stroke="${WHITE}" stroke-width="2" stroke-dasharray="12 9"/><rect y="186" width="320" height="4" fill="${CURB}"/>
      ${[0, 1, 2, 3].map(i => sg(43 + i * 78, i)).join('')}
      ${T(8, 28, 'あおっぽい', 13, '', 'start', 700)}${T(312, 28, 'きみどり', 13, '', 'end', 700)}${going(88, 24, 244, 24, '#8d9ca4', 3.4)}
      ${shadow(136, 230, 18, 3)}${shadow(186, 230, 18, 3)}${kid(136, 197, 1.6, { flip: -1, head: -18, top: '#6a98bd', bottom: '#5a5f70' })}${kid(186, 199, 1.5, { head: -18, top: '#c9634e', long: true, happy: true })}
      <g class="lb"><path d="M102 126L118 142L116 122ZM218 126L204 144L206 122Z" fill="${WHITE}"/><rect x="24" y="100" width="94" height="30" rx="15" fill="${WHITE}"/><rect x="204" y="100" width="82" height="30" rx="15" fill="${WHITE}"/>${T(71, 120, 'みどり？', 15)}${T(245, 120, 'あお？', 15)}</g>
      ${tag(160, 247, 'しんごうに よって ちがう', null, null, 13)}`);
  }

  // ---------- しん と ごう ----------
  add('word-shin-gou', '320 236', '「しん」はとおくまでとどくあいずやたより。「ごう」はおおごえやあいず、しるし。じしょはどちらのれいにも「しんごう」をあげている', `
    ${bg(236, SKY)}<rect x="160" width="160" height="236" fill="#f6e3c4"/><path d="M0 140Q50 112 100 128T160 122V190H0Z" fill="#a9c9a4"/><path d="M160 134Q230 116 320 130V190H160Z" fill="#c9d3a0"/><rect y="176" width="320" height="60" fill="${WALK}"/>
    <path d="M12 140V112H50V140Z" fill="#f3e6d6"/><path d="M40 140V112H50V140Z" fill="#dcc7a8"/><path d="M6 114L31 94L56 114Z" fill="#6a98bd"/><rect x="18" y="119" width="11" height="10" fill="#a9c8d4"/>
    <path d="M44 88Q70 50 112 96" stroke="${WHITE}" stroke-width="3.500" stroke-dasharray="7 6" fill="none"/><g transform="translate(78 78) rotate(8)"><path d="M-20 -13H22V16H-20Z" fill="#2a2924" opacity=".15"/><path d="M-22 -15H20V14H-22Z" fill="#f8f0de"/><path d="M-22 14L-4 -1H2L20 14Z" fill="#e6dac0"/><path d="M-22 -15L-1 3L20 -15Z" fill="#d9c9a8"/><circle cy="1" r="4" fill="#c9634e"/></g>
    ${shadow(128, 184, 15, 3)}${kid(128, 153, 1.5, { flip: -1, head: -16, top: '#e5b844', bottom: '#4f6f8c', long: true, happy: true, armN: [[0, -13], [7, -20], [11, -28]] })}
    ${shadow(200, 184, 17, 3)}${kid(200, 151, 1.6, { top: '#c9634e', bottom: '#5a5f70', happy: true, armN: [[0, -13], [6, -14], [13, -19]] })}<path d="M218 107L250 90V132L218 115Z" fill="#e5b844"/><path d="M218 112L250 113V132L218 115Z" fill="#c4972c"/><ellipse cx="250" cy="111" rx="6" ry="21" fill="#f8e3a0"/><path d="M264 101q7 10 0 20M276 94q12 17 0 34M288 87q17 24 0 48" stroke="#c9634e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M160 0V190" stroke="${WHITE}" stroke-width="3"/>
    ${T(80, 33, 'しん', 22, '', 'middle', 700)}${T(240, 33, 'ごう', 22, '', 'middle', 700)}${T(66, 200, 'とどく あいず', 13)}${T(244, 200, 'こえの あいず', 13)}${tag(160, 220, 'どちらも あいず', null, null, 14)}`);

  // ---------- はなれて いても ----------
  add('word-distance', '320 240', 'しんは、てがみのしんしょやいんしんとおなじじで、はなれたところへとどくしらせ。ごうはごうれいやごうほうのように、こえやおとでだすあいず', `
    ${bg(240, SKY)}${cloud(46, 34, 0.7)}${cloud(296, 50, 0.55)}<path d="M96 156L150 104L186 138L214 118L250 156Z" fill="#b5cdd2"/><rect y="150" width="320" height="90" fill="#8fc0dc"/><path d="M130 168h22M176 160h16M160 184h26M196 176h12" stroke="#cfe6f0" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M0 240V136Q50 124 112 138L126 160L118 188L134 240Z" fill="#a89478"/><path d="M0 154V136Q50 124 112 138L117 146Q60 136 0 154Z" fill="#7fb08a"/><path d="M320 240V136Q280 126 232 138L218 162L226 190L208 240Z" fill="#98846a"/><path d="M320 152V136Q280 126 232 138L227 146Q280 138 320 152Z" fill="#7fb08a"/>
    ${person(88, 136, 1.3, { top: '#6a98bd', bottom: '#5a5f70', mouth: 'M-2 -28Q0 -25 2 -28Z', arm: arms('#6a98bd', '#f3cfae', DOWN, [[6, -21], [11, -26], [12, -33]]) })}<path d="M102 98L112 50" stroke="#8a6449" stroke-width="3.500" stroke-linecap="round"/><path d="M112 50Q126 42 136 52T158 54L153 80Q142 84 132 76T106 78Z" fill="#c9634e"/><path d="M106 78L109 64Q124 60 134 67T155 68L153 80Q142 84 132 76T106 78Z" fill="#a84c39"/>
    <circle cx="20" cy="104" r="22" fill="#f7e08a" opacity=".45"/><path d="M18 78h4v14h-4z" fill="#5d6c75"/><path d="M10 92h20l3 26H7z" fill="#4a5a63"/><path d="M13 96h14l2 18H11z" fill="#f7e08a"/><path d="M5 118h30v5H5zM18 123h4v12h-4z" fill="#36424a"/>
    <path d="M42 116h24v20h-24z" fill="#a84c39"/><path d="M58 116h8v20h-8z" fill="#8e3b30"/><ellipse cx="54" cy="116" rx="12" ry="4" fill="#f8f0de"/><path d="M48 106q-4 -4 0 -9M60 106q4 -4 0 -9" stroke="#c97f3e" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    ${person(272, 134, 1.3, { top: '#e5b844', bottom: '#4f6f8c', long: true, arm: arms('#e5b844', '#f3cfae', [[-6, -21], [-12, -27], [-14, -36]], DOWNR) })}
    <path d="M168 62Q206 52 236 78" stroke="#e09d62" stroke-width="5" stroke-dasharray="9 7" fill="none" stroke-linecap="round"/><path d="M247 90L229 86L243 72Z" fill="#e09d62"/>
    ${tag(176, 24, 'はなれて いても とどく', null, null, 13)}${tag(160, 216, 'はた・ひかり・おとで あいず', null, null, 13)}`);

  // ---------- 1881ねんの じしょ ----------
  add('word-1881', '320 236', '1881ねんのぐんたいのことばのじしょ「ごこくたいしょうへいごじしょ」が、しんごうのふるいれい。いみは、ひかり・かたち・いろ・でんぱ・おとのふごうでいしをつうじあうこと', `
    ${bg(236, '#efe0c4')}<path d="M0 30H320M0 92H320" stroke="#e3d0ac" stroke-width="2"/><rect y="152" width="320" height="84" fill="#a97b55"/><rect y="152" width="320" height="5" fill="#c49a70"/>
    ${shadow(82, 184, 66, 7)}<path d="M30 28H126L134 36V182H38L30 174Z" fill="#e6dac0"/><path d="M126 34L134 40V182H126ZM36 174H134V182H42Z" fill="#cdbf9f"/><path d="M22 22H124V174H22Z" fill="#4f6f8c"/><path d="M22 22H34V174H22Z" fill="#3f5a7c"/><path d="M27 40v0M27 70v0M27 100v0M27 130v0M27 156v0" stroke="#efe8d8" stroke-width="4" stroke-linecap="round"/><rect x="46" y="34" width="66" height="66" fill="#f3e6d6"/>${T(79, 62, 'へいご', 15, '', 'middle', 700)}${T(79, 86, 'じしょ', 15, '', 'middle', 700)}<path d="M42 148H116V166H42Z" fill="none"/>
    <path d="M50 118h62v24h-62z" fill="#f8efdc"/>${T(81, 135, 'しんごう', 13.5, '', 'middle', 700)}
    ${[24, 58, 92, 126].map((y, i) => `<path d="M170 ${y - 14}h140v28h-140z" fill="#f8efdc"/><path d="M170 ${y + 11}h140v3h-140z" fill="#d9c4a2"/>${T(212, y + 4, ['ひかり', 'かたち・いろ', 'おと', 'でんぱ'][i], 13, '', 'start')}`).join('')}
    <circle cx="190" cy="24" r="11" fill="#f7e08a" opacity=".6"/><path d="M184 17h12l2 14h-16z" fill="#4a5a63"/><path d="M186.500 19.500h7l1 9h-9z" fill="#f2cf6b"/>
    <path d="M178 48v20M202 48v20" stroke="#8a6449" stroke-width="2.200" stroke-linecap="round"/><path d="M178 48h11v10h-11z" fill="#c9634e"/><path d="M202 48l-10 5l10 5z" fill="#4f7fa8"/>
    <path d="M176 90h12l12 -7v18l-12 -7h-12z" fill="#e5b844"/><path d="M188 94h12v7l-12 -7z" fill="#c4972c"/><path d="M204 88q3 4 0 8" stroke="#c9634e" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M190 136V120M184 136L190 122L196 136" stroke="#5d6c75" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="190" cy="118" r="2.500" fill="#c9634e"/><path d="M183 113q-3 5 0 10M197 113q3 5 0 10M178.500 111q-4.500 7 0 14M201.500 111q4.500 7 0 14" stroke="#8a78b8" stroke-width="1.800" fill="none" stroke-linecap="round"/>
    ${tag(240, 176, 'で いしを つたえる', null, null, 13)}${tag(82, 200, '1881ねん', null, null, 13)}${tag(82, 223, 'ぐんたいの ことば')}
    <path d="M240 143v14" stroke="#e09d62" stroke-width="5"/><path d="M232 154h16l-8 10z" fill="#e09d62"/>`);

  // ---------- 1909ねんの しんごう ----------
  add('word-1909', '320 232', '1909ねん、なつめそうせきは「しんごうのとうこうはあおでもあかでも」とかいた。どうろにでんきのしんごうがつく1930ねんよりまえに、しんごうのいろをあおとあかとよんでいた', `
    ${bg(232, '#8f9494')}<path d="M0 0H320V70H0Z" fill="#84898a"/>${town(168, '#7f8485', [[0, 60], [34, 104], [70, 80], [150, 96], [190, 124], [236, 86], [280, 112], [320, 92]])}<path d="M46 80h9v14h-9zM206 58h9v14h-9zM294 74h9v14h-9z" fill="#c9b878" opacity=".45"/><rect y="164" width="320" height="68" fill="#6e7272"/>
    <circle cx="72" cy="46" r="30" fill="#c9634e" opacity=".18"/><circle cx="72" cy="84" r="30" fill="#3f9f98" opacity=".2"/><path d="M68 104h8v82h-8z" fill="#5a6062"/><path d="M58 186l5 -10h18l5 10z" fill="#4f5557"/><rect x="52" y="24" width="40" height="82" rx="8" fill="#4f5557"/><circle cx="72" cy="46" r="12" fill="#a8685c"/><circle cx="72" cy="84" r="12" fill="#5c918c"/>
    ${shadow(134, 184, 13, 3)}<g opacity=".85">${gent(134, 184, 1.35, '#4f5557')}</g>
    <path d="M-10 70Q60 54 130 70T330 62V84Q230 74 150 88T-10 90ZM-10 118Q70 104 170 120T330 112V140Q240 130 150 142T-10 138ZM-10 20Q100 8 330 24V38Q170 28 -10 36ZM-10 164Q90 152 200 166T330 160V180Q220 176 120 184T-10 180Z" fill="#dfe2e0" opacity=".36"/>
    ${tag(218, 58, 'きりで くらい', null, null, 13)}${tag(222, 98, '「あおでも あかでも」', null, null, 13)}
    ${T(160, 204, '1909ねん そうせきの ぶん', 14, WHITE, 'middle', 700)}${T(160, 223, 'でんきの しんごうき（1930ねん）より まえ', 12, WHITE)}`);

  // ---------- シグヌムから シグナルへ ----------
  {
    const lb = (x, y, s, t) => `${T(x, y, s, 15, '', 'middle', 700)}${t ? T(x, y + 17, t, 12.5) : ''}`;
    add('word-signum', '320 270', 'えいごのシグナルは、ラテンごのシグヌム（しるし）から、シグナリス、シグナーレをとおって、15せいきにえいごにはいった。サイン（しるし）となかま', `
      ${bg(270, '#d3e0c0')}<path d="M0 0H320V34Q200 60 0 40Z" fill="#dcebee"/><path d="M0 196Q160 170 320 200V270H0Z" fill="#c4d6b4"/>${tree(292, 70, 1)}${tree(24, 146, 0.9, '#7fb08a')}${tree(300, 176, 0.8, '#7fb08a')}
      <path d="M58 60C190 40 290 84 210 112S40 136 96 176S230 188 262 234" stroke="#c2aa86" stroke-width="28" fill="none"/><path d="M58 58C190 38 290 82 210 110S40 134 96 174S230 186 262 232" stroke="${WALK}" stroke-width="25" fill="none"/>
      <path d="M146 53l9 5l-10 5zM140 122l-10 3l8 7zM168 187l9 6l-11 3z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>
      <path d="M20 30H124V80H20Z" fill="#a5a29b"/><path d="M17 26H121V76H17Z" fill="#d8d5cd"/><path d="M17 26H121V30H17Z" fill="#efece4"/>${lb(69, 48, 'シグヌム', '（しるし）')}
      <path d="M170 82H296V132H170Z" fill="#cdb78f"/><path d="M168 78H292V128H168Z" fill="#f3e2c2"/><path d="M162 76q6 -5 6 4v48q0 8 -6 3zM298 76q-6 -5 -6 4v48q0 8 6 3z" fill="#c9a27c"/>${lb(230, 99, 'シグナリス', '（しるしの）')}
      <path d="M42 146H146V186H42Z" fill="#6b4a35"/><path d="M40 142H142V182H40Z" fill="#a97b55"/><path d="M46 142H52V182H46Z" fill="#e5b844"/>${T(97, 167, 'シグナーレ', 15, WHITE, 'middle', 700)}
      <path d="M200 206H304V256H200Z" fill="#cdbf9f"/><path d="M196 202H300V252H196Z" fill="#4f7fa8"/><path d="M196 202H204V252H196Z" fill="#3f6a90"/>${T(252, 224, 'シグナル', 15.5, WHITE, 'middle', 700)}${T(252, 242, '15せいき', 12.5, WHITE)}
      <path d="M158 134H184" stroke="none"/>${tag(160, 20, 'ラテンご', null, null, 13)}${tag(162, 214, 'えいご', null, null, 13)}${tag(88, 246, 'サイン（しるし）と なかま')}`);
  }

  // ---------- 1960ねんの しんごうき ----------
  add('word-law-1960', '320 258', '1960ねんのどうろこうつうほうでは、しんごうきは「ひとのちからまたはでんき」でうごかし「もじまたはとうか」でしらせるもの。てでまわすトマレ・ススメのいたもはいるかきかただった', `
    ${bg(258, '#f3e6d6')}${cloud(150, 60, 0.5)}<path d="M0 170V116H44V170ZM280 170V104H320V170Z" fill="#e0cbb0"/><path d="M-6 118L22 96L50 118ZM274 106L300 84L326 106Z" fill="#8f9694"/><path d="M118 170V126H206V170Z" fill="#e6d6bd"/><path d="M112 128L124 110H200L212 128Z" fill="#a5aba8"/>
    <rect y="166" width="320" height="92" fill="${WALK}"/><path d="M0 176H320V200H0Z" fill="#8f9694"/><path d="M0 188H320" stroke="${WHITE}" stroke-width="2" stroke-dasharray="11 9"/>${car(164, 196, 0.62, ...YEL)}
    ${shadow(66, 206, 14, 3)}${wood(66, 206, 150, 8)}${board(66, 70, 84, 'トマレ', RD, 22)}${board(66, 112, 84, 'ススメ', GR, 22)}${cop(100, 208, 1.4, [[-6, -21], [-14, -22], [-21, -25]], DOWNR, true)}
    <path d="M120 66Q136 88 124 110" stroke="#e09d62" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M116 120L118 105L131 112Z" fill="#e09d62"/>
    ${shadow(250, 206, 14, 3)}${pole(250, 206, 156, 8)}${bar(226, 250, 58, 5)}${vsig(222, 96, 0.9, 'g')}
    ${T(160, 28, '1960ねんの しんごうき', 15.5, '', 'middle', 700)}${tag(78, 222, 'ひとが まわす もじ')}${tag(244, 222, 'でんきの ひかり')}${T(160, 249, 'どちらも なかま', 13.5, '', 'middle', 700)}`);

  // ---------- いまの しんごうき ----------
  add('word-law-now', '320 240', 'いまのどうろこうつうほうでは、しんごうきはでんきでうごかし、とうか（あかり）でしらせるそうちだけ', `
    ${bg(240, SKY)}<rect width="126" height="240" fill="#e6dac0"/><rect y="180" width="126" height="60" fill="#c9a27c"/><rect y="177" width="126" height="5" fill="${WHITE}"/><path d="M24 182h80v10h-80z" fill="#b99b76"/><path d="M24 192h80v8h-80z" fill="#a97b55"/>
    ${wood(64, 184, 126, 7)}${board(64, 66, 88, 'トマレ', '#b08a80', 22)}${board(64, 108, 88, 'ススメ', '#8a9f94', 22)}<path d="M78 134L106 162M106 134L78 162" stroke="${WHITE}" stroke-width="13" stroke-linecap="round"/><path d="M78 134L106 162M106 134L78 162" stroke="#c9634e" stroke-width="8" stroke-linecap="round"/>
    <path d="M126 0h4v240h-4z" fill="${WHITE}"/>${cloud(170, 104, 0.6)}<path d="M130 186V136H152V120H178V150H214V112H244V140H276V104H300V130H320V186Z" fill="${FAR}"/><rect x="130" y="180" width="190" height="60" fill="${WALK}"/><path d="M130 180H320V206H130Z" fill="${ROAD}"/><path d="M130 193H320" stroke="${WHITE}" stroke-width="2" stroke-dasharray="11 9"/>${car(170, 201, 0.66, ...BLUE)}
    ${shadow(296, 212, 14, 3)}${pole(296, 212, 196, 9)}${bar(212, 296, 30, 6)}${hsig(212, 62, 1.24, 'g')}<path d="M212 30V40" stroke="#74848c" stroke-width="5"/>
    <path d="M320 14L296 22V136" stroke="#e5b844" stroke-width="3" fill="none"/><rect x="284" y="126" width="24" height="34" rx="3" fill="#e6eaea"/><path d="M300 126h8v34h-8z" fill="#c3ccd0"/><path d="M298 131l-8 13h6l-3 11l9 -14h-6l4 -10z" fill="#e5a23c"/>
    <path d="M172 92L166 102M152 82L142 88M146 60H136M194 92V102" stroke="#25a58c" stroke-width="3.400" stroke-linecap="round"/>
    ${tag(64, 220, 'いまは はいらない', null, null, 12)}${tag(222, 224, 'でんきで ひかる', null, null, 14)}`);
})();
