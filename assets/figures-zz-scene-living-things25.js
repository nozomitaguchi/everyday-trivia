// いきものの説明図：かに さされると かゆい わけ・かの ふゆの こしかた
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s * f} ${s})">${svg}</g>`;
  const f1 = n => +n.toFixed(1);
  const rnd = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // か（duet08 の small と おなじ かたち・いろ）。(x, y) は あしもと。くちの さきは (x-110s, y-32s)
  const legs = 'M156 124L196 84L246 116L274 92M132 136L112 168L118 204M150 138L166 176L160 208M122 132L88 168L84 206M142 138L140 172L136 210M154 132L196 182L206 210';
  const BLK = ['#4d484a', '#383435', WHITE], BRN = ['#a5764a', '#7d5533', '#e9cfa4'];
  const small = ([a, b, c], belly = '') => `${line(legs, b, 5)}${line(legs, c, 5, ' stroke-dasharray="8 22"')}<path d="M152 96C172 60 224 30 262 28C272 48 214 96 152 96Z" fill="${WHITE}" opacity=".85"/>${belly || `<path d="M150 104C178 104 214 134 238 172C240 180 230 184 222 178C190 164 160 148 144 134Z" fill="${a}"/>${line('M170 112Q170 126 160 138M190 125Q190 140 182 152M210 142Q210 154 202 165', c, 6)}`}<path d="M142 100C130 66 138 28 168 8C186 22 174 74 142 100Z" fill="${WHITE}" opacity=".9"/><path d="M112 112C112 92 130 82 146 88C164 94 166 118 154 134C140 144 118 136 112 112Z" fill="${a}"/>${line('M62 138L30 176', b, 6)}${line('M66 114L40 92M72 108L58 80', b, 4.5)}<circle cx="86" cy="126" r="30" fill="${a}"/><path d="M110 108A30 30 0 0 1 60 141C80 148 106 134 110 108Z" fill="${b}"/><circle cx="78" cy="121" r="14" fill="${WHITE}"/><circle cx="75" cy="122" r="8.5" fill="${INK}"/>`;
  const mosq = (x, y, s, c = BLK, r = 0, f = 1, belly, more = '') => at(x, y, s, `<g transform="translate(-140 -208)">${small(c, belly)}${more}</g>`, r, f);
  // ずっと ちいさい か
  const tiny = (x, y, s, [a, b] = BRN, r = 0, f = 1) => at(x, y, s, `${line('M2 2L12 -8L22 -2M-3 3L-8 11L-7 19M1 3L4 12L3 20M-5 2L-14 11L-15 19M0 3L-1 12L-2 20M3 2L13 12L15 19', b, 1.5)}${line('M-19 4L-28 14M-19 -2L-27 -8M-17 -4L-21 -11', b, 1.5)}<path d="M1 -6C8 -16 20 -22 29 -22C30 -16 16 -6 1 -6Z" fill="${WHITE}" opacity=".85"/><path d="M0 -5C9 -4 18 4 24 13C24 16 21 17 19 15C11 12 4 8 -2 4Z" fill="${a}"/><path d="M-1 -6C-4 -15 -1 -24 6 -29C10 -24 7 -13 -1 -6Z" fill="${WHITE}" opacity=".9"/><circle cx="-2" cy="-1" r="7" fill="${b}"/><circle cx="-14" cy="0" r="7.5" fill="${a}"/><circle cx="-16" cy="-1" r="3.4" fill="${WHITE}"/><circle cx="-16.7" cy="-.8" r="2" fill="${INK}"/>`, r, f);

  // ひふの だんめん。y＝ひょうめん、うえ＝そらの いろ
  const skin = (h, y, sky = '#dcd6ea', top = `M0 ${y}H320`) => `${bg(h, sky)}<path d="${top}V${h}H0Z" fill="#eeb49b"/><path d="${top}V${y + 20}Q300 ${y + 27} 280 ${y + 20}T240 ${y + 20}T200 ${y + 20}T160 ${y + 20}T120 ${y + 20}T80 ${y + 20}T40 ${y + 20}T0 ${y + 20}Z" fill="#f3cfae"/>${line(top, '#fbe3cb', 5)}`;
  const cell = (x, y, s = 1, r = 0) => at(x, y, s, '<ellipse rx="8" ry="5.500" fill="#c4473f"/><ellipse cx="-.5" cy="-.5" rx="4" ry="2.200" fill="#e08072"/>', r);
  const vessel = (y, w, cs) => `<path d="M0 ${y}Q80 ${y - 6} 160 ${y}T320 ${y}V${y + w}Q240 ${y + w + 6} 160 ${y + w}T0 ${y + w}Z" fill="#c9705f"/><path d="M0 ${y + 4}Q80 ${y - 2} 160 ${y + 4}T320 ${y + 4}V${y + w - 5}Q240 ${y + w + 1} 160 ${y + w - 5}T0 ${y + w - 5}Z" fill="#f2b5a6"/>${cs.map(([x, d, r]) => cell(x, y + w / 2 + d, 1, r)).join('')}`;
  const SAL = '#5b95c2', HIS = '#8f7cc0';
  const spit = (x, y, r = 6) => `${drop(x, y, r, 0, SAL)}<circle cx="${f1(x - r * .35)}" cy="${f1(y + r * .5)}" r="${f1(r * .26)}" fill="#cfe5f2"/>`;
  const his = (x, y, r = 3.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${HIS}"/><circle cx="${f1(x - r * .3)}" cy="${f1(y - r * .3)}" r="${f1(r * .3)}" fill="#cfc4ea"/>`;
  // みはりやくの さいぼう
  const guard = (x, y, s, face = 1, dir = -1) => at(x, y, s, `<path d="M-30 4C-34 -14 -20 -32 0 -31C20 -33 34 -16 31 3C33 20 18 32 0 31C-18 33 -32 20 -30 4Z" fill="#ece5f6"/><path d="M31 3C33 20 18 32 0 31C-12 32 -23 27 -28 17C-6 26 22 18 28 -12C31 -8 32 -2 31 3Z" fill="#d3c7e8"/>${[[-20, -12], [-6, -23], [11, -22], [22, -8], [22, 9], [10, 22], [-7, 23], [-21, 12]].map(([a, b]) => his(a, b, 3.6)).join('')}${face ? `<circle cx="${-7 + dir * 2}" cy="-5" r="5.500" fill="${WHITE}"/><circle cx="${8 + dir * 2}" cy="-5" r="5.500" fill="${WHITE}"/><circle cx="${-7 + dir * 4}" cy="-4.500" r="3" fill="${INK}"/><circle cx="${8 + dir * 4}" cy="-4.500" r="3" fill="${INK}"/><ellipse cx="${dir * 2}" cy="9" rx="4" ry="4.500" fill="#8e4a58"/>` : ''}`);

  // ---------- だえきで ちが かたまらない ----------
  add('mq-saliva', '320 236', 'かの だえきには、ちを かたまりにくく する ものが はいって いる', `${skin(236, 92)}
    ${vessel(158, 38, [[24, 2, -10], [58, -4, 15], [92, 5, 0], [150, 6, -12], [182, -4, 10], [214, 4, -8], [248, -3, 14], [288, 3, 0]])}
    ${shadow(150, 94, 42, 4, .16)}${line('M100 78L97 92Q96 124 112 170', '#6b4a3a', 5)}${line('M100 78L97 92Q96 124 112 170', '#b98a6a', 2)}${mosq(146, 92, .42)}
    ${spit(124, 160, 5)}${spit(130, 176, 6)}${spit(112, 184, 4.5)}${spit(147, 166, 4)}
    ${arrow(306, 212, 90, 24, '#b8503c', 6)}
    ${tag(212, 128, 'だえき', 134, 174, 13)}${tag(188, 214, 'ちが かたまらない', null, null, 13)}`);

  // ---------- みはりやくが きづく ----------
  add('mq-alarm', '320 220', 'からだの みはりやくの さいぼうが、だえきを「よそもの」と きづく', `${skin(220, 34)}
    <path d="M0 196Q80 186 160 196T320 192V220H0Z" fill="#e39c86"/>${rnd(9, i => `<ellipse cx="${18 + i * 37}" cy="${62 + (i % 3) * 9 + (i > 3 ? 0 : 4)}" rx="13" ry="4" fill="#e6a68d" opacity=".7" transform="rotate(${i % 2 ? 8 : -8} ${18 + i * 37} 66)"/>`)}
    ${line('M52 0L56 34Q58 60 70 78', '#6b4a3a', 5)}${line('M52 0L56 34Q58 60 70 78', '#b98a6a', 2)}
    ${spit(74, 96, 11)}${spit(100, 122, 9)}${spit(54, 128, 10)}${spit(84, 150, 7)}
    ${line('M178 128Q150 112 124 118', HIS, 2.6, ' stroke-dasharray="2 6"')}
    ${guard(222, 134, 1.45)}
    <g class="lb"><path d="M206 84L214 66L226 78Z" fill="${WHITE}"/><rect x="150" y="48" width="146" height="30" rx="15" fill="${WHITE}"/>${T(223, 68.5, '「よそものだ！」', 16, '#8a4a78', 'middle', 700)}</g>
    ${tag(72, 188, 'だえき', 84, 153, 13)}${tag(222, 202, 'みはりやく', 222, 172, 13)}`);

  // ---------- ヒスタミンで ふくらむ ----------
  add('mq-histamine', '320 244', 'みはりやくの さいぼうが ヒスタミンを だす。ちくだが ひろがって みずが しみだし、ぷくっと ふくらむ。かゆみも おきる', `${bg(244, '#dcd6ea')}
    <path d="M0 78H88C120 78 132 40 178 40S236 78 268 78H320V244H0Z" fill="#eeb49b"/><path d="M0 78H88C120 78 132 40 178 40S236 78 268 78H320V96H268C236 96 224 60 178 60S120 96 88 96H0Z" fill="#f3cfae"/><path d="M88 78C120 78 132 40 178 40S236 78 268 78C240 90 214 60 178 60S120 92 88 78Z" fill="#eb9c8c"/><path d="M178 40C224 40 236 78 268 78C240 90 214 60 178 60C196 56 198 46 178 40Z" fill="#db8574"/>${line('M0 78H88M268 78H320', '#fbe3cb', 4)}${line('M132 62Q148 45 168 43', '#f9cfc3', 4)}
    <path d="M0 194H86C120 194 130 172 178 172S240 194 320 184V216C240 214 226 234 178 234S120 214 86 212H0Z" fill="#c9705f"/><path d="M0 198H86C120 198 130 177 178 177S240 199 320 189V211C240 209 226 229 178 229S120 210 86 208H0Z" fill="#f2b5a6"/>
    ${cell(30, 203, .8)}${cell(74, 203, .8, 8)}${cell(132, 198, 1, -20)}${cell(166, 214, 1, 10)}${cell(196, 192, 1, 12)}${cell(232, 208, 1, -8)}${cell(284, 200, 1)}
    ${[[150, 158], [180, 154], [210, 160], [164, 130], [196, 128], [180, 104]].map(([x, y], i) => drop(x, y, 5.5 - (i > 2) * .8, 0, '#a9dbe8')).join('')}
    ${line('M165 156V146M195 156V146M180 128V118', '#6fb0c6', 2.4)}
    ${guard(54, 148, .82)}${[[88, 122], [98, 138], [90, 158], [110, 128], [114, 150], [104, 170], [126, 140], [128, 164]].map(([x, y]) => his(x, y, 3.6)).join('')}
    ${line('M236 44q5 -6 10 0t10 0t10 0M242 32q5 -6 10 0t10 0t10 0', '#c9634e', 3)}
    ${tag(178, 20, 'ぷくっ', null, null, 14)}${tag(288, 58, 'かゆみ', null, null, 12)}${tag(50, 107, 'ヒスタミン', 88, 122, 12)}${tag(262, 144, 'みずが しみだす', 214, 162, 12)}${tag(68, 230, 'ちくだが ひろがる', 146, 222, 11.5)}`);

  // ---------- かゆみの 3つの みち ----------
  const road = d => line(d, '#d58f79', 15) + line(d, '#fbe3cb', 11);
  add('mq-three-ways', '320 246', 'かゆみの もとには 3つの みちが かんがえられて いる。だえきに はいって いる ヒスタミン、みはりやくが だす ヒスタミン、ヒスタミン いがいの もの', `${skin(246, 20)}<path d="M0 214Q80 206 160 214T320 210V246H0Z" fill="#d98f79"/>
    ${road('M46 122C70 74 100 66 134 66')}${road('M46 122H134')}${road('M46 122C70 170 100 178 134 178')}
    ${next(116, 66)}${next(110, 122)}${next(116, 178)}
    ${spit(46, 118, 19)}
    <circle cx="156" cy="66" r="22" fill="#f7d9c4"/>${spit(156, 64, 11)}${his(152, 70, 3)}${his(159, 72, 3)}${his(156, 63, 2.6)}
    <circle cx="156" cy="122" r="22" fill="#f7d9c4"/>${guard(150, 122, .52)}${his(171, 112, 2.6)}${his(174, 122, 2.6)}${his(171, 132, 2.6)}
    <circle cx="156" cy="178" r="22" fill="#f7d9c4"/>${[[148, 170, 12], [163, 176, -14], [151, 187, 30]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-6" y="-6" width="12" height="12" rx="3" fill="#d98236"/><path d="M-6 -3a3 3 0 0 1 3 -3h6a3 3 0 0 1 3 3z" fill="#eda765"/></g>`).join('')}
    ${tag(38, 178, 'だえき', 44, 132, 13)}${tag(250, 66, 'だえきの ヒスタミン', null, null, 11.5)}${tag(246, 122, 'みはりやくが だす', null, null, 11.5)}${tag(246, 178, 'ヒスタミン いがい', null, null, 11.5)}
    ${T(160, 235, 'くわしい ことは まだ わからない', 13, '#4a2c22')}`);

  // ---------- かゆみの もとを つかまえる たんぱくしつ ----------
  const d7 = (x, y, s, r, full) => at(x, y, s, `${full ? his(15, 0, 9) : ''}<path d="M20 -12A24 24 0 1 0 20 12C12 14 4 8 4 0S12 -14 20 -12Z" fill="#6a9fca"/><path d="M20 12A24 24 0 0 1 -21 12C-8 20 6 18 10 11Q14 13.500 20 12Z" fill="#4c7fab"/><path d="M-14 -10Q-8 -18 2 -18" stroke="#b5d3e8" stroke-width="4" fill="none" stroke-linecap="round"/>`, r);
  add('mq-d7', '320 246', 'だえきの なかの ある たんぱくしつは、かゆみの もとに くっついて、すって いる あいだ はたらきを おさえると かんがえられて いる', `${skin(246, 92, '#d5e4e0')}
    ${shadow(210, 94, 42, 4, .16)}${line('M164 78L160 92Q156 108 146 122', '#6b4a3a', 5)}${line('M164 78L160 92Q156 108 146 122', '#b98a6a', 2)}${mosq(210, 92, .42)}
    ${d7(64, 146, 1, 0, 1)}${d7(134, 178, 1, 180, 1)}${d7(214, 156, 1, 0, 0)}
    ${his(270, 156, 9)}${his(296, 128, 9)}${his(294, 182, 9)}${arrow(246, 156, 270, 9, '#c97f3e', 6)}
    ${tag(82, 210, 'だえきの たんぱくしつ', 124, 192, 11.5)}${tag(250, 210, 'かゆみの もと', 290, 188, 11.5)}
    ${tag(80, 26, 'すって いる あいだは', null, null, 11.5)}${tag(80, 50, 'きづかれにくい？', null, null, 11.5)}
    `);

  // うで（よこから みた ところ）。x から はば w
  const arm = (x, y, w, h = 52) => `<path d="M${x} ${y}Q${x + w / 2} ${y - 6} ${x + w} ${y}V${y + h}Q${x + w / 2} ${y + h + 4} ${x} ${y + h - 4}Z" fill="#f3cfae"/><path d="M${x} ${y + h * .62}Q${x + w / 2} ${y + h * .76} ${x + w} ${y + h * .68}V${y + h}Q${x + w / 2} ${y + h + 4} ${x} ${y + h - 4}Z" fill="#dfb08a"/>`;
  const soft = (x, y, s = 1) => at(x, y, s, '<ellipse cy="2" rx="38" ry="13" fill="#eda392" opacity=".6"/><path d="M-28 2C-24 -28 24 -28 28 2C14 9 -14 9 -28 2Z" fill="#eb9c8c"/><path d="M12 -18C22 -13 27 -6 28 2C14 9 -14 9 -28 2C-6 4 14 0 12 -18Z" fill="#db8574"/><path d="M-18 -9Q-12 -17 -4 -18" stroke="#f9cfc3" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="1" cy="-13" r="1.800" fill="#b5544a"/>');
  const hard = (x, y, s = 1) => at(x, y, s, '<ellipse cy="2" rx="33" ry="11" fill="#dd9a7e" opacity=".7"/><path d="M-24 2C-22 -12 -12 -17 0 -17S22 -12 24 2C12 8 -12 8 -24 2Z" fill="#b3604a"/><path d="M9 -15.500C18 -13 23 -8 24 2C12 8 -12 8 -24 2C-6 4 11 -2 9 -15.500Z" fill="#934734"/><path d="M-14 -8Q-11 -11 -6 -11" stroke="#d08d78" stroke-width="3" fill="none" stroke-linecap="round"/>');

  // ---------- すぐの かゆみと つぎの ひの かゆみ ----------
  add('mq-two-reactions', '320 230', 'すぐの かゆみは、さされて すぐに あかく ぷっくり ふくらむ。つぎの ひの かゆみは、1〜2にち たって かたく あかちゃいろに ふくらむ', `${bg(230, '#c8d5e2')}<rect x="160" width="160" height="230" fill="#f4e6bd"/>
    <circle cx="80" cy="48" r="25" fill="#8a6449"/><circle cx="80" cy="48" r="20.500" fill="${WHITE}"/>${[0, 90, 180, 270].map(r => `<path transform="rotate(${r} 80 48)" d="M80 31v4" stroke="#8a7a69" stroke-width="2"/>`).join('')}<path d="M80 48L80 31A17 17 0 0 1 94.700 39.500Z" fill="#f0b27a"/>${line('M80 48V36M80 48L91 41.500', INK, 2.6)}
    <rect x="200" y="18" width="80" height="62" rx="4" fill="${WHITE}"/><rect x="205" y="23" width="70" height="52" fill="#bfe0ea"/><path d="M205 66Q240 56 275 64V75H205Z" fill="#8fb874"/>${sun(240, 44, 10)}<path d="M240 23V75" stroke="${WHITE}" stroke-width="3"/>
    ${arm(0, 130, 160)}${arm(160, 130, 160)}${soft(80, 127)}${hard(240, 127)}
    ${line('M40 108l-8 -7M120 108l8 -7', '#c9634e', 3.4)}<rect x="158" width="4" height="230" fill="${WHITE}"/><circle cx="160" cy="48" r="13" fill="${WHITE}"/>${next(157, 48)}
    ${tag(80, 90, 'すぐ', null, null, 13)}${tag(240, 98, 'つぎの ひ', null, null, 13)}${tag(80, 206, 'ぷっくり あかい', null, null, 13)}${tag(240, 206, 'かたい あかちゃいろ', null, null, 13)}`);

  // ---------- さされた かずで かわる ----------
  const patch = (x, y, k) => `<rect x="${x}" y="${y}" width="42" height="42" rx="4" fill="#f3cfae"/><path d="M${x} ${y + 30}Q${x + 21} ${y + 34} ${x + 42} ${y + 28}V${y + 38}a4 4 0 0 1 -4 4h-34a4 4 0 0 1 -4 -4z" fill="#e6bd98"/>${k === 1 ? `<circle cx="${x + 21}" cy="${y + 24}" r="3.800" fill="#c4473f"/>` : k === 2 ? soft(x + 21, y + 24, .56) : k === 3 ? hard(x + 21, y + 23, .62) : ''}`;
  add('mq-stages', '320 246', 'さされた かずが ふえると、かゆみの でかたが かわって いく。さいしょは あかい てん、つぎの ひだけ、すぐと つぎの ひ、すぐだけ、どちらも でない', `${bg(246, '#b98f66')}<rect x="8" y="8" width="304" height="192" rx="6" fill="#d9b88c"/>${rnd(26, i => `<circle cx="${18 + (i * 71) % 286}" cy="${16 + (i * 47) % 176}" r="1.600" fill="#c49f70"/>`)}
    ${[[1, 0], [0, 3], [2, 3], [2, 0], [0, 0]].map(([a, b], i) => { const x = 66 + i * 49; return `<rect x="${x - 1}" y="55" width="46" height="118" rx="3" fill="#8a6449" opacity=".25"/><rect x="${x - 2}" y="52" width="46" height="118" rx="3" fill="${WHITE}"/><circle cx="${x + 21}" cy="53" r="4" fill="${['#c9634e', '#5b95c2', '#e5b844', '#5f9f7f', '#8f7cc0'][i]}"/>${patch(x, 62, a)}${patch(x, 110, b)}${num(x + 21, 170, i + 1)}`; }).join('')}
    ${tag(35, 83, 'すぐ', null, null, 12)}<g class="lb"><rect x="11" y="114" width="48" height="36" rx="12" fill="${WHITE}"/>${T(35, 129, 'つぎの', 12)}${T(35, 144, 'ひ', 12)}</g>
    ${tag(96, 28, 'あかい てん', 89, 75, 12)}${arrow(306, 191, 90, 230, '#c9634e', 6)}
    ${T(160, 226, 'さされた かずが ふえる', 14, '#fffdf8', 'middle', 700)}`);

  // ---------- ふくらみかたは ひとそれぞれ ----------
  add('mq-people', '320 240', 'おなじように さされても、ふくらみかたは ひとに よって ちがう。ほとんど ふくらまない ひとも いる', `${bg(240, '#cfe6ea')}${cloud(112, 22, .8)}${cloud(262, 26, .9)}${tree(108, 92, 1.3)}${tree(214, 90, 1.15)}<path d="M0 84Q90 72 180 82T320 78V240H0Z" fill="#a9cb8d"/><path d="M0 130Q90 122 180 128T320 124V240H0Z" fill="#8fb874"/>
    ${[[56, { top: '#e5b844', bottom: '#8a7a69', mouth: 'M-2 -26.300Q0 -28.300 2 -26.300' }], [160, { top: '#6a98bd', bottom: '#5a5f70', long: true, hair: '#6b4a35' }], [264, { top: '#5f9f7f', bottom: '#c9634e', hair: '#3f3a36' }]].map(([x, o], i) => `${shadow(x, 124, 24, 4)}${person(x, 124, 2.05, o)}<circle cx="${x}" cy="168" r="39" fill="${WHITE}"/><circle cx="${x}" cy="168" r="35" fill="#e3edd6"/><path d="M${x - 34.4} 162Q${x} 157 ${x + 34.4} 162A35 35 0 0 1 ${x + 24} 193.500Q${x} 198 ${x - 24} 193.500A35 35 0 0 1 ${x - 34.4} 162Z" fill="#f3cfae"/><path d="M${x - 32} 181Q${x} 187 ${x + 32} 181A35 35 0 0 1 ${x + 24} 193.500Q${x} 198 ${x - 24} 193.500A35 35 0 0 1 ${x - 32} 181Z" fill="#dfb08a"/>${i === 0 ? soft(x, 163, .86) : i === 1 ? soft(x, 162, .36) : `<circle cx="${x}" cy="164" r="2" fill="#c97463"/>`}`).join('')}
    ${tag(56, 222, 'おおきい', null, null, 13)}${tag(160, 222, 'ちいさい', null, null, 13)}${tag(264, 222, 'ほとんど ない', null, null, 13)}`);

  // ---------- かかずに ひやす ----------
  const mark = (x, y, ok) => `<circle cx="${x}" cy="${y}" r="13" fill="${ok ? '#4f9a74' : '#c9634e'}"/>${line(ok ? `M${x - 6} ${y}l4.500 5l8 -9` : `M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`, WHITE, 3.4)}`;
  const germ = (x, y, s = 1) => at(x, y, s, `${line('M-8 0H8M0 -8V8M-6 -6L6 6M6 -6L-6 6', '#5d8a4c', 2)}<circle r="5.500" fill="#83b06a"/><circle cx="-1.800" cy="-1" r="1" fill="${INK}"/><circle cx="2" cy="-1" r="1" fill="${INK}"/>`);
  add('mq-cool', '320 236', 'さされた ところは かかない。かくと ばいきんが はいる ことが ある。みずで あらって ひやすと よい', `${bg(236, '#f1dcc8')}<rect x="160" width="160" height="236" fill="#d8e8ea"/><path d="M160 30H320M160 60H320M160 90H320M190 0V120M230 0V120M270 0V120M310 0V120" stroke="#e9f3f3" stroke-width="2"/>
    ${arm(0, 134, 160)}${soft(66, 131, .8)}
    <path d="M160 26C140 22 118 28 108 44L78 96C74 104 82 110 88 104L112 78L88 112C84 120 92 125 98 119L124 86L106 118C104 126 111 129 116 123L144 88L160 82Z" fill="#f3cfae"/><path d="M160 60C146 72 130 78 112 78L88 112C84 120 92 125 98 119L124 86L106 118C104 126 111 129 116 123L144 88L160 82Z" fill="#e3b78f"/><path d="M78 96L82 90L89 98L87 104C82 109 74 104 78 96Z" fill="#fbe6da"/>
    ${germ(30, 106)}${germ(50, 92, .8)}${germ(20, 82, .75)}${line('M94 128l8 3M100 122l9 2', '#c9634e', 2.6)}
    <path d="M160 150H320V236H160Z" fill="#b7cbd0"/><path d="M160 190H320V236H160Z" fill="#9fb8bf"/>
    <path d="M304 38H282C270 38 266 46 266 56V72H280V58Q280 52 286 52H304Z" fill="#93a7b1"/><path d="M304 38H282C270 38 266 46 266 56V60C268 48 274 43 284 43H304Z" fill="#cfdade"/><rect x="302" y="32" width="18" height="26" rx="3" fill="#7b8e98"/><path d="M268 72H278V132H268Z" fill="#8dc3dc"/><path d="M270 72H273V132H270Z" fill="#d6ecf4"/>
    ${arm(160, 130, 160, 46)}<path d="M252 130Q260 120 273 127Q288 119 296 130Q286 136 273 133Q262 137 252 130Z" fill="#cbe6f0"/>${drop(256, 116, 3, -20, '#8dc3dc')}${drop(292, 114, 3, 20, '#8dc3dc')}
    <ellipse cx="207" cy="131" rx="30" ry="6" fill="#eb9c8c"/><path d="M180 126C174 104 186 92 200 92L202 86H214L216 92C230 92 242 106 236 126C222 134 194 134 180 126Z" fill="#6fa8cb"/><path d="M216 92C230 92 242 106 236 126C222 134 194 134 180 126C206 128 222 116 216 92Z" fill="#4f86ab"/><rect x="199" y="80" width="18" height="9" rx="3" fill="${WHITE}"/>${line('M208 102v14M202 105.500l12 7M214 105.500l-12 7', WHITE, 2.4)}
    ${mark(26, 28, 0)}${mark(186, 28, 1)}<rect x="158" width="4" height="236" fill="${WHITE}"/>
    ${tag(80, 28, 'かかない', null, null, 14)}${tag(80, 212, 'ばいきんが はいる', null, null, 13)}${tag(240, 212, 'あらって ひやす', null, null, 13)}`);

  // ---------- みくらべよう ----------
  add('mq-look', '320 240', 'さされた ところを、すぐと つぎの ひで みくらべる。おおきさ・いろ・かたさを みる。かかずに みるだけ', `${room(240, 128, '#dbe6d4', '#c99f6e')}<g transform="translate(74)"><rect x="16" y="14" width="58" height="56" rx="3" fill="${WHITE}"/><rect x="20" y="18" width="50" height="48" fill="#bfe0ea"/><path d="M20 58Q48 48 70 56V66H20Z" fill="#8fb874"/><path d="M45 18V66" stroke="${WHITE}" stroke-width="3"/></g>
    ${person(36, 178, 2.5, { top: '#e5b844', legs: false, arm: ' ' })}<rect y="146" width="320" height="94" fill="#c4945f"/><rect y="146" width="320" height="6" fill="#dcb482"/>
    <path d="M34 164L96 170C110 170 122 166 134 168C142 170 144 178 136 180C144 184 140 192 130 192C110 196 60 198 34 195Z" fill="#f3cfae"/><path d="M34 188C60 191 100 188 138 182C144 186 138 192 130 192C110 196 60 198 34 195Z" fill="#dfb08a"/><path d="M20 136H53L54 160H56V197H26C12 197 8 184 11 170Z" fill="#e5b844"/><path d="M10 180C16 189 34 189 56 187V197H26C14 197 9 190 10 180ZM32 148Q30 160 38 163L36 160Z" fill="#c69a33"/>
    <path d="M100 194L122 212" stroke="#6b5a48" stroke-width="8" stroke-linecap="round"/><circle cx="80" cy="174" r="25" fill="#f8dcc2"/>${soft(80, 180, .7)}<path d="M62 168A20 20 0 0 1 74 156" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="80" cy="174" r="25" fill="none" stroke="#6b5a48" stroke-width="5"/>
    <path d="M170 60L236 66L302 60V178L236 184L170 178Z" fill="#7a5a44" opacity=".3" transform="translate(3 5)"/><path d="M170 60Q206 58 236 66V184Q206 176 170 178Z" fill="${WHITE}"/><path d="M302 60Q266 58 236 66V184Q266 176 302 178Z" fill="#f3ead6"/><path d="M236 66V184" stroke="#d8c8aa" stroke-width="2"/>
    ${T(203, 84, 'すぐ', 13)}${T(269, 84, 'つぎの ひ', 12)}<ellipse cx="203" cy="124" rx="28" ry="24" fill="#f3cfae"/><ellipse cx="269" cy="124" rx="28" ry="24" fill="#f3cfae"/>${soft(203, 130, .68)}${hard(269, 128, .68)}
    ${line('M182 160H224M182 168H212M250 160H290M250 168H278', '#c9bda6', 2.4)}
    ${tag(236, 26, 'おおきさ・いろ・かたさ', null, null, 12)}${tag(236, 48, 'どう ちがう？', null, null, 12)}${tag(212, 220, 'かかずに みるだけ', null, null, 13)}`);

  // ===== ふゆの かの はなし =====
  const flake = (x, y, r, c = WHITE) => line(`M${x} ${y - r}V${y + r}M${f1(x - r * .87)} ${y - r / 2}L${f1(x + r * .87)} ${y + r / 2}M${f1(x - r * .87)} ${y + r / 2}L${f1(x + r * .87)} ${y - r / 2}`, c, Math.min(2.2, r * .36));
  const EGG = '#2f2a2c';
  // まえが すけて みえる うえきばち。(x, y) は うえの まんなか。w は うえの はば。水面は うえから 6わり
  const pot = (x, y, w, h, eggs = 5, e = 3, lv = .56) => {
    const a = w / 2, b = a * .78, wy = y + h * lv, wx = a - (a - b) * lv - 3;
    return `${shadow(x, y + h, a * 1.05, 4)}<path d="M${x - a} ${y}H${x + a}L${f1(x + b)} ${y + h}H${f1(x - b)}Z" fill="#c9764e"/><path d="M${x + a * .72} ${y}H${x + a}L${f1(x + b)} ${y + h}H${f1(x + b * .7)}Z" fill="#a65a38"/><path d="M${x - a + 4} ${y + 5}H${x + a - 4}L${f1(x + b - 3)} ${y + h - 5}H${f1(x - b + 3)}Z" fill="#7d4a34"/><path d="M${f1(x - wx)} ${f1(wy)}H${f1(x + wx)}L${f1(x + b - 3)} ${y + h - 5}H${f1(x - b + 3)}Z" fill="#7fb6cc"/><path d="M${f1(x - wx)} ${f1(wy)}H${f1(x + wx)}l-.6 4H${f1(x - wx + .6)}Z" fill="#cfe8f0"/><rect x="${x - a - 3}" y="${y - 3}" width="${w + 6}" height="8" rx="3" fill="#dd9169"/>${rnd(eggs, i => `<ellipse cx="${f1(x + (i - (eggs - 1) / 2) * (e * 2.9))}" cy="${f1(wy - e * 1.7 - (i % 2) * e * .9)}" rx="${e}" ry="${f1(e * .5)}" fill="#1f1a1b" stroke="#c49a7c" stroke-width=".8"/>`)}`;
  };
  // ほらあな。(x, y) は した まんなか
  const cave = (x, y, w, h, snow = 1) => at(x, y, 1, `<path d="M${-w / 2} 0C${-w * .54} ${-h * .5} ${-w * .4} ${-h * .96} ${-w * .06} ${-h}C${w * .32} ${-h * 1.02} ${w * .52} ${-h * .6} ${w / 2} 0Z" fill="#8d8f98"/><path d="M${w * .1} ${-h}C${w * .38} ${-h * .94} ${w * .52} ${-h * .56} ${w / 2} 0H${w * .34}C${w * .38} ${-h * .5} ${w * .3} ${-h * .84} ${w * .1} ${-h}Z" fill="#6f717c"/>${snow ? `<path d="M${-w * .43} ${-h * .68}C${-w * .36} ${-h * .9} ${-w * .2} ${-h * 1.03} 0 ${-h * 1.03}C${w * .2} ${-h * 1.03} ${w * .36} ${-h * .88} ${w * .43} ${-h * .66}C${w * .3} ${-h * .8} ${w * .16} ${-h * .74} ${w * .05} ${-h * .82}C${-w * .12} ${-h * .72} ${-w * .28} ${-h * .82} ${-w * .43} ${-h * .68}Z" fill="${WHITE}"/>` : ''}<path d="M${-w * .36} 0C${-w * .38} ${-h * .42} ${-w * .26} ${-h * .73} 0 ${-h * .74}C${w * .24} ${-h * .73} ${w * .36} ${-h * .42} ${w * .34} 0Z" fill="#45424f"/>`);
  const zzz = (x, y, c = WHITE) => `<g class="lb">${T(x, y, 'z', 13, c, 'middle', 700)}${T(x + 9, y - 9, 'z', 16, c, 'middle', 700)}${T(x + 21, y - 20, 'z', 20, c, 'middle', 700)}</g>`;
  const moon = (x, y, r) => `<path d="M${x} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + r * .3}A${r * .85} ${r * .85} 0 0 1 ${x} ${y - r}Z" fill="#f3dc92"/>`;
  const flower = (x, y, s = 1, c = '#f2cf6b') => at(x, y, s, `${line('M0 0V-12', '#5f9f57', 2.6)}<circle cy="-15" r="5" fill="${c}"/><circle cy="-15" r="2" fill="#d9913f"/>`);

  // ---------- 3つの ふゆの こしかた ----------
  add('mw-three-ways', '320 250', 'ヒトスジシマカは たまご、アカイエカは おとなの メスが かくれて、チカイエカは ふゆも やすまずに ふゆを こす', `${bg(250, '#cfe0ea')}<rect x="107" width="107" height="250" fill="#6f7d9c"/><rect x="214" width="106" height="250" fill="#c3c0ba"/>
    ${sun(92, 50, 8)}${moon(198, 48, 8)}<path d="M0 126Q50 118 107 124V250H0Z" fill="#eef3f6"/><path d="M107 160Q160 154 214 160V250H107Z" fill="#dde5ee"/>
    <path d="M214 34H320V44H214Z" fill="#8d9ca4"/>${rnd(5, i => `<path d="M${218 + i * 21} 34v10" stroke="#a9b5bb" stroke-width="2"/>`)}<path d="M214 60H320M214 84H320M214 108H320M240 44V60M284 44V60M262 60V84M306 60V84M240 84V108M284 84V108" stroke="#b1ada5" stroke-width="2"/><path d="M222 122H312V190H222Z" fill="#8a9298"/><path d="M228 128H306V184H228Z" fill="#5d6c75"/><path d="M228 142H306V184H228Z" fill="#7fb6cc"/><path d="M228 142H306V146H228Z" fill="#cfe8f0"/><path d="M214 190H320V250H214Z" fill="#a39f97"/>
    ${pot(54, 128, 74, 60, 5, 3.6)}${cave(160, 190, 92, 82)}
    ${tiny(38, 80, 1.1, BLK)}${tiny(147, 80, 1.1)}${tiny(158, 160, .95)}${tiny(256, 80, 1.1)}${line('M292 56q6 4 5 11M299 50q10 6 9 19', '#7d5533', 2)}
    ${tag(53, 18, 'ヒトスジシマカ', null, null, 11.5)}${tag(160, 18, 'アカイエカ', null, null, 11.5)}${tag(267, 18, 'チカイエカ', null, null, 11.5)}
    ${tag(53, 212, 'たまご', null, null, 12)}${tag(160, 212, 'おとなの メス', null, null, 12)}${tag(267, 212, 'やすまない', null, null, 12)}
    ${T(53, 238, 'みずぎわの うえ', 11.5)}${T(160, 238, 'ほらあな など', 11.5)}${T(267, 238, 'ビルの ちか など', 11.5)}<path d="M107 0V250M214 0V250" stroke="${WHITE}" stroke-width="3"/>`);

  // ---------- かが でる つき ----------
  const mx = m => 16 + (m - 1) * 24;
  add('mw-calendar', '320 236', 'とうきょうと かながわで かが でる じき。ヒトスジシマカは 5がつから 11がつ、アカイエカは 4がつから 11がつ', `${bg(236, '#d6e6ee')}<rect x="${mx(3)}" width="72" height="236" fill="#dcead6"/><rect x="${mx(6)}" width="72" height="236" fill="#cfe6ea"/><rect x="${mx(9)}" width="72" height="236" fill="#f3e2c4"/>
    <path d="M0 188Q160 178 320 188V236H0Z" fill="#8fb874"/><path d="M0 188Q32 185 ${mx(3)} 183V236H0Z" fill="#f0f4f6"/><path d="M${mx(12)} 186L320 188V236H${mx(12)}Z" fill="#f0f4f6"/><path d="M${mx(9)} 184Q250 184 ${mx(12)} 186V236H${mx(9)}Z" fill="#c9a86a"/>
    ${[[40, ''], [100, '#e3a9b8'], [172, '#5f9f7f'], [244, '#d98236']].map(([x, c]) => c ? tree(x, 192, 1, c) : `${line('M40 192V166M40 176L31 166M40 172L48 162', '#8a6449', 3)}`).join('')}${tree(196, 194, .8)}
    <rect x="12" y="34" width="296" height="122" rx="8" fill="${WHITE}" opacity=".82"/>
    ${T(160, 20, 'とうきょう・かながわ', 13)}
    ${rnd(12, i => `${T(mx(i + 1) + 12, 51, i + 1, 12.5, '', 'middle', 700)}<rect x="${mx(i + 1) + 1}" y="60" width="22" height="34" rx="3" fill="#e3e9ec"/><rect x="${mx(i + 1) + 1}" y="108" width="22" height="34" rx="3" fill="#e3e9ec"/>`)}
    <rect x="${mx(5)}" y="60" width="168" height="34" rx="8" fill="#5b5557"/><rect x="${mx(4)}" y="108" width="192" height="34" rx="8" fill="#a5764a"/>
    ${tiny(mx(5) + 34, 78, .74, ['#8a8486', '#2c292a'])}${T(mx(5) + 58, 82, 'ヒトスジシマカ', 12.5, '#fffdf8', 'start')}${tiny(mx(4) + 34, 126, .74, ['#d3a779', '#6b4526'])}${T(mx(4) + 66, 130, 'アカイエカ', 12.5, '#fffdf8', 'start')}
    ${flake(28, 77, 6, '#8db0c8')}${flake(52, 77, 6, '#8db0c8')}${flake(292, 77, 6, '#8db0c8')}${flake(28, 125, 6, '#8db0c8')}${flake(52, 125, 6, '#8db0c8')}${flake(292, 125, 6, '#8db0c8')}
    ${T(298, 28, 'がつ', 12)}${tag(160, 216, 'ふゆは みかけない', null, null, 13)}`);

  // ---------- あきに うむ たまご ----------
  const PALE = '#f6e6b8';
  const leg = (x, y, c, k = 1, r = -10) => `<ellipse cx="${x}" cy="${y}" rx="${7.5 * k}" ry="${3.8 * k}" transform="rotate(${r} ${x} ${y})" fill="${c}"/><path transform="rotate(${r} ${x} ${y})" d="M${x - 4 * k} ${y - 1.4 * k}h${4 * k}" stroke="${c === EGG ? '#7a6f73' : WHITE}" stroke-width="${1.2 * k}" stroke-linecap="round"/>`;
  add('mw-short-day', '320 246', 'あきに ひが みじかく なると、メスは すぐには かえらない「やすむ たまご」を うむ。ながさきでは 9がつ なかばから ふえ、10がつ からは ぜんぶ やすむ たまご', `${bg(246, '#bfe0ea')}<rect x="107" width="106" height="246" fill="#e3e3cf"/><rect x="213" width="107" height="246" fill="#efd0a8"/>
    ${sun(53, 50, 14)}${sun(160, 58, 11)}${sun(266, 68, 9)}<path d="M0 96Q160 78 320 96V246H0Z" fill="#a9cb8d"/><path d="M213 85Q266 87 320 96V246H213Z" fill="#cfae6e"/><path d="M107 86Q160 82 213 85V246H107Z" fill="#bcbf7e"/>
    ${tree(22, 95, 1, '#5f9f7f')}${tree(126, 93, 1, '#b3a94f')}${tree(234, 93, 1, '#d98236')}${tree(300, 95, .9, '#c9634e')}
    ${[53, 160, 266].map((x, i) => `${shadow(x, 178, 46, 4)}<path d="M${x - 46} 122H${x + 46}L${x + 37} 178H${x - 37}Z" fill="#c9764e"/><path d="M${x + 32} 122H${x + 46}L${x + 37} 178H${x + 26}Z" fill="#a65a38"/><path d="M${x - 41} 128H${x + 41}L${x + 34} 173H${x - 34}Z" fill="#a87558"/><path d="M${x - 36.500} 158H${x + 36.500}L${x + 34} 173H${x - 34}Z" fill="#7fb6cc"/><path d="M${x - 36.500} 158H${x + 36.500}l-.6 3H${x - 36}Z" fill="#cfe8f0"/><rect x="${x - 49}" y="118" width="98" height="9" rx="3" fill="#dd9169"/>${[[-28, 141], [-14, 149], [0, 141], [14, 149], [28, 141]].map(([a, y], j) => leg(x + a, y, i === 0 || (i === 1 && j % 2 === 0) ? PALE : EGG)).join('')}`).join('')}
    <path d="M107 0V200M213 0V200" stroke="${WHITE}" stroke-width="3"/><path d="M0 200H320V246H0Z" fill="#d0ab70"/>
    ${tag(53, 20, '8がつ', null, null, 12)}${tag(160, 20, '9がつ なかば', null, null, 12)}${tag(266, 20, '10がつ から', null, null, 12)}
    ${tag(53, 106, 'すぐ かえる', null, null, 11.5)}${tag(160, 106, 'まざる', null, null, 11.5)}${tag(266, 106, 'ぜんぶ やすむ', null, null, 11.5)}
    ${leg(20, 215, PALE, 1.1)}${T(33, 219.500, 'すぐ かえる たまご', 12, '', 'start')}${leg(190, 215, EGG, 1.1)}${T(203, 219.500, 'やすむ たまご', 12, '', 'start')}
    ${T(160, 239, 'ながさきの けんきゅう', 11.5)}`);

  // ---------- ひるの ながさ ----------
  const day = (y, h, hill) => { const w = 200, d = f1(w * h / 24), x = 58; return `<rect x="${x}" y="${y}" width="${w}" height="50" fill="#3d4a6b"/><rect x="${x}" y="${y}" width="${d}" height="50" fill="#f6dd8e"/><path d="M${x} ${y + 42}Q${x + 50} ${y + 34} ${x + d} ${y + 40}V${y + 50}H${x}Z" fill="${hill}"/><path d="M${x + d} ${y + 40}Q${x + d + 40} ${y + 44} ${x + w} ${y + 38}V${y + 50}H${x + d}Z" fill="#2c3650"/>${sun(x + d / 2, y + 20, 10)}${moon(x + w - 30, y + 20, 8)}${[[x + d + 14, y + 12], [x + d + 26, y + 26], [x + w - 10, y + 10]].map(([a, b]) => `<circle cx="${f1(a)}" cy="${b}" r="1.500" fill="#f3e9c4"/>`).join('')}`; };
  add('mw-daylight', '320 256', 'おかあさんの かが さなぎと おとなの ときに かんじた ひるの ながさで きまる。ひるが 13〜14じかんより みじかく なると、やすむ たまごを うむ', `${bg(256, '#dfe8d6')}<rect y="128" width="320" height="128" fill="#f0dcb8"/><path d="M0 208Q160 198 320 208V256H0Z" fill="#cda763"/>
    ${day(40, 15, '#8fb874')}${day(142, 11, '#cda763')}
    <path d="M170.500 30V198" stroke="#c9634e" stroke-width="2.600" stroke-dasharray="6 4"/>
    ${tiny(28, 98, .8, BLK)}${tiny(28, 198, .8, BLK)}
    ${leg(280, 48, PALE, 1)}${leg(298, 54, PALE, 1)}${leg(280, 150, EGG, 1)}${leg(298, 156, EGG, 1)}
    ${T(289, 78, 'すぐ', 12)}${T(289, 93, 'かえる', 12)}${T(289, 180, 'やすむ', 12)}${T(289, 195, 'たまご', 12)}
    ${tag(29, 62, 'なつ', null, null, 13)}${tag(29, 158, 'あき', null, null, 13)}${tag(170.5, 20, '13〜14じかん', null, null, 12)}
    ${tag(110, 107, 'ひる', 110, 86, 12)}${tag(224, 107, 'よる', 224, 86, 12)}${T(160, 226, 'ひるの ながさは 1にち 24じかんの うち', 12)}${T(160, 245, 'みじかい ほど あきが ちかい', 12)}`);

  // ---------- たまごの なか ----------
  add('mw-egg-inside', '320 226', 'たまごの なかで からだが できあがってから やすみに はいる。かえる よういが できたまま ふゆを まつ', `${bg(226, '#b98563')}<path d="M0 0H320V20Q160 30 0 18Z" fill="#cf9d79"/>${rnd(14, i => `<ellipse cx="${(i * 83) % 316}" cy="${30 + (i * 59) % 140}" rx="7" ry="3" fill="#a87553"/>`)}<path d="M0 188Q80 182 160 188T320 186V226H0Z" fill="#7fb6cc"/><path d="M0 188Q80 182 160 188T320 186V192Q240 194 160 193T0 193Z" fill="#cfe8f0"/>
    <ellipse cx="156" cy="118" rx="122" ry="50" fill="#6e452f" opacity=".45"/><path d="M34 106C40 76 92 56 156 56S270 78 276 106C270 136 220 156 156 156S40 136 34 106Z" fill="#3b3437"/><path d="M276 106C270 136 220 156 156 156S40 136 34 106C70 140 230 146 276 106Z" fill="#262123"/><path d="M50 106C58 84 104 68 156 68S252 84 260 106C252 130 208 145 156 145S58 130 50 106Z" fill="#f4e7c6"/><path d="M260 106C252 130 208 145 156 145S58 130 50 106C90 134 220 138 260 106Z" fill="#e4d0a2"/>
    ${line('M104 108C130 90 146 92 166 104S214 118 236 100', '#6b5a4e', 24)}${line('M104 105C130 87 146 89 166 101S214 115 236 97', '#8d7565', 17)}<ellipse cx="116" cy="102" rx="20" ry="17" fill="#8d7565"/><circle cx="84" cy="108" r="18" fill="#6b5a4e"/><circle cx="82" cy="105" r="14" fill="#7d6858"/>${line('M74 107q4 3.500 8 0M88 108q3.500 3 7 0', WHITE, 2)}${line('M136 86L139 109M154 88L149 111M172 95L163 117M190 102L184 124M208 103L208 125M224 98L230 117', '#5a4a40', 2)}${line('M118 86l-3 -7M144 85l2 -7M182 96l4 -7M212 100l1 -8M242 92l9 -5M246 98l9 0', '#5a4a40', 1.8)}
    ${zzz(254, 56)}${tag(119, 30, 'たまごの なか（おおきく した ところ）', null, null, 11.5)}${tag(160, 206, 'なかで からだが できてから やすむ', null, null, 13)}`);

  // ---------- みずぎわの すこし うえ ----------
  add('mw-egg-place', '320 240', 'たまごは みずが たまる いれものの みずぎわの すこし うえに うみつけられる。かわいても たえられる', `${bg(240, '#dcebee')}${cloud(40, 28, .9)}<path d="M0 96H320V170H0Z" fill="#c9a67c"/>${rnd(8, i => `<path d="M${i * 44 + 2} 96V170" stroke="#b08c62" stroke-width="3"/>`)}<path d="M0 90H320V100H0Z" fill="#dcbd94"/><path d="M0 164Q160 156 320 164V240H0Z" fill="#a9cb8d"/>${flower(14, 192)}${flower(150, 196)}
    ${pot(80, 84, 112, 108, 9, 3.6, .5)}
    <circle cx="66" cy="132" r="19" fill="none" stroke="#6b5a48" stroke-width="3"/><path d="M80 119L176 60L190 156L74 149Z" fill="${WHITE}" opacity=".35"/>
    <circle cx="236" cy="102" r="70" fill="#6b5a48"/><circle cx="236" cy="102" r="65" fill="#a87558"/><path d="M173.500 120H298.500A65 65 0 0 1 173.500 120Z" fill="#7fb6cc"/><path d="M173.500 120H298.500L297 126H175Z" fill="#cfe8f0"/>
    ${[[190, 104, -6], [213, 94, 8], [236, 105, -4], [259, 94, 6], [282, 104, -8]].map(([x, y, r]) => leg(x, y, EGG, 1.5, r)).join('')}
    ${tag(236, 58, 'たまご', 236, 101, 13)}${tag(236, 144, 'みず', null, null, 13)}${tag(82, 212, 'みずぎわの すこし うえ', null, null, 12)}${tag(236, 188, 'かわいても へいき', null, null, 12)}`);

  // ---------- さむくても へいき ----------
  add('mw-cold', '320 236', 'ヨーロッパの ヒトスジシマカの やすむ たまごは、マイナス10どの さむさを いきのびた', `${bg(236, '#93adc6')}<path d="M0 0H320V70Q160 90 0 70Z" fill="#a9bfd3"/>${[[24, 32, 8], [70, 20, 6], [128, 40, 6], [206, 24, 8], [302, 30, 6], [22, 92, 6]].map(a => flake(...a)).join('')}
    <path d="M0 148Q80 134 160 146T320 142V236H0Z" fill="#eef3f6"/><path d="M0 184Q100 174 200 184T320 180V236H0Z" fill="#d6e2ea"/>
    ${shadow(120, 174, 88, 8, .16)}<path d="M36 128C44 100 84 86 126 88C170 90 204 108 206 132C204 158 164 172 122 172S38 156 36 128Z" fill="#3b3437"/><path d="M206 132C204 158 164 172 122 172S38 156 36 128C70 156 170 162 206 132Z" fill="#262123"/><path d="M50 116C62 98 92 88 126 88C160 90 184 100 197 114C176 112 168 104 150 108C130 112 122 102 100 108C82 112 70 108 50 116Z" fill="${WHITE}"/>${line('M88 134q7 6 14 0M136 134q7 6 14 0', WHITE, 3.2)}${line('M113 146q6 5 12 0', WHITE, 2.8)}<circle cx="80" cy="145" r="6" fill="#c98790" opacity=".8"/><circle cx="158" cy="145" r="6" fill="#c98790" opacity=".8"/>
    ${zzz(168, 72)}
    <g transform="translate(-26)"><rect x="247" y="46" width="30" height="106" rx="15" fill="${WHITE}"/><circle cx="262" cy="154" r="21" fill="${WHITE}"/><circle cx="262" cy="154" r="14" fill="#5b87b5"/><rect x="257" y="112" width="10" height="40" fill="#5b87b5"/><circle cx="257" cy="149" r="4" fill="#a9c6e2"/>${rnd(7, i => `<path d="M270 ${60 + i * 13}h${i % 2 ? 7 : 5}" stroke="#8a9aa8" stroke-width="2"/>`)}</g>
    ${tag(284, 104, '-10℃', 236, 114, 13)}${tag(160, 198, 'マイナス 10ど でも いきのこった', null, null, 13)}${T(160, 226, '（ヨーロッパの けんきゅう）', 12)}`);

  // ---------- はるに かえる ----------
  const bou = (x, y, s, r) => at(x, y, s, `${line('M0 2C5 9 -4 15 1 24', '#8d7565', 6)}${line('M-3 9h7M-4 14h7M-3 19h7', '#6b5a4e', 1.4)}<circle cy="-2" r="5.500" fill="#6b5a4e"/><circle cx="-2" cy="-2.500" r="1.300" fill="${WHITE}"/><circle cx="2" cy="-2.500" r="1.300" fill="${WHITE}"/>${line('M1 24l-4 5M1 24l5 4', '#6b5a4e', 1.6)}`, r);
  const hx = m => 20 + m * 40;
  add('mw-hatch', '320 260', 'ながさきでは、やすむ たまごは 2がつごろ めを さまし、そとでは 3がつ なかばから 5がつ おわりに かえる', `${bg(260, '#d2dfe9')}<path d="M140 0H320V260H140Z" fill="#d9eadf"/>${sun(296, 24, 11)}${flake(26, 22, 6)}${flake(56, 38, 5)}
    <path d="M0 128Q70 120 140 126V260H0Z" fill="#eef3f6"/><path d="M140 126Q230 118 320 126V260H140Z" fill="#a9cb8d"/>
    <rect x="16" y="72" width="288" height="34" rx="8" fill="${WHITE}"/><rect x="${hx(3.5)}" y="76" width="100" height="26" rx="6" fill="#8fc08a"/><circle cx="120" cy="89" r="15" fill="#f3d684"/>
    ${[12, 1, 2, 3, 4, 5, 6].map((m, i) => `${i ? `<path d="M${hx(i)} 75v28" stroke="#d3cbbb" stroke-width="1.500"/>` : ''}${T(hx(i) + 20, 93, `${m}がつ`, 11.5)}`).join('')}
    ${tag(100, 44, 'めを さます', 118, 74, 12)}${tag(210, 44, 'かえる', 210, 77, 13)}
    ${leg(40, 62, EGG, 1.1)}${leg(60, 60, EGG, 1.1)}
    ${shadow(222, 230, 78, 5)}<path d="M142 130H302L288 230H156Z" fill="#c9764e"/><path d="M280 130H302L288 230H270Z" fill="#a65a38"/><path d="M149 136H295L282 224H162Z" fill="#a87558"/><path d="M151 148H293L282 224H162Z" fill="#7fb6cc"/><path d="M151 148H293L292.400 153H151.600Z" fill="#cfe8f0"/><rect x="138" y="126" width="168" height="10" rx="4" fill="#dd9169"/>
    ${leg(184, 168, EGG, 1.4, 20)}${leg(220, 164, EGG, 1.4, -10)}${leg(258, 168, EGG, 1.4, 12)}${bou(184, 182, 1, 8)}${bou(222, 178, 1, -8)}${bou(262, 182, 1, 6)}
    <path d="M176 172l6 3M213 169l7 1M251 173l6 2" stroke="#f4e7c6" stroke-width="2.600" stroke-linecap="round"/>
    <g class="lb"><rect x="8" y="152" width="124" height="44" rx="14" fill="${WHITE}"/>${T(70, 170, 'みずに つかると', 12)}${T(70, 187, 'ボウフラが でて くる', 11.5)}</g>${T(70, 246, 'ながさきの けんきゅう', 11.5)}`);

  // ---------- ねったいでは やすまない ----------
  const palm = (x, y, s) => at(x, y, s, `<path d="M-5 0C-8 -34 -4 -62 6 -92L12 -90C4 -60 4 -34 6 0Z" fill="#a27a50"/>${line('M-5 -18l10 -2M-5 -36l9 -2M-3 -54l8 -1M1 -70l8 0', '#83603c', 2)}${[[-165, '#3d8260'], [-20, '#3d8260'], [-130, '#4f9a74'], [-60, '#4f9a74'], [170, '#4f9a74'], [12, '#4f9a74']].map(([r, c]) => `<path transform="translate(8 -92) rotate(${r})" d="M0 0C14 -14 36 -12 50 8C34 4 16 8 0 0Z" fill="${c}"/>`).join('')}<circle cx="4" cy="-86" r="5" fill="#8a6449"/><circle cx="13" cy="-85" r="5" fill="#75523a"/>`);
  add('mw-tropics', '320 240', 'ふゆの ある ところでは たまごで やすむが、ねったいや あねったいの ヒトスジシマカは やすまずに いちねんじゅう うごいて いる', `${bg(240, '#a9bfd3')}<rect x="160" width="160" height="240" fill="#fbe2a8"/>${[[20, 48, 6], [50, 66, 5], [138, 60, 6], [100, 54, 5], [26, 96, 5]].map(a => flake(...a)).join('')}
    <path d="M0 132Q80 122 160 130V240H0Z" fill="#eef3f6"/>${line('M130 134V84M130 108L116 92M130 100L144 86M130 118L146 106', '#7d6654', 5)}${pot(68, 122, 82, 68, 6, 3.6)}${zzz(56, 108)}
    ${sun(292, 54, 13)}<path d="M160 124Q240 112 320 122V160H160Z" fill="#6fb3c4"/><path d="M160 146Q230 136 320 146V240H160Z" fill="#7fb56f"/><path d="M160 176Q240 168 320 178V240H160Z" fill="#69a35f"/>
    ${palm(207, 184, .8)}<path d="M296 196C280 186 278 170 282 162C290 168 296 180 296 196C298 176 306 162 316 160C320 172 310 188 296 196Z" fill="#3d8260"/>${mosq(265, 160, .32, BLK, 6)}${line('M302 88q6 5 4 13M308 81q9 8 6 21', '#8a7a52', 2.4)}
    <rect x="158" width="4" height="240" fill="${WHITE}"/>${tag(80, 22, 'ふゆが ある', null, null, 13)}${tag(240, 22, 'ねったい', null, null, 13)}${tag(80, 216, 'たまごで やすむ', null, null, 12)}${tag(240, 216, 'いちねんじゅう うごく', null, null, 12)}`);

  // ---------- オスは あきで おしまい ----------
  const plume = line('M66 114L36 84M60 108l-14 2M60 108l0 -14M52 100l-14 2M52 100l0 -14M72 108L56 70M69 101l-13 -3M69 101l5 -12M64 90l-12 -3M64 90l5 -11', '#9c7a58', 3.6);
  const maple = (x, y, s, c, r = 0) => at(x, y, s, `<path d="M0 -9L2.500 -4L8 -5L5 0L7 5L1.500 4L0 9L-1.500 4L-7 5L-5 0L-8 -5L-2.500 -4Z" fill="${c}"/>`, r);
  add('mw-autumn-mate', '320 240', 'あきに こうびを すませると オスは しんで しまう。ふゆを こすのは メスだけ', `${bg(240, '#f6ddb0')}<rect x="172" width="148" height="240" fill="#8ea3bf"/><path d="M0 134Q86 122 172 132V240H0Z" fill="#cfa564"/><path d="M0 178Q86 168 172 176V240H0Z" fill="#b98a4c"/>
    <path d="M0 0H70C60 26 34 44 0 46Z" fill="#d98236"/><path d="M0 0H40C36 16 18 28 0 30Z" fill="#e8a052"/>${[[136, 44, 1, '#c9634e', 20], [150, 60, .9, '#d98236', -30], [20, 72, .9, '#c9634e', 40], [26, 200, 1.1, '#c9634e', 0], [96, 188, .9, '#c9634e', 60], [60, 206, .9, '#e0a03c', -20]].map(a => maple(...a)).join('')}
    ${mosq(58, 126, .34, BRN)}${mosq(104, 176, .3, BRN, 0, 1, '', plume)}
    ${[[190, 40, 6], [302, 44, 7], [280, 24, 5]].map(a => flake(...a)).join('')}<path d="M172 172Q250 160 320 170V240H172Z" fill="#eef3f6"/>${cave(248, 188, 122, 132)}${mosq(246, 170, .34, BRN)}
    <rect x="170" width="4" height="240" fill="${WHITE}"/><circle cx="172" cy="104" r="14" fill="${WHITE}"/>${next(169, 104)}
    ${tag(98, 18, 'あき', null, null, 13)}${tag(246, 22, 'ふゆ', null, null, 13)}${tag(30, 146, 'メス', 50, 98, 12)}${tag(146, 196, 'オス', 119, 160, 12)}${tag(86, 220, 'オスは あきで おしまい', null, null, 12)}${tag(248, 212, 'メスだけ', null, null, 13)}`);

  // ---------- あぶらを ためる ----------
  add('mw-fat', '320 246', 'やすむ メスは ちを すいに いかず、はなの みつなどを すって からだに あぶらを ためる', `${bg(246, '#dce8df')}<circle cx="140" cy="90" r="92" fill="#e9f0e2"/><path d="M0 178Q90 166 180 176T320 170V246H0Z" fill="#c6b36c"/><path d="M0 206Q90 198 180 204T320 200V246H0Z" fill="#e0c98a"/>
    ${line('M62 212C66 186 58 170 62 146', '#5f9f57', 6)}<path d="M62 196C46 194 36 182 34 172C50 172 60 182 62 196Z" fill="#6bab78"/><path d="M63 186C78 184 86 174 88 164C74 164 64 172 63 186Z" fill="#569562"/>
    ${rnd(9, i => `<path transform="translate(62 136) rotate(${i * 40})" d="M0 0C-12 -12 -9 -32 0 -34C9 -32 12 -12 0 0Z" fill="${i % 2 ? '#e3a9c0' : '#eebfd0'}"/>`)}<circle cx="62" cy="136" r="11" fill="#e5b844"/><circle cx="59" cy="133" r="6" fill="#f3d684"/>
    ${mosq(151, 157, .74, BRN, 0, 1, `<path d="M148 104C186 88 232 116 246 160C252 186 226 196 200 182C172 172 152 156 142 134Z" fill="#a5764a"/><path d="M160 112C188 100 222 122 234 156C238 176 222 182 202 172C178 162 160 146 156 130Z" fill="#f3d060"/><path d="M234 156C238 176 222 182 202 172C178 162 160 146 156 130C178 150 214 164 234 156Z" fill="#dcae3c"/>${line('M176 116Q188 104 204 116', '#fbeeb8', 6)}`)}
    <circle cx="272" cy="118" r="27" fill="${WHITE}"/><path d="M272 96C280 107 287 115 287 123A15 15 0 0 1 257 123C257 115 264 107 272 96Z" fill="#c4473f"/><path d="M264 122q0 7 6 9" stroke="#e79a90" stroke-width="3.400" fill="none" stroke-linecap="round"/>${mark(294, 98, 0)}
    ${tag(258, 22, 'おなかに あぶら', 197, 107, 13)}${tag(44, 46, 'はなの みつ', 56, 126, 12)}${tag(262, 160, 'ちは すわない', null, null, 12)}${T(160, 231, 'あぶらを ためないと ふゆを こせない', 13)}`);

  // ---------- かくれる ところ ----------
  const wind = (x, y, f = 1) => at(x, y, 1, line('M0 0H26C36 0 36 -12 27 -12C22 -12 20 -7 24 -5M-6 7H20', WHITE, 3), 0, f);
  add('mw-hide', '320 246', 'ふゆを こす アカイエカの メスは、えんのしたや ほらあな、たてものの なかなど、かぜの あたらない ところで じっと して いる', `${bg(246, '#a3b6cc')}${[[14, 84, 5], [172, 28, 6], [200, 62, 5], [304, 40, 6]].map(a => flake(...a)).join('')}<path d="M0 178Q160 166 320 178V246H0Z" fill="#eef3f6"/><path d="M0 202Q160 194 320 202V246H0Z" fill="#dbe5ec"/>
    <path d="M24 60H148V134H24Z" fill="#f1e2c6"/><path d="M130 60H148V134H130Z" fill="#dcc8a4"/><path d="M8 66L86 20L164 66Z" fill="#6f7f8c"/><path d="M86 20L164 66H148L86 28Z" fill="#5b6a77"/><path d="M27 52C40 40 66 24 80 16Q86 13 92 16C106 24 132 40 145 52Q134 56 126 48Q116 54 106 45Q96 52 86 43Q76 52 66 45Q56 54 46 48Q38 56 27 52Z" fill="${WHITE}"/>
    <rect x="38" y="78" width="70" height="52" fill="#8a6449"/><rect x="42" y="82" width="30" height="48" fill="#fbf1d2"/><rect x="74" y="82" width="30" height="48" fill="#fbf1d2"/><path d="M57 82V130M89 82V130M42 98H72M74 98H104M42 114H72M74 114H104" stroke="#c9a27c" stroke-width="1.600"/>
    <rect x="16" y="130" width="140" height="10" rx="2" fill="#b98a5c"/><path d="M16 136H156V140H16Z" fill="#94683f"/><rect x="22" y="140" width="128" height="50" fill="#4c423d"/><path d="M22 140H32V190H22ZM80 140H90V190H80ZM140 140H150V190H140Z" fill="#94683f"/><path d="M18 188H36V194H18ZM76 188H94V194H76ZM136 188H154V194H136Z" fill="#a9adb2"/>
    ${tiny(58, 166, .85)}${tiny(118, 166, .85)}
    ${cave(248, 192, 128, 138)}${tiny(236, 128, .85)}${tiny(266, 146, .85)}${tiny(232, 170, .85)}
    ${wind(158, 122)}${wind(158, 98)}
    ${tag(86, 214, 'えんのした', null, null, 13)}${tag(248, 214, 'ほらあな', null, null, 13)}${T(160, 238, 'かぜの あたらない ところ', 12)}`);

  // ---------- さむさに たえる ひかず ----------
  const days = (x, y, n, a, b) => { const c = 11.4; let s = ''; for (let i = 0; i < n; i++) s += `M${f1(x + (i % 21) * c)} ${f1(y + Math.floor(i / 21) * 14)}h9.4v11.4h-9.4z`; return `<path d="${s}" fill="${a}"/><path d="${s.replace(/v11.4/g, 'v3')}" fill="${b}"/>`; };
  add('mw-survive', '320 250', '5どくらいの さむさで はんぶんが いきのこる ひかず。アカイエカは 82にち、コガタアカイエカは やく 21にち', `${bg(250, '#c3d7e3')}<path d="M0 0H320V34H0Z" fill="#9db9cb"/>
    <rect x="10" y="42" width="300" height="104" rx="10" fill="#e9f1f5"/><rect x="10" y="154" width="300" height="60" rx="10" fill="#e9f1f5"/>
    ${T(160, 23, '5℃くらいで はんぶんが いきのこる ひかず', 12)}
    ${days(62, 80, 82, '#a5764a', '#7d5533')}${days(62, 188, 21, '#cda06c', '#a87a48')}
    ${tiny(38, 104, .84)}${tiny(38, 192, .62, ['#b98a5a', '#7d5533'])}
    ${T(62, 66, 'アカイエカ', 13, '', 'start')}${T(300, 68, '82にち', 19, '#8a4f24', 'end', 700)}${T(62, 178, 'コガタアカイエカ', 13, '', 'start')}${T(300, 178, 'やく 21にち', 16, '#8a4f24', 'end', 700)}
    <rect x="62" y="225" width="9.400" height="11.400" fill="#a5764a"/><rect x="62" y="225" width="9.400" height="3" fill="#7d5533"/>${T(78, 235.500, '1つが 1にち', 12, '', 'start')}`);

  // ---------- はるに でて くる ----------
  add('mw-spring-out', '320 246', 'はるに なると、ふゆを こした メスは かくればしょから いっせいに でて くる。ふゆ ねむる、はやい はるに うごきだす、はるに こどもたち、の じゅん', `${bg(246, '#a9bfd3')}<path d="M112 0H320V246H112Z" fill="#d5e6e6"/><path d="M216 0H320V246H216Z" fill="#cfe9ee"/>${sun(296, 26, 12)}${flake(18, 34, 6)}${flake(94, 28, 5)}
    <path d="M0 156Q60 148 112 154V246H0Z" fill="#eef3f6"/><path d="M112 154Q166 146 216 152V246H112Z" fill="#c3cf9a"/><path d="M216 152Q270 146 320 152V246H216Z" fill="#9cc77f"/>
    ${flower(136, 188, .9)}${flower(196, 184, .9)}${flower(232, 176, 1, '#eebfd0')}${flower(262, 190)}${flower(306, 180, 1, '#eebfd0')}${tree(284, 164, 1.3, '#e6b0bf')}
    ${cave(62, 184, 112, 126)}${tiny(54, 160, 1)}${zzz(62, 132)}
    ${line('M92 128Q112 104 128 96M96 146Q118 134 134 136', WHITE, 2.4, ' stroke-dasharray="2 6"')}
    ${tiny(150, 74, 1.05, BRN, 0, -1)}${tiny(190, 104, 1.05, BRN, 0, -1)}${tiny(152, 132, 1.05, BRN, 0, -1)}
    ${tiny(240, 74, .62, BRN, 0, -1)}${tiny(272, 62, .62, BRN, 0, -1)}${tiny(246, 108, .62, BRN, 0, -1)}${tiny(300, 88, .62, BRN, 0, -1)}
    <path d="M0 200H320V246H0Z" fill="#e8d5ac"/>${next(109, 223)}${next(213, 223)}
    ${T(54, 219, 'ふゆ', 13, '', 'middle', 700)}${T(54, 236, 'ねむる', 12)}${T(164, 219, 'はやい はる', 13, '', 'middle', 700)}${T(164, 236, 'うごきだす', 12)}${T(270, 219, 'はる', 13, '', 'middle', 700)}${T(270, 236, 'こどもたち', 12)}`);
})();
