// 場面の図：ワイファイの れきし（wf-）と リモコンの ことば（rcw-）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const lb = s => `<g class="lb">${s}</g>`;
  const RED = '#c9634e', BLUE = '#4f8fc4', SKIN = '#f3cfae', PUR = '#7565ad', NAVY = '#3b4557';
  const B = (x, y, s, size = 13, c = '', a = 'middle') => T(x, y, s, size, c, a, 700);
  const R = (x, y, w, h, c, rx = 0) => `<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}"${rx ? ` rx="${rx}"` : ''} fill="${c}"/>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // よこに すすむ でんぱ。d=-1 で 左むき
  const wave = (x, y, r, c = BLUE, d = 1, w = 3) => `<path d="M${x} ${y - r}Q${+(x + r * 0.7 * d).toFixed(1)} ${y} ${x} ${y + r}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const waves = (x, y, d = 1, n = 3, c = BLUE) => rep(n, i => wave(x + i * 10 * d, y, 7 + i * 5, c, d));
  const router = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -14V-34M14 -14V-34" stroke="#5d6c75" stroke-width="4" stroke-linecap="round"/><rect x="-23" y="-16" width="46" height="16" rx="4" fill="#eef1f1"/><path d="M-23 -5H23V-4Q23 0 19 0H-19Q-23 0 -23 -4Z" fill="#a9b6bc"/><circle cx="-13" cy="-10" r="2" fill="#5f9f7f"/><circle cx="-6" cy="-10" r="2" fill="#5f9f7f"/><circle cx="1" cy="-10" r="2" fill="#6a98bd"/></g>`;
  // むかしの つくえの コンピューター。(x, y) が 下の まんなか
  const pc = (x, y, s = 1, scr = '#33524a') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -16H30V-4H-30Z" fill="#dcd2b8"/><path d="M-30 -8H30V-4H-30Z" fill="#b9ad8f"/><path d="M4 -13H24V-10H4Z" fill="#8a8069"/><path d="M-12 -21H12V-16H-12Z" fill="#b9ad8f"/><rect x="-24" y="-58" width="48" height="38" rx="4" fill="#e6ddc6"/><path d="M16 -58H20Q24 -58 24 -54V-24Q24 -20 20 -20H16Z" fill="#c4b898"/><rect x="-19" y="-54" width="34" height="28" rx="4" fill="${scr}"/><path d="M-14 -47H4M-14 -41H9M-14 -35H-2" stroke="#9fd3b4" stroke-width="2.400"/><path d="M-26 -2H26L29 4H-29Z" fill="#e6ddc6"/><path d="M-22 1H22" stroke="#a89c7f" stroke-width="2.500" stroke-dasharray="3 1.500"/></g>`;
  // ノートパソコン（しょうめん）
  const lap = (x, y, s = 1, c = '#8d9ca4', scr = '#a9d6ea') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-23" y="-35" width="46" height="31" rx="3" fill="${c}"/><rect x="-20" y="-32" width="40" height="25" fill="${scr}"/><path d="M-20 -32H-2L-14 -7H-20Z" fill="${WHITE}" opacity=".35"/><path d="M-25 -4H25L30 2H-30Z" fill="#c9d2d6"/><path d="M-30 2H30V4H-30Z" fill="#7f8e96"/></g>`;
  const phone = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-10" y="-19" width="20" height="38" rx="3.500" fill="#33383d"/><rect x="-7.500" y="-15" width="15" height="30" rx="1" fill="#a9d6ea"/><path d="M-7.500 -15H1L-7.500 6Z" fill="${WHITE}" opacity=".4"/></g>`;
  // せびろの 人
  const suit = (x, y, s, o = {}, tie = RED) => `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3.400 -22.800Q0 -21.600 3.400 -22.800L0 -14Z" fill="${WHITE}"/><path d="M0 -21.800L1.400 -20L.700 -14.500L0 -13.500L-.700 -14.500L-1.400 -20Z" fill="${tie}"/></g>`;
  const reach = (c, ex, ey) => { const s = Math.sign(ex); return `<path d="M${-6 * s} -21.500L${-8.6 * s} -13.500M${6 * s} -21.500L${ex} ${ey}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${-8.9 * s}" cy="-12.200" r="1.800" fill="${SKIN}"/><circle cx="${ex + 1.5 * s}" cy="${ey}" r="2" fill="${SKIN}"/>`; };
  const both = (c, l, r) => `<path d="M-6 -21.500L${l[0]} ${l[1]}M6 -21.500L${r[0]} ${r[1]}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${l[0]}" cy="${l[1]}" r="2.100" fill="${SKIN}"/><circle cx="${r[0]}" cy="${r[1]}" r="2.100" fill="${SKIN}"/>`;
  const paper = (x, y, w, h, n, c = '#cdbb95') => `${R(x + 2, y + 3, w, h, '#8a7a69', 1)}${R(x, y, w, h, '#fbf3df', 1)}<path d="${rep(n, i => `M${x + 5} ${+(y + (i + 1) * h / (n + 1)).toFixed(1)}h${w - (i === n - 1 ? 18 : 10)}`)}" stroke="${c}" stroke-width="2.400"/>`;
  const win = (x, y, w, h, c = '#bfe0ee') => `${R(x - 4, y - 4, w + 8, h + 8, WHITE)}${R(x, y, w, h, c)}`;
  const bars = (x, y, w, h) => `<path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${WHITE}" stroke-width="3"/>`;
  const table = (x, y, w, h, c = '#b0835a') => `${R(x, y, w, h, c)}${R(x, y, w, 6, '#d0a67a')}${R(x, y + 6, w, 4, '#8a6449')}`;
  const remote = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-6 -56H6V-51H-6Z" fill="#8e4a4a"/><path d="M-16 -44Q-16 -52 -8 -52H8Q16 -52 16 -44V44Q16 52 8 52H-8Q-16 52 -16 44Z" fill="#4a5056"/><path d="M8 -52Q16 -52 16 -44V44Q16 52 8 52Q12 48 12 42V-44Q12 -50 8 -52Z" fill="#33383d"/><circle cy="-38" r="5" fill="${RED}"/>${rep(3, i => [-8, 0, 8].map(a => `<circle cx="${a}" cy="${-22 + i * 11}" r="3.400" fill="#dfe5e7"/>`).join(''))}<rect x="-10" y="14" width="7" height="18" rx="3.500" fill="#6a98bd"/><rect x="3" y="14" width="7" height="18" rx="3.500" fill="#e5b844"/></g>`;
  const dish = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0L-8 -44H10L24 0Z" fill="#8d9ca4"/><path d="M6 -44H10L24 0H12Z" fill="#6f7f88"/><path d="M-13 -28H17M-18 -13H21" stroke="#5d6c75" stroke-width="3"/><g transform="translate(0 -52) rotate(32)"><path d="M-46 -14Q0 40 46 -14Z" fill="#aebac0"/><path d="M8 11Q30 6 46 -14H20Z" fill="#8d9ca4"/><ellipse cy="-14" rx="46" ry="10" fill="#eef1f1"/><ellipse cy="-11" rx="36" ry="6" fill="#c9d2d6"/><path d="M-30 -13L0 -46L30 -13" stroke="#5d6c75" stroke-width="2.500" fill="none"/><circle cy="-46" r="5" fill="${RED}"/></g></g>`;

  add('rc-look-bt-mark', '320 230', 'みてみよう：イヤホンのケースやスマホのせっていで、ブルートゥースのマークをさがす', `
    ${bg(230, '#d3aa7c')}<path d="M0 54H320M0 112H320M0 170H320M96 0V54M240 54V112M40 112V170" stroke="#c0935f" stroke-width="1.600"/>
    ${shadow(84, 170, 62, 10)}<path d="M36 90Q36 40 56 36H112Q132 40 132 90Z" fill="#c9d2d6"/><path d="M44 88Q44 48 60 44H108Q124 48 124 88Z" fill="#8d9ca4"/>
    ${[64, 104].map(x => `<path d="M${x - 5} 78V100H${x + 5}V78Z" fill="#dfe5e7"/><circle cx="${x}" cy="72" r="13" fill="${WHITE}"/><circle cx="${x + 2}" cy="74" r="7" fill="#c9d2d6"/>`).join('')}
    <path d="M32 90H136V130Q136 166 104 166H64Q32 166 32 130Z" fill="#eef1f1"/><path d="M120 90H136V130Q136 166 104 166H92Q122 160 120 130Z" fill="#c9d2d6"/><path d="M32 90H136V95H32Z" fill="${WHITE}"/>
    <path d="M194 42H282Q292 42 292 52V230H188V52Z" fill="#8a6449" opacity=".3"/>
    <path d="M176 230L170 170Q166 130 184 118V230ZM286 122q12 -2 13 7t-9 11zM286 146q14 -2 14 8t-12 11zM286 170q13 -1 13 9t-12 10z" fill="${SKIN}"/>
    <rect x="182" y="16" width="106" height="206" rx="12" fill="#33383d"/><rect x="188" y="26" width="94" height="184" rx="4" fill="#e8eef0"/><path d="M188 30Q188 26 192 26H278Q282 26 282 30V54H188Z" fill="${BLUE}"/>
    ${R(188, 62, 94, 44, WHITE)}${R(240, 73, 34, 20, '#5f9f7f', 10)}<circle cx="264" cy="83" r="8" fill="${WHITE}"/>
    ${[124, 150, 176].map(y => `<circle cx="202" cy="${y}" r="7" fill="#b7c4ca"/><path d="M216 ${y}h${y === 150 ? 38 : 54}" stroke="#b7c4ca" stroke-width="5" stroke-linecap="round"/>`).join('')}
    ${[[84, 130, 1], [211, 83, 0.78]].map(([x, y, s]) => `<ellipse cx="${x}" cy="${y}" rx="${14 * s}" ry="${21 * s}" fill="${BLUE}"/>${lb(B(x, y + 7 * s, '？', 19 * s, WHITE))}`).join('')}
    ${lb(B(235, 45, 'せってい', 13, WHITE) + B(257, 104, 'オン', 11.5, '#3d7d5e'))}
    ${tag(84, 20, 'イヤホンの ケース', null, null, 13)}${tag(92, 200, 'マークは どこかな', null, null, 14)}`);

  {
    const gate = (x, c, d, l) => `<path d="M${x - 24} 146H${x + 24}L${x + 44} 252H${x - 44}Z" fill="${d}"/><path d="M${x - 24} 146H${x + 24}L${x + 39} 252H${x - 39}Z" fill="${c}"/>${R(x - 32, 98, 8, 54, '#8a6449')}${R(x + 24, 98, 8, 54, '#8a6449')}<path d="M${x - 24} 108L${x - 40} 116V160L${x - 24} 150ZM${x + 24} 108L${x + 40} 116V160L${x + 24} 150Z" fill="#d0a67a"/><path d="M${x - 24} 128L${x - 40} 138M${x + 24} 128L${x + 40} 138" stroke="#a9825c" stroke-width="2.500"/>${R(x - 36, 82, 72, 23, WHITE, 5)}${lb(B(x, 99, l, 14))}${wave(x - 7, 184, 8, WHITE)}${wave(x + 3, 184, 13, WHITE)}`;
    add('wf-1985-bands', '320 252', '1985ねん、アメリカは902〜928メガヘルツ、2400〜2483.5メガヘルツ、5725〜5850メガヘルツを、めんきょなしでつかえるようにした', `
      ${bg(252, '#cfe3ea')}${cloud(40, 62, 0.8)}${cloud(286, 58, 0.7)}<path d="M0 140Q80 122 160 136T320 130V252H0Z" fill="#8fb583"/>
      <path d="M102 58L160 34L218 58Z" fill="#cdbb95"/>${R(106, 58, 108, 82, '#efe3cc')}${rep(6, i => R(111 + i * 18.4, 60, 7, 78, '#d8c6a0'))}
      <path d="M0 116H320M0 134H320" stroke="#a9825c" stroke-width="5"/>${rep(17, i => R(i * 20 - 2, 108, 6, 38, '#c39a6d', 1))}
      ${gate(55, '#e9c566', '#c9a23f', '900メガ')}${gate(160, '#7fb796', '#5f9f7f', '2.4ギガ')}${gate(265, '#83b2d3', '#5b8db5', '5.8ギガ')}
      ${tag(160, 17, 'エフシーシー（アメリカの でんぱの やくしょ）', null, null, 12.5)}${tag(160, 230, '1985ねん めんきょ なしで つかえる', null, null, 13.5)}`);
  }

  add('wf-spread', '320 262', 'スペクトラムかくさんは、でんぱをひろいはばにちらしたり、みちをのりかえたりして、ほかのでんぱとぶつかってもつうじやすくする', `
    ${bg(262, '#cfe3ea')}${cloud(130, 30, 0.7)}<path d="M0 108H320V262H0Z" fill="#8fb583"/><path d="M0 108H320V113H0Z" fill="#a9ca9c"/>
    <path d="M36 110C46 108 47 42 58 42S70 108 80 110Z" fill="${BLUE}"/><path d="M58 42C69 42 70 108 80 110H62Q64 70 58 42Z" fill="#3b73a3"/>
    ${arrow(134, 92, 90, 20, '#e09d62', 8)}
    <path d="M150 110C166 82 172 78 190 78H270C288 78 294 82 308 110Z" fill="${BLUE}"/><path d="M190 78H270C288 78 294 82 308 110H292C286 90 276 86 262 85H174Q180 78 190 78Z" fill="#79aed8"/>
    <path d="M222 112L225 50Q231 43 237 50L240 112Z" fill="${RED}"/><path d="M233 45L237 50L240 112H233Z" fill="#a84c39"/>
    <path d="M0 146H320V228H0Z" fill="#6f7f88"/><path d="M0 146H320V149H0ZM0 225H320V228H0Z" fill="#dfe5e7"/><path d="M0 167H320M0 187H320M0 207H320" stroke="#a9b6bc" stroke-width="1.600" stroke-dasharray="10 7"/>
    ${R(128, 170, 78, 14, RED, 3)}${R(128, 179, 78, 5, '#a84c39', 3)}
    <path d="M48 177L72 157H100L118 197H146L166 217H194L214 157H242L262 197H290" stroke="#d9ecf8" stroke-width="2.500" fill="none" stroke-dasharray="4 3"/>
    ${[[10, 177], [72, 157], [118, 197], [166, 217], [214, 157], [262, 197]].map(([x, y]) => R(x, y - 7, 34, 14, '#8fc4ea', 4) + R(x, y + 2, 34, 5, BLUE, 3)).join('')}<path d="M294 189L307 197L294 205Z" fill="#d9ecf8"/>
    ${tag(58, 126, 'ほそく つよい', null, null, 13)}${tag(231, 32, 'じゃま', null, null, 12.5, RED)}${tag(228, 126, 'ひろく ちらす', null, null, 13)}${tag(62, 213, 'みちを のりかえる', null, null, 12)}
    ${lb(B(160, 250, 'すこし じゃまされても つうじる', 14.5))}`);

  {
    const cross = c => `<path d="M-6 -21.500L-8.500 -16L2 -15M6 -21.500L8.500 -16L-2 -17.500" stroke="${c}" stroke-width="3.200" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
    const no = (x, y, s, c, h) => `${suit(x, y, s, { top: c, bottom: '#4a4f5c', hair: h, mouth: 'M-1.800 -26.400Q0 -27.800 1.800 -26.400' }, '#4f6f8c')}<g transform="translate(${x} ${y}) scale(${s})">${cross(c)}<circle cx="2.500" cy="-15" r="1.700" fill="${SKIN}"/></g>`;
    add('wf-marcus', '320 240', 'エフシーシーのぎじゅつしゃマイケル・マーカスが、はんたいがあってもねばりづよくすすめた', `
      ${room(240, 160, '#dcd3bd', '#a98a6a')}<path d="M0 118H320V156H0Z" fill="#b99b76"/><path d="M0 118H320V122H0Z" fill="#d3b996"/>
      ${win(134, 24, 54, 64)}${rep(6, i => R(134, 26 + i * 10, 54, 4, '#e6e0d0'))}
      ${R(248, 58, 64, 104, '#8f9a92', 2)}<path d="M252 64H308V92H252ZM252 96H308V124H252ZM252 128H308V156H252Z" fill="#aab4ab"/><path d="M272 76H288M272 108H288M272 140H288" stroke="#5f6b64" stroke-width="4"/>
      ${shadow(66, 196, 64, 7)}${no(22, 188, 1.75, '#7d8790', '#6b5a4c')}${no(108, 188, 1.75, '#8a7a69', '#b9b2a4')}${no(65, 198, 1.9, '#5d6470', '#4a3f38')}
      ${shadow(198, 204, 32)}${suit(198, 204, 2.7, { top: '#4f7fa8', bottom: '#3f4a5c', hair: '#6b4a35', arm: reach('#4f7fa8', 15, -21) })}
      ${paper(236, 112, 56, 66, 4)}${R(236, 112, 56, 20, '#8fc4ea')}<circle cx="238" cy="147" r="5.500" fill="${SKIN}"/>${lb(B(264, 127, 'ひらく', 14))}
      <path d="M80 92L72 104L66 92Z" fill="${WHITE}"/>${tag(70, 84, 'はんたい', null, null, 14, RED)}
      ${tag(196, 223, 'エフシーシーの マイケル・マーカス', null, null, 12.5)}`);
  }

  add('wf-wavelan', '320 240', '1987ねん、オランダのニーウェハインで、エヌシーアールのぎじゅつしゃがむせんでコンピューターをつなぐじつえんをした。のちのウェーブラン', `
    ${room(240, 170, '#e9dcc4', '#9fae9f')}
    ${win(104, 44, 112, 66)}<path d="M104 88H216V110H104Z" fill="#8fb583"/><path d="M104 98H216V103H104Z" fill="${RED}"/><path d="M104 103H216V110H104Z" fill="#e5b844"/><path d="M144 94L149 66H161L166 94Z" fill="#8a6449"/><path d="M147 66Q155 56 163 66Z" fill="#b8604d"/><path d="M155 66L176 52M155 66L134 80M155 66L141 45M155 66L169 87" stroke="${WHITE}" stroke-width="4"/><circle cx="155" cy="66" r="2.500" fill="#5a4334"/>
    ${suit(24, 176, 2.1, { top: '#6a98bd', legs: false, hair: '#c9a05a' })}${suit(296, 176, 2.1, { top: '#8a7a69', legs: false, hair: '#5a4334' }, '#4f7fa8')}
    ${table(6, 160, 118, 14)}${table(196, 160, 118, 14)}<path d="M14 174H24V218H14ZM106 174H116V218H106ZM204 174H214V218H204ZM296 174H306V218H296Z" fill="#8a6449"/>
    ${pc(80, 157, 1.1)}${pc(240, 157, 1.1)}<path d="M104 143V106M216 143V106" stroke="#4a5056" stroke-width="3.500" stroke-linecap="round"/><circle cx="104" cy="105" r="4" fill="${RED}"/><circle cx="216" cy="105" r="4" fill="${RED}"/>
    ${waves(116, 128)}${waves(204, 128, -1)}
    ${tag(160, 20, '1987ねん オランダ', null, null, 14.5)}${tag(160, 188, 'せんが ない！', null, null, 12.5)}${lb(B(160, 233, 'のちの ウェーブラン', 14.5))}`);

  add('wf-hayes', '320 240', '1990ねんにきまりをつくるあつまりがはじまり、ビック・ヘイズがさいしょのぎちょうになった', `
    ${room(240, 140, '#cfdad3', '#a9825c')}
    ${R(92, 44, 136, 74, '#8d9ca4', 2)}${R(97, 49, 126, 64, '#f4f3ea')}${pc(122, 102, 0.5)}${pc(198, 102, 0.5)}${waves(146, 84, 1, 2)}${waves(174, 84, -1, 2)}
    ${[[36, 158, '#8a7a69', '#5a4334'], [88, 152, '#5f9f7f', '#b9b2a4'], [232, 152, '#c98a4e', '#4a3f38'], [284, 158, '#7d8790', '#7a5a3a']].map(([x, y, c, h], i) => suit(x, y, 1.9, { top: c, legs: false, hair: h, long: i === 2 }, i % 2 ? '#4f6f8c' : RED)).join('')}
    ${suit(160, 164, 2.3, { top: '#4f7fa8', legs: false, hair: '#cfc9bc', arm: both('#4f7fa8', [-13, -21], [10, -9]) })}<path d="M126 122L122 106" stroke="#a9825c" stroke-width="4" stroke-linecap="round"/>
    <path d="M22 148H298Q316 170 318 196H2Q4 170 22 148Z" fill="#c79a6e"/><path d="M2 196H318V210H2Z" fill="#8a6449"/><path d="M22 148H298L302 153H18Z" fill="#dcb68c"/>
    ${[[40, 166], [92, 162], [214, 162], [266, 166]].map(([x, y]) => `<path d="M${x} ${y}h22l4 16h-28z" fill="#fbf3df"/><path d="M${x + 2} ${y + 5}h17M${x + 1} ${y + 10}h20" stroke="#cdbb95" stroke-width="1.800"/>`).join('')}
    <path d="M128 162H192L198 188H122Z" fill="${WHITE}"/>${lb(B(160, 181, 'ぎちょう', 14))}
    ${tag(160, 20, '1990ねん さいしょの あつまり', null, null, 14)}${lb(B(160, 230, 'ぎちょう ビック・ヘイズ', 14.5, WHITE))}`);

  {
    const k = 2.9, plane = (x, y, c) => `<path d="M${x} ${y - 11}L${x + 24} ${y}L${x} ${y + 11}L${x + 5} ${y}Z" fill="${WHITE}"/><path d="M${x + 5} ${y}L${x + 24} ${y}L${x} ${y + 11}Z" fill="${c}"/>`;
    const row = (y, v, yr, n, c, d) => { const w = +(v * k).toFixed(1), x = 100 + w; return `${R(0, y - 23, 320, 46, '#7fa9b8')}${R(0, y + 19, 320, 4, '#cfe3ea')}${R(6, y - 19, 86, 37, '#fbf3df', 5)}${R(100, y - 11, w, 22, c)}${R(100, y + 4, w, 7, d)}${plane(+(x + 2).toFixed(1), y, '#c9d2d6')}${lb(T(49, y - 4, yr, 12.5) + B(49, y + 12, n, 12.5) + B(x + 29, y + 7, v, 19, WHITE, 'start'))}`; };
    add('wf-standards', '320 222', '1997ねんの802.11はさいだい2エムビーピーエス、1999ねんの802.11bは11、802.11aは54', `
      ${bg(222, '#cfe3ea')}${cloud(286, 26, 0.8)}<path d="M0 188H320V222H0Z" fill="#8fb583"/>
      ${row(67, 2, '1997ねん', '802.11', '#f0c95a', '#c9a23f')}${row(115, 11, '1999ねん', '802.11ビー', '#8fc9a6', '#5f9f7f')}${row(163, 54, '1999ねん', '802.11エー', '#79aed8', BLUE)}
      ${tag(130, 22, 'はやさ（エムビーピーエス）', null, null, 13.5)}${lb(T(160, 210, 'いちばん はやい ときの はやさ', 13.5))}`);
  }

  add('wf-blackhole', '320 250', 'シロのけんきゅうしゃは、とおくでばくはつするちいさなブラックホールのでんぱをさがしていたが、みつからなかった', `
    ${bg(250, '#3a4463')}<path d="M0 90H320V200H0Z" fill="#4d5a7c"/><path d="M0 150H320V200H0Z" fill="#6b7393"/>
    ${[[24, 24], [70, 54], [120, 18], [146, 74], [186, 104], [296, 30], [302, 118], [16, 96], [178, 30], [276, 140]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.6 : 2.3}" fill="#f7ecc8"/>`).join('')}
    <circle cx="238" cy="70" r="40" fill="#e09d62" opacity=".18"/><path d="M238 34L245 54L262 42L256 61L276 66L257 75L266 94L247 85L239 106L231 86L211 96L221 77L200 72L220 63L210 45L230 55Z" fill="#e5a65e" opacity=".75"/><circle cx="238" cy="70" r="16" fill="#f7e2a0"/><circle cx="238" cy="70" r="11" fill="#1c2033"/>
    <g fill="none" stroke="#a9c8e8" stroke-width="2.500" stroke-dasharray="4 5" stroke-linecap="round"><path d="M192 60Q186 74 194 88M176 64Q168 82 180 102M160 68Q150 90 162 112"/></g>
    <path d="M0 196Q90 180 180 192T320 188V250H0Z" fill="#8a7a5e"/><path d="M0 196Q90 180 180 192T320 188V194Q240 188 180 198T0 202Z" fill="#a5946f"/>
    ${dish(74, 206, 1.35)}
    ${shadow(142, 226, 24)}${person(142, 226, 1.75, { top: '#eef1f1', bottom: '#5a5f70', hair: '#8a6449', mouth: 'M-1.500 -26.800H1.500', arm: reach('#eef1f1', 11, -29) })}${shadow(180, 230, 22)}${person(180, 230, 1.65, { top: '#5f9f7f', bottom: '#4f6f8c', long: true, mouth: 'M-1.500 -26.800H1.500' })}
    ${lb(B(284, 58, '？', 28, '#f7ecc8'))}${tag(235, 126, 'ちいさな ブラックホール', null, null, 12.5)}${tag(256, 180, 'みつからなかった', null, null, 12.5)}${tag(82, 236, 'シロの けんきゅうしゃ', null, null, 11.5)}`);

  add('wf-echo', '320 250', 'へやのなかでは、でんぱがかべやかぐにはねかえり、おくれてとどいて、じぶんとまざってにじむ', `
    ${bg(250, '#b99b76')}${R(12, 12, 296, 192, '#e6dcc6')}${R(12, 192, 296, 16, '#c9a27c')}
    ${win(88, 62, 40, 46)}${bars(88, 62, 40, 46)}
    ${R(272, 96, 36, 96, '#8a6449')}${R(276, 100, 28, 40, '#a9825c')}${R(276, 146, 28, 42, '#a9825c')}
    <path d="M24 160H92V166H24Z" fill="#a9825c"/><path d="M30 166h6v26h-6zM80 166h6v26h-6z" fill="#8a6449"/><path d="M182 160H262V166H182Z" fill="#a9825c"/><path d="M188 166h6v26h-6zM250 166h6v26h-6z" fill="#8a6449"/>
    ${router(58, 160, 1.15)}
    <g fill="none" stroke-width="3" stroke-linejoin="round"><path d="M74 128L138 15L200 120" stroke="${PUR}" stroke-dasharray="7 5"/><path d="M80 130L270 114L244 124" stroke="#d07a45" stroke-dasharray="7 5"/><path d="M84 142H192" stroke="${BLUE}" stroke-width="4"/></g>
    <circle cx="138" cy="15" r="5" fill="${PUR}"/><circle cx="270" cy="114" r="5" fill="#d07a45"/>
    ${lap(222, 157, 1.15, '#6f7f88', '#e8eef0')}<g fill="none" stroke-width="4" stroke-linecap="round"><path d="M206 142q5 -16 10 -4t10 -2t10 0" stroke="${PUR}" opacity=".45" transform="translate(4 5)"/><path d="M206 142q5 -16 10 -4t10 -2t10 0" stroke="#d07a45" opacity=".45" transform="translate(2 -6)"/><path d="M206 138q5 -16 10 -4t10 -2t10 0" stroke="${BLUE}" opacity=".6"/></g>
    ${tag(140, 158, 'まっすぐ', 140, 142, 12, '#3b73a3')}${tag(216, 44, 'はねかえり', 169, 68, 12.5, PUR)}${tag(222, 184, 'まざって にじむ', null, null, 12.5)}
    ${lb(B(160, 231, 'はねかえりが おくれて まざる', 14.5))}`);

  {
    const C = ['#4f8fc4', '#9cc9ea'], run = (y, h, w, n, x0 = 86) => rep(n, i => R(x0 + i * w, y, w, h, C[i % 2]));
    add('wf-ofdm', '320 262', 'オーエフディーエムは、たくさんのほそいなみにわけて、ゆっくりおくる。はねかえりのおくれにまけにくい', `
      ${bg(262, '#e2d2b8')}${R(0, 0, 320, 104, '#dccfbf')}${R(0, 98, 320, 8, '#b99b76')}${R(0, 106, 320, 118, '#cfe0d6')}${R(0, 216, 320, 46, '#c9a27c')}${R(0, 214, 320, 5, WHITE)}
      ${R(8, 84, 58, 14, '#a9825c')}${R(8, 82, 58, 4, '#d0a67a')}${router(37, 82)}${R(254, 84, 60, 14, '#a9825c')}${R(254, 82, 60, 4, '#d0a67a')}${lap(284, 79, 0.85, '#6f7f88', '#f0c0b0')}
      ${run(42, 20, 12, 13)}<g opacity=".55">${rep(13, i => R(95 + i * 12, 62, 12, 14, ['#d07a45', '#f0c9a4'][i % 2]))}</g>
      ${R(8, 202, 58, 14, '#a9825c')}${R(8, 200, 58, 4, '#d0a67a')}${router(37, 200)}${R(254, 202, 60, 14, '#a9825c')}${R(254, 200, 60, 4, '#d0a67a')}${lap(284, 197, 0.85, '#6f7f88', '#b9e0c6')}
      ${rep(6, j => { const y = 142 + j * 10; return rep(2, i => R(86 + i * 78, y, 78, 4.5, C[(i + j) % 2])) + `<g opacity=".55">${rep(2, i => R(95 + i * 78, y + 4.5, i ? 69 : 78, 2.5, ['#d07a45', '#f0c9a4'][(i + j) % 2]))}</g>`; })}
      ${lb(B(284, 64, '？', 17, '#a84c39'))}<path d="M277 179l5 5l10 -11" stroke="#3d7d5e" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${tag(100, 22, '1ぽんで いそぐ', null, null, 13)}${tag(236, 22, 'はねかえりの おくれ', 208, 69, 12, '#a5562a')}${tag(164, 126, 'ほそく わけて ゆっくり', null, null, 13)}
      ${lb(B(160, 246, 'オーエフディーエム', 16))}`);
  }
  add('wf-many-hands', '320 262', 'ワイファイは、エフシーシーのかいほう、エヌシーアールのせいひん、アイトリプルイーのはなしあい、シロのくふうがかさなってできた', `
    ${bg(262, '#cfe3ea')}${cloud(38, 40, 0.8)}${cloud(284, 34, 0.8)}<path d="M0 214Q160 200 320 214V262H0Z" fill="#8fb583"/>${tree(14, 214, 0.9)}${tree(306, 214, 0.9)}
    ${shadow(160, 236, 122, 9)}
    ${[['シロ', 'くふう', '#e09d62', '#c07c42', 122, 74], ['アイトリプルイー', 'はなしあい', '#83b2d3', '#5b8db5', 100, 112], ['エヌシーアール', 'せいひん', '#8fc9a6', '#5f9f7f', 82, 150], ['エフシーシー', 'かいほう', '#eccb72', '#c9a23f', 64, 188]].map(([n, d, c, k, x, y], i) => { const w = 320 - x * 2, X = i ? x : 106, W = i ? w : 108; return `${R(X, y, W, 38, c, 3)}${R(X, y, W, 5, WHITE, 3).replace('/>', ' opacity=".35"/>')}${R(X, y + 31, W, 7, k, 3)}${lb(B(160, y + 17, n, 13) + T(160, y + 30, d, 11.5))}`; }).join('')}
    ${router(160, 74, 1)}${[8, 14].map(r => wave(188, 54, r) + wave(132, 54, r, BLUE, -1)).join('')}
    ${person(36, 232, 1.7, { top: '#c9a23f', bottom: '#4a4f5c', arm: both('#c9a23f', [-9, -13], [13, -24]) })}${person(284, 232, 1.7, { top: '#5f9f7f', bottom: '#5a5f70', long: true, hair: '#c9a05a', arm: both('#5f9f7f', [-13, -24], [9, -13]) })}
    ${tag(160, 22, 'ワイファイ', null, null, 15, PUR)}${lb(B(160, 254, 'みんなの しごとが かさなった', 14))}`);

  add('wf-name-interbrand', '320 246', '「アイトリプルイー802.11bダイレクトシーケンス」ではおぼえにくいので、ブランドのかいしゃが「ワイファイ」となづけた', `
    ${room(246, 178, '#e6dccb', '#a9825c')}
    ${R(12, 14, 296, 56, '#8d9ca4', 3)}${R(17, 19, 286, 46, '#f4f3ea', 1)}${R(140, 70, 40, 5, '#76838a')}
    ${lb(T(160, 38, 'アイトリプルイー', 13.5) + T(160, 57, '802.11ビー ダイレクトシーケンス', 13.5))}
    ${shadow(66, 212, 32)}${person(66, 212, 2.5, { top: '#6a98bd', bottom: '#5a5f70', long: true, mouth: 'M-1.800 -26.800Q-.900 -28 0 -26.800T1.800 -26.800', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L10 -17L7 -25" stroke="#6a98bd" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="7" cy="-26.500" r="2" fill="#f3cfae"/>' })}
    ${lb(B(98, 118, '？', 22, '#a84c39'))}${arrow(142, 160, 90, 22, '#e09d62', 9)}
    ${shadow(232, 214, 34)}${suit(232, 214, 2.6, { top: PUR, bottom: '#3f4a5c', hair: '#4a3f38', arm: both(PUR, [-15, -13], [15, -13]) })}
    ${R(160, 156, 144, 42, '#5d4f92', 6)}${R(160, 152, 144, 42, '#8f7fc0', 6)}${lb(B(232, 180, 'ワイファイ', 19, WHITE))}<path d="M173 164q-9 1 -9 9t9 9M291 164q9 1 9 9t-9 9" stroke="${SKIN}" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${tag(66, 228, 'おぼえにくい', null, null, 13)}${tag(232, 228, 'おぼえやすい なまえ', null, null, 13)}`);

  add('wf-not-acronym', '320 252', 'ワイファイはなにのりゃくでもない。ワイヤレス・フィデリティはあとからつけたせんでんもんく', `
    ${bg(252, '#cfe3ea')}${cloud(30, 26, 0.7)}<path d="M0 212H320V252H0Z" fill="#b8bfbf"/><path d="M0 212H320V216H0Z" fill="#dfe5e7"/>
    ${R(30, 12, 260, 200, '#e9d3b3')}${R(24, 8, 272, 9, '#b0835a', 2)}
    ${R(52, 26, 216, 44, '#5d4f92', 6)}${R(52, 23, 216, 43, '#7565ad', 6)}${lb(B(160, 53, 'ワイファイ ＝ ？', 22, WHITE))}
    <path d="M44 84L254 78L258 114L48 120Z" fill="#8a7a69" opacity=".35"/><path d="M42 81L252 75L256 111L46 117Z" fill="#fbe9b8"/><path d="M252 75L240 75.500L255 100Z" fill="#dcc48a"/>
    <g class="lb">${T(148, 102, 'ワイヤレス・フィデリティ', 15).replace('<text', '<text transform="rotate(-1.6 148 96)"')}</g><path d="M50 114L248 79" stroke="${RED}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    ${R(48, 152, 74, 60, '#8dbbd3')}${R(48, 152, 74, 5, '#8a6449')}<path d="M85 152V212" stroke="#8a6449" stroke-width="4"/><path d="M52 157H72L54 200Z" fill="${WHITE}" opacity=".35"/>
    <path d="M210 214L228 122H262L280 214M223 146H267M219 168H271M214 190H276" stroke="#a9825c" stroke-width="5" fill="none"/>
    ${person(245, 191, 1.8, { top: '#5f9f7f', bottom: '#4f6f8c', arm: both('#5f9f7f', [-11, -36], [8.8, -13]) })}<path d="M226 126L216 108" stroke="#8a6449" stroke-width="4"/><path d="M208 109L222 101L225 107L211 115Z" fill="#c9a05a"/>
    ${tag(120, 138, 'あとから つけた せんでん もんく', null, null, 12)}${lb(B(160, 239, 'なにの りゃくでも ない', 16))}`);

  add('wf-alliance', '320 240', '2002ねん10がつ、ウィーカはワイファイ・アライアンスになまえをかえた', `
    ${bg(240, '#cfe3ea')}${cloud(48, 56, 0.9)}<path d="M0 202H320V240H0Z" fill="#b5bcae"/><path d="M0 202H320V206H0Z" fill="#dfe5e0"/>
    ${R(128, 38, 180, 166, '#e3d6bd')}${R(292, 38, 16, 166, '#c4b594')}${R(122, 32, 192, 8, '#a9825c', 2)}
    ${[142, 256].map(x => R(x, 118, 28, 34, '#8dbbd3') + `<path d="M${x} 118h12l-12 24z" fill="${WHITE}" opacity=".4"/>`).join('')}${R(192, 134, 44, 70, '#6a98bd')}<path d="M214 134v70" stroke="#e3ecef" stroke-width="3"/><path d="M209 166v12M219 166v12" stroke="${WHITE}" stroke-width="3"/>
    ${R(144, 53, 144, 54, '#5d4f92', 6)}${R(144, 49, 144, 54, '#7565ad', 6)}${lb(B(216, 71, 'ワイファイ', 17, WHITE) + B(216, 93, 'アライアンス', 17, WHITE))}
    ${shadow(62, 218, 54, 6)}${person(36, 216, 1.8, { top: '#e5b844', bottom: '#4f6f8c' })}${person(92, 216, 1.8, { top: '#5f9f7f', bottom: '#5a5f70', long: true })}
    ${R(18, 176, 92, 32, '#a8987a', 4)}${R(18, 173, 92, 32, '#d9c9a4', 4)}${lb(B(64, 195, 'ウィーカ', 17))}<path d="M26 185v9M102 185v9" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/>
    <path d="M58 126Q62 84 112 80" stroke="#e09d62" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M108 68L128 79L110 91Z" fill="#e09d62"/>
    ${tag(160, 17, '2002ねん 10がつ', null, null, 14)}${tag(210, 224, 'なまえを かえた', null, null, 14)}`);

  add('wf-airport', '320 246', '1999ねん7がつ、アップルはアイブックとむせんラン「エアポート」をはっぴょうした。カードやく100ドル、おやきやく300ドル', `
    ${room(246, 160, '#dfe9dc', '#cfa67a')}${win(30, 46, 58, 58)}${bars(30, 46, 58, 58)}${R(236, 46, 54, 40, '#b0835a', 2)}${R(241, 51, 44, 30, '#f3e6d6')}<path d="M241 81L256 62L266 73L273 66L285 81Z" fill="#8fb583"/>
    <path d="M0 150H320L320 192H0Z" fill="#c79a6e"/><path d="M0 150H320V155H0Z" fill="#dcb68c"/><path d="M0 188H320V200H0Z" fill="#8a6449"/>
    ${shadow(108, 176, 78, 8)}
    <path d="M64 82Q66 68 82 68H138Q154 68 156 82L162 148H58Z" fill="#e58b3c"/><path d="M146 70Q154 72 156 82L162 148H152Z" fill="#bd6a22"/><path d="M72 84Q73 76 82 76H138Q147 76 148 84L152 142H68Z" fill="#f6f3ea"/>${R(80, 84, 60, 48, '#33424e', 2)}${R(83, 87, 54, 42, '#a9d6ea')}<path d="M83 87H108L88 129H83Z" fill="${WHITE}" opacity=".35"/>
    <path d="M58 146H162L184 172Q186 180 176 180H44Q34 180 36 172Z" fill="#f6f3ea"/><path d="M36 172Q34 180 44 180H176Q186 180 184 172L186 178Q186 188 174 188H46Q34 188 34 178Z" fill="#e58b3c"/><path d="M66 151H154L160 163H60Z" fill="#d9d2bf"/><path d="M66 154H154M63 159H157" stroke="#a89c7f" stroke-width="2.500" stroke-dasharray="6 1.500"/>${R(95, 167, 30, 8, '#d9d2bf', 2)}
    <path d="M182 162H212V174H182Z" fill="#c9d2d6"/><path d="M182 162H212V166H182Z" fill="#eef1f1"/><path d="M212 162H219V174H212Z" fill="#5d6c75"/>
    ${shadow(268, 180, 36, 6)}<path d="M236 176C236 126 300 126 300 176Q300 182 294 182H242Q236 182 236 176Z" fill="#eef1f1"/><path d="M276 139C292 143 300 156 300 176Q300 182 294 182H280Q290 160 276 139Z" fill="#c4cdd1"/>${[256, 266, 276].map(x => `<circle cx="${x}" cy="164" r="2.600" fill="#5f9f7f"/>`).join('')}
    ${waves(228, 126, -1)}${waves(172, 126)}
    ${tag(160, 22, '1999ねん 7がつ エアポート', null, null, 14.5)}${tag(108, 53, 'アイブック', null, null, 12.5)}
    ${tag(82, 214, 'カード やく 100ドル', 194, 170, 12.5)}${tag(238, 214, 'おやき やく 300ドル', 268, 174, 11.5)}`);

  {
    const X = [34, 90, 158, 226, 284], N = ['4', '5', '6', '6イー', '7'], S = ['エヌ', 'エーシー', 'エーエックス', '6ギガ', 'ビーイー'], C = ['#8d9ca4', '#4f8fc4', '#5f9f7f', '#4c8a78', '#7565ad'];
    add('wf-generations', '320 246', '2018ねんから、802.11nをワイファイ4、802.11acを5、802.11axを6とよぶ。6イーと7もある', `
      ${bg(246, '#efdcc0')}<path d="M0 0H320V40H0Z" fill="#d9c09a"/>
      ${R(0, 196, 320, 50, '#c79a6e')}
      ${X.map((x, i) => { const y = 170 - i * 14, h = 196 - y, w = [58, 54, 78, 54, 58][i]; return `${R(x - w / 2, y, w + 3, h, i % 2 ? '#b0835a' : '#a57a52')}${R(x - w / 2, y, w + 3, 5, '#d9b286')}${router(x, y, 0.86)}<path d="M${x} ${y - 14}V${y - 44}" stroke="#8a7a69" stroke-width="3"/><circle cx="${x}" cy="${y - 52}" r="21" fill="${C[i]}"/><path d="M${x - 15} ${y - 60}A17 17 0 0 1 ${x + 2} ${y - 69}" stroke="${WHITE}" stroke-width="2.500" fill="none" opacity=".5" stroke-linecap="round"/>${lb(B(x, y - (i === 3 ? 47 : 45), N[i], i === 3 ? 13.5 : 20, WHITE) + B(x, 213, S[i], 11.5))}`; }).join('')}
      ${tag(160, 21, 'ワイファイの せだいの ばんごう', null, null, 14)}${lb(B(160, 236, '2018ねん から', 14.5))}`);
  }

  {
    const P = (x, y, c, f, art, d, a, b2) => `${R(x, y, 156, 132, c)}${R(x, y + 78, 156, 54, f)}${art}${tag(x + 60, y + 15, d, null, null, 13)}${lb(b2 ? B(x + 78, y + 106, a, 12.5) + B(x + 78, y + 123, b2, 12.5) : B(x + 78, y + 114, a, 12.5))}`;
    add('wf-japan', '320 272', 'にほんでむせんランがつかえるようになったじゅんばん', `
      ${bg(272, '#a9825c')}
      ${P(2, 2, '#e9dcc4', '#c9a27c', `${table(12, 78, 136, 7)}${pc(44, 77, 0.72)}${pc(120, 77, 0.72)}${wave(74, 62, 6)}${wave(80, 62, 10)}`, '1992.12', 'はじめての むせんラン', '（2.4ギガの いちぶ）')}
      ${P(162, 2, '#cfdfe0', '#c9a27c', `${table(172, 78, 136, 7)}${lap(276, 77, 0.95, '#6f7f88')}${router(200, 78, 0.8)}${rep(4, i => wave(222 + i * 7, 62, 5 + i * 5))}`, '1999.10', '2.4ギガが ひろがる')}
      ${P(2, 138, '#cfe3ea', '#c3b08a', `<path d="M24 168H132L142 179H14Z" fill="#b8604d"/>${R(24, 178, 108, 38, '#f3e6d6')}${router(48, 215, 0.62)}${lap(108, 213, 0.62, '#6f7f88')}${wave(67, 203, 5, '#d07a45')}${wave(73, 203, 8, '#d07a45')}${wave(79, 203, 11, '#d07a45')}`, '2000.3', 'へやの なかで 5.2ギガ')}
      ${P(162, 138, '#dfe9dc', '#b9c9a8', `${shadow(206, 219, 18, 3)}${person(206, 218, 1.15, { top: '#e5b844', bottom: '#4f6f8c', arm: reach('#e5b844', 12, -19) })}${phone(224, 190, 0.7)}${router(284, 218, 0.95)}${wave(258, 200, 5, '#5f9f7f', -1)}${wave(251, 200, 9, '#5f9f7f', -1)}${wave(244, 200, 13, '#5f9f7f', -1)}`, '2022.9', '6ギガが つかえる')}
      ${next(157, 60, WHITE)}${next(157, 200, WHITE)}`);
  }

  {
    const P = (i, c, f, art, yr, a, b2) => { const x = i % 2 ? 162 : 2, y = 2 + (i >> 1) * 114; return `<g transform="translate(${x} ${y})">${R(0, 0, 156, 110, c)}${R(0, 70, 156, 40, f)}${art}${tag(116, 16, yr, null, null, 13)}${lb(B(78, 87, a, 12.5) + T(78, 103, b2, 12.5))}</g>`; };
    const bust = (x, c, h, t) => suit(x, 88, 1.55, { top: c, legs: false, hair: h }, t), cut = f => R(0, 70, 156, 40, f);
    add('wf-people', '320 346', 'ワイファイをいまのかたちにしたひとたち', `
      ${bg(346, '#8a6449')}
      ${P(0, '#dcd3bd', '#c9b48c', `${bust(38, '#4f7fa8', '#6b4a35')}<path d="M84 70V38M138 70V38" stroke="#8a6449" stroke-width="5"/><path d="M87 42L100 48V76L87 70ZM135 42L122 48V76L135 70Z" fill="#c39a6d"/>${waves(107, 58, 1, 2)}${cut('#c9b48c')}`, '1985', 'マーカス', 'でんぱを ひらく')}
      ${P(1, '#cfdad3', '#b3c2b0', `${pc(38, 68, 0.88)}${pc(122, 68, 0.7)}${wave(70, 48, 6)}${wave(77, 48, 10)}${wave(84, 48, 14)}`, '1987', 'エヌシーアール', 'じつえん')}
      ${P(2, '#d9cfe0', '#c7b8a4', `${bust(38, '#5f7f9f', '#cfc9bc', '#c9a23f')}${paper(94, 34, 34, 40, 4)}${cut('#c7b8a4')}`, '1990', 'ヘイズ', 'さいしょの ぎちょう')}
      ${P(3, '#4d5a7c', '#c3b08a', `<circle cx="20" cy="20" r="1.600" fill="#f7ecc8"/><circle cx="66" cy="30" r="1.600" fill="#f7ecc8"/><circle cx="142" cy="44" r="1.600" fill="#f7ecc8"/><circle cx="80" cy="12" r="1.600" fill="#f7ecc8"/>${dish(100, 78, 0.5)}${person(34, 88, 1.5, { top: '#eef1f1', legs: false, hair: '#8a6449' })}${cut('#c3b08a')}`, '1996', 'オサリバンたち', 'とっきょ')}
      ${P(4, '#efdcc0', '#c9a9a0', `${suit(34, 88, 1.5, { top: PUR, legs: false, hair: '#4a3f38' }, '#e5b844')}${R(62, 38, 86, 26, '#7565ad', 5)}${lb(B(105, 56, 'ワイファイ', 14, WHITE))}${cut('#c9a9a0')}`, '1999', 'インターブランド', 'なまえ')}
      ${P(5, '#dfe9dc', '#cfa67a', `${lap(48, 67, 1.1, '#e58b3c')}<path d="M100 68C100 34 142 34 142 68Z" fill="#eef1f1"/><path d="M128 44Q142 50 142 68H130Q136 56 128 44Z" fill="#c4cdd1"/>${wave(93, 50, 6, BLUE, -1)}${wave(86, 50, 10, BLUE, -1)}`, '1999', 'アップル', 'いえや ノートへ')}`);
  }

  add('wf-look-box', '320 240', 'みてみよう：ルーターやスマホのはこに「ワイファイ6」などのすうじやロゴがないかさがす', `
    ${room(240, 118, '#dfe9dc', '#cfa67a')}${win(236, 20, 60, 60)}${bars(236, 20, 60, 60)}${table(0, 150, 320, 90, '#c79a6e')}
    ${person(262, 164, 2.6, { top: '#e5b844', legs: false, long: true, hair: '#6b4a35' })}<path d="M196 156H320V176H196Z" fill="#c79a6e"/><path d="M196 150H320V156H196Z" fill="#d0a67a"/>
    <path d="M30 200L186 206L228 176L250 184L196 218L28 212Z" fill="#2a2924" opacity=".16"/>
    <path d="M26 52L70 30H222L186 52Z" fill="#f0ead9"/><path d="M186 52L222 30V174L186 206Z" fill="#a9b6bc"/>${R(26, 52, 160, 154, '#e3ecef')}${R(26, 52, 160, 30, '#6a98bd')}${R(26, 82, 160, 3, '#4f7fa8')}
    ${lb(B(106, 73, 'ルーター', 15, WHITE))}${router(68, 188, 1.3)}<path d="M128 170H174M128 180H168M128 190H172" stroke="#a9b6bc" stroke-width="4"/>
    ${R(48, 104, 116, 32, '#7565ad', 16)}${lb(B(92, 125, 'ワイファイ', 13.5, WHITE) + B(153, 127, '6', 19, WHITE))}
    <path d="M169 133L204 158" stroke="#8a6449" stroke-width="9" stroke-linecap="round"/><circle cx="153" cy="120" r="20" fill="${WHITE}" opacity=".14"/><circle cx="153" cy="120" r="20" fill="none" stroke="#e5b844" stroke-width="6"/><path d="M200 152L206 164" stroke="${SKIN}" stroke-width="13" stroke-linecap="round"/><path d="M207 164L238 128" stroke="#e5b844" stroke-width="11" stroke-linecap="round"/><circle cx="205" cy="161" r="8" fill="${SKIN}"/>
    ${tag(110, 22, 'はこを さがそう', null, null, 13.5)}${tag(262, 192, 'すうじは？', null, null, 15)}`);

  add('wf-look-router', '320 236', 'みてみよう：ルーターのおきばしょと、はなれたへやで、つながりかたがちがうかおもいだす', `
    ${bg(236, '#cfe3ea')}<path d="M0 196H320V236H0Z" fill="#8fb583"/><path d="M160 6L316 44H4Z" fill="#b8604d"/><path d="M160 6L316 44H298L160 13L22 44H4Z" fill="#d27d69"/>
    ${R(12, 44, 296, 162, '#efe3cc')}${R(18, 50, 134, 138, '#f3e0c8')}${R(168, 50, 134, 138, '#d5e2e4')}${R(12, 188, 296, 14, '#c9a27c')}${R(152, 44, 16, 158, '#b99b76')}${R(152, 44, 5, 158, '#d3b996')}
    ${table(26, 142, 60, 10)}<path d="M32 152h7v36h-7zM74 152h7v36h-7z" fill="#8a6449"/>${router(56, 142, 1.15)}${[6, 11, 16].map((r, i) => wave(90 + i * 8, 106, r)).join('')}
    ${person(126, 192, 1.6, { top: '#6a98bd', bottom: '#5a5f70' })}${phone(126, 166, 0.55)}
    ${R(176, 156, 64, 26, '#6a98bd', 5)}${R(176, 146, 18, 20, '#eef1f1', 5)}${R(176, 166, 70, 18, '#4f7fa8', 5)}${win(184, 82, 40, 34)}${bars(184, 82, 40, 34)}
    ${person(268, 192, 1.6, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35' })}${phone(268, 166, 0.55)}
    ${lb(B(268, 118, '？', 30, '#a84c39'))}${tag(85, 66, 'ルーターの ちかく', null, null, 12.5)}${tag(235, 66, 'はなれた へや', null, null, 12.5)}
    ${lb(B(160, 226, 'つながりかたは ちがうかな', 14.5))}`);

  add('rcw-ryaku', '320 240', 'リモートコントロールをみじかくして、リモコンとよぶ', `
    ${bg(240, '#9dbcb0')}<path d="M0 0H320V8H0Z" fill="#86a89b"/><path d="M0 214H320V240H0Z" fill="#86a89b"/>
    <path d="M16 40H312V86H16Z" fill="#2a2924" opacity=".14"/>
    ${R(12, 34, 54, 46, '#f7d978')}${R(69, 34, 54, 46, '#fbf3df')}${R(137, 34, 54, 46, '#f7d978')}${R(194, 34, 114, 46, '#fbf3df')}
    ${lb(B(39, 66, 'リモ', 24) + B(96, 66, 'ート', 24) + B(164, 66, 'コン', 24) + B(251, 66, 'トロール', 24))}<path d="M67.500 26V88M192.500 26V88" stroke="${RED}" stroke-width="2.500" stroke-dasharray="5 4"/><circle cx="130" cy="57" r="3" fill="${INK}"/>
    <g transform="translate(196 90)"><path d="M-3 0L5 34M3 0L-5 34" stroke="#aebac0" stroke-width="5" stroke-linecap="round"/><circle cx="8" cy="42" r="8" fill="none" stroke="${RED}" stroke-width="5"/><circle cx="-8" cy="42" r="8" fill="none" stroke="${RED}" stroke-width="5"/><circle cy="17" r="2.500" fill="#5d6c75"/></g>
    ${arrow(48, 122, 180, 22, '#e09d62', 9)}${arrow(152, 122, 180, 22, '#e09d62', 9)}
    <path d="M26 136H178V192H26Z" fill="#2a2924" opacity=".14"/>${R(22, 130, 74, 56, '#f7d978')}${R(100, 130, 74, 56, '#f7d978')}${lb(B(59, 169, 'リモ', 32) + B(137, 169, 'コン', 32))}
    <ellipse cx="270" cy="162" rx="24" ry="60" fill="#2a2924" opacity=".14"/>${remote(264, 156, 1.05, 8)}
    ${tag(148, 224, 'みじかく よぶ（ぞくしょう）', null, null, 14)}`);

  add('rcw-remote', '320 240', 'リモートは、ラテンごの「とおざける」から。とおくへはなれたといういみ', `
    ${bg(240, '#dfe9dc')}<path d="M0 0H320L262 30H176L0 0Z" fill="#eef3ea"/><path d="M0 0L176 30V112L0 214Z" fill="#cddac9"/><path d="M320 0V206L262 112V30Z" fill="#c1d0bf"/>
    <path d="M176 112H262L320 206V240H0V214Z" fill="#d3aa7c"/><path d="M190 112L40 240M205 112L110 240M219 112L178 240M233 112L246 240M248 112L314 240" stroke="#c0935f" stroke-width="1.600"/>
    ${R(196, 97, 48, 17, '#a9825c')}${R(196, 97, 48, 3, '#c9a27c')}${R(202, 66, 36, 26, '#33383d', 2)}${R(204, 68, 32, 20, '#8dbbd3')}<path d="M204 88V80Q214 74 222 79T236 76V88Z" fill="#8fb583"/>${R(214, 92, 12, 5, '#4a5056')}
    <path d="M28 82L70 78V132L28 148Z" fill="#a9825c"/><path d="M33 88L65 84V126L33 140Z" fill="#bfe0ee"/><path d="M49 86V133M33 113L65 105" stroke="${WHITE}" stroke-width="2.500"/>
    <path d="M136 164L212 100" stroke="${RED}" stroke-width="4" stroke-dasharray="8 6"/><path d="M220 93L215 107L206 96Z" fill="${RED}"/>
    <path d="M0 240V200Q40 186 70 194L108 176L130 206L84 240Z" fill="#e5b844"/><path d="M84 240L130 206L122 195L60 240Z" fill="#c2962f"/><path d="M104 178Q116 162 134 168L148 182Q148 198 132 206L122 204Z" fill="${SKIN}"/>${remote(128, 172, 0.72, 48)}<path d="M108 180Q112 166 122 168L138 176Q142 184 134 184L122 182L124 200L114 198Z" fill="${SKIN}"/><path d="M124 200Q134 198 140 190Q148 190 146 196Q140 206 126 208Z" fill="#dfb08e"/>
    ${tag(248, 160, 'とおく はなれた', null, null, 13.5)}${tag(196, 222, 'リモート ＝ とおざける（ラテンご）', null, null, 12)}`);

  {
    const L = [0, 1, 2, 3, 4], W = [44, 34, 48, 28, 40];
    const scroll = (x, tint, line) => `<path d="M${x + 4} 124H${x + 76}V214H${x + 4}Z" fill="#2a2924" opacity=".18"/>${R(x, 118, 70, 90, tint)}${L.map(i => R(x + 8, 134 + i * 15, W[i], 4, line, 2) + `<circle cx="${x + 61}" cy="${136 + i * 15}" r="3" fill="${RED}"/>`).join('')}${[110, 202].map(y => `${R(x - 9, y + 3, 88, 6, '#8a6449', 3)}${R(x - 4, y, 78, 13, '#e6d3a5', 6)}${R(x - 4, y + 8, 78, 5, '#c4a96f', 3)}`).join('')}`;
    add('rcw-control', '320 262', 'コントロールは、ちょうぼのまきものを2ほんならべて、うつしとてらしあわせてたしかめることだった', `
      ${bg(262, '#c3b8a5')}${rep(5, j => `<path d="M0 ${j * 22 + 20}H320M${rep(5, i => `M${i * 74 + (j % 2 ? 20 : 56)} ${j * 22 - 2}v22`).slice(1)}" stroke="#b0a48f" stroke-width="2" fill="none"/>`)}
      <path d="M40 96V48Q62 14 84 48V96Z" fill="#8a7a69"/><path d="M46 92V50Q62 24 78 50V92Z" fill="#bfe0ee"/><path d="M62 36V92M46 66H78" stroke="#8a7a69" stroke-width="3"/>
      <path d="M264 70H282V98H264Z" fill="#f4ead2"/><path d="M276 70H282V98H276Z" fill="#d6c8a4"/><circle cx="273" cy="58" r="17" fill="#ffe9a8" opacity=".5"/><path d="M273 46Q281 58 273 68Q265 58 273 46Z" fill="#f0b24a"/>${R(256, 96, 34, 6, '#8a6449', 2)}
      ${person(160, 134, 2.6, { top: '#7a5a48', legs: false, hair: '#8a6449', arm: both('#7a5a48', [-15, -10], [15, -10]) })}<path d="M136 62Q160 34 184 62L186 52Q160 18 134 52Z" fill="#a84c39"/><path d="M134 54Q132 28 160 26T186 54Q160 38 134 54Z" fill="${RED}"/>
      <path d="M0 102H320V262H0Z" fill="#a9825c"/><path d="M0 102H320V107H0Z" fill="#c9a27c"/>
      ${scroll(46, '#f4e6c4', '#6f5a45')}${scroll(204, '#f9efd8', '#6f5a45')}
      <circle cx="122" cy="112" r="6" fill="${SKIN}"/><circle cx="198" cy="112" r="6" fill="${SKIN}"/>
      <path d="M134 166H186" stroke="#f0c95a" stroke-width="7"/><path d="M138 154L124 166L138 178ZM182 154L196 166L182 178Z" fill="#f0c95a"/>
      ${tag(81, 230, 'まきもの', null, null, 13)}${tag(239, 230, 'うつし', null, null, 13)}${tag(160, 142, 'おなじかな', null, null, 11.5)}${lb(B(160, 256, 'てらしあわせて たしかめる', 14.5, WHITE))}`);
  }

  add('rcw-1903', '320 240', 'えいごのリモートコントロールということばのいちばんふるいきろくは1903ねん。テスラのふねの5ねんご', `
    ${R(0, 0, 160, 196, '#e3d3b4')}${R(160, 0, 160, 196, '#7f9486')}${rep(4, i => R(8 + i * 40, 36, 24, 64, '#cfe3ea') + `<path d="M${8 + i * 40} 40q12 -16 24 0z" fill="#cfe3ea"/>`)}${R(0, 116, 160, 6, '#b99b76')}
    <path d="M0 136H160V196H0Z" fill="#c9a27c"/>${suit(28, 172, 1.8, { top: '#4a4f5c', bottom: '#33383d', hair: '#33302c', arm: both('#4a4f5c', [-2, -13], [9, -15]) }, '#33383d')}<path d="M24 100q4 -3.500 8 0" stroke="#33302c" stroke-width="0"/>${R(24, 138, 26, 14, '#a9825c', 2)}${R(24, 147, 26, 5, '#8a6449', 2)}<path d="M37 138V130" stroke="#5d6c75" stroke-width="3"/><circle cx="37" cy="129" r="3" fill="#e5b844"/>
    <path d="M56 160H160V196H36Z" fill="#8a7a69"/><path d="M62 165H160V196H46Z" fill="#6aa5c0"/><path d="M62 165H160V170H60Z" fill="#8fc0d6"/>
    <path d="M72 164H146L136 180H82Z" fill="#5d6c75"/><path d="M72 164H146L143 169H75Z" fill="#8d9ca4"/>${R(92, 154, 30, 10, '#76838a', 2)}<path d="M84 164V126M107 154V112M132 164V126" stroke="#4a5056" stroke-width="2.500"/><circle cx="107" cy="110" r="4" fill="#e5b844"/><circle cx="84" cy="125" r="3" fill="${RED}"/><circle cx="132" cy="125" r="3" fill="${RED}"/><path d="M70 184q8 -4 16 0t16 0t16 0t16 0" stroke="#cfe6ef" stroke-width="2.500" fill="none"/>
    ${wave(57, 134, 6, '#a5562a')}${wave(64, 134, 10, '#a5562a')}
    ${rep(8, i => R(166 + i * 19, 36 + (i * 5 % 9), 16, 60 - (i * 5 % 9), ['#a84c39', '#4f7fa8', '#c2962f', '#5a4334'][i % 4], 1))}${R(160, 96, 160, 6, '#8a6449')}${R(160, 152, 160, 44, '#a9825c')}${R(160, 152, 160, 5, '#c9a27c')}
    ${shadow(240, 184, 66, 6)}<path d="M176 126Q210 114 240 126Q270 114 304 126V182Q270 172 240 184Q210 172 176 182Z" fill="#8a4a3a"/><path d="M180 122Q212 110 240 123V179Q212 168 180 177Z" fill="#fbf3df"/><path d="M300 122Q268 110 240 123V179Q268 168 300 177Z" fill="#f1e4c6"/><path d="M240 123Q234 120 228 118V172Q234 174 240 179Z" fill="#dccaa3"/>
    <path d="M188 132q14 -5 32 -1M188 142q14 -5 32 -1M188 152q14 -5 32 -1M188 162q14 -5 32 -1M250 160q18 -6 42 -1" stroke="#cdbb95" stroke-width="2.500" fill="none"/>${lb(B(271, 136, 'リモート', 11.5) + B(271, 150, 'コントロール', 11.5).replace('<text', '<text textLength="54" lengthAdjust="spacingAndGlyphs"'))}
    ${R(0, 196, 320, 44, '#6b5a4c')}<path d="M104 217H206" stroke="#f0c95a" stroke-width="4"/><path d="M204 208L218 217L204 226Z" fill="#f0c95a"/>
    ${tag(80, 18, '1898ねん', null, null, 14)}${tag(240, 18, '1903ねん', null, null, 14)}${lb(B(52, 222, 'テスラの ふね', 13, WHITE) + B(266, 222, 'ことばの きろく', 12, WHITE))}${tag(159, 217, '5ねん あと', null, null, 12.5)}`);
})();
