// 場面の図 おうちの なか：ファスナー（しくみ・つくりかた・れきしの 説明図）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#e2b08a', BL = ['#6a98bd', '#4a7499', '#a5c5dc'], OR = ['#e09d62', '#b8743a', '#f2c79c'], GD = ['#dcb552', '#a8842f', '#f4dc92'], RD = '#c9634e', RS = '#a04635';
  const f = v => Number(v.toFixed(1)), seq = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const lb = s => `<g class="lb">${s}</g>`;
  // は（ひだりの テープ用）。まんなか x=0 に うえむきの でっぱりと したの へこみ
  const tooth = c => `<path d="M-13 -2.100H-3Q0 -4.400 3 -2.100H5Q6.500 0 5 2.100H3Q0 -.2 -3 2.100H-13Z" fill="${c[0]}"/><path d="M-13 .7H5.800L5 2.100H3Q0 -.2 -3 2.100H-13Z" fill="${c[1]}"/><path d="M-12 -1.500H-3" stroke="${c[2]}" stroke-width="1"/>`;
  const defs = (n, L = BL, R = OR) => `<defs><g id="${n}-l">${tooth(L)}</g><g id="${n}-r" transform="scale(-1 1)">${tooth(R)}</g></defs>`;
  const use = (n, s, x, y, a, k) => `<use href="#${n}-${s < 0 ? 'l' : 'r'}" transform="translate(${f(x)} ${f(y)})${a ? ` rotate(${f(a)})` : ''}${k === 1 ? '' : ` scale(${k})`}"/>`;
  // まえから みた ファスナー。S より うえは sp まで ひらく
  const zip = (n, cx, tT, S, B, sp, k = 1, o = {}) => {
    const { tape = '#f0e2b0', td = '#d2bf82', w = 13 } = o, H = S - tT || 1, a = Math.atan2(sp, H) * 180 / Math.PI, off = y => (y >= S ? 0 : (S - y) / H * sp);
    const line = (s, d) => `M${f(cx + s * d)} ${B}V${S}${tT < S ? `L${f(cx + s * (d + sp))} ${tT}` : ''}`;
    let z = defs(n, o.L, o.R) + `<path d="${line(-1, (9 + w / 2) * k)}${line(1, (9 + w / 2) * k)}" stroke="${tape}" stroke-width="${f(w * k)}" fill="none" stroke-linejoin="round"/><path d="${line(-1, 10 * k)}${line(1, 10 * k)}" stroke="${td}" stroke-width="${f(3 * k)}" fill="none"/>`;
    for (let i = 0, y = B - 4 * k; y > tT + 2; i++, y -= 4.5 * k) { const s = i % 2 ? 1 : -1; if (Math.abs(y - S) < 12 * k && tT < S) continue; z += use(n, s, cx + s * off(y), y, y < S ? s * a : 0, k); }
    return z;
  };
  // スライダー
  const slider = (x, y, k = 1, pull = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-21 -15Q-10 -19 3 -9Q15 -19 27 -15L20 21Q3 25 -14 21Z" fill="#2a2924" opacity=".2"/><path d="M-24 -17Q-12 -21 0 -10Q12 -21 24 -17L17 18Q0 22 -17 18Z" fill="#b9c4c9"/><path d="M24 -17L17 18Q12 19.500 7 20L10 -18Q18 -20 24 -17Z" fill="#8c9aa1"/><path d="M-19 -13L-14 13" stroke="#edf3f5" stroke-width="3" stroke-linecap="round"/><rect x="-5" y="-6" width="10" height="13" rx="3" fill="#5f6d75"/>${pull ? `<path d="M-6 1H6L9 36Q9 43 0 43T-9 36Z" fill="${RD}"/><path d="M1 1H6L9 36Q9 43 0 43Q5 40 4 34Z" fill="${RS}"/><rect x="-3.500" y="27" width="7" height="9" rx="3.500" fill="#5f3226" opacity=".6"/>` : ''}</g>`;
  // うえの いたを はずした スライダー：ワイの じの みちと はしら
  const ysl = (n, cx, cy, k, t = -60, b = 66, tp = '#f0e2b0') => {
    const off = y => { if (y >= 8) return 0; const u = Math.min(1, (8 - y) / 36); return 17 * u * u * (3 - 2 * u) + Math.max(0, -28 - y) * 0.22; };
    const path = (s, d) => { let p = ''; for (let y = b; y >= t; y -= 7) p += `${p ? 'L' : 'M'}${f(s * (off(y) + d))} ${y}`; return p; };
    let z = '';
    for (let i = 0, y = b - 3; y > t; i++, y -= 4.5) { const s = i % 2 ? 1 : -1, a = Math.atan2(off(y - 3) - off(y + 3), 6) * 57.3 * 0.7; z += use(n, s, s * off(y), y, s * a, 1); }
    return `${defs(n)}<g transform="translate(${cx} ${cy}) scale(${k})"><path d="${path(-1, 15)}${path(1, 15)}" stroke="${tp}" stroke-width="13" fill="none"/><path d="M-38 -34H38L34 -10Q21 4 21 14V36H-21V14Q-21 4 -34 -10Z" fill="#7d8b92"/><path d="M-33 -34H33L30 -12Q16 3 16 14V36H-16V14Q-16 3 -30 -12Z" fill="#d7dfe2"/><path d="M-38 -34H-33L-30 -12Q-16 3 -16 14V36H-21V14Q-21 4 -34 -10Z" fill="#aab6bb"/><path d="${path(-1, 10.500)}${path(1, 10.500)}" stroke="#d2bf82" stroke-width="3" fill="none"/>${z}<path d="M-9 -35H9Q8 -20 0 -9Q-8 -20 -9 -35Z" fill="#6b5a8e"/><path d="M-9 -35H0V-9Q-8 -20 -9 -35Z" fill="#9484b8"/></g>`;
  };
  // つまむ 手。原点が ゆびさき、みぎへ うでが のびる
  const hand = (x, y, r = 0, k = 1, c = '#6a98bd', c2 = '#4f7fa8') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" stroke-linecap="round" fill="none"><path d="M36 -12H110V14H36Z" fill="${c}"/><path d="M36 5H110V14H36Z" fill="${c2}"/><path d="M20 -12Q34 -18 44 -10V12Q34 20 20 14Z" fill="${SK}"/><path d="M4 -4Q12 -12 24 -9" stroke="${SK}" stroke-width="8"/><path d="M18 14Q14 10 22 8" stroke="${SD}" stroke-width="7"/><path d="M4 4Q12 7 24 3" stroke="${SD}" stroke-width="8"/><path d="M4 3Q12 6 24 2" stroke="${SK}" stroke-width="6.500"/></g>`;
  const who = (x, y, s, o, ex = '') => `${shadow(x, y, 11 * s)}${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})">${ex}</g>`;
  // ワイの じの は・せん（ななめ うしろへ t のびる）
  const YP = 'M-20 -32H-6L0 -12L6 -32H20L8 4V28Q8 32 4 32H-4Q-8 32 -8 28V4Z';
  const Y = (x, y, s = 1, t = 5, r = 0) => { const a = -t, b = f(-t * 0.35), p = (X, V) => `${f(X + a)} ${f(V + b)}`; return `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})"><path d="M-20 -32L${p(-20, -32)}L${p(-8, 4)}V${f(30 + b)}L-6 31.500L-8 4Z" fill="${GD[1]}"/><path d="M-20 -32L${p(-20, -32)}L${p(-8, 4)}L-8 4Z" fill="#c49c40"/><path d="M-20 -32L${p(-20, -32)}H${f(-6 + a)}L-6 -32ZM6 -32L${p(6, -32)}H${f(20 + a)}L20 -32Z" fill="${GD[2]}"/><path d="${YP}" fill="${GD[0]}"/><path d="M-16 -28L-5 3V27" stroke="${GD[2]}" stroke-width="2.200" stroke-linecap="round" fill="none"/></g>`; };
  const YF = (x, y, s, r, c = GD[0], ex = '') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="${YP}" fill="${c}"/>${ex}</g>`;
  // かぎと わっか（よこむき、かぎは ひだり）
  const hook = (x, y, k = 1, on = 1, r = 0) => `<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke-linecap="round"><g><path d="M34 0H20" stroke="#a8842f" stroke-width="3"/><circle cx="12" r="6.500" stroke="#dcb552" stroke-width="3.200"/></g><g transform="rotate(${r} -26 0)${on ? '' : ' translate(-7 -2)'}"><path d="M-32 0H12Q17 0 17 5T11 9" stroke="#66747b" stroke-width="3.600"/><path d="M-30 -.8H11" stroke="#c3cdd1" stroke-width="1.200"/></g>${on ? '<path d="M6.500 3.500A6.500 6.500 0 0 1 6.500 -3.500" stroke="#f0cf78" stroke-width="3.200"/>' : ''}</g>`;
  const ok = (x, y, y1) => y1 ? `<circle cx="${x}" cy="${y}" r="10" fill="#2e8a63"/><circle cx="${x}" cy="${y}" r="4.500" fill="none" stroke="#fff" stroke-width="2.400"/>` : `<circle cx="${x}" cy="${y}" r="10" fill="${RD}"/><path d="M${x - 4} ${y - 4}l8 8m0 -8l-8 8" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>`;
  const win = (x, y, w = 60, h = 44, c = '#e6f1f3', b = '#a9bab9') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${b}" stroke-width="2.500"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${b}" stroke-width="3"/>`;

  // ---------- まげても はずれない ----------
  {
    const n = 'zp-bend', cy = 214, R = 128, at = (r, d) => [160 + r * Math.sin(d / 57.3), cy - r * Math.cos(d / 57.3)], arc = (r, a) => { const [x, y] = at(r, -a), [u, v] = at(r, a); return `M${f(x)} ${f(y)}A${r} ${r} 0 0 1 ${f(u)} ${f(v)}`; };
    let z = ''; for (let i = 0; i < 53; i++) { const d = -72 + i * 2.72, s = i % 2 ? 1 : -1, [x, y] = at(R, d); z += use(n, s, x, y, d + 90, 1.36); }
    add(n, '320 214', 'かみあった ファスナーを ゆみの ように まげた え。はは かみあった まま すこしずつ かたむいて いて、はずれて いない', `
      ${room(214, 176, '#dfe8df', '#cfae84')}${win(6, 20, 54, 60)}${defs(n)}
      <path d="M128 34Q126 8 160 8T192 34" stroke="#8c4034" stroke-width="9" fill="none"/>
      <path d="M4 214Q0 130 48 76Q92 28 160 28T272 76Q320 130 316 214Z" fill="#b9553f"/><path d="M4 214Q0 130 48 76Q92 28 160 28Q100 40 62 88Q24 140 26 214Z" fill="#d57a66"/>
      <path d="M60 214Q58 110 160 108T260 214Z" fill="${RD}"/><path d="M102 214V188Q104 178 114 178H206Q216 178 218 188V214Z" fill="#a84c39"/><path d="M108 190H212" stroke="#e39a86" stroke-width="1.800" stroke-dasharray="5 4"/>
      <path d="${arc(R + 20, 74)}${arc(R - 20, 74)}" stroke="#f0e2b0" stroke-width="17" fill="none"/><path d="${arc(R + 14, 74)}${arc(R - 14, 74)}" stroke="#d2bf82" stroke-width="4" fill="none"/><path d="${arc(R + 25, 74)}${arc(R - 25, 74)}" stroke="#c9b375" stroke-width="1.500" stroke-dasharray="4 3" fill="none"/>
      ${z}${ok(160, 134, 1)}${tag(160, 160, 'まげても はずれない', null, null, 14)}`);
  }

  // ---------- うえどめと したどめ ----------
  {
    const kn = (x, c, d, l) => `<g transform="translate(${x} 0)"><path d="M10 230V92Q14 66 44 58L62 44H100L118 58Q146 66 150 92V230Z" fill="${c}"/><path d="M10 230V92Q14 66 44 58L50 54Q30 90 34 230Z" fill="${l}"/><path d="M150 230V92Q146 66 118 58L112 54Q132 90 128 230Z" fill="${d}"/></g>`;
    add('zp-stops', '320 236', 'ファスナーの りょうはし。うえの はしには みぎと ひだりの テープに ちいさな うえどめが あって、スライダーが ぬけない。したの はしの したどめは みぎと ひだりを つないで いて、スライダーを いちばん したまで さげても、ばらばらに ならない', `
      <rect width="160" height="236" fill="#d5e2ea"/><rect x="160" width="160" height="236" fill="#f1ddc4"/>
      ${kn(0, '#5f9f7f', '#46806a', '#7bb596')}${kn(160, '#5f9f7f', '#46806a', '#7bb596')}
      <path d="M56 50H106V186H56Z" fill="#46806a"/><path d="M63.500 44V184M98.500 44V184" stroke="#f0e2b0" stroke-width="15"/><path d="M69.500 44V70M92.500 44V70" stroke="#d2bf82" stroke-width="3.400"/>${zip('zp-stops', 81, 72, 72, 184, 0, 1.15)}
      <path d="M57 48h11v9h-11zM94 48h11v9h-11z" fill="#6f7f88"/><path d="M57 48h11v3h-11zM94 48h11v3h-11z" fill="#c3cdd1"/>${slider(81, 80, 1.05)}
      <path d="M196 44H286L262 186H220Z" fill="#fbf4e4"/><path d="M212 74H270M214 98H268M217 122H265" stroke="#a9c9d8" stroke-width="6"/><path d="M196 44L214 40L236 170L216 190Z" fill="#46806a"/><path d="M286 44L268 40L246 170L266 190Z" fill="#46806a"/>
      ${zip('zp-stops', 241, 48, 166, 190, 27, 1.15).replace(/<defs>.*?<\/defs>/, '')}${slider(241, 160, 1.05, 0)}
      <path d="M222 181h38v11h-38z" fill="#6f7f88"/><path d="M222 181h38v3.500h-38z" fill="#c3cdd1"/><path d="M235 160H247L250 194Q250 201 241 201T232 194Z" fill="${RD}"/><path d="M242 160H247L250 194Q250 201 241 201Q246 198 245 192Z" fill="${RS}"/>
      ${arrow(137, 104, 0, 32, '#f2cf6b', 8)}
      ${tag(80, 24, 'うえどめで とまる', 63, 53)}${tag(240, 24, 'したの はし', null, null)}
      ${tag(80, 216, 'うえの はし')}${tag(240, 216, 'したどめで つながる', 256, 188)}`);
  }

  // ---------- はなすと とまる スライダー ----------
  {
    const side = (x, up) => {
      const y = up ? -13 : 0;
      return `<g transform="translate(${x} 0)">
      <path d="M137 130H144V180H137Z" fill="#77868d"/><path d="M0 158H160V170H0Z" fill="#efe0ae"/><path d="M0 166H160V170H0Z" fill="#cdb97a"/>${seq(13, i => `<path d="M${2 + i * 13} 143h7q2 9 0 18h-7z" fill="${BL[0]}"/><path d="M${6 + i * 13} 143h3q2 9 0 18h-3z" fill="${BL[1]}"/>`)}
      <path d="M22 122H138Q144 122 144 128V134H92V122ZM22 122H78V134H22Q18 128 22 122Z" fill="#b9c4c9"/><path d="M22 122H78V126H20ZM92 122H140V126H92Z" fill="#e8eef0"/><path d="M20 174H144V182Q144 187 138 187H26Q20 187 20 182Z" fill="#8c9aa1"/><path d="M20 174H144V177H20Z" fill="#c3cdd1"/>
      <path d="M28 123V108H36V123ZM126 123V108H134V123Z" fill="#8c9aa1"/>
      <path d="M30 112Q82 ${up ? 74 : 104} 132 112" stroke="#b8902e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M30 111Q82 ${up ? 73 : 103} 132 111" stroke="#f2cf6b" stroke-width="4.500" fill="none" stroke-linecap="round"/>
      <path d="M81.500 ${108 + y}H88.500V${148 + y}L85.500 ${158 + y}H84.500L81.500 ${148 + y}Z" fill="#2e8a63"/><path d="M81.500 ${108 + y}H84V${156 + y}L81.500 ${148 + y}Z" fill="#7cc0a0"/>
      ${up ? `<path d="M80 100L93 104L125 42Q128 34 120 32T109 36Z" fill="${RD}"/><path d="M87 102L93 104L125 42Q128 34 120 32Q121 38 117 44Z" fill="${RS}"/>` : `<path d="M76 90Q76 84 84 84H146Q154 84 154 90T146 97H84Q76 97 76 90Z" fill="${RD}"/><path d="M76 91Q115 95 154 91Q153 97 146 97H84Q77 97 76 91Z" fill="${RS}"/><path d="M80 94h8v10h-8z" fill="${RS}"/>`}</g>`;
    };
    add('zp-autolock', '320 254', 'よこから みた スライダーの なか。ひだりの えは ひきてを はなした ところで、きいろい ばねが みどりの つめを おして、つめが はと はの あいだに はいり、スライダーが とまる。みぎの えは ひきてを ひきあげた ところで、ばねが もちあがり、つめが ぬけて うごかせる', `
      <rect width="160" height="254" fill="#ecd3c6"/><rect x="160" width="160" height="254" fill="#cfe2d6"/><path d="M0 187Q80 192 160 187T320 187V254H0Z" fill="#5a7f9a"/><path d="M0 194Q80 199 160 194T320 194" stroke="#9dbbd0" stroke-width="1.800" stroke-dasharray="6 4" fill="none"/>
      ${side(0, 0)}${side(160, 1)}<path d="M160 0V254" stroke="${WHITE}" stroke-width="4"/>
      ${hand(278, 37, -14, 0.8, '#e5b844', '#c4972c')}${arrow(204, 52, 0, 26, RD, 7)}
      ${tag(80, 18, 'ひきてを はなす', null, null, 12.5)}${tag(236, 16, 'ひきてを ひく', null, null, 12.5)}
      ${tag(26, 74, 'ばね', 46, 108)}${tag(72, 54, 'つめ', 85, 114)}
      ${T(80, 212, 'つめが はいる', 12.5, WHITE)}${T(240, 212, 'つめが ぬける', 12.5, WHITE)}
      ${ok(38, 235, 0)}${T(90, 240, 'うごかない', 14, WHITE, 'middle', 700)}${ok(208, 235, 1)}${T(250, 240, 'うごく', 14, WHITE, 'middle', 700)}`);
  }

  // コイル（たて）。1ぽんの せんが つながる わを s がわに
  const coil = (x, y0, y1, p, w, c, s) => { let d = `M${x + s * w} ${y0}`, e = ''; for (let y = y0; y < y1; y += p) { d += `C${f(x + s * w * 0.4)} ${f(y - p * 0.1)} ${f(x - s * w * 0.35)} ${f(y - p * 0.1)} ${f(x - s * w * 0.35)} ${f(y + p * 0.3)}S${f(x + s * w * 0.5)} ${f(y + p * 0.6)} ${f(x + s * w)} ${f(y + p)}`; e += `M${f(x + s * w * 0.8)} ${f(y - 0.5)}L${f(x)} ${f(y - 0.3)}`; } return `<path d="${d}" stroke="${c[1]}" stroke-width="${f(p * 0.36)}" fill="none" stroke-linecap="round"/><path d="${e}" stroke="${c[2]}" stroke-width="${f(p * 0.13)}" fill="none"/>`; };

  // ---------- 3つの しゅるい ----------
  add('zp-types', '320 232', 'ファスナーの はの 3つの しゅるい。きんいろの きんぞくの は、ナイロンの せんを らせんに まいた コイル、1つずつ かたちを つくった プラスチックの は', `
      <rect width="107" height="232" fill="#4f7294"/><path d="M0 0H18V232H0Z" fill="#6487a6"/><path d="M20 0V232M25 0V232M84 0V232M89 0V232" stroke="#e0ac62" stroke-width="1.700" stroke-dasharray="6 4"/>
      <rect x="107" width="106" height="232" fill="#d98f8c"/>${seq(6, i => `<circle cx="${i % 2 ? 122 : 198}" cy="${50 + i * 27}" r="6" fill="#f0c6bd"/>`)}
      <rect x="213" width="107" height="232" fill="#d9ab4a"/><path d="M213 66Q236 74 246 66M213 118Q236 126 246 118M213 170Q236 178 246 170M288 66Q300 74 320 66M288 118Q300 126 320 118M288 170Q300 178 320 170" stroke="#b1842b" stroke-width="3" fill="none"/>
      ${zip('zp-types', 53, 36, 36, 196, 0, 1.3, { L: GD, R: ['#cfa540', '#94712a', '#f4dc92'], tape: '#2f4a64', td: '#223a50' })}
      <path d="M134 36h20v160h-20zM166 36h20v160h-20z" fill="#b8605f"/><path d="M147 36V196M173 36V196" stroke="#f3dbd4" stroke-width="1.400" stroke-dasharray="4 2"/>${coil(157.5, 41, 194, 6.4, 13, BL, -1)}${coil(162.5, 44.2, 192, 6.4, 13, ['', '#b8743a', '#f2c79c'], 1)}
      <path d="M241 36h16v160h-16zM276 36h16v160h-16z" fill="#5b6a72"/>${seq(17, i => { const s = i % 2 ? 1 : -1, y = 43 + i * 9.2, c = s < 0 ? BL : OR, X = v => f(266.5 + s * v); return y > 193 ? '' : `<path d="M${X(20)} ${f(y - 5)}H${X(6)}Q${X(-6)} ${f(y - 6)} ${X(-6)} ${f(y)}T${X(6)} ${f(y + 5)}H${X(20)}Z" fill="${c[1]}"/><path d="M${X(20)} ${f(y - 5)}H${X(6)}Q${X(-6)} ${f(y - 6)} ${X(-5)} ${f(y - 1)}Q${X(0)} ${f(y + 2)} ${X(20)} ${f(y + 2)}Z" fill="${c[0]}"/>`; })}
      ${tag(53, 19, 'きんぞく', null, null, 13)}${tag(160, 19, 'コイル', null, null, 13)}${tag(266, 19, 'プラスチック', null, null, 13)}
      ${tag(53, 214, 'きんいろの は')}${tag(160, 214, 'らせんの せん')}${tag(266, 214, 'かたい は')}`);

  // ---------- 1893年 クラスプ・ロッカー ----------
  const oldBoot = (x, y, k, ex) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M4 0H50Q54 52 60 66Q72 80 94 86Q106 90 105 102H30L27 112H4Q4 60 0 6Z" fill="#7d4f36"/><path d="M4 0H17Q14 60 20 112H4Q4 60 0 6Z" fill="#a0694a"/><path d="M60 66Q72 80 94 86Q106 90 105 102H62Q72 84 60 66Z" fill="#5c3725"/><path d="M4 104H26L23 118H6ZM30 102H105V107H32Z" fill="#3f2b20"/>${ex}</g>`;
  add('zp-judson', '320 222', '1893ねんの ジャドソンの クラスプ・ロッカー。ひだりの テープの かぎを、みぎの テープの わっかに ひっかけて とめる', `
      ${bg(222, '#dcc7a0')}<path d="M190 0H198V222H190ZM240 0H248V222H240ZM290 0H298V222H290Z" fill="#d2ba8f"/><rect y="186" width="320" height="36" fill="#96683f"/><rect y="182" width="320" height="6" fill="#b98a5b"/>
      <path d="M12 182V26Q12 12 26 12H156Q170 12 170 26V182Z" fill="#6f4530"/><path d="M12 182V26Q12 12 26 12H40V182Z" fill="#8d5b40"/><path d="M80 12H108V182H80Z" fill="#45291c"/><path d="M52 12H76V182H52ZM112 12H134V182H112Z" fill="#efe0ae"/><path d="M72 12H76V182H72ZM112 12H116V182H112Z" fill="#cdb97a"/><path d="M57 12V182M129 12V182" stroke="#b79f5c" stroke-width="1.500" stroke-dasharray="4 3"/>
      ${seq(7, i => hook(91, 28 + i * 23, 0.95))}
      ${shadow(252, 184, 48, 5)}${oldBoot(206, 88, 0.82, `<path d="M36 0H46Q50 50 56 66L48 70Q40 50 36 0Z" fill="#efe0ae"/>${seq(7, i => `<path d="M${36 + i * 1.5} ${7 + i * 8.6}h11" stroke="${i % 2 ? '#a8842f' : '#66747b'}" stroke-width="3" stroke-linecap="round"/>`)}`)}
      ${T(246, 33, '1893ねん', 20, '', 'middle', 700)}${tag(246, 56, 'クラスプ・ロッカー')}
      ${tag(28, 60, 'かぎ', 66, 74)}${tag(152, 104, 'わっか', 108, 99)}
      ${T(160, 209, 'かぎを わっかに ひっかける', 14.5, WHITE)}`);

  // ---------- かぎの こまりごと ----------
  add('zp-hooks', '320 226', 'かぎの とめぐの こまりごと。かぎが わっかから ぽんと はずれたり、とがった かぎが ぬのを ひっかけて やぶったり した。1913ねんの スンドバックの とっきょも、まだ かぎを わっかに とおす かたちだった', `
      <rect width="150" height="226" fill="#7f9c8a"/><path d="M0 0H22Q14 110 26 226H0ZM126 0H150V226H132Q122 110 126 0Z" fill="#698674"/><path d="M62 0H90V226H62Z" fill="#fbf4e4"/><path d="M34 0H58V226H34ZM94 0H118V226H94Z" fill="#efe0ae"/><path d="M54 0H58V226H54ZM94 0H98V226H94Z" fill="#cdb97a"/>
      ${[22, 48, 150, 176].map(y => hook(73, y, 0.95)).join('')}${hook(73, 78, 0.95, 0, -16)}<path d="M62 98L73 108L71 115L80 121L78 129L90 146L79 143L69 139L71 131L63 126L65 117Z" fill="#6b4e3c"/><path d="M62 98L73 108L71 115L80 121L78 129L90 146" stroke="#c9b28c" stroke-width="2.5" fill="none"/>${hook(73, 122, 0.95, 0, 24)}
      
      <path d="M76 65l-3 -7M83 64l1 -7M89 68l5 -5" stroke="#f2cf6b" stroke-width="3" stroke-linecap="round"/>${T(132, 74, 'ポン', 14, '#fffdf8', 'middle', 700)}
      <rect x="150" width="170" height="226" fill="#ead9bb"/><rect x="150" y="150" width="170" height="76" fill="#b58a5f"/>${win(268, 66, 42, 58)}
      ${who(222, 204, 2.7, { top: '#fbf4e4', bottom: '#4f4a48', hair: '#8a6a45', arm: `<path d="M-6 -21.500L-10.500 -15M6 -21.500L10.500 -15" stroke="#efe4ce" stroke-width="3.800" stroke-linecap="round"/><circle cx="-11" cy="-13.500" r="1.900" fill="${SK}"/><circle cx="11" cy="-13.500" r="1.900" fill="${SK}"/>` }, `<path d="M-5.800 -23.500L0 -16L5.800 -23.500L7 -12.500H-7Z" fill="#6b5a4c"/><path d="M-2 -23.600H2L1 -21L1.600 -16.500L0 -15L-1.600 -16.500L-1 -21Z" fill="${RD}"/>`)}
      <path d="M150 172H320V184H150Z" fill="#7a5233"/><path d="M150 172H320V176H150Z" fill="#a67648"/><path d="M160 184h12v42h-12zM300 184h12v42h-12z" fill="#6a452a"/>
      <path d="M190 142L262 142L268 174H184Z" fill="#fffdf8"/><path d="M190 142L262 142L262.500 145H189.500Z" fill="#dcd3c0"/>${hook(224, 157, 0.8)}
      <path d="M288 172l3 -18" stroke="#e5b844" stroke-width="3" stroke-linecap="round"/><path d="M276 160h10v12h-10z" fill="#3f5566"/>
      ${T(235, 24, '1913ねん', 17, '', 'middle', 700)}${T(235, 42, 'スンドバックの', 12)}${T(235, 57, 'さいしょの とっきょ', 12)}
      ${tag(74, 208, 'はずれる・やぶれる')}${tag(276, 200, 'まだ かぎ', 240, 157, 13)}`);

  // ---------- 1917年 かぎなし ----------
  add('zp-sundback', '320 240', '1917ねんの スンドバックの とっきょの ファスナー。かぎを なくして、でっぱりと へこみの ある カップの かたちの はを たがいちがいに ならべ、ワイの じの みちの スライダーで かみあわせる', `
      ${bg(240, '#a87b50')}<path d="M0 58H320M0 122H320M0 186H320" stroke="#946a42" stroke-width="2.500"/><path d="M10 4L166 0L172 236L14 240Z" fill="#6c4a2e" opacity=".35"/><path d="M8 0L162 -4L168 232L12 236Z" fill="#c4d4dc"/><path d="M8 0L20 0L24 236L12 236Z" fill="#dfe9ed"/>
      ${ysl('zp-sundback', 88, 112, 1.62, -76, 78)}
      <path d="M182 90H312V166H182Z" fill="#6c4a2e" opacity=".3"/><path d="M178 86H308V162H178Z" fill="#f3e6d0"/>
      ${[[0, BL], [1, OR], [2, BL]].map(([i, c]) => { const y = 146 - i * 18, s = i % 2 ? -1 : 1; return `<g transform="translate(243 ${y}) scale(${s} 1)"><path d="M-46 -8H-14Q0 -22 14 -8H20Q25 0 20 8H14Q0 -6 -14 8H-46Z" fill="${c[0]}"/><path d="M-46 3H-9.500Q0 -5.500 9.500 3H23Q22 6 20 8H14Q0 -6 -14 8H-46Z" fill="${c[1]}"/><path d="M-44 -6H-14Q-6 -13 0 -13" stroke="${c[2]}" stroke-width="2" fill="none"/></g>`; }).join('')}
      
      ${T(243, 34, '1917ねん', 20, WHITE, 'middle', 700)}${tag(243, 56, 'かぎなし', null, null, 14)}
      ${tag(243, 76, 'でっぱりと へこみの', null, null, 11.5)}${tag(243, 174, 'カップの かたちの は', 214, 147, 11.5)}
      ${tag(236, 200, 'ワイの じの みちの', 112, 161)}${tag(236, 220, 'スライダー', null, null)}`);

  // ---------- 戦争で 売れはじめた ----------
  const zigz = (x, y, w, c = '#8f7434') => `<path d="M${x} ${y}h${w}" stroke="#e8d9ae" stroke-width="5"/><path d="M${x} ${y}h${w}" stroke="${c}" stroke-width="3" stroke-dasharray="1.800 1.400"/>`;
  add('zp-ww1', '320 236', 'せんそうで うれはじめた ファスナー。ポケットの ない せいふくの すいへいが つかった ファスナーつきの おかねいれベルトと、1918ねんに かいぐんが 1まんちゃくぶん ちゅうもんした ひこうふく', `
      <rect width="160" height="236" fill="#c6dde5"/><path d="M0 112H160V170H0Z" fill="#6f9fb8"/><path d="M10 128h22M50 138h26M118 124h26M96 148h20" stroke="#a8c9d8" stroke-width="2.500" stroke-linecap="round"/><path d="M0 158H160V236H0Z" fill="#c09a6c"/><path d="M0 178H160M0 206H160" stroke="#a88256" stroke-width="2"/><path d="M0 130H160" stroke="${WHITE}" stroke-width="3"/><path d="M12 130V160M148 130V160" stroke="${WHITE}" stroke-width="4"/>
      ${who(50, 186, 3.2, { top: '#3b5268', bottom: '#3b5268', hair: '#6b4a35' }, `<path d="M-7.200 -23.600H7.200L7 -18.500L0 -17L-7 -18.500Z" fill="#2d4153"/><path d="M-6.200 -19.600L0 -18.200L6.200 -19.600" stroke="${WHITE}" stroke-width=".6" fill="none"/><path d="M-3.500 -24L0 -19L3.500 -24Z" fill="${WHITE}"/><path d="M-1.400 -20H1.400L2 -14H-2Z" fill="#23303c"/><path d="M-8.400 -36.500Q0 -33.500 8.400 -36.500L7.600 -41Q0 -43.500 -7.600 -41Z" fill="${WHITE}"/><path d="M-8.400 -36.500Q0 -33.500 8.400 -36.500L8 -39Q0 -36 -8 -39Z" fill="#d9dfe2"/><path d="M-7.100 -14.800Q0 -13 7.100 -14.800V-11.800Q0 -10 -7.100 -11.800Z" fill="#b0835a"/><path d="M-4.500 -12.700Q0 -11.700 4.500 -12.700" stroke="#f0e2b0" stroke-width="1" stroke-dasharray=".6 .4" fill="none"/>`)}
      <g transform="translate(92 88)"><path d="M2 5H64V33H2Z" fill="#2a2924" opacity=".2"/><path d="M-4 0H62V28H-4Z" fill="#b0835a"/><path d="M-4 0H62V5H-4Z" fill="#cda27a"/><path d="M-4 23H62V28H-4Z" fill="#8a6242"/>${zigz(4, 14, 50)}<path d="M38 9h9v10h-9z" fill="#c3cdd1"/><path d="M45 11.500h13v5h-13z" fill="${RD}"/></g>
      <rect x="160" width="160" height="236" fill="#dbe6df"/><path d="M160 164Q240 156 320 164V236H160Z" fill="#9db28a"/>${cloud(290, 66, 0.7)}
      <path d="M262 98H318V106H262ZM258 138H320V146H258Z" fill="#c9ad74"/><path d="M272 106V138M304 106V138M272 106L304 138" stroke="#8a6a45" stroke-width="2.500"/><path d="M280 112H320V142H290Q278 134 280 112Z" fill="#a98a55"/><path d="M279 96V150" stroke="#6b4a35" stroke-width="4" stroke-linecap="round"/><circle cx="300" cy="160" r="9" fill="#4a4f52"/><circle cx="300" cy="160" r="3.500" fill="#c3cdd1"/>
      ${who(214, 190, 3.2, { top: '#8f8557', bottom: '#8f8557', hair: '#7a5233' }, `<path d="M-5.600 -14.500H5.600V-12Q0 -11 -5.600 -12Z" fill="#8f8557"/><path d="M-8.600 -30Q-10 -41 0 -41T8.600 -30L6.600 -25Q7 -34.500 0 -34.500T-6.600 -25Z" fill="#7a5233"/><path d="M-6.500 -37.800Q-3.500 -40 -.6 -37.600Q3 -40 6.500 -37.800Q6 -34.600 3.400 -34.800T0 -36.200T-3.400 -34.800T-6.500 -37.800Z" fill="#c3dbe3"/><path d="M-5 -24H5L3 -21.500H-3Z" fill="#b8a878"/><path d="M0 -21.500V-9.500" stroke="#efe0ae" stroke-width="1.800"/><path d="M0 -21.500V-9.500" stroke="#6d5a28" stroke-width="1.200" stroke-dasharray=".6 .45"/><path d="M-1.200 -21.500h2.400v2h-2.400z" fill="#c3cdd1"/><path d="M-7 -17.500H7" stroke="#6f6740" stroke-width=".8"/>`)}
      <path d="M160 0V236" stroke="${WHITE}" stroke-width="4"/>
      ${tag(108, 24, 'おかねいれ', null, null)}${tag(108, 45, 'ベルト', 122, 91)}${tag(78, 212, 'すいへいが つかった')}
      ${tag(241, 24, '1918ねん ひこうふく', null, null, 11.5)}${tag(240, 212, '1まんちゃくぶん')}`);

  // ---------- 1923年 ジッパー ----------
  add('zp-goodrich', '320 234', '1923ねん、グッドリッチの ファスナーつきの ゴムの ながぐつ。しめる ときの おとから ジッパーと なづけられた', `
      ${bg(234, '#b9c7cf')}<path d="M0 34H58V150H0ZM256 60H320V150H256Z" fill="#a08a7c"/><path d="M58 58H112V150H58Z" fill="#b59d8c"/>${[[10, 48], [34, 48], [10, 84], [34, 84], [70, 74], [92, 74]].map(([x, y]) => `<rect x="${x}" y="${y}" width="13" height="20" fill="#e8d9a8"/>`).join('')}
      <g transform="translate(250 112)"><path d="M0 22Q0 14 12 14H18L24 0H56L60 14H70V34H0Z" fill="#3f4a50"/><path d="M27 4H39V14H23ZM43 4H53L56 14H43Z" fill="#dbe8ec"/><circle cx="14" cy="36" r="9" fill="#2f3336"/><circle cx="14" cy="36" r="4" fill="#c9ad74"/><circle cx="56" cy="36" r="9" fill="#2f3336"/><circle cx="56" cy="36" r="4" fill="#c9ad74"/></g>
      <path d="M0 150H320V234H0Z" fill="#8a979d"/><path d="M0 150H320V156H0Z" fill="#a9b5ba"/><ellipse cx="124" cy="204" rx="112" ry="13" fill="#b7d3de"/><ellipse cx="270" cy="186" rx="38" ry="6" fill="#b7d3de"/>
      <path d="M66 0H122V40H66Z" fill="#5b5148"/><path d="M66 0H80V40H66Z" fill="#756a5e"/>
      <path d="M56 28Q92 20 132 28L130 118Q132 138 160 146Q198 154 200 176Q202 190 198 200H58Q52 110 56 28Z" fill="#43474a"/><path d="M56 28Q64 25 76 24Q68 110 78 200H58Q52 110 56 28Z" fill="#6b7175"/><path d="M130 118Q132 138 160 146Q198 154 200 176Q202 190 198 200H150Q172 160 134 146Q124 134 130 118Z" fill="#303437"/><path d="M56 194H200V206H56Z" fill="#24272a"/><path d="M168 156Q184 160 190 170" stroke="#8b9296" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M96 26L102 180" stroke="#efe0ae" stroke-width="17"/><path d="M100 76L102.500 180" stroke="#a8842f" stroke-width="10" stroke-dasharray="3 2.200"/><path d="M96.500 27L98 60" stroke="#4a4f52" stroke-width="7"/><path d="M92 27L94 60M101 27L102 60" stroke="#dcb552" stroke-width="4" stroke-dasharray="3 2.200"/>
      ${slider(99, 72, 0.62, 0)}<path d="M96 72L102 71L124 64L125 70L103 79Z" fill="${RD}"/>${hand(120, 67, -14, 0.9, '#7a5a7c', '#5f4562')}
      ${arrow(42, 66, 0, 72, RD, 9)}
      ${T(32, 36, 'ジッ', 22, '#a43d2a', 'middle', 700)}
      ${T(262, 27, '1923ねん', 19, '', 'middle', 700)}${tag(258, 176, 'ゴムの ながぐつ', 184, 176)}${tag(236, 218, 'おとから 「ジッパー」', null, null, 13)}`);

  // ---------- 年表 ----------
  {
    const rows = [
      ['1893', 'かぎと わっか', 'あまり うれない', hook(-1, 0, 0.42)],
      ['1913', 'スンドバックの とっきょ', 'まだ かぎ。ぬのを やぶる', `<path d="M-9 -12H9V12H-9Z" fill="#fffdf8"/><path d="M-6 6h12M-6 9h8" stroke="#b9ad98" stroke-width="1.300"/>${hook(-.5, -3, 0.22)}`],
      ['1917', 'かぎなしの でっぱりと へこみ', 'いまの かたちに', `<path d="M-15 8.500H-4Q0 3 4 8.500H8V14H4Q0 9 -4 14H-13ZM-15 -4H-4Q0 -9 4 -4H8V2H4Q0 -3 -4 2H-15Z" fill="${BL[0]}"/><path d="M15 2.500H4Q0 -2.500 -4 2.500H-8V8H-4Q0 3 4 8H15ZM13 -10H4Q0 -15 -4 -10H-8V-4.500H-4Q0 -9.500 4 -4.500H15Z" fill="${OR[0]}"/>`],
      ['1918', 'ひこうふくに', 'せんそうで うれはじめる', `<path d="M-5 -13H5L13 -4L9 0L6 -3V14H1L0 4L-1 14H-6V-3L-9 0L-13 -4Z" fill="#8f8557"/><path d="M0 -12V3" stroke="#f0e2b0" stroke-width="2" stroke-dasharray="1.200 .8"/>`],
      ['1923', '「ジッパー」と いう なまえ', 'ゴムの ながぐつ', `<path d="M-9 -13H2V1Q3 5 9 6Q13 8 12 12H-9Z" fill="#43474a"/><path d="M-3 -12V7" stroke="#e8c970" stroke-width="2.200" stroke-dasharray="1.200 .8"/><path d="M-5 -8h4v5h-4z" fill="${RD}"/>`],
      ['1930', 'ズボンの まえあきに', 'ボタンの かわり', `<path d="M-9 -12H9L11 14H2L0 -1L-2 14H-11Z" fill="#6b5a4c"/><path d="M-9 -12H9V-9H-9Z" fill="#4d3f34"/><path d="M0 -9V0" stroke="#e8c970" stroke-width="2.400" stroke-dasharray="1.200 .8"/>`],
      ['1934', 'にほんで サンエスしょうかい', 'のちの ワイケイケイ', `<path d="M-13 -4L0 -12L13 -4V-2H-13Z" fill="#5f6d75"/><path d="M-11 -2H11V12H-11Z" fill="#c9a27c"/><path d="M-8 2H-1V12H-8ZM2 2H8V8H2Z" fill="#fbf1d9"/><path d="M-11 -2H11V0H-11Z" fill="#7a5233"/>`]];
    add('zp-timeline', '320 327', 'ファスナーの ねんぴょう。1893ねん かぎと わっかの クラスプ・ロッカー、1913ねん スンドバックの とっきょ まだ かぎ、1917ねん かぎなしの でっぱりと へこみ、1918ねん ひこうふく、1923ねん ジッパーと いう なまえ、1930ねんだい ズボンの まえあきに、1934ねん にほんで サンエスしょうかい', `
      ${bg(327, '#cfdcd9')}${seq(7, i => i % 2 ? '' : `<rect y="${5 + i * 46}" width="320" height="46" fill="#dfe8e2"/>`)}
      <path d="M77 0H109V330H77Z" fill="#efe0ae"/><path d="M90 0V330" stroke="${BL[0]}" stroke-width="10" stroke-dasharray="3 3"/><path d="M96 3V330" stroke="${OR[0]}" stroke-width="10" stroke-dasharray="3 3"/>
      ${rows.map(([y, a, b, ic], i) => { const Y0 = 28 + i * 46; return `<circle cx="93" cy="${Y0}" r="20.500" fill="${i === 2 ? RD : '#8c9aa1'}"/><circle cx="93" cy="${Y0}" r="18" fill="#f7ead4"/><g transform="translate(93 ${Y0})">${ic}</g>${lb((i === 5 ? T(38, Y0 - 1, y, 17, '', 'middle', 700) + T(38, Y0 + 14, 'ねんだい', 12) : T(38, Y0 + 6, y, 17, '', 'middle', 700)) + T(121, Y0 - 2, a, 13.5, '', 'start', 700) + T(121, Y0 + 15, b, 12, '#5a554b', 'start'))}`; }).join('')}`);
  }

  // ---------- みてみよう ----------
  add('zp-look', '320 262', 'こどもが おとなと いっしょに、うわぎの ファスナーを ゆっくり うごかして みて いる。まるい ルーペの なかに、スライダーの うえの 2つの くちと したの 1つの くちが みえる。かおや ゆびを はさまないように という ちゅうい', `
      ${room(262, 170, '#efdcc6', '#c69c70')}<path d="M10 44H44V92H10Z" fill="#c9a27c"/><path d="M13 47H41V89H13Z" fill="#dcebee"/><path d="M13 89Q24 66 41 80V89Z" fill="#7bb596"/>
      ${who(54, 198, 3.3, { top: '#d9ab4a', bottom: '#5a6f80', long: true, hair: '#5a4334', arm: `<path d="M-6 -21.500L-9 -13" stroke="#c4972c" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9.200" cy="-11.500" r="1.800" fill="${SK}"/>` })}
      ${who(110, 206, 2.55, { top: '#5f9f7f', bottom: '#4f6f8c', hair: '#6b4a35', arm: `<path d="M-6 -21L-8.500 -15L-3.500 -13.500M6 -21L9 -16L3.500 -16.500" stroke="#46806a" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` }, `<path d="M-3 -24.300L0 -18L3 -24.300Z" fill="#fbf4e4"/><path d="M-3.200 -24L0 -17.500M3.200 -24L0 -17.500" stroke="#efe0ae" stroke-width="1.400"/><path d="M0 -17.500V-12" stroke="#efe0ae" stroke-width="2.200"/><path d="M0 -17.500V-12" stroke="#a8842f" stroke-width="1.200" stroke-dasharray=".7 .5"/><path d="M-1.500 -18.500H1.500L1 -15.500H-1Z" fill="#8c9aa1"/><circle cx="-2.200" cy="-13" r="1.900" fill="${SK}"/><circle cx="2.400" cy="-16" r="1.900" fill="${SK}"/>`)}
      <path d="M72 134Q88 148 101 158" stroke="#d9ab4a" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="102" cy="160" r="5.500" fill="${SK}"/>
      <path d="M112 162L178 74L196 168Z" fill="${WHITE}" opacity=".45"/>
      <path d="M284 158L306 184" stroke="#8a5a3c" stroke-width="13" stroke-linecap="round"/><path d="M282 158L303 183" stroke="#b0835a" stroke-width="5" stroke-linecap="round"/>
      <clipPath id="zp-look-c"><circle cx="236" cy="112" r="66"/></clipPath><circle cx="236" cy="112" r="72" fill="#5f6d75"/><circle cx="236" cy="112" r="66" fill="#8fbfa5"/><g clip-path="url(#zp-look-c)">${ysl('zp-look', 236, 112, 1.2)}</g><path d="M178 82A66 66 0 0 1 204 54" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/>
      ${tag(236, 20, 'うえは くちが 2つ', 213, 74)}<g class="lb"><path d="M236 20L259 74" stroke="${INK}" stroke-width="1.300"/><circle cx="259" cy="74" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tag(236, 20, 'うえは くちが 2つ')}
      ${tag(226, 198, 'したは 1つ', 236, 156)}
      <path d="M0 214H320V262H0Z" fill="#a87b50"/>${T(160, 234, 'おとなと いっしょに ゆっくり', 14, WHITE, 'middle', 700)}${T(160, 253, 'あご・ゆび・かみのけを はさまない', 13, WHITE)}`);
  // ========== つくりかた ==========
  const fac = (h, y, w = '#cbd6d2', fl = '#9aa39d', wl = '#b7c5c0') => `${bg(h, w)}<path d="M0 22H320" stroke="${wl}" stroke-width="5"/><rect y="${y}" width="320" height="${h - y}" fill="${fl}"/><rect y="${y - 3}" width="320" height="4" fill="${wl}"/>`;
  const roller = (x, y, r, a) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#7f8f96"/><circle cx="${x}" cy="${y}" r="${r - 3}" fill="#b9c4c9"/><path d="M${x} ${y - r + 3}A${r - 3} ${r - 3} 0 0 0 ${x - r + 3} ${y}L${x} ${y}Z" fill="#e8eef0"/><circle cx="${x}" cy="${y}" r="5" fill="#5f6d75"/>${a ? `<path d="M${x - 9} ${y - 4}A10 10 0 0 1 ${x + 9} ${y - 4}" stroke="${RD}" stroke-width="2.400" fill="none"/><path d="M${x + 12} ${y - 9}L${x + 11} ${y}L${x + 4} ${y - 4}Z" fill="${RD}"/>` : `<path d="M${x - 9} ${y + 4}A10 10 0 0 0 ${x + 9} ${y + 4}" stroke="${RD}" stroke-width="2.400" fill="none"/><path d="M${x + 12} ${y + 9}L${x + 11} ${y}L${x + 4} ${y + 4}Z" fill="${RD}"/>`}`;

  // ---------- ローラー ----------
  add('zpm-roll', '320 236', 'ながい きんぞくの せんを いくつもの ローラーに とおして、だんめんが ワイの じの かたちに なるまで のばす', `
      ${fac(236, 196)}
      ${[88, 164, 240].map(x => `<path d="M${x - 32} 84H${x + 32}V198H${x - 32}Z" fill="#4f7f7a"/><path d="M${x - 32} 84H${x - 24}V198H${x - 32}Z" fill="#74a39c"/><path d="M${x + 24} 84H${x + 32}V198H${x + 24}Z" fill="#3b635f"/><path d="M${x - 36} 78H${x + 36}V88H${x - 36}Z" fill="#6b9791"/><path d="M${x - 38} 194H${x + 38}V204H${x - 38}Z" fill="#3b635f"/>`).join('')}
      <path d="M0 131H88V147H0Z" fill="${GD[0]}"/><path d="M0 131H88V135H0Z" fill="${GD[2]}"/><path d="M0 143H88V147H0Z" fill="${GD[1]}"/><path d="M88 132.500H164V145.500H88Z" fill="${GD[0]}"/><path d="M88 132.500H164V136H88Z" fill="${GD[2]}"/><path d="M88 142H164V145.500H88Z" fill="${GD[1]}"/><path d="M164 134H320V144H164Z" fill="${GD[0]}"/><path d="M164 134H320V136.500H164Z" fill="${GD[2]}"/><path d="M164 138.500H320V144H164Z" fill="${GD[1]}"/>
      ${[88, 164, 240].map((x, i) => roller(x, 111 + i * 1.4, 21, 0) + roller(x, 167 - i * 1.4, 21, 1)).join('')}
      <path d="M20 66V128M126 70V130M202 70V132M298 70V131" stroke="#6b5a4c" stroke-width="1.300" stroke-dasharray="3 2.500"/>
      <circle cx="20" cy="54" r="12" fill="${GD[0]}"/><circle cx="16" cy="50" r="5" fill="${GD[2]}"/>
      <path d="M113 45Q126 52 139 45L133 62Q126 70 119 62Z" fill="${GD[0]}"/><path d="M189 41L202 53L215 41L207 58V65Q202 69 197 65V58Z" fill="${GD[0]}"/>${YF(298, 54, 0.42, 0)}
      ${tag(45, 20, 'まるい せん')}${tag(281, 20, 'ワイの じ')}${next(68, 54, '#8a6449')}${next(162, 54, '#8a6449')}${next(248, 54, '#8a6449')}
      ${T(140, 224, 'ローラーで すこしずつ', 14)}<path d="M228 218H286" stroke="${RD}" stroke-width="5" stroke-linecap="round"/>${next(286, 218, RD)}`);

  // ---------- きる ----------
  add('zpm-cut', '320 232', 'ワイの じの せんを、うえと したの はで、きまった あつさに 1つずつ きる。とっきょの れいでは あつさ 0.75ミリ', `
      ${fac(232, 188, '#d9d0c0', '#9c8f7e', '#c4b9a6')}
      <path d="M0 150H156V190H0Z" fill="#5b7c8c"/><path d="M0 150H156V157H0Z" fill="#86a5b3"/>
      ${Y(134, 112, 1.15, 138)}
      <path d="M104 149H164V192H104Z" fill="#7f8f96"/><path d="M104 149H164V155H104Z" fill="#c3cdd1"/><path d="M152 155H164V192H152Z" fill="#66747b"/>
      ${Y(180, 124, 1.15, 5)}
      <path d="M140 0H216V22H140Z" fill="#a84c39"/><path d="M140 0H216V8H140Z" fill="${RD}"/><path d="M152 22H206V78H152Z" fill="#aab6bb"/><path d="M152 22H164V78H152Z" fill="#dfe6e8"/><path d="M194 22H206V78H194Z" fill="#7f8f96"/><path d="M152 74H206V79H152Z" fill="#5f6d75"/>
      ${arrow(228, 76, 180, 36, RD, 8)}
      <path d="M168 192L320 178V232H168Z" fill="#8a7c6b"/>
      <g transform="translate(262 146)">${Y(4, 0, 1.15, 7)}</g><path d="M248.700 184V200M256.800 187V200" stroke="${INK}" stroke-width="1.300"/><path d="M236 195H249M270 195H257" stroke="${RD}" stroke-width="2"/><path d="M243 191l5 4l-5 4zM262 191l-5 4l5 4z" fill="${RD}"/>
      ${tag(60, 38, 'ワイの じの せん', 48, 74)}${tag(272, 26, 'うえの は', 200, 31)}${T(274, 54, '（パンチ）', 12)}
      ${tag(64, 208, 'したの は', 122, 172)}${tag(248, 214, '0.75ミリ', null, null, 14)}`);

  // ---------- おす ----------
  add('zpm-press', '320 226', 'きった はの あたまを うえから おして、やまの かたちの でっぱりを つける。うらは へこむ', `
      <rect width="164" height="226" fill="#c6d6da"/><rect x="164" width="156" height="226" fill="#eedcc0"/>
      <path d="M0 146L30 118H164V226H0Z" fill="#6f8790"/><path d="M0 146L30 118H164V146Z" fill="#a9b9be"/><path d="M0 146H164V152H0Z" fill="#566b73"/>
      <g transform="translate(76 136) scale(1.25 .62) rotate(-90)"><path d="${YP}" fill="${GD[1]}" transform="translate(-7 0)"/><path d="${YP}" fill="${GD[0]}"/><path d="M-14 -30L-4 0V6" stroke="${GD[2]}" stroke-width="2.500" fill="none"/><ellipse cy="20" rx="6.500" ry="8.500" fill="${GD[1]}"/></g>
      <path d="M78 0H124V46H78Z" fill="#a84c39"/><path d="M78 0H92V46H78Z" fill="${RD}"/><path d="M86 46H116V88L108 98V112Q101 120 94 112V98L86 88Z" fill="#aab6bb"/><path d="M86 46H94V112Q94 113 95 113.500V98L86 88Z" fill="#e8eef0"/><path d="M108 46H116V88L108 98Z" fill="#7f8f96"/>
      ${arrow(138, 96, 180, 38, RD, 8)}
      ${T(39, 30, 'あたまを', 13.5)}${T(39, 49, 'うえから', 13.5)}${T(39, 68, 'おす', 13.5)}<circle cx="101" cy="136" r="17" fill="none" stroke="${RD}" stroke-width="2.600" stroke-dasharray="5 3.500"/>${T(82, 190, 'まるの ところを おす', 13, WHITE)}
      <path d="M164 156H320V226H164Z" fill="#a9825a"/><path d="M164 152H320V158H164Z" fill="#c9a27c"/>
      <path d="M176 104H222Q230 104 234 92Q242 72 250 92Q254 104 262 104H308V122H266Q256 122 250 108Q242 92 234 108Q228 122 218 122H176Z" fill="${GD[0]}"/><path d="M176 104H222Q230 104 234 92Q242 72 250 92Q254 104 262 104H308V108H260Q250 107 247 95Q242 82 237 95Q234 107 224 108H176Z" fill="${GD[2]}"/><path d="M176 118H219Q228 118 233 106Q242 86 251 106Q256 118 265 118H308V122H266Q256 122 250 108Q242 92 234 108Q228 122 218 122H176Z" fill="${GD[1]}"/>
      ${tag(242, 50, 'でっぱり', 242, 83, 13)}${tag(242, 142, 'うらは へこむ', 242, 104, 13)}${T(242, 190, 'よこから みた ところ', 13, WHITE)}
      <path d="M164 0V226" stroke="${WHITE}" stroke-width="4"/>`);

  // ---------- はさむ ----------
  {
    const st = (x, on) => { const L = on ? 'M-15 -40Q-23 -34 -19 -14L-9 8V30Q0 36 9 30V8L19 -14Q23 -34 15 -40L6 -30Q12 -14 0 -8Q-12 -14 -6 -30Z' : 'M-30 -38L-17 -40L0 -8L17 -40L30 -38L10 8V30Q0 36 -10 30V8Z', d = on ? 0 : 14; return `<g transform="translate(${x} 128)"><path d="M-4 -128H4V-30H-4Z" fill="#e8d6a0"/><path d="M1 -128H4V-30H1Z" fill="#c9b375"/><path d="${L}" fill="${GD[0]}"/><path d="${on ? 'M-15 -40Q-23 -34 -19 -14L-9 8V30' : 'M-28 -37L-9 8V30'}" stroke="${GD[2]}" stroke-width="3" fill="none"/><circle cy="-21" r="11" fill="#efe0ae"/><path d="M-6 -13A10 10 0 0 0 10 -24" stroke="#c9b375" stroke-width="4" fill="none"/><path d="M-80 -42H${-38 - d + 14}V-6H-80Z" fill="#7f8f96"/><path d="M-80 -42H${-24 - d}V-35H-80Z" fill="#c3cdd1"/><path d="M80 -42H${24 + d}V-6H80Z" fill="#7f8f96"/><path d="M80 -42H${24 + d}V-35H80Z" fill="#c3cdd1"/></g>`; };
    add('zpm-clinch', '320 230', 'はの 2ほんの あしで テープの ふちの ふとい ところを はさみ、よこから おして かしめて とめる', `
      <rect width="160" height="230" fill="#d5dfd2"/><rect x="160" width="160" height="230" fill="#c7d8de"/><path d="M0 166H320V230H0Z" fill="#66808a"/><path d="M0 162H320V169H0Z" fill="#93a9b1"/>
      ${st(80, 0)}${st(240, 1)}<path d="M64 162h32v8h-32zM224 162h32v8h-32z" fill="#4d626b"/>
      <path d="M182 101H198M298 101H282" stroke="${RD}" stroke-width="6" stroke-linecap="round"/><path d="M196 93L207 101L196 109ZM284 93L273 101L284 109Z" fill="${RD}"/><path d="M160 0V230" stroke="${WHITE}" stroke-width="4"/>
      ${tag(34, 34, 'テープ', 78, 48)}${tag(123, 66, 'あし', 97, 93)}
      ${T(80, 195, 'テープの しんを', 13.5, WHITE)}${T(80, 214, 'はさむ', 13.5, WHITE)}${T(240, 195, 'よこから おして', 13.5, WHITE)}${T(240, 214, 'とめる', 13.5, WHITE)}`);
  }

  // ---------- われめ ----------
  {
    const st = (x, two) => `<g transform="translate(${x} 0)"><path d="M10 34H110V80H10ZM10 140H110V186H10Z" fill="#7f8f96"/><path d="M10 34H110V48H10ZM10 140H110V145H10Z" fill="#dfe6e8"/><path d="M10 74H110V80H10Z" fill="#5f6d75"/>
      ${two ? `<g transform="translate(60 110) scale(1.45) rotate(-90)"><path d="M-20 -32H-6L0 -12L6 -32H20L8 4V14L4 11L1 16L-3 11L-8 15V4Z" fill="${GD[0]}"/><path d="M-8 20L-4 16L0 21L4 16L8 19V33Q8 37 4 37H-4Q-8 37 -8 33Z" fill="${GD[0]}"/><path d="M6 -28L-1 -4" stroke="none"/></g><path d="M22 84L46 98M24 136L46 122M48 97L74 100M48 123L74 120" stroke="${RD}" stroke-width="4" stroke-linecap="round"/><path d="M82 98l3 6l-6 5l6 5l-3 7" stroke="${RD}" stroke-width="3.500" fill="none" stroke-linejoin="round"/>` : `<g transform="translate(60 110) scale(1.45) rotate(-90)"><path d="${YP}" fill="${GD[0]}"/><path d="M17 -29L6 3V28" stroke="${GD[2]}" stroke-width="2.400" fill="none"/></g><path d="M22 82L27 90L33 88L37 96M22 138L27 130L33 132L37 124" stroke="${RD}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}</g>`;
    add('zpm-shear', '320 246', 'せんを きる とき、われめは あしの あたりから、うえの はの がわと したの はの がわの りょうほうから はじまり、さいごに あたまが ちぎれる', `
      ${bg(246, '#53676f')}<circle cx="78" cy="110" r="79" fill="#3f5058"/><circle cx="242" cy="110" r="79" fill="#3f5058"/><clipPath id="zpm-shear-a"><circle cx="78" cy="110" r="74"/></clipPath><clipPath id="zpm-shear-b"><circle cx="242" cy="110" r="74"/></clipPath>
      <circle cx="78" cy="110" r="74" fill="#d8e4e2"/><circle cx="242" cy="110" r="74" fill="#d8e4e2"/>
      <g clip-path="url(#zpm-shear-a)">${st(18, 0)}</g><g clip-path="url(#zpm-shear-b)">${st(182, 1)}</g>
      <circle cx="160" cy="110" r="11" fill="${WHITE}"/>${next(157.5, 110)}
      ${arrow(118, 75, 180, 12, RD, 6)}${arrow(118, 146, 0, 12, RD, 6)}
      ${tag(78, 18, 'うえの は', 78, 60)}${tag(78, 178, 'したの は', 78, 154)}
      ${T(80, 212, 'あしから われはじめる', 12.5, WHITE)}${T(80, 232, 'りょうほうの はから', 12.5, WHITE)}${tag(268, 160, 'あたま', 278, 116)}${T(242, 212, 'さいごに', 12.5, WHITE)}${T(242, 232, 'あたまが ちぎれる', 12.5, WHITE)}`);
  }

  // ---------- いたから うちぬく ----------
  add('zpm-flat', '320 226', 'たいらな きんぞくの いたから、はの かたちを うちぬく ほうほうも ある。スンドバックの 1916ねんの きかいも いたから うちぬいた', `
      ${bg(226, '#b99c84')}<path d="M0 24H320M0 50H320M0 76H320M40 0V24M120 0V24M200 0V24M280 0V24M80 24V50M240 24V50M40 50V76M280 50V76" stroke="#a5866e" stroke-width="2"/><rect y="176" width="320" height="50" fill="#6b4f3a"/>
      <path d="M0 146H320V182H0Z" fill="#3f5a52"/><path d="M0 146H320V152H0Z" fill="#6b8d82"/><path d="M16 182h16v26h-16zM288 182h16v26h-16z" fill="#33493f"/>
      <path d="M0 146L24 104H320V146Z" fill="${GD[0]}"/><path d="M24 104H320V107H22Z" fill="${GD[2]}"/><path d="M0 146H320V150H0Z" fill="${GD[1]}"/>
      ${[172, 216, 260].map(x => YF(x, 125, 0.56, -90, '#4d3f2c')).join('')}${YF(304, 125, 0.56, -90, '#4d3f2c')}
      <path d="M60 40Q60 20 80 20H168Q188 20 188 40V62H60Z" fill="#33493f"/><path d="M60 40Q60 20 80 20H92Q74 40 74 62H60Z" fill="#6b8d82"/><path d="M62 62H78V104H62ZM170 62H186V104H170Z" fill="#33493f"/><circle cx="124" cy="41" r="15" fill="#c3cdd1"/><circle cx="124" cy="41" r="6" fill="#5f6d75"/>
      <path d="M108 60H140V92H108Z" fill="#aab6bb"/><path d="M108 60H117V92H108Z" fill="#e8eef0"/><path d="M106 92H142V100H106Z" fill="#7f8f96"/>${YF(124, 114, 0.56, -90, '#a88635')}
      ${arrow(154, 100, 180, 28, RD, 7)}<path d="M20 126H42" stroke="${RD}" stroke-width="5" stroke-linecap="round"/>${next(42, 126, RD)}
      ${shadow(226, 178, 20, 3)}${Y(200, 166, 0.5, 4)}${Y(232, 168, 0.5, 4)}${Y(262, 166, 0.5, 4)}<path d="M180 170H280L276 186H184Z" fill="#a67648"/><path d="M180 170H280L279 174H181Z" fill="#cda27a"/>
      ${tag(246, 28, '1916ねん', null, null, 14)}${tag(247, 52, 'スンドバックの きかい', null, null, 11.5)}
      ${T(160, 209, 'たいらな いたから うちぬく', 14.5, WHITE)}`);

  // ---------- のこり ----------
  {
    const bin = (x, ex) => `<g transform="translate(${x} 0)"><path d="M-27 150H27L22 192H-22Z" fill="#4f7f9a"/><path d="M-27 150H-14L-11 192H-22Z" fill="#7ea6bd"/>${ex}<path d="M-30 146H30V153H-30Z" fill="#3f677f"/></g>`;
    add('zpm-scrap', '320 238', 'いたから うちぬくと、はの まわりの いたが のこって すてる。ワイの じの せんを わぎりに すれば、すてる ところが ない', `
      <rect width="160" height="238" fill="#e9cfc0"/><rect x="160" width="160" height="238" fill="#cfe0d3"/><path d="M0 188H160V238H0Z" fill="#b08d72"/><path d="M160 188H320V238H160Z" fill="#8fae9e"/>
      <path d="M10 22H150V72H10Z" fill="${GD[0]}"/><path d="M10 22H150V26H10Z" fill="${GD[2]}"/><path d="M10 72H150V77H10Z" fill="${GD[1]}"/>${[32, 66, 100, 134].map(x => YF(x - 4, 48, 0.44, -90, '#e9cfc0')).join('')}
      ${arrow(112, 122, 180, 24, '#8a6449', 7)}${bin(112, `<path d="M-24 150L-16 128L-8 134L-2 122L8 130L14 124L25 150Z" fill="${GD[0]}"/><path d="M-16 128L-8 134L-12 150H-24ZM8 130L14 124L25 150H12Z" fill="${GD[1]}"/><path d="M-4 134l6 8M4 132l-7 11" stroke="${GD[2]}" stroke-width="3"/>`)}
      ${Y(26, 124, 0.5, 4)}${Y(52, 130, 0.5, 4)}${Y(30, 170, 0.5, 4)}${Y(60, 172, 0.5, 4)}
      ${Y(238, 62, 0.95, 54)}${Y(270, 66, 0.95, 4)}${Y(188, 128, 0.5, 4)}${Y(214, 134, 0.5, 4)}${Y(192, 172, 0.5, 4)}${Y(222, 172, 0.5, 4)}${bin(276, '')}
      <path d="M160 0V238" stroke="${WHITE}" stroke-width="4"/>
      ${tag(114, 94, 'のこり', 116, 62)}${ok(24, 214, 0)}${T(92, 219, 'のこりが でる', 14, WHITE, 'middle', 700)}${ok(178, 214, 1)}${T(252, 219, 'すてる ところが ない', 12, INK, 'middle', 700)}`);
  }

  // ---------- S-L きかい ----------
  add('zpm-sl', '320 236', 'スンドバックの エス・エルきかい（くずの でない きかい）。ワイの じの はりがねから はを きりだして くぼみを うつ。さいしょの 1ねんで 1にちに すうひゃくフィート つくった', `
      ${bg(236, '#d9c3a4')}<path d="M0 30H320" stroke="#7a5a40" stroke-width="7"/><rect y="186" width="320" height="50" fill="#7d5c42"/><path d="M0 204H320" stroke="#6b4c35" stroke-width="2"/>${win(246, 44, 60, 50)}
      <path d="M162 30V88M190 30V88" stroke="#8a5a3c" stroke-width="5"/><circle cx="176" cy="30" r="15" fill="#6b4c35"/>
      <path d="M14 184L36 132L58 184" stroke="#5f6d75" stroke-width="6" fill="none"/><circle cx="36" cy="132" r="31" fill="${GD[1]}"/><circle cx="36" cy="132" r="27" fill="none" stroke="${GD[0]}" stroke-width="4"/><circle cx="36" cy="132" r="20" fill="none" stroke="${GD[2]}" stroke-width="3"/><circle cx="36" cy="132" r="12" fill="#8a5a3c"/><circle cx="36" cy="132" r="4" fill="#c3cdd1"/>
      <path d="M36 101L100 118" stroke="${GD[0]}" stroke-width="5"/><path d="M36 99.500L100 116.500" stroke="${GD[2]}" stroke-width="1.500"/>
      <path d="M100 104Q100 92 112 92H146L152 82H198Q206 82 206 92V166H100Z" fill="#46655c"/><path d="M100 104Q100 92 112 92H122Q112 104 112 166H100Z" fill="#74978c"/><path d="M92 166H216V176H92Z" fill="#6b8d82"/><path d="M100 176h14v24h-14zM194 176h14v24h-14z" fill="#33493f"/>
      <circle cx="176" cy="94" r="25" fill="#2f423b"/><circle cx="176" cy="94" r="19" fill="#46655c"/><path d="M176 75V113M157 94H195M162.500 80.500L189.500 107.500M189.500 80.500L162.500 107.500" stroke="#2f423b" stroke-width="4"/><circle cx="176" cy="94" r="6" fill="#c3cdd1"/>
      <path d="M112 124H150V160H112Z" fill="#2f423b"/><path d="M126 120H138V138H126Z" fill="#c3cdd1"/><path d="M120 148H144V156H120Z" fill="#7f8f96"/>${Y(132, 147, 0.22, 4)}
      <path d="M206 136H232Q246 136 246 150V172" stroke="#efe0ae" stroke-width="15" fill="none"/><path d="M206 136H232Q246 136 246 150V172" stroke="${GD[1]}" stroke-width="6" stroke-dasharray="2.500 2" fill="none"/>
      <path d="M222 168H278L272 204H228Z" fill="#b0835a"/><path d="M220 164H280V172H220Z" fill="#cda27a"/><path d="M228 164Q236 150 250 158T272 164Z" fill="#efe0ae"/><path d="M231 162Q240 154 252 161T268 163" stroke="${GD[1]}" stroke-width="4" stroke-dasharray="2 1.600" fill="none"/>
      ${who(295, 200, 2, { top: '#fbf4e4', bottom: '#5a6f80', hair: '#5a4334' }, `<path d="M-4 -23.500L-4.500 -12.500H4.500L4 -23.500H2.500L2 -19.500H-2L-2.500 -23.500Z" fill="#5a6f80"/><path d="M-8.800 -35Q-9 -42 0 -42T8.800 -35L11 -33.500Q0 -36 -8.800 -34Z" fill="#7a6a58"/>`)}
      ${tag(94, 58, 'エス・エル（くずが でない）', 112, 98, 11.5)}${tag(48, 176, 'はりがね', 58, 107)}${tag(140, 198, 'は', 132, 146, 13)}
      ${T(192, 227, '1にち すうひゃくフィート', 13.5, WHITE)}`);

  // ---------- コイル ----------
  {
    const hx = (x0, n, p, r, y) => { let a = '', b = ''; for (let i = 0; i < n; i++) { const x = x0 + i * p; a += `M${f(x)} ${y + r}C${f(x - p * 0.1)} ${y + r * 0.4} ${f(x + p * 0.1)} ${y - r * 0.7} ${f(x + p * 0.5)} ${y - r}`; if (i < n - 1) b += `M${f(x + p * 0.5)} ${y - r}C${f(x + p * 0.95)} ${y - r * 0.7} ${f(x + p * 1.15)} ${y + r * 0.4} ${f(x + p)} ${y + r}`; } return [a, b]; };
    const [a, b] = hx(136, 14, 13, 21, 116);
    add('zpm-coil', '320 218', 'コイルファスナーは、じゅしの せんを らせんに まいて はに する。1つずつ きりわけない', `
      ${fac(218, 172, '#e2d6e0', '#a596a6', '#cdbccb')}<path d="M0 160H320V178H0Z" fill="#6f6480"/><path d="M0 160H320V165H0Z" fill="#988cab"/>
      <path d="M24 162L46 108L68 162" stroke="#5f6d75" stroke-width="7" fill="none"/><circle cx="46" cy="106" r="42" fill="#8a7a69"/><circle cx="46" cy="106" r="37" fill="${BL[0]}"/><circle cx="46" cy="106" r="31" fill="none" stroke="${BL[2]}" stroke-width="2.500"/><circle cx="46" cy="106" r="25" fill="none" stroke="${BL[1]}" stroke-width="2.500"/><circle cx="46" cy="106" r="19" fill="none" stroke="${BL[2]}" stroke-width="2.500"/><circle cx="46" cy="106" r="13" fill="#c9b69b"/><circle cx="46" cy="106" r="4" fill="#5f6d75"/>
      <path d="M56 142L136 137" stroke="${BL[0]}" stroke-width="5"/><path d="M56 140.500L136 135.500" stroke="${BL[2]}" stroke-width="1.500"/>
      <path d="${b}" stroke="${BL[1]}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M108 108H314V124H108Z" fill="#aab6bb"/><path d="M108 108H314V113H108Z" fill="#e8eef0"/><path d="M96 92H122V140H96Z" fill="#7f8f96"/><path d="M96 92H103V140H96Z" fill="#c3cdd1"/><path d="M100 140H118V162H100Z" fill="#5f6d75"/><path d="M298 124h10v38h-10z" fill="#5f6d75"/>
      <path d="${a}" stroke="${BL[0]}" stroke-width="5.500" fill="none" stroke-linecap="round"/><path d="${a}" stroke="${BL[2]}" stroke-width="1.500" fill="none" transform="translate(-1 -1)"/>
      <path d="M92 76A26 11 0 0 1 134 72" stroke="${RD}" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M130 63L143 74L128 80Z" fill="${RD}"/>
      ${tag(50, 34, 'じゅしの せん', 48, 72)}${tag(212, 44, 'らせんに まく', 214, 95, 14)}${T(204, 202, '1ぽんで つながる', 15, INK, 'middle', 700)}`);
  }

  // ---------- かたに いれる ----------
  add('zpm-inject', '320 240', 'ビスロンは、とかした じゅしを テープの ふちに いれて、かたの なかで はの かたちに かためる', `
      ${fac(240, 190, '#d3dce4', '#98a5ae', '#bcc8d1')}
      <path d="M118 14H190V58L164 84H144L118 58Z" fill="#7f8f96"/><path d="M118 14H130V58L148 84H144L118 58Z" fill="#c3cdd1"/><path d="M130 24H178V56L160 74H148L130 56Z" fill="${OR[0]}"/><path d="M130 24H178V30H130Z" fill="${OR[2]}"/><path d="M112 34H118V50H112ZM190 34H196V50H190Z" fill="${RD}"/>
      <path d="M26 92H282V188H26Z" fill="#8fa3b0"/><path d="M26 92H282V99H26Z" fill="#c9d6dd"/><path d="M26 92H36V188H26Z" fill="#b3c3cc"/><path d="M272 99H282V188H272Z" fill="#6f8592"/>
      <path d="M149 74H159V104H258V112H50V104H149Z" fill="${OR[0]}"/><path d="M149 74H152V107H50V104H149Z" fill="${OR[2]}"/>
      ${seq(7, i => { const x = 56 + i * 32.6; return `<path d="M${f(x)} 110H${f(x + 5)}V120H${f(x)}Z" fill="${OR[0]}"/><path d="M${f(x - 7)} 158V138Q${f(x - 12)} 130 ${f(x - 8)} 122Q${f(x + 2.500)} 113 ${f(x + 13)} 122Q${f(x + 17)} 130 ${f(x + 12)} 138V158Z" fill="${OR[0]}"/><path d="M${f(x + 5)} 158V138L${f(x + 9)} 120Q${f(x + 17)} 126 ${f(x + 12)} 138V158Z" fill="${OR[1]}"/><path d="M${f(x - 5)} 124Q${f(x)} 119 ${f(x + 5)} 119" stroke="${OR[2]}" stroke-width="2.200" stroke-linecap="round" fill="none"/>`; })}
      <path d="M0 154H320V184H0Z" fill="#efe0ae"/><path d="M0 150H320V158H0Z" fill="#d6c386"/><path d="M0 172H320" stroke="#c9b375" stroke-width="1.600" stroke-dasharray="5 4"/>
      ${seq(7, i => `<path d="M${f(51 + i * 32.6)} 148h15v14h-15z" fill="${OR[0]}"/>`)}
      <path d="M154 38V60" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><path d="M147 58L154 67L161 58Z" fill="${WHITE}"/>
      ${tag(256, 34, 'とかした じゅし', 172, 44)}${tag(44, 72, 'かた', 48, 95, 13)}${tag(290, 134, 'は', 259, 134, 13)}
      ${T(160, 211, 'かたの なかで はの かたちに', 13.5)}${T(160, 230, 'テープの ふちに つく', 13.5)}`);

  // ---------- スライダーづくり ----------
  {
    const mini = (x, y, k, r = 0) => `<g transform="translate(${x} ${y}) scale(${k})${r ? ` rotate(${r})` : ''}"><path d="M-24 -17Q-12 -21 0 -10Q12 -21 24 -17L17 18Q0 22 -17 18Z" fill="#c3cdd1"/><path d="M24 -17L17 18Q12 19.500 5 20L8 -17Q18 -20 24 -17Z" fill="#8c9aa1"/><path d="M-5 -6h10v14h-10z" fill="#5f6d75"/></g>`;
    add('zpm-slider-machine', '320 240', 'スライダーづくり。てさぎょうでは 1にちに 300こだった。1953ねんの きかいでは 1ぷんに 500こ', `
      <rect width="150" height="240" fill="#e6d3b3"/><rect x="150" width="170" height="240" fill="#cbdadc"/><rect y="176" width="150" height="64" fill="#8f6a4a"/><rect x="150" y="176" width="170" height="64" fill="#6f858c"/>${win(92, 48, 46, 46, '#f3f0dc', '#a98a63')}
      ${who(56, 190, 2.9, { top: '#7f9cb0', bottom: '#5a5f70', hair: '#33302c', arm: `<path d="M-6 -21.500L-9 -15L-4 -12.500M6 -21.500L11 -15.500L9 -12.500" stroke="#66859b" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` }, `<path d="M-8.700 -34Q-9 -41.800 0 -41.800T8.700 -34L10 -32.800Q0 -35.500 -10 -32.800Z" fill="#5f7a8c"/>`)}
      <path d="M6 154H144V164H6Z" fill="#b98a5b"/><path d="M6 160H144V164H6Z" fill="#7a5233"/><path d="M12 164h9v36h-9zM128 164h9v36h-9z" fill="#7a5233"/><circle cx="44" cy="152" r="5" fill="${SK}"/><circle cx="80" cy="151" r="5" fill="${SK}"/>${mini(62, 147, 0.42)}<path d="M82 148l14 -14" stroke="#5f6d75" stroke-width="4" stroke-linecap="round"/>
      <path d="M98 140H142L138 155H102Z" fill="#a67648"/>${mini(109, 137, 0.26, 12)}${mini(121, 135, 0.26, -10)}${mini(132, 137, 0.26, 20)}
      <path d="M166 74Q166 64 176 64H270Q280 64 280 74V146H166Z" fill="#4f7f7a"/><path d="M166 74Q166 64 176 64H184Q178 78 178 146H166Z" fill="#7fa9a3"/><path d="M194 76H252V112H194Z" fill="#2f4a47"/><path d="M200 82H246V96H200Z" fill="#c3cdd1"/><path d="M214 96H232V106H214Z" fill="#8c9aa1"/><circle cx="264" cy="84" r="5" fill="${RD}"/><circle cx="264" cy="100" r="5" fill="#e5b844"/><path d="M270 118H286L302 146H274Z" fill="#aab6bb"/>
      <path d="M158 154Q158 146 166 146H308Q316 146 316 154T308 162H166Q158 162 158 154Z" fill="#3f5058"/><path d="M164 147H310V151H164Z" fill="#6f858c"/>${seq(10, i => `<circle cx="${167 + i * 15.600}" cy="156" r="3.500" fill="#aab6bb"/>`)}<path d="M176 162h9v36h-9zM290 162h9v36h-9z" fill="#3f5058"/>
      ${seq(9, i => mini(170 + i * 16.6, 141, 0.3))}<path d="M206 170H278L272 198H212Z" fill="#c9634e"/>${seq(8, i => mini(214 + i * 8, 168 - (i % 2) * 5, 0.24, i * 23 - 60))}<path d="M206 170H278L276.500 177H207.500Z" fill="#e08a76"/>
      <path d="M150 0V240" stroke="${WHITE}" stroke-width="4"/>
      ${T(48, 30, 'てで', 17, '', 'middle', 700)}${T(236, 34, '1953ねん', 17, '', 'middle', 700)}${T(75, 226, '1にち 300こ', 16, WHITE, 'middle', 700)}${T(236, 226, '1ぷん 500こ', 16, WHITE, 'middle', 700)}`);
  }

  // ---------- 一貫生産 ----------
  add('zpm-integrated', '320 258', 'ざいりょうから せいひんまで じぶんで つくる。どうを のばす こうじょう、テープを おる こうじょう、ファスナーを つくる きかいまで', `
      ${bg(258, '#cfe2e8')}${cloud(150, 20, 0.6)}<path d="M0 142H320V258H0Z" fill="#a9bd93"/>
      ${[[4, '#e9c9a8', '#c9634e'], [110, '#dfe0c4', '#5f9f7f'], [216, '#d6d4e2', '#6b5a8e']].map(([x, c, r], i) => `<path d="M${x} 52L${x + 25} 34V52L${x + 50} 34V52L${x + 75} 34V52L${x + 100} 34V148H${x}Z" fill="${r}"/><path d="M${x} 54H${x + 100}V148H${x}Z" fill="${c}"/><path d="M${x} 138H${x + 100}V148H${x}Z" fill="#8a7a69"/>`).join('')}
      <path d="M8 112H100V120H8Z" fill="${OR[0]}"/><path d="M8 112H100V114.500H8Z" fill="${OR[2]}"/>${[32, 76].map(x => `<path d="M${x - 14} 88H${x + 14}V138H${x - 14}Z" fill="#5f6d75" opacity=".5"/><circle cx="${x}" cy="102" r="10" fill="#aab6bb"/><circle cx="${x}" cy="102" r="3" fill="#5f6d75"/><circle cx="${x}" cy="130" r="10" fill="#aab6bb"/><circle cx="${x}" cy="130" r="3" fill="#5f6d75"/>`).join('')}
      <path d="M122 82H198V88H122ZM126 88H132V138H126ZM188 88H194V138H188Z" fill="#8a5a3c"/><path d="M138 88V120M143 88V120M148 88V120M153 88V120M167 88V120M172 88V120M177 88V120M182 88V120" stroke="${WHITE}" stroke-width="2"/><path d="M120 104H200V110H120Z" fill="#b98a5b"/><path d="M136 114H155V138H136ZM165 114H184V138H165Z" fill="#efe0ae"/><path d="M136 119H155M136 124H155M136 129H155M165 119H184M165 124H184M165 129H184" stroke="#c9b375" stroke-width="1.500"/>
      <path d="M232 92Q232 86 238 86H294Q300 86 300 92V138H232Z" fill="#4f7f7a"/><path d="M232 92Q232 86 238 86H244V138H232Z" fill="#7fa9a3"/><circle cx="282" cy="106" r="12" fill="#c3cdd1"/><circle cx="282" cy="106" r="4" fill="#5f6d75"/><path d="M250 94H264V120H250Z" fill="#2f4a47"/><path d="M253 94H261V106H253Z" fill="#c3cdd1"/>
      <path d="M54 172V180Q54 190 64 190H256Q266 190 266 180V152M160 172V204" stroke="#d98f4f" stroke-width="8" fill="none"/><path d="M146 202H174L160 217Z" fill="#d98f4f"/>
      <path d="M36 218H284V246H36Z" fill="#2a2924" opacity=".15" transform="translate(3 4)"/><path d="M36 218H284V246H36Z" fill="#efe0ae"/><path d="M82 229H280" stroke="${GD[0]}" stroke-width="8" stroke-dasharray="3 3"/><path d="M85 235H280" stroke="${GD[1]}" stroke-width="8" stroke-dasharray="3 3"/><g transform="translate(70 232) rotate(-90)">${slider(0, 0, 0.62)}</g>
      ${tag(54, 70, 'どうの ごうきん', null, null, 11.5)}${tag(160, 70, 'テープ')}${tag(266, 70, 'きかい')}${tag(54, 162, '1949ねん')}${tag(160, 162, '1949ねん')}
      ${tag(228, 207, 'ひとつの ながれ', null, null, 12)}`);

  // ---------- くらべる ----------
  add('zpm-look', '320 244', 'きんぞくの ファスナーと コイルの ファスナーを ならべて くらべる。きんぞくは おなじ かたちの はが 1つずつ、コイルは 1ぽんの せんが つながる', `
      ${bg(244, '#d9b98c')}<path d="M0 60H320M0 124H320M0 188H320" stroke="#c7a475" stroke-width="2.500"/>
      <path d="M8 40H152V244H8Z" fill="#6b4c2e" opacity=".22"/><path d="M4 34H148V244H4Z" fill="#4f7294"/><path d="M4 34H148V50H4Z" fill="#6487a6"/><path d="M4 53H148" stroke="#e0ac62" stroke-width="1.800" stroke-dasharray="6 4"/><path d="M8 80Q36 84 40 53M144 80Q116 84 112 53" stroke="#e0ac62" stroke-width="1.800" stroke-dasharray="6 4" fill="none"/>
      <path d="M172 62Q172 46 190 46H300Q316 46 316 62V230Q316 238 306 238H182Q172 238 172 230Z" fill="#6b4c2e" opacity=".22" transform="translate(4 5)"/><path d="M170 60Q170 44 188 44H298Q314 44 314 60V228Q314 236 304 236H180Q170 236 170 228Z" fill="#d98f8c"/>${[[186, 66], [298, 66], [184, 214], [300, 214]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#f0c6bd"/>`).join('')}
      <path d="M66 53h20v170h-20z" fill="#2f4a64"/><path d="M71 56V223" stroke="${GD[0]}" stroke-width="8" stroke-dasharray="2.500 2.500"/><path d="M79 58.500V223" stroke="${GD[1]}" stroke-width="8" stroke-dasharray="2.500 2.500"/><path d="M232 50h20v180h-20z" fill="#b8605f"/><path d="M239 52V230M246 52V230" stroke="${BL[2]}" stroke-width="5" stroke-dasharray="1.500 1.200"/>
      <path d="M117 178L138 206M284 178L305 206" stroke="#8a5a3c" stroke-width="11" stroke-linecap="round"/><circle cx="76" cy="130" r="63" fill="#5f6d75"/><circle cx="242" cy="130" r="63" fill="#5f6d75"/>
      <clipPath id="zpm-look-a"><circle cx="76" cy="130" r="57"/></clipPath><clipPath id="zpm-look-b"><circle cx="242" cy="130" r="57"/></clipPath>
      <g clip-path="url(#zpm-look-a)"><path d="M10 60H140V200H10Z" fill="#6487a6"/>${zip('zpm-look', 76, 60, 60, 196, 0, 2, { L: GD, R: ['#cfa540', '#94712a', '#f4dc92'], tape: '#2f4a64', td: '#223a50', w: 12 })}</g>
      <g clip-path="url(#zpm-look-b)"><path d="M180 60H304V200H180Z" fill="#e8aaa5"/><path d="M200 60h34v140h-34zM250 60h34v140h-34z" fill="#b8605f"/>${coil(237, 66, 200, 11.5, 25, BL, -1)}${coil(247, 71.700, 200, 11.5, 25, ['', '#b8743a', '#f2c79c'], 1)}</g>
      <path d="M26 104A56 56 0 0 1 48 80M192 104A56 56 0 0 1 214 80" stroke="${WHITE}" stroke-width="4.500" stroke-linecap="round" fill="none" opacity=".75"/>
      ${tag(76, 20, 'きんぞく', null, null, 14)}${tag(242, 20, 'コイル', null, null, 14)}${tag(76, 220, '1つずつ？', null, null, 14)}${tag(242, 220, 'つながる？', null, null, 14)}`);

  // ========== れきし ==========
  // ---------- ファスナーの ない ころ ----------
  add('zph-before', '320 226', 'ファスナーの ない ころ。くつの ひもを むすんだり、ボタンや かぎを 1つずつ とめたり して いた', `
      <rect width="107" height="226" fill="#d3c09a"/><rect x="107" width="106" height="226" fill="#b9c9c4"/><path d="M0 160H107V226H0Z" fill="#96683f"/>
      ${shadow(56, 172, 46, 5)}<path d="M20 36H66L68 112Q72 126 90 132Q104 138 102 160H22Q16 160 17 152Q26 120 16 46Q15 36 20 36Z" fill="#7d4f36"/><path d="M20 36H32Q30 110 38 160H22Q16 160 17 152Q26 120 16 46Q15 36 20 36Z" fill="#a0694a"/><path d="M14 160H104V169H40V167H32V172H14Z" fill="#3f2b20"/><path d="M36 36H60L58 112L44 116Z" fill="#573523"/>${seq(5, i => `<path d="M38 ${58 + i * 13}L58 ${66 + i * 13}M58 ${58 + i * 13}L38 ${66 + i * 13}" stroke="#f0e2b0" stroke-width="2.800" stroke-linecap="round"/><circle cx="37" cy="${58 + i * 13}" r="2.400" fill="#e5c25a"/><circle cx="59" cy="${58 + i * 13}" r="2.400" fill="#c4972c"/>`)}<path d="M48 54Q26 34 28 52Q32 62 48 54Q70 34 70 50Q66 62 48 54L38 74M48 54L62 74" stroke="#f0e2b0" stroke-width="3.200" fill="none" stroke-linecap="round"/>
      <path d="M124 60Q142 46 150 40H170Q178 46 196 60L200 226H120Z" fill="#5a6f94"/><path d="M124 60Q142 46 150 40L158 226H120Z" fill="#7389ac"/><path d="M146 38H174L170 62Q160 68 150 62Z" fill="#fbf4e4"/><path d="M160 66V226" stroke="#43557a" stroke-width="2.500"/>${seq(6, i => `<path d="M160 ${80 + i * 20}h10" stroke="#38486a" stroke-width="2"/><circle cx="167" cy="${80 + i * 20}" r="5" fill="${GD[1]}"/><circle cx="166" cy="${79 + i * 20}" r="4" fill="${GD[2]}"/>`)}
      ${hand(174, 100, 14, 0.62, '#43557a', '#38486a')}
      <rect x="213" width="107" height="226" fill="#8c4034"/><path d="M213 0H232V226H213Z" fill="#b05a49"/><path d="M256 0H280V226H256Z" fill="#fbf4e4"/><path d="M242 0H258V226H242ZM278 0H294V226H278Z" fill="#efe0ae"/>${seq(4, i => hook(267, 104 + i * 27, 0.72))}${hook(267, 79, 0.72, 0, -14)}${hook(267, 54, 0.72, 0, -14)}
      <path d="M107 0V226M213 0V226" stroke="${WHITE}" stroke-width="4"/>
      ${tag(53, 18, 'ひも', null, null, 14)}${tag(160, 18, 'ボタン', null, null, 14)}${tag(266, 18, 'かぎ', null, null, 14)}`);

  // ---------- 1851年 ハウ ----------
  add('zph-howe', '320 236', '1851ねんの ハウの とっきょ。ふくの りょうはしの ぼうの うえを、ひもで つながった とめがねが すべって、とじたり ひらいたり する。かみあう はは まだ ない', `
      ${bg(236, '#d8c3a0')}<path d="M192 0V190M224 0V190M256 0V190M288 0V190" stroke="#ccb58e" stroke-width="7"/><path d="M178 188H320V236H178Z" fill="#8a6245"/><path d="M178 185H320V191H178Z" fill="#b98a5b"/>
      <path d="M12 236V38Q40 26 66 12L92 92V236Z" fill="#6f8a5f"/><path d="M12 236V38Q24 33 34 28V236Z" fill="#92ab80"/><path d="M178 236V38Q150 26 124 12L98 92V236Z" fill="#5b754d"/><path d="M66 12L92 92V236H98V92L124 12Q95 24 66 12Z" fill="#fbf4e4"/><path d="M58 40L78 104V236M132 40L112 104V236" stroke="#43583a" stroke-width="1.600" stroke-dasharray="4 3" fill="none"/>
      <path d="M66 12L89 92V236M124 12L101 92V236" stroke="#6b7a82" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M64.500 13L87.500 92V236M122.500 13L99.500 92V236" stroke="#c3cdd1" stroke-width="2" fill="none"/>
      <path d="M95 60V218" stroke="#4f7fa8" stroke-width="3"/><path d="M95 60Q95 42 106 36T120 52" stroke="#4f7fa8" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${seq(5, i => `<g transform="translate(95 ${100 + i * 28})"><path d="M-15 -5Q-15 -8 -12 -8H12Q15 -8 15 -5V5Q15 8 12 8H-12Q-15 8 -15 5Z" fill="${GD[0]}"/><path d="M-15 3H15V5Q15 8 12 8H-12Q-15 8 -15 5Z" fill="${GD[1]}"/><path d="M-12 -5.500H12" stroke="${GD[2]}" stroke-width="2" stroke-linecap="round"/><circle r="3" fill="#4f7fa8"/></g>`)}
      ${arrow(144, 124, 0, 30, RD, 7)}${arrow(144, 206, 180, 30, RD, 7)}
      ${who(248, 200, 2.5, { top: '#4a4f5c', bottom: '#6b6470', hair: '#4a3a30' }, `<path d="M-3.500 -24H3.500L1.500 -14H-1.500Z" fill="#fbf4e4"/><path d="M-3.400 -23.500Q0 -20.500 3.400 -23.500L3 -20.500L0 -21.700L-3 -20.500Z" fill="#7a3f38"/><path d="M-7 -13L-8 -7H-1L0 -14L1 -7H8L7 -13Z" fill="#4a4f5c"/><path d="M-8.600 -34V-27.500M8.600 -34V-27.500" stroke="#4a3a30" stroke-width="2.200" stroke-linecap="round"/>`)}
      ${T(248, 34, '1851ねん', 19, '', 'middle', 700)}${tag(248, 56, 'ハウ', null, null, 13)}
      ${tag(238, 78, 'ひもで つないだ', 96, 76)}${T(249, 222, 'とめがねが すべる', 13.5, WHITE)}`);
})();
