// きせつ の つづき：なつは いつから？ 3つの「なつ」（trivia/seasons-three-summers.md）と、
// ひので が いちばん はやいのは げしでは ない（trivia/seasons-sunrise-earliest.md）の え。
// いろの やくそく：なつ＝あか、ふゆ＝あお、ひかり＝きいろ、よる＝こい はいいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const SH = window.AHA_SHADOW;
  if (!SH) return;
  const { T, A, sun, ground, kid } = SH;
  const LY = '#e5b844', SUM = '#c9634e', WIN = '#6a98bd', NIGHT = '#3d4652', OR = '#e09d62', GRN = '#2e8a63';
  const f1 = n => (+n).toFixed(1);
  const rad = d => (d * Math.PI) / 180;
  const box = '0 0 320 200';
  const noSun = (x, y) => `${sun(x, y, 9)}<circle cx="${x}" cy="${y}" r="20" style="fill:none;stroke:${SUM};stroke-width:3"/><path d="M${x - 14} ${y - 14}l28 28" style="stroke:${SUM};stroke-width:3;stroke-linecap:round"/>`;
  const calPage = (x, y, w, h, top, big, cls = 'red') => `<rect class="white" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><rect class="${cls}" x="${x}" y="${y}" width="${w}" height="20" rx="4"/><rect class="${cls}" x="${x}" y="${y + 12}" width="${w}" height="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>${T(x + w / 2, y + 15, top, 'tx-k')}${T(x + w / 2, y + h / 2 + 18, big, 'tx-b')}`;

  // ---------- 1ねんの おび（1がつ1にち〜12がつ31にち を x0〜x1 に）----------
  const X0 = 30, X1 = 300;
  const MD = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const doy = (m, d) => MD.slice(0, m - 1).reduce((a, b) => a + b, 0) + d - 1;
  const xOf = (m, d) => X0 + ((X1 - X0) * doy(m, d)) / 365;
  const months = (y) => MD.map((_, i) => { const a = xOf(i + 1, 1), b = i === 11 ? X1 : xOf(i + 2, 1); return `<rect x="${f1(a)}" y="${y}" width="${f1(b - a)}" height="14" style="fill:${i % 2 ? '#efe6d2' : '#e6dcc4'}"/>${T(f1((a + b) / 2), y + 11, String(i + 1), 'tx-k')}`; }).join('');
  const band = (y, m1, d1, m2, d2, col, h = 16) => `<rect x="${f1(xOf(m1, d1))}" y="${y}" width="${f1(xOf(m2, d2) - xOf(m1, d1))}" height="${h}" rx="4" style="fill:${col}"/>`;

  // ================= 3つの なつ =================
  F['seasons-three-summers'] = {
    alt: 'おなじ 2026ねんでも、「なつ」の はじまりは 3つ ある。6がつ1にち、げし（6がつ21にち）、りっか（5がつ5にち）',
    box,
    svg: `${months(30)}
      ${band(60, 6, 1, 9, 1, SUM)}${T(xOf(6, 1) - 6, 73, 'ふだん', 'tx-s', 'end')}
      ${band(96, 6, 21, 9, 23, OR)}${T(xOf(6, 21) - 6, 109, 'てんもんがく', 'tx-s', 'end')}
      ${band(132, 5, 5, 8, 7, '#e3aab2')}${T(xOf(5, 5) - 6, 145, 'にじゅうしせっき', 'tx-s', 'end')}
      ${T(160, 184, 'なつは いつから？ 3つの こたえ', 'tx')}`,
  };

  F['szk-everyday'] = {
    alt: 'ふだんの てんきよほうでは、3〜5がつが はる、6〜8がつが なつ、9〜11がつが あき、12〜2がつが ふゆ',
    box,
    svg: `${months(80)}
      ${band(104, 3, 1, 6, 1, '#e3aab2')}${band(104, 6, 1, 9, 1, SUM)}${band(104, 9, 1, 12, 1, OR)}${band(104, 12, 1, 12, 31, WIN)}${band(104, 1, 1, 3, 1, WIN)}
      ${T(f1(xOf(4, 15)), 140, 'はる', 'tx-s')}${T(f1(xOf(7, 16)), 140, 'なつ', 'tx-s')}${T(f1(xOf(10, 16)), 140, 'あき', 'tx-s')}${T(f1(xOf(1, 31)), 140, 'ふゆ', 'tx-s')}
      ${T(160, 50, 'てんきよほうの きせつ', 'tx')}
      ${T(160, 176, '3かげつずつ', 'tx-s')}`,
  };

  F['szk-astro'] = {
    alt: 'てんもんがくの なつは、げしから しゅうぶんの まえの ひまで。2026ねんは 6がつ21にちから 9がつ22にち',
    box,
    svg: `${months(80)}
      ${band(104, 6, 21, 9, 23, OR)}
      ${T(f1(xOf(6, 21)), 140, 'げし 6/21', 'tx-s')}${T(f1(xOf(9, 23)), 160, 'しゅうぶん 9/23', 'tx-s')}
      ${T(160, 50, 'てんもんがくの なつ', 'tx')}`,
  };

  F['szk-sekki'] = {
    alt: 'にじゅうしせっきの なつは、りっかから りっしゅうの まえの ひまで。2026ねんは 5がつ5にちから 8がつ6にち',
    box,
    svg: `${months(80)}
      ${band(104, 5, 5, 8, 7, '#e3aab2')}
      ${T(f1(xOf(5, 5)), 140, 'りっか 5/5', 'tx-s')}${T(f1(xOf(8, 7)), 160, 'りっしゅう 8/7', 'tx-s')}
      ${T(160, 50, 'にじゅうしせっきの なつ', 'tx')}`,
  };

  F['szk-table'] = {
    alt: '3つの なつを ならべると、いちばん はやく はじまるのは にじゅうしせっき、いちばん おそく おわるのは てんもんがく',
    box,
    svg: `${months(26)}
      ${band(56, 5, 5, 8, 7, '#e3aab2', 22)}${T(xOf(5, 5) - 6, 72, 'せっき', 'tx-s', 'end')}
      ${band(96, 6, 1, 9, 1, SUM, 22)}${T(xOf(6, 1) - 6, 112, 'ふだん', 'tx-s', 'end')}
      ${band(136, 6, 21, 9, 23, OR, 22)}${T(xOf(6, 21) - 6, 152, 'てんもん', 'tx-s', 'end')}
      <path d="M${f1(xOf(8, 7))} 50V176" style="stroke:#8c979b;stroke-width:1.4;stroke-dasharray:3 4"/>
      ${T(f1(xOf(8, 7)), 192, 'りっしゅう ＝ いちばん あつい ころ', 'tx-s')}`,
  };

  F['szk-old'] = {
    alt: 'むかしの こよみ（きゅうれき）では、4がつ・5がつ・6がつが なつ だった',
    box,
    svg: `${['4がつ', '5がつ', '6がつ'].map((s, i) => calPage(30 + i * 92, 50, 80, 90, 'きゅうれき', s, 'orange')).join('')}
      ${T(160, 172, 'きゅうれきの なつ', 'tx')}`,
  };

  // こうけい（たいようの いち）の わ
  const ring = (cx, cy, r, marks) => `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:#c8b88c;stroke-width:6"/>
    ${Array.from({ length: 24 }, (_, i) => { const a = rad(-i * 15); const x1 = cx + Math.cos(a) * (r - 6), y1 = cy + Math.sin(a) * (r - 6), x2 = cx + Math.cos(a) * (r + 6), y2 = cy + Math.sin(a) * (r + 6); return `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" style="stroke:#6b5a3a;stroke-width:${i % 6 ? 1 : 2.2}"/>`; }).join('')}
    ${marks.map(([deg, s, col]) => { const a = rad(-deg); const c = Math.cos(a), sn = Math.sin(a); const x = cx + c * (r + 12), y = cy + sn * (r + 14); const an = c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle'; return `<circle cx="${f1(cx + c * r)}" cy="${f1(cy + sn * r)}" r="6" style="fill:${col}"/>${T(f1(x), f1(y + 4 + (an === 'middle' ? sn * 4 : 0)), s, 'tx-s', an)}`; }).join('')}`;

  F['szk-longitude'] = {
    alt: 'にじゅうしせっきは、ちきゅうから みた たいようの いちを かくどで あらわした「たいようこうけい」で きまる。しゅんぶん 0ど、げし 90ど、しゅうぶん 180ど、とうじ 270ど',
    box,
    svg: `${ring(160, 100, 62, [[0, 'しゅんぶん 0ど', GRN], [90, 'げし 90ど', SUM], [180, 'しゅうぶん 180ど', OR], [270, 'とうじ 270ど', WIN]])}
      <circle cx="160" cy="100" r="12" style="fill:${WIN}"/><circle class="ln thin" cx="160" cy="100" r="12"/>
      ${T(160, 124, 'ちきゅう', 'tx-s')}`,
  };

  F['szk-15do'] = {
    alt: '360どを 15どずつ 24に わけた めもりが にじゅうしせっき。りっしゅんは 315ど、りっかは 45ど',
    box,
    svg: `${ring(160, 100, 62, [[315, 'りっしゅん 315ど', '#e3aab2'], [45, 'りっか 45ど', '#e3aab2']])}
      ${T(160, 104, '15ど × 24', 'tx')}`,
  };

  F['szk-midpoint'] = {
    alt: 'りっしゅんは とうじと しゅんぶんの まんなか、りっかは しゅんぶんと げしの まんなか',
    box,
    svg: `<path class="ln thin s-soft" d="M20 100H300"/>
      ${[[30, 'とうじ', WIN], [110, 'りっしゅん', '#e3aab2'], [190, 'しゅんぶん', GRN], [270, 'りっか', '#e3aab2']].map(([x, s, c]) => `<circle cx="${x}" cy="100" r="9" style="fill:${c}"/>${T(x, 132, s, 'tx-s')}`).join('')}
      ${T(70, 80, 'まんなか', 'tx-s')}${T(230, 80, 'まんなか', 'tx-s')}
      ${A('M110 66V86')}${A('M270 66V86')}
      ${T(160, 172, '45ど ずつ', 'tx')}`,
  };

  {
    const tmp = [5.4, 6.1, 9.4, 14.3, 18.8, 21.9, 25.7, 26.9, 23.3, 18.0, 12.5, 7.7];
    const gy = 160, sc = 4;
    F['szk-risshun-cold'] = {
      alt: 'りっしゅん（2がつ4にち）の まわりは、とうきょうで いちばん さむい ころ。1がつ 5.4ど、2がつ 6.1ど',
      box,
      svg: `<path class="ln thin s-soft" d="M24 ${gy}H300"/>
        ${tmp.map((t, i) => `<rect x="${28 + i * 22}" y="${f1(gy - t * sc)}" width="16" height="${f1(t * sc)}" rx="2" style="fill:${i < 2 || i === 11 ? WIN : i >= 5 && i <= 8 ? SUM : '#cbbf9f'}"/>${T(36 + i * 22, gy + 16, String(i + 1), 'tx-k')}`).join('')}
        <path d="M${f1(28 + 1 * 22 + 2)} ${gy - 40}V${gy}" style="stroke:#e3aab2;stroke-width:3"/>
        ${T(66, 106, 'りっしゅん', 'tx')}
        ${T(160, 196, 'つきごとの へいきんきおん（とうきょう）', 'tx-s')}`,
    };
    F['szk-risshu-hot'] = {
      alt: 'りっしゅう（8がつ7にち）は、とうきょうで いちばん あつい 8がつ（26.9ど）の なか',
      box,
      svg: `<path class="ln thin s-soft" d="M24 ${gy}H300"/>
        ${tmp.map((t, i) => `<rect x="${28 + i * 22}" y="${f1(gy - t * sc)}" width="16" height="${f1(t * sc)}" rx="2" style="fill:${i === 7 ? SUM : '#cbbf9f'}"/>${T(36 + i * 22, gy + 16, String(i + 1), 'tx-k')}`).join('')}
        <path d="M${f1(28 + 7 * 22 + 6)} 30V${gy}" style="stroke:${OR};stroke-width:3"/>
        ${T(f1(28 + 7 * 22 + 6), 24, 'りっしゅう', 'tx')}
        ${T(160, 196, 'つきごとの へいきんきおん（とうきょう）', 'tx-s')}`,
    };
  }

  F['szk-china'] = {
    alt: 'にじゅうしせっきは、むかしの ちゅうごくの きたの ほうで できた。にっぽんの いまの きこうに ぴったり あうとは かぎらない',
    box,
    svg: `<path class="green" d="M30 70Q80 30 150 50Q190 80 170 130Q120 160 60 140Q20 110 30 70Z"/><path class="ln thin" d="M30 70Q80 30 150 50Q190 80 170 130Q120 160 60 140Q20 110 30 70Z"/>
      <circle cx="110" cy="76" r="7" class="red"/>${T(110, 106, 'きたの ほう', 'tx-k')}
      <path class="green" d="M250 60q14 10 10 30q-6 26 -24 50q-8 6 -4 -6q14 -30 12 -54q0 -16 6 -20Z"/><path class="ln thin" d="M250 60q14 10 10 30q-6 26 -24 50q-8 6 -4 -6q14 -30 12 -54q0 -16 6 -20Z"/>
      ${T(250, 166, 'にっぽん', 'tx-s')}${T(100, 170, 'ちゅうごく', 'tx-s')}
      ${T(160, 194, 'きこうが おなじとは かぎらない', 'tx-s')}`,
  };

  F['szk-law'] = {
    alt: 'しゅくじつの ほうりつには、しゅんぶんの ひは「しゅんぶんび」と かいて あるだけで、ひづけが ない',
    box,
    svg: `<rect class="white" x="60" y="20" width="200" height="140" rx="6"/><rect class="ln thin" x="60" y="20" width="200" height="140" rx="6"/>
      ${T(160, 46, 'しゅくじつの ほうりつ', 'tx')}
      ${T(160, 86, 'しゅんぶんの ひ：しゅんぶんび', 'tx-s')}
      ${T(160, 116, 'しゅうぶんの ひ：しゅうぶんび', 'tx-s')}
      ${T(160, 186, 'なんにち、とは かいて いない', 'tx')}`,
  };

  F['szk-kanpo'] = {
    alt: 'こくりつてんもんだいが たいようの いちから けいさんし、まえの としの 2がつの かんぽうで はっぴょうする',
    box,
    svg: `<rect class="white" x="30" y="40" width="110" height="120" rx="4"/><rect class="ln thin" x="30" y="40" width="110" height="120" rx="4"/>
      ${T(85, 66, 'かんぽう', 'tx')}${T(85, 92, '2025ねん 2がつ', 'tx-s')}
      ${A('M150 100H186')}
      ${calPage(196, 40, 100, 120, '2026ねん 3がつ', '20', 'green')}
      ${T(246, 186, 'しゅんぶんの ひ', 'tx-s')}${T(85, 186, 'まえの としに はっぴょう', 'tx-s')}`,
  };

  F['szk-shift'] = {
    alt: 'にじゅうしせっきの ひは、としに よって 1にちくらい まえや あとに ずれる。しゅんぶんの ひは 3がつ20にちの としも 21にちの としも ある',
    box,
    svg: `${calPage(50, 40, 90, 100, '3がつ', '20', 'green')}${calPage(180, 40, 90, 100, '3がつ', '21', 'green')}
      ${T(160, 100, 'または', 'tx-s')}
      ${T(160, 172, 'としに よって ずれる', 'tx')}`,
  };

  F['szk-doyo'] = {
    alt: 'なつの どようは、りっしゅうの まえの 18にちかん。2026ねんは 7がつ20にちから 8がつ6にち',
    box,
    svg: `${(() => {
        const x = d => 20 + d * 6.5; // 7がつ1にち＝0
        const days = Array.from({ length: 43 }, (_, i) => `<rect x="${f1(x(i))}" y="90" width="5.5" height="22" rx="1" style="fill:${i >= 19 && i <= 36 ? '#b0835a' : '#e6dcc4'}"/>`).join('');
        return `${days}
          <path d="M${f1(x(37) + 2.7)} 80V124" style="stroke:${OR};stroke-width:3"/>
          ${T(f1(x(37) + 2.7), 142, 'りっしゅう 8/7', 'tx-s')}
          ${T(f1(x(28)), 76, 'どよう 18にち', 'tx')}
          ${T(f1(x(19)), 142, '7/20', 'tx-s')}
          ${T(f1(x(0)), 142, '7/1', 'tx-s', 'start')}`;
      })()}
      ${T(160, 40, 'なつの どようは りっしゅうの まえ', 'tx')}`,
  };

  F['szk-look'] = {
    alt: 'カレンダーで「りっしゅん」「りっか」の じを さがし、その ころの きおんを よそうしてから てんきよほうで くらべる',
    box,
    svg: `${calPage(30, 30, 110, 120, '2がつ', '4', 'pink')}${T(85, 140, 'りっしゅん', 'tx-s')}
      ${calPage(180, 30, 110, 120, '5がつ', '5', 'pink')}${T(235, 140, 'りっか', 'tx-s')}
      ${T(160, 186, 'なまえと きおん、あってる？', 'tx')}`,
  };

  // ================= ひのでが いちばん はやいのは げしでは ない =================
  // とけい
  const clock = (cx, cy, r, h, m, cls = 'white') => {
    const ma = rad(m * 6 - 90), ha = rad(((h % 12) + m / 60) * 30 - 90);
    return `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${r}"/><circle class="ln thin" cx="${cx}" cy="${cy}" r="${r}"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = rad(i * 30); return `<circle cx="${f1(cx + Math.cos(a) * r * 0.82)}" cy="${f1(cy + Math.sin(a) * r * 0.82)}" r="1.2" style="fill:#5b5a52"/>`; }).join('')}
      <path d="M${cx} ${cy}L${f1(cx + Math.cos(ha) * r * 0.5)} ${f1(cy + Math.sin(ha) * r * 0.5)}" style="stroke:#2a2924;stroke-width:2.6;stroke-linecap:round"/>
      <path d="M${cx} ${cy}L${f1(cx + Math.cos(ma) * r * 0.75)} ${f1(cy + Math.sin(ma) * r * 0.75)}" style="stroke:#2a2924;stroke-width:1.6;stroke-linecap:round"/>`;
  };
  // ひのでの グラフ（ひ ごとの じこく）
  const dots = (vals, x0, dx, yOf, col) => vals.map((v, i) => `<circle cx="${f1(x0 + i * dx)}" cy="${f1(yOf(v))}" r="2.6" style="fill:${col}"/>`).join('');
  const JUN_RISE = [27, 26, 26, 26, 26, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 28, 28]; // 4じ なんぷん
  const JUN_SET = [51, 52, 52, 53, 54, 54, 55, 55, 56, 56, 57, 57, 58, 58, 58, 59, 59, 59, 60, 60, 60, 60, 60, 61, 61, 61, 61, 61, 61, 61]; // 18じ なんぷん
  const DEC_RISE = [32, 33, 33, 34, 35, 36, 37, 38, 38, 39, 40, 41, 41, 42, 43, 44, 44, 45, 45, 46, 46, 47, 47, 48, 48, 49, 49, 49, 50, 50, 50]; // 6じ なんぷん
  const DEC_SET = [28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 30, 30, 30, 31, 31, 32, 32, 33, 33, 34, 35, 35, 36, 37, 37]; // 16じ なんぷん

  F['seasons-sunrise-earliest'] = {
    alt: 'とうきょうで ひのでが いちばん はやい 4じ25ふんは、6がつ6にちから げしの 21にちまで。げしは その さいごの ひ',
    box,
    svg: `${clock(70, 80, 46, 4, 25)}
      ${T(70, 148, '4じ 25ふん', 'tx-b')}
      ${T(220, 60, '6がつ 6にち', 'tx')}${T(220, 84, '〜', 'tx')}${T(220, 108, '6がつ 21にち（げし）', 'tx')}
      ${T(160, 186, 'ひのでが いちばん はやい ひ（とうきょう）', 'tx-s')}`,
  };

  {
    const yR = v => 128 + (v - 25) * 10; // したほど おそい
    const yS = v => 34 + (v - 51) * 7;
    F['szr-june'] = {
      alt: '2026ねん 6がつの とうきょう。ひのでは 6にち〜21にちが いちばん はやく、ひのいりは 24にち〜30にちが いちばん おそい',
      box,
      svg: `<path class="ln thin s-soft" d="M30 160H300"/>
        ${dots(JUN_RISE, 34, 9, yR, OR)}
        ${dots(JUN_SET, 34, 9, yS, SUM)}
        <path d="M${f1(34 + 20 * 9)} 20V160" style="stroke:${SUM};stroke-width:1.4;stroke-dasharray:3 3"/>
        ${T(f1(34 + 20 * 9), 176, 'げし', 'tx-s')}
        ${T(34, 176, '1にち', 'tx-s', 'start')}${T(300, 176, '30にち', 'tx-s', 'end')}
        ${T(40, 120, 'ひので', 'tx-s', 'start')}
        ${T(40, 26, 'ひのいり', 'tx-s', 'start')}
        ${T(300, 196, '（したほど じこくが おそい）', 'tx-s', 'end')}`,
    };
  }

  F['szr-summer-order'] = {
    alt: 'ひのでが いちばん はやい ひは げしの まえ、ひのいりが いちばん おそい ひは げしの あと',
    box,
    svg: `<path class="ln thin s-soft" d="M20 110H300"/>
      <circle cx="160" cy="110" r="10" style="fill:${SUM}"/>${T(160, 140, 'げし', 'tx')}
      <circle cx="90" cy="110" r="8" style="fill:${OR}"/>${T(90, 86, 'ひのでが', 'tx-s')}${T(90, 70, 'いちばん はやい', 'tx-s')}
      <circle cx="230" cy="110" r="8" style="fill:${NIGHT}"/>${T(230, 86, 'ひのいりが', 'tx-s')}${T(230, 70, 'いちばん おそい', 'tx-s')}
      ${T(90, 170, 'まえ', 'tx')}${T(230, 170, 'あと', 'tx')}`,
  };

  {
    const yS = v => 44 + (v - 28) * 6;
    const yR = v => 116 + (v - 32) * 3;
    F['szr-december'] = {
      alt: '2026ねん 12がつの とうきょう。ひのいり 16じ28ふんは 1にち〜13にち、とうじの 22にちは 16じ32ふん。ひのでは 29にち〜31にちの 6じ50ぷんが いちばん おそい',
      box,
      svg: `<path class="ln thin s-soft" d="M30 180H300"/>
        ${dots(DEC_SET, 34, 8.7, yS, NIGHT)}
        ${dots(DEC_RISE, 34, 8.7, yR, OR)}
        <path d="M${f1(34 + 21 * 8.7)} 30V180" style="stroke:${WIN};stroke-width:1.4;stroke-dasharray:3 3"/>
        ${T(f1(34 + 21 * 8.7), 24, 'とうじ', 'tx-s')}
        ${T(40, 36, 'ひのいり', 'tx-s', 'start')}
        ${T(40, 108, 'ひので', 'tx-s', 'start')}
        ${T(34, 196, '1にち', 'tx-s', 'start')}${T(300, 196, '（したほど じこくが おそい）', 'tx-s', 'end')}`,
    };
  }

  F['szr-winter-order'] = {
    alt: 'ひのいりが いちばん はやい ひは とうじの 10にちくらい まえ、ひのでが いちばん おそい ひは とうじの あと',
    box,
    svg: `<path class="ln thin s-soft" d="M20 110H300"/>
      <circle cx="160" cy="110" r="10" style="fill:${WIN}"/>${T(160, 140, 'とうじ', 'tx')}
      <circle cx="90" cy="110" r="8" style="fill:${NIGHT}"/>${T(90, 86, 'ひのいりが', 'tx-s')}${T(90, 70, 'いちばん はやい', 'tx-s')}
      <circle cx="230" cy="110" r="8" style="fill:${OR}"/>${T(230, 86, 'ひのでが', 'tx-s')}${T(230, 70, 'いちばん おそい', 'tx-s')}
      ${T(90, 170, '10にちくらい まえ', 'tx')}${T(230, 170, 'あと', 'tx')}`,
  };

  F['szr-noon-shift'] = {
    alt: 'おひさまが まみなみに くる じこく（なんちゅう）も うごく。とうきょうでは 12がつ1にちが 11じ30ぷん、31にちが 11じ44ふん。ひとつきで 14ふん おそく なる',
    box,
    svg: `${clock(80, 84, 46, 11, 30)}${clock(240, 84, 46, 11, 44)}
      ${A('M134 84H180')}
      ${T(80, 152, '12がつ 1にち', 'tx-s')}${T(80, 170, '11じ 30ぷん', 'tx')}
      ${T(240, 152, '12がつ 31にち', 'tx-s')}${T(240, 170, '11じ 44ふん', 'tx')}
      ${T(160, 194, 'おひるの まみなみの じこく', 'tx-s')}`,
  };

  // ひる の おび（ひので〜ひのいり）
  const dayBar = (y, rise, set, col, label) => {
    const x = t => 20 + (t - 4) * 20; // 4じ→20、18じ→300
    return `<rect x="20" y="${y}" width="280" height="18" rx="4" style="fill:${NIGHT};opacity:.75"/><rect x="${f1(x(rise))}" y="${y}" width="${f1(x(set) - x(rise))}" height="18" rx="4" style="fill:${col}"/>${label ? T(160, y - 6, label, 'tx-s') : ''}`;
  };
  F['szr-two-effects'] = {
    alt: 'おひさまが たかく なると ひのでは はやく ひのいりは おそく なる。おひるの じこくが はやく なると ひのでも ひのいりも はやく なる',
    box,
    svg: `${dayBar(40, 7, 15, LY, 'もと')}
      ${dayBar(96, 6, 16, LY, 'たかく なる → りょうがわに のびる')}
      ${dayBar(152, 6.4, 14.4, LY, 'おひるが はやく なる → まえに ずれる')}
      ${A('M120 128H98')}${A('M200 128H222')}${A('M150 184H130')}`,
  };

  F['szr-near-solstice'] = {
    alt: 'げしや とうじの まわりでは、おひさまの たかさは ほとんど かわらない。だから おひるの じこくの ずれの ほうが めだつ',
    box,
    svg: `<path d="M20 150Q160 10 300 150" style="fill:none;stroke:${SUM};stroke-width:3"/>
      <rect x="110" y="40" width="100" height="40" rx="8" style="fill:${LY};opacity:.3"/>
      ${T(160, 102, 'げしの まわりは たいら', 'tx-s')}
      ${T(160, 30, 'おひさまの たかさ', 'tx')}
      ${T(40, 176, '4がつ', 'tx-s')}${T(160, 176, '6がつ', 'tx-s')}${T(280, 176, '8がつ', 'tx-s')}`,
  };

  F['szr-daylength-peak'] = {
    alt: 'ひるの ながさは、げしの ひが いちばん ながい。6がつ6にちは 14じかん29ふん、げしの 21にちは 14じかん35ふん、30にちは 14じかん33ぷん',
    box,
    svg: `${[[6, 29, '6/6'], [21, 35, '6/21 げし'], [30, 33, '6/30']].map(([d, m, s], i) => { const w = 180 + (m - 25) * 9; return `<rect x="110" y="${40 + i * 44}" width="${w}" height="24" rx="4" style="fill:${i === 1 ? SUM : LY}"/>${T(100, 57 + i * 44, s, 'tx-s', 'end')}${T(116, 57 + i * 44, `14じかん${m}ふん`, 'tx-k', 'start')}`; }).join('')}
      ${T(160, 186, 'ひるの ながさは げしが いちばん', 'tx')}`,
  };

  F['szr-uneven'] = {
    alt: 'ちきゅうが たいようの まわりを まわる はやさは いつも おなじでは ない。だから まえと あとが ぴったり おなじには ならない',
    box,
    svg: `<ellipse cx="160" cy="96" rx="130" ry="70" style="fill:none;stroke:#c8b88c;stroke-width:2"/>
      ${sun(130, 96, 14)}
      <circle cx="40" cy="96" r="8" style="fill:${WIN}"/><circle cx="270" cy="70" r="8" style="fill:${WIN}"/>
      ${A('M40 76Q50 50 70 40')}${A('M276 92Q284 110 284 116')}
      ${T(66, 150, 'ちかいと はやい', 'tx-s')}${T(260, 150, 'とおいと ゆっくり', 'tx-s')}
      ${T(160, 192, 'まわる はやさは かわる', 'tx')}`,
  };

  F['szr-upper-edge'] = {
    alt: 'ひのでと ひのいりは、おひさまの まんなかではなく、うえの ふちが ちへいせんに かさなる じこく',
    box,
    svg: `<rect x="10" y="120" width="300" height="70" rx="6" style="fill:#e6dcc4"/><path class="ln thin" d="M10 120H310"/>
      <circle cx="160" cy="146" r="26" class="yellow"/><circle class="ln thin" cx="160" cy="146" r="26"/>
      <rect x="10" y="121" width="300" height="69" style="fill:#e6dcc4;opacity:.92"/>
      <circle cx="160" cy="120" r="5" style="fill:${SUM}"/>
      ${T(220, 104, 'うえの ふち', 'tx', 'start')}${A('M216 108L170 118')}
      ${T(80, 60, 'ここで「ひので」', 'tx')}`,
  };

  F['szr-refraction'] = {
    alt: 'ちへいせんの ちかくでは、くうきで ひかりが まがり、おひさまは ほんとうより すこし うえに みえる',
    box,
    svg: `<rect x="10" y="130" width="300" height="60" rx="6" style="fill:#e6dcc4"/><path class="ln thin" d="M10 130H310"/>
      <circle cx="270" cy="146" r="14" style="fill:${LY};opacity:.35"/><circle cx="270" cy="146" r="14" style="fill:none;stroke:#b99a3a;stroke-dasharray:3 3"/>
      <circle cx="270" cy="118" r="14" class="yellow"/><circle class="ln thin" cx="270" cy="118" r="14"/>
      <path d="M262 144Q150 128 40 122" style="fill:none;stroke:${LY};stroke-width:2.4"/>
      ${kid(40, 130, 0.6, 'yellow')}
      ${T(270, 84, 'みえる ばしょ', 'tx-s')}${T(270, 178, 'ほんとうの ばしょ', 'tx-s')}
      ${T(140, 104, 'ひかりが まがる', 'tx-s')}`,
  };

  F['szr-equinox'] = {
    alt: '2013ねんの しゅうぶんの ひの とうきょう。ひるは 12じかん8ふん、よるは 11じかん52ふん。ひるの ほうが 16ふん ながい',
    box,
    svg: `<rect x="20" y="70" width="${f1(280 * (728 / 1440))}" height="34" rx="6" style="fill:${LY}"/>
      <rect x="${f1(20 + 280 * (728 / 1440))}" y="70" width="${f1(280 * (712 / 1440))}" height="34" rx="6" style="fill:${NIGHT}"/>
      ${T(90, 92, 'ひる 12じかん8ふん', 'tx-k')}${T(232, 92, 'よる 11じかん52ふん', 'tx-w')}
      <path d="M160 60V114" style="stroke:${SUM};stroke-width:2;stroke-dasharray:3 3"/>
      ${T(160, 50, 'はんぶんの せん', 'tx-s')}
      ${T(160, 150, 'ひるの ほうが 16ふん ながい', 'tx')}
      ${T(160, 176, '2013ねんの しゅうぶん（とうきょう）', 'tx-s')}`,
  };

  F['szr-equal-day'] = {
    alt: 'ひると よるが ほんとうに おなじ ながさに なる ひは、しゅんぶんや しゅうぶんから 4かほど ずれた ひ',
    box,
    svg: `${calPage(40, 40, 90, 100, '3がつ', 'しゅんぶん', 'green')}
      ${A('M140 90H180')}
      ${calPage(190, 40, 90, 100, '4かほど', 'ずれる', 'gray')}
      ${T(160, 176, 'ひる ＝ よる に なる ひ', 'tx')}`,
  };

  F['szr-look'] = {
    alt: 'しんぶんの てんきらんや てんきよほうの「ひので・ひのいり」を、6がつの はじめと げしの ひ、12がつの はじめと とうじの ひで くらべる。おひさまは みない',
    box,
    svg: `<rect class="white" x="20" y="30" width="180" height="140" rx="6"/><rect class="ln thin" x="20" y="30" width="180" height="140" rx="6"/>
      ${T(110, 56, 'ひので ・ ひのいり', 'tx')}
      ${T(110, 90, '6/6　4:25　18:54', 'tx-s')}${T(110, 114, '6/21　4:25　19:00', 'tx-s')}
      ${T(110, 146, 'どっちが はやい？', 'tx-s')}
      ${noSun(256, 70)}${T(256, 106, 'みない', 'tx-s')}`,
  };
})();
