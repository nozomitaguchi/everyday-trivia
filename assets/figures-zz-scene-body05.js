// 場面の図：せの たかさ（ことば・てちょうの グラフ・あさと よる）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const r1 = n => +n.toFixed(1);
  const win = (x, y, w, h, c = '#cde2e8') => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="4" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const bars = (x, y, w, h) => `<path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${WHITE}" stroke-width="3"/>`;
  const moon = (x, y, r = 12) => `<path d="M${x} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + r * 0.3}A${r * 0.85} ${r * 0.85} 0 0 1 ${x} ${y - r}Z" fill="#f0dc92"/>`;
  const stars = (l, c = '#f6ecc4') => `<path d="${l.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`;
  const dash = (d, c = '#c9634e', w = 2) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="5 4" fill="none"/>`;
  const wood = h => `${bg(h, '#d3b088')}<path d="M0 ${h * 0.3}H320M0 ${h * 0.62}H320M0 ${h * 0.9}H320" stroke="#c39d73" stroke-width="2"/>`;
  // 音符
  const note = (x, y, c = '#4f6f8c') => `<ellipse cx="${x}" cy="${y}" rx="4" ry="3" transform="rotate(-20 ${x} ${y})" fill="${c}"/><path d="M${x + 3.5} ${y - 1}v-15q6 2 6 8" stroke="${c}" stroke-width="1.8" fill="none"/>`;
  const staff = (x, y, w) => `<path d="M${x} ${y}h${w}M${x} ${y + 5}h${w}M${x} ${y + 10}h${w}M${x} ${y + 15}h${w}M${x} ${y + 20}h${w}" stroke="#b9ae9c" stroke-width="1"/>`;
  const lens = (x, y, r, rot = 40) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${r}" y="-4.500" width="${r * 1.3}" height="9" rx="4" fill="#8a6449"/><circle r="${r}" fill="#dff0f5" opacity=".45"/><circle r="${r}" fill="none" stroke="#5d6c75" stroke-width="5"/><path d="M${-r * 0.6} ${r * 0.1}A${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.1} ${-r * 0.6}" transform="rotate(${-rot})" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;

  // ---------- ことば ----------
  const carp = (x, y, c, d, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -10Q28 -15 52 -7L72 -13L65 0L73 12L52 7Q26 13 0 9Z" fill="${c}"/><path d="M0 1Q28 5 52 1L68 0L73 12L52 7Q26 13 0 9Z" fill="${d}"/><path d="M22 -10q6 9 0 19M32 -9q6 8 0 17M42 -8q5 7 0 14" stroke="${WHITE}" stroke-width="2" fill="none" opacity=".8"/><circle cx="10" cy="-2" r="4.500" fill="${WHITE}"/><circle cx="10" cy="-2" r="2.200" fill="${INK}"/></g>`;
  add('htw-song', '320 214', 'うた せいくらべ は、さくしうんのあつし、さっきょくなかやましんぺい。5がつ5にちに、はしらのきずでせのたかさをくらべるうた', `
    ${bg(214, '#cfe3ea')}${cloud(204, 52, 0.7)}
    <path d="M150 152Q230 132 320 148V214H150Z" fill="#a9c79a"/>${tree(296, 172, 1.3)}
    <path d="M230 18V172" stroke="#b58a5c" stroke-width="4"/><circle cx="230" cy="17" r="5" fill="#e5b844"/>
    ${carp(232, 42, '#5a86ad', '#44698c', 1.12)}${carp(232, 78, '#cf6a55', '#ad4f3d', 0.92)}
    <rect width="122" height="180" fill="#f1e4cb"/><path d="M12 12H112V180H12Z" fill="#fbf6e8"/><path d="M12 12V180M45 12V180M79 12V180M12 54H112M12 96H112M12 138H112" stroke="#c9a27c" stroke-width="2.500"/>
    <path d="M0 176H176L200 214H0Z" fill="#b9bd84"/><path d="M0 176H176L179 181H0Z" fill="#8f9a63"/><path d="M96 180L84 214" stroke="#8f9a63" stroke-width="3"/>
    <rect width="190" height="14" fill="#a47a54"/><path d="M0 11H190V14H0Z" fill="#8a6449"/>
    <rect x="118" y="0" width="30" height="188" fill="#b98d62"/><rect x="139" y="0" width="9" height="188" fill="#9d744d"/>
    <path d="M118 94h21M118 109h21M118 126h21" stroke="#7a3b2c" stroke-width="3"/>
    ${shadow(96, 194, 24)}${shadow(171, 196, 20)}
    ${person(97, 194, 2.35, { top: '#e5b844', bottom: '#5a7ea0' })}
    ${person(170, 196, 1.85, { top: '#5f9f7f', bottom: '#8a6449', long: true, hair: '#6b4a35' })}
    ${tag(56, 34, '5がつ 5にち', null, null, 13)}${tag(60, 66, 'はしらの きず', 130, 94)}`);

  add('htw-1919', '320 212', 'しは1919ねんにできたとよくかかれるが、そのとしのきろくはたしかめられていない。たしかめられるいちばんふるいしゅっぱんは1923ねん5がつ28にちのがくふしゅう', `
    ${wood(212)}<path d="M0 0H156L148 176H0Z" fill="#b8987a" opacity=".5"/>
    <g transform="rotate(-7 74 100)"><rect x="28" y="58" width="98" height="84" fill="#a98863" opacity=".5"/><rect x="24" y="54" width="98" height="84" fill="#e9dfc8"/><rect x="31" y="61" width="52" height="8" fill="#bdb09a"/><path d="M31 77h36M31 84h36M31 91h36M31 98h36M31 105h36M31 112h36M31 119h36M31 126h36M74 119h40M74 126h40M90 63h25M90 69h25" stroke="#c9bda6" stroke-width="2.400"/><rect x="74" y="77" width="41" height="34" fill="#d3c7af"/></g>
    ${lens(84, 108, 27, 38)}<g class="lb">${T(84, 121, '？', 34, '#8a5a3a', 'middle', 700)}</g>
    <g transform="rotate(4 236 100)"><rect x="196" y="50" width="86" height="102" rx="3" fill="#8d6a48" opacity=".5"/><rect x="194" y="50" width="84" height="98" rx="2" fill="#f7efdc"/><rect x="190" y="46" width="84" height="98" rx="3" fill="#cf6a55"/><rect x="190" y="46" width="10" height="98" rx="3" fill="#ad4f3d"/><rect x="207" y="56" width="60" height="42" rx="3" fill="#fbf1d9"/>${staff(211, 68, 52)}${note(219, 85)}${note(233, 80)}${note(247, 76)}
    <circle cx="237" cy="121" r="16" fill="#e5b844"/><path d="M229 121l6 6l11 -12" stroke="${WHITE}" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    ${tag(74, 22, '1919ねん？', null, null, 13)}${tag(76, 164, 'きろく みつからず')}
    ${tag(228, 22, '1923ねん 5がつ 28にち', null, null, 11.5)}${tag(236, 164, 'がくふしゅう')}
    <rect y="182" width="320" height="30" fill="#b98f64"/>${T(160, 202, 'いいつたえ と たしかな きろく', 13, WHITE)}`);

  {
    const row = (i, c, d, w, txt, pic) => { const y = i * 56; return `<rect y="${y}" width="320" height="56" fill="${c}"/><rect y="${y + 48}" width="320" height="8" fill="${d}"/><g class="lb"><rect x="10" y="${y + 12}" width="80" height="28" rx="9" fill="${d}"/>${T(50, y + 31, w, 13.5, WHITE, 'middle', 700)}${T(99, y + 31, txt, 13, INK, 'start')}</g>${pic(y + 51)}`; };
    const v = (x, a, b) => `<path d="M${x - 4} ${a}h8M${x - 4} ${b}h8M${x} ${a}V${b}" stroke="#c9634e" stroke-width="2"/>`;
    add('htw-table', '320 224', 'ことばのまとめ。せ はせなかからしんちょうへ、せい はからだのおおきさ、しんちょう はからだのながさ、スタチャーはたったときのたかさ', `
      ${row(0, '#d9e7ef', '#5a86ad', 'せ', 'せなか → せの たかさ', y => `<path d="M250 ${y}V${y - 12}C250 ${y - 21} 256 ${y - 24} 264 ${y - 24}S278 ${y - 21} 278 ${y - 12}V${y}Z" fill="#6a98bd"/><path d="M257 ${y}V${y - 19}H271V${y}Z" fill="#e5b844"/><path d="M264 ${y - 17}V${y - 2}" stroke="#c4982f" stroke-width="1.500"/><rect x="260" y="${y - 28}" width="8" height="7" fill="#e3b792"/><circle cx="264" cy="${y - 36}" r="10" fill="#5a4334"/>${person(300, y, 0.95, { top: '#6a98bd' })}`)}
      ${row(1, '#f5dfc6', '#c9803f', 'せい', 'からだの おおきさ', y => person(262, y, 0.72, { top: '#e5b844', bottom: '#8a6449' }) + person(295, y, 1.16, { top: '#e09d62', bottom: '#5a5f70' }))}
      ${row(2, '#dbe9da', '#4f8a6b', 'しんちょう', 'からだの ながさ', y => person(278, y, 1.1, { top: '#5f9f7f' }) + v(302, y - 45, y))}
      ${row(3, '#e6deee', '#7d6a9c', 'スタチャー', 'たった ときの たかさ', y => `<rect x="244" y="${y - 13}" width="20" height="4" rx="1.500" fill="#a47a54"/><path d="M246 ${y - 10}V${y}M262 ${y - 10}V${y}" stroke="#a47a54" stroke-width="3"/>${person(288, y, 1.08, { top: '#9a86b8', bottom: '#5a5f70' })}${arrow(309, y - 42, 0, 30, '#c9634e', 5)}`)}`);
  }

  add('htw-look', '320 214', 'ほんやうたのほん、がっこうのおたよりで、せ、せい、しんちょう のどれがつかわれているかみる', `
    ${bg(214, '#f0dfc6')}<rect y="16" width="320" height="7" fill="#b98d62"/><rect y="148" width="320" height="66" fill="#c9a27c"/><rect y="148" width="320" height="6" fill="#dcb98f"/>
    ${[['#c9634e', 20, 9], ['#6a98bd', 30, 11], ['#5f9f7f', 42, 8]].map(([c, x, w]) => `<rect x="${x}" y="0" width="${w}" height="16" fill="${c}"/>`).join('')}${plant(290, 16)}
    ${shadow(60, 151, 50, 5)}${shadow(162, 151, 46, 5)}${shadow(262, 151, 46, 5)}
    <rect x="16" y="48" width="88" height="103" rx="3" fill="#b88a2c"/><rect x="13" y="46" width="88" height="103" rx="3" fill="#e5b844"/><rect x="13" y="46" width="9" height="103" rx="3" fill="#c9982f"/><rect x="29" y="56" width="65" height="24" rx="4" fill="${WHITE}"/>${staff(31, 98, 60)}${note(40, 115, '#8a4a3a')}${note(56, 109, '#8a4a3a')}${note(73, 104, '#8a4a3a')}
    <rect x="121" y="48" width="86" height="103" rx="3" fill="#44698c"/><rect x="118" y="46" width="86" height="103" rx="3" fill="#7eabcb"/><rect x="118" y="46" width="9" height="103" rx="3" fill="#5a86ad"/><rect x="138" y="56" width="50" height="24" rx="4" fill="${WHITE}"/><path d="M127 134Q165 114 204 132V146Q204 149 201 149H127Z" fill="#8fbf8a"/>${person(154, 142, 1.2, { top: '#cf6a55' })}${person(180, 143, 0.85, { top: '#e5b844', long: true })}
    <path d="M222 46H292L306 60V151H222Z" fill="${WHITE}"/><path d="M292 46V60H306Z" fill="#d8cfbd"/><path d="M232 118h64M232 128h64M232 138h42" stroke="#cfc5b2" stroke-width="2.500"/><rect x="229" y="88" width="70" height="21" rx="3" fill="#fbe6a8"/>
    <g class="lb">${T(61.5, 73, 'うたの ほん', 11.5)}${T(163, 73, 'えほん', 12.5)}${T(256, 73, 'おたより', 12.5)}${T(264, 103, 'しんちょう', 12.5, '#a84c39', 'middle', 700)}</g>
    ${tag(188, 186, 'せ・せい・しんちょう どれかな', null, null, 13)}${lens(35, 180, 15, 35)}`);

  // ---------- 成長曲線 ----------
  // 2023年の調査の、生まれたとき（45.2〜52.7）と 6さい（106.3〜123.2）を通るおび。t=0〜1
  const lo = t => 45.2 + 7.5 / 2 + 65.8 * Math.sqrt(t) - (3.75 + 4.7 * t), hi = t => lo(t) + 7.5 + 9.4 * t;
  const chart = (x, y, w, h) => {
    const X = t => r1(x + w * t), Y = c => r1(y - (c - 40) / 86 * h), ts = [0, 0.01, 0.03, 0.06, 0.1, 0.16, 0.23, 0.31, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];
    const line = f => ts.map(t => `${X(t)} ${Y(f(t))}`), at = (t, p = 0.5) => [X(t), Y(lo(t) + (hi(t) - lo(t)) * p)];
    let g = ''; for (let i = 1; i < 6; i++) g += `M${r1(x + w * i / 6)} ${y - h - 8}V${y}`; for (let i = 1; i < 6; i++) g += `M${x} ${r1(y - h * i / 5)}h${w}`;
    return { X, Y, at, svg: `<path d="${g}" stroke="#e4dcc8" stroke-width="1"/><path d="M${line(hi).join('L')}L${line(lo).reverse().join('L')}Z" fill="#8ec5a6"/><path d="M${line(lo).join('L')}" stroke="#5f9f7f" stroke-width="2.500" fill="none"/><path d="M${x} ${y - h - 10}V${y}H${x + w}" stroke="#8a7a69" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>` };
  };
  const dots = (l, join = true) => `${join ? `<path d="M${l.map(p => p.join(' ')).join('L')}" stroke="#c9634e" stroke-width="3" fill="none" stroke-linejoin="round"/>` : ''}${l.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.500" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="4" fill="#c9634e"/>`).join('')}`;
  // 小さな顔をまとめてかく
  const faces = (l, d = 8.6) => `<path d="${l.map(([x, y]) => `M${r1(x)} ${r1(y)}h0`).join('')}" stroke="#f3cfae" stroke-width="${d}" stroke-linecap="round"/><path d="${l.map(([x, y]) => `M${r1(x - d / 2)} ${r1(y)}a${d / 2} ${d / 2} 0 0 1 ${d} 0q${-d / 2} -2.500 ${-d} 0`).join('')}" fill="#5a4334"/><path d="${l.map(([x, y]) => `M${r1(x - 1.6)} ${r1(y + 0.9)}h0M${r1(x + 1.6)} ${r1(y + 0.9)}h0`).join('')}" stroke="${INK}" stroke-width="1.300" stroke-linecap="round"/>`;

  {
    const clinic = (x, c, d) => `<rect x="${x - 27}" y="72" width="54" height="50" fill="#f8efdc"/><rect x="${x + 17}" y="72" width="10" height="50" fill="#e4d4b6"/><path d="M${x - 31} 73L${x} 54L${x + 31} 73Z" fill="${c}"/><path d="M${x} 54L${x + 31} 73H${x + 20}Z" fill="${d}"/><rect x="${x + 7}" y="80" width="5" height="42" fill="#c9a27c"/><path d="M${x + 7} 86h3M${x + 7} 94h3M${x + 7} 102h3M${x + 7} 110h3" stroke="${WHITE}" stroke-width="1.500"/><rect x="${x - 10}" y="85" width="20" height="3" fill="#8a6449"/>`;
    add('htc-survey', '320 220', 'てちょうのグラフはくにのにゅうようじしんたいはついくちょうさのけっかからつくる。おおむね10ねんごと。2023ねんのちょうさは、コロナでのびて13ねんぶり', `
      ${bg(220, '#dcebee')}${cloud(198, 58, 0.8)}
      <path d="M0 100Q90 82 170 98T320 92V220H0Z" fill="#b5cfa5"/><rect y="118" width="320" height="50" fill="#cbb995"/><path d="M50 146H140" stroke="${WHITE}" stroke-width="3"/><path d="M140 146H257" stroke="${WHITE}" stroke-width="3" stroke-dasharray="6 6"/>
      ${clinic(50, '#c9634e', '#a84c39')}${clinic(140, '#5f9f7f', '#4a8468')}${clinic(257, '#6a98bd', '#4f7a9e')}
      ${person(48, 121, 0.8, { top: '#e5b844' })}${person(138, 121, 0.8, { top: '#cf6a55', long: true })}${person(255, 121, 0.8, { top: '#5f9f7f' })}
      ${[50, 140, 257].map(x => `<circle cx="${x}" cy="146" r="6" fill="#c9634e"/><circle cx="${x}" cy="146" r="2.500" fill="${WHITE}"/>`).join('')}
      ${tag(50, 40, '2000')}${tag(140, 40, '2010')}${tag(257, 40, '2023')}${tag(95, 146, '10ねん')}${tag(198, 146, '13ねん')}
      ${tag(199, 102, 'コロナで', null, null, 11.5)}${tag(199, 122, 'みおくり', null, null, 11.5)}
      <rect y="168" width="320" height="52" fill="#b99f78"/>
      <rect x="258" y="164" width="46" height="50" rx="3" fill="#e3a3aa"/><rect x="263" y="169" width="38" height="40" fill="${WHITE}"/><path d="M267 200Q276 180 298 174V184Q280 188 267 203Z" fill="#8ec5a6"/><path d="M267 173V204H298" stroke="#8a7a69" stroke-width="1.600" fill="none"/>
      ${T(116, 199, 'くにの ちょうさ から グラフを つくる', 11.8, WHITE)}${arrow(250, 194, 90, 10, WHITE, 7)}`);
  }

  {
    // 100人。せの高さは正規分布のならび
    const q = p => { const s = p < 0.5 ? -1 : 1, t = Math.sqrt(-2 * Math.log(Math.min(p, 1 - p))); return s * (t - (2.515517 + 0.802853 * t + 0.010328 * t * t) / (1 + 1.432788 * t + 0.189269 * t * t + 0.001308 * t ** 3)); };
    // 25人ずつ 4れつ。上のれつの左が1ばんめ
    const B = [80, 126, 172, 220], X = n => 16 + ((n - 1) % 25) * 12, Y = n => B[Math.floor((n - 1) / 25)], tall = n => 20 + q((n - 0.5) / 100) * 3, top = n => r1(Y(n) - tall(n)), hot = [3, 50, 97];
    const cs = ['#d9b27c', '#8fb3cb', '#94bd9f', '#cfa1a6', '#b0a3c4'], all = [...Array(100)].map((_, i) => i + 1), col = { 3: '#c9634e', 50: '#4f7fa8', 97: '#c9634e' };
    const body = (l, c) => `<path d="${l.map(n => `M${X(n)} ${r1(top(n) + 9)}V${Y(n) - 2.5}`).join('')}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
    add('htc-percentile', '320 240', 'パーセンタイルは、100にんをひくいじゅんにならべたとき、なんばんめにあたるか、というかぞえかた', `
      ${bg(240, '#dcebee')}${B.map((y, i) => `<rect y="${y - 5}" width="320" height="${240 - y + 5}" fill="${['#a9c79a', '#b9d1a4', '#a9c79a', '#b9d1a4'][i]}"/>`).join('')}
      ${cs.map((c, k) => body(all.filter(n => n % 5 === k && !hot.includes(n)), c)).join('')}${hot.map(n => body([n], col[n])).join('')}
      ${faces(all.map(n => [X(n), top(n) + 4.5]), 9)}
      ${hot.map(n => `<path d="M${X(n)} ${top(n) - 1}l-4 -6h8z" fill="${col[n]}"/><g class="lb"><circle cx="${X(n)}" cy="${top(n) - 14}" r="10" fill="${col[n]}"/>${T(X(n), r1(top(n) - 9.4), n, 13, '#fff', 'middle', 700)}</g>`).join('')}
      ${tag(182, 18, '100にんを ひくい じゅんに、なんばんめ？', null, null, 12)}`);
  }

  {
    const c = chart(32, 194, 246, 158), pts = [], out = [];
    for (let st = 9; pts.length < 94; st -= 0.01) {
      pts.length = 0;
      for (let x = c.X(0.02); x < c.X(0.99); x += st) { const t = (x - 32) / 246, a = c.Y(hi(t)) + 4.6, b = c.Y(lo(t)) - 5, n = Math.floor((b - a) / st) + 1; for (let k = 0; k < n; k++) pts.push([x, n > 1 ? a + (b - a) * k / (n - 1) : (a + b) / 2]); }
    }
    pts.splice(0, pts.length - 94); // 左の せまい ところの 分を へらして ちょうど 94にん
    for (const t of [0.25, 0.52, 0.8]) { out.push([c.X(t), c.Y(hi(t)) - 9], [c.X(t + 0.08), c.Y(lo(t + 0.08)) + 10]); }
    add('htc-band', '320 236', 'おびのなかには、かくつき・ねんれいの94パーセントのこどものあたいがはいる。3パーセンタイルから97パーセンタイルのあいだ', `
      ${bg(236, '#e3a3aa')}<rect y="206" width="320" height="30" fill="#c98790"/><rect x="10" y="10" width="300" height="196" rx="5" fill="#fdf8ea"/><rect x="302" y="10" width="8" height="196" rx="4" fill="#e6dcc6"/>
      ${c.svg}${faces(pts, 6.8)}<g opacity=".8">${faces(out, 6.8)}</g>
      <g class="lb">${T(283, c.Y(hi(1)) + 5, '97', 13, '#3d7d5c', 'start', 700)}${T(283, c.Y(lo(1)) + 5, '3', 13, '#3d7d5c', 'start', 700)}</g>
      ${tag(196, 172, '100にんのうち 94にん', c.X(0.42), c.Y(lo(0.42)) - 5, 12.5)}${T(160, 226, '3ばんめ〜97ばんめ', 14, WHITE, 'middle', 700)}`);
  }

  {
    // 1cm = 1.25px。赤ちゃんは板に頭をつけてねる
    const K = 1.25, bx = 24, baby = (y, cm, c, d) => { const L = cm * K; return `<path d="M${bx + 14} ${y - 8}H${bx + L - 7}Q${bx + L} ${y - 7} ${r1(bx + L)} ${y}Q${bx + L} ${y + 8} ${bx + L - 7} ${y + 8}H${bx + 14}Z" fill="${c}"/><path d="M${bx + 14} ${y + 2}H${r1(bx + L - 0.5)}Q${bx + L} ${y + 8} ${bx + L - 7} ${y + 8}H${bx + 14}Z" fill="${d}"/><circle cx="${bx + 11}" cy="${y}" r="11" fill="#f3cfae"/><path d="M${bx + 9} ${y - 10.800}A11 11 0 0 0 ${bx + 9} ${y + 10.800}Q${bx + 3} ${y} ${bx + 9} ${y - 10.800}Z" fill="#6b4a35"/><path d="M${bx + 13} ${y - 5}v2.600M${bx + 13} ${y + 2.500}v2.600" stroke="${INK}" stroke-width="1.500" stroke-linecap="round"/><circle cx="${bx + 17}" cy="${y - 6}" r="1.800" fill="#e3aab2"/><circle cx="${bx + 17}" cy="${y + 6}" r="1.800" fill="#e3aab2"/>`; };
    const a = 45.2 * K, b = 52.7 * K, fy = 204, y1 = r1(fy - 123.2 * K), y2 = r1(fy - 106.3 * K);
    add('htc-width', '320 254', 'おびのはばはとしとともにひろがる。うまれたときのおとこのこは45.2から52.7センチではば7.5センチ、6さいでは106.3から123.2センチではば16.9センチ', `
      ${bg(254, '#f3e6d6')}<rect x="0" y="${fy}" width="320" height="50" fill="#d8bd97"/><rect x="150" width="170" height="${fy}" fill="#dcebee"/><rect y="${fy - 3}" width="320" height="5" fill="${WHITE}"/>
      <rect x="12" y="78" width="112" height="106" rx="8" fill="#b7cfdb"/><rect x="12" y="74" width="112" height="104" rx="8" fill="#e4eff2"/><rect x="15" y="80" width="9" height="92" rx="2" fill="#b98d62"/>
      <rect x="${r1(bx + a)}" y="66" width="${r1(b - a)}" height="116" fill="#8ec5a6"/>${baby(104, 45.2, '#e5b844', '#cda033')}${baby(148, 52.7, '#8fb8d2', '#6a98bd')}
      ${dash(`M${r1(bx + a)} 66V182M${r1(bx + b)} 66V182`, '#4a8468', 1.500)}
      <rect x="152" y="${y1}" width="168" height="${r1(y2 - y1)}" fill="#8ec5a6"/>
      ${shadow(196, fy + 6, 27)}${shadow(277, fy + 6, 31)}${person(196, fy, 106.3 * K / 41, { top: '#e5b844', bottom: '#5a7ea0' })}${person(277, fy, 123.2 * K / 41, { top: '#6a98bd', bottom: '#6b5a4c', hair: '#3f3a36' })}
      ${dash(`M152 ${y1}H320M152 ${y2}H320`, '#4a8468', 1.500)}
      ${arrow(148, 128, 90, 12, '#e09d62', 9)}
      ${tag(62, 40, 'はば 7.5cm', r1(bx + (a + b) / 2), 74, 13)}${tag(222, 24, 'はば 16.9cm', 236, 60, 13)}
      ${tag(72, 222, 'うまれたとき')}${T(72, 246, '45.2〜52.7cm', 12.5)}${tag(236, 222, '6さい')}${T(236, 246, '106.3〜123.2cm', 12.5)}`);
  }

  {
    const M = [49, 75, 85.4, 93.3, 100.2, 106.7, 113.3, 119.6, 125.3, 130.9, 136.4, 142.2, 149.1, 156.5, 162.8, 167.1, 169.4, 170.5, 170.8], S = [2.1, 2.6, 3, 3.5, 3.9, 4.3, 4.7, 5, 5.3, 5.6, 5.9, 6.6, 7.6, 7.8, 6.8, 6.1, 5.9, 5.8, 5.8];
    const X = i => 34 + i * 11.6, Y = c => r1(182 - (c - 40) * 1.06), L = k => M.map((m, i) => `${r1(X(i))} ${Y(m + k * S[i])}`).join('L');
    const lab = ['+2', '+1', 'へいきん', '-1', '-2'], cl = ['#8fa9b8', '#8fa9b8', '#4f7fa8', '#8fa9b8', '#8fa9b8'];
    add('htc-sd', '320 238', 'がっかいのせいちょうきょくせんは、へいきんと、ばらつきのものさしSDでせんをひいている', `
      ${bg(238, '#cfe0d6')}<rect y="206" width="320" height="32" fill="#b9a07c"/><rect y="202" width="320" height="5" fill="${WHITE}"/>
      <rect x="14" y="12" width="296" height="182" rx="5" fill="#9fb5a8"/><rect x="11" y="8" width="296" height="182" rx="5" fill="#fdf8ea"/><rect x="138" y="3" width="44" height="11" rx="4" fill="#7d8f99"/>
      <path d="M92 22V182M150 22V182M208 22V182M34 62H243M34 102H243M34 142H243" stroke="#e8e0cd"/>
      <path d="M${L(2)}L${L(-2).split('L').reverse().join('L')}Z" fill="#d5e6ee"/>
      ${[2, 1, -1, -2].map(k => `<path d="M${L(k)}" stroke="#8fa9b8" stroke-width="1.600" fill="none"/>`).join('')}<path d="M${L(0)}" stroke="#4f7fa8" stroke-width="3.400" fill="none" stroke-linejoin="round"/>
      <path d="M34 18V182H243" stroke="#8a7a69" stroke-width="3" fill="none"/>
      ${[2, 1, 0, -1, -2].map((k, i) => `<path d="M${r1(X(18))} ${Y(M[18] + k * 5.8)}L254 ${20 + i * 17}" stroke="${cl[i]}" stroke-width="1.300"/><g class="lb">${T(257, 24.500 + i * 17, lab[i], 11.8, i === 2 ? '#3f6d95' : '#5c6d77', 'start', 700)}</g>`).join('')}
      ${person(60, 227, 0.62, { top: '#e5b844' })}${person(160, 229, 1.1, { top: '#cf6a55', long: true })}${person(238, 231, 1.48, { top: '#6a98bd' })}
      ${tag(152, 164, '0〜18さい')}${tag(88, 36, 'ものさし SD', r1(X(13)), Y(160.4), 12)}`);
  }

  {
    // 1つの顔が1人。-3SD から 0.5SD きざみで、あわせて 100人
    const N = [1, 2, 5, 9, 15, 19, 18, 15, 9, 5, 1, 1], inn = [], off = [];
    N.forEach((n, i) => { for (let k = 0; k < n; k++) { const last = k === n - 1 && n % 2; (i < 2 || i > 9 ? off : inn).push([22 + i * 24 + (last ? 6 : (k % 2) * 11.5), 164 - Math.floor(k / 2) * 11.4]); } });
    add('htc-minus2', '320 226', 'マイナス2SDからプラス2SDのあいだにやく95パーセントのこどもがはいり、マイナス2SDいかは100にんのうち2から3にんくらい', `
      ${bg(226, '#dcebee')}${cloud(272, 34, 0.8)}<rect x="64" y="40" width="192" height="134" fill="#b9d8c2"/><rect y="170" width="320" height="56" fill="#c4ae86"/><rect x="64" y="170" width="192" height="7" fill="#5f9f7f"/><rect y="170" width="64" height="7" fill="#d9925a"/><rect x="256" y="170" width="64" height="7" fill="#a9977a"/>
      ${faces(inn, 10.4)}${faces(off, 10.4)}
      ${dash('M64 46V186M256 46V186', '#4f6f5c', 2)}
      ${tag(64, 196, '-2SD', null, null, 12.5)}${tag(256, 196, '+2SD', null, null, 12.5)}
      ${tag(160, 24, 'やく 95%', null, null, 17)}<path d="M66 44H254" stroke="#4f8a6b" stroke-width="3"/><path d="M73 38L65 44L73 50M247 38L255 44L247 50" stroke="#4f8a6b" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${T(160, 201, '100にん', 13, WHITE, 'middle', 700)}
      <g class="lb"><rect x="4" y="4" width="68" height="35" rx="10" fill="${WHITE}"/>${T(38, 18, '100にんに', 11.5)}${T(38, 33, '2〜3にん', 12.5, '#b0592a', 'middle', 700)}</g>${arrow(34, 150, 180, 92, '#d9803f', 7)}`);
  }

  {
    const c = chart(62, 172, 210, 128), P = [0.08, 0.27, 0.48, 0.7, 0.92].map((t, i) => c.at(t, [0.42, 0.46, 0.44, 0.48, 0.46][i])), [px, py] = P[4];
    add('htc-line', '320 224', '1かいのあたいより、なんかいかのてんをつないでせんのかたちをみる', `
      ${wood(224)}<rect x="38" y="20" width="254" height="172" rx="4" fill="#a98863" opacity=".55"/><rect x="34" y="14" width="254" height="172" rx="4" fill="#fdf8ea"/>
      ${c.svg}${dots(P)}
      <g transform="translate(${px + 4} ${py + 4}) rotate(-52)"><path d="M0 0L-7 17H7Z" fill="#f0d3a8"/><path d="M0 0L-2.500 6H2.500Z" fill="#c9634e"/><rect x="-7" y="17" width="14" height="68" fill="#5a86ad"/><rect x="-7" y="17" width="5" height="68" fill="#7eabcb"/></g>
      <g transform="translate(26 176) rotate(24)"><rect x="-17" y="-8" width="34" height="18" rx="4" fill="#e9e2d4"/><rect x="-17" y="-8" width="19" height="18" rx="3" fill="#6a98bd"/></g>
      ${tag(168, 204, 'てんを つないで かたちを みる', null, null, 13)}`);
  }

  // おとうさん・おかあさん（この記事の中では同じ服）
  const dad = { top: '#6b7f8c', bottom: '#4a4f5c', hair: '#3f3a36' }, mom = { top: '#9a86b8', bottom: '#6b5a70', long: true, hair: '#6b4a35' };
  add('htc-parents', '320 226', 'りょうしんのしんちょうから、こどもがおとなになったときのしんちょうのめやすをけいさんするしきがある。1970ねんにイギリスのタナーたち、2007ねんににほんのこどもむけにみなおされた', `
    ${room(226, 176, '#efe0c8', '#cfae84')}${win(20, 26, 40, 34)}${bars(20, 26, 40, 34)}
    <ellipse cx="78" cy="196" rx="70" ry="11" fill="#a9c1b0"/>${person(52, 196, 3, dad)}${person(108, 197, 2.65, mom)}
    ${arrow(178, 118, 90, 22, '#e09d62', 10)}
    <path d="M190 30Q190 22 198 22H300Q308 22 308 30V196H190Z" fill="#dcebee"/><rect x="190" y="182" width="118" height="14" fill="#b5cfa5"/>
    <rect x="290" y="74" width="9" height="116" fill="#e5b844"/><path d="M290 82h5M290 94h5M290 106h5M290 118h5M290 130h5M290 142h5M290 154h5M290 166h5M290 178h5" stroke="${INK}" stroke-width="1.300"/>
    <g transform="translate(248 190) scale(2.800)"><path d="M-5.600 -14H5.600L5 0H.8L0 -10L-.8 0H-5Z" fill="#8aa7b5"/><path d="M-6 -21.500L-8.600 -13.500M6 -21.500L8.600 -13.500" stroke="#9cb8c5" stroke-width="4" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12H-7L-7.200 -20Q-7 -23.500 -5 -24Z" fill="#9cb8c5"/><circle cy="-31.500" r="9" fill="#9cb8c5"/></g>
    ${dash('M222 77H299')}${T(248, 114, '？', 28, WHITE, 'middle', 700)}
    ${tag(248, 36, 'おとなに なったら', null, null, 11.5)}${tag(248, 60, 'めやす ？cm', null, null, 12.5)}
    ${tag(80, 213, 'ちち と はは')}${tag(238, 213, '1970・2007ねん')}`);

  {
    const op = (x, y, s, z = 22) => T(x, y, s, z, INK, 'middle', 700);
    const r = (y, c, d, name, kid, sg, w, tc) => `<rect y="${y}" width="320" height="108" fill="${c}"/><rect y="${y + 74}" width="320" height="34" fill="${d}"/>
      ${shadow(42, y + 78, 18)}${person(42, y + 78, 1.62, kid)}${shadow(125, y + 78, 15)}${person(125, y + 78, 1.62, dad)}${shadow(181, y + 78, 14)}${person(181, y + 78, 1.46, mom)}
      <g class="lb">${op(76, y + 58, '＝', 18)}${op(97, y + 60, '(', 34)}${op(153, y + 57, '＋', 17)}${op(224, y + 57, sg + '13', 22)}${op(256, y + 60, ')', 34)}${op(287, y + 57, '÷2', 21)}</g>
      ${tag(48, y + 93, name)}${T(125, y + 97, 'ちち', 12.5)}${T(181, y + 97, 'はは', 12.5)}<g class="lb"><rect x="212" y="${y + 81}" width="100" height="22" rx="11" fill="${tc}"/>${T(262, y + 96.500, `はば ±${w}cm`, 13, WHITE, 'middle', 700)}</g>`;
    add('htc-target', '320 246', 'もくひょうしんちょうのしき。おとこのこは、ちちとははのしんちょうに13をたして2でわる、プラスマイナス9センチ。おんなのこは13をひいて2でわる、プラスマイナス8センチ', `
      ${r(0, '#dcebee', '#b7cfdb', 'おとこのこ', { top: '#6a98bd', bottom: '#8a6449' }, '＋', 9, '#4f7fa8')}
      ${r(108, '#f5e0dc', '#e0bdb6', 'おんなのこ', { top: '#e5b844', bottom: '#c9634e', long: true }, '−', 8, '#b8606a')}
      <rect y="216" width="320" height="30" fill="#8a7a69"/>${T(160, 236, '2007ねん にほんの こども むけ', 13, WHITE)}`);
  }

  add('htc-siblings', '320 222', 'これはめやす。おなじりょうしんからうまれたきょうだいでも、しんちょうはちがう', `
    ${bg(222, '#d7e9ee')}${sun(290, 30, 12)}${cloud(150, 28, 0.8)}<path d="M0 142Q80 122 170 138T320 130V222H0Z" fill="#a9c79a"/>
    <path d="M10 70H122V176H10Z" fill="#f3e2c4"/><path d="M0 74L66 34L132 74Z" fill="#c98a5a"/><path d="M66 34L132 74H118L62 40Z" fill="#a9703f"/><rect x="100" y="88" width="16" height="20" rx="2" fill="#a9cfe0"/>
    <path d="M0 172H320V222H0Z" fill="#cdbb8f"/>${tree(306, 172, 1.500)}
    ${shadow(42, 194, 24)}${shadow(92, 195, 22)}${person(42, 194, 2.750, dad)}${person(92, 195, 2.450, mom)}
    ${shadow(166, 195, 20)}${shadow(216, 195, 15)}${shadow(262, 195, 17)}
    ${person(166, 195, 2.300, { top: '#5f9f7f', bottom: '#6b5a4c' })}${person(216, 195, 1.500, { top: '#e09d62', bottom: '#5a7ea0', long: true, hair: '#6b4a35' })}${person(262, 195, 1.850, { top: '#e5b844', bottom: '#4f6f8c' })}
    ${dash('M146 100H186M200 133H232M244 119H280')}
    ${tag(67, 210, 'りょうしん')}${tag(222, 72, 'きょうだいでも ちがう', null, null, 13)}`);

  {
    const c = chart(58, 172, 204, 130), P = [0.08, 0.32, 0.56, 0.8].map((t, i) => c.at(t, [0.62, 0.6, 0.62, 0.6][i])), m = (t, dx) => { const x = c.X(t) + dx, a = c.Y(hi(t)), b = c.Y(lo(t)); return `<path d="M${x - 5} ${a}h10M${x - 5} ${b}h10M${x} ${a}V${b}" stroke="#3f6d95" stroke-width="3.400" stroke-linecap="round"/>`; };
    add('htc-look', '320 232', 'てちょうのグラフにかいたてんが、おびのどのあたりにあって、おびとおなじかたむきですすんでいるかみる。うまれたときと6さいでおびのはばをくらべる', `
      ${bg(232, '#b9cfae')}<path d="M0 40H320M0 100H320M0 160H320M0 220H320M40 0V232M110 0V232M180 0V232M250 0V232" stroke="#c9dcc0" stroke-width="12"/>
      <rect x="22" y="14" width="284" height="188" rx="8" fill="#7f9977" opacity=".6"/><rect x="18" y="8" width="284" height="188" rx="8" fill="#e3a3aa"/><rect x="18" y="8" width="12" height="188" rx="6" fill="#c98790"/><rect x="36" y="16" width="258" height="172" rx="3" fill="#fdf8ea"/>
      ${c.svg}${dots(P, false)}${m(0, 0)}${m(1, 0)}
      ${tag(88, 184, 'うまれたとき')}${tag(262, 184, '6さい')}
      ${tag(74, 92, 'はば？', 58, c.Y(49), 12.5)}${tag(262, 98, 'はば？', c.X(1), c.Y(110), 12.5)}
      <g transform="translate(${P[2][0]} ${P[2][1] + 14})"><path d="M-12 78L-9 30Q-10 24 -5 22L-3 -2Q0 -7 4 -2L5 20Q22 20 24 34L26 78Z" fill="#f3cfae"/><path d="M12 24Q23 24 24 34L26 78H16Z" fill="#e3b792"/><path d="M-1.500 -2Q0 -4.500 2.500 -2L2 3H-1.200Z" fill="#fbe6da"/><path d="M-15 62H30V150H-15Z" fill="#6a98bd"/></g>`);
  }

  // ---------- あさと よる ----------
  const pj = { top: '#8fb8d2', bottom: '#6a98bd', long: true, hair: '#6b4a35' };
  add('htm-day', '320 220', 'たったときのしんちょうは、あさおきてから、ついかんばんのあつさがへったりせぼねのカーブがふかくなったりして、1センチからすうセンチへる', `
    <rect width="160" height="220" fill="#f7e6c4"/><rect x="160" width="160" height="220" fill="#5b6288"/><rect y="180" width="160" height="40" fill="#d3b088"/><rect x="160" y="180" width="160" height="40" fill="#6f6470"/><rect y="176" width="160" height="5" fill="${WHITE}"/><rect x="160" y="176" width="160" height="5" fill="#8a8fb0"/>
    ${win(14, 22, 44, 50, '#bfe0ec')}${sun(36, 44, 10)}${bars(14, 22, 44, 50).replace('M36 22v50', '')}
    <rect x="258" y="96" width="52" height="58" rx="4" fill="#8a8fb0"/><rect x="262" y="100" width="44" height="50" fill="#2f3658"/>${moon(286, 124, 11)}${stars([[270, 110], [299, 110], [271, 140]])}
    ${shadow(104, 196, 34)}${shadow(212, 196, 32, 4.500, 0.3)}${person(104, 196, 3.400, pj)}${person(212, 196, 3.180, pj)}
    ${dash('M66 56.600H292', '#c9634e', 2.200)}${dash('M176 65.600H292', '#f0dc92', 2.200)}
    ${arrow(280, 65, 180, 16, '#f0a56a', 7)}
    ${tag(270, 30, '1〜すうcm')}${tag(104, 210, 'あさ', null, null, 13)}${tag(212, 210, 'よる', null, null, 13)}`);

  {
    // 上：ものさしの拡大（1mm = 4px）、下：8人
    const ks = [[1, '#6b7f8c', 0], [1.08, '#c98a5a', 0], [0.98, '#5f9f7f', 1], [1.1, '#6a98bd', 0], [1.02, '#9a86b8', 1], [1.12, '#8a6449', 0], [0.97, '#cf6a55', 1], [1.06, '#5a7ea0', 0]];
    let t = ''; for (let i = 0; i <= 24; i++) t += `M150 ${30 + i * 4}h${i % 5 ? 7 : 13}`;
    add('htm-19mm', '320 226', '1985ねんのけんきゅう。わかいおとな8にんで、あさとよるのさはへいきん19.3ミリ、しんちょうの1.1パーセント', `
      ${bg(226, '#d5e3e0')}<rect y="196" width="320" height="30" fill="#a9b8b3"/><rect y="192" width="320" height="5" fill="${WHITE}"/>
      <rect x="22" y="14" width="284" height="124" rx="8" fill="#9fb5b0"/><rect x="18" y="10" width="284" height="124" rx="8" fill="#fdf8ea"/>
      <rect x="150" y="22" width="34" height="106" fill="#e5b844"/><rect x="176" y="22" width="8" height="106" fill="#cda033"/><path d="${t}" stroke="${INK}" stroke-width="1.300"/>
      <rect x="86" y="30" width="64" height="77.200" fill="#f6d3bd" opacity=".7"/>
      <path d="M86 30H190" stroke="#c9634e" stroke-width="3"/><path d="M86 107.200H190" stroke="#4f6f9c" stroke-width="3"/>
      ${arrow(118, 105, 180, 62, '#e09d62', 9)}
      ${tag(54, 30, 'あさ', 90, 30, 13)}${tag(54, 107, 'よる', 90, 107.2, 13)}
      <g class="lb">${T(242, 50, 'へいきん', 13)}${T(242, 78, '19.3mm', 23, '#b8503c', 'middle', 700)}${T(247, 100, 'しんちょうの 1.1%', 11.5)}</g>
      ${ks.map(([s, c, l], i) => person(28 + i * 26.500, 204, s, { top: c, long: !!l, hair: ['#3f3a36', '#6b4a35', '#5a4334'][i % 3] })).join('')}
      ${tag(272, 168, '1985ねん')}${tag(272, 190, '8にん')}`);
  }

  {
    // 横：1時間 = 15px（16時間）、たて：ちぢむぶん全体 = 100px
    const f = h => h <= 1 ? 54 * (1 - Math.exp(-2.4 * h)) / (1 - Math.exp(-2.4)) : 54 + 46 * (1 - Math.exp(-(h - 1) / 4.500)) / (1 - Math.exp(-15 / 4.500));
    const pt = [0, 0.15, 0.3, 0.5, 0.75, 1, 1.5, 2.5, 4, 6, 8, 11, 16].map(h => `${r1(50 + h * 15)} ${r1(46 + f(h))}`).join('L');
    add('htm-first-hour', '320 226', 'ちぢむぶんの54パーセントは、おきてからさいしょの1じかんのうちにおきていた', `
      <defs><linearGradient id="f-htm-first-hour-x"><stop offset="0" stop-color="#fae3bd"/><stop offset=".3" stop-color="#d2e8f0"/><stop offset=".65" stop-color="#c3dcea"/><stop offset=".85" stop-color="#8d8fb5"/><stop offset="1" stop-color="#4a5080"/></linearGradient></defs>
      <rect width="320" height="226" fill="url(#f-htm-first-hour-x)"/>${sun(172, 34, 12)}${cloud(222, 48, 0.7)}${moon(296, 36, 11)}${stars([[274, 22], [306, 66], [272, 58]])}
      <path d="M${pt}V166H50Z" fill="#8fb583"/><path d="M50 46L${pt.split('L').slice(0, 6).join('L')}V166H50Z" fill="#e8a06c"/>
      <path d="M${pt}" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linejoin="round"/>
      <rect y="166" width="320" height="60" fill="#c4a67c"/><path d="M50 166H290" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>
      ${dash('M65 100H196M50 46H112', '#a84c39', 1.800)}<path d="M104 50V96M98 58L104 49L110 58M98 88L104 97L110 88" stroke="#a84c39" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${tag(203, 80, 'はじめの 1じかんで 54%', null, null, 12.5)}
      ${tag(30, 24, 'たかい', 50, 46, 12)}
      <path d="M50 172V178H65V172" stroke="#a84c39" stroke-width="2.500" fill="none"/>${tag(57, 194, '1じかん')}${tag(200, 194, 'ひるま → よる')}`);
  }

  add('htm-night', '320 222', 'よる、ねているあいだのぜんはんで、ちぢんだぶんのやく70パーセントがもどった', `
    ${bg(222, '#525a86')}<rect y="156" width="320" height="66" fill="#5d5266"/><rect y="152" width="320" height="5" fill="#8a8fb0"/>
    <rect x="86" y="16" width="70" height="56" rx="4" fill="#8a8fb0"/><rect x="91" y="21" width="60" height="46" fill="#2a3152"/>${moon(120, 44, 13)}${stars([[101, 30], [142, 34], [102, 57], [140, 58]])}
    <rect x="12" y="86" width="9" height="78" rx="3" fill="#a47a54"/><rect x="196" y="112" width="8" height="52" rx="3" fill="#8a6449"/><rect x="18" y="132" width="182" height="20" fill="#b98d62"/><rect x="18" y="146" width="182" height="6" fill="#8a6449"/><rect x="20" y="118" width="178" height="16" rx="5" fill="#e9e4d8"/>
    <rect x="22" y="104" width="52" height="18" rx="9" fill="${WHITE}"/>
    <circle cx="54" cy="98" r="17" fill="#f3cfae"/><path d="M37 101C33 82 46 78 56 79C66 80 72 88 71 95C62 88 50 88 45 96C43 101 40 103 37 101Z" fill="#6b4a35"/><path d="M50 100q3 3 6 0M61 100q3 3 6 0" stroke="${INK}" stroke-width="1.700" fill="none" stroke-linecap="round"/><circle cx="50" cy="106" r="2.500" fill="#e3aab2"/><circle cx="66" cy="106" r="2.500" fill="#e3aab2"/>
    <path d="M70 128C70 108 82 102 104 102C140 102 176 104 190 116Q198 122 198 138H70Z" fill="#6a98bd"/><path d="M70 138C74 126 130 128 198 126V138Z" fill="#5583a8"/><path d="M70 128C70 110 80 103 92 102C86 110 84 120 84 138H70Z" fill="#a9c9de"/>
    <rect x="234" y="26" width="56" height="110" rx="10" fill="#39406a"/><rect x="239" y="31" width="46" height="100" rx="6" fill="#dfe3ec"/><path d="M239 61H285V125Q285 131 279 131H245Q239 131 239 125Z" fill="#ec9fa0"/><path d="M239 61H285V67H239Z" fill="#f6bcb9"/><path d="M239 41h7M239 51h7M239 61h7M239 71h7M239 81h7M239 91h7M239 101h7M239 111h7M239 121h7" stroke="#8a6a72" stroke-width="1.300"/>
    <g class="lb">${T(265, 101, '70%', 16, '#7a2f35', 'middle', 700)}</g>${arrow(301, 62, 0, 48, '#f0a56a', 7)}${tag(262, 150, 'もどる', null, null, 13)}
    <rect x="22" y="176" width="180" height="12" rx="6" fill="#39406a"/><path d="M28 176H112V188H28A6 6 0 0 1 28 176Z" fill="#f0dc92"/><path d="M112 172V192" stroke="${WHITE}" stroke-width="2"/>${tag(70, 206, 'ねむりの まえはん', 70, 182)}`);

  // せぼねの部品：骨（たて h）とクッション
  const bone = (x, y, w, h) => `<rect x="${r1(x - w / 2)}" y="${r1(y)}" width="${w}" height="${h}" rx="${r1(h * 0.28)}" fill="#f6ead0"/><rect x="${r1(x + w * 0.18)}" y="${r1(y)}" width="${r1(w * 0.32)}" height="${h}" rx="${r1(h * 0.28)}" fill="#dcc9a2"/>`;
  {
    // 首の2つ目〜腰の5つ目の骨 23こと、その下のクッション 23こ。クッションは高さの 25%
    const U = 7.4, y0 = 66, sx = i => 100 + i * 0.9 + 9 * Math.sin((i / 23) * Math.PI * 2 - 0.5) * (0.6 + i / 40), w = i => 11 + i * 0.42;
    let b = '', d = '', sp = ''; for (let i = 0; i < 23; i++) { const y = y0 + i * U, x = r1(sx(i)); b += `<rect x="${r1(x - w(i) / 2)}" y="${r1(y)}" width="${r1(w(i))}" height="5.550" rx="1.500"/>`; sp += `M${r1(x + w(i) / 2)} ${r1(y + 2.5)}l7 3`; d += `M${r1(sx(i + 0.8) - w(i) / 2 + 1.500)} ${r1(y + 6.475)}h${r1(w(i) - 3)}`; }
    add('htm-disc', '320 276', 'せぼねはついこつというほねがつみかさなったもので、あいだにクッションのついかんばんがはさまる。くびからこしまで23こ、あわせてせぼねのたかさのやく25パーセント', `
      ${bg(276, '#cfe3dc')}<path d="M0 226H320V276H0Z" fill="#a9c7b4"/>
      <path d="M58 276C56 236 66 214 60 184C52 148 52 112 74 92C84 84 84 76 82 70C62 74 46 62 46 46C40 44 38 41 41 37C46 32 46 28 47 24C52 6 74 0 94 4C122 8 132 30 126 50C123 62 118 70 118 80C120 92 140 102 144 128C148 156 132 178 136 204C140 230 146 250 146 276Z" fill="#8dbdb0"/><path d="M118 80C120 92 140 102 144 128C148 156 132 178 136 204C140 230 146 250 146 276H132C132 246 122 224 122 204C122 176 134 154 130 130C126 108 112 100 108 86Z" fill="#76a898"/>
      <path d="${sp}" stroke="#dcc9a2" stroke-width="3" stroke-linecap="round"/><rect x="${r1(sx(0) - 7)}" y="58" width="14" height="6" rx="2.500" fill="#f6ead0"/><g fill="#f6ead0">${b}</g><path d="${d}" stroke="#de7f83" stroke-width="2.100"/>
      <path d="M${r1(sx(23) - 10)} ${r1(y0 + 23 * U + 0.5)}h20l4 14q-2 14 2 20q-10 -4 -16 -16z" fill="#f6ead0"/>
      <path d="M122 116L176 62M122 138L176 178" stroke="${WHITE}" stroke-width="2"/><circle cx="113" cy="127" r="16" fill="none" stroke="${WHITE}" stroke-width="3"/>
      <circle cx="222" cy="120" r="74" fill="${WHITE}"/><circle cx="222" cy="120" r="69" fill="#a7cfc4"/>
      ${bone(222, 60, 74, 38)}<rect x="188" y="99" width="68" height="13" rx="6.500" fill="#ec9fa0"/><rect x="188" y="106" width="68" height="6" rx="3" fill="#de7f83"/>${bone(222, 113, 78, 38)}<rect x="186" y="152" width="72" height="13" rx="6.500" fill="#ec9fa0"/><rect x="186" y="159" width="72" height="6" rx="3" fill="#de7f83"/><path d="M195 166H249Q254 178 246 184Q222 192 198 184Q190 178 195 166Z" fill="#f6ead0"/>
      ${tag(252, 24, 'ついこつ（ほね）', 240, 76)}${tag(222, 132, 'ついかんばん', 214, 105.5)}${tag(228, 210, 'クッション', 228, 158.5)}
      ${tag(223, 252, '23こ ＝ せぼねの やく25%', null, null, 12)}`);
  }

  {
    // 骨 6こ、クッション 5こ。ねると厚い（9）、立つとうすい（5）
    const spine = (g, amp) => { let s = ''; for (let i = 0; i < 6; i++) { const y = i * (15 + g), x = r1(amp * Math.sin(i / 5 * Math.PI * 1.7)), x2 = r1(amp * Math.sin((i + 0.5) / 5 * Math.PI * 1.7)); if (i < 5) s += `<rect x="${r1(x2 - 14)}" y="${y + 14.5}" width="28" height="${g + 1}" rx="${r1((g + 1) / 2)}" fill="#ec9fa0"/><path d="M${r1(x2 - 11)} ${y + 13.500 + g}h22" stroke="#de7f83" stroke-width="2"/>`; s += bone(x, y, 34, 15); } return s; };
    add('htm-curve', '320 244', 'たったりすわったりしていると、からだのおもさでついかんばんがおされてうすくなる。よこになると、あつさがもどる', `
      <rect width="160" height="244" fill="#5b6490"/><rect x="160" width="160" height="244" fill="#d9ebef"/><rect y="196" width="160" height="48" fill="#54496a"/><path d="M160 190Q240 176 320 188V244H160Z" fill="#a9c79a"/>
      ${moon(30, 34, 11)}${stars([[60, 24], [14, 74], [142, 30]])}${cloud(196, 34, 0.8)}
      <rect x="8" y="178" width="144" height="24" rx="6" fill="#ece6da"/><rect x="8" y="192" width="144" height="10" fill="#b98d62"/><rect x="10" y="164" width="38" height="16" rx="8" fill="${WHITE}"/>
      <g transform="translate(118 173) rotate(-90) scale(2.300)">${person(0, 0, 1, { ...pj, legs: false, arm: ' ' })}</g><path d="M62 180V160Q66 150 82 151L132 158Q150 162 150 180Z" fill="#6a98bd"/><path d="M62 180V160Q65 152 74 151V180Z" fill="#a9c9de"/>
      <g transform="translate(18 104) rotate(-90)"><g transform="translate(0 0)">${spine(9, 1.5)}</g></g>
      ${person(208, 204, 2.500, { ...pj, top: '#e5b844', bottom: '#c9634e' })}
      <rect x="256" y="78" width="54" height="126" rx="12" fill="${WHITE}" opacity=".7"/><g transform="translate(283 86)">${spine(5, 5)}</g>
      ${arrow(283, 74, 180, 18, '#c9634e', 8)}${tag(283, 40, 'おもさ', null, null, 13)}
      ${tag(84, 62, 'クッションが あつい', r1(18 + 24 * 2 + 19.500), 98, 11.5)}${tag(215, 82, 'うすい', 275, 104, 12)}
      ${arrow(176, 134, 90, 18, '#e09d62', 8)}${arrow(146, 152, 270, 18, '#8fc0dc', 8)}
      ${tag(80, 222, 'ねて いる あいだ')}${tag(240, 222, 'たって いる あいだ')}`);
  }

  // ---------- うちゅうステーション ----------
  const earth = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5a9cc4"/><path d="M${x - r * 0.7} ${y - r * 0.5}q${r * 0.4} ${-r * 0.3} ${r * 0.7} 0t${r * 0.1} ${r * 0.5}t${-r * 0.5} ${r * 0.1}t${-r * 0.3} ${-r * 0.6}zM${x + r * 0.35} ${y + r * 0.1}q${r * 0.4} 0 ${r * 0.4} ${r * 0.3}t${-r * 0.4} ${r * 0.2}z" fill="#7fb58f"/><path d="M${x - r * 0.8} ${y + r * 0.1}q${r * 0.5} ${-r * 0.2} ${r} 0M${x - r * 0.1} ${y - r * 0.6}q${r * 0.4} 0 ${r * 0.6} ${r * 0.2}" stroke="${WHITE}" stroke-width="${r1(r * 0.12)}" stroke-linecap="round" fill="none" opacity=".85"/>`;
  const cabin = h => `${bg(h, '#cdd6da')}<path d="M0 0H320L284 30H36Z" fill="#e6ebec"/><path d="M0 ${h}H320L284 ${h - 34}H36Z" fill="#9dabb2"/><path d="M0 0L36 30V${h - 34}L0 ${h}Z" fill="#b7c3c8"/><path d="M320 0L284 30V${h - 34}L320 ${h}Z" fill="#aab7bd"/><path d="M120 2H200L194 9H126Z" fill="#fff8d8"/>`;
  const port = (x, y, r, inner) => `<circle cx="${x}" cy="${y}" r="${r + 7}" fill="#8d9ca4"/><circle cx="${x}" cy="${y}" r="${r}" fill="#252c4a"/>${inner}`;
  const suit = { top: '#4f7fa8', bottom: '#3f6485', hair: '#3f3a36' };
  add('htm-space', '320 232', 'うちゅうではおもさがせぼねにかからず、しんちょうはさいだい3パーセントのびた。180センチのひとなら5センチくらい', `
    ${cabin(232)}${port(82, 102, 38, earth(76, 110, 23) + stars([[104, 84], [96, 74], [58, 80], [110, 112]]))}
    <rect x="244" y="150" width="32" height="38" rx="4" fill="#8d9ca4"/><circle cx="254" cy="162" r="4" fill="#5f9f7f"/><circle cx="266" cy="162" r="4" fill="#e5b844"/><rect x="250" y="172" width="20" height="8" fill="#5d6c75"/>
    <g transform="rotate(14 178 116)">${person(178, 186, 3.500, { ...suit, arm: `<path d="M-6 -21.500L-12.500 -24.500M6 -21.500L12.500 -24.500" stroke="#4f7fa8" stroke-width="3.600" stroke-linecap="round"/><circle cx="-13.800" cy="-25" r="1.900" fill="#f3cfae"/><circle cx="13.800" cy="-25" r="1.900" fill="#f3cfae"/>` })}</g>
    ${arrow(236, 46, 14, 26, '#e09d62', 8)}${arrow(128, 190, 194, 22, '#e09d62', 8)}
    ${tag(264, 134, 'さいだい 3%', null, null, 14)}${tag(82, 26, 'おもさが かからない', null, null, 11.5)}${tag(160, 214, '180cmの ひとなら 5cmくらい', null, null, 12.5)}`);

  {
    const panel = (x, cm, c, d) => { const h = cm * 7, b = 122; let t = ''; for (let i = 0; i <= 9; i++) t += `M${x + 22} ${b - i * 7}h${i % 3 ? 5 : 9}`; return `<rect x="${x + 2}" y="33" width="112" height="118" rx="9" fill="#7f8d95"/><rect x="${x}" y="29" width="112" height="118" rx="9" fill="#3a4550"/><rect x="${x + 5}" y="34" width="102" height="108" rx="5" fill="#f4f1e6"/><rect x="${x + 12}" y="56" width="10" height="66" fill="#e5b844"/><path d="${t}" stroke="${INK}" stroke-width="1.200"/><rect x="${x + 36}" y="${b - h}" width="24" height="${h}" rx="2" fill="${c}"/><rect x="${x + 52}" y="${b - h}" width="8" height="${h}" rx="2" fill="${d}"/>`; };
    add('htm-kanai', '320 226', '2018ねん1がつ9にち、うちゅうステーションのかないさんが しんちょうが9センチものびた ととうこう。はかりなおすと2センチで、10にちにていせいした', `
      ${cabin(226)}${panel(16, 9, '#e0a066', '#c47f45')}${panel(192, 2, '#8ec5a6', '#5f9f7f')}
      <path d="M58 72L112 116M112 72L58 116" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/>
      <g class="lb">${T(72, 49, '9cm のびた！', 12.5, INK, 'middle', 700)}${T(72, 137, '1がつ 9にち', 12)}${T(248, 49, 'ほんとうは 2cm', 12.5, INK, 'middle', 700)}${T(248, 137, '10にちに ていせい', 11.5)}</g>
      ${arrow(184, 58, 90, 34, '#e09d62', 8)}
      <g transform="rotate(-9 160 140)">${person(160, 186, 2.300, suit)}</g>
      ${tag(160, 208, '2018ねん うちゅう ステーション', null, null, 12.5)}`);
  }

  {
    // 左むきの子。せなか・おしり・かかとが柱（x=170）につく
    add('htm-school', '320 250', 'がっこうのけんこうしんだんは、まいがくねん6がつ30にちまで。くつしたをぬぎ、りょうかかとをつけ、せなか、おしり、かかとをしんちょうけいのはしらにつけてまっすぐたつ', `
      ${bg(250, '#dce9dd')}<rect y="206" width="320" height="44" fill="#cfae84"/><rect y="202" width="320" height="5" fill="${WHITE}"/>
      <path d="M12 34H76V204H12Z" fill="#f8f3e4"/><path d="M12 34H76V38H12Z" fill="#b7bdbf"/><path d="M28 38V200M44 38V200M60 38V200" stroke="#e4dcc6" stroke-width="3"/>
      ${shadow(142, 230, 60, 6)}<rect x="88" y="216" width="106" height="13" rx="3" fill="#8fa3ad"/><rect x="88" y="216" width="106" height="4" rx="2" fill="#b9c7ce"/>
      <rect x="170" y="22" width="16" height="196" fill="#e5b844"/><rect x="180" y="22" width="6" height="196" fill="#cda033"/><path d="${[...Array(18)].map((_, i) => `M170 ${32 + i * 10}h${i % 5 ? 4 : 8}`).join('')}" stroke="${INK}" stroke-width="1.200"/>
      <path d="M144 150H169L167 190Q170 206 169 216H138Q135 209 143 207L150 204Z" fill="#f3cfae"/>
      <path d="M134 142H167Q172 156 169 176H136Q131 158 134 142Z" fill="#4f6f8c"/><path d="M158 142H167Q172 156 169 176H160Q163 158 158 142Z" fill="#3f5a74"/>
      <path d="M142 94H160Q170 98 170 112Q165 128 167 148H134Q131 116 142 94Z" fill="${WHITE}"/><path d="M160 94Q170 98 170 112Q165 128 167 148H159Q158 120 164 104Z" fill="#dfe3dc"/>
      <path d="M152 106L149 142" stroke="#e9ece4" stroke-width="12" stroke-linecap="round"/><path d="M151 116L149 142" stroke="#f3cfae" stroke-width="8" stroke-linecap="round"/><circle cx="148.500" cy="147" r="5" fill="#f3cfae"/>
      <rect x="143" y="86" width="15" height="11" fill="#e3b792"/>
      <path d="M142 36C156 36 169 46 169 64C169 82 157 92 142 92C129 92 121 86 120 76L115 71Q114 69 119 66C117 46 128 36 142 36Z" fill="#f3cfae"/><path d="M121 56C126 58 136 56 140 50C141 60 144 64 150 66C158 68 156 80 160 84C167 78 169.500 72 169.500 62C169 46 157 35 142 35C129 35 119 44 121 56Z" fill="#5a4334"/>
      <ellipse cx="150" cy="71" rx="4.500" ry="6" fill="#f3cfae"/><circle cx="127" cy="67" r="2" fill="${INK}"/><circle cx="131" cy="77" r="4" fill="#e3aab2"/><path d="M121 81q3 2 6 0" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/>
      <rect x="112" y="28" width="74" height="7" rx="2" fill="#a47a54"/><rect x="166" y="23" width="24" height="16" rx="3" fill="#8a6449"/>
      ${tag(236, 112, 'せなか', 169, 112, 12.5)}${tag(236, 160, 'おしり', 170, 160, 12.5)}${tag(252, 196, 'かかと（はだし）', 168, 212, 12)}
      <rect x="208" y="20" width="96" height="66" rx="5" fill="#a9bfae"/><rect x="205" y="16" width="96" height="66" rx="5" fill="${WHITE}"/><path d="M205 21Q205 16 210 16H296Q301 16 301 21V32H205Z" fill="#c9634e"/><path d="M226 11v10M280 11v10" stroke="#8a7a69" stroke-width="3.500" stroke-linecap="round"/>
      <g class="lb">${T(253, 52, '6がつ30にち', 14, INK, 'middle', 700)}${T(253, 71, 'までに', 12.5)}</g>`);
  }
})();
