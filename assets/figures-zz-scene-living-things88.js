// 場面の図：いきもの（カメレオンの した・れきし・ことば、シーディーの にじいろ）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const P = (c, d, x = '') => `<path d="${d}" fill="${c}"${x}/>`;
  const line = (d, c, w, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${f1(x)} ${f1(y)})${r ? ` rotate(${r})` : ''} scale(${f1(s * f * 1000) / 1000} ${s})">${svg}</g>`;
  const lb = s => `<g class="lb">${s}</g>`;

  // ---------- カメレオン（左むき。鼻先が 42,122、しっぽの つけねが 218） ----------
  const BROWN = [['#6fb57a', '#bd9c68'], ['#4f9360', '#94754a'], ['#5da26a', '#a98a5b'], ['#7dc088', '#cbad78'], ['#417d50', '#775d38'], ['#3c6e48', '#5f4a2c'], ['#c5e6b4', '#efdeb4'], ['#a9d6a2', '#e2cfa4'], ['#8ec791', '#d2b884']];
  const toes = (x, y) => line(`M${x - 2} ${y - 4}c-12 2 -14 12 -12 22M${x - 4} ${y - 2}c-6 6 -6 14 -4 22M${x + 3} ${y - 4}c9 2 11 12 9 22`, '#4f9360', 7);
  const cham = (o = {}) => {
    const { small = false, twig = true, open = false, stub = false } = o;
    const k = s => small ? BROWN.reduce((a, [p, q]) => a.replaceAll(p, q), s) : s;
    const [t1, t2, t3] = small ? ['#7d9450', '#5f7539', '#a9bd7c'] : ['#8f674a', '#6d4b34', '#b88f6c'];
    const tail = small ? P('#4f9360', 'M200 112C234 116 256 134 266 160C246 154 222 152 204 150Z') + P('#6fb57a', 'M200 112C234 116 256 134 266 160C248 142 226 134 204 134Z')
      : line('M212 130C250 126 284 140 284 172C284 200 262 214 244 206C228 198 230 176 246 174C258 174 260 188 250 190', '#4f9360', 16) + line('M212 126C252 122 286 138 286 172C286 200 264 214 246 207', '#6fb57a', 8) + line('M262 131L258 141M277 147L267 153M283 168L272 168M278 190L268 184M262 204L258 194', '#d9d27c', 4.5);
    return `${k(line('M190 154L204 184M112 154L120 184', '#417d50', 13))}${stub ? P(t1, 'M-20 203Q-8 200 -6 200C80 178 220 176 326 158L900 90V108L326 176C220 194 80 196 -6 218Q-22 222 -20 203Z') + P(t2, 'M-20 212Q-8 211 -6 210C80 188 220 186 326 168L900 100V108L326 176C220 194 80 196 -6 218Q-20 221 -20 212Z') : twig ? P(t1, 'M-900 300Q-300 244 -6 200C80 178 220 176 326 158L900 90V108L326 176C220 194 80 196 -6 218Q-300 262 -900 318Z') + P(t2, 'M-900 311Q-300 255 -6 210C80 188 220 186 326 168L900 100V108L326 176C220 194 80 196 -6 218Q-300 262 -900 318Z') + line('M30 203Q70 195 110 192M210 183Q250 179 290 171', t3, 3) : ''}${k(`${tail}${P('#6fb57a', 'M100 104C120 66 176 58 208 92C228 112 230 134 214 144C190 166 136 170 108 152Z')}${P('#4f9360', 'M214 144C190 166 136 170 108 152L104 132C150 154 208 146 216 102C228 118 228 134 214 144Z')}${P('#5da26a', 'M112 88l3 -11l8 5l4 -11l9 6l5 -11l9 7l7 -9l7 9l9 -6l4 11l9 -3l1 11l9 1l-2 10')}${small ? line('M140 96L150 104M166 90L178 100M150 124L162 128M186 116L196 122', '#7d613a', 6) : line('M128 92Q138 116 130 146M150 82Q162 112 154 152M174 82Q186 110 178 150M198 96Q206 118 200 142', '#d9d27c', 7)}${line('M124 134C118 150 116 162 128 184M196 130C216 142 222 158 214 172', '#5da26a', 15)}${toes(130, 186)}${toes(212, 174)}${P('#7dc088', 'M42 118C44 98 62 84 80 76C92 58 112 46 124 50C130 70 130 96 124 126C112 142 84 146 62 140C48 136 40 128 42 118Z')}${P('#4f9360', 'M124 126C112 142 84 146 62 140C52 137 45 132 43 125C74 132 108 118 118 84Q122 66 120 50L124 50C130 70 130 96 124 126Z')}${line('M66 90Q82 80 90 66Q98 58 108 55', '#c5e6b4', 5)}${open ? P('#8e3b30', 'M42 116C62 122 84 120 100 114C94 130 76 139 60 137C50 135 42 126 42 116Z') + P('#e08a7c', 'M56 135Q74 122 93 124C84 134 72 138 60 137Z') : line('M44 122C64 128 84 126 98 118', '#3c6e48', 3)}<circle cx="84" cy="100" r="16" fill="#a9d6a2"/><circle cx="82" cy="99" r="11" fill="#8ec791"/>`)}<circle cx="79" cy="99" r="6" fill="${INK}"/><circle cx="77" cy="97" r="2" fill="${WHITE}"/><circle cx="106" cy="122" r="5" fill="#e79a8f" opacity=".8"/>`;
  };
  // 鼻先を (x, y) に あわせて おく。f=-1 で 右むき
  const put = (x, y, s, o, f = 1) => at(x - f * s * 42, y - s * 122, s, cham(o), 0, f);
  // した。(x, y) 口 → tx さき（先の丸の はし）
  const tongue = (x, y, tx, ty, w = 6) => {
    const d = Math.sign(tx - x), r = w * 1.1, e = tx - d * r;
    return line(`M${x} ${y}L${f1(e)} ${ty}`, '#c9604e', w) + line(`M${x} ${f1(y - w * .18)}L${f1(e)} ${f1(ty - w * .18)}`, '#eba08f', f1(w * .35)) + `<circle cx="${f1(e)}" cy="${ty}" r="${f1(r)}" fill="#e08a7c"/><circle cx="${f1(e - r * .25)}" cy="${f1(ty - r * .3)}" r="${f1(r * .4)}" fill="#f3b9ac"/>`;
  };
  const fly = (x, y, s = 1, r = 45) => at(x, y, s, `${P(WHITE, 'M2 -2C-2 -22 18 -26 18 -14C18 -6 10 -2 2 -2ZM2 2C-2 22 18 26 18 14C18 6 10 2 2 2Z', ' opacity=".9"')}<ellipse rx="9" ry="6" fill="${INK}"/><circle cx="-10" r="5" fill="#5a4636"/><circle cx="-12" cy="-2" r="1.6" fill="#c9634e"/>`, r);
  const worm = (x, y, s = 1) => at(x, y, s, `${line('M-16 4Q-11 -7 -5 2T8 1L12 -3', '#7fa94e', 8)}${line('M-16 2Q-11 -8 -5 0', '#a9c96e', 3)}<circle cx="13" cy="-4" r="5.5" fill="#5f8a3a"/><circle cx="15" cy="-5" r="1.2" fill="${WHITE}"/>`);
  const cricket = (x, y, s = 1, f = 1) => at(x, y, s, `${line('M-26 -6L-50 -20M-26 -8L-44 -30', '#8a5d30', 1.6)}${line('M-12 8L-20 20L-28 22M-2 9L-4 21L-12 25M10 6L20 -22L34 22L42 24', '#8a5d30', 3.4)}${line('M10 6L20 -20', '#a87038', 7)}${P('#c38a4a', 'M-28 -4C-26 -14 -10 -14 4 -12C22 -10 36 -4 40 2C30 10 0 14 -16 10C-26 8 -30 4 -28 -4Z')}${P('#a06c36', 'M40 2C30 10 0 14 -16 10C-26 8 -29 4 -28 0C-10 8 20 6 40 2Z')}${line('M-6 -8Q14 -8 30 0', '#e0b476', 3)}<circle cx="-24" cy="-4" r="8" fill="#b67d40"/><circle cx="-27" cy="-6" r="2.6" fill="${INK}"/>`, 0, f);
  // ライオンの かお（正面、はんけい やく 40）
  const scal = (n, r, b) => [...Array(n).keys()].map(i => { const a = i * 2 * Math.PI / n; return `<ellipse cx="${f1(Math.cos(a) * r)}" cy="${f1(Math.sin(a) * r)}" rx="${b}" ry="${f1(b * .72)}" transform="rotate(${f1(i * 360 / n)} ${f1(Math.cos(a) * r)} ${f1(Math.sin(a) * r)})"/>`; }).join('');
  const lion = (roar = false) => `<g fill="#96572a">${scal(13, 32, 13)}</g><circle r="33" fill="#b3692f"/><g fill="#c98344">${scal(11, 25, 9)}</g><circle cx="-19" cy="-19" r="8" fill="#d8a95c"/><circle cx="19" cy="-19" r="8" fill="#d8a95c"/><circle cx="-19" cy="-19" r="4" fill="#a8713c"/><circle cx="19" cy="-19" r="4" fill="#a8713c"/>${P('#e3ba6c', 'M0 -25C17 -25 25 -13 24 1C23 16 13 25 0 25S-23 16 -24 1C-25 -13 -17 -25 0 -25Z')}${P('#cf9f52', 'M24 1C23 16 13 25 0 25C-7 25 -13 22 -17 18C4 22 18 8 18 -17Q25 -10 24 1Z')}<circle cx="-10" cy="-5" r="3" fill="${INK}"/><circle cx="10" cy="-5" r="3" fill="${INK}"/><circle cx="-11" cy="-6" r="1" fill="${WHITE}"/><circle cx="9" cy="-6" r="1" fill="${WHITE}"/>${roar ? P('#8e3b30', 'M-10 9Q0 6 10 9Q11 22 0 23Q-11 22 -10 9Z') + P('#e08a7c', 'M-6 20Q0 14 6 20Q3 23 0 23Q-3 23 -6 20Z') + P(WHITE, 'M-8 8.500L-6 14L-3.500 8ZM8 8.500L6 14L3.500 8Z') : ''}<ellipse cx="-5.500" cy="8" rx="7" ry="5.200" fill="#f7ead0"/><ellipse cx="5.500" cy="8" rx="7" ry="5.200" fill="#f7ead0"/>${roar ? P(WHITE, 'M-8.500 11.500L-6.500 17L-4 12.500ZM8.500 11.500L6.500 17L4 12.500Z') : line('M0 5V9Q-3 13 -7 11M0 9Q3 13 7 11', '#7a4a2a', 1.6)}${P('#7a4a2a', 'M-4 1H4L0 6Z')}`;
  const lionBody = `<path d="M34 84C58 84 60 58 54 46" stroke="#cf9f52" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="54" cy="44" rx="6" ry="9" fill="#96572a"/>${P('#cf9f52', 'M-22 14C-40 44 -42 72 -36 90H36C42 72 40 44 22 14Z')}${P('#e3ba6c', 'M-20 14C-26 44 -24 70 -22 90H18C22 66 20 40 16 14Z')}${P('#f0d598', 'M-10 30Q0 40 10 30Q8 58 0 62Q-8 58 -10 30Z')}<path d="M-1 62V90" stroke="#b98a40" stroke-width="2"/><ellipse cx="-12" cy="90" rx="12" ry="6" fill="#edcb84"/><ellipse cx="11" cy="90" rx="12" ry="6" fill="#edcb84"/>`;
  const leaf = (x, y, r, s, c = '#8fb56a', d = '#76a054') => at(x, y, s, `${P(c, 'M0 0C16 -30 54 -34 84 0C54 30 18 28 0 0Z')}${P(d, 'M0 0C18 6 50 6 84 0C54 30 18 28 0 0Z')}`, r);

  // ---------- シーディーの にじいろ ----------
  {
    const C = ['#dd6a5e', '#eda257', '#f0d25c', '#7dbd78', '#6a9fd0', '#9583c4'], cx = 204, cy = 96;
    const q = (a, r) => `${f1(cx + Math.cos(a * Math.PI / 180) * r)} ${f1(cy + Math.sin(a * Math.PI / 180) * r)}`;
    const fan = a0 => C.map((c, i) => P(c, `M${q(a0 + i * 8, 24)}L${q(a0 + i * 8, 62)}A62 62 0 0 1 ${q(a0 + i * 8 + 8.4, 62)}L${q(a0 + i * 8 + 8.4, 24)}Z`, ' opacity=".9"')).join('');
    add('cm-look', '320 220', 'シーディーの うらを ひかりに かざすと、ぬって いないのに にじいろが みえる', `
      ${room(220, 186, '#dbe2dc', '#cda87c')}<rect x="10" y="16" width="92" height="112" rx="4" fill="${WHITE}"/><rect x="16" y="22" width="80" height="100" fill="#bfdfe8"/>${sun(50, 52, 13)}${P('#a9c98f', 'M16 108Q50 94 96 106V122H16Z')}<path d="M56 22V122M16 78H96" stroke="${WHITE}" stroke-width="4"/>
      ${P('#fff3c4', 'M62 40L200 32L160 146L56 66Z', ' opacity=".55"')}
      <circle cx="${cx}" cy="${cy}" r="67" fill="#aab4ba"/><circle cx="${cx}" cy="${cy}" r="65" fill="#dfe5e8"/>${P('#c3ccd1', `M${q(35, 65)}A65 65 0 0 1 ${q(150, 65)}Q${cx + 10} ${cy + 50} ${q(35, 65)}Z`)}${fan(166)}${fan(-14)}${P(WHITE, `M${q(-75, 24)}L${q(-75, 62)}A62 62 0 0 1 ${q(-62, 62)}L${q(-62, 24)}Z`, ' opacity=".8"')}
      <circle cx="${cx}" cy="${cy}" r="23" fill="#eef2f3"/><circle cx="${cx}" cy="${cy}" r="17" fill="#c9d2d6"/><circle cx="${cx}" cy="${cy}" r="9" fill="#dbe2dc"/>
      ${P('#5f8fb8', 'M282 220C284 196 280 182 270 168L294 150C312 168 320 184 320 200V220Z')}${P('#4f7fa8', 'M306 164C316 178 320 190 320 200V220H304C308 200 308 182 306 164Z')}${P('#f3cfae', 'M264 172C254 162 246 156 236 148C230 143 236 136 243 139L262 148C262 140 270 132 280 138C290 144 296 150 298 156Z')}${P('#e8b993', 'M264 172C256 164 248 158 240 151Q256 156 266 160Q284 162 298 156Z')}${line('M239 143L246 146', '#fbe6d2', 5)}
      ${tag(66, 154, 'ひかりの いろ', 162, 101, 13)}${tag(134, 202, 'シーディーで みて みよう', null, null, 13)}`);
  }

  // ---------- したの さき ----------
  add('cmt-cup', '320 226', 'したの さきは すいつく ように むしを つかまえる。からだの おもさの 3わりくらいの えものも とれる', `
    ${bg(226, '#d5e2c2')}<circle cx="70" cy="40" r="70" fill="#c3d6ab"/><circle cx="280" cy="30" r="60" fill="#c3d6ab"/>${leaf(-20, 176, -14, 1.5)}${leaf(330, 24, 160, 1.1, '#a5c482', '#8fb36c')}
    ${put(212, 118, 1.06)}
    ${line('M214 118Q170 112 116 110', '#c9604e', 15)}${line('M210 114Q170 108 120 106', '#eba08f', 5)}
    ${cricket(66, 110, 1.15)}
    ${P('#c9604e', 'M128 98C116 82 98 76 84 80C76 83 78 92 86 93C94 95 96 102 96 110S94 126 86 128C78 130 77 139 85 141C100 144 118 138 128 122Z')}${P('#e08a7c', 'M128 98C116 82 98 76 84 80C76 83 78 92 86 93C98 95 102 104 100 114C110 118 122 116 129 110Z')}${line('M92 83Q106 84 114 93', '#f6c4b9', 4)}
    ${tag(108, 28, 'さきが すいつく', 108, 90, 13)}${tag(116, 204, 'おもさ 3わりの えものも とれる', null, null, 12)}`);

  // ---------- したの ながさ ----------
  {
    const bar = (x, w, y, c, d, s) => `<rect x="${x}" y="${y}" width="${w}" height="20" fill="${c}"/><rect x="${x}" y="${y + 16}" width="${w}" height="4" fill="${d}"/>${lb(T(x + w / 2, y + 14, s, 12.5))}`;
    const cut = (xs, y) => `<path d="${xs.map(x => `M${x} ${y}v3.5M${x} ${y + 16.5}v3.5`).join('')}" stroke="${WHITE}" stroke-width="2"/>`;
    add('cmt-length', '320 252', 'したは からだの やく 2ばい。ちいさい カメレオンでは 2.5ばいの ものも ある', `
      ${bg(252, '#cfe3e0')}<circle cx="296" cy="14" r="52" fill="#b9d3bb"/><path d="M0 128H320V252H0Z" fill="#e6dcb8"/><path d="M0 128H320V133H0Z" fill="#fffdf8"/>${leaf(330, 250, 200, .9, '#a5bd74', '#8dA860')}
      ${put(176, 56, .42, { stub: true })}${tongue(177, 56, 28, 56, 6)}
      ${bar(28, 148, 102, '#eeb0a4', '#d98a7c', '2ばい')}${cut([102], 102)}${bar(176, 74, 102, '#9bcf9f', '#6fb57a', 'からだ')}
      ${put(176, 184, .3, { small: true, stub: true })}${tongue(177, 184, 44, 184, 4.6)}
      ${bar(44, 132, 218, '#eeb0a4', '#d98a7c', '2.5ばい')}${cut([70.4, 123.2], 218)}${bar(176, 53, 218, '#dcc08d', '#bd9c68', 'からだ')}
      ${tag(62, 24, 'したの ながさ', null, null, 13)}${tag(84, 152, 'ちいさい カメレオン')}`);
  }

  // ---------- 264ばいの いきおい ----------
  add('cmt-fast', '320 224', 'ちいさな カメレオンの したは、いちばん はやい ときで じゅうりょくの 264ばいの いきおいで とびだす', `
    ${bg(224, '#b9cfae')}<path d="M0 0H320V70Q240 100 160 84T0 96Z" fill="#a5c09a"/><path d="M40 0L52 170H66L62 0ZM236 0L230 170H250L262 0Z" fill="#8fab84"/>
    ${P('#8a7350', 'M0 184Q90 172 180 184T320 180V224H0Z')}${P('#756040', 'M0 204Q120 196 200 206T320 202V224H0Z')}${leaf(170, 200, -8, .8, '#c98b4c', '#ad7238')}
    <path d="M286 188V168" stroke="#efe3cc" stroke-width="7"/>${P('#c9634e', 'M268 170Q270 150 286 150T304 170Z')}<circle cx="280" cy="160" r="2.600" fill="${WHITE}"/><circle cx="292" cy="164" r="2.600" fill="${WHITE}"/>
    ${P('#fbe3a0', 'M150 108L172 88L170 101L196 96L180 108L196 120L170 116L172 130Z')}
    ${put(146, 108, .6, { small: true }, -1)}${tongue(146, 108, 262, 108, 9)}${fly(284, 106, 1, 0)}
    ${line('M176 78H222M196 90H246M176 134H228M200 146H250', WHITE, 3.4)}
    ${tag(204, 34, 'じゅうりょくの 264ばい', null, null, 14)}${tag(88, 206, 'ちいさな カメレオン')}`);

  // ---------- ゴムの ように ----------
  {
    const cap = d => `<rect x="54" y="125" width="92" height="22" rx="11" fill="${WHITE}"/><rect x="57" y="128" width="86" height="16" rx="8" fill="#f8ddd4"/>${d}`;
    const sling = (x, y, pull) => at(x, y, 1, `${line('M0 34V8M0 10Q-15 6 -15 -14M0 10Q15 6 15 -14', '#8a6449', 7)}${line('M-2 32V10Q-15 4 -16 -12', '#b0835a', 2.5)}`) + (pull ? line(`M${x - 15} ${y - 12}L${x + 44} ${y + 6}L${x + 15} ${y - 12}`, '#d9a441', 3.4) + `<circle cx="${x + 42}" cy="${y + 5}" r="6" fill="#6a98bd"/>` : '');
    const id = 'f-cmt-spring-', y1 = 86, y2 = 208, s = .96, x = 192;
    add('cmt-spring', '320 270', 'したの なかの のびちぢみ する ところに ちからを ためて、ゴムの ように いっきに はなつ', `
      <defs><clipPath id="${id}a"><path d="M0 0H320V119H0Z"/></clipPath><clipPath id="${id}b"><path d="M0 123H320V240H0Z"/></clipPath><g id="${id}c">${cham({ twig: false })}</g></defs>
      ${bg(270, '#e9d9b4')}<g clip-path="url(#${id}a)">${bg(120, '#dbe6cf')}<circle cx="20" cy="10" r="60" fill="#c6d8b2"/><use href="#${id}c" transform="translate(${x - 42 * s} ${f1(y1 - 122 * s)}) scale(${s})"/>${at(x - 42 * s, y1 - 122 * s, s, cap(line('M64 142l5 -12l5 12l5 -12l5 12l5 -12l5 12l5 -12l5 12l5 -12l5 12l5 -12l5 12', '#c9604e', 3.6)))}
      ${sling(66, 66, true)}</g>
      <path d="M0 119H320V123H0Z" fill="${WHITE}"/><g clip-path="url(#${id}b)"><rect y="123" width="320" height="120" fill="#c8dfe2"/><circle cx="20" cy="240" r="60" fill="#b3d0d4"/><use href="#${id}c" transform="translate(${x - 42 * s} ${f1(y2 - 122 * s)}) scale(${s})"/>${at(x - 42 * s, y2 - 122 * s, s, cap(line('M52 136H72l9 -7l9 14l9 -14l9 14l9 -14l9 14l9 -7', '#c9604e', 3.6)))}
      ${tongue(196, y2 + 4, 34, y2 + 4, 13)}${line('M70 188H120M96 176H150M80 232H136', WHITE, 3.4)}</g>
      ${P('#e9d9b4', 'M0 240H320V270H0Z')}${P('#dcc797', 'M0 240H320V243H0Z')}
      ${tag(80, 20, 'ちからを ためる', 224, 99.500)}${tag(62, 146, 'いっきに！', null, null, 14)}${lb(T(160, 260, 'ゴムの ように ためて はなつ', 13))}`);
  }

  // ---------- ちいさい ほど つよい ----------
  add('cmt-small', '320 268', 'からだが ちいさい カメレオンほど、からだに くらべて したを うちだす しくみが おおきく、いきおいが つよい', (() => {
    const eng = (x, y, s, rx, ry) => `<ellipse cx="${f1(x + s * 74)}" cy="${f1(y + s * 13)}" rx="${f1(rx + 2)}" ry="${f1(ry + 2)}" fill="${WHITE}"/><ellipse cx="${f1(x + s * 74)}" cy="${f1(y + s * 13)}" rx="${rx}" ry="${ry}" fill="#d9705e"/><ellipse cx="${f1(x + s * 74 - rx * .2)}" cy="${f1(y + s * 13 - ry * .35)}" rx="${f1(rx * .55)}" ry="${f1(ry * .3)}" fill="#f3b3a6"/>`;
    return `${bg(268, '#e2e6c4')}<path d="M0 104H320V268H0Z" fill="#cbdcb8"/><path d="M0 104Q80 90 160 104T320 100V130H0Z" fill="#cbdcb8"/><circle cx="310" cy="6" r="50" fill="#b9cd92"/>
      ${put(196, 48, .3, { small: true })}${tongue(197, 48, 64, 48, 5)}${line('M84 34H136M106 24H164M84 63H138M112 73H160', WHITE, 3.2)}${eng(196, 48, .3, 17, 6.2)}
      ${put(172, 168, .56)}${tongue(173, 168, 20, 168, 8)}${eng(172, 168, .56, 13, 5.5)}
      ${tag(78, 104, 'ちいさい：つよい', null, null, 13)}${tag(84, 250, 'おおきい：ふつう', null, null, 13)}${tag(254, 104, 'うちだす しくみ', 222, 53)}${line('M236 113L214 175', INK, 1.3)}<circle cx="214" cy="175" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>`;
  })());

  // ---------- 47ミリと 2.5ばい（1ミリ＝1.66） ----------
  add('cmt-25', '320 216', 'からだ 47ミリの ちいさな カメレオンの したは、からだの 2.5ばいまで のびた', `
    ${bg(216, '#cfdcc0')}${leaf(-14, 20, 8, 1.3, '#b4ca94', '#a3bd82')}${leaf(334, 8, 158, 1, '#b4ca94', '#a3bd82')}<path d="M0 150H320V216H0Z" fill="#c49a6c"/><path d="M0 150H320V154H0Z" fill="#dab88c"/><path d="M0 184H320" stroke="#b1875a" stroke-width="2"/>
    ${put(213, 70, .443, { small: true, stub: true })}${tongue(214, 70, 18, 70, 6)}
    <rect x="18" y="120" width="195" height="9" fill="#e08a7c"/><rect x="213" y="120" width="78" height="9" fill="#94754a"/>
    <path d="M18 78V120M213 74V120M291 72V120" stroke="${INK}" stroke-width="1.200" stroke-dasharray="3 3"/>
    <rect x="12" y="131" width="296" height="28" rx="2" fill="#f2d98c"/><rect x="12" y="155" width="296" height="4" fill="#d3b35e"/><path d="${[...Array(34).keys()].map(i => `M${f1(18 + i * 8.298)} 131v${i % 2 ? 7 : 13}`).join('')}" stroke="#7d6a3a" stroke-width="1.300"/>
    ${tag(112, 186, 'した 2.5ばい', 112, 124.500, 13)}${tag(256, 186, 'からだ 47ミリ', 260, 124.500, 13)}`);

  // ---------- どうがを ゆっくり ----------
  add('cmt-look', '320 224', 'みてみよう。どうがで カメレオンが したを のばす ところを ゆっくり さいせいして みる', `
    <defs><clipPath id="f-cmt-look-a"><rect x="26" y="26" width="194" height="112" rx="3"/></clipPath></defs>
    ${bg(224, '#f0dfc8')}<rect x="250" y="16" width="56" height="50" rx="3" fill="${WHITE}"/><rect x="255" y="21" width="46" height="40" fill="#bcdce4"/>
    ${person(268, 206, 2.500, { top: '#e5b844', hair: '#5a4334', long: true, legs: false })}
    <path d="M0 178H320V224H0Z" fill="#b98a5e"/><path d="M0 178H320V184H0Z" fill="#d3a678"/>${shadow(124, 188, 112, 6)}
    <path d="M176 140L200 186H212L196 140Z" fill="#5d6c75"/><rect x="16" y="16" width="214" height="170" rx="11" fill="#4a5359"/><rect x="16" y="16" width="214" height="166" rx="11" fill="#626e75"/><rect x="26" y="26" width="194" height="146" rx="3" fill="#2f363a"/>
    <g clip-path="url(#f-cmt-look-a)"><rect x="26" y="26" width="194" height="112" fill="#d9e8d0"/><circle cx="210" cy="30" r="40" fill="#bcd3a4"/>${put(118, 78, .4)}${tongue(119, 78, 48, 78, 6)}${fly(40, 77, .7, 180)}</g>
    <path d="M36 147L48 154L36 161Z" fill="${WHITE}"/><path d="M58 154H210" stroke="#7d8990" stroke-width="4" stroke-linecap="round"/><path d="M58 154H104" stroke="#e08a7c" stroke-width="4" stroke-linecap="round"/><circle cx="104" cy="154" r="6" fill="${WHITE}"/>
    ${tag(104, 206, 'ゆっくり', 104, 154, 13)}`);

  // ---------- アリストテレス ----------
  {
    const mini = (c, d, spots = '') => `${P(c, 'M0 8C1 -2 10 -10 18 -12Q21 -6 20 0C30 -10 46 -8 50 4C60 4 66 10 64 17C62 23 53 22 54 16C55 13 59 14 58 17C62 13 56 9 48 10L50 18H45L42 12H28L30 20H25L22 13C12 16 2 16 0 8Z')}${spots}<circle cx="10" cy="3" r="3.200" fill="${d}"/><circle cx="9.500" cy="3" r="1.500" fill="${INK}"/>`;
    add('cmh-aristotle', '320 262', '2300ねんほど まえ、ギリシャの アリストテレスは、カメレオンが めを いろいろな ほうへ うごかし、いろを かえる ことを かいた', `
      ${bg(262, '#cfe4ea')}<path d="M0 136H320V262H0Z" fill="#7fb0c6"/>${P('#b9c49a', 'M0 142Q60 120 140 138T320 128V262H0Z')}${P('#e2d2ac', 'M0 196Q150 186 320 194V262H0Z')}
      <rect x="6" y="52" width="26" height="150" fill="#f4eddc"/><path d="M12 56V200M19 56V200M26 56V200" stroke="#d6cbb0" stroke-width="2.600"/><rect y="42" width="38" height="11" fill="#faf5e8"/><rect y="200" width="40" height="9" fill="#e6dcc4"/>
      ${put(186, 74, .48)}
      ${arrow(196, 32, -12, 12, '#c9634e', 5)}${arrow(222, 38, 40, 10, '#c9634e', 5)}${arrow(174, 50, -58, 12, '#c9634e', 5)}
      ${shadow(88, 236, 34, 5)}${P('#efe6d2', 'M66 182H110Q120 214 118 236H58Q56 210 66 182Z')}${P('#d3c6a8', 'M96 182H110Q120 214 118 236H98Q104 210 96 182Z')}
      ${person(88, 232, 2.200, { top: '#efe6d2', hair: '#a9a197', legs: false, arm: `<path d="M-6 -21L-8.500 -13" stroke="#e3d8bf" stroke-width="4" stroke-linecap="round"/><path d="M6 -20L14 -14L21 -17" stroke="#f3cfae" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` })}
      ${P('#a9a197', 'M71 168C72 190 80 197 88 197S104 190 105 168Q101 176 96 174Q88 171 80 174Q75 176 71 168Z')}${line('M84 180Q88 183 92 180', '#7d6055', 2)}${line('M70 186L110 226M74 184L116 214', '#c9b98f', 2.600)}
      <path d="M138 216H320V236H138Z" fill="#cbbd9c"/><path d="M138 216H320V221H138Z" fill="#e9dfc6"/><rect x="146" y="148" width="164" height="68" fill="#f3e2b4"/><rect x="146" y="206" width="164" height="10" fill="#dcc68e"/><rect x="140" y="144" width="9" height="76" rx="4" fill="#c79d5c"/><rect x="307" y="144" width="9" height="76" rx="4" fill="#c79d5c"/>
      ${at(156, 168, .92, mini('#6fb57a', '#c5e6b4'))}${arrow(238, 175, 90, 8, '#c97f3e', 5)}${at(242, 168, .92, mini('#6f8a5a', '#d6dcb0', `<g fill="${INK}"><circle cx="26" cy="1" r="2.400"/><circle cx="34" cy="-2" r="2.400"/><circle cx="33" cy="6" r="2.400"/><circle cx="42" cy="2" r="2.400"/><circle cx="16" cy="-4" r="1.800"/><circle cx="54" cy="8" r="1.700"/></g>`))}
      ${line('M160 198H226M246 198H298', '#b89a5e', 2)}${line('M132 198L149 177', '#7a5a3c', 3)}
      ${tag(80, 20, '2300ねんほど まえ')}${tag(102, 80, 'めが うごく', 199, 68)}${tag(62, 250, 'アリストテレス')}${tag(228, 250, 'いろが かわる')}`);
  }

  // ---------- くうきを たべる？ ----------
  add('cmh-air', '320 224', 'むかしの ヨーロッパでは、カメレオンは くうきだけを たべて いきて いると いわれて いた', `
    ${bg(224, '#ecd9b0')}${cloud(226, 28, .8, '#f8eed6')}${P('#cfc391', 'M0 156Q70 126 150 150T320 136V224H0Z')}
    ${P('#a89878', 'M24 142V110H30V104H36V110H42V104H48V110H60V92H56V84H62V88H67V84H73V88H78V84H84V92H80V146H24Z')}${P('#8c7d60', 'M70 88H73V88H78V84H84V92H80V146H68V88Z')}${P('#6b5d47', 'M44 146V132Q50 124 56 132V146ZM68 100h5v9h-5z')}
    ${P('#b5b578', 'M0 190Q120 160 320 186V224H0Z')}
    ${put(134, 86, .68, { open: true })}
    ${line('M10 66H84Q100 66 118 78M20 84H122M10 102H78Q100 102 118 93', '#6fa6bd', 4.500)}${line('M56 66C76 66 78 48 66 47C58 47 58 56 64 56', '#6fa6bd', 4.500)}${P('#6fa6bd', 'M130 85L117 76V93Z')}
    ${tag(82, 26, 'くうきを たべる？', null, null, 13)}${tag(160, 204, 'むかしの ヨーロッパ', null, null, 13)}`);

  // ---------- 1646ねん ブラウン ----------
  add('cmh-browne', '320 244', '1646ねん、イギリスの ブラウンは、カメレオンの おなかから ハエや いもむしが みつかった ことから、くうきだけでは ないと かいた', `
    ${bg(244, '#8a9a86')}<path d="M0 0H320V8H0Z" fill="#76866f"/><rect x="118" y="14" width="202" height="42" fill="#6b4d38"/><rect x="122" y="18" width="198" height="34" fill="#54392a"/>${[[126, 11, 28, '#a84c39'], [138, 9, 25, '#c9a24e'], [148, 12, 30, '#4f7fa8'], [161, 9, 26, '#7a9a6a'], [171, 13, 29, '#8a5a44'], [262, 11, 27, '#4f7fa8'], [274, 9, 30, '#a84c39'], [284, 12, 25, '#c9a24e'], [297, 10, 29, '#7a9a6a']].map(([x, w, h, c]) => `<rect x="${x}" y="${52 - h}" width="${w}" height="${h}" fill="${c}"/>`).join('')}
    ${P('#4a3626', 'M44 112C28 134 30 164 38 170H86C94 164 96 134 80 112Z')}
    ${person(62, 206, 2.500, { top: '#3f454b', hair: '#5a412e', legs: false, arm: `<path d="M-6 -20L-9 -9" stroke="#4c5359" stroke-width="4.400" stroke-linecap="round"/><path d="M6 -20L12 -11L18 -12" stroke="#4c5359" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="-12.500" r="2.200" fill="#f3cfae"/>` })}
    ${P(WHITE, 'M42 148Q62 142 82 148L84 162L64 154L62 158L60 154L40 162Z')}${P('#5a412e', 'M58 142H66L62 150ZM53 134Q58 130 62 133Q66 130 71 134Q66 137 62 135Q58 137 53 134Z')}
    <path d="M0 196H320V244H0Z" fill="#7a5238"/><path d="M0 196H320V202H0Z" fill="#a27450"/>
    ${P('#8a5a44', 'M118 78H312V206H118Z')}${P('#f3e8cc', 'M122 74Q170 66 215 76Q262 66 308 74V198Q262 190 215 200Q170 190 122 198Z')}${P('#ddcda6', 'M215 76Q226 72 236 72V194Q226 196 215 200Z')}
    ${put(134, 126, .56, { twig: false })}
    <circle cx="200" cy="125" r="29" fill="${WHITE}"/><circle cx="200" cy="125" r="26" fill="#f0cfae"/>${fly(200, 116, .78, 20)}${worm(200, 137, .95)}
    ${line('M108 172L124 146', '#fffdf8', 5)}${line('M107 176L126 142', '#c9d3d8', 1.600)}
    ${line('M136 186H200M232 186H296M262 88H296', '#c4b184', 2)}
    ${tag(56, 26, '1646ねん', null, null, 14)}${tag(62, 224, 'ブラウン', null, null, 13)}${tag(226, 224, 'おなかに むし', 208, 150, 13)}`);

  // ---------- かかりの ひとに きく ----------
  add('cmh-look', '320 240', 'みてみよう。どうぶつえんで、カメレオンが なにを たべて いるか かかりの ひとに きく', `
    ${room(240, 200, '#dce6d6', '#c8b590')}
    <rect x="166" y="150" width="148" height="66" rx="3" fill="#8a7a69"/><rect x="166" y="150" width="148" height="7" fill="#a89786"/><path d="M240 160V212" stroke="#75675a" stroke-width="2"/>
    <defs><clipPath id="f-cmh-look-a"><rect x="172" y="36" width="136" height="110"/></clipPath></defs><rect x="166" y="28" width="148" height="124" rx="4" fill="#5d6c75"/><rect x="172" y="36" width="136" height="110" fill="#c3dcc0"/>
    <g clip-path="url(#f-cmh-look-a)">${leaf(170, 48, 20, .7)}${leaf(312, 40, 150, .7)}<rect x="172" y="136" width="136" height="10" fill="#a98a63"/>${put(190, 88, .44)}${P(WHITE, 'M180 146L232 36H250L198 146Z', ' opacity=".22"')}</g>
    ${shadow(44, 224, 22, 4)}${shadow(118, 226, 28, 4)}
    ${person(44, 224, 1.850, { top: '#e09d62', bottom: '#4f6f8c' })}
    ${person(116, 226, 2.500, { top: '#4f9a74', bottom: '#7d6f56', arm: `<path d="M-6 -21L-9 -13M6 -21L9 -14" stroke="#4f9a74" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9" cy="-12" r="1.800" fill="#f3cfae"/>` })}
    ${P('#3f8562', 'M94 140Q94 118 116 118T138 140Q126 134 116 135Q104 135 94 140Z')}${P('#2f6d4e', 'M90 142Q104 133 124 136Q112 141 92 145Z')}
    <ellipse cx="146" cy="190" rx="27" ry="8" fill="#b7c4ca"/><ellipse cx="146" cy="188" rx="24" ry="6" fill="#e8eef0"/>${cricket(138, 183, .38)}${worm(157, 184, .6)}<circle cx="128" cy="192" r="4.600" fill="#f3cfae"/>
    ${P(WHITE, 'M46 94H62L48 130Z')}${tag(74, 92, 'なにを たべるの？', null, null, 13)}`);

  // ---------- かざりと たてがみ ----------
  {
    const acacia = (x, y, s) => at(x, y, s, `${line('M0 0L-2 -26M-2 -20L-14 -34M-2 -20L12 -34', '#8a6449', 4)}${P('#8fa35e', 'M-36 -34Q-30 -48 0 -48T38 -34Q20 -30 0 -32T-36 -34Z')}`);
    add('cmw-crest', '320 226', 'ライオンと よばれたのは、あたまの かざりが ライオンの たてがみに にて いたから かも しれない', `
      ${bg(226, '#f2d9a8')}${sun(178, 56, 13)}<path d="M0 136Q100 124 200 134T320 130V226H0Z" fill="#dcbc74"/>${acacia(188, 138, .7)}<path d="M0 188Q150 178 320 190V226H0Z" fill="#c9a257"/>
      ${put(160, 122, .92, { stub: true }, -1)}
      ${shadow(252, 204, 50, 6)}${at(252, 112, 1.02, lionBody + lion())}
      ${tag(74, 24, 'あたまの かざり', 84, 62, 13)}${tag(258, 32, 'たてがみ？', 252, 78, 13)}`);
  }

  // ---------- ライオンと ダンデライオン ----------
  {
    const petals = (n, r, w, c, o = 0) => `<g fill="${c}">${[...Array(n).keys()].map(i => `<ellipse cy="${-r}" rx="${w}" ry="${f1(r * .5)}" transform="rotate(${f1(i * 360 / n + o)})"/>`).join('')}</g>`;
    const tooth = 'M0 0L16 -9L15 -20L32 -18L33 -31L52 -27L56 -39L80 -40L94 -32L82 -22L64 -17L58 -8L42 -9L36 1L20 -1Z';
    add('cmw-lion', '320 250', 'えいごの ライオンも ギリシャごの レオンから。ダンデライオンは 「ライオンの は」', `
      ${bg(250, '#c4dfe6')}${cloud(160, 32, .8)}${P('#a9c587', 'M0 120Q90 100 180 116T320 108V250H0Z')}${P('#8fb26c', 'M0 168Q150 156 320 170V250H0Z')}
      ${shadow(78, 172, 48, 6)}${at(78, 78, 1.02, lionBody + lion(true))}
      ${line('M236 170C232 140 240 110 236 74', '#7fa565', 7)}${line('M234 168C230 140 238 110 234 80', '#a3c383', 2)}
      ${[[1, 4, '#4f8a45'], [-1, 4, '#4f8a45'], [1, 26, '#6ba55a'], [-1, 26, '#5f974f']].map(([d, r, c]) => `<path transform="translate(236 172) scale(${d * .84} .84) rotate(${r})" d="${tooth}" fill="${c}"/>`).join('')}
      <g transform="translate(236 78)">${petals(20, 27, 5, '#e0a733')}${petals(16, 20, 5, '#f4c545', 9)}${petals(12, 13, 4.500, '#fbd966', 4)}<circle r="8" fill="#e6ae35"/></g>
      ${tag(78, 192, 'ライオン', null, null, 13)}${tag(236, 192, 'ダンデライオン', null, null, 13)}${tag(236, 20, '「ライオンの は」', null, null, 12)}${tag(160, 230, 'どちらも 「ライオン」', null, null, 13)}`);
  }

  // ---------- すぐ かわる ひと ----------
  {
    const old = (x, s, top, hair, hat, look) => { const o = person(x, 178, s, { top, bottom: '#6b5a4c', hair, mouth: look }); return `${shadow(x, 178, 9 * s, 3)}${o}${at(x, 178, s, `${P(top, 'M-7.500 -14H7.500L9 -7.500Q0 -5 -9 -7.500Z')}<ellipse cy="-23" rx="7.500" ry="2.600" fill="${WHITE}"/><path d="M-6 -22.500L-4 -21L-2 -22.500L0 -21L2 -22.500L4 -21L6 -22.500" stroke="#d9d3c4" stroke-width=".8" fill="none"/>${P(hat, 'M-10.500 -36Q0 -39 10.500 -36Q9.500 -34 0 -35T-10.500 -36ZM-7 -36.500Q-7 -45 0 -45T7 -36.500Q0 -38.500 -7 -36.500Z')}${line('M5 -38Q12 -44 9 -48', WHITE, 1.8)}`)}`; };
    const say = (x, y, c, sq, r = 1) => `<ellipse cx="${x}" cy="${y}" rx="20" ry="15" fill="${WHITE}"/>${P(WHITE, `M${x - 6} ${y + 10}H${x + 6}L${x + 2 * r} ${y + 24}Z`)}${sq ? `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="2" fill="${c}"/>` : `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`}`;
    const house = (x, w, h, c) => `<rect x="${x}" y="${150 - h}" width="${w}" height="${h}" fill="${c}"/>${P('#a5704f', `M${x - 5} ${152 - h}L${x + w / 2} ${124 - h}L${x + w + 5} ${152 - h}Z`)}<path d="M${x} ${150 - h * .5}H${x + w}M${x + w / 2} ${152 - h}V150M${x} ${150 - h * .5}L${x + w / 2} ${152 - h}L${x + w} ${150 - h * .5}" stroke="#9a7455" stroke-width="3" fill="none"/>`;
    add('cmw-person', '320 224', 'えいごでは、ようすや かんがえを すぐ かえる ひとの ことも カメレオンと いう。1580ねんだいから', `
      ${bg(224, '#cfe0e2')}${house(2, 60, 74, '#f1e6cc')}${house(66, 52, 58, '#eadbbd')}${house(200, 54, 62, '#eadbbd')}${house(258, 60, 78, '#f1e6cc')}<path d="M0 150H320V224H0Z" fill="#cdb893"/><path d="M0 150H320V154H0Z" fill="#b7a07a"/><path d="M20 192H50M90 200H124M200 196H236M270 188H300" stroke="#b7a07a" stroke-width="3" stroke-linecap="round"/>
      ${old(38, 1.900, '#c9634e', '#5a4334', '#8e3b30')}${old(100, 1.900, '#c9634e', '#c97f3e', '#4a5a52')}${say(38, 66, '#c9634e')}${say(100, 66, '#c9634e')}
      ${arrow(180, 140, 90, 24, '#e09d62', 10)}
      ${old(222, 1.900, '#5f8fb8', '#c97f3e', '#4a5a52')}${old(284, 1.900, '#5f8fb8', '#4a4038', '#34566f')}${say(222, 66, '#5f8fb8', true)}${say(284, 66, '#5f8fb8', true)}
      ${tag(160, 24, '1580ねんだいから', null, null, 13)}${tag(160, 204, 'すぐ かわる ひと', null, null, 13)}`);
  }

  // ---------- じしょ ----------
  add('cmw-dict', '320 230', 'いまの じしょでも、カメレオンには かんがえを よく かえる ひと と いう いみが ある', `
    <defs><clipPath id="f-cmw-dict-a"><rect x="34" y="32" width="112" height="72" rx="3"/></clipPath></defs>${bg(230, '#b9885c')}<path d="M0 50H320M0 112H320M0 176H320" stroke="#a87850" stroke-width="2.500"/><path d="M0 0H70L0 60Z" fill="#c99a6c"/>
    ${P('#2a2924', 'M22 26H306V194H22Z', ' opacity=".16"')}<rect x="16" y="18" width="288" height="168" rx="6" fill="#4f7fa8"/><rect x="16" y="180" width="288" height="6" rx="3" fill="#3d678c"/>
    ${P('#e2d9c2', 'M22 28Q90 14 160 28Q230 14 298 28V180Q230 168 160 182Q90 168 22 180Z')}${P(WHITE, 'M22 24Q90 10 160 24Q230 10 298 24V174Q230 162 160 176Q90 162 22 174Z')}${P('#e9e2d0', 'M160 24Q172 20 184 19V170Q172 172 160 176Z')}
    <rect x="34" y="32" width="112" height="72" rx="3" fill="#dcead2"/><g clip-path="url(#f-cmw-dict-a)">${put(44, 66, .36)}</g>
    ${line('M36 118H144M36 130H144M36 142H122', '#b9b2a2', 3)}
    <g transform="translate(8 0)"><rect x="178" y="32" width="110" height="98" rx="3" fill="#f6e2c0"/>${person(233, 128, 1.500, { top: '#e5b844', hair: '#6b4a35' })}
    <circle cx="200" cy="54" r="13" fill="${WHITE}"/><circle cx="212" cy="70" r="3" fill="${WHITE}"/><circle cx="200" cy="54" r="6.500" fill="#c9634e"/><circle cx="267" cy="54" r="13" fill="${WHITE}"/><circle cx="254" cy="70" r="3" fill="${WHITE}"/><rect x="261" y="48" width="12" height="12" rx="1.500" fill="#5f8fb8"/>${line('M218 50Q233 40 246 47', '#c97f3e', 3.500)}${P('#c97f3e', 'M253 52L243 53L248 43Z')}</g>
    ${lb(T(241, 149, 'よく かわる ひと', 13))}
    ${P('#e5b844', 'M226 200L300 206L299 214L225 208Z')}${P('#f3cfae', 'M226 200L225 208L214 203Z')}${P(INK, 'M218 201.500L217.500 204.500L214 203Z')}
    ${tag(110, 208, 'じしょの いみ', null, null, 13)}`);

  // ---------- ことばの たび（地図） ----------
  {
    const X = l => f1((l + 11.5) * 8.1), Y = l => f1((59.6 - l) * 11);
    const poly = p => 'M' + p.map(([a, b]) => `${X(a)} ${Y(b)}`).join('L') + 'Z';
    const EU = [[29, 60], [24, 59.4], [23.5, 58.5], [24.4, 57.2], [21.6, 57.4], [21, 55.3], [19.6, 54.4], [18.6, 54.7], [16.5, 54.4], [14, 54], [11, 54], [10.8, 57.4], [8.2, 57], [8.6, 53.8], [5, 53.2], [3.5, 51.4], [1.6, 50.8], [1.4, 50.1], [.2, 49.6], [-1.3, 49.3], [-1.8, 49.7], [-1.5, 48.6], [-4.7, 48.5], [-4.2, 47.8], [-2, 47.1], [-1.2, 46], [-1.4, 43.5], [-4, 43.4], [-9, 43.4], [-8.8, 41], [-9.4, 38.8], [-8.9, 37], [-6.4, 36.8], [-5.5, 36], [-2, 36.8], [-.3, 38.5], [-.2, 39.8], [3.1, 41.9], [3.2, 43.2], [5, 43.3], [7.4, 43.7], [8.9, 44.4], [10.4, 43.4], [11.6, 42.3], [13.4, 41.2], [15, 40.1], [15.8, 39.8], [16.2, 38.8], [15.7, 38], [16.6, 38.4], [17.1, 39.1], [16.6, 39.7], [17.2, 40.4], [18.4, 39.9], [18, 40.7], [16, 41.6], [14.2, 42.5], [13.5, 43.6], [12.3, 44.4], [12.4, 45.4], [13.7, 45.6], [14.5, 45.1], [16, 43.5], [19.3, 42], [19.4, 40.5], [20.7, 38.9], [21.4, 38.2], [23, 38], [24, 37.7], [23.6, 38.6], [22.9, 39.4], [22.8, 40.4], [24, 40.7], [26, 40.8], [27.5, 41], [29, 41.3]];
    const PEL = [[21.3, 37.9], [22.9, 37.9], [23.3, 37.4], [22.9, 36.6], [21.8, 36.8]];
    const GB = [[-5.6, 50.1], [-3.5, 50.3], [-1, 50.7], [1.4, 51.2], [.8, 51.6], [1.7, 52.7], [.3, 53], [-.2, 54.1], [-1.6, 55.1], [-2.2, 56.1], [-2, 57.6], [-4, 57.7], [-3.1, 58.6], [-5, 58.6], [-5.8, 57], [-5.4, 55.6], [-4.8, 54.8], [-3.2, 54.8], [-3, 53.5], [-4.6, 53.2], [-4.1, 52.4], [-5.2, 51.8], [-3, 51.4], [-4.3, 51.1]];
    const IE = [[-6, 52.2], [-6.1, 54], [-5.6, 54.7], [-7.4, 55.3], [-8.5, 54.4], [-10, 54.2], [-9, 53.2], [-10.2, 51.9], [-8.5, 51.7]];
    const SI = [[12.5, 38], [15.5, 38.2], [15.1, 36.7]], SA = [[8.2, 40.9], [9.6, 40.9], [9.5, 39.2], [8.5, 39]], CO = [[8.7, 42.5], [9.4, 43], [9.5, 41.6]];
    const TR = [[29, 40.9], [26.3, 40], [26.6, 38.4], [27.4, 37], [29, 36.4]];
    const SC = [[5, 62], [5.5, 58.9], [7, 58], [8.5, 58.2], [10.5, 59.3], [11.2, 58.8], [12.6, 56.4], [13, 55.4], [14.3, 55.6], [16.4, 56.6], [16.8, 58.6], [19, 59.8], [18, 62]];
    const all = [SC, EU, PEL, GB, IE, SI, SA, CO, TR].map(poly).join('');
    const pt = (l, a, c) => `<circle cx="${X(l)}" cy="${Y(a)}" r="7" fill="${WHITE}"/><circle cx="${X(l)}" cy="${Y(a)}" r="4.500" fill="${c}"/>`;
    const leg = (a, b, k) => { const [x0, y0, x1, y1] = [X(a[0]), Y(a[1]), X(b[0]), Y(b[1])], mx = (x0 + x1) / 2 + k * (y1 - y0), my = (y0 + y1) / 2 - k * (x1 - x0), t = Math.atan2(y1 - my, x1 - mx), e = [x1 - Math.cos(t) * 10, y1 - Math.sin(t) * 10]; return `<path d="M${x0} ${y0}Q${f1(mx)} ${f1(my)} ${f1(e[0] - Math.cos(t) * 6)} ${f1(e[1] - Math.sin(t) * 6)}" stroke="#c9634e" stroke-width="4" fill="none" stroke-dasharray="7 4"/><path transform="translate(${f1(e[0])} ${f1(e[1])}) rotate(${f1(t * 180 / Math.PI)})" d="M2 0L-10 -7V7Z" fill="#c9634e"/>`; };
    const G = [23.2, 38.3], R = [12.6, 41.9], F = [2.4, 48.7], E = [-.6, 51.8];
    add('cmw-route', '320 264', 'ギリシャごから ラテンご、フランスごを へて えいごに はいった', `
      ${bg(264, '#a9cdd8')}<path transform="translate(2 4)" d="${all}" fill="#86b1c0"/><path d="${all}" fill="#e6d9ae" stroke="#e6d9ae" stroke-width="2" stroke-linejoin="round"/><path d="${poly(GB)}" fill="#a9cf9f"/>
      ${leg(G, R, .22)}${leg(R, F, .18)}${leg(F, E, -.1)}${pt(...G, '#4f7fa8')}${pt(...R, '#e5b844')}${pt(...F, '#8f83bf')}${pt(...E, '#4f9a74')}
      ${tag(262, 206, 'ギリシャご')}${tag(232, 160, 'ラテンご')}${tag(162, 104, 'フランスご')}${tag(190, 66, 'えいご 1300ねんだい', X(E[0]), Y(E[1]))}${tag(250, 24, 'ことばの たび', null, null, 13)}`);
  }

  // ---------- しゃしんで くらべる ----------
  add('cmw-look', '320 222', 'みてみよう。カメレオンの あたまの かたちを しゃしんで みて、ライオンに にて いるか かんがえる', `
    <defs><clipPath id="f-cmw-look-a"><rect x="-62" y="-54" width="124" height="98"/></clipPath></defs>
    ${bg(222, '#a9c4b4')}<path d="M0 0H320V222H0Z" fill="#b7cfbf"/><path d="M0 26H320M0 74H320M0 122H320M0 170H320M32 0V222M96 0V222M160 0V222M224 0V222M288 0V222" stroke="#c6dacb" stroke-width="9"/>
    ${P('#2a2924', 'M18 34L148 24L158 142L28 152Z', ' opacity=".15"')}<g transform="translate(84 82) rotate(-5)"><rect x="-68" y="-60" width="136" height="118" rx="2" fill="${WHITE}"/><g clip-path="url(#f-cmw-look-a)"><rect x="-62" y="-54" width="124" height="98" fill="#f0c9a0"/><circle cx="-60" cy="-50" r="40" fill="#a9c077"/>${put(-50, 14, .86, { twig: false })}</g></g>
    ${P('#2a2924', 'M178 24L308 34L298 152L168 142Z', ' opacity=".15"')}<g transform="translate(238 82) rotate(5)"><rect x="-68" y="-60" width="136" height="118" rx="2" fill="${WHITE}"/><rect x="-62" y="-54" width="124" height="98" fill="#bcdce4"/><path d="M-62 14H62V44H-62Z" fill="#dcbc74"/>${P('#cf9f52', 'M-26 12L-32 44H32L26 12Z')}${at(0, -6, 1, lion())}</g>
    <path d="M262 222C262 198 266 186 274 176L306 186C312 196 316 210 316 222Z" fill="#e09d62"/>${P('#f3cfae', 'M272 180C262 168 254 156 248 146C245 139 253 136 257 142L270 156C274 150 280 150 284 154C290 150 296 154 297 158C304 158 308 164 308 172L304 188Z')}${line('M271 158L278 168M284 156L289 167M297 160L299 169', '#e0b088', 2)}
    ${tag(146, 186, 'にてる？', null, null, 15)}`);
})();
