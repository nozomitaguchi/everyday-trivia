// 場面の図 food79：たまごの いろの「みてみよう」（ec-look）と、パンの きほん（br-b）、グルテン（br-gluten）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, plant, drop, person, add } = window.AHA_SCENE;
  const RED = '#b8503c', GREEN = '#3f8a63', f1 = v => +v.toFixed(1);
  const rnd = s => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const at = (x, y, s, art, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${art}</g>`;
  const card = (x, y, w, h, r = 6, c = WHITE) => `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="${r}" fill="#2a2924" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const wood = (h, c = '#c69a74', d = '#b5895f') => `${bg(h, c)}<path d="M0 52H320M0 112H320M0 172H320M0 232H320" stroke="${d}" stroke-width="2"/>`;
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#cfe4ec"/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="${WHITE}" stroke-width="4"/>`;
  const plus = (x, y, r = 10) => `<g class="lb"><circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><path d="M${x - r * 0.5} ${y}h${r}M${x} ${y - r * 0.5}v${r}" stroke="#c97f3e" stroke-width="3" stroke-linecap="round"/></g>`;
  const tag2 = (x, y, a, b, size = 12, w = 0) => { w ||= [...(a.length > b.length ? a : b)].length * size + 12; return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 18}" width="${f1(w)}" height="36" rx="12" fill="${WHITE}"/>${T(x, y - 3.5, a, size)}${T(x, y + 12, b, size)}</g>`; };
  const mark = (x, y, ok, r = 11) => `<g class="lb"><circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? GREEN : RED}"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0.500L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const what = (x, y, r = 13) => `<g class="lb"><circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>${T(x, y + r * 0.5, '？', r * 1.4, RED, 'middle', 700)}</g>`;

  // ---------- たまご ----------
  const WH = ['#fbf8f0', '#dcd5c6', '#ffffff'], BR = ['#cc8f62', '#ad7046', '#e6b993'];
  const egg = (x, y, s, r = 0, [a, b, c] = BR) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -40C9 -40 15 -25 15 -15C15 -5 8 0 0 0S-15 -5 -15 -15C-15 -25 -9 -40 0 -40Z" fill="${a}"/><path d="M3 -39.500C10 -37 15 -24 15 -15C15 -5 8 0 0 0C-4 0 -8 -1 -10.500 -3C6 -3 12 -18 3 -39.500Z" fill="${b}"/><ellipse cx="-6" cy="-27" rx="3" ry="6" transform="rotate(18 -6 -27)" fill="${c}"/></g>`;
  const FAN = [[1, '#f9efb4'], [4, '#f8e08a'], [8, '#f5c640'], [12, '#ec9a30'], [16, '#d65a26']];
  const yc = n => { const i = FAN.findIndex(([k]) => k >= n); if (i < 1) return FAN[0][1]; const [a, c] = FAN[i - 1], [b, d] = FAN[i]; return mix(c, d, (n - a) / (b - a)); };
  const yolk = (x, y, r, n) => { const c = yc(n); return `<circle cx="${x}" cy="${y}" r="${r}" fill="${mix(c, '#b8681c', 0.28)}"/><circle cx="${f1(x - r * 0.07)}" cy="${f1(y - r * 0.08)}" r="${f1(r * 0.9)}" fill="${c}"/><path d="M${f1(x - r * 0.62)} ${f1(y - r * 0.3)}Q${f1(x - r * 0.45)} ${f1(y - r * 0.62)} ${f1(x - r * 0.1)} ${f1(y - r * 0.7)}" stroke="${mix(c, '#ffffff', 0.55)}" stroke-width="${f1(r * 0.14)}" fill="none" stroke-linecap="round"/>`; };
  const thin = 'M-62 4C-66 -20 -46 -38 -22 -38C0 -52 34 -46 46 -28C68 -18 70 14 50 28C34 48 4 42 -16 42C-42 44 -60 26 -62 4Z';
  const rawEgg = (x, y, k, r, n) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="${thin}" fill="#dfe8e2"/><path transform="scale(.84)" d="${thin}" fill="#fbfbf2"/></g>${yolk(x, y, r, n)}`;
  const plate = (x, y, r, c = '#e4e1d8', d = '#5b87a4') => `<circle cx="${x + 3}" cy="${y + 5}" r="${r}" fill="#2a2924" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r - 5}" fill="${d}"/>`;
  // すけた パック。(x, y) は 下の まんなか、5こ × 2れつ
  const pack = (x, y, cols) => `${shadow(x, y + 1, 70, 4)}${cols.map((c, i) => egg(x - 50 + i * 23, y - 12, 0.76, 0, c)).join('')}${[...cols].reverse().map((c, i) => egg(x - 43 + i * 23, y - 3, 0.82, 0, c)).join('')}<path d="M${x - 66} ${y - 20}H${x + 68}L${x + 62} ${y}H${x - 60}Z" fill="#e3f0f4" opacity=".62"/><path d="M${x - 66} ${y - 20}H${x + 68}V${y - 16}H${x - 65}Z" fill="${WHITE}" opacity=".8"/>`;
  const shade = t => [mix(BR[0], '#8f5230', t), mix(BR[1], '#6f3c20', t), BR[2]], pale = t => BR.map(c => mix(c, '#f3dcc6', t));

  add('ec-look-shell', '320 214', 'うりばで しろだまと あかだまの パックを くらべる。あかだまは いろに むらが あるか。おとなが わったら、から の うちがわは しろいか ちゃいろか よそうして みる', `
    ${bg(214, '#a9c2cc')}<path d="M0 88H164V98H0ZM0 166H164V214H0Z" fill="#7f9aa6"/><path d="M0 88H164V91H0ZM0 166H164V170H0Z" fill="#c9d7dc"/>
    ${pack(82, 88, [WH, WH, WH, WH, WH])}${pack(82, 166, [pale(0.35), shade(0.35), BR, pale(0.5), shade(0.55)])}
    <path d="M164 0H320V214H164Z" fill="#f3e0c6"/>${win(178, 40, 34, 44)}<path d="M164 136H320V214H164Z" fill="#b98a63"/><path d="M164 134H320V141H164Z" fill="#d3a67c"/>
    ${person(246, 156, 2.2, { top: '#5f9f7f', legs: false, long: true, hair: '#5a4334', arm: ' ' })}<path d="M164 138H320V180H164Z" fill="#b98a63"/><path d="M164 136H320V141H164Z" fill="#d3a67c"/><rect x="161" width="6" height="214" fill="${WHITE}"/>
    ${shadow(246, 182, 38, 5)}<path d="M212 154H280Q276 182 258 182H234Q216 182 212 154Z" fill="#6a98bd"/><path d="M280 154Q276 182 258 182H248Q266 176 268 154Z" fill="#4f7a9c"/><ellipse cx="246" cy="154" rx="34" ry="6" fill="#dbe6ea"/>
    ${egg(246, 151, 0.95)}<path d="M232.500 136l4.500 -4l4.500 5l4.500 -6l4.500 5l4.500 -5l4.500 4" stroke="#5f3418" stroke-width="2" fill="none" stroke-linejoin="round"/>
    <path d="M233 112L222 131L230 138M259 112L270 131L262 138" stroke="#5f9f7f" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="231" cy="140" r="5.500" fill="#f3cfae"/><circle cx="261" cy="140" r="5.500" fill="#f3cfae"/>
    <path d="M284 104L264 122" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>${what(292, 98, 14)}
    ${tag(82, 32, 'しろだま', null, null, 13)}${tag(82, 110, 'あかだま', null, null, 13)}${tag(82, 192, 'いろの むらは？', null, null, 13)}${tag(243, 20, 'わるのは おとな', null, null, 13)}${tag(243, 198, 'うちがわの いろは？', null, null, 13)}`);

  add('ec-look-yolk', '320 222', '「こい きみ」「おこめで そだてた」などと かいた たまごが あれば、いえの たまごと きみの いろを くらべる', `
    ${wood(222, '#a87a5c', '#986b4e')}
    ${[[82, '#5f9f7f', '#4a8468', 'おこめで'], [238, '#6a98bd', '#4f7a9c', 'いえの たまご']].map(([x, c, d, s]) => `${shadow(x + 2, 88, 66, 5, 0.2)}${[0, 1, 2, 3].map(i => egg(x - 39 + i * 26, 60, 1, 0, x < 160 ? WH : BR)).join('')}<path d="M${x - 60} 40H${x + 60}L${x + 54} 88H${x - 54}Z" fill="${c}"/><path d="M${x + 44} 40H${x + 60}L${x + 54} 88H${x + 40}Z" fill="${d}"/><g class="lb"><rect x="${x - 47}" y="50" width="94" height="28" rx="5" fill="${WHITE}"/>${T(x, 69, s, 13.5, '', 'middle', 700)}</g>`).join('')}
    ${plate(82, 158, 52)}${rawEgg(82, 158, 0.68, 19, 2.5)}${plate(238, 158, 52)}${rawEgg(238, 158, 0.68, 19, 11)}
    ${what(160, 134, 16)}${tag(160, 170, 'きみの', null, null, 11.5)}${tag(160, 192, 'いろは', null, null, 11.5)}`);

  // ---------- パンの どうぐと ざいりょう（足もとが 0,0） ----------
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
  // しょくパン 1まい。(x, y) が まんなか、はば 82*s
  const slice = (x, y, s, { crust = '#b9743a', face = '#f8e8c6', dot = '#dcbf8d', hs = fine } = {}) => at(x, y, s, `<path d="${SO}" fill="${crust}"/><path d="${SI}" fill="${face}"/>${holes(hs, dot)}`);
  const few = fine.filter((h, i) => i % 3 === 0).map(([a, b, d]) => [a, b, d + 2]);
  const loaf = (x, y, s) => at(x, y, s, `<path d="M0 -78H64Q74 -78 74 -69Q74 -63 71 -60V-5Q71 0 65 0H0Z" fill="#8f5426"/><path d="M-32 -78H64Q73 -78 74 -71H-32Z" fill="#cf9050"/>${slice(0, -39, 1, { hs: few })}`);
  const baguette = (x, y, s, r = 0) => at(x, y, s, `<path d="M-60 2C-58 -14 -40 -17 0 -17S58 -14 60 2C56 12 36 13 0 13S-56 12 -60 2Z" fill="#a9662f"/><path d="M-60 0C-56 -14 -40 -17 0 -17S56 -14 60 0C40 7 -40 7 -60 0Z" fill="#d08e4d"/><path d="M-38 -13L-28 1M-16 -15L-6 2M6 -15L16 1M28 -14L37 0" stroke="#f6dfb0" stroke-width="6" stroke-linecap="round"/>`, r);
  const DO = ['#f6e4be', '#dcc391', '#fff8e4'];
  // きじの たま
  const dough = (x, y, w, h, [a, b, c] = DO) => `<path d="M${x - w} ${y}C${x - w * 1.15} ${f1(y - h * 0.7)} ${f1(x - w * 0.6)} ${y - h} ${x} ${y - h}S${f1(x + w * 1.15)} ${f1(y - h * 0.7)} ${x + w} ${y}Q${x} ${f1(y + h * 0.16)} ${x - w} ${y}Z" fill="${a}"/><path d="M${f1(x + w * 0.45)} ${f1(y - h * 0.91)}C${f1(x + w * 1.02)} ${f1(y - h * 0.75)} ${f1(x + w * 1.1)} ${f1(y - h * 0.4)} ${x + w} ${y}Q${f1(x + w * 0.3)} ${f1(y + h * 0.12)} ${f1(x - w * 0.5)} ${f1(y + h * 0.06)}C${f1(x + w * 0.6)} ${y} ${f1(x + w * 0.9)} ${f1(y - h * 0.4)} ${f1(x + w * 0.45)} ${f1(y - h * 0.91)}Z" fill="${b}"/><path d="M${f1(x - w * 0.72)} ${f1(y - h * 0.5)}Q${f1(x - w * 0.6)} ${f1(y - h * 0.8)} ${f1(x - w * 0.25)} ${f1(y - h * 0.86)}" stroke="${c}" stroke-width="${f1(Math.max(2, h * 0.08))}" fill="none" stroke-linecap="round"/>`;
  // ボウル。(x, y) が 下の まんなか、w は 口の はば の はんぶん
  const bowl = (x, y, w, h, a = '#8fa3ad', b = '#6f858f', c = '#c3cfd4') => `<path d="M${x - w} ${y - h}H${x + w}Q${x + w - 2} ${y} ${f1(x + w * 0.5)} ${y}H${f1(x - w * 0.5)}Q${x - w + 2} ${y} ${x - w} ${y - h}Z" fill="${a}"/><path d="M${x + w} ${y - h}Q${x + w - 2} ${y} ${f1(x + w * 0.5)} ${y}H${f1(x + w * 0.2)}Q${f1(x + w * 0.72)} ${y - 4} ${f1(x + w * 0.72)} ${y - h}Z" fill="${b}"/><path d="M${x - w - 2} ${y - h}H${x + w + 2}V${y - h + 5}H${x - w - 2}Z" fill="${c}"/>`;
  // たんぱくしつ：グルテニン＝ばね、グリアジン＝ねばる ひも
  const GN = '#b5623c', GA = '#dca02f';
  const spring = (x, y, n, a = 7, w = 3.5, c = GN) => `<path d="M${x} ${y}q${a * 0.5} ${-a * 1.7} ${a} 0${`t${a} 0`.repeat(n - 1)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const goo = (x, y, l, w = 4) => `<path d="M${x} ${y}q${l * 0.25} ${w * 2.2} ${l * 0.5} 0t${l * 0.5} 0" stroke="${GA}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="M${x} ${y}h.1M${f1(x + l * 0.5)} ${y}h.1M${x + l} ${y}h.1" stroke="${GA}" stroke-width="${f1(w * 2)}" stroke-linecap="round"/>`;
  // グルテンの あみ：よこが ばね、たてが ねばる ひも、かさなる ところに みず
  const net = (x, y, w, h, nx = 5, ny = 5, water = true) => { const dx = w / nx, dy = h / ny; let v = '', s = '', d = ''; for (let i = 0; i < nx; i++) v += `M${f1(x + dx * (i + 0.5))} ${y}q${i % 2 ? 7 : -7} ${f1(h / 4)} 0 ${f1(h / 2)}t0 ${f1(h / 2)}`; for (let j = 0; j < ny; j++) { const k = Math.round(w / 8); s += `M${x} ${f1(y + dy * (j + 0.5))}q2 -5 4 0${`t4 0`.repeat(k * 2 - 1)}`; if (water) for (let i = j % 2; i < nx; i += 2) d += `M${f1(x + dx * (i + 0.5))} ${f1(y + dy * (j + 0.5))}h.1`; } return `<path d="${v}" stroke="${GA}" stroke-width="3" fill="none"/><path d="${s}" stroke="${GN}" stroke-width="2" fill="none"/>${water ? `<path d="${d}" stroke="#6a98bd" stroke-width="6" stroke-linecap="round"/>` : ''}`; };
  const hand = (x, y, r, c = '#6a98bd') => at(x, y, 1, `<path d="M0 -46V-20" stroke="${c}" stroke-width="17"/><path d="M0 -20V-6" stroke="#f3cfae" stroke-width="12"/><path d="M-9 0Q-9 -11 0 -11T9 0Q8 8 0 8T-9 0Z" fill="#f3cfae"/><path d="M-4 2v5M0 2v6M4 2v5" stroke="#dba981" stroke-width="1.400" stroke-linecap="round"/>`, r);

  // ---------- パンって なに ----------
  add('br-b-four', '320 252', 'パンの きほんの ざいりょうは こむぎこ・みず・イースト・しおの 4つ。しょくパンは さとうや あぶらも くわえる', `
    ${room(252, 92, '#f3e0c6', '#c69a74')}<path d="M0 142H320V252H0Z" fill="#b98a63"/><path d="M0 142H320V147H0Z" fill="#d9b083"/>
    ${shadow(44, 110, 34, 5)}${at(44, 108, 1.02, SACK())}${shadow(126, 110, 18, 4)}${at(126, 108, 1.08, GLASS)}${shadow(202, 110, 24, 4)}${at(202, 108, 1.15, YBOWL)}${shadow(276, 110, 22, 4)}${at(276, 108, 1.02, SALT)}
    ${tag(160, 20, 'きほんの 4つ', null, null, 14)}${tag(44, 126, 'こむぎこ')}${tag(126, 126, 'みず')}${tag(202, 126, 'イースト')}${tag(276, 126, 'しお')}
    ${shadow(78, 197, 66, 6)}${baguette(78, 184, 1.05, -6)}
    ${shadow(198, 206, 40, 5)}${loaf(188, 205, 0.56)}${plus(242, 184, 8)}${shadow(264, 206, 13, 3)}${at(264, 196, 0.8, SUGAR)}${shadow(297, 206, 18, 3)}${at(296, 204, 0.68, BUTTER)}
    ${tag2(78, 227, 'フランスパンは', 'ほぼ 4つだけ')}${tag2(236, 227, 'しょくパンは', 'さとう・あぶらも')}`);

  add('br-b-water', '320 214', 'こむぎこ 100に たいして みずは 60から 70。こなの はんぶんより おおく、おなじ ほどは いれない', `
    ${bg(214, '#a9c3b4')}<path d="M0 90H320V100H0ZM0 172H320V182H0Z" fill="#b0835a"/><path d="M0 90H320V93H0ZM0 172H320V175H0Z" fill="#d3a67c"/><path d="M0 100H320V104H0ZM0 182H320V186H0Z" fill="#8fab9b"/>
    <path d="M160 46V192" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="5 4"/>
    ${Array.from({ length: 10 }, (_, i) => at(25 + i * 30, 90, 0.44, SACK(undefined, undefined, undefined, '<path d="M0 -14V-42M0 -20l-9 -9M0 -20l9 -9M0 -32l-8 -9M0 -32l8 -9" stroke="#d9a441" stroke-width="5" stroke-linecap="round"/>'))).join('')}
    ${Array.from({ length: 7 }, (_, i) => `<g${i > 5 ? ' opacity=".55"' : ''}>${at(25 + i * 30, 172, 0.68, GLASS)}</g>`).join('')}<path d="M190 134H220V170H190Z" fill="none" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 3"/>
    ${tag(70, 30, 'こむぎこ 100', null, null, 14)}${tag(70, 120, 'みず 60〜70', null, null, 14)}${tag(270, 30, '1こ＝10', null, null, 13)}${tag(160, 200, 'こなの はんぶん', null, null, 12)}`);

  const kneel = (x, y, s, o, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 0Q-12 -13 0 -14T12 0Z" fill="${o.bottom}"/></g>${person(x, y, s, { ...o, legs: false })}`;
  const flame = (x, y, s) => at(x, y, s, `<path d="M0 0C-12 0 -14 -10 -8 -17C-7 -13 -5 -13 -4 -16C-4 -24 1 -27 3 -32C6 -24 14 -18 12 -8Q10 0 0 0Z" fill="#e08a3c"/><path d="M0 0C-6 0 -7 -6 -3 -10C-1 -8 1 -11 2 -15C6 -10 8 0 0 0Z" fill="#f5cf62"/>`);
  add('br-b-flat', '320 216', 'パンの いちばん ふるい かたちは ひらやき。むぎを いしで くだき、みずで こねて うすく のばし、ひで やいた', `
    ${bg(216, '#f3d9bd')}${sun(292, 30, 11)}<path d="M0 84Q60 56 130 74T320 64V216H0Z" fill="#dcb98a"/><path d="M0 112Q160 98 320 112V216H0Z" fill="#c69a6b"/>
    ${[[8, 108], [20, 104], [102, 104], [112, 106]].map(([x, y]) => at(x, y - 24, 0.8, EAR)).join('')}
    ${kneel(56, 142, 1.75, { top: '#a9785a', bottom: '#8a5f42', hair: '#3a2c24', arm: '<path d="M-6 -21L-8 -13L-4 -8M6 -21L8 -13L4 -8" stroke="#f3cfae" stroke-width="3.400" stroke-linecap="round" fill="none"/>' })}
    ${shadow(56, 162, 44, 6)}<path d="M16 146Q56 160 96 144L90 160Q56 170 24 162Z" fill="#8a8178"/><path d="M16 146Q56 138 96 144Q56 160 16 146Z" fill="#b5ada2"/><path d="M30 146h.1M36 149h.1M41 145h.1M78 146h.1M84 145h.1M73 150h.1M88 146h.1" stroke="#e5b844" stroke-width="4.500" stroke-linecap="round"/><ellipse cx="57" cy="138" rx="18" ry="9" fill="#6f675f"/><ellipse cx="54" cy="135" rx="13" ry="5" fill="#989085"/><circle cx="46" cy="131" r="4" fill="#f3cfae"/><circle cx="66" cy="131" r="4" fill="#f3cfae"/>
    ${kneel(158, 142, 1.75, { top: '#8f6a4a', bottom: '#6b4a35', hair: '#2f2b28', long: true, arm: '<path d="M-6 -21L-8 -13L-4 -8M6 -21L8 -13L4 -8" stroke="#f3cfae" stroke-width="3.400" stroke-linecap="round" fill="none"/>' })}
    ${shadow(158, 162, 32, 5)}${dough(158, 142, 24, 18)}<circle cx="149" cy="129" r="4.500" fill="#f3cfae"/><circle cx="167" cy="129" r="4.500" fill="#f3cfae"/>${bowl(158, 162, 30, 24, '#a5623f', '#844a2d', '#c07b54')}
    ${shadow(262, 164, 50, 6)}${flame(244, 160, 1)}${flame(278, 160, 1)}${flame(261, 162, 0.9)}<path d="M212 164Q210 146 220 144T232 164ZM290 164Q290 144 300 144T312 164Z" fill="#8a8178"/><path d="M214 138H310L304 146H220Z" fill="#6f675f"/><path d="M214 138L226 131H298L310 138Z" fill="#989085"/><ellipse cx="262" cy="130" rx="37" ry="8" fill="#a9662f"/><ellipse cx="262" cy="126" rx="37" ry="8" fill="#d9a262"/><path d="M242 124h5M264 128h6M276 123h5M254 122h5" stroke="#8a5430" stroke-width="3" stroke-linecap="round"/><path d="M248 112q-5 -7 0 -13M264 110q-5 -7 0 -13M280 112q-5 -7 0 -13" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    ${next(101, 188)}${next(209, 188)}
    ${tag(146, 22, 'ふくらまない「ひらやき」', null, null, 13)}${tag(52, 188, 'いしで くだく')}${tag(159, 188, 'みずで こねる')}${tag(264, 188, 'ひで やく')}`);

  add('br-b-two-proteins', '320 242', 'グルテニンは よく もどるが のびにくい。グリアジンは のびやすく ねばる。みずを くわえて こねると からみあって グルテンに なる', `
    ${wood(242, '#8fa99f', '#83a095')}
    ${[68, 192].map(x => `<ellipse cx="${x + 2}" cy="61" rx="48" ry="25" fill="#2a2924" opacity=".16"/><ellipse cx="${x}" cy="57" rx="48" ry="25" fill="#e4e1d8"/><ellipse cx="${x}" cy="56" rx="42" ry="20" fill="#f7f1e2"/>`).join('')}
    ${spring(40, 54, 8, 7, 4)}${spring(43, 69, 7, 7, 4, '#cc7d55')}${goo(162, 49, 60, 4.5)}${goo(168, 64, 50, 4.5)}
    ${plus(130, 57, 9)}${plus(254, 57, 9)}${shadow(290, 81, 16, 3)}${at(290, 80, 0.95, GLASS)}${arrow(160, 134, 180, 18, '#e09d62', 9)}
    <ellipse cx="160" cy="206" rx="108" ry="7" fill="#2a2924" opacity=".16"/>
    <defs><clipPath id="br-b-two-proteins-c"><path d="M54 146C96 138 120 152 160 152S224 138 266 146Q276 172 266 198C224 206 200 192 160 192S96 206 54 198Q44 172 54 146Z"/></clipPath></defs><g clip-path="url(#br-b-two-proteins-c)">${bg(242, '#f6e4be')}<path d="M40 190Q160 176 280 190V210H40Z" fill="#e2ca98"/>${net(40, 140, 240, 64, 13, 5)}</g>
    ${hand(56, 172, -90)}${hand(264, 172, 90)}
    ${tag(68, 18, 'グルテニン', null, null, 13)}${tag(68, 96, 'もどる・のびにくい', null, null, 12)}${tag(192, 18, 'グリアジン', null, null, 13)}${tag(192, 96, 'のびる・ねばる', null, null, 12)}${tag(290, 96, 'みず')}${tag(160, 224, 'グルテン（のびる あみ）', null, null, 13)}`);

  // むぎの ほ（ねもとが 0,0、たかさ 約 90）
  const ear = (x, y, s, [a, b], n = 5, awn = 0, wd = 1) => at(x, y, s, `<path d="M0 0V${-30 - n * 10}" stroke="${b}" stroke-width="3"/>${awn ? `<path d="${Array.from({ length: n }, (_, i) => `M-6 ${-36 - i * 10}L-${12 + awn * 0.4} ${-52 - i * 10 - awn}M6 ${-36 - i * 10}L${12 + awn * 0.4} ${-52 - i * 10 - awn}`).join('')}" stroke="${a}" stroke-width="1.300"/>` : ''}<path d="${Array.from({ length: n }, (_, i) => `M0 ${-26 - i * 10}q${-11 * wd} -1 ${-10 * wd} -13q${10 * wd} 1 ${10 * wd} 13`).join('')}" fill="${a}"/><path d="${Array.from({ length: n }, (_, i) => `M0 ${-26 - i * 10}q${11 * wd} -1 ${10 * wd} -13q${-10 * wd} 1 ${-10 * wd} 13`).join('')}" fill="${b}"/><path d="M0 ${-26 - n * 10}q-6 -7 0 -15q6 8 0 15Z" fill="${a}"/>`);
  const WE = ['#e8b852', '#c98f33'], RY = ['#b3ad84', '#8b8862'], HA = ['#d39a45', '#ab742b'], SF = ['#f0d28a', '#d1ab5c'];
  const prot = (x, y, s, kind, ok) => `<g class="lb"><rect x="${x}" y="${y}" width="136" height="25" rx="12.500" fill="${ok ? WHITE : '#d9d6cc'}"/>${kind ? spring(x + 11, y + 15, 3, 6, 3.2, ok ? GN : '#a7a198') : `<g transform="translate(${x + 12} ${y + 12}) scale(.6)">${goo(1, 0, 27, 6)}</g>`}${T(x + 73, y + 17, s, 12.5, ok ? '' : '#7d786c')}</g>${mark(x + 122, y + 12.5, ok, 9.5)}`;
  add('br-b-rye', '320 220', 'グルテニンと グリアジンの りょうほうを もつのは こむぎだけ。ライむぎは グリアジンしか ないので、こむぎこの ような きじが できない', `
    <rect width="160" height="220" fill="#cfe6ec"/><rect x="160" width="160" height="220" fill="#d5dfe3"/>${cloud(136, 52, 0.6)}
    <path d="M0 76Q80 62 160 74V220H0Z" fill="#e3bd63"/><path d="M160 74Q240 60 320 76V220H160Z" fill="#aaab7c"/><path d="M0 128Q80 118 160 126V220H0Z" fill="#c79a42"/><path d="M160 126Q240 118 320 128V220H160Z" fill="#8f9166"/>
    <path d="${[8, 20, 90, 102, 144].map((x, i) => `M${x} ${108 + i % 2 * 5}v-30`).join('')}" stroke="#d3a748" stroke-width="7" stroke-linecap="round"/><path d="${[172, 184, 256, 304].map((x, i) => `M${x} ${108 + i % 2 * 5}v-32`).join('')}" stroke="#999a6e" stroke-width="6" stroke-linecap="round"/>
    ${ear(50, 122, 1.12, WE)}${ear(222, 122, 1.02, RY, 6, 5, 0.72)}
    ${shadow(122, 119, 24, 4)}${dough(122, 116, 22, 26)}${shadow(284, 119, 24, 4)}<path d="M262 118L265 106L272 108L274 97L284 102L291 95L296 105L304 107L307 118Q284 123 262 118Z" fill="#cbb798"/><path d="M284 102L291 95L296 105L304 107L307 118Q296 121 285 121L290 111Z" fill="#a8947a"/><path d="M272 108L277 116M284 102L282 111" stroke="#8f7c64" stroke-width="1.800"/><path d="M256 121h.1M312 120h.1M268 125h.1" stroke="#cbb798" stroke-width="5" stroke-linecap="round"/><rect x="158" width="4" height="220" fill="${WHITE}"/>
    ${tag(104, 22, 'こむぎ', null, null, 14)}${tag(278, 22, 'ライむぎ', null, null, 14)}
    ${prot(12, 140, 'グルテニン', 1, 1)}${prot(12, 172, 'グリアジン', 0, 1)}${prot(172, 140, 'グルテニン', 1, 0)}${prot(172, 172, 'グリアジン', 0, 1)}`);

  const gas = (l, c = '#8fbfdc') => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.3)}" r="${f1(r * 0.35)}" fill="${WHITE}"/>`).join('');
  add('br-b-rice', '320 226', 'こむぎこの きじは グルテンの あみが ガスを とじこめて ふくらむ。こめこの きじには グルテンが ないので ガスが にげる', `
    ${room(226, 128, '#e6dcc4', '#b98a63')}<rect x="158" width="4" height="126" fill="${WHITE}"/>
    <defs><clipPath id="br-b-rice-a"><path d="M28 122C18 62 48 50 82 50S146 62 136 122L128 160Q126 168 116 168H48Q38 168 36 160Z"/></clipPath></defs>
    ${shadow(82, 172, 56, 6)}<path d="M28 122C18 62 48 50 82 50S146 62 136 122L128 160Q126 168 116 168H48Q38 168 36 160Z" fill="#f6e4be"/><g clip-path="url(#br-b-rice-a)">${net(20, 50, 124, 118, 7, 7, false)}</g>
    ${[[54, 84, 11], [88, 72, 9], [112, 96, 12], [76, 108, 13], [48, 130, 10], [108, 136, 11], [78, 146, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 2.500}" fill="#fff8e4"/>`).join('')}${gas([[54, 84, 11], [88, 72, 9], [112, 96, 12], [76, 108, 13], [48, 130, 10], [108, 136, 11], [78, 146, 8]])}
    <path d="M22 108H142L134 160Q132 172 120 172H44Q32 172 30 160Z" fill="#cfe2e8" opacity=".35"/><path d="M20 106H144V111H20Z" fill="${WHITE}" opacity=".85"/>
    ${shadow(240, 172, 56, 6)}<path d="M186 136Q212 128 240 134T294 134L289 160Q287 168 277 168H203Q193 168 191 160Z" fill="#fbf7ea"/><path d="M276 133L294 134L289 160Q287 168 277 168H262Q276 156 276 133Z" fill="#ddd5c0"/>${gas([[214, 150, 6], [246, 154, 7], [268, 146, 5]])}
    <path d="M180 108H300L292 160Q290 172 278 172H202Q190 172 188 160Z" fill="#cfe2e8" opacity=".35"/><path d="M178 106H302V111H178Z" fill="${WHITE}" opacity=".85"/>
    ${[[206, 58], [240, 48], [274, 60]].map(([x, y]) => arrow(x, y, 0, 24, '#6a98bd', 6)).join('')}${gas([[206, 98, 7], [240, 88, 9], [274, 100, 7], [224, 122, 6], [258, 122, 6]])}
    ${mark(82, 24, true, 13)}${mark(240, 24, false, 13)}
    ${tag(82, 190, 'グルテンの あみ', 63, 156, 12)}${tag(82, 212, 'こむぎこ：とじこめる', null, null, 12)}${tag(240, 190, 'ガス', 246, 154, 12)}${tag(240, 212, 'こめこ：にげる', null, null, 12)}`);

  // ---------- パンの こむぎ ----------
  const sackL = (s, c = '#d6c08f') => SACK('#f4ead2', '#dccba5', c, at(0, -34, 0.7, EAR));
  const TEN = `<path d="M-4 0C-4 -9 6 -12 18 -10L46 -5Q50 0 46 4L18 9C6 11 -4 9 -4 0Z" fill="#e0a94c"/><path d="M-4 1C4 6 28 5 48 0Q49 3 46 4L18 9C6 11 -4 9 -4 1Z" fill="#c1862f"/><path d="M4 -6h.1M12 -8h.1M22 -7h.1M32 -5h.1M9 -2h.1M19 -2h.1M28 0h.1" stroke="#f5d487" stroke-width="5" stroke-linecap="round"/><path d="M-3 0L-14 -8Q-17 -3 -12 0Q-17 4 -13 8Z" fill="#d2563f"/>`;
  const CAKE = `<path d="M-24 -20L20 -28V-6L-24 0Z" fill="#f3d48c"/><path d="M-24 -13L20 -20V-15L-24 -7Z" fill="${WHITE}"/><path d="M20 -28L28 -22V-3L20 -6Z" fill="#dcb868"/><path d="M-24 -20L8 -34Q20 -36 28 -22L20 -21Z" fill="#fffdf8"/><path d="M-24 -20L28 -22V-17L-24 -14Z" fill="#efe9dc"/><path d="M1 -34C-4 -42 2 -46 7 -45C13 -46 17 -41 12 -34Q7 -30 1 -34Z" fill="#d2563f"/><path d="M3 -45L7 -42L11 -45" stroke="#5f9f6a" stroke-width="2.500" fill="none" stroke-linecap="round"/>`;
  add('br-b-wheat-kinds', '320 244', 'きょうりきこは こうしつこむぎ（おもに アメリカ・カナダ）から つくり パン むき。はくりきこは なんしつこむぎ（おもに アメリカ）から つくり ケーキや てんぷら むき', `
    ${[0, 122].map((y, i) => `<rect y="${y}" width="320" height="122" fill="${i ? '#d5e3e4' : '#cfe0ea'}"/><path d="M0 ${y + 62}Q60 ${y + 50} 102 ${y + 60}V${y + 122}H0Z" fill="${i ? '#ecd391' : '#dba94f'}"/><path d="M96 ${y}H320V${y + 122}H96Z" fill="${i ? '#dfe9dc' : '#f3e0c6'}"/><path d="M96 ${y + 78}H320V${y + 122}H96Z" fill="#b98a63"/><path d="M96 ${y + 78}H320V${y + 83}H96Z" fill="#d9b083"/>`).join('')}<path d="M94 0h4V244h-4ZM0 120H320V124H0Z" fill="${WHITE}"/>
    ${[18, 44, 70].map((x, i) => ear(x, 98 - i % 2 * 3, 0.56, HA) + ear(x, 221 - i % 2 * 3, 0.66, SF)).join('')}
    ${shadow(142, 85, 26, 4)}${at(142, 84, 0.92, sackL())}${shadow(142, 207, 26, 4)}${at(142, 206, 0.92, sackL('', '#a9c9dc'))}
    ${arrow(204, 50, 90, 14, '#e09d62', 8)}${arrow(204, 172, 90, 14, '#e09d62', 8)}
    ${shadow(262, 85, 42, 4)}${loaf(250, 84, 0.7)}
    ${shadow(229, 207, 24, 4)}${at(227, 206, 0.88, CAKE)}<ellipse cx="287" cy="202" rx="27" ry="6" fill="#fffdf8"/>${at(276, 199, 0.72, TEN, -4)}${at(277, 190, 0.72, TEN, -14)}
    ${tag2(47, 26, 'アメリカ・', 'カナダ', 11.5, 74)}${tag(47, 140, 'アメリカ', null, null, 11.5)}
    ${tag(47, 108, 'こうしつ')}${tag(47, 230, 'なんしつ')}${tag(148, 102, 'きょうりきこ', null, null, 13)}${tag(148, 226, 'はくりきこ', null, null, 13)}${tag(262, 102, 'パン', null, null, 13)}${tag(258, 226, 'ケーキ・てんぷら')}`);

  {
    const kern = (x, y, [a, b], f) => `<ellipse cx="${x + 2}" cy="${y + 32}" rx="54" ry="9" fill="#2a2924" opacity=".18"/><path d="M${x - 62} ${y}C${x - 60} ${y - 34} ${x - 24} ${y - 42} ${x + 8} ${y - 40}C${x + 42} ${y - 38} ${x + 64} ${y - 18} ${x + 63} ${y + 2}C${x + 62} ${y + 26} ${x + 34} ${y + 38} ${x} ${y + 38}S${x - 64} ${y + 28} ${x - 62} ${y}Z" fill="${b}"/><path d="M${x - 62} ${y - 4}C${x - 60} ${y - 36} ${x - 24} ${y - 42} ${x + 8} ${y - 40}C${x + 42} ${y - 38} ${x + 64} ${y - 18} ${x + 62} ${y - 4}C${x + 60} ${y + 20} ${x + 32} ${y + 30} ${x} ${y + 30}S${x - 64} ${y + 22} ${x - 62} ${y - 4}Z" fill="${a}"/><path d="M${x - 54} ${y - 4}C${x - 52} ${y - 28} ${x - 22} ${y - 35} ${x + 8} ${y - 33}C${x + 38} ${y - 31} ${x + 55} ${y - 15} ${x + 54} ${y - 4}C${x + 52} ${y + 15} ${x + 28} ${y + 23} ${x} ${y + 23}S${x - 56} ${y + 16} ${x - 54} ${y - 4}Z" fill="${f}"/>`;
    const dots = l => `<path d="${l.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="${GN}" stroke-width="10" stroke-linecap="round"/><path d="${l.map(([x, y]) => `M${x - 1.5} ${y - 1.5}h.1`).join('')}" stroke="#dc9674" stroke-width="3" stroke-linecap="round"/>`;
    const L = [[-40, -8], [-26, -18], [-10, -22], [8, -22], [25, -18], [40, -8], [-24, -2], [-7, -7], [10, -7], [27, -3], [-32, 10], [-14, 11], [4, 10], [22, 12]];
    add('br-b-protein', '320 230', 'こうしつこむぎは たんぱくしつが おおく ねばりと だんりょくが つよい。なんしつこむぎは たんぱくしつが すくなく やわらかい', `
      <rect width="160" height="230" fill="#7f9aa6"/><rect x="160" width="160" height="230" fill="#93aeb5"/><path d="M0 122H160V230H0Z" fill="#728d99"/><path d="M160 122H320V230H160Z" fill="#86a2aa"/>
      ${kern(80, 76, HA, '#fbf0d2')}${dots(L.map(([x, y]) => [80 + x, 71 + y]))}${kern(240, 76, SF, '#fffaf0')}${dots([[214, 58], [246, 54], [274, 68], [226, 82], [256, 84]])}
      ${hand(22, 168, -90)}${hand(138, 168, 90)}<path d="M26 156Q54 162 80 162T134 156Q142 168 134 180Q106 174 80 174T26 180Q18 168 26 156Z" fill="#f6e4be"/><path d="M26 176Q54 170 80 170T136 176L134 180Q106 174 80 174T26 180Z" fill="#dcc391"/>${spring(38, 170, 14, 6, 2.5)}<path d="M20 163h9M20 170h9M140 163h-9M140 170h-9" stroke="#f3cfae" stroke-width="6" stroke-linecap="round"/>
      <path d="M160 122H320V230H160Z" fill="#86a2aa"/>${shadow(240, 188, 30, 4)}${at(238, 187, 0.95, CAKE)}
      <rect x="158" width="4" height="230" fill="${WHITE}"/>
      ${tag(80, 20, 'こうしつ', null, null, 14)}${tag(240, 20, 'なんしつ', null, null, 14)}${tag(80, 128, 'たんぱくしつ おおい', null, null, 12)}${tag(240, 128, 'すくない', null, null, 12)}${tag(80, 208, 'ねばりが つよい', null, null, 12)}${tag(240, 208, 'やわらかい', null, null, 12)}`);
  }

  {
    const big = c => at(0, 0, 0.44, SACK('#f4ead2', '#dccba5', c, `<path d="M0 -14V-42M0 -20l-9 -9M0 -20l9 -9M0 -32l-8 -9M0 -32l8 -9" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`));
    add('br-b-import', '320 236', 'にほんで たべる こむぎの やく 1わりが こくさん、やく 9わりが かいがい。ぎょうむようの こむぎこの うち パンようが 40パーセント', `
      ${bg(236, '#cfe6ec')}${cloud(150, 22, 0.8)}<path d="M0 84H320V130H0Z" fill="#6a98bd"/><path d="M64 118h18M284 122h20M180 124h16" stroke="#a9c9dc" stroke-width="2.500" stroke-linecap="round"/>
      <path d="M0 78H40V130H0Z" fill="#a59a84"/><path d="M0 74H42V82H0Z" fill="#5f9f7f"/><g transform="translate(21 75)">${big('#3f8a63')}</g>
      ${Array.from({ length: 9 }, (_, i) => `<g transform="translate(${66 + i * 28} 76)">${big('#4f7fa8')}</g>`).join('')}<path d="M48 76H314L300 112H64Z" fill="#c9634e"/><path d="M48 76H314L312 82H50Z" fill="#fffdf8"/><path d="M61 104H303L300 112H64Z" fill="#a84c39"/><path d="M52 114q8 -6 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0V122H52Z" fill="#6a98bd"/>
      <path d="M0 128H320V236H0Z" fill="#b98a63"/><path d="M0 128H320V133H0Z" fill="#d9b083"/>
      ${card(20, 164, 280, 40, 5, '#e6dcc4')}<path d="M25 164H132V204H25Q20 204 20 199V169Q20 164 25 164Z" fill="#e5b844"/><rect x="132" y="164" width="92.400" height="40" fill="#e3aab2"/>
      ${slice(42, 184, 0.36, { hs: few })}<g transform="translate(23.5 40) scale(.8)"><path d="M140 184H170Q168 198 160 198H150Q142 198 140 184Z" fill="#6a98bd"/><path d="M142 184q3 -7 6 -1q3 -8 7 -1q4 -7 6 0q4 -6 7 2Z" fill="#fff6dc"/><path d="M152 182L166 168M157 182L171 170" stroke="#8a5f42" stroke-width="1.800" stroke-linecap="round"/></g>
      <g class="lb">${T(95, 189, 'パン 40％', 13.5, '', 'middle', 700)}${T(192, 189, 'めん 33％', 12, '', 'middle', 700)}</g>
      ${tag(44, 26, 'こくさん 1', null, null, 11.5)}${tag(244, 26, 'かいがい 9', null, null, 12)}${tag(182, 94, 'アメリカ・カナダ・オーストラリア など', null, null, 11.5)}
      ${tag(160, 148, 'ぎょうむようの こむぎこの つかいみち', null, null, 12)}<path d="M21 206V210H131V206" stroke="${WHITE}" stroke-width="2" fill="none"/>${tag(76, 222, 'いちばん おおい', null, null, 11.5)}`);
  }

  // ---------- イースト ----------
  // イーストの さいぼう 1こ
  const yeast = (x, y, r, face = 1) => at(x, y, r / 40, `<ellipse rx="42" ry="37" fill="#c79436"/><ellipse cx="-2" cy="-2" rx="39" ry="33.500" fill="#efc55c"/><ellipse cx="17" cy="-14" rx="11" ry="9" fill="#d9a63f"/><path d="M-27 -14Q-20 -26 -6 -28" stroke="#fbe6a8" stroke-width="5" fill="none" stroke-linecap="round"/>${face ? `<circle cx="-13" cy="2" r="3" fill="${INK}"/><circle cx="11" cy="2" r="3" fill="${INK}"/><path d="M-7 9Q-1 16 5 9" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="-20" cy="10" r="4.500" fill="#e79a78"/><circle cx="18" cy="10" r="4.500" fill="#e79a78"/>` : ''}`);
  // おんどけい。0〜50ど、(x, y) が くだの うえ
  const therm = (x, y, h, t) => { const ty = f1(y + h * (1 - t / 50)); return `<path d="M${x} ${y}V${y + h + 8}" stroke="${WHITE}" stroke-width="15" stroke-linecap="round"/><circle cx="${x}" cy="${y + h + 12}" r="13" fill="${WHITE}"/><path d="M${x} ${ty}V${y + h + 10}" stroke="#d2563f" stroke-width="6"/><circle cx="${x}" cy="${y + h + 12}" r="8.500" fill="#d2563f"/><path d="${[0, 1, 2, 3, 4, 5].map(i => `M${x + 3} ${f1(y + h * (1 - i / 5))}h4`).join('')}" stroke="#7d8a90" stroke-width="1.500"/>`; };
  // タイマー。min ぷん ぶんが いろに なる
  const timer = (x, y, r, min) => { const a = min / 60 * 2 * Math.PI, R = r - 6, X = f1(x + R * Math.sin(a)), Y = f1(y - R * Math.cos(a)); return `<rect x="${x - 4}" y="${y - r - 7}" width="8" height="9" fill="#46535a"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="${r - 3.5}" fill="${WHITE}"/>${min >= 60 ? `<circle cx="${x}" cy="${y}" r="${R}" fill="#e9a28f"/>` : `<path d="M${x} ${y}V${y - R}A${R} ${R} 0 ${min > 30 ? 1 : 0} 1 ${X} ${Y}Z" fill="#e9a28f"/>`}<path d="M${x} ${y - R}V${y - R + 4}M${x} ${y + R}V${y + R - 4}M${x - R} ${y}h4M${x + R} ${y}h-4" stroke="#7d8a90" stroke-width="1.800"/><path d="M${x} ${y}L${X} ${Y}" stroke="${RED}" stroke-width="2.600" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="2.500" fill="${RED}"/>`; };
  const bubbles = l => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d9bd88"/><circle cx="${x + r * 0.12}" cy="${y + r * 0.16}" r="${f1(r * 0.8)}" fill="#fff6dd"/>`).join('');

  add('br-b-yeast-temp', '320 228', 'イーストは 1この さいぼうの ちいさな いきもの。とうを たべて たんさんガスと アルコールを だす。30どぜんごで いちばん げんき', `
    ${bg(228, '#dfc18b')}<path d="M0 0H320V20Q240 44 160 26T0 34ZM0 228V190Q90 172 170 192T320 184V228Z" fill="#d2b077"/>
    ${[[20, 58, 12], [70, 170, 16], [220, 26, 9], [20, 146, 8], [246, 156, 10], [96, 42, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#eed8ab"/>`).join('')}
    ${at(26, 92, 0.95, SUGAR)}${at(46, 108, 0.95, SUGAR)}${arrow(86, 102, 90, 12, '#c97f3e', 8)}
    ${yeast(133, 102, 42)}
    ${arrow(206, 64, 58, 14, '#4f7fa8', 7)}${arrow(206, 138, 122, 14, '#7a6db0', 7)}
    ${gas([[220, 52, 9], [238, 42, 6], [238, 62, 7]])}${[[218, 146], [234, 138], [236, 156]].map(([x, y]) => drop(x, y, 6, 0, '#8f83bf')).join('')}
    ${therm(294, 38, 100, 30)}
    ${tag(36, 138, 'とう', null, null, 13)}${tag(124, 160, '1この さいぼう', null, null, 12)}${tag(226, 86, 'たんさんガス', null, null, 11.5)}${tag(226, 116, 'アルコール', null, null, 11.5)}${tag(262, 20, '30ど', 291, 78, 13)}
    ${tag(154, 206, '30どぜんごで いちばん げんき', null, null, 13)}`);

  // ---------- パンが できるまで ----------
  const table = (h, y, wall) => `${bg(h, wall)}<path d="M0 ${y}H320V${h}H0Z" fill="#b98a63"/><path d="M0 ${y}H320V${y + 5}H0Z" fill="#d9b083"/>`;
  const step = (n, s) => `${num(20, 20, n)}${tag(160, 20, s, null, null, 14)}`;
  const HOOK = `<path d="M0 0V16C-14 20 -14 36 0 38" stroke="#dfe6e8" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const mixer = (x, y, s) => at(x, y, s, `<path d="M-52 -8H58Q64 -8 64 0H-56Q-58 -8 -52 -8Z" fill="#4a8468"/><path d="M34 -8V-86H60V-8Z" fill="#5f9f7f"/><path d="M50 -86H60V-8H50Z" fill="#4a8468"/>${dough(0, -40, 32, 26)}<g transform="translate(0 -78)">${HOOK}</g>${bowl(0, -8, 42, 38)}<path d="M-34 -108H48Q64 -108 64 -94T48 -78H-26Q-42 -80 -42 -94T-34 -108Z" fill="#6fae8e"/><path d="M-42 -92Q-38 -80 -26 -78H48Q64 -80 64 -94Q56 -88 44 -88H-30Q-38 -88 -42 -92Z" fill="#4a8468"/><path d="M-32 -101Q-28 -103 -18 -103H18" stroke="#b9dcc9" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="46" cy="-94" r="4.500" fill="#e5b844"/>`);
  add('br-b-step-mix', '320 218', '1. こねる。ざいりょうを ぜんぶ いっしょに まぜて こねる やりかたを ストレートほうと いう', `
    ${table(218, 112, '#dfe9dc')}<path d="M0 60H132V66H0Z" fill="#b0835a"/>
    ${shadow(36, 151, 26, 4)}${at(36, 150, 0.88, SACK())}${shadow(86, 151, 16, 3)}${at(86, 150, 0.85, GLASS)}${shadow(44, 178, 20, 3)}${at(46, 177, 0.8, YBOWL)}${shadow(98, 178, 16, 3)}${at(98, 177, 0.72, SALT)}
    ${at(26, 60, 0.42, SALT)}${plant(100, 60)}
    ${arrow(146, 132, 90, 18, '#e09d62', 9)}${shadow(226, 171, 66, 6)}${mixer(222, 170, 1.12)}
    <path d="M172 102Q164 92 172 82M276 122q8 8 2 18" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${step(1, 'こねる（ミキシング）')}${tag(160, 202, 'ぜんぶ いっしょに＝ストレートほう', null, null, 13)}`);

  add('br-b-step-ferment', '320 206', '2. いちじはっこう。28どで 60ぷん おいて、イーストに ガスを ださせる', `
    ${table(206, 150, '#e8cfb0')}<path d="M36 48H188V160H36Z" fill="#8a5f42"/><path d="M42 54H182V154H42Z" fill="#f0c58a"/><path d="M42 54H182V80Q112 96 42 80Z" fill="#f6d9a6"/><path d="M42 146H182V154H42Z" fill="#c99a63"/>
    ${shadow(112, 149, 52, 4)}${dough(112, 116, 47, 48)}${bubbles([[86, 96, 5], [104, 82, 4], [124, 92, 6], [140, 102, 4], [106, 102, 4], [92, 80, 3], [130, 76, 3]])}<path d="M60 112H164Q162 144 138 144H86Q62 144 60 112Z" fill="#ead3a2"/><path d="M56 110H168Q166 148 140 148H84Q58 148 56 110Z" fill="#cfe2e8" opacity=".38"/><path d="M54 109H170V114H54Z" fill="${WHITE}" opacity=".9"/>
    ${yeast(82, 134, 9)}${yeast(110, 134, 9)}${yeast(138, 134, 9)}${gas([[94, 122, 4], [124, 121, 5], [152, 126, 4]])}
    ${therm(212, 56, 74, 28)}${timer(272, 98, 27, 60)}
    ${step(2, 'いちじ はっこう')}${tag(250, 46, '28ど', 209, 88.5, 13)}${tag(272, 142, '60ぷん', null, null, 13)}${tag(112, 184, 'イーストが ガスを だす', 111, 141.5, 13)}`);

  const baker = (x, y, s, o = {}) => person(x, y, s, { top: '#fffdf8', legs: false, hair: '#5a4334', ...o }) + at(x, y, s, `<path d="M-9 -36H9L10 -44Q7 -49 0 -48Q-7 -49 -10 -44Z" fill="#fffdf8"/><path d="M-9 -38H9V-35.500H-9Z" fill="#dfdcd6"/>`);
  add('br-b-step-bench', '320 206', '3. わけて まるめ、ベンチタイムで 15ふん やすませる', `
    ${table(206, 116, '#c4d6ca')}${win(20, 44, 52, 52)}
    ${baker(120, 138, 1.95, { arm: '<path d="M-6 -21.500L-12 -12M6 -21.500L12 -12" stroke="#fffdf8" stroke-width="4" stroke-linecap="round"/><circle cx="-12.500" cy="-10" r="2" fill="#f3cfae"/><circle cx="12.500" cy="-10" r="2" fill="#f3cfae"/>' })}<path d="M0 116H320V124H0Z" fill="#d9b083"/><path d="M0 121H320V150H0Z" fill="#b98a63"/>
    ${shadow(120, 169, 116, 7)}<path d="M16 126H224L236 160H4Z" fill="#e0c08c"/><path d="M4 160H236V168H4Z" fill="#b98f55"/>
    ${[36, 92, 148, 204].map(x => `${shadow(x + 3, 154, 25, 4)}${dough(x, 152, 23, 30)}`).join('')}
    ${timer(278, 92, 25, 15)}
    ${step(3, 'わけて まるめ、やすませる')}${tag(278, 136, '15ふん', null, null, 13)}${tag(120, 188, 'ベンチタイム', null, null, 14)}`);

  // かた：なかが みえるように まえを あけて ある
  const tin = (x, y, w, h, inner) => `${shadow(x, y + 2, w + 8, 5)}<path d="M${x - w - 4} ${y - h}H${x + w + 4}L${x + w} ${y}H${x - w}Z" fill="#6f858f"/>${inner}<path d="M${x - w - 5} ${y - h}L${x - w} ${y}H${x + w}L${x + w + 5} ${y - h}" stroke="#a9b9c0" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  const roll = (x, y, r, [a, b] = DO) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${b}"/><circle cx="${f1(x - r * 0.08)}" cy="${f1(y - r * 0.08)}" r="${f1(r * 0.9)}" fill="${a}"/><path d="M${x} ${y}q${f1(r * 0.4)} ${f1(-r * 0.3)} ${f1(r * 0.35)} ${f1(r * 0.15)}q${f1(-r * 0.2)} ${f1(r * 0.5)} ${f1(-r * 0.7)} ${f1(r * 0.1)}q${f1(-r * 0.15)} ${f1(-r * 0.7)} ${f1(r * 0.5)} ${f1(-r * 0.75)}q${f1(r * 0.6)} ${f1(r * 0.1)} ${f1(r * 0.5)} ${f1(r * 0.8)}" stroke="#c4a468" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
  add('br-b-step-shape', '320 206', '4. かたちを ととのえて かたに つめる。しょくパンは きじを わけて のばし、まいてから いれる', `
    ${table(206, 74, '#e3d3dc')}<path d="M0 120H320" stroke="#a87a55" stroke-width="2"/><path d="M30 160h.1M96 88h.1M112 156h.1M168 100h.1M152 160h.1M20 92h.1" stroke="#f3e6cf" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="58" cy="132" rx="48" ry="30" fill="#8f6643" opacity=".4"/><ellipse cx="56" cy="128" rx="48" ry="30" fill="#dcc391"/><ellipse cx="56" cy="125" rx="48" ry="29" fill="#f6e4be"/>
    <path d="M10 134L104 106" stroke="#8a5f42" stroke-width="7" stroke-linecap="round"/><path d="M26 130L88 111" stroke="#c08a55" stroke-width="17" stroke-linecap="round"/><path d="M24 125L84 107" stroke="#deb27f" stroke-width="4" stroke-linecap="round"/><circle cx="11" cy="133.500" r="5.500" fill="#8a5f42"/><circle cx="103" cy="106.500" r="5.500" fill="#8a5f42"/>
    ${arrow(130, 126, 90, 12, '#f0b27a', 8)}${shadow(162, 151, 26, 4)}${roll(162, 126, 25)}${arrow(210, 126, 90, 12, '#f0b27a', 8)}
    ${tin(264, 156, 44, 58, [235, 264, 293].map(x => roll(x, 137, 15.5)).join(''))}
    ${step(4, 'のばして まいて、かたへ')}${tag(56, 184, 'のばす', null, null, 13)}${tag(162, 184, 'まく', null, null, 13)}${tag(264, 184, 'かたに いれる', null, null, 13)}`);

  // やまがたの きじ／パン。x が まんなか、top が やまの うえ
  const humps = (x, w, y, top, [a, b, c]) => { const d = w * 2 / 3, l = x - w; return `<path d="M${l} ${y}V${top + 12}${[0, 1, 2].map(i => `C${f1(l + d * i - 3)} ${top - 5} ${f1(l + d * (i + 1) + 3)} ${top - 5} ${f1(l + d * (i + 1))} ${top + 12}`).join('')}V${y}Z" fill="${a}"/><path d="M${f1(x + w * 0.72)} ${y}V${top}Q${x + w + 2} ${top} ${x + w} ${top + 12}V${y}Z" fill="${b}"/><path d="${[1, 2].map(i => `M${f1(l + d * i)} ${top + 11}v12`).join('')}" stroke="${b}" stroke-width="3" stroke-linecap="round"/><path d="M${l + 7} ${top + 9}q3 -7 10 -7" stroke="${c}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`; };
  add('br-b-step-proof', '320 212', '5. ホイロ。38どで 45ふん おき、かたの なかで もう いちど ふくらませる', `
    ${table(212, 172, '#c9d6de')}<path d="M10 40H232V180H10Z" fill="#7f929b"/><path d="M18 48H224V170H18Z" fill="#f3c98f"/><path d="M18 48H224V70Q120 92 18 70Z" fill="#f8dfb4"/><path d="M18 158H224V164H18Z" fill="#dfe6e8"/><path d="M34 94q6 -7 0 -14M206 74q6 -7 0 -14M122 82q6 -7 0 -14" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${tin(66, 156, 35, 50, humps(66, 33, 155, 118, DO))}${arrow(134, 128, 90, 12, '#c97f3e', 8)}${tin(180, 156, 35, 50, humps(180, 33, 155, 84, DO))}
    ${therm(254, 62, 76, 38)}${timer(292, 122, 21, 45)}
    ${step(5, 'ホイロ（さいごの はっこう）')}${tag(289, 52, '38ど', 254, 80.2, 12)}${tag(281, 180, '45ふん', null, null, 12)}${tag(121, 194, 'かたの なかで ふくらむ', null, null, 13)}`);

  add('br-b-step-bake', '320 222', '6. やく。うえの ひ 180ど、したの ひ 220どで、しょくパンは 30ぷん やいた', `
    ${table(222, 186, '#d8c4ae')}<path d="M14 42H216Q222 42 222 48V194H8V48Q8 42 14 42Z" fill="#5d6c75"/><path d="M206 42H216Q222 42 222 48V194H206Z" fill="#46535a"/><path d="M20 52H194V184H20Z" fill="#7a3d28"/><path d="M20 52H194V84Q107 102 20 84Z" fill="#a8532f"/><path d="M20 184V142Q107 118 194 142V184Z" fill="#c9693a"/>
    <path d="M30 62H184" stroke="#f0a65a" stroke-width="5" stroke-linecap="round"/><path d="M30 174H184" stroke="#fbd27a" stroke-width="7" stroke-linecap="round"/><path d="M20 162H194" stroke="#9fb0b8" stroke-width="3"/>
    <path d="M46 72v9M76 72v9M138 72v9M168 72v9" stroke="#f0a65a" stroke-width="3.500" stroke-linecap="round"/><path d="M40 154v-11M174 154v-11M40 134v-5M174 134v-5" stroke="#fbd27a" stroke-width="4" stroke-linecap="round"/>
    ${tin(107, 160, 48, 48, humps(107, 46, 159, 92, ['#c98a4b', '#a5682f', '#eabb80']))}
    ${timer(272, 116, 26, 30)}
    ${step(6, 'オーブンで やく')}${tag(267, 62, 'うえ 180ど', 182, 62, 13)}${tag(267, 178, 'した 220ど', 182, 174, 13)}${tag(272, 154, '30ぷん', null, null, 13)}${tag(107, 206, 'しょくパン', null, null, 13)}`);

  add('br-b-nakadane', '320 246', 'なかだねほう。さきに こむぎこの 55から 75パーセントと みずと イーストで なかだねを つくって すうじかん はっこうさせ、のこりを まぜて もう いちど こねる', `
    ${bg(246, '#dfe9dc')}<path d="M0 82H320V122H0Z" fill="#b98a63"/><path d="M0 82H320V87H0Z" fill="#d9b083"/><rect y="122" width="320" height="124" fill="#e8d8c4"/><path d="M0 206H320V246H0Z" fill="#b98a63"/><path d="M0 206H320V211H0Z" fill="#d9b083"/><rect y="120" width="320" height="4" fill="${WHITE}"/>
    ${at(40, 90, 0.92, SACK())}${at(92, 90, 0.8, GLASS)}${at(134, 90, 0.8, YBOWL)}${arrow(174, 60, 90, 10, '#e09d62', 8)}
    ${dough(214, 72, 28, 34)}${bubbles([[200, 58, 4], [214, 50, 5], [228, 60, 4], [208, 66, 3]])}${bowl(214, 92, 32, 24)}
    <g transform="translate(-9 0)"><circle cx="288" cy="50" r="21" fill="#5d6c75"/><circle cx="288" cy="50" r="17.500" fill="${WHITE}"/><path d="M288 50V38M288 50L296 55" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/><path d="M288 22A28 28 0 0 1 316 50" stroke="${RED}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M311 47H321L316 56Z" fill="${RED}" transform="translate(-1 0)"/></g>
    ${dough(44, 196, 27, 30)}${bubbles([[32, 184, 4], [46, 176, 4], [58, 186, 3]])}${bowl(44, 214, 32, 22)}${plus(92, 188, 9)}${at(130, 214, 0.78, SACK('#f4ead2', '#dccba5', '#d6c08f', ''))}<g class="lb">${T(129, 194, 'のこり', 12.5, '', 'middle', 700)}</g>${arrow(188, 186, 90, 12, '#e09d62', 8)}
    ${shadow(256, 216, 44, 5)}${dough(256, 212, 38, 32)}${hand(236, 186, -24)}${hand(276, 186, 24)}
    ${tag(50, 108, '55〜75％', null, null, 12)}${tag(92, 18, 'さきに つくる', null, null, 12)}${tag(200, 108, 'なかだね', null, null, 13)}${tag(279, 94, 'すうじかん', null, null, 11.5)}
    ${tag(44, 230, 'なかだね', null, null, 12)}${tag(256, 230, 'もう いちど こねる', null, null, 12)}`);

  // ---------- かわと なか ----------
  add('br-b-crust-temp', '320 226', 'オーブンは やく 230ど。パンの ひょうめんは すぐ 100どに なり、みずが なくなると もっと あつく なって かわに なる。なかは 100どに なるまで じかんが かかる', `
    ${bg(226, '#7a3d28')}<path d="M0 0H320V44Q160 74 0 44Z" fill="#a8532f"/><path d="M0 226V168Q160 136 320 168V226Z" fill="#c9693a"/><path d="M14 12H306" stroke="#f0a65a" stroke-width="6" stroke-linecap="round"/><path d="M14 214H306" stroke="#fbd27a" stroke-width="7" stroke-linecap="round"/><path d="M0 184H320" stroke="#9fb0b8" stroke-width="4"/><path d="M0 194H320" stroke="#5f2e1e" stroke-width="2"/>
    ${slice(90, 113, 1.72, { crust: '#e0813f' })}${slice(90, 113, 1.64, { crust: '#9c5526', hs: fine })}
    ${arrow(90, 42, 180, 10, '#fbd27a', 7)}${arrow(90, 190, 0, 10, '#fbd27a', 7)}
    <circle cx="90" cy="113" r="30" fill="#fffdf8" opacity=".55"/>
    ${tag(236, 36, 'オーブン やく 230ど', null, null, 13)}${tag(239, 82, 'かわ：100どより うえ', 149.5, 92, 12)}${tag(233, 126, 'なか：100どまで', 104, 122, 13)}${tag(233, 150, 'じかんが かかる', null, null, 12)}`);

  add('br-b-maillard', '320 246', 'かわが ちゃいろく こうばしいのは、あつい ところで アミノさんと とうが むすびつく メーラードはんのうと、とうが こげる カラメルかが おきるから', `
    ${bg(246, '#a9543a')}<path d="M0 0H320V40Q160 60 0 40Z" fill="#bd6a45"/><path d="M0 206H320V246H0Z" fill="#6b3524"/>
    <path d="M22 206C16 160 60 146 160 146S304 160 298 206Q160 222 22 206Z" fill="#a9662f"/><path d="M30 186C36 156 90 150 160 150S284 156 290 186Q220 168 160 168T30 186Z" fill="#cf8f4d"/><path d="M96 158Q106 172 100 190M160 156Q170 170 164 192M224 158Q234 172 228 190" stroke="#eabb80" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M46 172Q60 162 80 160" stroke="#f0cb95" stroke-width="4" fill="none" stroke-linecap="round"/>
        ${card(8, 12, 170, 126, 10, '#fff4dc')}${card(186, 12, 126, 126, 10, '#fff4dc')}<path d="M66 136L82 164L104 136ZM216 136L238 164L254 136Z" fill="#fff4dc"/>
    <path d="M22 66L34 58L46 66" stroke="#c97f8a" stroke-width="3" fill="none"/><circle cx="22" cy="66" r="7" fill="#d98794"/><circle cx="34" cy="58" r="7" fill="#e3aab2"/><circle cx="46" cy="66" r="7" fill="#d98794"/><path d="M59 64h10M64 59v10" stroke="#c97f3e" stroke-width="3" stroke-linecap="round"/>${at(86, 65, 0.85, SUGAR)}${arrow(120, 65, 90, 7, '#e09d62', 7)}
    <path d="M128 72Q126 56 144 54T166 66Q170 80 148 80T128 72Z" fill="#8f5426"/><path d="M133 66Q136 58 146 58" stroke="#c98a4b" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M138 50q-4 -5 0 -10M148 48q-4 -5 0 -10M158 50q-4 -5 0 -10" stroke="#c98a4b" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${at(214, 65, 0.95, SUGAR)}${arrow(250, 65, 90, 9, '#e09d62', 7)}<path d="M260 72Q256 60 270 58Q278 50 290 58Q304 60 300 74Q290 84 276 80Q264 82 260 72Z" fill="#6b3a1c"/><path d="M266 67Q270 61 278 61" stroke="#d08e4d" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g class="lb">${T(93, 32, 'メーラードはんのう', 13, RED, 'middle', 700)}${T(42, 104, 'アミノさん', 11.5)}${T(88, 104, 'とう', 11.5)}${T(146, 104, 'ちゃいろ', 11.5)}${T(146, 120, 'かおり', 11.5)}${T(249, 32, 'カラメルか', 13, RED, 'middle', 700)}${T(214, 104, 'とう', 11.5)}${T(280, 104, 'こげる', 11.5)}</g>
    ${tag(160, 228, 'あつい かわで おきる', null, null, 13)}`);

  // ---------- みてみよう ----------
  add('br-b-look-crust', '320 230', 'みてみよう：しょくパン 1まいの みみの そとがわと うちがわ、なかの しろい ところの いろを くらべる', `
    ${wood(230, '#7f9f95', '#73938a')}${plate(108, 102, 96, '#e4e1d8', '#5b87a4')}
    ${at(111, 107, 1.8, `<path d="${SO}" fill="#2a2924" opacity=".2"/>`)}${at(108, 103, 1.8, `<path d="${SO}" fill="#9c5526"/><path transform="scale(.94)" d="${SO}" fill="#d59a58"/><path transform="scale(.94)" d="${SI}" fill="#f8e8c6"/>${holes(fine, '#dcbf8d')}`)}
    <path d="M58 168L30 204" stroke="#8a5f42" stroke-width="11" stroke-linecap="round"/><circle cx="74" cy="146" r="29" fill="#cfe6ec" opacity=".35"/><circle cx="74" cy="146" r="29" fill="none" stroke="#46535a" stroke-width="6"/><path d="M56 138Q60 128 70 125" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${shadow(280, 210, 26, 4)}${person(280, 209, 1.4, { top: '#c9634e', bottom: '#5a5f70', hair: '#6b4a35', long: true })}
    ${tag(258, 42, 'みみの そとがわ', 175, 74, 12)}${tag(258, 82, 'みみの うちがわ', 167, 98, 12)}<g class="lb"><path d="M256 126L142 126" stroke="${INK}" stroke-width="1.300"/><circle cx="142" cy="126" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tag2(260, 124, 'なかの', 'しろい ところ')}
    ${tag(140, 212, 'どこが いちばん ちゃいろ？', null, null, 13)}`);

  add('br-b-look-toast', '320 232', 'みてみよう：やく まえと やいた あとの 1まいを くらべる。どこから ちゃいろく なるかを よそうする。やくのは おとな、トースターと やけた パンは さわらない', `
    ${table(232, 110, '#f3e0c6')}${win(22, 26, 46, 54)}
    ${person(160, 146, 2.2, { top: '#6a98bd', legs: false, hair: '#3f3a36' })}<path d="M0 110H320V115H0Z" fill="#d9b083"/><path d="M100 115H220V160H100Z" fill="#b98a63"/>
    ${shadow(160, 168, 48, 6)}<path d="M138 116h44v10h-44Z" fill="#b9743a"/><path d="M141 119h38v8h-38Z" fill="#d9a05a"/><path d="M126 122H194Q204 122 204 132V166H116V132Q116 122 126 122Z" fill="#c9634e"/><path d="M190 122H194Q204 122 204 132V166H190Z" fill="#a84c39"/><path d="M132 122H188V127H132Z" fill="#5f3226"/><path d="M126 140V136Q126 131 132 131" stroke="#eda994" stroke-width="3.500" fill="none" stroke-linecap="round"/><rect x="204" y="138" width="7" height="8" rx="2" fill="#46535a"/><circle cx="172" cy="152" r="5" fill="${WHITE}"/>
    ${plate(52, 144, 46)}${slice(52, 144, 0.76)}${plate(268, 144, 46)}${slice(268, 144, 0.76, { crust: '#8f5426', face: '#d9a05a', dot: '#bd8240' })}
    <path d="M250 98q-5 -7 0 -14M268 94q-5 -7 0 -14M286 98q-5 -7 0 -14" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${what(220, 88, 14)}${tag(160, 20, 'やくのは おとな', null, null, 13)}${tag(52, 200, 'やく まえ', null, null, 13)}${tag(268, 200, 'やいた あと', null, null, 13)}${tag(160, 186, 'どこから？', null, null, 12)}${tag(160, 218, 'あついので さわらない', null, null, 12)}`);

  // ---------- グルテン ----------
  add('br-gluten', '320 250', 'こむぎこに みずを くわえて こねると、こむぎこの 2しゅるいの たんぱくしつが みずと むすびついて、のびる あみ「グルテン」が できる', `
    ${room(250, 74, '#c9d6de', '#c69a74')}<path d="M0 128H320M0 190H320" stroke="#b5895f" stroke-width="2"/>
    ${shadow(38, 86, 28, 4)}${at(38, 85, 0.98, SACK())}${plus(77, 62, 8)}${shadow(106, 86, 16, 3)}${at(106, 85, 1, GLASS)}
    ${arrow(70, 156, 180, 24, '#fff1d6', 9)}
    ${shadow(70, 208, 52, 6)}${dough(70, 204, 46, 36)}${hand(48, 178, -22, '#5f9f7f')}${hand(92, 178, 22, '#5f9f7f')}
    <path d="M112 190L172 56M112 196L186 158" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="5 4"/>
    <defs><clipPath id="br-gluten-c"><circle cx="232" cy="106" r="68"/></clipPath></defs><circle cx="235" cy="111" r="73" fill="#2a2924" opacity=".16"/><circle cx="232" cy="106" r="73" fill="${WHITE}"/><circle cx="232" cy="106" r="68" fill="#f6e4be"/><g clip-path="url(#br-gluten-c)">${net(160, 34, 144, 144, 5, 6)}</g>
    ${tag(38, 102, 'こむぎこ')}${tag(106, 102, 'みず')}${tag(62, 230, 'こねる', null, null, 13)}
    ${tag(211, 18, 'たんぱくしつ 2しゅるい ＋ みず', null, null, 11.5)}${tag(232, 196, 'のびる あみ「グルテン」', null, null, 12)}
    ${tag(214, 230, 'ゴムの ように のびて もどる', null, null, 13)}`);
})();
