// 場面の図 food80：パンの あなの はなし（br-：こねる・ふくらむ・やく・みくらべる）と、パンの れきし（bh-）
(() => {
  const { INK, WHITE, T, num, arrow, next, bg, room, shadow, cloud, sun, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = v => +v.toFixed(1);
  // 名札：すうじの ほそさを かぞえて はばを きめる
  const tag = (cx, cy, s, tx, ty, size = 12) => {
    const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /[0-9.]/.test(c) ? 0.65 : 1), 0) * size + 15;
    return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${f1(cx - w / 2)}" y="${cy - 10}" width="${f1(w)}" height="20" rx="10" fill="${WHITE}"/>${T(cx, f1(cy + size * 0.36), s, size)}</g>`;
  };
  const RED = '#b8503c', GREEN = '#3f8a63';
  const rnd = s => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const at = (x, y, s, art, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${art}</g>`;
  const card = (x, y, w, h, r = 6, c = WHITE) => `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="${r}" fill="#2a2924" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const wood = (h, c = '#c69a74', d = '#b5895f') => `${bg(h, c)}<path d="M0 52H320M0 112H320M0 172H320M0 232H320" stroke="${d}" stroke-width="2"/>`;
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#cfe4ec"/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="${WHITE}" stroke-width="4"/>`;
  const tag2 = (x, y, a, b, size = 12, w = 0) => { w ||= [...(a.length > b.length ? a : b)].length * size + 12; return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 18}" width="${f1(w)}" height="36" rx="12" fill="${WHITE}"/>${T(x, y - 3.5, a, size)}${T(x, y + 12, b, size)}</g>`; };
  const mark = (x, y, ok, r = 11) => `<g class="lb"><circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? GREEN : RED}"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0.500L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const what = (x, y, r = 13) => `<g class="lb"><circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>${T(x, y + r * 0.5, '？', r * 1.4, RED, 'middle', 700)}</g>`;
  const EAR = `<path d="M0 30V-6" stroke="#c08a30" stroke-width="2"/><path d="M0 22q-9 -1 -9 -9q9 0 9 9q0 -9 9 -9q0 8 -9 9M0 12q-9 -1 -9 -9q9 0 9 9q0 -9 9 -9q0 8 -9 9M0 2q-9 -1 -9 -9q9 0 9 9q0 -9 9 -9q0 8 -9 9M0 -7q-5 -6 0 -12q5 6 0 12" fill="#d9a441" stroke="#b98429" stroke-width="1"/>`;
  const SACK = (a = '#f4ead2', b = '#dccba5', c = '#d6c08f', em = at(0, -40, 0.85, EAR)) => `<path d="M-26 -60H26L31 -4Q31 0 27 0H-27Q-31 0 -31 -4Z" fill="${a}"/><path d="M12 -60H26L31 -4Q31 0 27 0H12Q18 -28 12 -60Z" fill="${b}"/><path d="M-28 -66H28V-56H-28Z" fill="${c}"/>${em}`;
  const GLASS = `<path d="M-18 -50H18L13 -4Q13 0 9 0H-9Q-13 0 -13 -4Z" fill="#e8f3f5"/><path d="M-16.300 -35H16.300L13 -4Q13 0 9 0H-9Q-13 0 -13 -4Z" fill="#8dbbd3"/><ellipse cy="-35" rx="16.300" ry="3" fill="#b5d6e4"/><path d="M-10 -44L-7 -8" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
  const YBOWL = `<path d="M-18 -22Q-10 -36 0 -36T18 -22Z" fill="#cfa869"/><path d="M-8 -27h.1M-1 -31h.1M6 -27h.1M1 -25h.1M-12 -24h.1M12 -24h.1" stroke="#a87f45" stroke-width="3.400" stroke-linecap="round"/><path d="M-22 -22H22Q20 0 8 0H-8Q-20 0 -22 -22Z" fill="#5f9f7f"/><path d="M22 -22Q20 0 8 0H2Q12 -4 13 -22Z" fill="#4a8769"/>`;
  const SALT = `<path d="M-16 -40H16L19 -4Q19 0 15 0H-15Q-19 0 -19 -4Z" fill="${WHITE}"/><path d="M8 -40H16L19 -4Q19 0 15 0H6Q11 -20 8 -40Z" fill="#d5dfe3"/><path d="M-18 -39Q-18 -56 0 -56T18 -39Z" fill="#c9634e"/><path d="M-7 -49h.1M0 -51h.1M7 -49h.1" stroke="${WHITE}" stroke-width="3.200" stroke-linecap="round"/>`;
  const SUGAR = `<path d="M-13 -10L0 -16L13 -10L0 -4Z" fill="#fffefa"/><path d="M-13 -10L0 -4V10L-13 4Z" fill="#ece9e1"/><path d="M13 -10L0 -4V10L13 4Z" fill="#cfcbc0"/>`;
  const BUTTER = `<ellipse cy="0" rx="26" ry="5" fill="#dbe6ea"/><path d="M-18 -14L-10 -20H20L14 -14Z" fill="#fbe9a6"/><path d="M-18 -14H14V-1H-18Z" fill="#f0d271"/><path d="M14 -14L20 -20V-7L14 -1Z" fill="#d6b24d"/>`;
  const holes = (list, c) => { const m = {}; for (const [x, y, d] of list) (m[d] ||= []).push(`M${x} ${y}h.1`); return Object.entries(m).map(([d, p]) => `<path d="${p.join('')}" stroke="${c}" stroke-width="${d}" stroke-linecap="round"/>`).join(''); };
  const fine = (() => { const r = rnd(77), a = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) a.push([Math.round(-27 + i * 10.6 + r() * 5), Math.round(-26 + j * 10.4 + r() * 5), [2, 3, 3, 4, 5][Math.floor(r() * 5)]]); return a; })();
  const SO = 'M-32 -39H32Q41 -39 41 -30Q41 -24 38 -21V33Q38 39 32 39H-32Q-38 39 -38 33V-21Q-41 -24 -41 -30Q-41 -39 -32 -39Z', SI = 'M-31 -34H31Q36 -34 36 -29Q36 -25 33 -22V30Q33 34 29 34H-29Q-33 34 -33 30V-22Q-36 -25 -36 -29Q-36 -34 -31 -34Z';
  const slice = (x, y, s, { crust = '#b9743a', face = '#f8e8c6', dot = '#dcbf8d', hs = fine } = {}) => at(x, y, s, `<path d="${SO}" fill="${crust}"/><path d="${SI}" fill="${face}"/>${holes(hs, dot)}`);
  const baguette = (x, y, s, r = 0) => at(x, y, s, `<path d="M-60 2C-58 -14 -40 -17 0 -17S58 -14 60 2C56 12 36 13 0 13S-56 12 -60 2Z" fill="#a9662f"/><path d="M-60 0C-56 -14 -40 -17 0 -17S56 -14 60 0C40 7 -40 7 -60 0Z" fill="#d08e4d"/><path d="M-38 -13L-28 1M-16 -15L-6 2M6 -15L16 1M28 -14L37 0" stroke="#f6dfb0" stroke-width="6" stroke-linecap="round"/>`, r);
  const DO = ['#f6e4be', '#dcc391', '#fff8e4'];
  const dough = (x, y, w, h, [a, b, c] = DO) => `<path d="M${x - w} ${y}C${x - w * 1.15} ${f1(y - h * 0.7)} ${f1(x - w * 0.6)} ${y - h} ${x} ${y - h}S${f1(x + w * 1.15)} ${f1(y - h * 0.7)} ${x + w} ${y}Q${x} ${f1(y + h * 0.16)} ${x - w} ${y}Z" fill="${a}"/><path d="M${f1(x + w * 0.45)} ${f1(y - h * 0.91)}C${f1(x + w * 1.02)} ${f1(y - h * 0.75)} ${f1(x + w * 1.1)} ${f1(y - h * 0.4)} ${x + w} ${y}Q${f1(x + w * 0.3)} ${f1(y + h * 0.12)} ${f1(x - w * 0.5)} ${f1(y + h * 0.06)}C${f1(x + w * 0.6)} ${y} ${f1(x + w * 0.9)} ${f1(y - h * 0.4)} ${f1(x + w * 0.45)} ${f1(y - h * 0.91)}Z" fill="${b}"/><path d="M${f1(x - w * 0.72)} ${f1(y - h * 0.5)}Q${f1(x - w * 0.6)} ${f1(y - h * 0.8)} ${f1(x - w * 0.25)} ${f1(y - h * 0.86)}" stroke="${c}" stroke-width="${f1(Math.max(2, h * 0.08))}" fill="none" stroke-linecap="round"/>`;
  const bowl = (x, y, w, h, a = '#8fa3ad', b = '#6f858f', c = '#c3cfd4') => `<path d="M${x - w} ${y - h}H${x + w}Q${x + w - 2} ${y} ${f1(x + w * 0.5)} ${y}H${f1(x - w * 0.5)}Q${x - w + 2} ${y} ${x - w} ${y - h}Z" fill="${a}"/><path d="M${x + w} ${y - h}Q${x + w - 2} ${y} ${f1(x + w * 0.5)} ${y}H${f1(x + w * 0.2)}Q${f1(x + w * 0.72)} ${y - 4} ${f1(x + w * 0.72)} ${y - h}Z" fill="${b}"/><path d="M${x - w - 2} ${y - h}H${x + w + 2}V${y - h + 5}H${x - w - 2}Z" fill="${c}"/>`;
  const GN = '#b5623c', GA = '#dca02f';
  const spring = (x, y, n, a = 7, w = 3.5, c = GN) => `<path d="M${x} ${y}q${a * 0.5} ${-a * 1.7} ${a} 0${`t${a} 0`.repeat(n - 1)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const hand = (x, y, r, c = '#6a98bd') => at(x, y, 1, `<path d="M0 -46V-20" stroke="${c}" stroke-width="17"/><path d="M0 -20V-6" stroke="#f3cfae" stroke-width="12"/><path d="M-9 0Q-9 -11 0 -11T9 0Q8 8 0 8T-9 0Z" fill="#f3cfae"/><path d="M-4 2v5M0 2v6M4 2v5" stroke="#dba981" stroke-width="1.400" stroke-linecap="round"/>`, r);
  const flame = (x, y, s) => at(x, y, s, `<path d="M0 0C-12 0 -14 -10 -8 -17C-7 -13 -5 -13 -4 -16C-4 -24 1 -27 3 -32C6 -24 14 -18 12 -8Q10 0 0 0Z" fill="#e08a3c"/><path d="M0 0C-6 0 -7 -6 -3 -10C-1 -8 1 -11 2 -15C6 -10 8 0 0 0Z" fill="#f5cf62"/>`);
  const ear = (x, y, s, [a, b], n = 5, awn = 0, wd = 1) => at(x, y, s, `<path d="M0 0V${-30 - n * 10}" stroke="${b}" stroke-width="3"/>${awn ? `<path d="${Array.from({ length: n }, (_, i) => `M-6 ${-36 - i * 10}L-${12 + awn * 0.4} ${-52 - i * 10 - awn}M6 ${-36 - i * 10}L${12 + awn * 0.4} ${-52 - i * 10 - awn}`).join('')}" stroke="${a}" stroke-width="1.300"/>` : ''}<path d="${Array.from({ length: n }, (_, i) => `M0 ${-26 - i * 10}q${-11 * wd} -1 ${-10 * wd} -13q${10 * wd} 1 ${10 * wd} 13`).join('')}" fill="${a}"/><path d="${Array.from({ length: n }, (_, i) => `M0 ${-26 - i * 10}q${11 * wd} -1 ${10 * wd} -13q${-10 * wd} 1 ${-10 * wd} 13`).join('')}" fill="${b}"/><path d="M0 ${-26 - n * 10}q-6 -7 0 -15q6 8 0 15Z" fill="${a}"/>`);
  const WE = ['#e8b852', '#c98f33'], RY = ['#b3ad84', '#8b8862'], HA = ['#d39a45', '#ab742b'], SF = ['#f0d28a', '#d1ab5c'];
  const gas = (l, c = '#8fbfdc') => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.3)}" r="${f1(r * 0.35)}" fill="${WHITE}"/>`).join('');
  const table = (h, y, wall) => `${bg(h, wall)}<path d="M0 ${y}H320V${h}H0Z" fill="#b98a63"/><path d="M0 ${y}H320V${y + 5}H0Z" fill="#d9b083"/>`;
  const tin = (x, y, w, h, inner) => `${shadow(x, y + 2, w + 8, 5)}<path d="M${x - w - 4} ${y - h}H${x + w + 4}L${x + w} ${y}H${x - w}Z" fill="#6f858f"/>${inner}<path d="M${x - w - 5} ${y - h}L${x - w} ${y}H${x + w}L${x + w + 5} ${y - h}" stroke="#a9b9c0" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  const roll = (x, y, r, [a, b] = DO) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${b}"/><circle cx="${f1(x - r * 0.08)}" cy="${f1(y - r * 0.08)}" r="${f1(r * 0.9)}" fill="${a}"/><path d="M${x} ${y}q${f1(r * 0.4)} ${f1(-r * 0.3)} ${f1(r * 0.35)} ${f1(r * 0.15)}q${f1(-r * 0.2)} ${f1(r * 0.5)} ${f1(-r * 0.7)} ${f1(r * 0.1)}q${f1(-r * 0.15)} ${f1(-r * 0.7)} ${f1(r * 0.5)} ${f1(-r * 0.75)}q${f1(r * 0.6)} ${f1(r * 0.1)} ${f1(r * 0.5)} ${f1(r * 0.8)}" stroke="#c4a468" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
  const humps = (x, w, y, top, [a, b, c]) => { const d = w * 2 / 3, l = x - w; return `<path d="M${l} ${y}V${top + 12}${[0, 1, 2].map(i => `C${f1(l + d * i - 3)} ${top - 5} ${f1(l + d * (i + 1) + 3)} ${top - 5} ${f1(l + d * (i + 1))} ${top + 12}`).join('')}V${y}Z" fill="${a}"/><path d="M${f1(x + w * 0.72)} ${y}V${top}Q${x + w + 2} ${top} ${x + w} ${top + 12}V${y}Z" fill="${b}"/><path d="${[1, 2].map(i => `M${f1(l + d * i)} ${top + 11}v12`).join('')}" stroke="${b}" stroke-width="3" stroke-linecap="round"/><path d="M${l + 7} ${top + 9}q3 -7 10 -7" stroke="${c}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`; };
  const yeast = (x, y, r, face = 1) => at(x, y, r / 40, `<ellipse rx="42" ry="37" fill="#c79436"/><ellipse cx="-2" cy="-2" rx="39" ry="33.500" fill="#efc55c"/><ellipse cx="17" cy="-14" rx="11" ry="9" fill="#d9a63f"/><path d="M-27 -14Q-20 -26 -6 -28" stroke="#fbe6a8" stroke-width="5" fill="none" stroke-linecap="round"/>${face ? `<circle cx="-13" cy="2" r="3" fill="${INK}"/><circle cx="11" cy="2" r="3" fill="${INK}"/><path d="M-7 9Q-1 16 5 9" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="-20" cy="10" r="4.500" fill="#e79a78"/><circle cx="18" cy="10" r="4.500" fill="#e79a78"/>` : ''}`);

  // ---------- きじの なかの あわ ----------
  // かさならない あわを ならべる。ok(x, y, r) が まるい はんい などの じょうけん
  const pack = (n, [x0, y0, x1, y1], r0, r1, seed, ok = () => true, gap = 2) => { const q = rnd(seed), a = []; for (let k = 0; k < 6000 && a.length < n; k++) { const r = r1 - (r1 - r0) * Math.max(a.length / n, q() * 0.6), x = Math.round(x0 + q() * (x1 - x0)), y = Math.round(y0 + q() * (y1 - y0)); if (ok(x, y, r) && a.every(([a1, b1, c1]) => Math.hypot(x - a1, y - b1) > r + c1 + gap)) a.push([x, y, Math.round(r * 2) / 2]); } return a; };
  const inC = (cx, cy, R) => (x, y, r) => Math.hypot(x - cx, y - cy) < R - r - 2;
  const box = (cx, cy, R) => [cx - R, cy - R, cx + R, cy + R];
  // くうきの あわ＝しろっぽい、やけた あな＝こい ベージュ、ガス＝あお
  const air = l => holes(l.map(([x, y, r]) => [x, y, r * 2]), '#cfae74') + holes(l.map(([x, y, r]) => [f1(x + r * 0.1), f1(y + r * 0.14), f1(r * 1.64)]), '#fffaf0');
  const hole = l => holes(l.map(([x, y, r]) => [x, y, r * 2]), '#cda970') + holes(l.map(([x, y, r]) => [f1(x + r * 0.12), f1(y + r * 0.2), f1(r * 1.5)]), '#e4c993');
  const lens = (id, x, y, r, inner, base = '#f6e4be') => `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs><circle cx="${x + 3}" cy="${y + 5}" r="${r + 4}" fill="#2a2924" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${base}"/><g clip-path="url(#${id})">${inner}</g>`;
  const dash = d => `<path d="${d}" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="5 4" fill="none"/>`;
  // くうきの すじ：まがって さがる やじるし
  const wind = (x, y, k = 1, c = '#f4fbfd') => `<path d="M${x} ${y}q${8 * k} 12 0 22q${-5 * k} 7 -1 13" stroke="${c}" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M${x - 8} ${y + 33}h14l-6 10z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
  const alc = (x, y, r = 5) => drop(x, y, r, 0, '#8f83bf');
  // グルテンの まくで できた あわ
  const film = (x, y, r, inner = '#fff8e4') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${inner}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${GA}" stroke-width="7"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${GN}" stroke-width="3" stroke-dasharray="5 4"/><path d="M${f1(x - r * 0.72)} ${f1(y - r * 0.3)}Q${f1(x - r * 0.6)} ${f1(y - r * 0.62)} ${f1(x - r * 0.28)} ${f1(y - r * 0.73)}" stroke="${WHITE}" stroke-width="${f1(r * 0.1)}" fill="none" stroke-linecap="round"/>`;
  const push = (x, y, r, l, c = '#6a98bd', w = 6, dirs = [0, 90, 180, 270]) => dirs.map(d => { const a = d * Math.PI / 180; return arrow(f1(x + Math.sin(a) * (r + l)), f1(y - Math.cos(a) * (r + l)), d, l - 6, c, w); }).join('');
  const ovenBg = h => `${bg(h, '#7a3d28')}<path d="M0 0H320V34Q160 64 0 34Z" fill="#a8532f"/><path d="M0 ${h}V${h - 50}Q160 ${h - 80} 320 ${h - 50}V${h}Z" fill="#c9693a"/>`;

  add('br-mix-air', '320 220', 'ボウルで きじを こねると、そとの くうきが まきこまれ、きじの なかに ちいさな あわが ちらばる。この あわが あなの もと', `
    ${table(220, 112, '#bcd6de')}<path d="M0 58H46V64H0Z" fill="#b0835a"/>${at(22, 58, 0.55, SACK())}
    ${shadow(84, 184, 62, 7)}${dough(84, 142, 46, 40)}${air([[62, 126, 4], [84, 132, 5], [104, 124, 4], [82, 112, 3], [115, 135, 3]])}${hand(62, 106, -20)}${hand(106, 106, 20)}${bowl(84, 183, 62, 46)}
    ${wind(84, 58)}${wind(24, 82, -1)}${wind(148, 42, 1)}
    ${dash('M116 126L186 60M116 142L188 152')}
    ${lens('br-mix-air-c', 238, 104, 64, `<path d="M180 150Q240 124 310 140V180H180Z" fill="#ead3a2"/>${air(pack(24, box(238, 104, 64), 3, 6, 11, inC(238, 104, 64), 5))}`)}
    ${tag(84, 24, 'くうき', null, null, 13)}${tag(84, 202, 'こねる', null, null, 13)}${tag(234, 202, 'ちいさな あわ＝あなの もと', null, null, 11.5)}`);

  add('br-no-new-air', '320 226', 'くうきが はいるのは こねる ときだけ。そのあと ガスぬきや のばす ときには あたらしい くうきは はいらず、すでに ある あわが わかれて かずが ふえる', `
    <rect width="160" height="226" fill="#b98a63"/><rect x="160" width="160" height="226" fill="#8fa99f"/><path d="M0 74H160V79H0ZM0 148H160V151H0Z" fill="#a87a55"/><path d="M160 74H320V77H160ZM160 148H320V151H160Z" fill="#83a095"/>
    ${shadow(80, 158, 62, 8)}${dough(80, 152, 54, 62)}${air([[52, 128, 7], [74, 138, 7], [98, 130, 8], [118, 142, 6], [64, 108, 6], [88, 110, 7], [108, 114, 6], [42, 145, 5]])}${hand(50, 98, -26, '#5f9f7f')}${hand(110, 98, 26, '#5f9f7f')}
    ${wind(80, 44)}${mark(112, 48, true, 11)}
    ${shadow(240, 158, 72, 7)}<path d="M172 142Q170 118 194 118H288Q312 118 310 142Q310 156 290 157H192Q172 156 172 142Z" fill="#f6e4be"/><path d="M310 138Q312 156 290 157H192Q176 156 172 148Q240 154 296 146Q308 144 310 138Z" fill="#dcc391"/>
    ${air(pack(30, [182, 126, 300, 147], 2, 3.5, 7, () => true, 3))}
    <path d="M206 107H284" stroke="#8a5f42" stroke-width="7" stroke-linecap="round"/><path d="M218 107H272" stroke="#c08a55" stroke-width="20" stroke-linecap="round"/><path d="M218 101H270" stroke="#deb27f" stroke-width="4" stroke-linecap="round"/>
    ${wind(232, 44)}${mark(262, 60, false, 11)}<rect x="158" width="4" height="226" fill="${WHITE}"/>
    ${tag(80, 22, 'こねる とき', null, null, 14)}${tag(240, 22, 'そのあと', null, null, 14)}${tag(80, 184, 'くうきが はいる', null, null, 12)}${tag(240, 180, 'あたらしい くうきは なし', null, null, 11.5)}${tag(240, 206, 'あわが わかれて ふえる', null, null, 11.5)}`);

  add('br-yeast', '320 238', 'イーストは ちいさな いきもの。とうを たべて、たんさんガスと アルコールを おなじ かずずつ だす。パンの イーストは 1グラムに 100おく', `
    ${bg(238, '#eecf94')}<path d="M0 0H320V34Q230 58 150 36T0 44Z" fill="#e2bd7a"/>${[[30, 60, 9], [292, 98, 8], [214, 160, 7], [96, 36, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f8e6bd"/>`).join('')}
    <path d="M0 186H320V238H0Z" fill="#a87a5c"/><path d="M0 186H320V191H0Z" fill="#c69a74"/>
    ${at(34, 88, 0.95, SUGAR)}${at(58, 110, 0.95, SUGAR)}${at(26, 118, 0.95, SUGAR)}${arrow(100, 104, 90, 14, '#c97f3e', 8)}
    ${yeast(150, 112, 42)}${yeast(188, 80, 16, 0)}
    ${arrow(230, 74, 62, 18, '#4f7fa8', 7)}${arrow(230, 142, 118, 18, '#7466ad', 7)}
    ${gas([[250, 66, 8], [272, 54, 8], [292, 70, 8]])}${alc(250, 140, 7)}${alc(272, 152, 7)}${alc(292, 138, 7)}
    ${shadow(58, 220, 46, 4, 0.2)}<path d="M72 214L132 208" stroke="#8fa3ad" stroke-width="6" stroke-linecap="round"/><ellipse cx="46" cy="214" rx="32" ry="10" fill="#c3cfd4"/><path d="M20 211Q32 196 46 196T72 211Q46 218 20 211Z" fill="#cfa869"/><path d="M32 208h.1M40 203h.1M48 208h.1M56 203h.1M62 209h.1M46 200h.1" stroke="#a87f45" stroke-width="3.500" stroke-linecap="round"/>
    ${tag(42, 150, 'とう', null, null, 13)}${tag(152, 170, 'イースト（パンこうぼ）', null, null, 12)}${tag(268, 30, 'たんさんガス', null, null, 12)}${tag(268, 176, 'アルコール', null, null, 12)}${tag(226, 214, '1グラムに 100おく', null, null, 13)}`);

  {
    // みずを ふくんだ きじの なか。gasIn が あわに はいった ガス
    const wet = (x, id, R, free, inn) => `<defs><clipPath id="${id}"><rect x="${x + 6}" y="44" width="146" height="118" rx="16"/></clipPath></defs><g clip-path="url(#${id})"><rect x="${x + 6}" y="44" width="146" height="118" fill="#a9d0e2"/><path d="M${x} 60Q${x + 40} 48 ${x + 80} 60T${x + 160} 58V40H${x}Z" fill="#c6e2ec"/><path d="M${x} 150Q${x + 50} 138 ${x + 90} 150T${x + 160} 146V170H${x}Z" fill="#8dbbd3"/></g>${film(x + 108, 100, R)}${yeast(x + 38, 132, 17)}${gas(free.map(([a, b]) => [x + a, b, 4.500]), '#4f7fa8')}${gas(inn.map(([a, b]) => [x + a, b, 4.500]), '#4f7fa8')}`;
    add('br-co2-water', '320 208', 'イーストが だした たんさんガスは、まず きじの なかの みずに とける。みずが ガスで いっぱいに なってから、あわの なかに はいる', `
      ${bg(208, '#dcc08a')}<path d="M0 0H320V20Q240 40 160 24T0 30Z" fill="#cfae74"/><path d="M0 208V190Q80 174 160 190T320 186V208Z" fill="#cfae74"/>
      ${wet(0, 'br-co2-water-a', 24, [[56, 112], [44, 92], [70, 128], [28, 76], [66, 74]], [])}
      ${wet(160, 'br-co2-water-b', 33, [[56, 114], [40, 100], [64, 146], [24, 90], [52, 76], [72, 58], [22, 62], [120, 146], [142, 56], [44, 60], [140, 150]], [[98, 90], [116, 84], [124, 104], [106, 112]])}${arrow(247, 101, 90, 15, '#2f5f86', 6)}
      ${tag(80, 22, '1. まず みずに とける', null, null, 12)}${tag(240, 22, '2. いっぱいに なると', null, null, 12)}${tag(30, 58, 'みず', null, null, 11.5)}
      ${tag(80, 182, 'あわには まだ はいらない', 108, 116, 11.5)}${tag(240, 182, 'あわに はいって ふくらむ', 268, 122, 11.5)}`);
  }

  add('br-balloon', '320 246', 'あわの なかに ガスが たまると、うちがわから おす ちからが つよく なる。あわの まくの ほねぐみは グルテンで、ふうせんの ように のびる。きじは やく 3ばいに ふくらむ', `
    ${bg(246, '#dfe9dc')}<path d="M0 186H320V246H0Z" fill="#b98a63"/><path d="M0 186H320V191H0Z" fill="#d9b083"/><path d="M0 0H164V206Q120 216 80 206T0 210Z" fill="#eed39a"/><path d="M0 0H164V20Q120 34 60 22T0 28Z" fill="#e2c284"/>
    ${film(82, 112, 48)}${gas([[66, 96, 6], [92, 88, 6], [104, 112, 6], [82, 118, 6], [60, 124, 6], [92, 138, 6], [78, 74, 5], [110, 92, 5]])}${push(82, 112, 54, 22, '#4f7fa8', 7)}
    <path d="M190 74Q194 82 187 91" stroke="#8a7a69" stroke-width="1.800" fill="none"/>${at(190, 48, 1, '<path d="M0 27C-16 18 -22 4 -20 -8S-10 -28 0 -28S18 -20 20 -8S16 18 0 27L4 32H-4Z" fill="#d2563f"/><path d="M8 -26C16 -22 20 -14 20 -8C22 4 16 18 0 27C12 10 16 -10 8 -26Z" fill="#a84c39"/><path d="M-12 -8Q-11 -17 -4 -20" stroke="#f0a994" stroke-width="4" fill="none" stroke-linecap="round"/>')}
    ${[[200, 162, 24], [284, 114, 72]].map(([x, y, h]) => `${shadow(x, 188, 32, 4)}<path d="M${x - 26} 186V${y + 6}Q${x - 26} ${y} ${x - 14} ${y}Q${x} ${y - 5} ${x + 14} ${y}Q${x + 26} ${y} ${x + 26} ${y + 6}V186Z" fill="#f6e4be"/><path d="M${x + 14} ${y}Q${x + 26} ${y} ${x + 26} ${y + 6}V186H${x + 12}Q${x + 20} 170 ${x + 14} ${y}Z" fill="#dcc391"/>`).join('')}${air([[186, 174, 2.5], [200, 178, 2.5], [208, 170, 2.5], [268, 136, 6], [286, 128, 5], [298, 146, 6], [278, 158, 7], [296, 172, 5], [266, 176, 4]])}
    ${[200, 284].map(x => `<path d="M${x - 29} 96H${x + 29}V184Q${x + 29} 188 ${x + 25} 188H${x - 25}Q${x - 29} 188 ${x - 29} 184Z" fill="#cfe2e8" opacity=".4"/><path d="M${x - 31} 95H${x + 31}V100H${x - 31}Z" fill="${WHITE}" opacity=".9"/>`).join('')}${arrow(251, 146, 90, 13, '#c97f3e', 7)}
    ${tag(82, 226, 'まく＝グルテン', 48, 146, 12.5)}${tag2(264, 46, 'ふうせんの', 'ように のびる', 11.5)}${tag(200, 206, 'まえ', null, null, 13)}${tag(272, 206, 'やく 3ばい', null, null, 13)}${tag(82, 20, 'ガスが おして', null, null, 13)}`);

  add('br-oven-spring', '320 224', 'オーブンに いれると、やきはじめに きじが さらに おおきく ふくらむ。これを「かまのび」と いう。みずに とけて いた たんさんガスが でて きて、あわを おす', `
    ${bg(224, '#d8c4ae')}<path d="M0 194H320V224H0Z" fill="#b98a63"/><path d="M8 14H174Q182 14 182 22V200H0V22Q0 14 8 14Z" fill="#5d6c75"/><path d="M10 26H170V186H10Z" fill="#7a3d28"/><path d="M10 26H170V52Q90 70 10 52Z" fill="#a8532f"/><path d="M10 186V150Q90 128 170 150V186Z" fill="#c9693a"/><path d="M18 34H162M18 178H162" stroke="#fbd27a" stroke-width="5" stroke-linecap="round"/><path d="M10 166H170" stroke="#9fb0b8" stroke-width="4"/>
    ${tin(90, 163, 48, 56, humps(90, 46, 162, 76, ['#f3d9a4', '#d9b674', '#fff3d2']))}${air([[62, 104, 5], [84, 96, 4], [108, 104, 5], [72, 122, 4], [96, 124, 5], [116, 130, 4], [60, 142, 4], [82, 144, 5], [104, 148, 4]])}
    <path d="M45 122V118Q52 108 60 112T75 118Q82 108 90 112T105 118Q112 108 120 112T135 118V122" stroke="#8a4a24" stroke-width="2.200" stroke-dasharray="4 3" fill="none"/>${arrow(28, 80, 0, 30, '#fbd27a', 7)}${arrow(152, 80, 0, 30, '#fbd27a', 7)}
    ${dash('M108 104L196 60M108 108L200 146')}
    ${lens('br-oven-spring-c', 250, 104, 54, `<path d="M190 50H310V160H190Z" fill="#a9d0e2"/><path d="M190 140Q250 124 310 142V170H190Z" fill="#8dbbd3"/>${film(250, 104, 27)}${gas([[242, 98, 4.5], [257, 95, 4.5], [250, 112, 4.5], [212, 84, 4], [214, 128, 4], [288, 82, 4], [287, 128, 4], [250, 148, 4]], '#4f7fa8')}${[[223, 91, 118], [225, 122, 62], [276, 90, 242], [275, 121, 298]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0l-4 6h8z" fill="#2f5f86"/>`).join('')}${push(250, 104, 30, 16, '#c9634e', 5, [0, 90, 270])}`)}
    ${tag(250, 26, 'かまのび', null, null, 15)}${tag(90, 208, 'てんせん＝いれる まえ', null, null, 12)}${tag2(250, 188, 'とけて いた ガスが', 'でて きて おす', 11.5)}`);

  add('br-steam', '320 236', 'やきあがりに ちかづくと、アルコールと みずの ゆげが あわの なかを ささえる。アルコールは 78.4どで、みずは 100どで ふっとうするので、アルコールが さきに でて いく', `
    ${bg(236, '#a8532f')}<path d="M0 0H320V26Q160 48 0 26Z" fill="#c9693a"/><path d="M0 84Q40 70 90 74T320 68V236H0Z" fill="#b9743a"/><path d="M0 94Q40 80 90 84T320 78V236H0Z" fill="#f8e8c6"/>
    ${hole([[112, 104, 5], [134, 98, 4], [300, 98, 5], [112, 200, 6], [130, 218, 4], [276, 222, 5], [306, 214, 4], [256, 100, 4]])}
    ${film(190, 156, 46, '#eaf4f6')}${alc(172, 146, 6)}${alc(204, 132, 6)}${alc(188, 176, 6)}<path d="M178 170q-5 -7 0 -13t0 -13M212 170q-5 -7 0 -13t0 -13M194 156q-5 -7 0 -13t0 -13" stroke="#6a98bd" stroke-width="3" fill="none" stroke-linecap="round"/>${push(190, 156, 50, 22, '#c9634e', 6, [270])}
    ${arrow(238, 52, 25, 54, '#8f83bf', 8)}${alc(222, 48, 6)}${alc(258, 58, 6)}
    ${arrow(272, 156, 90, 22, '#6a98bd', 8)}
    <path d="M36 44V176" stroke="${WHITE}" stroke-width="18" stroke-linecap="round"/><circle cx="36" cy="188" r="16" fill="${WHITE}"/><path d="M36 50V184" stroke="#d2563f" stroke-width="7"/><circle cx="36" cy="188" r="10.500" fill="#d2563f"/><path d="M28 77.600H44" stroke="#7466ad" stroke-width="3"/><path d="M28 50H44" stroke="#4f7fa8" stroke-width="3"/>
    ${tag(79, 50, '100ど', 43, 50, 12.5)}${tag(82, 79, '78.4ど', 43, 78, 12.5)}${tag(36, 216, 'おんど', null, null, 12)}
    ${tag(256, 26, 'さきに アルコール', null, null, 12)}${tag2(278, 184, 'あとから', 'みずの ゆげ', 11.5, 72)}${tag(190, 220, 'あわを ささえる', null, null, 12)}`);

  add('br-set', '320 224', 'オーブンで 60どを こえると、でんぷんが のりの ように かたまり、グルテンも かたまる。きじが スポンジの ように かたまるので、あわの かたちが あなとして のこる', `
    ${ovenBg(224)}<path d="M0 160H320" stroke="#9fb0b8" stroke-width="5"/><path d="M0 167H320" stroke="#5f2e1e" stroke-width="2"/>
    <path d="M28 44V134" stroke="${WHITE}" stroke-width="16" stroke-linecap="round"/><circle cx="28" cy="142" r="14" fill="${WHITE}"/><path d="M28 62V142" stroke="#d2563f" stroke-width="6"/><circle cx="28" cy="142" r="9" fill="#d2563f"/><path d="M20 82H36" stroke="${INK}" stroke-width="2.500"/>
    <path d="M78 156C66 130 72 84 84 74Q116 62 148 72C166 84 172 132 162 156Q120 164 78 156Z" fill="#f6e4be"/><path d="M148 72C166 84 172 132 162 156Q140 161 120 160Q154 150 148 72Z" fill="#dcc391"/><path d="M84 92Q86 80 98 78" stroke="#fff8e4" stroke-width="4" fill="none" stroke-linecap="round"/>${gas([[96, 98, 8], [120, 88, 8], [142, 98, 8], [106, 120, 9], [132, 122, 9], [92, 142, 7], [118, 145, 7], [146, 145, 7]], '#a9d0e2')}
    ${arrow(208, 114, 90, 22, '#fbd27a', 9)}
    ${at(262, 116, 1.08, `<path d="${SO}" fill="#a9662f"/><path d="${SI}" fill="#f8e8c6"/>${hole([[-20, -18, 7.5], [2, -24, 7.5], [22, -18, 7.5], [-11, 3, 8], [13, 4, 8], [-24, 23, 6], [0, 26, 6.5], [23, 25, 6]])}`)}
    ${tag(72, 48, '60ど', 33, 82, 13)}${tag(118, 180, 'やわらかい', null, null, 12)}${tag(240, 180, 'かたまって あなが のこる', null, null, 11.5)}${tag(160, 22, '60どを こえると でんぷんが かたまる', null, null, 12.5)}${tag(160, 206, 'グルテンも かたまる', null, null, 12)}`);

  {
    const C = [[34, 66, 20], [80, 58, 19], [122, 76, 18], [30, 112, 18], [74, 106, 21], [118, 122, 19], [48, 150, 15], [90, 152, 16]];
    const J = [[0, 1], [1, 4], [0, 3], [4, 5], [2, 5], [4, 6], [5, 7], [1, 2]];
    add('br-sponge', '320 226', 'やきあがる すこし まえに、あわと あわの あいだの うすい まくが やぶれて、となりと つながる。とじた あわの あつまりから、つながった あなの スポンジに かわる', `
      ${bg(226, '#f6e4be')}<rect x="160" width="160" height="226" fill="#f1d8a3"/><path d="M0 0H320V34H0Z" fill="#b9743a"/><path d="M0 34H320V39H0Z" fill="#d59a58"/><path d="M0 178H160V226H0Z" fill="#dcc391"/><path d="M160 178H320V226H160Z" fill="#cfa869"/>
      ${C.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 2}" fill="${GA}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fffaf0"/><path d="M${f1(x - r * 0.65)} ${f1(y - r * 0.2)}q${f1(r * 0.1)} ${f1(-r * 0.4)} ${f1(r * 0.45)} ${f1(-r * 0.5)}" stroke="#a9d0e2" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
      <g transform="translate(172 0)"><path d="${J.map(([a, b]) => `M${C[a][0]} ${C[a][1]}L${C[b][0]} ${C[b][1]}`).join('')}" stroke="#b98a4c" stroke-width="23"/>${C.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 1}" fill="#b98a4c"/>`).join('')}<path d="${J.map(([a, b]) => `M${C[a][0]} ${C[a][1]}L${C[b][0]} ${C[b][1]}`).join('')}" stroke="#d3ac6c" stroke-width="18"/>${C.map(([x, y, r]) => `<circle cx="${x}" cy="${y + 1.5}" r="${r - 2}" fill="#d3ac6c"/>`).join('')}</g>
      <rect x="158" width="4" height="226" fill="${WHITE}"/><circle cx="160" cy="98" r="14" fill="${WHITE}"/>${arrow(170, 98, 90, 15, '#c97f3e', 8)}
      ${tag(160, 19, 'やきあがる すこし まえ', null, null, 13)}${tag(160, 168, 'やぶれる', null, null, 13)}${tag2(76, 204, 'とじた あわ', '（フォーム）', 12)}${tag2(244, 204, 'つながった あな', '（スポンジ）', 12)}`);
  }

  {
    const MILK = `<path d="M-15 -34H15V-3Q15 0 12 0H-12Q-15 0 -15 -3Z" fill="#dbe6ea"/><path d="M7 -34H15V-3Q15 0 12 0H5Q9 -16 7 -34Z" fill="#b3c6ce"/><path d="M-13 -20Q0 -27 13 -20V-4Q13 -2 11 -2H-11Q-13 -2 -13 -4Z" fill="#fffdf4"/><path d="M-17 -40H17V-32H-17Z" fill="#6a98bd"/>`;
    const four = x => `${at(x - 36, 114, 0.6, SACK())}${at(x + 36, 114, 0.72, GLASS)}${at(x - 36, 172, 0.66, SALT)}${at(x + 36, 172, 0.92, YBOWL)}<g class="lb">${T(x - 36, 130, 'こむぎこ', 12)}${T(x + 36, 130, 'みず', 12)}${T(x - 36, 188, 'しお', 12)}${T(x + 36, 188, 'イースト', 12)}</g>`;
    add('br-ingredients', '320 272', 'フランスパンは こむぎこ・みず・しお・イーストだけ。しょくパンには、さとう・ミルクの こな・あぶらも いれる ことが ある（いわての しけんの はいごう）', `
      <rect width="160" height="272" fill="#c4d6ca"/><rect x="160" width="160" height="272" fill="#f3e0c6"/>
      <path d="M0 114H320V134H0ZM0 172H320V192H0Z" fill="#d9b083"/><path d="M0 134H320V138H0ZM0 192H320V196H0Z" fill="#a87a55"/><rect x="158" width="4" height="196" fill="${WHITE}"/><path d="M0 196H160V272H0Z" fill="#9fb8a9"/><path d="M160 196H320V272H160Z" fill="#e5b98a"/><path d="M160 252H320V272H160Z" fill="#d39b66"/>
      ${baguette(80, 52, 0.95, -5)}${slice(240, 51, 0.5)}${four(80)}${four(240)}
      ${at(182, 242, 0.8, SUGAR)}${at(240, 252, 0.72, MILK)}${at(297, 250, 0.72, BUTTER)}
      <g class="lb">${T(181, 266, 'さとう', 11.5)}${T(238, 266, 'ミルクの こな', 11.5)}${T(297, 266, 'あぶら', 11.5)}</g>
      ${tag(80, 16, 'フランスパン', null, null, 13)}${tag(240, 16, 'しょくパン', null, null, 13)}${tag(80, 232, 'この 4つだけ', null, null, 13)}${tag(240, 209, 'しょくパンには これも', null, null, 11.5)}`);
  }

  add('br-mix-level', '320 262', 'でんとうてきな フランスパンは こねるのを すこしで やめるので、あわが すくなく まくが あつい。よく こねるほど ねばりが つよく なり、くうきが たくさん はいる', `
    <rect width="160" height="262" fill="#a9c3b4"/><rect x="160" width="160" height="262" fill="#a9c2cc"/><path d="M0 186H320V262H0Z" fill="#b98a63"/><path d="M0 186H320V191H0Z" fill="#d9b083"/>
    ${[[80, 0], [240, 1]].map(([x, k]) => `${shadow(x, 214, 50, 6)}${k ? dough(x, 184, 36, 28) : `<path d="M${x - 36} 184L${x - 33} 170L${x - 23} 172L${x - 16} 160L${x - 4} 166L${x + 6} 157L${x + 14} 166L${x + 27} 164L${x + 36} 184Z" fill="#f0dcb2"/><path d="M${x + 6} 157L${x + 14} 166L${x + 27} 164L${x + 36} 184H${x + 8}L${x + 14} 172Z" fill="#d8bd89"/>`}${bowl(x, 213, 46, 34)}${dash(`M${x - 10} 170L${x - 44} 118M${x + 10} 170L${x + 44} 118`)}`).join('')}
    ${lens('br-mix-level-a', 80, 100, 48, air([[62, 82, 10], [98, 90, 9], [70, 122, 10], [102, 124, 7]]))}
    ${lens('br-mix-level-b', 240, 100, 48, air(pack(42, box(240, 100, 48), 2.5, 5, 23, inC(240, 100, 49), 2)))}
    ${[[143, 172], [303, 172], [303, 146]].map(([x, y]) => `<path d="M${x - 8} ${y + 2}A8 8 0 1 1 ${x + 2} ${y + 8}" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x - 6} ${y + 9}l9 -6v11z" fill="${WHITE}" stroke="${WHITE}" stroke-width="1" stroke-linejoin="round"/>`).join('')}<rect x="158" width="4" height="262" fill="${WHITE}"/>
    ${tag2(80, 25, 'すこし こねる', '（フランスパン）', 12.5)}${tag(240, 24, 'よく こねる', null, null, 13)}${tag2(80, 239, 'あわ すくない', 'まく あつい', 12)}${tag(240, 238, 'くうきが たくさん', null, null, 12)}`);

  {
    // よこから みた ローラー。t が きじの あつさ
    const mill = (y, t, id, l, s1, s2, p) => `<path d="M0 ${y + 32}H320V${y + 40}H0Z" fill="#46535a"/><path d="M0 ${y + 32}H320V${y + 35}H0Z" fill="#8fa3ad"/><path d="M0 ${y - 16}Q44 ${y - 18} 74 ${y - t / 2}H320V${y + t / 2}H74Q44 ${y + 18} 0 ${y + 16}Z" fill="#f6e4be"/><path d="M0 ${y + 8}Q44 ${y + 8} 74 ${y + t / 2 - 1.5}H320V${y + t / 2}H74Q44 ${y + 18} 0 ${y + 16}Z" fill="#d5b980"/>${[-1, 1].map(k => { const c = y + k * (t / 2 + 22); return `<circle cx="78" cy="${c}" r="22" fill="#7f929b"/><circle cx="76" cy="${c - 2}" r="18" fill="#c3cfd4"/><circle cx="78" cy="${c}" r="6" fill="#5d6c75"/>`; }).join('')}<path d="M118 ${y - t / 2 - 5}V${y - 24}M118 ${y + t / 2 + 5}V${y + 24}" stroke="${RED}" stroke-width="2"/><path d="M114 ${y - t / 2 - 8}h8l-4 7zM114 ${y + t / 2 + 8}h8l-4 -7z" fill="${RED}"/>${arrow(204, y + 20, 90, 28, '#e09d62', 7)}${lens(id, 266, y, 36, air(l), '#f6e4be')}${tag(160, y - 34, s1, 118, y, 13)}${tag(p, y + 52, s2, null, null, 12)}`;
    add('br-sheet', '320 262', 'きじを 5ミリの すきまに とおして うすく のすと、あわの かずが おおく こまかく そろう。10ミリの すきまでは、あわが すくなく まくが あつく あらい', `
      <rect width="320" height="131" fill="#a9c2cc"/><rect y="131" width="320" height="131" fill="#c4d6ca"/>
      ${mill(62, 7, 'br-sheet-a', pack(46, box(266, 62, 36), 2, 3, 31, inC(266, 62, 37), 2), 'すきま 5ミリ', 'あわが おおく こまかい', 236)}
      ${mill(193, 14, 'br-sheet-b', [[252, 180, 8], [278, 176, 6], [262, 206, 7], [284, 202, 9], [244, 200, 4]], 'すきま 10ミリ', 'あわが すくなく あらい', 236)}<rect y="129" width="320" height="4" fill="${WHITE}"/>`);
  }

  {
    const U = (x, y, h, w, t) => [['#d2b47c', t, 0], ['#f6e4be', t - 3.5, -1]].map(([c, k, d]) => `<path d="M${x - w} ${y - h + d}V${y - w + d}A${w} ${w} 0 0 0 ${x + w} ${y - w + d}V${y - h + d}" stroke="${c}" stroke-width="${k}" fill="none" stroke-linecap="round"/>`).join('');
    add('br-shokupan-mold', '320 236', '3きんの かくしょくパンは、きじを わざわざ 6つに わけ、ぼうの かたちに のばし、Uの じに して かたに つめる。1つが ちいさいので うすく のばせて、あわが ふえる', `
      ${bg(236, '#b98a63')}<path d="M0 60H320M0 124H320M0 188H320" stroke="#a87a55" stroke-width="2"/><path d="M20 22h.1M108 18h.1M190 88h.1M300 20h.1M14 116h.1M306 116h.1M150 20h.1" stroke="#f3e6cf" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      ${shadow(38, 76, 30, 5)}${dough(38, 72, 28, 44)}${arrow(83, 54, 90, 12, '#fbd9a8', 7)}
      ${[0, 1, 2, 3, 4, 5].map(i => { const x = 98 + i % 3 * 23, y = i < 3 ? 46 : 74; return shadow(x + 1, y + 1, 11, 2.500) + dough(x, y, 9.500, 17); }).join('')}${arrow(174, 54, 90, 12, '#fbd9a8', 7)}
      <path d="M190 57H252" stroke="#8f6643" stroke-width="15" stroke-linecap="round" opacity=".5"/><path d="M188 53H250" stroke="#d2b47c" stroke-width="15" stroke-linecap="round"/><path d="M188 51.500H250" stroke="#f6e4be" stroke-width="11" stroke-linecap="round"/>${arrow(278, 54, 90, 13, '#fbd9a8', 7)}${U(296, 74, 40, 9, 13)}
      <path d="M22 130H304V204H22Z" fill="#2a2924" opacity=".18"/><path d="M16 124H304V200H16Z" fill="#a9b9c0"/><path d="M23 131H297V193H23Z" fill="#5d6c75"/>${[0, 1, 2, 3, 4, 5].map(i => U(46 + i * 45.600, 189, 46, 10.500, 16)).join('')}
      ${tag(38, 100, 'きじ')}${tag(119, 100, '6つに わける', null, null, 11.5)}${tag(213, 100, 'ぼうに のばす', null, null, 11.5)}${tag(290, 100, 'Uの じ', null, null, 11.5)}${tag(160, 217, 'かたに 6こ つめる', null, null, 13)}`);
  }

  add('br-roll-cut', '320 232', 'のばした きじの なかで あわは よこに ながく のびる。それを ぼうに まいて、ちがう むきに きると、あわの かずが おおい めんが でて きて、きめの こまかい きりくちに なる', `
    ${wood(232, '#9fb8a9', '#93ad9d')}
    <rect x="13" y="73" width="102" height="72" rx="8" fill="#2a2924" opacity=".16"/><rect x="8" y="66" width="104" height="74" rx="8" fill="#dcc391"/><rect x="8" y="66" width="104" height="69" rx="8" fill="#f6e4be"/>
    <path d="M22 78h18M56 76h22M90 82h12M18 94h16M48 91h22M82 96h20M24 109h22M62 107h16M92 111h12M18 124h14M46 122h22M80 125h20" stroke="#cfae74" stroke-width="7" stroke-linecap="round"/><path d="M22 79h18M56 77h22M90 83h12M18 95h16M48 92h22M82 97h20M24 110h22M62 108h16M92 112h12M18 125h14M46 123h22M80 126h20" stroke="#fffaf0" stroke-width="4.500" stroke-linecap="round"/>
    ${arrow(140, 102, 90, 12, '#c97f3e', 8)}
    ${shadow(186, 130, 38, 5)}<path d="M156 78H204V128H156A12 25 0 0 1 156 78Z" fill="#f6e4be"/><path d="M146 114Q148 128 156 128H204V114Z" fill="#dcc391"/><ellipse cx="204" cy="103" rx="13" ry="25" fill="#e8cf9c"/><path d="M204 103q4 -5 4 2q-1 8 -6 5q-5 -6 -2 -15q5 -7 9 2q3 12 -2 18q-6 5 -10 -4q-3 -12 0 -20" stroke="#c4a468" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M180 64V142" stroke="${RED}" stroke-width="3" stroke-dasharray="6 4"/>
    ${arrow(238, 102, 90, 8, '#c97f3e', 8)}
    ${lens('br-roll-cut-c', 279, 102, 32, air(pack(46, box(279, 102, 32), 1.5, 2.5, 5, inC(279, 102, 34), 1.5)))}
    ${tag(68, 42, 'あわが ながく のびる', 67, 92, 11.5)}${tag(127, 154, 'まく')}${tag(180, 50, 'きる')}${tag2(274, 162, 'あわの かずが', 'おおい めん', 11.5, 82)}${tag(160, 210, 'まいて ちがう むきに きると、こまかい', null, null, 12.5)}`);

  // フランスパンの きりくち（だえん）の あな
  const wild = [[-34, 2, 7], [-14, -14, 9], [12, 8, 10], [34, -8, 6], [-18, 16, 6], [36, 12, 4], [14, -20, 4], [-42, -10, 3], [0, -4, 3], [28, 22, 4], [-4, 24, 3], [48, -2, 3], [-30, -20, 3], [24, -22, 2.5], [-50, 6, 2.5], [4, -28, 2], [22, -6, 2]];
  const oval = (x, y, s) => at(x, y, s, `<ellipse rx="66" ry="40" fill="#a9662f"/><ellipse cx="-1" cy="-1" rx="60" ry="35" fill="#f8e8c6"/>${hole(wild)}`);
  const glass = (x, y, r, a = 45, l = 34) => at(x, y, 1, `<path d="M0 ${r}V${r + l}" stroke="#8a5f42" stroke-width="10" stroke-linecap="round"/><circle r="${r}" fill="none" stroke="#46535a" stroke-width="6"/>`, a);

  add('br-compare-crumb', '320 244', 'しょくパンは あなが こまかく そろって いるのが よい。フランスパンは おおきい あなと ちいさい あなが まじって いるのが よい', `
    <rect width="160" height="244" fill="#8fa99f"/><rect x="160" width="160" height="244" fill="#c98f6b"/><path d="M0 190H160V244H0Z" fill="#7f9a90"/><path d="M160 190H320V244H160Z" fill="#b57c59"/><rect x="158" width="4" height="244" fill="${WHITE}"/>
    ${lens('br-compare-crumb-a', 80, 98, 58, hole(pack(70, box(80, 98, 58), 2.4, 3, 41, inC(80, 98, 61), 2.5)), '#f8e8c6')}
    ${lens('br-compare-crumb-b', 240, 98, 58, hole([[222, 72, 13], [262, 88, 10], [236, 112, 15], [272, 122, 8], [206, 104, 7], ...pack(26, box(240, 98, 58), 1.8, 4.5, 47, (x, y, r) => inC(240, 98, 60)(x, y, r) && [[222, 72, 13], [262, 88, 10], [236, 112, 15], [272, 122, 8], [206, 104, 7]].every(([a, b, c]) => Math.hypot(a - x, b - y) > c + r + 2), 2)]), '#f8e8c6')}
    ${shadow(28, 210, 22, 3)}${slice(28, 188, 0.52)}${shadow(192, 208, 24, 3)}${baguette(191, 198, 0.4, -8)}
    ${tag(80, 20, 'しょくパン', null, null, 14)}${tag(240, 20, 'フランスパン', null, null, 14)}${tag2(104, 198, 'こまかく', 'そろう', 12)}${tag2(268, 198, 'おおきい あなと', 'ちいさい あな', 11.5, 92)}`);

  add('br-look-compare', '320 238', 'みてみよう：しょくパンと フランスパンの きりくちを ならべて、どっちの あなが おおきいか、そろって いるかを よそうしてから みくらべる。パンを きるのは おとな', `
    ${bg(238, '#cfe0ea')}<path d="M0 96H320V238H0Z" fill="#b98a63"/>${win(20, 34, 48, 46)}
    ${person(108, 128, 1.8, { top: '#e5b844', legs: false, hair: '#6b4a35', long: true })}${person(222, 130, 1.95, { top: '#5f9f7f', legs: false, hair: '#3f3a36', arm: '<path d="M-6 -21.500L-11 -13L-6 -10" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round" fill="none"/>' })}
    <path d="M0 104H320V238H0Z" fill="#b98a63"/><path d="M0 104H320V109H0Z" fill="#d9b083"/>
    ${shadow(262, 126, 48, 4)}<path d="M208 118H314L318 126H204Z" fill="#d9b88a"/>${baguette(272, 110, 0.62)}<path d="M257 100L265 122" stroke="#dfe6e8" stroke-width="7"/><path d="M260 100L267 120" stroke="#a9b9c0" stroke-width="2"/><path d="M250 83L256 99" stroke="#5a4334" stroke-width="7" stroke-linecap="round"/><path d="M234 90L247 92" stroke="#5f9f7f" stroke-width="8" stroke-linecap="round"/><circle cx="253" cy="92" r="5" fill="#f3cfae"/>
    <ellipse cx="163" cy="181" rx="142" ry="38" fill="#2a2924" opacity=".16"/><ellipse cx="160" cy="176" rx="142" ry="38" fill="#e4e1d8"/><ellipse cx="160" cy="175" rx="128" ry="31" fill="#5b87a4"/>
    ${slice(88, 160, 0.98)}${oval(233, 168, 0.86)}
    ${glass(152, 166, 16, -12, 24)}
    ${what(160, 80, 13)}${tag(150, 18, 'どっちの あなが そろってる？', null, null, 13)}${tag(160, 222, 'きるのは おとな・ナイフは さわらない', null, null, 12.5)}`);

  add('br-look-sponge', '320 226', 'みてみよう：きりくちの あなを むしめがねで のぞくと、あなの かべに すきまが あいて、となりの あなと つながって いる ところが ないか さがす', `
    ${wood(226, '#c69a74', '#b5895f')}${shadow(74, 176, 60, 6)}${slice(76, 122, 1.35)}
    <path d="M262 164L300 208" stroke="#2a2924" stroke-width="16" stroke-linecap="round" opacity=".15"/><path d="M258 158L296 202" stroke="#8a5f42" stroke-width="15" stroke-linecap="round"/><path d="M262 160L292 194" stroke="#b98a63" stroke-width="4" stroke-linecap="round"/>${hand(288, 193, 138)}
    <defs><clipPath id="br-look-sponge-c"><circle cx="208" cy="102" r="74"/></clipPath></defs><circle cx="212" cy="108" r="80" fill="#2a2924" opacity=".16"/><circle cx="208" cy="102" r="80" fill="#46535a"/><circle cx="208" cy="102" r="73" fill="#f8e8c6"/><g clip-path="url(#br-look-sponge-c)">
    <path d="M176 82L234 72M234 72L226 136" stroke="#b98a4c" stroke-width="24"/>${[[174, 82, 27, 22], [240, 72, 25, 21], [224, 138, 30, 21], [156, 136, 17, 14], [272, 116, 15, 19], [200, 40, 13, 8], [190, 172, 14, 9]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#b98a4c"/><ellipse cx="${x + 1}" cy="${y + 3}" rx="${a - 3}" ry="${b - 4}" fill="#d9b77c"/>`).join('')}<path d="M180 82L236 73M236 74L227 134" stroke="#d9b77c" stroke-width="14"/>${hole([[196, 108, 4], [180, 118, 3], [254, 140, 3], [264, 90, 3], [146, 106, 4], [176, 156, 4], [206, 56, 3], [250, 168, 4]])}</g><path d="M150 72Q160 46 186 38" stroke="${WHITE}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
    ${tag(152, 208, 'つながって いる？', 207, 79, 13.5)}`);

  // ---------- パンの れきし ----------
  const folk = (x, y, s, o, extra = '') => person(x, y, s, o) + at(x, y, s, extra);
  const bare = (skin, d = 'M-6 -21L-9 -14M6 -21L12 -15') => `<path d="${d}" stroke="${skin}" stroke-width="3.400" stroke-linecap="round" fill="none"/>`;
  const FLAT = `<ellipse cy="4" rx="37" ry="8" fill="#a9662f"/><ellipse rx="37" ry="8" fill="#d9a262"/><path d="M-20 -2h5M2 2h6M14 -3h5M-8 -4h5M-12 3h4" stroke="#8a5430" stroke-width="3" stroke-linecap="round"/>`;
  const BUN = `<path d="M-20 0C-22 -16 -12 -24 0 -24S22 -16 20 0Q0 5 -20 0Z" fill="#b9743a"/><path d="M-19 -6C-18 -18 -10 -24 0 -24C6 -24 11 -22 14 -18Q4 -8 -19 -6Z" fill="#d59a58"/>`;
  const stones = (cx, cy, rx, ry, n, r) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI - Math.PI / 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; }).sort((a, b) => a[1] - b[1]).map(([x, y], i) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${r + i % 2}" ry="${f1(r * 0.68)}" fill="#6b655f"/><ellipse cx="${f1(x - 1)}" cy="${f1(y - 1.5)}" rx="${f1(r * 0.7)}" ry="${f1(r * 0.38)}" fill="#938b82"/>`).join('');
  const crumbs = Array.from({ length: 24 }, (_, i) => [i % 6, Math.floor(i / 6)]);

  add('bh-jordan', '320 236', 'ヨルダンの いせき シュバイカ1で、かりと さいしゅうで くらす ひとたちの かまどから こげた たべものの かけら 24こ。やく 14400ねん まえ', `
    <rect width="162" height="236" fill="#f0cfa8"/>${sun(28, 62, 10)}<path d="M0 98Q50 80 100 92T162 86V236H0Z" fill="#dcb98a"/><path d="M0 128Q80 116 162 128V236H0Z" fill="#c69a6b"/><path d="M8 124q4 -16 1 -26M14 124q0 -14 6 -22M150 122q-1 -12 4 -20M144 122q0 -10 -4 -16" stroke="#a59b55" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${folk(48, 178, 2, { top: '#a9785a', bottom: '#8a5f42', hair: '#3a2c24', skin: '#e2b088', arm: bare('#e2b088', 'M-6 -21L-10 -16M6 -21L13 -17') }, '<path d="M-6 -23L6 -14V-10L-7 -19Z" fill="#d9b98a"/><path d="M-11 -42V2" stroke="#8a5f42" stroke-width="1.800" stroke-linecap="round"/><path d="M-13 -41L-11 -48L-9 -41Z" fill="#6b655f"/><circle cx="-10.500" cy="-15.500" r="2" fill="#e2b088"/>')}
    ${shadow(112, 186, 42, 7)}<ellipse cx="112" cy="176" rx="34" ry="14" fill="#6b4a35"/>${flame(100, 180, 1)}${flame(122, 180, 1.050)}${flame(111, 184, 0.9)}${stones(112, 178, 36, 13, 13, 8)}
    <path d="M160 0H320V236H160Z" fill="#cfae7e"/><path d="M160 0H320V38H160Z" fill="#b89468"/><path d="M160 38H320V43H160Z" fill="#a07c52"/><path d="M178 60h.1M300 72h.1M172 128h.1M308 122h.1M226 52h.1" stroke="#b5925f" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="240" cy="88" rx="40" ry="17" fill="#57483b"/><ellipse cx="240" cy="91" rx="31" ry="11" fill="#3f352c"/>${stones(240, 88, 43, 18, 15, 8)}<path d="M226 90l5 -4l4 4l-4 3zM240 94l5 -3l3 4l-5 2zM250 87l4 -3l4 3l-4 3z" fill="#16130f"/>
    ${card(176, 142, 128, 56, 5, '#efe6d2')}${crumbs.map(([i, j]) => { const x = 190 + i * 20, y = 151 + j * 12.5, k = (i * 5 + j * 3) % 4; return `<path d="M${x - 5} ${f1(y + 2)}l${2 + k % 2} -5l${4 + k} 0l2 4l-3 4h-4z" fill="${k % 2 ? '#2f2823' : '#4a3f36'}"/>`; }).join('')}
    <rect x="158" width="4" height="236" fill="${WHITE}"/>
    ${tag(80, 20, 'やく 14400ねん まえ', null, null, 13)}${tag(80, 212, 'かりの ひと', 49, 144, 12.5)}${tag(240, 20, 'ヨルダンの いせき', null, null, 12.5)}${tag(240, 126, 'かまどの あと', 240, 97, 12)}${tag(240, 216, 'こげた かけら 24こ', null, null, 13)}`);

  add('bh-flat-bread', '320 220', 'ざいりょうは やせいの こむぎの なかま（ひとつぶこむぎ）や みずべの くさの ねの こな。イーストで ふくらませて いない ひらたい パン', `
    ${bg(220, '#f3d9bd')}<path d="M0 74Q80 54 160 70T320 62V220H0Z" fill="#dcb98a"/><path d="M0 104H320V220H0Z" fill="#b98a5c"/><path d="M0 104H166V112Q90 118 0 112Z" fill="#a59b55"/>
    ${ear(28, 112, 0.86, WE, 6, 6, 0.7)}${ear(48, 114, 0.76, WE, 6, 6, 0.7)}
    <path d="M124 104H172Q188 108 190 122Q176 134 156 128L134 116Z" fill="#6a98bd"/><path d="M142 112h18M156 119h16" stroke="#b5d6e4" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M106 112Q102 70 88 52M108 112Q110 66 106 40M110 112Q118 74 130 56" stroke="#5f8a4f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M106 40l-9 -5M106 40l0 -10M106 40l9 -6" stroke="#8a6a3f" stroke-width="5" stroke-linecap="round"/>
    <path d="M78 114Q108 108 140 116Q142 148 122 154Q92 158 80 144Z" fill="#8f6643"/><path d="M106 114L96 132M110 114L112 138M112 114L128 130" stroke="#e6d3ac" stroke-width="2.500"/><circle cx="96" cy="134" r="8" fill="#6b4a35"/><circle cx="112" cy="140" r="8.500" fill="#6b4a35"/><circle cx="127" cy="131" r="7" fill="#6b4a35"/><path d="M92 131h.1M108 137h.1M124 128h.1" stroke="#b98a63" stroke-width="4" stroke-linecap="round"/>
    ${arrow(192, 154, 90, 18, '#fbe3bd', 8)}
    ${shadow(256, 166, 56, 7)}${flame(236, 162, 0.95)}${flame(256, 164, 0.9)}${flame(276, 162, 0.95)}<path d="M206 166Q204 146 214 146T226 166ZM286 166Q286 146 296 146T308 166Z" fill="#8a8178"/><path d="M206 140H306L300 148H212Z" fill="#6f675f"/><path d="M206 140L218 132H294L306 140Z" fill="#989085"/>${at(256, 129, 1, FLAT)}<path d="M242 112q-5 -7 0 -13M270 112q-5 -7 0 -13" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    ${yeast(246, 74, 14, 0)}${yeast(258, 63, 6, 0)}${mark(276, 74, false, 11)}
    ${tag2(38, 146, 'やせいの', 'むぎ', 12)}${tag(121, 172, 'くさの ね', 112, 142, 12)}${tag(256, 182, 'ひらたい パン', null, null, 13)}${tag(221, 20, 'イーストで ふくらませて いない', null, null, 12)}`);

  add('bh-egypt-yeast', '320 236', 'デルウェン・サミュエルが エジプトの ふるい パンを でんしけんびきょうで みると、イーストの つぶが のこって いた。やく 3400ねん まえの パン', `
    ${bg(236, '#c9d6de')}<path d="M0 176H320V236H0Z" fill="#8fa3ad"/><path d="M0 170H320V178H0Z" fill="#dfe6e8"/>
    ${folk(48, 178, 2, { top: '#fffdf8', legs: false, long: true, hair: '#7a5a40', arm: '<path d="M-6 -21.500L-8 -13M6 -21.500L13 -15" stroke="#fffdf8" stroke-width="4" stroke-linecap="round"/><circle cx="14.500" cy="-14.500" r="2" fill="#f3cfae"/>' }, '<path d="M0 -23V-10" stroke="#c9d6de" stroke-width="1.500"/><path d="M-3 -24L0 -19L3 -24Z" fill="#6a98bd"/>')}<path d="M0 170H320V178H0Z" fill="#dfe6e8"/><path d="M0 178H320V236H0Z" fill="#8fa3ad"/>
    <path d="M104 170V56Q104 48 112 48H128Q136 48 136 56V170Z" fill="#dfe6e8"/><path d="M126 48H128Q136 48 136 56V170H126Z" fill="#a9b9c0"/><path d="M98 64H142V74H98ZM98 92H142V102H98Z" fill="#6f858f"/><path d="M90 124H150V170H90Z" fill="#b7c5cb"/><path d="M138 124H150V170H138Z" fill="#8fa3ad"/><circle cx="116" cy="146" r="13" fill="#46535a"/><circle cx="116" cy="146" r="9" fill="#8dbbd3"/><path d="M111 149q0 -7 5 -7t6 7z" fill="#a9662f"/><path d="M116 28V48" stroke="#6f858f" stroke-width="7"/>
    <path d="M168 40H308Q312 40 312 44V146Q312 150 308 150H168Q164 150 164 146V44Q164 40 168 40Z" fill="#46535a"/><path d="M228 150H250V164H264V171H214V164H228Z" fill="#5d6c75"/><path d="M171 47H305V143H171Z" fill="#b7a98a"/><path d="M171 110Q200 96 236 112T305 102V143H171Z" fill="#9c8d6e"/><path d="M171 47H305V62Q250 76 210 60T171 66Z" fill="#cbbf9f"/>
    ${[[200, 82, 14], [232, 72, 12], [262, 90, 15], [220, 110, 13], [288, 118, 12], [250, 124, 12], [188, 122, 10], [288, 72, 10]].map(([x, y, r]) => yeast(x, y, r, 0)).join('')}
    ${shadow(56, 208, 40, 5, 0.2)}<ellipse cx="56" cy="205" rx="42" ry="8" fill="${WHITE}"/><path d="M22 204C20 184 38 176 56 176C76 176 92 186 90 204Q56 210 22 204Z" fill="#8f6238"/><path d="M23 198C24 184 40 176 56 176C68 176 78 180 84 187Q60 184 48 194T23 198Z" fill="#b98a58"/><path d="M50 178l6 10l-5 8l6 10M76 184l-4 9" stroke="#5f3f22" stroke-width="2" fill="none" stroke-linejoin="round"/>
    ${tag(236, 24, 'イーストの つぶ', 232, 72, 13)}<g class="lb"><path d="M170 206L82 197" stroke="${INK}" stroke-width="1.300"/><circle cx="82" cy="197" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tag2(200, 205, 'エジプトの パン', 'やく 3400ねん まえ', 12.5, 134)}`);

  add('bh-egypt-tomb', '320 236', 'ハトシェプストじょおうの はかから でた パン（きげんぜん 1458ねんごろ）。でも むかしの ひとは ふくらむのが ちいさな いきものの しわざとは しらなかった', `
    ${bg(236, '#cfe6ec')}${sun(292, 52, 10)}<path d="M150 124Q230 108 320 122V236H150Z" fill="#e6cd97"/><path d="M0 34L30 26L52 38L84 24L112 40L138 44L150 78L164 88L176 172V236H0Z" fill="#cf9f63"/><path d="M112 40L138 44L150 78L164 88L176 172H150L140 96Z" fill="#b5844b"/><path d="M8 44V62M40 40V58M70 38V56M98 42V58" stroke="#b5844b" stroke-width="4" stroke-linecap="round"/><path d="M0 172H176L190 184H320V236H0Z" fill="#d9b87c"/>
    <path d="M14 72H132V174H14Z" fill="#8f6643"/><path d="M20 78H126V160H20Z" fill="#ecd3a0"/><path d="M20 78H126V88H20Z" fill="#4f7fa8"/><path d="M20 88H126V92H20Z" fill="#c9634e"/><path d="M20 160H126L132 174H14Z" fill="#b98a5c"/>
    
    ${shadow(73, 166, 40, 4)}<path d="M34 142H112V148H34Z" fill="#a5703f"/><path d="M40 148V166M106 148V166" stroke="#8a5f42" stroke-width="6"/>${at(52, 141, 0.78, BUN)}${at(94, 141, 0.78, BUN)}${at(73, 142, 0.86, BUN)}
    ${folk(258, 196, 1.95, { top: '#d9a57c', skin: '#d9a57c', bottom: '#fffdf8', hair: '#2f2b28', long: true, mouth: 'M-1.500 -27H1.500', arm: bare('#d9a57c', 'M-6 -21L-10 -13M6 -21L10 -18L6 -25') }, '<path d="M-6 -24Q0 -15 6 -24L4 -25Q0 -20 -4 -25Z" fill="#4f7fa8"/><path d="M-7 -13.500H7L8 -5H-8Z" fill="#fffdf8"/><path d="M-7 -13.500H7V-11.500H-7Z" fill="#e5b844"/><circle cx="5.500" cy="-25" r="2" fill="#d9a57c"/>')}
    ${shadow(208, 202, 28, 5)}${dough(208, 184, 23, 32)}${bowl(208, 201, 28, 22, '#a5623f', '#844a2d', '#c07b54')}
    ${what(296, 98, 14)}
    ${tag(74, 200, 'じょおうの はか', 26, 166, 13)}${tag(73, 106, 'でて きた パン', null, null, 12)}${tag(224, 98, 'なぜ ふくらむ？', null, null, 13)}`);

  add('bh-pasteur', '320 230', '1857ねん、フランスの パスツールが、はっこうは いのちの ない げんしょうでは なく、いきものに よって おきる ことを あきらかに した', `
    ${bg(230, '#c9bda2')}<path d="M0 0H320V8H0Z" fill="#8a6a4a"/>${win(18, 26, 50, 72)}<path d="M96 54H176V60H96Z" fill="#8a5f42"/>${[[108, '#6a98bd'], [124, '#5f9f7f'], [140, '#c9634e'], [158, '#e5b844']].map(([x, c]) => `<path d="M${x - 5} 54V38H${x - 2}V32H${x + 2}V38H${x + 5}V54Z" fill="#e3f0f4"/><path d="M${x - 5} 54V44H${x + 5}V54Z" fill="${c}"/>`).join('')}
    ${folk(74, 190, 2.700, { top: '#3f4650', legs: false, hair: '#6b5a4a', arm: '<path d="M-6 -21.500L-8.500 -13M6 -21.500L14 -15" stroke="#3f4650" stroke-width="4" stroke-linecap="round"/><circle cx="15.500" cy="-14.500" r="2" fill="#f3cfae"/>' }, '<path d="M-7.200 -29C-7.500 -23 -4 -20.500 0 -20.500S7.500 -23 7.200 -29Q5 -26 2.500 -27.500Q0 -28.500 -2.500 -27.500Q-5 -26 -7.200 -29Z" fill="#6b5a4a"/><path d="M-1.500 -26Q0 -25.200 1.500 -26" stroke="#e8b0a0" stroke-width="1.200" fill="none" stroke-linecap="round"/><path d="M-3 -20.500L0 -14L3 -20.500Z" fill="#fffdf8"/><path d="M-2.500 -19.500L0 -18L2.500 -19.500V-16.500L0 -18L-2.500 -16.500Z" fill="#2f2b28"/>')}
    <path d="M0 158H320V230H0Z" fill="#8a5f42"/><path d="M0 158H320V165H0Z" fill="#b0835a"/>
    ${shadow(142, 186, 30, 5, 0.22)}<path d="M134 118H150V140L170 176Q173 184 164 184H120Q111 184 114 176L134 140Z" fill="#e3f0f4"/><path d="M125 157H159L170 176Q173 184 164 184H120Q111 184 114 176Z" fill="#e0b45c"/><path d="M156 157H159L170 176Q173 184 164 184H150Q164 178 156 157Z" fill="#c1923c"/><ellipse cx="142" cy="157" rx="17" ry="3.500" fill="#f3dfa6"/>${gas([[132, 172, 3.5], [146, 168, 3], [152, 176, 3], [138, 148, 2.5], [145, 138, 2.5]])}<path d="M131 115H153V121H131Z" fill="#c3d6dc"/>
    ${dash('M148 170L206 68M150 176L212 158')}
    ${lens('bh-pasteur-c', 250, 108, 54, `<path d="M190 130Q250 116 310 132V170H190Z" fill="#e6c679"/>${yeast(230, 92, 20)}${yeast(272, 112, 20)}${yeast(234, 136, 15)}${yeast(248, 76, 8, 0)}${gas([[262, 80, 4.5], [286, 86, 4], [254, 124, 4], [212, 118, 4], [268, 146, 4]])}`, '#f3dc9c')}
    ${tag(250, 24, '1857ねん', null, null, 14)}${tag(74, 206, 'パスツール', null, null, 13)}${tag(250, 188, 'いきもの！', null, null, 14)}`);

  {
    const suit = '<path d="M-3.500 -24L0 -15L3.500 -24Z" fill="#fffdf8"/><path d="M-1.500 -22.500H1.500L.8 -17H-.8Z" fill="#8e3b30"/>', hat = '<path d="M-6.500 -37V-46Q0 -48 6.500 -46V-37Z" fill="#3a3f42"/><path d="M-11 -37Q0 -34 11 -37Q0 -40 -11 -37Z" fill="#2f3336"/><path d="M-6.500 -40H6.500V-37.500H-6.500Z" fill="#8a7a69"/>', must = c => `<path d="M-4 -26.500Q-2 -29 0 -28Q2 -29 4 -26.500Q2 -26 0 -27Q-2 -26 -4 -26.500Z" fill="${c}"/>`;
    const cake = (x, y, s) => at(x, y, s, `<path d="M-20 -18L-10 -26H22L14 -18Z" fill="#f6e6bd"/><path d="M-20 -18H14V0H-20Z" fill="#e6cd94"/><path d="M14 -18L22 -26V-8L14 0Z" fill="#c4a662"/>`);
    add('bh-fleischmann', '320 232', '1868ねん フライシュマン きょうだいが アメリカへ。シンシナティに イーストこうじょうを たて、おしかためた あっさくイーストの かたまりを つくって とっきょを とった', `
      ${bg(232, '#cfe0ea')}${cloud(54, 62, 0.8)}${cloud(286, 60, 0.7)}<path d="M0 110Q60 92 130 104T320 96V170H0Z" fill="#8fb39a"/><path d="M0 124H320V146H0Z" fill="#6a98bd"/><path d="M14 132h22M70 138h18M280 134h22" stroke="#b5d6e4" stroke-width="2.500" stroke-linecap="round"/><path d="M0 144H320V232H0Z" fill="#c4a87c"/>
      <path d="M206 82V34H222V82Z" fill="#8f4a36"/><path d="M203 32H225V39H203Z" fill="#b5674e"/><path d="M214 28C206 22 214 14 222 18C226 8 242 10 240 18C250 20 246 30 236 28Z" fill="${WHITE}" opacity=".85"/>
      <path d="M122 84H238V170H122Z" fill="#b5674e"/><path d="M216 84H238V170H216Z" fill="#8f4a36"/><path d="M116 84L134 62H226L244 84Z" fill="#5d6c75"/><path d="M216 84L212 62H226L244 84Z" fill="#46535a"/>${[132, 156, 180].map(x => `<path d="M${x} 114V100Q${x + 8} 92 ${x + 16} 100V114Z" fill="#f5dc9a"/><path d="M${x + 8} 96V114M${x} 106H${x + 16}" stroke="#8f4a36" stroke-width="1.500"/>`).join('')}<path d="M160 170V148Q174 136 188 148V170Z" fill="#5a4334"/><path d="M174 142V170" stroke="#8a6a4a" stroke-width="2"/>
      ${shadow(38, 189, 18, 4)}${shadow(80, 189, 18, 4)}${folk(38, 188, 1.850, { top: '#4f5d65', bottom: '#5a5f70', hair: '#5a4334' }, suit + hat + must('#5a4334'))}${folk(80, 188, 1.750, { top: '#8a6a4a', bottom: '#4a4f52', hair: '#8a5f42' }, suit + hat + must('#8a5f42'))}
      ${arrow(118, 186, 90, 14, '#c97f3e', 7)}${arrow(246, 182, 90, 14, '#c97f3e', 7)}
      ${shadow(282, 188, 32, 5)}<path d="M250 172H314V188H250Z" fill="#a5703f"/><path d="M250 172H314V176H250Z" fill="#c08a55"/>${cake(270, 172, 0.86)}${cake(296, 172, 0.86)}${cake(283, 156, 0.86)}
      ${tag(80, 24, '1868ねん〜 アメリカ', null, null, 13)}${tag(57, 212, 'きょうだい', null, null, 12.5)}${tag(178, 125, 'イーストこうじょう', null, null, 11.5)}${tag2(279, 112, 'あっさく', 'イースト', 12)}${tag(228, 214, 'おしかためた かたまり', 268, 168, 12)}`);
  }

  add('bh-tanegashima', '320 244', '1543ねん ポルトガルじんが たねがしまに てっぽうを もたらした とき、パンも つたわったと いわれる。「パン」の なまえが ほんに でるのは 18せいき', `
    ${bg(244, '#cfe6ec')}${cloud(196, 58, 0.7)}<path d="M0 90H320V170H0Z" fill="#6a98bd"/><path d="M96 104h20M176 112h22M210 98h14M120 122h16" stroke="#a9c9dc" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M178 90Q226 62 262 72Q296 52 320 60V104Q240 108 178 90Z" fill="#5f9f7f"/><path d="M262 72Q296 52 320 60V104Q290 106 262 102Q290 90 262 72Z" fill="#4a8468"/>
    <path d="M44 104V52M72 106V38M98 104V58" stroke="#7a5639" stroke-width="3.500"/><path d="M36 58Q50 50 58 54V94Q48 90 34 94ZM60 44Q78 34 90 40V96Q76 91 58 96ZM90 64Q102 57 110 61V95Q100 92 88 95Z" fill="#c98f52"/><path d="M36 70L58 67M35 82L58 80M60 57L90 53M59 70L90 67M59 83L90 81M89 75L110 72M89 85L110 83" stroke="#8a5f36" stroke-width="1.800"/><path d="M20 98H34L38 104H104L110 96H124L112 122H36Z" fill="#8f5a38"/><path d="M36 122L30 112H117L112 122Z" fill="#6b4229"/><path d="M14 122q8 -6 16 0t16 0t16 0t16 0t16 0t16 0t16 0V130H14Z" fill="#8dbbd3"/>
    <path d="M0 158Q60 136 160 144T320 128V244H0Z" fill="#e6cd97"/><path d="M0 158Q60 136 160 144T320 128V135Q240 144 160 151T0 166Z" fill="#f6e8c4"/>
    ${shadow(120, 205, 26, 4)}${folk(118, 204, 2, { top: '#8e3b30', bottom: '#4a4f52', hair: '#7a5236', arm: '<path d="M-6 -21.500L-11 -14M6 -21.500L14 -17" stroke="#8e3b30" stroke-width="4" stroke-linecap="round"/><circle cx="-11.500" cy="-13" r="2" fill="#f3cfae"/><circle cx="15" cy="-16.500" r="2" fill="#f3cfae"/>' }, '<path d="M-6.500 -12.500C-11 -11 -10 -5 -6 -5H-.5V-12ZM6.500 -12.500C11 -11 10 -5 6 -5H.5V-12Z" fill="#c98f3e"/><path d="M-7 -23Q0 -19 7 -23L5 -25H-5Z" fill="#fffdf8"/><path d="M-5 -26.500Q0 -20.500 5 -26.500Q2.500 -28.500 0 -27.500Q-2.500 -28.500 -5 -26.500Z" fill="#7a5236"/><path d="M-7 -37Q-6 -45 0 -45T7 -37Z" fill="#3a3f42"/><path d="M-13 -36.500Q0 -33 13 -36.500Q0 -40 -13 -36.500Z" fill="#2f3336"/><path d="M5 -40Q12 -48 14 -41Q10 -42 6 -38Z" fill="#e6cd97"/><path d="M-13 -42L-10.500 0" stroke="#46535a" stroke-width="1.800"/><path d="M-12 -22L-10 1" stroke="#8a5f42" stroke-width="3.400" stroke-linecap="round"/><circle cx="-11.500" cy="-13" r="2" fill="#f3cfae"/>')}
    ${at(154, 171, 0.6, BUN)}
    ${shadow(212, 205, 24, 4)}${folk(212, 204, 1.900, { top: '#4f6f8c', bottom: '#5d6c75', hair: '#2f2b28', arm: '<path d="M-6 -21.500L-13 -16M6 -21.500L10 -13" stroke="#4f6f8c" stroke-width="5" stroke-linecap="round"/><circle cx="-15" cy="-15.500" r="2" fill="#f3cfae"/><circle cx="10.500" cy="-11.500" r="2" fill="#f3cfae"/>' }, '<path d="M-6 -14H6L9 -1.500H-9Z" fill="#5d6c75"/><path d="M-3 -13L-4 -2M0 -13V-2M3 -13L4 -2" stroke="#46535a" stroke-width="1"/><path d="M-4 -24L0 -17L4 -24" stroke="#fffdf8" stroke-width="1.800" fill="none"/><path d="M-7 -14.500H7V-12H-7Z" fill="#2f3336"/><path d="M-4 -39Q0 -42 4 -39Q3 -36 0 -36T-4 -39Z" fill="#e8c09c"/><path d="M-1.500 -44Q0 -46 1.500 -44L1.500 -38H-1.500Z" fill="#2f2b28"/>')}
    ${shadow(284, 190, 26, 4)}<path d="M262 142L304 136L310 184L268 190Z" fill="#3f5f7c"/><path d="M262 142L304 136L309 181L267 187Z" fill="#4f7a9c"/><path d="M284 146L298 144L301 170L287 172Z" fill="${WHITE}"/><path d="M263 146l4 -.5M264 156l4 -.5M265 166l4 -.5M266 176l4 -.5" stroke="${WHITE}" stroke-width="2"/><g class="lb"><text class="tx" x="292.500" y="157" text-anchor="middle" style="font-size:11.500px;font-weight:700;letter-spacing:0">パ</text><text class="tx" x="294" y="169" text-anchor="middle" style="font-size:11.500px;font-weight:700;letter-spacing:0">ン</text></g>
    ${tag(98, 20, '1543ねん（と いわれる）', null, null, 13)}${tag(260, 40, 'たねがしま', 266, 82, 13)}${tag(56, 180, 'ポルトガルじん', 108, 172, 11.5)}${tag(188, 226, 'なまえが ほんに でるのは 1700ねんだい', 278, 182, 12)}`);
})();
