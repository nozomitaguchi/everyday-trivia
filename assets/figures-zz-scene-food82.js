// 場面の図 food82：パンの ことばの みみ（bw-）と、しょくパンの「きん」・まいすう・ふくろの じ（bl-）
(() => {
  const { INK, WHITE, T, num, arrow, bg, shadow, person, add } = window.AHA_SCENE;
  const f1 = v => +v.toFixed(1);
  const RED = '#b8503c', GREEN = '#3f8a63';
  const rnd = s => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const at = (x, y, s, art, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${art}</g>`;
  const card = (x, y, w, h, r = 6, c = WHITE) => `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="${r}" fill="#2a2924" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#cfe4ec"/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="${WHITE}" stroke-width="4"/>`;
  const tag2 = (x, y, a, b, size = 12, w = 0) => { w ||= [...(a.length > b.length ? a : b)].length * size + 12; return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 18}" width="${f1(w)}" height="36" rx="12" fill="${WHITE}"/>${T(x, y - 3.5, a, size)}${T(x, y + 12, b, size)}</g>`; };
  const mark = (x, y, ok, r = 11) => `<g class="lb"><circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? GREEN : RED}"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0.500L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const what = (x, y, r = 13) => `<g class="lb"><circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/>${T(x, y + r * 0.5, '？', r * 1.4, RED, 'middle', 700)}</g>`;
  const EAR = `<path d="M0 30V-6" stroke="#c08a30" stroke-width="2"/><path d="M0 22q-9 -1 -9 -9q9 0 9 9q0 -9 9 -9q0 8 -9 9M0 12q-9 -1 -9 -9q9 0 9 9q0 -9 9 -9q0 8 -9 9M0 2q-9 -1 -9 -9q9 0 9 9q0 -9 9 -9q0 8 -9 9M0 -7q-5 -6 0 -12q5 6 0 12" fill="#d9a441" stroke="#b98429" stroke-width="1"/>`;
  const SACK = (a = '#f4ead2', b = '#dccba5', c = '#d6c08f', em = at(0, -40, 0.85, EAR)) => `<path d="M-26 -60H26L31 -4Q31 0 27 0H-27Q-31 0 -31 -4Z" fill="${a}"/><path d="M12 -60H26L31 -4Q31 0 27 0H12Q18 -28 12 -60Z" fill="${b}"/><path d="M-28 -66H28V-56H-28Z" fill="${c}"/>${em}`;
  const YBOWL = `<path d="M-18 -22Q-10 -36 0 -36T18 -22Z" fill="#cfa869"/><path d="M-8 -27h.1M-1 -31h.1M6 -27h.1M1 -25h.1M-12 -24h.1M12 -24h.1" stroke="#a87f45" stroke-width="3.400" stroke-linecap="round"/><path d="M-22 -22H22Q20 0 8 0H-8Q-20 0 -22 -22Z" fill="#5f9f7f"/><path d="M22 -22Q20 0 8 0H2Q12 -4 13 -22Z" fill="#4a8769"/>`;
  const SALT = `<path d="M-16 -40H16L19 -4Q19 0 15 0H-15Q-19 0 -19 -4Z" fill="${WHITE}"/><path d="M8 -40H16L19 -4Q19 0 15 0H6Q11 -20 8 -40Z" fill="#d5dfe3"/><path d="M-18 -39Q-18 -56 0 -56T18 -39Z" fill="#c9634e"/><path d="M-7 -49h.1M0 -51h.1M7 -49h.1" stroke="${WHITE}" stroke-width="3.200" stroke-linecap="round"/>`;
  const SUGAR = `<path d="M-13 -10L0 -16L13 -10L0 -4Z" fill="#fffefa"/><path d="M-13 -10L0 -4V10L-13 4Z" fill="#ece9e1"/><path d="M13 -10L0 -4V10L13 4Z" fill="#cfcbc0"/>`;
  const holes = (list, c) => { const m = {}; for (const [x, y, d] of list) (m[d] ||= []).push(`M${x} ${y}h.1`); return Object.entries(m).map(([d, p]) => `<path d="${p.join('')}" stroke="${c}" stroke-width="${d}" stroke-linecap="round"/>`).join(''); };
  const fine = (() => { const r = rnd(77), a = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) a.push([Math.round(-27 + i * 10.6 + r() * 5), Math.round(-26 + j * 10.4 + r() * 5), [2, 3, 3, 4, 5][Math.floor(r() * 5)]]); return a; })();
  const SO = 'M-32 -39H32Q41 -39 41 -30Q41 -24 38 -21V33Q38 39 32 39H-32Q-38 39 -38 33V-21Q-41 -24 -41 -30Q-41 -39 -32 -39Z', SI = 'M-31 -34H31Q36 -34 36 -29Q36 -25 33 -22V30Q33 34 29 34H-29Q-33 34 -33 30V-22Q-36 -25 -36 -29Q-36 -34 -31 -34Z';
  const slice = (x, y, s, { crust = '#b9743a', face = '#f8e8c6', dot = '#dcbf8d', hs = fine } = {}) => at(x, y, s, `<path d="${SO}" fill="${crust}"/><path d="${SI}" fill="${face}"/>${holes(hs, dot)}`);
  const baguette = (x, y, s, r = 0) => at(x, y, s, `<path d="M-60 2C-58 -14 -40 -17 0 -17S58 -14 60 2C56 12 36 13 0 13S-56 12 -60 2Z" fill="#a9662f"/><path d="M-60 0C-56 -14 -40 -17 0 -17S56 -14 60 0C40 7 -40 7 -60 0Z" fill="#d08e4d"/><path d="M-38 -13L-28 1M-16 -15L-6 2M6 -15L16 1M28 -14L37 0" stroke="#f6dfb0" stroke-width="6" stroke-linecap="round"/>`, r);
  const table = (h, y, wall) => `${bg(h, wall)}<path d="M0 ${y}H320V${h}H0Z" fill="#b98a63"/><path d="M0 ${y}H320V${y + 5}H0Z" fill="#d9b083"/>`;
  const tin = (x, y, w, h, inner) => `${shadow(x, y + 2, w + 8, 5)}<path d="M${x - w - 4} ${y - h}H${x + w + 4}L${x + w} ${y}H${x - w}Z" fill="#6f858f"/>${inner}<path d="M${x - w - 5} ${y - h}L${x - w} ${y}H${x + w}L${x + w + 5} ${y - h}" stroke="#a9b9c0" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  const humps = (x, w, y, top, [a, b, c]) => { const d = w * 2 / 3, l = x - w; return `<path d="M${l} ${y}V${top + 12}${[0, 1, 2].map(i => `C${f1(l + d * i - 3)} ${top - 5} ${f1(l + d * (i + 1) + 3)} ${top - 5} ${f1(l + d * (i + 1))} ${top + 12}`).join('')}V${y}Z" fill="${a}"/><path d="M${f1(x + w * 0.72)} ${y}V${top}Q${x + w + 2} ${top} ${x + w} ${top + 12}V${y}Z" fill="${b}"/><path d="${[1, 2].map(i => `M${f1(l + d * i)} ${top + 11}v12`).join('')}" stroke="${b}" stroke-width="3" stroke-linecap="round"/><path d="M${l + 7} ${top + 9}q3 -7 10 -7" stroke="${c}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`; };
  const tag = (cx, cy, s, tx, ty, size = 12) => {
    const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /[0-9.]/.test(c) ? 0.65 : 1), 0) * size + 15;
    return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${f1(cx - w / 2)}" y="${cy - 10}" width="${f1(w)}" height="20" rx="10" fill="${WHITE}"/>${T(cx, f1(cy + size * 0.36), s, size)}</g>`;
  };
  // よこから みた しょくパン。L＝ながさ（おもさに あわせる）、n＝なんまいに きるか
  const side = (x, y, L, h, D = 14, n = 0) => { const e = D * 0.5; return `<path d="M${x} ${y - h + 3}Q${x} ${y - h} ${x + 3} ${y - h}H${x + L}V${y}H${x + 4}Q${x} ${y} ${x} ${y - 4}Z" fill="#c98443"/><path d="M${x} ${f1(y - h * 0.22)}H${x + L}V${y}H${x + 4}Q${x} ${y} ${x} ${y - 4}Z" fill="#b77036"/><path d="M${x + 1} ${y - h}L${x + D} ${y - h - e}H${x + L + D}L${x + L} ${y - h}Z" fill="#e2ab69"/><path d="M${x + L} ${y - h}L${x + L + D} ${y - h - e}V${y - e}L${x + L} ${y}Z" fill="#b9743a"/><path d="M${x + L + 2} ${y - h + 2.5}L${x + L + D - 2} ${f1(y - h - e + 4.5)}V${f1(y - e - 3.5)}L${x + L + 2} ${y - 4}Z" fill="#f8e8c6"/>${D > 18 ? holes([[0.3, 0.25, 3], [0.65, 0.2, 2], [0.5, 0.42, 4], [0.28, 0.6, 2], [0.7, 0.62, 3], [0.42, 0.8, 3]].map(([a, b, d]) => [f1(x + L + D * a), f1(y - h * (1 - b) - e * a), d]), '#dcbf8d') : ''}<path d="M${x + 6} ${y - h + 5}H${f1(x + L * 0.45)}" stroke="#e9b87c" stroke-width="3" stroke-linecap="round"/>${n ? `<path d="${Array.from({ length: n - 1 }, (_, i) => { const a = f1(x + L * (i + 1) / n); return `M${a} ${y}V${y - h}l${D} ${-e}`; }).join('')}" stroke="#f3d9a4" stroke-width="1.800" fill="none"/>` : ''}`; };
  // ふくろに はいった パン（よこ）。まいすうは n
  const bagSide = (x, y, L, h, n) => `${shadow(x + L / 2 + 6, y + 1, L / 2 + 16, 5)}${side(x, y - 3, L, h, 14, n)}<path d="M${x - 6} ${y - h - 6}Q${x - 6} ${y - h - 13} ${x + 4} ${y - h - 13}H${x + L + 14}Q${x + L + 20} ${y - h - 12} ${x + L + 20} ${y - h - 4}V${y - 6}Q${x + L + 20} ${y} ${x + L + 12} ${y}H${x}Q${x - 6} ${y} ${x - 6} ${y - 6}Z" fill="#dff0f5" opacity=".3"/><path d="M${x - 1} ${y - h - 4}V${y - 14}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"/>`;
  // ふくろ（しょうめん）。きんちゃくの くちと とめぐ
  const bag = (x, y, s, art = '', c = '#d2563f') => at(x, y, s, `${shadow(0, 1, 46, 5)}${slice(0, -40, 1)}<path d="M-10 -92Q-14 -86 -40 -80Q-46 -78 -46 -70V-5Q-46 1 -40 1H40Q46 1 46 -5V-70Q46 -78 40 -80Q14 -86 10 -92Z" fill="#dff0f5" opacity=".45"/><path d="M-10 -92L-18 -108Q0 -103 18 -108L10 -92Z" fill="#d3e6ec"/><path d="M-12 -96H12V-88H-12Z" fill="${c}"/><path d="M-40 -66V-16" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".8"/>${art}`);
  const scale = (x, y, s, w = 46) => `${shadow(x, y + 1, w + 10, 5)}<path d="M${x - w} ${y - 24}H${x + w}L${x + w + 6} ${y - 3}Q${x + w + 6} ${y} ${x + w + 2} ${y}H${x - w - 2}Q${x - w - 6} ${y} ${x - w - 6} ${y - 3}Z" fill="#5d7f94"/><path d="M${x + w - 14} ${y - 24}H${x + w}L${x + w + 6} ${y - 3}Q${x + w + 6} ${y} ${x + w + 2} ${y}H${x + w - 10}Z" fill="#496879"/><path d="M${x - w - 8} ${y - 31}H${x + w + 8}V${y - 27}Q${x + w + 8} ${y - 24} ${x + w + 4} ${y - 24}H${x - w - 4}Q${x - w - 8} ${y - 24} ${x - w - 8} ${y - 27}Z" fill="#dfe6e8"/><g class="lb"><rect x="${x - 32}" y="${y - 21}" width="64" height="18" rx="4" fill="#e3efd6"/>${T(x, y - 7.300, s, 13)}</g>`;
  // きものの ひと
  const edo = (x, y, s, top, hair = '#3f342d') => at(x, y, s, `<path d="M-7 -15H7L9 -1H-9Z" fill="${top}"/><path d="M-6 0h4M2 0h4" stroke="#8a6449" stroke-width="2.500" stroke-linecap="round"/>`) + person(x, y, s, { top, hair, legs: false }) + at(x, y, s, `<path d="M-3 -23.500L1 -17L4 -23.500" stroke="#fffdf8" stroke-width="1.600" fill="none"/><path d="M-7 -14.500H7" stroke="#4b4a55" stroke-width="2.600"/><ellipse cx="0" cy="-41.500" rx="2.400" ry="3.600" fill="${hair}"/>`);
  // むかしの ふんどう（まゆの かたち）。(x, y) は まんなか、W×H
  const fundo = (x, y, W, H, [a, b, c] = ['#a88b5e', '#86693f', '#d3b987']) => { const w = W / 2, h = H / 2; return `<path d="M${x - w} ${f1(y - h * 0.6)}Q${x - w} ${y - h} ${f1(x - w * 0.5)} ${y - h}H${f1(x + w * 0.5)}Q${x + w} ${y - h} ${x + w} ${f1(y - h * 0.6)}Q${x + w} ${f1(y - h * 0.3)} ${f1(x + w * 0.72)} ${y}Q${x + w} ${f1(y + h * 0.3)} ${x + w} ${f1(y + h * 0.6)}Q${x + w} ${y + h} ${f1(x + w * 0.5)} ${y + h}H${f1(x - w * 0.5)}Q${x - w} ${y + h} ${x - w} ${f1(y + h * 0.6)}Q${x - w} ${f1(y + h * 0.3)} ${f1(x - w * 0.72)} ${y}Q${x - w} ${f1(y - h * 0.3)} ${x - w} ${f1(y - h * 0.6)}Z" fill="${a}"/><path d="M${f1(x + w * 0.45)} ${y - h}H${f1(x + w * 0.5)}Q${x + w} ${y - h} ${x + w} ${f1(y - h * 0.6)}Q${x + w} ${f1(y - h * 0.3)} ${f1(x + w * 0.72)} ${y}Q${x + w} ${f1(y + h * 0.3)} ${x + w} ${f1(y + h * 0.6)}Q${x + w} ${y + h} ${f1(x + w * 0.5)} ${y + h}H${f1(x + w * 0.35)}Q${f1(x + w * 0.62)} ${y} ${f1(x + w * 0.45)} ${y - h}Z" fill="${b}"/><path d="M${f1(x - w * 0.72)} ${f1(y - h * 0.5)}Q${f1(x - w * 0.7)} ${f1(y - h * 0.78)} ${f1(x - w * 0.35)} ${f1(y - h * 0.8)}" stroke="${c}" stroke-width="${f1(Math.max(2, W * 0.07))}" fill="none" stroke-linecap="round"/>`; };
  const TOFU = (x, y, w, h, D = 18) => `<path d="M${x} ${y - h}L${x + D} ${y - h - D * 0.6}H${x + w + D}L${x + w} ${y - h}Z" fill="#fffefa"/><path d="M${x} ${y - h}H${x + w}V${y}H${x}Z" fill="#f1ede0"/><path d="M${x + w} ${y - h}l${D} ${-D * 0.6}V${y - D * 0.6}L${x + w} ${y}Z" fill="#d9d3c1"/>`;
  const lens = (x, y, r, rot = 45) => at(x, y, 1, `<path d="M0 ${r}V${r + 24}" stroke="#8a6449" stroke-width="7" stroke-linecap="round"/><circle r="${r}" fill="#e8f5f8" opacity=".35"/><circle r="${r}" fill="none" stroke="#5d6c75" stroke-width="4"/><path d="M${-r * 0.6} ${-r * 0.2}Q${-r * 0.5} ${-r * 0.6} ${-r * 0.1} ${-r * 0.65}" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/>`, -rot);
  const L = (x, y, s, size = 12, a = 'start', c = '') => `<g class="lb">${T(x, y, s, size, c, a)}</g>`;
  const shelf = (y, h = 7) => `<path d="M0 ${y}H320V${y + h}H0Z" fill="#a87a55"/><path d="M0 ${y}H320V${y + 2.5}H0Z" fill="#cfa277"/>`;

  // ---------- パンの みみ ----------
  add('bw-mimi', '320 226', '「みみ」には かみや しょくパンの ふち・へりの いみが ある。1707ねんの ほんに、とうふやに「みみは ないか」と たずねる ばめん。パンより さきに とうふの ふちが みみ', `
    ${bg(226, '#e4d2b4')}<path d="M0 0H186V8H0Z" fill="#7d5a42"/><path d="M96 8H182V34H96Z" fill="#4d6a86"/><path d="M124.500 14V34M153 14V34" stroke="#e4d2b4" stroke-width="2"/><path d="M96 8H182V13H96Z" fill="#3d566e"/><path d="M0 180H186V226H0Z" fill="#b79a74"/>
    ${edo(156, 152, 1.750, '#5f9f7f')}
    <path d="M66 132H186V184H66Z" fill="#a87a55"/><path d="M66 132H186V139H66Z" fill="#cfa277"/><path d="M96 139V184M126 139V184M156 139V184" stroke="#936846" stroke-width="2"/>
    ${TOFU(76, 132, 44, 20, 16)}<path d="M76 112L92 102.400H136L120 112Z" fill="none" stroke="#d2563f" stroke-width="2.500" stroke-dasharray="4 3"/>
    ${shadow(34, 200, 22, 4)}${edo(34, 200, 1.900, '#b5703f')}
    <rect x="186" width="134" height="226" fill="#a9c7b4"/><rect x="183" width="5" height="226" fill="${WHITE}"/><circle cx="257" cy="110" r="62" fill="#2a2924" opacity=".12"/><circle cx="254" cy="106" r="61" fill="#e8eef0"/><circle cx="254" cy="106" r="53" fill="#d5dfe3"/>${slice(254, 106, 0.98)}<rect x="211" y="65" width="86" height="82" rx="12" fill="none" stroke="#d2563f" stroke-width="2.500" stroke-dasharray="5 4"/>
    <g class="lb"><path d="M34 64L36 106L48 64Z" fill="${WHITE}"/><rect x="8" y="44" width="96" height="24" rx="12" fill="${WHITE}"/>${T(56, 60.500, 'みみは ないか', 12.5)}</g>
    ${tag(50, 26, '1707ねん', null, null, 13)}${tag(110, 84, 'みみ', 107, 103, 12)}${tag(120, 206, 'とうふの みみ', null, null, 12.5)}${tag(254, 24, 'みみ', 254, 68, 12.5)}${tag(254, 206, 'しょくパンの みみ', null, null, 12)}`);

  add('bw-look-signs', '320 236', 'みてみよう：パンやさんの かんばんや ふくろの じに、パン・ブレッド・ブロート・パーネ などの ことばが ないか さがして、どの くにの ことばか あてる', `
    ${bg(236, '#cfe2e6')}<path d="M0 196H320V236H0Z" fill="#b9b4a6"/><path d="M0 196H320V200H0Z" fill="#d6d1c3"/><path d="M18 30H262V196H18Z" fill="#e9cfa8"/><path d="M18 30H262V36H18Z" fill="#c9a87c"/>
    <path d="M30 40H250V68H30Z" fill="#7a5a43"/><path d="M30 40H250V44H30Z" fill="#96735a"/>${L(140, 60, 'パン・ド・〇〇', 17, 'middle', '#fffdf8')}
    <path d="M24 74H176L182 92H18Z" fill="#d2563f"/><path d="M46 74H68L66 92H42ZM92 74H112V92H90ZM136 74H156L160 92H138Z" fill="#fffdf8"/>
    <rect x="30" y="98" width="140" height="78" fill="#8a6449"/><rect x="35" y="103" width="130" height="68" fill="#f7e2b4"/><path d="M35 160H165V171H35Z" fill="#c08a55"/>
    ${baguette(72, 153, 0.52)}${at(132, 160, 0.44, slice(0, -39, 1))}<g transform="translate(104 154)"><ellipse rx="13" ry="8" fill="#cf9050"/><path d="M-6 -5l3 7M0 -7v8M6 -5l-3 7" stroke="#f6dfb0" stroke-width="2"/></g>
    ${tag(100, 118, 'パーネ', null, null, 12.5)}
    <rect x="186" y="98" width="54" height="98" fill="#4f7a68"/><rect x="193" y="106" width="40" height="46" fill="#cfe4ec"/><circle cx="233" cy="164" r="3" fill="#e5b844"/>
    <path d="M262 74H308" stroke="#5d6c75" stroke-width="4" stroke-linecap="round"/><path d="M272 76V84M300 76V84" stroke="#5d6c75" stroke-width="2"/><rect x="254" y="84" width="62" height="28" rx="5" fill="#e5b844"/>${L(285, 102.500, 'ブレッド', 12.5, 'middle')}
    ${shadow(205, 219, 24, 4)}${person(205, 218, 1.850, { top: '#e5b844', long: true, arm: `<path d="M-6 -21.500L-12 -27" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-13" cy="-28" r="1.900" fill="#f3cfae"/><path d="M6 -21.500L13 -14" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="14" cy="-13" r="1.900" fill="#f3cfae"/>` })}
    ${baguette(277, 164, 0.5, -76)}<path d="M247 176H303L299 220H251Z" fill="#d9b083"/><path d="M290 176H303L299 220H288Z" fill="#bf9465"/><path d="M247 176l7 -5l7 5l7 -5l7 5l7 -5l7 5l7 -5l7 5Z" fill="#d9b083"/>${tag(275, 199, 'ブロート', null, null, 12)}
    ${tag(98, 216, 'どの くにの ことば？', null, null, 13)}`);

  add('bw-look-mimi', '320 212', 'みてみよう：しょくパン 1まいの 4つの へり（みみ）を みる。とうふの パックの ふちにも みみと よべる ところが あるか くらべる', `
    ${bg(212, '#8fb39f')}<path d="M0 0H20V212H0ZM60 0H80V212H60ZM120 0H140V212H120ZM180 0H200V212H180ZM240 0H260V212H240ZM300 0H320V212H300Z" fill="#fff" opacity=".12"/><path d="M0 20H320V40H0ZM0 80H320V100H0ZM0 140H320V160H0Z" fill="#fff" opacity=".12"/>
    <ellipse cx="97" cy="101" rx="82" ry="80" fill="#2a2924" opacity=".16"/><circle cx="94" cy="94" r="80" fill="#fbf8f0"/><circle cx="94" cy="94" r="69" fill="#e2e6e3"/>${slice(94, 95, 1.200)}
    ${[[94, 50, 1], [139, 95, 2], [94, 140, 3], [49, 95, 4]].map(([x, y, n]) => num(x, y, n)).join('')}
    <rect x="203" y="55" width="104" height="82" rx="10" fill="#2a2924" opacity=".16"/><rect x="199" y="48" width="104" height="82" rx="10" fill="#dbe9ee"/><rect x="199" y="48" width="104" height="82" rx="10" fill="none" stroke="#fff" stroke-width="2.500"/><rect x="209" y="58" width="84" height="62" rx="6" fill="#a9c8d3"/><rect x="215" y="63" width="72" height="51" rx="4" fill="#d9d3c1"/><rect x="215" y="63" width="69" height="47" rx="4" fill="#fffef8"/><path d="M222 70h22" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    ${what(251, 87, 15)}${tag(94, 192, 'しょくパンの みみは 4つ', null, null, 12)}${tag(251, 24, 'ここも みみ？', 251, 53, 12.5)}${tag(251, 152, 'とうふの ふち', null, null, 12.5)}`);

  // ---------- 1きんは 340グラム いじょう ----------
  add('bl-340', '320 224', '340グラム いじょうなら「1きん」と かき、たりない ものは 340グラムを 1きんと して けいさんした おもさを かく。そして「1きんは 340グラム いじょうです」と かきそえる', `
    ${table(224, 146, '#cfdfe0')}<path d="M0 0H320V44H0Z" fill="#b7cdd0"/>
    ${scale(84, 176, '340g〜', 50)}${side(26, 145, 95, 58, 24)}${scale(240, 176, '272g〜', 50)}${side(192, 145, 76, 58, 24)}
    ${tag(160, 23, '「1きんは 340グラム いじょうです」', null, null, 13)}${tag(84, 200, '「1きん」', null, null, 14)}${tag(240, 200, '「4/5きん」', null, null, 14)}${tag(240, 62, '340gに たりない', null, null, 11.5)}${tag(80, 62, '340g いじょう', null, null, 11.5)}`);

  {
    const row = (y, k, a, b) => `${k < 1 ? `<path d="M${24 + 150 * k + 26} ${y - 57}H200V${y - 13}L174 ${y - 1}H${24 + 150 * k}" stroke="#a37c52" stroke-width="2" stroke-dasharray="5 4" fill="#fff" fill-opacity=".3"/>` : ''}${shadow(32 + 80 * k, y + 1, 80 * k + 8, 3)}${side(24, y, 150 * k, 44, 26)}${shelf(y)}<g class="lb"><rect x="214" y="${y - 50}" width="94" height="42" rx="10" fill="${WHITE}"/>${T(261, y - 32, a, 14.5)}${T(261, y - 14, b, 13)}</g>`;
    add('bl-fractions', '320 226', '340グラムに たりない しょくパンは 4/5きん などと かく。4/5きんなら 272グラム いじょう、2/5きんなら 136グラム いじょう', `
      ${bg(226, '#e6cda6')}<path d="M0 0H320V8H0Z" fill="#a87a55"/>${row(70, 1, '1きん', '340g〜')}${row(140, 0.8, '4/5きん', '272g〜')}${row(210, 0.4, '2/5きん', '136g〜')}<path d="M0 217H320V226H0Z" fill="#c9a87c"/>`);
  }

  add('bl-370', '320 222', '340グラムは さいていの おもさ。パスコの ちょうじゅくの 1きんは 370グラム ぜんご。しょくパンの おもさには ばらつきが でる', `
    ${bg(222, '#c9dbd3')}<path d="M0 148H320V222H0Z" fill="#b98a63"/>${win(232, 14, 76, 52)}<path d="M0 118H320V148H0Z" fill="#b5cbc1"/>
    <path d="M16 148H304V180H16Z" fill="#f0d79f"/><path d="M16 176H304V181H16Z" fill="#cfae6c"/><path d="${Array.from({ length: 25 }, (_, i) => `M${40 + i * 10} 148v${i % 6 ? 5 : 10}`).join('')}" stroke="#7d5a42" stroke-width="1.600"/>${[310, 340, 370, 400, 430].map((g, i) => L(40 + i * 60, 172, g, 13, 'middle')).join('')}
    <path d="M100 58V158" stroke="#d2563f" stroke-width="4" stroke-linecap="round"/>
    ${[[122, 0], [148, 0], [174, 0], [200, 0], [135, 1], [161, 1], [187, 1]].map(([x, r]) => at(x, 148 - 25.500 * r, 0.32, slice(0, -39, 1, { hs: fine.filter((h, i) => i % 4 === 1) }))).join('')}
    ${tag(74, 44, 'さいてい 340g', null, null, 12.5)}${tag(172, 78, '370g ぜんご', null, null, 12.5)}${tag(160, 202, 'おもさ（g）には ばらつき', null, null, 13)}`);

  add('bl-years', '320 250', '2000ねん 3がつ29にちに きやくが にんていされた。2012ねん 5がつ31にちから、きんの ひょうじは かならず かく ことに なった', `
    <rect width="160" height="250" fill="#c3d3dc"/><rect x="160" width="160" height="250" fill="#e3c594"/><path d="M0 172H160V250H0Z" fill="#8d6a50"/><path d="M0 172H160V177H0Z" fill="#b08a69"/><path d="M160 172H320V250H160Z" fill="#a87a55"/><path d="M160 172H320V177H160Z" fill="#cfa277"/>
    ${shadow(46, 170, 34, 4)}${card(16, 72, 60, 92, 3)}<path d="M26 108H66M26 117H66M26 126H58" stroke="#b9b4a6" stroke-width="3" stroke-linecap="round"/><circle cx="57" cy="146" r="11" fill="none" stroke="#d2563f" stroke-width="3"/><path d="M51.500 146l4 4l7 -8" stroke="#d2563f" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${L(46, 94, 'きやく', 13.5, 'middle')}
    ${bag(120, 118, 0.52, '', '#5f9f7f')}<path d="M92 118H150V122H92Z" fill="#8d6a50"/>${bag(120, 178, 0.52, `<g class="lb"><rect x="-34" y="-58" width="68" height="34" rx="6" fill="#fffdf8"/>${T(0, -33, '1きん', 24)}</g>`)}
    ${bag(240, 182, 0.98, `<g class="lb"><rect x="-34" y="-58" width="68" height="34" rx="6" fill="#fffdf8"/><rect x="-34" y="-58" width="68" height="34" rx="6" fill="none" stroke="#d2563f" stroke-width="3"/>${T(0, -34, '1きん', 19)}</g>`)}${mark(290, 96, true, 12)}
    <rect x="158" width="4" height="250" fill="${WHITE}"/>
    ${tag2(80, 26, '2000ねん', '3がつ29にち', 13, 100)}${tag2(240, 26, '2012ねん', '5がつ31にち', 13, 100)}${tag(80, 192, 'きやくが できる', null, null, 12.5)}${tag2(80, 225, 'まえは かいても', 'かかなくても よかった', 12)}${tag2(240, 216, '「きん」は', 'かならず かく', 13)}`);

  add('bl-maisu', '320 206', 'なかみの りょうは 6まい、8まいの ように まいすうで かく', `
    ${bg(206, '#d8c3a3')}<path d="M0 0H320V50H0Z" fill="#c7ae89"/>${shelf(146, 9)}<path d="M0 155H320V206H0Z" fill="#c1a57c"/>
    ${bagSide(16, 146, 120, 72, 6)}${bagSide(172, 146, 120, 72, 8)}
    ${[[82, '6まい'], [238, '8まい']].map(([x, s]) => `<g class="lb"><rect x="${x - 42}" y="162" width="84" height="30" rx="4" fill="${WHITE}"/><rect x="${x - 42}" y="162" width="84" height="5" fill="#d2563f"/>${T(x, 185, s, 16)}</g>`).join('')}
    ${tag(160, 26, 'ふくろに まいすう', null, null, 14)}`);

  // ---------- 3つの きん ----------
  add('bl-three-kin', '320 238', '3つの きん。しゃっかんほうの きんは 600グラム、えいきんは やく 453.6グラム（1ポンド）、しょくパンの きんは 340グラム いじょう', `
    ${bg(238, '#d3dfd6')}<path d="M0 192H320V238H0Z" fill="#b98a63"/><path d="M0 192H320V198H0Z" fill="#d9b083"/>
    ${[60, 162, 264].map(x => shadow(x, 193, 40, 4)).join('')}
    ${fundo(60, 132, 62, 120)}${T(60, 137, '', 12)}
    <path d="M134 ${f1(192 - 90.700 + 8)}Q134 ${f1(192 - 90.700)} 142 ${f1(192 - 90.700)}H182Q190 ${f1(192 - 90.700)} 190 ${f1(192 - 90.700 + 8)}L194 186Q194 192 188 192H136Q130 192 130 186Z" fill="#6a98bd"/><path d="M176 101.300H182Q190 101.300 190 109.300L194 186Q194 192 188 192H176Q182 150 176 101.300Z" fill="#4f7fa8"/><path d="M142 112Q142 107 148 107" stroke="#b5d6e4" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M148 122q14 -14 28 0" stroke="#3f6687" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g transform="translate(264 158) scale(.78 .872)">${slice(0, 0, 1)}</g>
    ${tag(60, 54, '600g', null, null, 13)}${tag(162, 84, 'やく454g', null, null, 13)}${tag(264, 106, '340g〜', null, null, 13)}<g class="lb">${T(162, 156, '1ポンド', 12.5, '#fff')}</g>
    ${tag(58, 216, 'しゃっかんほう', null, null, 12)}${tag(162, 216, 'えいきん', null, null, 12.5)}${tag(264, 216, 'しょくパン', null, null, 12.5)}${tag(160, 22, 'おなじ「きん」でも ちがう', null, null, 13.5)}`);

  // ちいさな ふんどうを c れつ × r だん ならべる
  const mini = (x, y, c, r, dx, dy, w) => { const d = (o, sz, col) => `<path d="${Array.from({ length: r }, (_, j) => `M${x} ${f1(y + j * dy + o)}${`h.1m${f1(dx - 0.1)} 0`.repeat(c)}`).join('')}" stroke="${col}" stroke-width="${sz}" stroke-linecap="round" fill="none"/>`; return d(0.8, w, '#86693f') + d(0, w - 1.400, '#c9a866'); };
  add('bl-shakkan', '320 208', 'しゃっかんほうでは 1もんめは 3.75グラム、1きんは 160もんめで 600グラム', `
    ${bg(208, '#d9c39c')}<path d="M0 0H320V40H0Z" fill="#c9ae82"/><path d="M0 136H320V208H0Z" fill="#a27a58"/><path d="M0 136H320V141H0Z" fill="#c69a74"/>
    ${shadow(50, 150, 28, 5)}<path d="M26 142H74V150H26Z" fill="#7d5a42"/>${fundo(50, 114, 42, 56, ['#c9a866', '#86693f', '#f0dba8'])}
    ${arrow(140, 108, 90, 22, '#b5623c', 9)}
    ${shadow(230, 152, 82, 6)}<path d="M150 58H310V148H150Z" fill="#7d5a42"/><path d="M155 63H305V143H155Z" fill="#5f4433"/>${mini(163.500, 69.500, 20, 8, 7, 9.700, 6.200)}
    ${tag2(50, 178, '1もんめ', '3.75g', 13)}${tag(100, 76, '×160', null, null, 14)}${tag2(230, 178, '1きん', '600g', 14, 84)}${tag(230, 34, '160もんめ', null, null, 13)}`);

  add('bl-eikin', '320 226', 'がいこくから きた しなものには イギリスの ポンド（453.6グラム）に ほぼ ひとしい 120もんめを 1きんと する ことが おおく、これを えいきんと いう', `
    ${bg(226, '#cfe2e6')}<path d="M0 92H320V150H0Z" fill="#7fa9bd"/><path d="M0 112H60M250 104H320M20 128H90" stroke="#a5c6d4" stroke-width="3" stroke-linecap="round"/><path d="M0 150H320V226H0Z" fill="#b39a78"/><path d="M0 150H320V156H0Z" fill="#d0b893"/>
    ${at(31, 97, 0.52, `<path d="M-46 -10H50L38 12H-36Z" fill="#5d4a45"/><path d="M-41 0H44L38 12H-36Z" fill="#a84c39"/><path d="M-20 -24H24V-10H-20Z" fill="#f3ead8"/><path d="M-6 -46H8V-24H-6Z" fill="#c9634e"/><path d="M-6 -46H8V-40H-6Z" fill="#4b4a4a"/><path d="M-30 -10V-50M34 -10V-48" stroke="#7d5a42" stroke-width="3"/><path d="M4 -52q-10 -8 -22 -6" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".8"/>`)}
    ${shadow(160, 190, 46, 5)}<path d="M156 62H164V182H156Z" fill="#8a7a4c"/><path d="M160 62H164V182H160Z" fill="#6b5d36"/><path d="M126 190Q126 180 146 180H174Q194 180 194 190Z" fill="#8a7a4c"/>
    <path d="M78 64H242" stroke="#a08d57" stroke-width="7" stroke-linecap="round"/><circle cx="160" cy="64" r="8" fill="#c9b272"/>
    ${[80, 240].map(x => `<path d="M${x} 64L${x - 42} 154M${x} 64L${x + 42} 154" stroke="#6b5d36" stroke-width="1.600"/><path d="M${x - 46} 153H${x + 46}Q${x + 38} 166 ${x + 20} 166H${x - 20}Q${x - 38} 166 ${x - 46} 153Z" fill="#c9b272"/><path d="M${x + 46} 153Q${x + 38} 166 ${x + 20} 166H${x + 6}Q${x + 24} 162 ${x + 30} 153Z" fill="#a08d57"/>`).join('')}
    <path d="M52 153L57 113Q58 108 63 108H97Q102 108 103 113L108 153Z" fill="#4f7fa8"/><path d="M94 108H97Q102 108 103 113L108 153H98Z" fill="#3f6687"/><path d="M71 118q9 -9 18 0" stroke="#2f4f6b" stroke-width="4.500" fill="none" stroke-linecap="round"/>
    ${mini(212.500, 105, 12, 10, 5, 4.900, 4.800)}
    <g class="lb">${T(80, 142, '1ポンド', 11.5, '#fff')}</g>
    ${tag(80, 184, '453.6g', null, null, 13)}${tag2(240, 192, '120もんめ', '＝えいきん', 13)}<g class="lb"><circle cx="160" cy="126" r="14" fill="${WHITE}"/>${T(160, 133, '≒', 20)}</g>${tag(208, 24, 'がいこくの しなもの', null, null, 13)}`);

  add('bl-pound-mold', '320 236', 'とうじ しょくパンの やきがたは アメリカや イギリスから ゆにゅうし、やきあがりが 1ポンド いじょうに なる かただった。1ポンドの かんじ「きん（口へんの きん）」が つかえなく なり、おなじ おとの「斤」に', `
    ${table(236, 152, '#e2cfb0')}<path d="M172 16H312V132H172Z" fill="#8a6449"/><path d="M178 22H306V126H178Z" fill="#3f6355"/>
    <path d="M14 176H146V152H14Z" fill="#c69a6b"/><path d="M14 161H146M14 169H146M36 152V176M124 152V176" stroke="#a87a4f" stroke-width="2"/>
    ${tin(80, 151, 50, 46, humps(80, 48, 149, 82, ['#cf9050', '#a9662f', '#efc489']))}
    <path d="M58 72q-6 -8 0 -15t0 -15M82 70q-6 -8 0 -15t0 -15M106 72q-6 -8 0 -15t0 -15" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/>
    <g class="lb"><rect x="186" y="42" width="46" height="50" rx="4" fill="${WHITE}"/>${T(209, 78, '听', 32)}<rect x="254" y="42" width="46" height="50" rx="4" fill="${WHITE}"/>${T(277, 78, '斤', 32)}</g>${arrow(251, 67, 90, 11, '#f0c96a', 6)}${mark(230, 44, false, 10)}
    ${L(242, 113, 'おなじ「きん」の おと', 11.5, 'middle', '#fffdf8')}
    <path d="M226 132V152M258 132V152" stroke="#8a6449" stroke-width="6"/>${tag(80, 24, 'ゆにゅうの やきがた', null, null, 12)}${tag(80, 200, 'やきあがり 1ポンド〜', null, null, 12)}${tag2(242, 192, '「斤」の じを', 'つかう ように なった', 12)}`);

  add('bl-keiryo', '320 236', 'けいりょうほうでは しゃっかんほうの たんいは とりひきに つかえない。しょくパンの きやくは「1きんを 340グラムと して」と どくじの やくそくを きめて いる', `
    <rect width="160" height="236" fill="#b9c4c4"/><rect x="160" width="160" height="236" fill="#efd195"/><path d="M0 150H160V236H0Z" fill="#7f6a58"/><path d="M0 150H160V155H0Z" fill="#a08a74"/><path d="M160 150H320V236H160Z" fill="#b98a63"/><path d="M160 150H320V155H160Z" fill="#d9b083"/>
    ${shadow(80, 152, 40, 5)}${fundo(80, 104, 64, 94, ['#9c9484', '#7c7466', '#c4bdae'])}${mark(124, 66, false, 13)}
    ${scale(240, 156, '340g', 44)}${side(192, 125, 72, 46, 24)}${mark(305, 65, true, 11)}
    <rect x="158" width="4" height="200" fill="${WHITE}"/><path d="M0 200H320V236H0Z" fill="#5f4a3d"/>
    ${tag(78, 26, '600gの きん', null, null, 13)}${tag2(240, 32, '1きん＝', '340gで けいさん', 12.5)}${tag(80, 178, 'とりひきに つかえない', null, null, 12)}${tag(240, 178, 'しょくパンの やくそく', null, null, 12)}${tag(160, 218, 'なまえは おなじ、なかみは べつ', null, null, 13)}`);

  // やまがたの きりくち
  const yama = (x, y, s) => at(x, y, s, `<path d="M-36 39Q-38 39 -38 33V-22Q-46 -28 -42 -40Q-36 -56 -18 -54Q-8 -60 0 -60T18 -54Q36 -56 42 -40Q46 -28 38 -22V33Q38 39 32 39Z" fill="#b9743a"/><path d="M-30 34Q-33 34 -33 30V-24Q-41 -30 -37 -39Q-32 -51 -17 -49Q-8 -55 0 -55T17 -49Q32 -51 37 -39Q41 -30 33 -24V30Q33 34 29 34Z" fill="#f8e8c6"/>${holes([...fine, [-24, -40, 5], [-8, -45, 4], [8, -42, 6], [24, -39, 4]].map(([a, b, d]) => [a, b, d + 1]), '#dcbf8d')}`);
  add('bl-kaku-yama', '320 254', 'かくしょくは パンがたに ふたを して やくので しかく。やまがたは ふたを しないので きじが うえへ のびて やまの かたち', `
    ${bg(254, '#7a3d28')}<path d="M0 0H320V20Q160 42 0 20Z" fill="#a8532f"/><path d="M0 140V112Q160 92 320 112V140Z" fill="#c9693a"/><path d="M0 128H320" stroke="#9fb0b8" stroke-width="4"/><path d="M0 144H320V254H0Z" fill="#c69a74"/><path d="M0 144H320V150H0Z" fill="#e0bb90"/>
    ${tin(80, 126, 54, 60, `<path d="M29 67H131V120Q131 124 127 124H33Q29 124 29 120Z" fill="#cf9050"/><path d="M106 67H131V120Q131 124 127 124H106Z" fill="#a9662f"/>`)}<path d="M16 58H144V67H16Z" fill="#8fa3ad"/><path d="M16 58H144V61.500H16Z" fill="#c9d5da"/><path d="M70 52H90V58H70Z" fill="#6f858f"/>
    ${tin(240, 126, 54, 48, humps(240, 51, 124, 52, ['#cf9050', '#a9662f', '#efc489']))}${arrow(178, 42, 0, 38, '#fbd27a', 7)}${arrow(302, 42, 0, 38, '#fbd27a', 7)}
    ${shadow(46, 220, 32, 4)}${slice(46, 192, 0.72)}${shadow(206, 220, 32, 4)}${yama(206, 192, 0.72)}
    ${tag(80, 26, 'ふた あり', null, null, 13)}${tag(240, 26, 'ふた なし', null, null, 13)}${tag2(118, 194, 'かくしょく', 'しっとり', 12.5)}${tag2(278, 194, 'やまがた', 'ふんわり', 12.5)}<rect x="159" y="150" width="2" height="104" fill="#b5895f"/>${tag(80, 238, 'しかく', null, null, 12)}${tag(240, 238, 'うえへ のびて やま', null, null, 12)}`);

  {
    const C = ['#dd8d55', '#ecc354', '#7fabca'], D = ['#bb6c39', '#cda036', '#5a88a8'];
    const bar = (y, v) => { let x = 58; return shadow(184, y + 35, 128, 4) + v.map((p, i) => { const w = p * 2.5, a = x; x += w; return `<rect x="${f1(a)}" y="${y}" width="${f1(w)}" height="34" fill="${C[i]}"/><rect x="${f1(a)}" y="${y + 26}" width="${f1(w)}" height="8" fill="${D[i]}"/>${w > 40 ? L(f1(a + w / 2), y + 20, p, 14, 'middle') : ''}`; }).join(''); };
    // あつさは 1きん＝120 として 5・6・8つに わけた はば
    const cut = (x, n, i) => `<rect x="${x - 60 / n}" y="172" width="${120 / n}" height="42" rx="3" fill="#b9743a"/><rect x="${f1(x - 60 / n + 2)}" y="175.500" width="${f1(120 / n - 4)}" height="35" rx="1.500" fill="#f3dcae"/><g class="lb"><rect x="${x + 16}" y="184" width="50" height="20" rx="10" fill="${C[i]}"/>${T(x + 41, 198.500, n + 'まい', 12.5)}</g>`;
    add('bl-east-west', '320 236', '2018ねん だいいちやせいパンの うりあげ。にしにほんは 5まいぎり 41.3、6まいぎり 52.9、8まいぎり 5.8パーセント。ひがしにほんは 5まいぎり 4.4、6まいぎり 55.4、8まいぎり 40.2パーセント', `
      ${bg(236, '#dfe6d8')}<path d="M0 162H320V236H0Z" fill="#b98a63"/><path d="M0 214H320V219H0Z" fill="#8a6449"/><path d="M0 162H320V166H0Z" fill="#d9b083"/>
      ${bar(52, [41.3, 52.9, 5.8])}${bar(112, [4.4, 55.4, 40.2])}
      ${tag(30, 69, 'にし', null, null, 12.5)}${tag(29, 129, 'ひがし', null, null, 11.5)}${tag(286, 38, '5.8', 301, 58, 12)}${tag(88, 101, '4.4', 63.5, 117, 12)}
      ${tag(132, 22, 'うりあげの わりあい（パーセント）', null, null, 12.5)}
      ${cut(38, 5, 0)}${cut(142, 6, 1)}${cut(246, 8, 2)}`);
  }

  // ---------- げんざいりょうめい ----------
  add('bl-order', '320 236', 'げんざいりょうめいは、はじめに げんざいりょう、「／」の あとに てんかぶつ。どちらも おもさの おおい じゅん', `
    ${bg(236, '#cfdfe0')}<path d="M0 110H320V236H0Z" fill="#e7c487"/><path d="M0 110H320V116H0Z" fill="#a87a55"/><path d="M0 116H320V121H0Z" fill="#cda463"/>
    ${shadow(52, 110, 30, 4)}${at(52, 110, 1.150, SACK())}${shadow(116, 110, 24, 3)}${at(108, 100, 1, SUGAR)}${at(126, 100, 0.9, SUGAR)}${at(116, 84, 0.9, SUGAR)}<g fill="#7d5a42"><circle cx="150" cy="104" r="2.500"/><circle cx="159" cy="104" r="2.500"/><circle cx="168" cy="104" r="2.500"/></g>${at(190, 110, 0.62, SALT)}${at(222, 110, 0.5, YBOWL)}
    <path d="M254 44L242 110" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>${at(270, 110, 1, `<path d="M-9 -22H9V0H-9Z" fill="#8f83bf"/><path d="M-6 -28H6V-22H-6Z" fill="#5f558c"/><path d="M3 -22H9V0H3Z" fill="#7466ad"/>`)}${at(294, 110, 0.75, `<path d="M-9 -22H9V0H-9Z" fill="#8f83bf"/><path d="M-6 -28H6V-22H-6Z" fill="#5f558c"/><path d="M3 -22H9V0H3Z" fill="#7466ad"/>`)}
    ${card(14, 132, 292, 48, 4)}${L(24, 152, 'こむぎこ、さとう、…、しお、パンこうぼ', 13)}${L(24, 171, '／ てんかぶつ …', 13)}<path d="M23 156.500H75" stroke="#d2563f" stroke-width="2.500"/>
    ${tag(120, 22, 'げんざいりょう', null, null, 12)}${tag(276, 22, 'てんかぶつ', null, null, 11.5)}
    <path d="M60 200H252" stroke="#b5623c" stroke-width="5" stroke-linecap="round"/><path d="M252 193L263 200L252 207Z" fill="#b5623c"/>${tag(36, 200, 'おもい', null, null, 12)}${tag(289, 200, 'かるい', null, null, 11.5)}${tag(160, 222, 'いちばん さきは たいてい こむぎこ', null, null, 12)}`);

  // ---------- みてみよう ----------
  add('bl-look-label', '320 246', 'みてみよう：しょくパンの ふくろで「1きん」か「4/5きん」か、「なんまい」かを みる。8まいいりと 6まいいりの 1まいの あつさを よそうしてから くらべる', `
    ${bg(246, '#f0d9b5')}<path d="M0 116H320V246H0Z" fill="#7fa58f"/><path d="M0 116H320V122H0Z" fill="#a3c2b0"/>${win(118, 10, 84, 50)}
    ${shadow(160, 148, 30, 4)}${person(160, 150, 2.050, { top: '#6a98bd', legs: false, arm: `<path d="M-6 -21L-14 -18M6 -21L14 -18" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-15.500" cy="-17.800" r="2" fill="#f3cfae"/><circle cx="15.500" cy="-17.800" r="2" fill="#f3cfae"/>` })}<path d="M126 124H194V152H126Z" fill="#7fa58f"/>
    ${[[62, '6まい'], [258, '8まい']].map(([x, s], i) => bag(x, 148, 1.080, `<g class="lb"><rect x="-32" y="-64" width="64" height="44" rx="6" fill="#fffdf8"/>${T(0, -46, '？きん', 13.5)}${T(0, -27, s, 15)}</g>`, i ? '#4f7fa8' : '#d2563f')).join('')}
    ${lens(103, 98, 14, 62)}
    <path d="M14 160H306V218H14Z" fill="#c69a74"/><path d="M14 212H306V218H14Z" fill="#a87a55"/>
    ${[[62, 20], [258, 15]].map(([x, w]) => `<rect x="${x - w / 2}" y="166" width="${w}" height="42" rx="3" fill="#a9662f"/><rect x="${x - w / 2 + 2}" y="169.500" width="${w - 4}" height="35" rx="1.500" fill="#f3dcae"/><path d="M${x - w / 2 - 14} 187H${x - w / 2 - 6}M${x + w / 2 + 14} 187H${x + w / 2 + 6}" stroke="#7d3a24" stroke-width="3"/><path d="M${x - w / 2 - 2} 187l-7 -5v10ZM${x + w / 2 + 2} 187l7 -5v10Z" fill="#7d3a24"/>`).join('')}
    ${tag(160, 187, '1まいの あつさは？', null, null, 12.5)}${tag(160, 231, '1きん？ 4/5きん？ なんまい？', null, null, 13)}`);

  add('bl-look-order', '320 246', 'みてみよう：げんざいりょうめいの いちばん さきの ことばと「／」の ばしょを さがす。しょくパンと フランスパンで さとうが あるか くらべる', `
    ${bg(246, '#c69a74')}<path d="M0 60H320M0 124H320M0 188H320" stroke="#b5895f" stroke-width="2"/>
    <rect x="17" y="15" width="136" height="196" rx="8" fill="#2a2924" opacity=".15"/><rect x="12" y="10" width="136" height="196" rx="8" fill="#f1e2bd"/><path d="M134 10H140Q148 10 148 18V198Q148 206 140 206H134Z" fill="#dcc794"/>${slice(78, 52, 0.86)}
    <rect x="177" y="82" width="136" height="129" rx="8" fill="#2a2924" opacity=".15"/>${baguette(262, 66, 0.9, -72)}${baguette(224, 70, 0.9, -98)}<path d="M172 82H308V200Q308 206 302 206H178Q172 206 172 200Z" fill="#a9c7d3"/><path d="M294 82H308V200Q308 206 302 206H294Z" fill="#8bafbd"/><path d="M172 82l8.500 -6l8.500 6l8.500 -6l8.500 6l8.500 -6l8.500 6l8.500 -6l8.500 6l8.500 -6l8.500 6l8.500 -6l8.500 6l8.500 -6l8.500 6l8.500 -6l8.500 6Z" fill="#a9c7d3"/>
    <rect x="22" y="94" width="108" height="100" rx="4" fill="${WHITE}"/><rect x="182" y="94" width="106" height="100" rx="4" fill="${WHITE}"/>
    <rect x="26" y="98" width="66" height="21" rx="10" fill="#f5d98c"/><rect x="186" y="98" width="66" height="21" rx="10" fill="#f5d98c"/><rect x="26" y="166" width="24" height="22" rx="8" fill="#b9d6e4"/>
    ${[['こむぎこ', 113], ['さとう', 136], ['しお', 159], ['／ …', 182]].map(([s, y]) => L(32, y, s, 13.5)).join('')}${[['こむぎこ', 113], ['しお', 136], ['パンこうぼ', 159]].map(([s, y]) => L(192, y, s, 13.5)).join('')}
    ${arrow(82, 131, 270, 18, '#d2563f', 7)}
    ${tag(160, 226, 'さとうは どっちに ある？', null, null, 13.5)}`);
})();
