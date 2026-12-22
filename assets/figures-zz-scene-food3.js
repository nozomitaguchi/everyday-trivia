// 場面の図：たべものの「きほん」（じゃがいも・みかん・りんご・トマト・こんぶ・しお）
(() => {
  const { INK, WHITE, T, tag, bg, room, shadow, cloud, sun, person, add } = window.AHA_SCENE;
  const leaf = (x, y, r, s, c = '#5f9f6a', d = '#4a8758') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-10 -7 -10 -20 0 -30C10 -20 10 -7 0 0Z" fill="${c}"/><path d="M0 0C10 -7 10 -20 0 -30Z" fill="${d}"/></g>`;

  // じゃがいも：畑の断面。土の中の茎（横にのびる枝）の先がいもになる。根は細く下へ
  const frond = (x, y, r, s) => `<use href="#potato-basics-f" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
  const frondDef = `<g id="potato-basics-f"><path d="M0 0V-34" stroke="#4a8758" stroke-width="2.6" stroke-linecap="round"/>${leaf(0, -12, -72, 0.62)}${leaf(0, -12, 72, 0.62)}${leaf(0, -24, -62, 0.7)}${leaf(0, -24, 62, 0.7)}${leaf(0, -30, 0, 0.9)}</g>`;
  const spud = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-28 -6Q-26 -24 -6 -23Q10 -26 22 -18Q33 -8 29 6Q24 24 4 23Q-16 26 -26 14Q-31 4 -28 -6Z" fill="#dcb878"/><path d="M29 6Q24 24 4 23Q-16 26 -26 14Q-4 18 10 8Q22 -2 22 -18Q33 -8 29 6Z" fill="#c29a5a"/><path d="M-20 -8Q-17 -17 -6 -17" stroke="#f0d6a4" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-13 1q4 4 8 0M3 -9q4 4 8 0M2 12q4 4 8 0" stroke="#997340" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  const pot = (x, y) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(r => `<path transform="rotate(${r})" d="M0 0C-7 -5 -5 -12 0 -13C5 -12 7 -5 0 0Z" fill="${WHITE}"/>`).join('')}<circle r="3.4" fill="#e5b844"/></g>`;
  add('potato-basics', '320 272', 'じゃがいもは つちの なかの くきの さきが ふくらんだ もの', `<defs>${frondDef}</defs>
    ${bg(272, '#dcebee')}${sun(40, 34)}${cloud(268, 32, 0.9)}
    <path d="M0 98Q60 72 130 90T320 82V130H0Z" fill="#a9c79a"/>
    ${[26, 62, 268, 302].map(x => `${frond(x, 116, -34, 0.6)}${frond(x, 116, 34, 0.6)}${frond(x, 116, 0, 0.7)}`).join('')}
    <path d="M0 116Q80 110 128 112Q160 98 192 112Q250 110 320 116V272H0Z" fill="#a87d55"/><path d="M0 116Q80 110 128 112Q160 98 192 112Q250 110 320 116V126Q250 120 192 122Q160 108 128 122Q80 120 0 126Z" fill="#8a6442"/><path d="M0 218Q160 206 320 218V272H0Z" fill="#966d48"/>
    ${[[22, 150], [302, 190], [150, 222], [292, 146], [16, 236], [300, 252], [128, 226]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.6" fill="#c3a07a"/>`).join('')}
    <path d="M160 162Q154 184 140 200M160 162Q160 188 162 208M161 162Q168 184 182 198M156 168Q144 178 130 182M164 168Q174 178 190 180" stroke="#dcc49c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M160 130Q122 126 96 146M160 144Q134 148 116 178M160 130Q198 126 226 146M160 144Q188 150 206 178" stroke="#e6e3b4" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <path d="M156.500 162Q155 110 158 56H163Q165 110 163.500 162Z" fill="#7fae72"/><path d="M156 162L156.200 116H164.600L163.500 162Q160 166 156 162Z" fill="#d5dba4"/>
    ${spud(78, 160, 0.92, -14)}${spud(110, 198, 0.72, 18)}${spud(244, 160, 0.95, 12)}${spud(214, 197, 0.74, -16)}
    ${frond(160, 100, -66, 1.1)}${frond(161, 98, 66, 1.1)}${frond(160, 82, -42, 1.1)}${frond(161, 80, 44, 1.1)}${frond(160, 66, -10, 0.95)}
    <path d="M161 60L172 36M172 40L186 34" stroke="#6b9f63" stroke-width="2.200" stroke-linecap="round"/>${pot(172, 32)}${pot(189, 34)}
    ${tag(268, 124, 'くき', 206, 134)}${tag(262, 224, 'ふくらんだ さき', 254, 170, 11.5)}
    ${tag(160, 254, 'じゃがいもは つちの なかの くき', null, null, 13)}`);

  // みかん：冬のこたつ
  const mikan = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.84}" fill="#f0a040"/><path d="M${x + r * 0.62} ${y - r * 0.55}A${r} ${r * 0.84} 0 0 1 ${x - r * 0.75} ${y + r * 0.56}Q${x + r * 0.55} ${y + r * 0.62} ${x + r * 0.62} ${y - r * 0.55}Z" fill="#dc8629"/><ellipse cx="${x - r * 0.42}" cy="${y - r * 0.36}" rx="${r * 0.26}" ry="${r * 0.14}" transform="rotate(-28 ${x - r * 0.42} ${y - r * 0.36})" fill="#f9cb84"/><path transform="translate(${x + r * 0.05} ${y - r * 0.68}) scale(${r / 22})" d="M-5 0L-1.500 -1.800L0 -4L1.500 -1.800L5 0L1.500 1.500L0 3L-1.500 1.500Z" fill="#4a8758"/>`;
  const flake = [[222, 40], [246, 58], [268, 38], [290, 62], [232, 78], [276, 80], [256, 92], [294, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${WHITE}"/>`).join('');
  add('mikan-basics', '320 256', 'みかん（うんしゅう みかん）は、ふゆに たべる オレンジいろの くだもの。かわが むきやすく、あまい', `
    ${room(256, 164, '#f3e6d6', '#d9c48f')}
    <rect x="206" y="20" width="102" height="94" rx="4" fill="#b99b76"/><rect x="212" y="26" width="90" height="82" fill="#8fabc0"/><path d="M212 92Q236 80 262 90T302 86V108H212Z" fill="${WHITE}"/>${flake}<path d="M257 26V108" stroke="#b99b76" stroke-width="4"/>
    <path d="M42 178L4 256H316L278 178Z" fill="#c9634e"/><path d="M278 178L316 256H258L240 178Z" fill="#a84c39"/>${[[50, 226], [104, 214], [158, 230], [212, 214], [128, 246], [238, 244]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#e59f8c"/>`).join('')}
    ${person(118, 166, 2.35, { top: '#5f9f7f', long: true, legs: false, hair: '#6b4a35' })}
    <path d="M56 134H264L290 184H30Z" fill="#c9a27c"/><path d="M56 134H264L267 140H53Z" fill="#dcbb95"/><path d="M30 184H290V192Q290 194 288 194H32Q30 194 30 192Z" fill="#a47c58"/>
    ${shadow(76, 176, 36, 5)}${mikan(58, 150, 14)}${mikan(92, 150, 14)}${mikan(75, 142, 15)}<path d="M38 154H114Q112 178 98 178H54Q40 178 38 154Z" fill="#b0835a"/><path d="M38 154H114L113 161H39Z" fill="#c9a27c"/><path d="M48 168H105" stroke="#8a6449" stroke-width="2"/>
    ${shadow(210, 176, 50, 7)}
    ${[-82, -42, 42, 82].map((r, i) => `<path transform="translate(208 164) scale(1 .5) rotate(${r + (i > 1 ? 14 : -14)})" d="M0 0C-24 -14 -22 -42 0 -54C22 -42 24 -14 0 0Z" fill="#e8973a"/><path transform="translate(208 164) scale(1 .5) rotate(${r + (i > 1 ? 14 : -14)})" d="M0 0C-19 -14 -17 -38 0 -48C17 -38 19 -14 0 0Z" fill="#fbeccd"/>`).join('')}
    <path d="M208 164C186 166 180 176 188 184C202 192 222 190 230 182C234 174 226 166 208 164Z" fill="#e8973a"/><path d="M208 164C191 167 186 175 192 181C204 187 218 186 225 180C229 174 222 167 208 164Z" fill="#fbeccd"/>
    <ellipse cx="208" cy="154" rx="27" ry="21" fill="#f2a94c"/><path d="M233 146A27 21 0 0 1 188 168Q222 166 233 146Z" fill="#df8c31"/>
    <path d="M208 137C196 142 191 158 197 172M208 137C201 146 201 162 206 175M208 137C214 146 216 162 214 174M208 137C221 142 226 156 222 171M208 137C190 138 182 148 182 158M208 137C226 138 234 148 234 156" stroke="#fbdca6" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="208" cy="138" r="3.2" fill="#fdf0d6"/>
    ${tag(62, 32, 'ふゆの くだもの', null, null, 13)}${tag(182, 116, 'あまい', 200, 148, 13)}${tag(204, 222, 'かわが むきやすい', 206, 182, 13)}`);

  // りんご：りんご畑。まるごとと、たてに切ったもの
  const BODY = 'M0 -24C-10 -34 -36 -30 -38 -6C-40 18 -20 38 -8 36C-4 35 -2 33 0 33C2 33 4 35 8 36C20 38 40 18 38 -6C36 -30 10 -34 0 -24Z';
  const small = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.32}" fill="#e59f8c"/>`;
  add('apple-basics', '320 256', 'あかい りんごと、たてに きった りんご。まんなかに しんと たね。うしろに りんごの なった き', `
    ${bg(256, '#dcebee')}${cloud(42, 34, 0.9)}${cloud(286, 60, 0.7)}
    <path d="M0 126Q80 104 170 118T320 108V200H0Z" fill="#a9c79a"/><path d="M0 146Q120 130 320 142V210H0Z" fill="#8fb583"/>
    <path d="M150 158C154 134 152 116 148 98H172C167 116 167 134 172 158Z" fill="#8a6449"/><path d="M160 158C162 134 162 116 162 98H172C167 116 167 134 172 158Z" fill="#6f4f39"/>
    <path d="M160 18C188 8 214 24 214 44C236 52 234 86 210 90C196 108 172 108 160 100C146 110 118 106 110 90C86 86 84 54 106 44C106 24 134 8 160 18Z" fill="#5f9f7f"/><path d="M214 44C236 52 234 86 210 90C196 108 172 108 160 100C146 110 118 106 110 90C150 96 200 88 214 44Z" fill="#4a8769"/><path d="M118 42q6 -14 22 -14M160 32q10 -8 22 -3" stroke="#83b99c" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${small(116, 64)}${small(142, 50)}${small(136, 82)}${small(168, 66)}${small(192, 46)}${small(198, 78)}${small(164, 90)}
    <rect y="184" width="320" height="72" fill="#c9a27c"/><rect y="184" width="320" height="7" fill="#dcbb95"/><path d="M0 220H320" stroke="#b58c66" stroke-width="1.800"/>
    ${shadow(84, 214, 50, 6)}${shadow(240, 214, 50, 6)}
    <g transform="translate(80 164) scale(1.4)"><path d="M0 -22Q1 -34 6 -40" stroke="#6b4a2f" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M4 -33Q17 -46 30 -38Q18 -26 4 -33Z" fill="#4a8758"/><path d="${BODY}" fill="#c9634e"/><path d="M30 -23C36 -18 38 -12 38 -6C40 18 20 38 8 36C4 35 2 33 0 33C-2 33 -4 35 -8 36C-14 37 -22 33 -28 25C8 32 34 10 30 -23Z" fill="#a84c39"/><path d="M-11 -22Q0 -15 11 -22Q4 -20 0 -24Q-4 -20 -11 -22Z" fill="#8e3b30"/><path d="M-26 -13Q-30 -4 -26 6" stroke="#eab0a0" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(240 164) scale(1.4)"><path d="M0 -22Q1 -34 6 -40" stroke="#6b4a2f" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="${BODY}" fill="#c9634e"/><path d="M0 -20C-9 -29 -32 -26 -34 -6C-35 15 -18 33 -8 31C-3 30 3 30 8 31C18 33 35 15 34 -6C32 -26 9 -29 0 -20Z" fill="#fbf3d9"/><path d="M34 -6C35 15 18 33 8 31C4 30 0 30 -4 30.500C18 26 30 8 29 -17Q33 -12 34 -6Z" fill="#f0e3b8"/><path d="M0 -20V-10M0 22V30" stroke="#d9c58c" stroke-width="2"/><path d="M0 -13C-15 -9 -18 11 0 23C18 11 15 -9 0 -13Z" fill="#e6d398"/><path d="M-1 -4C-10 -2 -11 9 -1 16ZM1 -4C10 -2 11 9 1 16Z" fill="#cdb473"/><path d="M-4.500 -3C-8 2 -8 9 -4.500 11C-1.500 8 -1.500 2 -4.500 -3ZM4.500 -3C8 2 8 9 4.500 11C1.500 8 1.500 2 4.500 -3Z" fill="#5b3a24"/><path d="M-3 32L0 29L3 32" stroke="#6b4a2f" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    ${tag(286, 104, 'しん', 252, 158, 13)}${tag(170, 214, 'たね', 234, 171, 13)}
    ${T(160, 245, 'きに なる くだもの', 14)}`);

  // トマト：畑のトマトと、横に切った断面
  const P = (a, r) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  const slice = [0, 1, 2, 3, 4].map(i => {
    const a = -Math.PI / 2 + i * Math.PI * 0.4, k = 0.46;
    return `<path d="M${P(a, 15)}L${P(a - k, 39)}A40 40 0 0 1 ${P(a + k, 39)}Z" fill="#e8a24f" stroke="#e8a24f" stroke-width="7" stroke-linejoin="round"/>` + [[-0.36, 36], [0, 39], [0.36, 36], [-0.2, 25], [0.2, 25]].map(([d, r]) => { const [x, y] = P(a + d, r).split(' '); return `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="2.3" transform="rotate(${Math.round((a + d) * 57.3)} ${x} ${y})" fill="#faeec6"/>`; }).join('');
  }).join('');
  const calyx = '<path d="M0 -24C-8 -29 -18 -29 -24 -24C-16 -22 -12 -19 -13 -10C-7 -13 -3 -17 0 -8C3 -17 7 -13 13 -10C12 -19 16 -22 24 -24C18 -29 8 -29 0 -24Z" fill="#4a8758"/><path d="M0 -24Q-1 -32 3 -38" stroke="#5f9f6a" stroke-width="4" fill="none" stroke-linecap="round"/>';
  const tom = (x, y, s, c = '#d2553f', d = '#b04331') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -22C20 -30 38 -14 37 5C36 24 18 34 0 34S-36 24 -37 5C-38 -14 -20 -30 0 -22Z" fill="${c}"/><path d="M29 -17Q38 -8 37 5C36 24 18 34 0 34Q-20 34 -30 22Q28 32 29 -17Z" fill="${d}"/><path d="M-25 -9Q-30 0 -25 9" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>${calyx}</g>`;
  const tl = (x, y, r, s) => `<use href="#tomato-basics-l" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
  const tlDef = `<g id="tomato-basics-l"><path d="M0 0V-24" stroke="#4a8758" stroke-width="2.400"/>${leaf(0, -9, -60, 0.6)}${leaf(0, -9, 60, 0.6)}${leaf(0, -20, 0, 0.85)}</g>`;
  const vine = `<g id="tomato-basics-v"><path d="M0 158V14" stroke="#b99b76" stroke-width="4" stroke-linecap="round"/><path d="M4 158Q-8 120 4 88T0 26" stroke="#5f9f6a" stroke-width="4" fill="none" stroke-linecap="round"/>${tl(0, 128, -74, 1)}${tl(0, 112, 66, 1)}${tl(0, 84, -62, 1.05)}${tl(0, 66, 70, 1)}${tl(0, 44, -56, 0.95)}${tl(0, 32, 34, 0.9)}${tom(-13, 108, 0.32)}${tom(14, 92, 0.34)}${tom(12, 140, 0.3)}${tom(-14, 66, 0.27, '#e39a4c', '#cd8036')}${tom(13, 52, 0.22, '#8fb56a', '#769c55')}</g>`;
  add('tomato-basics', '320 262', 'はたけの トマト。まえに、あかい トマトと、よこに きった トマト', `<defs>${tlDef}</defs>
    ${bg(262, '#dcebee')}${cloud(110, 30, 0.8)}${cloud(214, 46, 0.7)}<path d="M0 108Q90 88 180 100T320 94V180H0Z" fill="#a9c79a"/><path d="M0 146Q160 134 320 146V190H0Z" fill="#b08a62"/>
    <g transform="translate(42)">${vine}</g><use href="#tomato-basics-v" x="160"/><use href="#tomato-basics-v" x="278"/>
    <rect y="160" width="320" height="102" fill="#d8bd97"/><rect y="160" width="320" height="7" fill="#e8d3b1"/>
    ${shadow(90, 222, 58, 7)}${tom(88, 176, 1.38)}
    ${shadow(230, 224, 62, 8)}<ellipse cx="231" cy="173" rx="57" ry="56" fill="#a84c39"/><circle cx="228" cy="168" r="56" fill="#d2553f"/><circle cx="228" cy="168" r="52" fill="#e88f78"/><g transform="translate(228 168)">${slice}<circle r="9" fill="#f2b7a2"/></g>
    ${tag(160, 246, 'ナスの なかまの み', null, null, 14)}`);

  // こんぶ：海の中の岩から、長い葉がのびてゆれる
  const kelp = (x, y, h, w, l, c, d) => {
    const at = (t, k) => `${(x + l * Math.sin(t * 5.2) * (0.35 + t * 0.6) + k * w * 0.62 * Math.min(1, t * 4 + 0.12, (1 - t) * 5 + 0.05) * (1 + 0.12 * Math.sin(t * 26 + k * 2))).toFixed(1)} ${(y - h * t).toFixed(1)}`;
    const ts = [...Array(15)].map((_, i) => i / 14), run = (a, k) => a.map(t => at(t, k)).join('L');
    return `<path d="M${run(ts, -1)}L${run([...ts].reverse(), 1)}Z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><path d="M${run(ts.slice(1, 14), 0)}" stroke="${d}" stroke-width="${(w * 0.42).toFixed(1)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x} ${y - 6}V${y + 5}M${x} ${y - 2}l-7 7M${x} ${y - 2}l7 7" stroke="#5f5128" stroke-width="3" stroke-linecap="round"/>`;
  };
  const fish = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 0L-22 -7V7Z" fill="#7d99a6"/><path d="M-14 0Q0 -12 15 0Q0 12 -14 0Z" fill="#a9bcc6"/><path d="M-14 0Q0 12 15 0Q0 5 -14 0Z" fill="#dfe6e8"/><circle cx="9" cy="-1.500" r="1.400" fill="${INK}"/></g>`;
  add('konbu-basics', '320 264', 'こんぶは うみの いわに はえる かいそう。ながい はっぱが うみの なかで ゆれて いる', `<defs><linearGradient id="konbu-basics-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d3dd"/><stop offset="1" stop-color="#4f86a3"/></linearGradient></defs>
    ${bg(264, '#e6f0ef')}${sun(280, 14, 9)}<path d="M0 30q20 -7 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V264H0Z" fill="url(#konbu-basics-w)"/><path d="M0 30q20 -7 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="${WHITE}" stroke-width="3" fill="none"/>
    <path d="M236 32L170 200H214L262 32ZM276 32L250 200H290L296 32Z" fill="${WHITE}" opacity=".13"/>
    ${kelp(22, 214, 130, 12, 12, '#6f8a6a', '#64805f')}${kelp(150, 212, 128, 12, 14, '#6f8a6a', '#64805f')}${kelp(300, 210, 128, 12, 8, '#6f8a6a', '#64805f')}
    ${fish(152, 66, 0.9)}${fish(178, 82, 0.7)}
    ${[[22, 220, 24], [150, 218, 22], [304, 216, 26]].map(([x, y, r]) => `<path d="M${x - r} ${y + 16}Q${x - r} ${y - 4} ${x} ${y - 4}T${x + r} ${y + 16}Z" fill="#6f858f"/>`).join('')}
    <path d="M34 240C30 214 52 198 78 200C104 192 134 208 136 240Z" fill="#8f9496"/><path d="M136 240C134 208 104 192 78 200Q112 206 104 240Z" fill="#747a7d"/><path d="M46 214q12 -9 26 -8" stroke="#b4b8b8" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M182 240C178 212 206 196 232 200C262 194 288 212 288 240Z" fill="#8f9496"/><path d="M288 240C288 212 262 194 232 200Q262 208 254 240Z" fill="#747a7d"/><path d="M196 214q12 -9 26 -9" stroke="#b4b8b8" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${kelp(62, 204, 142, 17, 16, '#7a6a35', '#94844a')}${kelp(94, 202, 160, 19, 18, '#877640', '#a19155')}${kelp(118, 210, 112, 14, 13, '#6d5e2e', '#86763f')}
    ${kelp(210, 205, 132, 16, 16, '#7a6a35', '#94844a')}${kelp(238, 201, 158, 19, 18, '#877640', '#a19155')}${kelp(266, 207, 118, 15, 14, '#6d5e2e', '#86763f')}
    <path d="M0 234Q40 226 90 233T190 232T320 230V264H0Z" fill="#dccda6"/>
    ${[[136, 120, 3], [141, 108, 2.2], [133, 98, 2.6], [290, 128, 2.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" opacity=".55"/>`).join('')}
    ${tag(172, 118, 'ながい はっぱ', 92, 118)}${tag(160, 186, 'いわ', 192, 222)}
    ${T(160, 255, 'うみの いわに はえる', 14)}`);

  // しお：台所。窓の外は海。虫めがねで見るとさいころの形
  const cube = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -10L10 -5L0 0L-10 -5Z" fill="#fffdf8"/><path d="M-10 -5L0 0V11L-10 6Z" fill="#dbe7ec"/><path d="M10 -5L0 0V11L10 6Z" fill="#b3c8d2"/></g>`;
  add('salt-basics', '320 262', 'しおいれと、しろい しおの つぶ。つぶは ちいさな さいころの かたち。もとは うみの みず', `
    ${room(262, 160, '#f3e0c6', '#c9a27c')}
    <rect x="16" y="16" width="150" height="100" rx="4" fill="#b99b76"/><rect x="22" y="22" width="138" height="88" fill="#dcebee"/>${cloud(60, 44, 0.7)}<path d="M22 64H160V110H22Z" fill="#6a98bd"/><path d="M22 86q9 -6 17 0t17 0t17 0t17 0t17 0t17 0t17 0t19 0V110H22Z" fill="#8dbbd3"/><path d="M34 74h18M70 78h22M112 73h16M40 98h20M96 100h24M130 95h16" stroke="#e8f3f5" stroke-width="2.400" stroke-linecap="round"/><path d="M91 22V110" stroke="#b99b76" stroke-width="4"/><rect x="10" y="114" width="162" height="7" rx="2" fill="#cdb18c"/>
    ${shadow(66, 218, 34, 5)}<path d="M42 142H86L91 208Q91 217 82 217H46Q37 217 37 208Z" fill="#cfe0e6"/><path d="M40.500 162H87.500L91 208Q91 217 82 217H46Q37 217 37 208Z" fill="${WHITE}"/><path d="M76 142H86L91 208Q91 217 82 217H74Q80 180 76 142Z" fill="#a9c0ca" opacity=".55"/><path d="M47 150L44 204" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <path d="M40 143Q40 124 64 124T88 143Z" fill="#9aa8af"/><path d="M72 125Q88 128 88 143H76Q78 132 72 125Z" fill="#7d8d96"/>${[[54, 131], [64, 129], [74, 131]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.800" fill="#4a575e"/>`).join('')}
    ${shadow(158, 217, 44, 6)}<ellipse cx="156" cy="211" rx="44" ry="10" fill="#4f7fa8"/><ellipse cx="156" cy="209" rx="37" ry="7" fill="#3f6b91"/><path d="M126 210Q142 184 156 183T186 210Q156 217 126 210Z" fill="${WHITE}"/><path d="M160 183Q176 188 186 210Q176 213 164 214Q176 198 160 183Z" fill="#d5dfe3"/>
    <path d="M160 196L196 96L224 176Z" fill="${WHITE}" opacity=".42"/>
    <path d="M284 170L303 198" stroke="#8a6449" stroke-width="13" stroke-linecap="round"/><circle cx="246" cy="112" r="61" fill="#5d6c75"/><circle cx="246" cy="112" r="54" fill="#3f6b91"/><path d="M196 91A54 54 0 0 1 292 84Q240 70 196 91Z" fill="${WHITE}" opacity=".18"/>
    ${cube(228, 86, 1.500, -8)}${cube(266, 92, 1.700, 10)}${cube(214, 118, 1.450, 12)}${cube(246, 121, 1.900, -4)}${cube(279, 125, 1.350, -14)}${cube(228, 147, 1.300, -6)}${cube(262, 150, 1.350, 14)}
    ${tag(246, 32, 'さいころの かたち', 262, 83, 12)}${tag(128, 144, 'しおいれ', 84, 178)}${tag(52, 98, 'うみ')}
    ${T(160, 246, 'しおの もとは うみの みず', 14)}`);
})();
