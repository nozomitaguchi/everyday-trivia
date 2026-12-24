// 場面の図 おうちのなか：でんぱどけい（cr）の つづきと かんでんち（bb・bt）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const lb = s => `<g class="lb">${s}</g>`;
  const pol = (x, y, r, deg) => { const a = deg * Math.PI / 180; return [f1(x + r * Math.sin(a)), f1(y - r * Math.cos(a))]; };
  const hand = (x, y, r, deg, w, c = INK) => `<path d="M${x} ${y}L${pol(x, y, r, deg).join(' ')}" stroke="${c}" stroke-width="${f1(w)}" stroke-linecap="round"/>`;
  // とけい。h じ m ふん（みじかい はりは ふんの ぶんも すすむ）
  const clock = (x, y, r, h, m, o = {}) => {
    const { rim = '#6a98bd', dk = '#436f95', nums = false, sec = null, face = WHITE, drop = true } = o, R = r * 1.17;
    const tk = Array.from({ length: 12 }, (_, i) => `M${pol(x, y, r * 0.93, i * 30).join(' ')}L${pol(x, y, r * (i % 3 ? 0.85 : 0.79), i * 30).join(' ')}`).join('');
    return `${drop ? `<circle cx="${f1(x + r * 0.09)}" cy="${f1(y + r * 0.12)}" r="${f1(R)}" fill="#2a2924" opacity=".15"/>` : ''}<circle cx="${x}" cy="${y}" r="${f1(R)}" fill="${dk}"/><circle cx="${f1(x - r * 0.03)}" cy="${f1(y - r * 0.04)}" r="${f1(R * 0.96)}" fill="${rim}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#d9d3c4"/><circle cx="${f1(x + r * 0.015)}" cy="${f1(y + r * 0.03)}" r="${f1(r * 0.97)}" fill="${face}"/><path d="${tk}" stroke="${INK}" stroke-width="${f1(Math.max(1, r * 0.04))}"/>${nums ? lb(Array.from({ length: 12 }, (_, i) => { const p = pol(x, y, r * 0.67, (i + 1) * 30); return T(p[0], f1(p[1] + 4.2), i + 1, 11.5, '', 'middle', 700); }).join('')) : ''}${hand(x, y, r * (nums ? 0.36 : 0.44), (h % 12 + m / 60) * 30, Math.max(2, r * 0.1))}${hand(x, y, r * (nums ? 0.53 : 0.72), m * 6, Math.max(1.5, r * 0.065))}${sec == null ? '' : hand(x, y, r * 0.78, sec * 6, 1.4, '#c9634e')}<circle cx="${x}" cy="${y}" r="${f1(Math.max(1.6, r * 0.075))}" fill="${sec == null ? INK : '#c9634e'}"/>`;
  };
  // みぎへ すすむ でんぱ
  const waves = (x, y, n, c = '#8fc0dc', dir = 1, w = 3, o = 1) => `<path d="${Array.from({ length: n }, (_, i) => `M${x + dir * i * 10} ${y - 7 - i * 4}q${dir * (5 + i * 2)} ${7 + i * 4} 0 ${14 + i * 8}`).join('')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
  // でんぱの とう。(x, y) が ねもと
  const tower = (x, y, h, c = '#dfe6e8') => { const w = h * 0.17; return `<path d="M${f1(x - w)} ${y}L${x} ${y - h}L${f1(x + w)} ${y}M${f1(x - w * 0.8)} ${f1(y - h * 0.2)}L${f1(x + w * 0.55)} ${f1(y - h * 0.45)}L${f1(x - w * 0.32)} ${f1(y - h * 0.68)}M${f1(x + w * 0.8)} ${f1(y - h * 0.2)}L${f1(x - w * 0.55)} ${f1(y - h * 0.45)}L${f1(x + w * 0.32)} ${f1(y - h * 0.68)}M${f1(x - w * 0.8)} ${f1(y - h * 0.2)}H${f1(x + w * 0.8)}M${f1(x - w * 0.55)} ${f1(y - h * 0.45)}H${f1(x + w * 0.55)}" fill="none" stroke="${c}" stroke-width="${f1(Math.max(1.4, h * 0.028))}" stroke-linejoin="round"/><circle cx="${x}" cy="${y - h}" r="${f1(h * 0.09)}" fill="#c9634e" opacity=".35"/><circle cx="${x}" cy="${y - h}" r="${f1(Math.max(2.4, h * 0.05))}" fill="#c9634e"/>`; };
  const rack = (x, y, w, h, c = '#b7c3ca', d = '#8d9ca4') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${d}"/><rect x="${x}" y="${y}" width="${f1(w * 0.84)}" height="${h}" rx="2" fill="${c}"/><rect x="${f1(x + w * 0.12)}" y="${f1(y + h * 0.13)}" width="${f1(w * 0.6)}" height="${f1(h * 0.22)}" rx="1" fill="#33464f"/><path d="M${f1(x + w * 0.2)} ${f1(y + h * 0.24)}h${f1(w * 0.36)}" stroke="#8fd0a8" stroke-width="1.4"/><circle cx="${f1(x + w * 0.26)}" cy="${f1(y + h * 0.5)}" r="${f1(w * 0.09)}" fill="#5f9f7f"/><circle cx="${f1(x + w * 0.56)}" cy="${f1(y + h * 0.5)}" r="${f1(w * 0.09)}" fill="#e5b844"/><path d="M${f1(x + w * 0.16)} ${f1(y + h * 0.7)}h${f1(w * 0.52)}M${f1(x + w * 0.16)} ${f1(y + h * 0.82)}h${f1(w * 0.52)}" stroke="${d}" stroke-width="1.4"/>`;
  const ok = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><path d="M${x - r * 0.45} ${y}l${f1(r * 0.33)} ${f1(r * 0.36)}l${f1(r * 0.56)} ${f1(-r * 0.68)}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ng = (x, y, r = 9) => { const d = f1(r * 0.4); return `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/><path d="M${x - d} ${y - d}L${x + d} ${y + d}M${x + d} ${y - d}L${x - d} ${y + d}" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`; };
  // もじばんの でんぱの しるし
  const mark = (x, y, s = 1, c = '#4f7fa8') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0a5 5 0 0 1 10 0M-9 -2a9.500 9.500 0 0 1 18 0" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/><circle cy="2" r="2" fill="${c}"/></g>`;
  const dig = (x, y, w, h, s, hot, size = 14) => `<rect x="${x}" y="${y + 3}" width="${w}" height="${h}" rx="5" fill="${hot ? '#8e3f30' : '#22282b'}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${hot ? '#c9634e' : '#3f4a50'}"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="3" fill="${hot ? '#b04f3c' : '#22282b'}"/>${lb(T(x + w / 2, f1(y + h / 2 + size * 0.36), s, size, hot ? '#fff' : '#f2cf6b', 'middle', 700))}`;
  const earth = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${f1(r) / 20})"><circle r="20" fill="#6aa7c9"/><path d="M-13 -12Q-4 -20 2 -15Q3 -8 -5 -6Q-6 1 -12 1Q-18 -3 -13 -12ZM2 2Q9 -3 14 3Q13 11 7 15Q2 12 2 2ZM8 -14Q15 -11 17 -5Q11 -5 8 -14Z" fill="#8fb88a"/><path d="M8 -18.300A20 20 0 0 1 -6 19Q14 12 8 -18.300Z" fill="#2f5f80" opacity=".25"/></g>`;
  const bolt = (x, y, s = 1, c = '#e5b844') => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -14L-7 2H-1L-4 14L8 -3H1Z" fill="${c}" stroke="${c}" stroke-width="1.500" stroke-linejoin="round"/>`;
  // かんでんち。(x, y) は そこの まんなか。rot=90 で プラスが みぎ。flip で ひだり
  const GR = ['#4f9675', '#6db08f', '#377357'], BL = ['#5b88b3', '#86acd0', '#406a92'], MN = ['#5a6166', '#7d868b', '#41474b'];
  const put = (x, y, rot, s, flip) => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}${rot ? ` rotate(${rot})` : ''}">${s}</g>`;
  const cell = (x, y, w, h, c = GR, rot = 0, flip = false, sign = true) => {
    const a = w / 2, g = f1(h * 0.24), k = f1(Math.min(w * 0.18, 9)), cy = f1(-h + g / 2 + 0.5);
    return put(x, y, rot, `<rect x="${f1(-w * 0.17)}" y="${f1(-h - w * 0.13 - 1)}" width="${f1(w * 0.34)}" height="${f1(w * 0.13 + 4)}" rx="1.500" fill="#cfd9dc"/><rect x="${f1(w * 0.05)}" y="${f1(-h - w * 0.13 - 1)}" width="${f1(w * 0.12)}" height="${f1(w * 0.13 + 4)}" rx="1" fill="#9aa8ae"/><rect x="${-a}" y="${-h}" width="${w}" height="${h}" rx="${f1(Math.min(4, w * 0.12))}" fill="#c7d1d5"/><rect x="${-a}" y="${f1(-h + 1.5)}" width="${w}" height="${f1(h - 4.5)}" rx="1.500" fill="${c[0]}"/><rect x="${f1(a - w * 0.24)}" y="${f1(-h + 1.5)}" width="${f1(w * 0.24)}" height="${f1(h - 4.5)}" fill="${c[2]}"/><rect x="${f1(-a + w * 0.12)}" y="${f1(-h + g + 4)}" width="${f1(w * 0.13)}" height="${f1(h - g - 12)}" rx="${f1(w * 0.06)}" fill="${c[1]}"/><rect x="${-a}" y="${f1(-h + 1.5)}" width="${w}" height="${g}" fill="#d9ae4c"/><rect x="${f1(a - w * 0.24)}" y="${f1(-h + 1.5)}" width="${f1(w * 0.24)}" height="${g}" fill="#b48c33"/>${sign ? `<path d="M${-k} ${cy}H${k}M0 ${f1(cy - k)}V${f1(cy + k)}" stroke="${INK}" stroke-width="${f1(Math.max(1.6, w * 0.06))}" stroke-linecap="round"/>` : ''}`, flip);
  };
  const ZN = '#a9c0cc', ZD = '#7f9aa8', BK = '#2f3336', BR = '#e0b04a';
  const dots = (x, y, w, h, c = '#e6eef1') => { let d = ''; for (let j = 0, v = y + 5; v < y + h - 3; j++, v += 8) for (let u = x + (j % 2 ? 8 : 4); u < x + w - 2; u += 8) d += `M${f1(u)} ${f1(v)}h.1`; return `<path d="${d}" stroke="${c}" stroke-width="4.200" stroke-linecap="round"/>`; };
  // きった ところ：マンガン（あえんが そと）
  const mnCut = (x, y, w, h, rot = 0) => { const a = w / 2, t = f1(w * 0.11), i = a - t; return put(x, y, rot, `<rect x="${-a}" y="${-h}" width="${w}" height="${h}" rx="5" fill="${ZN}"/><path d="M${a - t} ${-h}H${a - 5}Q${a} ${-h} ${a} ${-h + 5}V-5Q${a} 0 ${a - 5} 0H${-a + 6}L${-i} ${-t}H${i}Z" fill="${ZD}"/><rect x="${-i}" y="${f1(-h + 3)}" width="${f1(i * 2)}" height="${f1(h - t - 3)}" fill="${BK}"/><rect x="${-i}" y="${-h}" width="${f1(i * 2)}" height="9" fill="#c79a6a"/><rect x="${f1(-w * 0.09)}" y="${f1(-h - 5)}" width="${f1(w * 0.18)}" height="${f1(h * 0.86)}" rx="3" fill="#6d757a"/><rect x="${f1(-w * 0.05)}" y="${f1(-h + 6)}" width="${f1(w * 0.05)}" height="${f1(h * 0.7)}" rx="2" fill="#929ba0"/><rect x="${f1(-w * 0.17)}" y="${f1(-h - 9)}" width="${f1(w * 0.34)}" height="9" rx="2" fill="#cfd9dc"/><rect x="${f1(w * 0.05)}" y="${f1(-h - 9)}" width="${f1(w * 0.12)}" height="9" rx="1.500" fill="#9aa8ae"/>`); };
  // アルカリ（あえんが なか）
  const alCut = (x, y, w, h, rot = 0) => { const a = w / 2, t = f1(w * 0.055), b = f1(w * 0.2), g = f1(w * 0.23), top = -h + t; return put(x, y, rot, `<rect x="${f1(-w * 0.17)}" y="${f1(-h - 8)}" width="${f1(w * 0.34)}" height="12" rx="2" fill="#b1bdc2"/><rect x="${-a}" y="${-h}" width="${w}" height="${h - 5}" rx="4" fill="#b1bdc2"/><rect x="${f1(a - t)}" y="${f1(-h + 4)}" width="${t}" height="${h - 9}" fill="#84939b"/><rect x="${f1(-a + t)}" y="${f1(top)}" width="${f1(w - 2 * t)}" height="${f1(h - t - 14)}" fill="${BK}"/><rect x="${f1(-g - 3.5)}" y="${f1(-h + t + 6)}" width="${f1(2 * g + 7)}" height="${f1(h - t - 20)}" rx="3" fill="${WHITE}"/><rect x="${-g}" y="${f1(-h + t + 9)}" width="${2 * g}" height="${f1(h - t - 23)}" rx="2" fill="${ZN}"/>${dots(-g, -h + t + 9, 2 * g, h - t - 23)}<rect x="${f1(-a + t)}" y="-14" width="${f1(w - 2 * t)}" height="9" fill="#c79a6a"/><rect x="${f1(-w * 0.035)}" y="${f1(-h * 0.76)}" width="${f1(w * 0.07)}" height="${f1(h * 0.76 - 2)}" rx="2" fill="${BR}"/><rect x="${f1(-a + t)}" y="-5" width="${f1(w - 2 * t)}" height="5" rx="1.500" fill="#cfd9dc"/>`); };
  const sig = (x, y, s, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${s === '+' ? '#c9634e' : '#4f7fa8'}"/><path d="M${x - r * 0.5} ${y}h${r}${s === '+' ? `M${x} ${y - r * 0.5}v${r}` : ''}" stroke="#fff" stroke-width="${f1(r * 0.27)}" stroke-linecap="round"/>`;
  const table = (h, y, wall, top = '#cfa679', d = '#b58a5f') => `${bg(h, wall)}<rect y="${y}" width="320" height="${h - y}" fill="${top}"/><rect y="${y}" width="320" height="4" fill="#e2c096"/><path d="M0 ${y + 24}H320M0 ${y + 48}H320" stroke="${d}" stroke-width="1.500" opacity=".5"/>`;
  const lines = (cx, y, a, w, size = 12) => lb(`<rect x="${f1(cx - w / 2)}" y="${y}" width="${w}" height="${a.length * 16 + 7}" rx="10" fill="${WHITE}"/>${a.map((s, i) => T(cx, y + 15 + i * 16, s, size)).join('')}`);
  const lead = (x, y, tx, ty) => lb(`<path d="M${x} ${y}L${tx} ${ty}" stroke="${INK}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>`);

  // ---------- でんぱどけい ----------
  add('cr-window', '320 252', 'ビルの なかや ちか、こうあつせんや でんしゃの かせんの ちかく、のりものの なかは うけにくい。そうしんじょの ほうに むいた まどの そばに おく', `
    ${room(252, 132, '#ecdfc9', '#cfa87c')}
    <path d="M0 0H92V128L0 150Z" fill="#2a2924" opacity=".12"/>
    <rect x="206" y="14" width="102" height="88" rx="2" fill="${WHITE}"/><rect x="212" y="20" width="90" height="76" fill="#bcdbe3"/><path d="M212 82Q250 58 302 74V96H212Z" fill="#8fb88a"/>${tower(266, 72, 44, '#6f7f88')}<path d="M241 20V96" stroke="${WHITE}" stroke-width="4"/><rect x="202" y="102" width="110" height="6" fill="#d9c4a2"/>
    ${waves(234, 48, 4, '#4f7fa8', -1, 3)}
    ${clock(160, 74, 26, 10, 10)}${ok(183, 54, 10)}
    ${clock(48, 74, 26, 10, 10, { rim: '#8d9ca4', dk: '#6d7a82' })}${ng(71, 54, 10)}
    ${tag(48, 24, 'へやの おく')}${tag(146, 24, 'まどの そば')}${tag(248, 121, 'そうしんじょの ほう')}
    <rect y="148" width="320" height="104" fill="#5d6f7a"/>${lb(T(160, 164, 'うけにくい ところ', 12.5, WHITE))}
    <path d="M4 172H78V230H4ZM83 172H157V230H83ZM162 172H236V230H162ZM241 172H316V230H241Z" fill="#cfe0e4"/>
    <rect x="4" y="206" width="74" height="24" fill="#a98f6b"/><rect x="18" y="176" width="46" height="30" fill="#8d9ca4"/><path d="M23 181h8v5h-8zM37 181h8v5h-8zM51 181h8v5h-8zM23 192h8v5h-8zM37 192h8v5h-8zM51 192h8v5h-8z" fill="#f2dfa0"/><rect x="18" y="209" width="46" height="17" fill="#efe0c2"/>${clock(41, 217.500, 5.500, 10, 10, { drop: false })}
    <path d="M83 222H157V230H83Z" fill="#8fb88a"/><path d="M83 186Q100 192 120 186Q140 192 157 186M83 196Q100 202 120 196Q140 202 157 196" stroke="#4a4f52" stroke-width="1.300" fill="none"/><path d="M110 224L118 176H122L130 224M105 186H135M103 196H137M112 212L127 200M128 212L113 200" stroke="#6f7f88" stroke-width="2.200" fill="none"/>
    <path d="M162 224H236V230H162Z" fill="#8a7a69"/><path d="M162 181H236" stroke="#4a4f52" stroke-width="1.600"/><path d="M192 196L200 188L192 181H208" stroke="#4a4f52" stroke-width="1.600" fill="none"/><rect x="170" y="195" width="66" height="27" rx="3" fill="#dfe6e8"/><rect x="170" y="212" width="66" height="4" fill="#5f9f7f"/><path d="M175 199h12v9h-12zM192 199h12v9h-12zM209 199h12v9h-12z" fill="#5b7f9a"/><path d="M178 223h8M214 223h8" stroke="#3a3f42" stroke-width="4"/>
    <path d="M241 222H316V230H241Z" fill="#7a7f82"/><rect x="248" y="184" width="60" height="38" rx="5" fill="#c9634e"/><rect x="252" y="189" width="52" height="17" rx="2" fill="#fbf1d9"/>${clock(278, 197.500, 6, 10, 10, { drop: false })}<circle cx="262" cy="222" r="5" fill="#3a3f42"/><circle cx="294" cy="222" r="5" fill="#3a3f42"/>
    ${lb(T(41, 244, 'ビル・ちか', 11.5, WHITE) + T(120, 244, 'こうあつせん', 11.5, WHITE) + T(199, 244, 'かせん', 11.5, WHITE) + T(278, 244, 'のりもの', 11.5, WHITE))}`);

  add('cr-leap', '320 226', 'げんしどけいの じこくと ちきゅうの まわりかたの じこくの ずれを なおす ため、ときどき 1びょうを たして きた。2017ねん 1がつ 1にちが 27かいめ', `
    ${bg(226, '#cfe3ea')}${cloud(160, 18, 0.7)}
    <path d="M0 96H22V78H50V96H84V66H112V96H210V72H236V88H262V60H290V96H320V196H0Z" fill="#a9c3cd"/>
    ${rack(28, 18, 38, 54)}${earth(262, 44, 26)}<path d="M242 14A36 36 0 0 1 292 22" fill="none" stroke="#e09d62" stroke-width="4" stroke-linecap="round"/><path d="M297 29l-11 -2l8 -9z" fill="#e09d62"/>
    <path d="M76 50H222" stroke="#c97f3e" stroke-width="3" stroke-dasharray="6 5"/>
    ${tag(149, 50, 'じこくの ずれ')}
    ${lb(T(47, 88, 'げんしどけい', 12) + T(262, 88, 'ちきゅう', 12))}
    <rect y="188" width="320" height="38" fill="#8a7258"/><rect x="4" y="104" width="312" height="50" rx="6" fill="#6f7f88"/><path d="M30 154h10v34h-10zM280 154h10v34h-10z" fill="#5d6c75"/>
    ${dig(9, 111, 72, 34, '8:59:58')}${dig(85, 111, 72, 34, '8:59:59')}${dig(161, 107, 74, 40, '8:59:60', true, 15)}${dig(239, 111, 72, 34, '9:00:00')}
    ${tag(208, 172, 'うるうびょうを たす', 198, 147)}
    ${tag(78, 172, 'にほんの じこく', null, null, 11.5)}
    ${lb(T(160, 212, '2017ねん 1がつ 1にち（27かいめ）', 13.5, WHITE))}`);

  add('cr-leap-end', '320 232', '2026ねん 10がつの こくさいどりょうこうそうかいで、2027ねん 5がつ 20かから、ちきゅうの まわりかたの じこくと せかいの じこくの さを さいだい 3600びょうまで ゆるす ことが きまった。うるうびょうは これから すうせいき しない', `
    ${bg(232, '#dbe3e0')}<path d="M0 0H320V14Q300 26 280 14Q260 26 240 14Q220 26 200 14Q180 26 160 14Q140 26 120 14Q100 26 80 14Q60 26 40 14Q20 26 0 14Z" fill="#4f7fa8"/><path d="M0 0H12V170H0ZM308 0H320V170H308Z" fill="#406a92"/>
    <rect y="166" width="320" height="66" fill="#b58d64"/><rect y="166" width="320" height="5" fill="#d3b083"/>
    <rect x="22" y="52" width="112" height="88" rx="4" fill="${WHITE}"/><rect x="186" y="52" width="112" height="88" rx="4" fill="${WHITE}"/><path d="M40 140L34 168M116 140L122 168M204 140L198 168M280 140L286 168" stroke="#94694a" stroke-width="4" stroke-linecap="round"/>
    ${dig(38, 60, 80, 34, '8:59:60', true, 16)}<path d="M36 100L120 56" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${lb(T(78, 118, 'うるうびょう', 13) + T(78, 134, 'すうせいき なし', 12))}
    ${arrow(172, 96, 90, 22, '#e09d62', 9)}
    ${rack(196, 60, 24, 36)}${earth(274, 78, 17)}<path d="M226 78H251" stroke="#c97f3e" stroke-width="3"/><path d="M223 78l7 -5v10zM254 78l-7 -5v10z" fill="#c97f3e"/>
    ${lb(T(242, 116, 'ずれは さいだい', 12) + T(242, 133, '3600びょうまで', 13, '', 'middle', 700))}
    ${tag(160, 38, '2026ねん 10がつに きまった')}
    ${person(160, 176, 1.1, { top: '#5a5f70', bottom: '#5a5f70' })}<path d="M144 160H176L172 192H148Z" fill="#8a5f42"/><path d="M141 156H179V162H141Z" fill="#a8743f"/>
    ${lb(T(160, 217, '2027ねん 5がつ 20かから', 14, WHITE))}`);

  add('clock-cr-look', '320 232', 'でんぱどけいの でんぱの しるしを みる。まどぎわと へやの おくで くらべる', `
    ${room(232, 172, '#dfe9dc', '#cfa87c')}
    <path d="M250 0H320V172H250Z" fill="#2a2924" opacity=".1"/>
    <rect x="-8" y="20" width="60" height="96" fill="${WHITE}"/><rect x="-4" y="26" width="50" height="84" fill="#a9d3e2"/><path d="M-4 92Q20 78 46 90V110H-4Z" fill="#8fb88a"/>${sun(28, 46, 7)}<path d="M52 14Q66 60 56 126H44Q50 60 40 14Z" fill="#e5b844"/><path d="M38 14H72" stroke="#94694a" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 156H164V164H56Z" fill="#a8743f"/><path d="M64 164h7v44h-7zM149 164h7v44h-7z" fill="#8a5a2e"/>
    ${clock(110, 104, 44, 10, 10)}${mark(110, 80, 1)}<circle cx="110" cy="79" r="14" fill="none" stroke="#c9634e" stroke-width="2.500" stroke-dasharray="4 3"/>
    <path d="M256 156H312V164H256Z" fill="#96683a"/><path d="M262 164h6v36h-6zM300 164h6v36h-6z" fill="#7c5128"/><circle cx="284" cy="126" r="27" fill="${WHITE}" opacity=".45"/><circle cx="284" cy="126" r="27" fill="none" stroke="#6a98bd" stroke-width="2.500" stroke-dasharray="5 4"/>${mark(284, 113, 0.8, '#7d97a8')}
    ${arrow(250, 104, 90, 50, '#e09d62', 9)}
    ${shadow(212, 214, 18)}${person(212, 213, 1.55, { top: '#c9634e', bottom: '#4f6f8c', long: true })}
    ${tag(130, 22, 'でんぱの しるし', 114, 66)}${tag(110, 180, 'まどぎわ')}${tag(272, 212, 'へやの おく')}${tag(272, 78, 'ちがう？', null, null, 13)}
    ${tag(100, 212, 'ぶんかい しない')}`);

  // ---------- かんでんちって なに ----------
  add('bb-kinds', '320 224', 'でんちは おおきく ふたつ。なかの ざいりょうが かわって でんきを つくる かがくでんち（かんでんち・じゅうでんち）と、ひかりなどを でんきに かえる ぶつりでんち（たいようでんち）', `
    ${bg(224, '#f0dfc8')}<rect y="152" width="158" height="72" fill="#cfa679"/><rect y="152" width="158" height="4" fill="#e2c096"/>
    <rect x="158" width="162" height="224" fill="#bcdbe3"/><path d="M158 170Q240 150 320 168V224H158Z" fill="#8fb88a"/>${sun(292, 62, 15)}
    <path d="M186 118H300V188H186Z" fill="#f3e6d6"/><path d="M282 118H300V188H282Z" fill="#d6c3a8"/><rect x="200" y="146" width="24" height="42" fill="#a8743f"/><rect x="240" y="142" width="26" height="22" fill="#5b7f9a"/>
    <path d="M196 76H280L312 122H174Z" fill="#9c4534"/><path d="M208 82H270L289 114H194Z" fill="#33536b"/><path d="M228.500 82L225.500 114M249 82L257 114M202 97H279" stroke="#8fb3cc" stroke-width="2"/><path d="M208 82H238L212 114H194Z" fill="#fff" opacity=".12"/>
    <path d="M276 72L264 82M272 60L250 72" stroke="#f2cf6b" stroke-width="3.500" stroke-linecap="round"/>
    <rect x="155" width="5" height="224" fill="${WHITE}"/>
    ${shadow(44, 172, 24, 4)}${cell(42, 171, 32, 82)}${shadow(115, 172, 24, 4)}${cell(113, 171, 32, 82, BL)}
    ${bolt(78, 72, 0.8)}
    ${tag(79, 40, 'かがくでんち', null, null, 13.5)}${tag(239, 40, 'ぶつりでんち', null, null, 13.5)}
    ${tag(160, 15, 'でんち', null, null, 14)}
    ${lb(T(42, 192, 'かんでんち', 12) + T(113, 192, 'じゅうでんち', 12) + T(79, 213, 'ざいりょうが かわる', 12.5) + T(239, 202, 'たいようでんち', 12.5) + T(239, 217, 'ひかりから', 11.5))}`);

  add('bb-chem', '320 236', 'かがくでんちは、プラスに なる もの、マイナスに なる もの、その あいだの えき（でんかいえき）の みっつで できて いる。ざいりょうが かわる ときに でんきが でる', `
    ${table(236, 186, '#e3dccb')}
    <path d="M126 84V46H146M194 84V46H174" stroke="#c97f3e" stroke-width="4" fill="none" stroke-linejoin="round"/>
    <circle cx="160" cy="30" r="26" fill="#f6dc83" opacity=".55"/><circle cx="160" cy="28" r="14" fill="#fff0b0"/><path d="M155 34L157 25L160 31L163 25L165 34" stroke="#d8683f" stroke-width="1.800" fill="none"/><rect x="152" y="40" width="16" height="13" rx="2" fill="#8d9ca4"/>
    ${shadow(164, 196, 70, 7)}<path d="M92 92H228V186Q228 194 220 194H100Q92 194 92 186Z" fill="#eef7f8"/><path d="M97 112H223V184Q223 189 218 189H102Q97 189 97 184Z" fill="#a9d3e2"/><path d="M97 112H223V117H97Z" fill="#cde8f0"/>
    <rect x="112" y="78" width="28" height="100" rx="3" fill="${ZN}"/><rect x="132" y="78" width="8" height="100" rx="2" fill="${ZD}"/><rect x="180" y="78" width="28" height="100" rx="3" fill="#454b4f"/><rect x="200" y="78" width="8" height="100" rx="2" fill="${BK}"/>
    <path d="M112 128H140V178H112ZM180 128H208V178H180Z" fill="#8fc0dc" opacity=".3"/><path d="M98 96V180" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path d="M147 138h.1M150 160h.1M146 172h.1M172 144h.1M170 166h.1" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
    ${sig(126, 92, '-', 8)}${sig(194, 92, '+', 8)}
    ${lead(48, 122, 122, 140)}${lines(48, 100, ['マイナスに', 'なる もの'], 78)}${lead(272, 122, 198, 140)}${lines(272, 100, ['プラスに', 'なる もの'], 78)}
    ${tag(264, 172, 'えき', 160, 154)}${tag(246, 30, 'でんきが でる', 175, 30)}
    ${lb(T(160, 220, 'ざいりょうが かわると でんきが でる', 13.5))}`);

  add('bb-primary', '320 224', 'いちじでんちは つかいきり。にじでんちは じゅうでんして くりかえし つかえる。かんでんちも ボタンでんちも いちじでんち', `
    ${bg(224, '#ecdcc0')}<rect x="160" width="160" height="224" fill="#d3e0dd"/><rect y="156" width="320" height="68" fill="#c39a6d"/><rect y="156" width="320" height="4" fill="#dcb98d"/>
    ${shadow(56, 172, 22, 4)}${cell(54, 171, 34, 88)}
    ${shadow(112, 172, 24, 4)}<path d="M90 158V166A22 8 0 0 0 134 166V158Z" fill="#8d9ca4"/><ellipse cx="112" cy="158" rx="22" ry="8" fill="#cfd9dc"/><ellipse cx="112" cy="157.500" rx="15.500" ry="5" fill="#b7c3ca"/>
    ${shadow(222, 176, 40, 5)}<path d="M188 150H252V168Q252 176 244 176H196Q188 176 188 168Z" fill="#5d6568"/><path d="M188 104H252V152H188Z" fill="#7d868b"/>${cell(206, 164, 22, 66, BL)}${cell(234, 164, 22, 66, BL)}<path d="M188 150H252V168Q252 176 244 176H196Q188 176 188 168Z" fill="#5d6568"/><circle cx="220" cy="163" r="3.500" fill="#8fd0a8"/>
    <path d="M252 166Q286 172 290 124" stroke="#4a4f52" stroke-width="3" fill="none"/><rect x="278" y="92" width="26" height="36" rx="3" fill="${WHITE}"/><path d="M286 100v7M296 100v7" stroke="#8d9ca4" stroke-width="2.500"/><rect x="283" y="112" width="15" height="13" rx="3" fill="#4a4f52"/>
    <path d="M196 84A28 22 0 0 1 244 84" stroke="#e09d62" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M250 92l-13 -5l11 -9z" fill="#e09d62"/>${bolt(220, 82, 0.7)}
    <rect x="158" width="4" height="224" fill="${WHITE}"/>
    ${tag(80, 20, 'いちじでんち', null, null, 13.5)}${tag(240, 20, 'にじでんち', null, null, 13.5)}
    ${lb(T(80, 50, 'つかいきり', 13.5) + T(240, 50, 'じゅうでん できる', 13.5) + T(50, 196, 'かんでんち', 12.5) + T(116, 196, 'ボタン', 12.5) + T(116, 211, 'でんち', 12.5) + T(240, 202, 'くりかえし つかう', 13))}`);

  add('bb-manganese', '320 240', 'マンガンかんでんちの なか。そとがわの あえんの かんが マイナスで、いれものも かねて いる。なかに くろい にさんかマンガン、まんなかの たんそぼうが プラスの でんきを あつめる', `
    ${table(240, 184, '#e9d9bd', '#bf9367', '#a47a50')}
    <rect x="16" y="14" width="138" height="170" rx="4" fill="#d9c4a2" opacity=".6"/>
    ${shadow(92, 201, 58, 8)}${mnCut(86, 200, 96, 154)}
    ${sig(118, 36, '+', 9)}${sig(28, 176, '-', 9)}
    ${lead(230, 44, 88, 72)}${lines(238, 26, ['たんそぼう', 'プラスを あつめる'], 122)}${tag(240, 104, 'にさんかマンガン', 112, 116)}${lead(236, 156, 130, 156)}${lines(238, 138, ['あえんの かん', '＝マイナス・いれもの'], 138)}
    ${lb(T(160, 228, 'マンガンかんでんちの なか', 14))}`);

  add('bb-alkaline', '320 240', 'アルカリかんでんちの なか。そとがわの てつの かんが プラスの でんきを あつめ、すぐ うちがわに くろい にさんかマンガン。まんなかに あえんの こなの ゲルが あり、しんちゅうの ぼうが マイナスの でんきを あつめる。マンガンかんでんちとは ならびが はんたい', `
    ${bg(240, '#d5e2dc')}<rect y="184" width="320" height="56" fill="#7f9d8e"/><rect y="184" width="320" height="4" fill="#a4bfb1"/>
    <rect x="166" y="14" width="138" height="170" rx="4" fill="#b9cec4" opacity=".7"/>
    ${shadow(240, 201, 58, 8)}${alCut(234, 200, 96, 154)}
    ${sig(268, 34, '+', 9)}${sig(294, 192, '-', 9)}
    ${lead(76, 40, 188, 62)}${lines(76, 22, ['てつの かん', '＝プラスを あつめる'], 132)}${tag(74, 84, 'にさんかマンガン', 200, 96)}${lead(76, 122, 222, 122)}${lines(74, 106, ['あえんの こな', '＝マイナス'], 104)}${lead(76, 172, 234, 160)}${lines(76, 154, ['しんちゅうの ぼう', 'マイナスを あつめる'], 134)}
    ${lb(T(160, 228, 'アルカリかんでんちの なか', 14, WHITE))}`);

  add('bb-compare', '320 226', 'ならべて くらべる。マンガンかんでんちは あえんが そと、アルカリかんでんちは あえんが なか', `
    ${bg(226, '#ead7b8')}<rect x="160" width="160" height="226" fill="#cfded6"/><rect y="164" width="160" height="62" fill="#bf9367"/><rect x="160" y="164" width="160" height="62" fill="#7f9d8e"/>
    ${shadow(84, 179, 46, 6)}${mnCut(80, 178, 74, 122)}${shadow(244, 179, 46, 6)}${alCut(240, 178, 74, 122)}
    <rect x="39.500" y="52.500" width="81" height="129" rx="7" fill="none" stroke="#d8683f" stroke-width="3" stroke-dasharray="6 4"/><rect x="219" y="63" width="42" height="104" rx="5" fill="none" stroke="#d8683f" stroke-width="3" stroke-dasharray="6 4"/>
    <rect x="158" width="4" height="226" fill="${WHITE}"/>
    ${tag(80, 20, 'マンガン', null, null, 13.5)}${tag(240, 20, 'アルカリ', null, null, 13.5)}
    ${lb(T(80, 208, 'あえんが そと', 15, '', 'middle', 700) + T(240, 208, 'あえんが なか', 15, WHITE, 'middle', 700))}`);

  add('bb-can', '320 232', 'マンガンかんでんちでは、つかわれて へって いく あえんが いれものに なって いる。アルカリかんでんちの てつの かんは はんのうに かかわらない ので、えきが もれにくい', `
    ${bg(232, '#5f6b72')}<path d="M0 0H320V8H0ZM0 224H320V232H0Z" fill="#4a555b"/>
    <rect x="14" y="36" width="292" height="80" rx="8" fill="#3f494e"/><rect x="14" y="146" width="292" height="70" rx="8" fill="#3f494e"/>
    ${mnCut(50, 76, 58, 206, 90)}
    <path d="M78 46h34q-3 5 -10 4q-6 4 -12 1q-7 2 -12 -5ZM150 46h30q-4 6 -10 4q-7 5 -12 0q-5 1 -8 -4ZM92 106h40q-2 -5 -9 -4q-7 -5 -14 -1q-10 -2 -17 5ZM190 106h26q-4 -6 -11 -4q-9 -2 -15 4Z" fill="#3f494e"/>
    ${[[112, 111], [203, 111]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="3" fill="#cde8f0"/>`).join('')}${drop(112, 104, 3, 0, '#cde8f0')}
    ${alCut(50, 181, 54, 206, 90)}
    ${[[42, 76], [42, 181]].map(([x, y]) => `<path d="M${x - 21} ${y}l5 -14l6 28l6 -28l6 28l6 -14" fill="none" stroke="#cfd9dc" stroke-width="2.400" stroke-linejoin="round"/><path d="M264.500 ${y - 13}h6v26h-6z" fill="${BR}"/>`).join('')}
    ${tag(100, 20, 'あえんの かんが へる', 144, 50)}${tag(256, 20, 'マンガン')}
    ${tag(104, 132, 'てつの かんは そのまま', 140, 155)}${tag(256, 132, 'アルカリ')}${ok(292, 181, 11)}`);

  add('bb-use', '320 232', 'アルカリかんでんちは ざいりょうが おおく ながもち。もけいの じどうしゃ、でんどうはブラシ、ストロボのように、つづけて おおきな でんきが いる ものに むいて いる', `
    ${room(232, 150, '#d9e6ea', '#cfa679')}
    <path d="M200 0H320V146H200Z" fill="#4c5a78"/><path d="M0 164Q56 152 124 170L118 196Q50 180 0 194Z" fill="#7a7f82"/><path d="M8 178Q50 168 114 182" stroke="${WHITE}" stroke-width="2" stroke-dasharray="8 6" fill="none"/>
    ${shadow(58, 178, 44, 5)}<path d="M14 172V156Q14 149 22 148L38 146L50 128H76L90 146L98 148Q104 150 104 157V172Z" fill="#c9634e"/><path d="M14 164H104V172H14Z" fill="#a34a38"/><path d="M43 146L53 133H62V146ZM66 146V133H74L84 146Z" fill="#cde2e8"/>${[34, 84].map(x => `<circle cx="${x}" cy="173" r="10" fill="#33383b"/><circle cx="${x}" cy="173" r="4.500" fill="#cfd9dc"/>`).join('')}<path d="M2 140h10M-2 152h10" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    <rect x="128" y="172" width="64" height="7" rx="3" fill="${WHITE}"/><rect x="150" y="104" width="20" height="70" rx="8" fill="#5b88b3"/><rect x="163" y="106" width="7" height="66" rx="3" fill="#406a92"/><circle cx="158" cy="124" r="4" fill="#e5b844"/><rect x="156" y="66" width="8" height="40" rx="3" fill="#e6eef1"/><path d="M147 66h10v4h-10zM147 72h10v4h-10zM147 78h10v4h-10z" fill="#8fc0dc"/><path d="M139 66q-5 8 0 17M172 66q5 8 0 17" stroke="#e09d62" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <circle cx="259" cy="84" r="52" fill="#fff6c9" opacity=".22"/><circle cx="259" cy="84" r="34" fill="#fff6c9" opacity=".4"/><path d="M259 60V42M234 68L220 56M284 68L298 56M229 86H212M289 86H306" stroke="#f6dc83" stroke-width="4" stroke-linecap="round"/>
    ${shadow(260, 178, 42, 5)}<rect x="238" y="72" width="42" height="26" rx="4" fill="#33383b"/><rect x="242" y="76" width="34" height="16" rx="2" fill="#fffbe0"/><path d="M250 98h18v16h-18z" fill="#4a4f52"/><rect x="222" y="112" width="76" height="60" rx="7" fill="#4a5358"/><rect x="286" y="116" width="12" height="54" rx="4" fill="#363d41"/><circle cx="258" cy="143" r="23" fill="#22282b"/><circle cx="258" cy="143" r="15" fill="#5b7f9a"/><circle cx="253" cy="138" r="5" fill="#cde8f0"/>
    ${tag(58, 110, 'もけいの くるま', null, null, 11.5)}${tag(140, 48, 'でんどう はブラシ', null, null, 11.5)}${tag(259, 24, 'ストロボ')}
    ${cell(20, 212, 17, 38, GR, 90)}${lb(T(190, 211, 'つづけて おおきな でんきが いる もの', 12.5))}`);

  add('bb-sizes', '320 236', 'たんいちから たんごまでの おおきさくらべ。たんいちが いちばん ふとくて ながく、たんごが いちばん ちいさい。おおきさは こくさいきかくで きまって いる', `
    ${bg(236, '#cfa679')}<rect x="8" y="10" width="304" height="182" rx="8" fill="#2a2924" opacity=".15"/><rect x="6" y="6" width="306" height="182" rx="8" fill="#3f5a78"/><rect x="12" y="12" width="294" height="170" rx="4" fill="none" stroke="#6f8aa8" stroke-width="1.500"/>
    <path d="M${Array.from({ length: 14 }, (_, i) => `${30 + i * 20} 12V182`).join('M')}M${Array.from({ length: 7 }, (_, i) => `12 ${42 + i * 20}H306`).join('M')}" stroke="#547092" stroke-width="1"/>
    ${[[56, 34.2, 61.5], [128, 26.2, 50], [186, 14.5, 50.5], [230, 10.5, 44.5], [276, 12, 30.2]].map(([x, w, h], i) => `<rect x="${f1(x - w + 5)}" y="${f1(166 - h * 1.95)}" width="${f1(w * 2)}" height="${f1(h * 1.95)}" rx="3" fill="#22344a" opacity=".45"/>${cell(x, 162, w * 2, f1(h * 2 - w * 0.26 - 1))}`).join('')}
    <path d="M14 162H304" stroke="#e5b844" stroke-width="2"/>
    ${lb([56, 128, 186, 230, 276].map((x, i) => T(x, 177, `たん${i + 1}`, 12.5, WHITE)).join(''))}
    ${tag(222, 24, 'ふとさも ながさも ちがう')}
    ${lb(T(160, 216, 'おおきさは こくさいきかくで きまって いる', 13))}`);

  // でんちの はこの ばね（マイナスがわ）。(x, y) から みぎへ l
  const spring = (x, y, l, r = 9) => `<path d="M${x} ${y}${Array.from({ length: 6 }, (_, i) => `L${f1(x + (i + 0.5) * l / 6)} ${f1(y + (i % 2 ? 1 : -1) * r)}`).join('')}L${x + l} ${y}" fill="none" stroke="#cfd9dc" stroke-width="2.400" stroke-linejoin="round"/>`;
  add('bb-max', '320 226', 'きかくで きまって いるのは おおきさの いちばん おおきい ところ。だから どの かいしゃの たんさんでも、おなじ でんちの はこに はいる', `
    ${bg(226, '#dccbb0')}<path d="M0 176H320V226H0Z" fill="#c3a680"/><path d="M0 176H320" stroke="#e2cda9" stroke-width="3"/>
    <rect x="30" y="40" width="268" height="124" rx="16" fill="#2a2924" opacity=".16"/><rect x="26" y="34" width="268" height="124" rx="16" fill="#4a5358"/><rect x="26" y="34" width="268" height="116" rx="16" fill="#66727a"/>
    <rect x="52" y="48" width="216" height="90" rx="6" fill="#2f373b"/><path d="M52 91.500H268V94.500H52Z" fill="#4a5358"/>
    ${spring(56, 70, 20)}<rect x="262" y="60" width="5" height="20" fill="${BR}"/><g transform="translate(320 0) scale(-1 1)">${spring(56, 116, 20)}<rect x="262" y="106" width="5" height="20" fill="${BR}"/></g>
    ${cell(77, 70, 34, 170, GR, 90)}${cell(243, 116, 32, 164, ['#c9634e', '#dd8a78', '#9c4534'], 90, true)}
    <rect x="75" y="51.500" width="185" height="37" rx="3" fill="none" stroke="#f6dc83" stroke-width="2.200" stroke-dasharray="6 4"/><rect x="60" y="97.500" width="185" height="37" rx="3" fill="none" stroke="#f6dc83" stroke-width="2.200" stroke-dasharray="6 4"/>
    ${tag(74, 18, 'でんちの はこ', 80, 43)}${tag(226, 18, 'おおきさの かぎり', 226, 51.500)}
    ${lb(T(160, 196, 'おおきさの うえの かぎりが おなじ', 13.5) + T(160, 215, 'どの かいしゃの でんちも はいる', 12.5))}`);

  // なかの ざいりょうが みえる でんち
  const peek = (x, y, w, h) => { const i = f1(w * 0.12), g = f1(h * 0.24), t = f1(y - h + g + 5), H = f1(h * 0.76 - 13); return `${cell(x, y, w, h)}<rect x="${f1(x - w / 2 + i)}" y="${t}" width="${f1(w - 2 * i)}" height="${H}" rx="3" fill="${BK}"/><rect x="${f1(x - w * 0.2)}" y="${t + 3}" width="${f1(w * 0.4)}" height="${H - 6}" rx="2" fill="${ZN}"/>`; };
  add('bb-volt', '320 236', 'たんいちも たんよんも おなじ 1.5ボルト。ざいりょうの しゅるいは おなじで、りょうが ちがう。おおきい ほうが たくさん つかえる', `
    ${table(236, 164, '#d7e2e4')}
    ${shadow(92, 180, 40, 6)}${peek(88, 178, 62, 110)}${shadow(236, 180, 16, 4)}${peek(234, 178, 19, 80)}
    ${dig(22, 14, 132, 30, '1.5ボルト', false, 15)}${dig(168, 14, 132, 30, '1.5ボルト', false, 15)}${tag(161, 29, 'おなじ', null, null, 13)}
    ${lead(163, 120, 92, 134)}${lead(163, 120, 234, 136)}${lines(163, 103, ['ざいりょうは', 'おなじ'], 86)}
    ${lb(T(88, 200, 'たん1：たくさん', 13) + T(234, 200, 'たん4：すこし', 13) + T(88, 220, 'ながもち', 14, '#8e3f30', 'middle', 700))}`);

  const mini = (x, y, c, d) => `<path d="M${x - 24} ${y - 5}V${y - 13}Q${x - 24} ${y - 17} ${x - 19} ${y - 17}L${x - 12} ${y - 27}H${x + 5}L${x + 13} ${y - 17}L${x + 20} ${y - 15}Q${x + 24} ${y - 14} ${x + 24} ${y - 10}V${y - 5}Z" fill="${c}"/><path d="M${x - 24} ${y - 9}H${x + 24}V${y - 5}H${x - 24}Z" fill="${d}"/><path d="M${x - 14} ${y - 17}L${x - 9} ${y - 24}H${x - 4}V${y - 17}ZM${x - 1} ${y - 17}V${y - 24}H${x + 3}L${x + 9} ${y - 17}Z" fill="#cde2e8"/><circle cx="${x - 13}" cy="${y - 5}" r="5.500" fill="#33383b"/><circle cx="${x + 13}" cy="${y - 5}" r="5.500" fill="#33383b"/><circle cx="${x - 13}" cy="${y - 5}" r="2" fill="#cfd9dc"/><circle cx="${x + 13}" cy="${y - 5}" r="2" fill="#cfd9dc"/>`;
  add('bb-double', '320 226', 'おなじ つかいかたなら、でんちの おおきさを 2ばいに すると、つかえる じかんは 2ばいより ながく なる', `
    ${bg(226, '#dfe9dc')}<rect y="34" width="320" height="192" fill="#d8bd97"/><rect y="30" width="320" height="5" fill="${WHITE}"/>
    <rect x="76" y="52" width="232" height="52" rx="4" fill="#8fb39a"/><rect x="76" y="120" width="232" height="52" rx="4" fill="#8fb39a"/>
    <path d="M88 84H158" stroke="#7fa4c4" stroke-width="16"/><path d="M88 152H252" stroke="#e5b844" stroke-width="16"/><path d="M158 72V96M228 140V164M88 72V96M88 140V164" stroke="${INK}" stroke-width="2"/>
    <path d="M228 126V178" stroke="#c9493a" stroke-width="3" stroke-dasharray="5 3"/>
    ${mini(184, 95, '#6a98bd', '#4a789c')}${mini(278, 163, '#c9634e', '#a34a38')}
    ${shadow(38, 104, 18, 4)}${cell(38, 103, 22, 46)}${shadow(38, 172, 22, 4)}${cell(38, 171, 27.700, 58)}
    ${tag(160, 17, 'おなじ つかいかたで くらべる')}
    ${lb(T(123, 88, 'じかん', 11.5) + T(140, 156, 'じかん', 11.5) + T(38, 190, 'おおきさ', 12) + T(38, 205, '2ばい', 12))}
    ${tag(228, 185, '2ばいの ところ')}
    ${lb(T(190, 214, 'つかえる じかんは 2ばいより ながい', 12.5))}`);

  add('bb-plus', '320 226', 'かんでんちの プラスは でっぱって いて、マイナスは たいら。でんきを とりだしやすく、むきを まちがえにくい', `
    ${bg(226, '#e6c9b4')}<path d="M0 116H320V226H0Z" fill="#d3ab8e"/>
    ${shadow(160, 118, 118, 9)}${cell(52, 86, 56, 200, GR, 90)}<rect x="52" y="58" width="6" height="56" rx="2" fill="#dfe6e8"/><path d="M74 86h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <circle cx="257" cy="86" r="15" fill="none" stroke="#c9634e" stroke-width="3"/>
    ${tag(228, 28, 'でっぱり＝プラス', 257, 80, 13)}${tag(84, 28, 'たいら＝マイナス', 53, 74, 13)}
    <rect x="42" y="136" width="236" height="50" rx="8" fill="#4a5358"/><rect x="50" y="142" width="220" height="38" rx="4" fill="#2f373b"/><path d="M76 146H248V150H254V157H258V165H254V172H248V176H76Z" fill="none" stroke="#cfd9dc" stroke-width="2"/>${spring(52, 161, 20, 8)}<rect x="262" y="151" width="6" height="20" fill="${BR}"/>${sig(98, 161, '-', 10)}${sig(230, 161, '+', 10)}
    ${lb(T(160, 209, 'むきを まちがえにくい', 14))}`);

  // きかいの プラスの せってん。みぎの かべの おくに ある
  const port = y => `<path d="M262 ${y - 30}H304V${y + 30}H262V${y + 12}H284V${y - 12}H262Z" fill="#8d9ca4"/><path d="M262 ${y - 30}H304V${y - 26}H262ZM262 ${y + 12}H284V${y + 15}H262Z" fill="#b7c3ca"/><rect x="277" y="${y - 10}" width="7" height="20" rx="1.500" fill="${BR}"/><path d="M284 ${y}H320" stroke="${BR}" stroke-width="4"/>`;
  add('bb-contact', '320 244', 'きかいの プラスの せってんの まわりに かべを つけると、でっぱった プラスだけが とどき、さかさに いれた でんちの たいらな マイナスは とどかない。ぎゃくに いれた ときの じこを ふせげる', `
    ${bg(244, '#dfe6e2')}<rect y="106" width="320" height="104" fill="#ecd9c8"/>
    ${port(66)}${port(168)}
    <path d="M78 98H262V104H78ZM78 200H262V206H78Z" fill="#b7c3ca"/>
    ${cell(96, 66, 58, 165, GR, 90)}<rect x="260" y="56" width="17" height="20" rx="2" fill="#cfd9dc"/><rect x="260" y="69" width="17" height="7" rx="1.500" fill="#9aa8ae"/><path d="M117 66h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    ${cell(261, 168, 58, 165, GR, 90, true)}<path d="M224 168h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    ${ok(300, 24, 11)}${ng(300, 127, 10)}
    ${tag(56, 20, 'ただしい むき')}${tag(196, 20, 'でっぱりが とどく', 277, 64)}
    ${tag(40, 124, 'さかさ')}${tag(182, 124, 'たいらな ほうは とどかない', 270, 168)}
    ${tag(284, 104, 'せってん', 281, 73)}
    <rect y="210" width="320" height="34" fill="#5d6f7a"/>${lb(T(160, 232, 'かべで まちがいを ふせぐ', 14, WHITE))}`);

  add('bb-numbers', '320 232', '2025ねんどに うれた いちじでんちは 34おくこあまり。アルカリかんでんちは 13おく 7800まんこ、マンガンかんでんちは 4おく 8100まんこ', `
    ${bg(232, '#efdfc6')}<path d="M0 0H320V20Q300 34 280 20Q260 34 240 20Q220 34 200 20Q180 34 160 20Q140 34 120 20Q100 34 80 20Q60 34 40 20Q20 34 0 20Z" fill="#4f9675"/>
    ${lb(T(160, 17, '2025ねんどに うれた かず', 13.5, WHITE))}
    ${[0, 1, 2].map(i => `<rect y="${88 + i * 62}" width="320" height="9" fill="#b58a5f"/><rect y="${88 + i * 62}" width="320" height="3" fill="#d9b88c"/><rect y="${97 + i * 62}" width="320" height="4" fill="#2a2924" opacity=".1"/>`).join('')}
    ${cell(13, 87, 13, 34, GR, 0, false, false)}${cell(28, 87, 13, 34, BL, 0, false, false)}<rect x="42" y="62" width="260.300" height="25" rx="2" fill="#8d9ca4"/><rect x="42" y="62" width="260.300" height="5" fill="#b7c3ca"/>
    ${cell(21, 149, 18, 42)}<rect x="42" y="124" width="104.700" height="25" rx="2" fill="${GR[0]}"/><rect x="42" y="124" width="104.700" height="5" fill="${GR[1]}"/>
    ${cell(21, 211, 18, 42, MN)}<rect x="42" y="186" width="36.600" height="25" rx="2" fill="${MN[0]}"/><rect x="42" y="186" width="36.600" height="5" fill="${MN[1]}"/>
    ${lb(T(44, 56, 'いちじでんち ぜんぶ', 12.5, '', 'start') + T(172, 81, '34おく 2500まんこ', 14, '#fff', 'middle', 700) + T(44, 118, 'アルカリ', 12.5, '', 'start') + T(156, 142, '13おく 7800まんこ', 14, '', 'start', 700) + T(44, 180, 'マンガン', 12.5, '', 'start') + T(88, 204, '4おく 8100まんこ', 14, '', 'start', 700))}`);

  add('battery-bb-look', '320 244', 'でんちうりばで、たんいち・たんさん・たんよんの パッケージを ならべて みる。ふとさも ながさも ちがうのに、どれも 1.5ボルトと かいて あるかな', `
    ${bg(244, '#b9cdd6')}<path d="${Array.from({ length: 6 }, (_, i) => `M0 ${20 + i * 26}H320`).join('')}" stroke="#a3bac5" stroke-width="2"/><rect y="188" width="320" height="56" fill="#8d9ca4"/><rect y="188" width="320" height="4" fill="#b7c3ca"/>
    ${[['たん1', [0], 34.2, 61.5], ['たん3', [-15, 15], 14.5, 50.5], ['たん4', [-13, 13], 10.5, 44.5]].map(([n, xs, w, h], i) => { const x = 56 + i * 104; return `<rect x="${x - 42}" y="19" width="90" height="146" rx="6" fill="#2a2924" opacity=".14"/><rect x="${x - 45}" y="14" width="90" height="146" rx="6" fill="${['#f0dfb2', '#d9e6cf', '#f0d3c4'][i]}"/><rect x="${x - 9}" y="19" width="18" height="6" rx="3" fill="#7c929d"/><path d="M${x} 6V22" stroke="#dfe6e8" stroke-width="3.500" stroke-linecap="round"/><rect x="${x - 34}" y="47" width="68" height="84" rx="8" fill="${WHITE}" opacity=".7"/>${xs.map(d => cell(x + d, 127, f1(w * 1.15), f1(h * 1.15))).join('')}<path d="M${x - 28} 54V110" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${lb(T(x, 42, n, 13, '', 'middle', 700) + T(x, 150, '1.5V', 13.5, '', 'middle', 700))}<ellipse cx="${x}" cy="145.500" rx="23" ry="11" fill="none" stroke="#c9493a" stroke-width="2.400"/>`; }).join('')}
    ${person(44, 268, 2.1, { top: '#e5b844', bottom: '#4f6f8c' })}
    ${lb(`<path d="M84 212L68 216L84 222Z" fill="${WHITE}"/><rect x="82" y="200" width="222" height="32" rx="16" fill="${WHITE}"/>${T(193, 221, 'どれも おなじ でんあつかな？', 13.5)}`)}`);

  // ---------- でんちの しくみ ----------
  add('bt-inside', '320 232', 'でんちの なかに あるのは でんき そのものでは ない。マイナスがわの あえんと、プラスがわの にさんかマンガン、その あいだの えき（でんかいえき）が はいって いる', `
    ${bg(232, '#d8c6e0')}<rect y="152" width="320" height="80" fill="#a98f6b"/><rect y="152" width="320" height="4" fill="#cbb18b"/>
    ${shadow(160, 168, 136, 9)}<rect x="284" y="98" width="16" height="30" rx="3" fill="#cfd9dc"/><rect x="284" y="116" width="16" height="12" rx="3" fill="#9aa8ae"/><rect x="20" y="66" width="268" height="96" rx="9" fill="${GR[0]}"/><path d="M20 140H288V153Q288 162 279 162H29Q20 162 20 153Z" fill="${GR[2]}"/><path d="M252 66H279Q288 66 288 75V153Q288 162 279 162H252Z" fill="#d9ae4c"/><path d="M252 140H288V153Q288 162 279 162H252Z" fill="#b48c33"/><path d="M29 66H36V162H29Q20 162 20 153V75Q20 66 29 66Z" fill="#c7d1d5"/><path d="M44 72H246" stroke="${GR[1]}" stroke-width="4" stroke-linecap="round"/>
    <rect x="46" y="80" width="208" height="68" rx="7" fill="#eef7f8"/><path d="M53 85H126V143H53Q50 143 50 139V89Q50 85 53 85Z" fill="${ZN}"/>${dots(50, 86, 76, 56)}<rect x="126" y="85" width="40" height="58" fill="#8fcbe0"/><path d="M134 98h.1M146 110h.1M156 94h.1M138 128h.1M156 132h.1" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/><path d="M166 85H247Q250 85 250 89V139Q250 143 247 143H166Z" fill="${BK}"/>${dots(166, 86, 84, 56, '#4a5055')}
    <path d="M264 114H278M271 107V121" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M24 114H32" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    ${tag(88, 114, 'あえん', null, null, 13)}${lines(208, 95, ['にさんか', 'マンガン'], 66)}
    ${tag(78, 185, 'マイナスがわ', 78, 146)}${tag(232, 185, 'プラスがわ', 220, 146)}${tag(146, 185, 'えき', 146, 138)}
    <circle cx="36" cy="32" r="19" fill="${WHITE}"/>${bolt(35, 32, 0.95)}<path d="M23 45L49 19" stroke="#c9493a" stroke-width="4" stroke-linecap="round"/>
    ${lb(`<path d="M58 28L48 32L58 38Z" fill="${WHITE}"/><rect x="56" y="17" width="252" height="30" rx="12" fill="${WHITE}"/>${T(182, 37, 'でんきが つまって いる わけでは ない', 12.5)}`)}
    ${lb(T(160, 220, 'ざいりょうが はいって いる', 13.5, WHITE))}`);

  add('bt-two-kinds', '320 244', 'マンガンかんでんちと アルカリかんでんち。どちらも プラスに にさんかマンガン、マイナスに あえん。えきが ちがい、アルカリは でんきが ながれやすい えきを つかう', `
    ${bg(244, '#e8d9c0')}<path d="M0 102H320V244H0Z" fill="#a8743f"/><rect x="8" y="110" width="304" height="126" rx="4" fill="#3d6b52"/><path d="M8 110H312V114H8Z" fill="#2c5340"/><rect y="98" width="320" height="8" fill="#c49a6c"/>
    ${shadow(136, 98, 24, 4)}${cell(134, 98, 30, 78, MN)}${shadow(250, 98, 24, 4)}${cell(248, 98, 30, 78)}
    ${tag(62, 60, 'マンガン', 119, 66)}${tag(194, 32, 'アルカリ', 236, 56)}
    <path d="M14 150H306M14 187H306" stroke="#8fb39a" stroke-width="1.500"/><path d="M192 191V230" stroke="#8fb39a" stroke-width="1.500" stroke-dasharray="4 3"/>
    ${sig(24, 132, '+', 8)}${sig(24, 169, '-', 8)}<path transform="translate(24 211) scale(1.500)" d="M0 -5C3 -1 3.500 1 3.500 2.500A3.500 3.500 0 0 1 -3.500 2.500C-3.500 1 -3 -1 0 -5Z" fill="#8fcbe0"/>
    <circle cx="106" cy="132" r="9" fill="${BK}"/><circle cx="106" cy="169" r="9" fill="${ZN}"/>
    ${lb(T(38, 136.5, 'プラス', 12.5, WHITE, 'start') + T(38, 173.5, 'マイナス', 12.5, WHITE, 'start') + T(38, 215.5, 'えき', 12.5, WHITE, 'start') + T(124, 136.5, 'にさんかマンガン（おなじ）', 12.5, WHITE, 'start') + T(124, 173.5, 'あえん（おなじ）', 12.5, WHITE, 'start') + T(134, 207, 'えんかあえん', 12.5, WHITE) + T(134, 223, 'など', 12.5, WHITE) + T(250, 207, 'でんきが', 12.5, '#f6dc83') + T(250, 223, 'ながれやすい えき', 12.5, '#f6dc83'))}`);

  add('bt-cutaway', '320 246', 'アルカリかんでんちを たてに きった ところ。そとの こうの かんが プラスの でんきを あつめ、その うちがわに にさんかマンガン、しきり（セパレーター）、まんなかに あえんの こなの ゲル、ちゅうしんに マイナスの でんきを あつめる しんちゅうの ぼう', `
    ${bg(246, '#b9c9d3')}<rect x="14" y="66" width="296" height="124" rx="8" fill="#94a9b6"/><rect x="14" y="62" width="296" height="124" rx="8" fill="#dfe8ea"/>
    ${shadow(164, 174, 114, 7)}${alCut(56, 124, 92, 208, 90)}
    ${sig(290, 124, '+', 10)}${sig(38, 124, '-', 10)}
    ${lead(92, 32, 104, 80.500)}${lines(94, 8, ['こうの かん', 'プラスを あつめる'], 122)}${lead(230, 34, 214, 91)}${tag(232, 26, 'にさんかマンガン')}
    ${tag(274, 52, 'しきり', 240, 101)}
    ${lead(76, 214, 100, 124)}${lines(78, 200, ['しんちゅうの ぼう', 'マイナスを あつめる'], 136)}${lead(226, 214, 200, 138)}${lines(228, 200, ['あえんの こなの', 'ゲル'], 112)}`);

  const el = (x, y) => `<circle cx="${x}" cy="${y}" r="7.500" fill="#4f7fa8"/><circle cx="${x - 2}" cy="${y - 2.500}" r="2" fill="#8fc0dc"/><path d="M${x - 3.500} ${y}h7" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
  add('bt-electron', '320 252', 'あえんが でんしを だして とける。でんしは どうせんを とおって プラスがわ（にさんかマンガン）へ はこばれる。でんりゅうの むきは でんしと はんたい', `
    ${bg(252, '#f1e4cc')}<rect y="206" width="320" height="46" fill="#a98f6b"/><rect y="206" width="320" height="4" fill="#cbb18b"/>
    <path d="M92 134V58H228V134" fill="none" stroke="#d08d52" stroke-width="7" stroke-linejoin="round"/><path d="M92 134V58H228V134" fill="none" stroke="#e9b98a" stroke-width="2" stroke-linejoin="round"/>
    ${shadow(164, 214, 104, 8)}<path d="M58 132H262V202Q262 212 252 212H68Q58 212 58 202Z" fill="#eef7f8"/><path d="M64 144H256V200Q256 206 250 206H70Q64 206 64 200Z" fill="#a9d3e2"/>
    <path d="M74 122H110V196Q104 192 106 184Q101 178 107 171Q102 165 110 160V198H74Z" fill="${ZN}"/><path d="M74 122H110V152H74Z" fill="${ZN}"/><path d="M110 152Q101 160 106 167Q100 174 106 181Q101 189 110 198H114V150Z" fill="#a9d3e2"/><path d="M74 122H80V198H74Z" fill="#cfdde4"/>
    <rect x="210" y="122" width="36" height="76" rx="3" fill="${BK}"/><rect x="210" y="122" width="6" height="76" rx="2" fill="#565d61"/>
    <path d="M118 160h.1M124 172h.1M116 184h.1M130 186h.1M134 164h.1" stroke="${ZD}" stroke-width="6" stroke-linecap="round"/>
    ${sig(92, 134, '-', 8)}${sig(228, 134, '+', 8)}
    ${el(92, 108)}${el(92, 82)}${el(110, 58)}${el(142, 58)}${el(178, 58)}${el(210, 58)}${el(228, 82)}${el(228, 108)}
    ${arrow(196, 36, 90, 62, '#4f7fa8', 8)}${arrow(124, 84, 270, 62, '#d8683f', 8)}
    ${tag(160, 16, 'でんしの むき')}${lines(160, 93, ['でんりゅうは', 'はんたい'], 90)}
    ${lead(40, 100, 85, 108)}${lines(42, 68, ['あえんが', 'でんしを', 'だす'], 68)}
    ${tag(30, 176, 'あえん', 88, 176)}${lead(284, 170, 230, 170)}${lines(284, 150, ['にさんか', 'マンガン'], 62, 11.5)}${tag(160, 192, 'とける', 124, 172)}
    ${lb(T(160, 236, 'でんしは どうせんを とおって プラスへ', 13.5, WHITE))}`);
})();
