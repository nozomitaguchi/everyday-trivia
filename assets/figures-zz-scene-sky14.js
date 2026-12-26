// 場面の図：うみの あおの けんきゅう（sblue-*）と、かげ（shadow-*）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const f = n => +n.toFixed(1), SH = '#3f4858';
  const grad = (id, a, b, x = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x}" y2="${1 - x}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const sky = (id, h, a = '#8fc4dd', b = '#e6f2f2') => `<defs>${grad(id, a, b)}</defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const waves = (l, c = '#fff', o = 0.45) => `<path d="${l.map(([x, y, w = 14]) => `M${x} ${y}q${w / 2} -4 ${w} 0t${w} 0`).join('')}" stroke="${c}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="${o}"/>`;
  const line = (d, c = '#f2cf6b', w = 2.4, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" ${x}/>`;
  const cap = (x, y, s, z = 13) => tag(x, y, s, null, null, z);

  // ===== うみの あお =====
  const RAMAN = { skin: '#c08a62', hair: '#2f2a28', top: '#6b6258', bottom: '#4a4640' };

  add('sblue-raman-ship', '320 224', '1921ねん9がつ、ラマンは イギリスから インドの ボンベイへ かえる ふね ナルクンダごうで、ちちゅうかいの こい あおを ながめ、ポケットの ぶんこうきと プリズムで みずを しらべた', `
    ${sky('sblue-raman-ship-s', 84)}${cloud(196, 26, 0.8)}
    <path d="M190 84Q214 66 238 74T284 66Q304 66 320 76V84Z" fill="#a9bfae"/>
    <defs>${grad('sblue-raman-ship-w', '#2f6ca6', '#1d4b80')}</defs><rect y="82" width="320" height="100" fill="url(#sblue-raman-ship-w)"/>
    ${waves([[212, 98, 10], [268, 104, 10], [204, 122], [262, 134], [214, 148, 16], [284, 90, 8]])}
    <path d="M0 30H98V190H0Z" fill="#efe6d4"/><path d="M90 30H98V190H90Z" fill="#cfc2aa"/><path d="M0 24H108V34H0Z" fill="#b98a5c"/><path d="M0 34H98V40H0Z" fill="#d5c8b0"/>
    <circle cx="26" cy="116" r="15" fill="#c79a5a"/><circle cx="26" cy="116" r="11" fill="#3f6f96"/><path d="M17 113A10 10 0 0 1 29 106" stroke="#a9cbe0" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="68" cy="116" r="12" fill="none" stroke="#fffdf8" stroke-width="7"/><circle cx="68" cy="116" r="12" fill="none" stroke="#c9634e" stroke-width="7" stroke-dasharray="9.4 9.4"/>
    <path d="M0 178H320V224H0Z" fill="#c69a68"/><path d="M0 178H320V182H0Z" fill="#dcb688"/><path d="M0 194H320M0 209H320" stroke="#a97f52" stroke-width="1.4"/>
    ${line('M98 128H320M98 150H320', '#fffdf8', 3)}${line('M112 124V180M214 124V180M298 124V180', '#e9e4d8', 4.5)}${line('M98 122H320', '#a8703e', 6)}
    ${shadow(158, 206, 34, 5, 0.2)}
    ${person(158, 206, 2.7, { ...RAMAN, arm: '<path d="M-5.500 -21L-11 -15L-14 -22" stroke="#6b6258" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M5.500 -21L11 -16L15 -22" stroke="#5b534a" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
    <path d="M150.500 143L158 152L165.500 143L163 141H153Z" fill="#fffdf8"/><path d="M156.500 149h3l1.500 15l-3 3l-3 -3z" fill="#8a3f38"/>
    <g transform="translate(119 140) rotate(-20)"><rect x="-6" y="-24" width="12" height="28" rx="2.500" fill="#c79a3c"/><rect x="-6" y="-24" width="4.500" height="28" rx="2" fill="#e8c670"/><rect x="-7.500" y="-27" width="15" height="6" rx="2" fill="#8c6a2a"/></g><circle cx="120" cy="145" r="5" fill="#c08a62"/>
    <path d="M200 120L212 141H188Z" fill="#cfe9f2"/><path d="M200 120L212 141L217 135L205 116Z" fill="#8fbfd6"/><circle cx="199" cy="146" r="5" fill="#c08a62"/>
    ${cap(54, 14, '1921ねん')}${tag(58, 66, 'ナルクンダごう', 84, 90)}${tag(264, 48, 'ちちゅうかい', 262, 116)}${tag(48, 204, 'ぶんこうき', 116, 133)}${tag(260, 204, 'プリズム', 204, 134)}`);

  add('sblue-nicol', '320 236', 'ニコルプリズムを とおして みずめんを みると、むきの あわせかたで そらの うつりこみを けせる。うつりこみを けすと、みずの なかから でて くる ひかりが みえる', `
    ${sky('sblue-nicol-s', 152, '#b9d9e6', '#eef5f3')}${cloud(60, 28, 0.9)}${cloud(150, 20, 0.6)}
    <defs>${grad('sblue-nicol-w', '#4f8dbd', '#1f5188')}</defs><rect y="150" width="320" height="86" fill="url(#sblue-nicol-w)"/><path d="M0 148H320V153H0Z" fill="#a9d0e0"/>
    <path d="M226 128H320V212H250Q232 190 226 128Z" fill="#4c545a"/><path d="M226 128H320V138H227Z" fill="#c9634e"/><path d="M222 122H320V130H222Z" fill="#c69a68"/><path d="M248 200Q240 186 236 168H320V212H254Z" fill="#8a4b40" opacity=".7"/>
    ${line('M10 101L108 149', WHITE, 7)}${line('M108 149L178 115', WHITE, 6)}${line('M10 101L108 149L178 115', '#8fa9b8', 2)}
    ${line('M84 214L116 151L262 80', '#17457c', 6)}${line('M84 214L116 151L262 80', '#6fc0ee', 3)}
    ${line('M302 122V96M238 122V96M232 96H320', WHITE, 3)}
    ${person(272, 124, 1.75, { ...RAMAN, arm: '<path d="M-5.500 -21L-22 -16" stroke="#6b6258" stroke-width="3.600" stroke-linecap="round"/><path d="M6 -21.500L8.600 -13.500" stroke="#5b534a" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#c08a62"/>' })}
    <g transform="translate(206 107) rotate(-26)"><path d="M-18 -15H12L20 15H-10Z" fill="#8a7fc0" opacity=".8"/><path d="M-18 -15L20 15H-10Z" fill="#c9c2ee" opacity=".8"/><path d="M-18 -15L20 15" stroke="#fff" stroke-width="2"/></g><circle cx="229" cy="98" r="4.500" fill="#c08a62"/><circle cx="222" cy="101" r="4.500" fill="#c08a62"/>
    <path d="M173 110l10 10M183 110l-10 10" stroke="#fffdf8" stroke-width="7" stroke-linecap="round"/><path d="M173 110l10 10M183 110l-10 10" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/>
    ${tag(70, 74, 'そらの うつりこみ', 60, 125)}${tag(184, 62, 'ニコルプリズム', 203, 100)}${tag(132, 218, 'みずの なかから くる ひかり', 95, 192)}`);

  add('sblue-nobel', '320 250', '1928ねん2がつ、ラマンは ものの なかで ひかりが ちらばる とき、いろが すこし かわる ことを みつけた。1930ねんに ノーベルぶつりがくしょう。インドでは 2がつ28にちが こくみん かがくの ひ', `
    ${bg(250, '#4b5c6e')}<path d="M0 0H320V60Q160 90 0 60Z" fill="#54677a"/>
    <rect y="150" width="320" height="16" fill="#b98a5c"/><rect y="150" width="320" height="4" fill="#d8ae7e"/><rect y="166" width="320" height="84" fill="#8c6544"/><path d="M0 166H320V171H0Z" fill="#74523a"/>
    <rect x="12" y="84" width="48" height="36" rx="4" fill="#7d8b93"/><rect x="12" y="84" width="48" height="10" rx="4" fill="#a9b5ba"/><path d="M60 94H70V110H60Z" fill="#c79a3c"/><path d="M26 120H46V150H26Z" fill="#5f6c74"/>
    <path d="M70 97.500H140V106.500H70Z" fill="#7be0a4" opacity=".35"/>${line('M70 102H290', '#7be0a4', 5)}
    ${line('M160 99L284 60', '#f2d25e', 4)}${line('M160 105L284 138', '#7cc0f2', 4)}
    <path d="M150 62H170V78Q190 86 190 110Q190 150 160 150T130 110Q130 86 150 78Z" fill="#dff1f6" opacity=".4"/><path d="M131 104H189Q194 148 160 148T131 104Z" fill="#a8d8d2" opacity=".55"/><rect x="146" y="56" width="28" height="9" rx="3" fill="#c79a6a"/><path d="M138 100Q139 90 147 85" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    ${line('M134 102H186', '#7be0a4', 5)}<circle cx="160" cy="102" r="5" fill="#fffdf8"/>
    <path d="M284 48H304V148H284Z" fill="#f3ead6"/><path d="M284 48H288V148H284Z" fill="#cbbd9f"/><circle cx="292" cy="58" r="5" fill="#f2d25e"/><circle cx="292" cy="102" r="6" fill="#4fbf80"/><circle cx="292" cy="139" r="5" fill="#5aa6e0"/>
    <g transform="translate(-16 0)"><path d="M36 184L46 206L56 184Z" fill="#6a98bd"/><path d="M42 184H50L46 196Z" fill="#fffdf8"/><circle cx="46" cy="218" r="17" fill="#c79632"/><circle cx="46" cy="217" r="15" fill="#ecc75a"/><circle cx="46" cy="214" r="5" fill="#c79632"/><path d="M37 227Q46 215 55 227Z" fill="#c79632"/></g>
    <g transform="translate(8 0)"><rect x="236" y="180" width="72" height="54" rx="4" fill="#fffdf8"/><path d="M236 184Q236 180 240 180H304Q308 180 308 184V195H236Z" fill="#c9634e"/>${T(272, 192, '2がつ', 11.5, '#fff')}${T(272, 221, '28にち', 17, INK, 'middle', 700)}</g>
    ${tag(68, 62, 'ひとつの いろ', 100, 102)}${tag(160, 168, 'えき', 160, 134)}${tag(226, 30, 'すこし ちがう いろも', 240, 73.5)}
    ${cap(145, 194, '1928ねん ラマン こうか', 12)}${cap(145, 222, '1930ねん ノーベルしょう', 12)}`);

  {
    const plk = (x, y) => `<g transform="translate(${x} ${y})"><circle r="5" fill="#2e8a63"/><circle cx="-1.500" cy="-1.500" r="2.400" fill="#8fd08f"/></g>`;
    const pl = [[18, 104], [40, 96], [66, 106], [90, 98], [28, 124], [54, 122], [80, 126], [16, 144], [42, 142], [68, 146], [92, 142]];
    const mud = [[124, 108], [140, 98], [158, 110], [176, 100], [196, 108], [130, 126], [150, 124], [168, 130], [188, 124], [122, 146], [142, 142], [162, 148], [182, 144], [200, 140]];
    add('sblue-colors', '320 226', 'しょくぶつ プランクトンが おおいと みどり、かわが はこんだ どろが おおいと ちゃいろ、あさくて すきとおって しろい すなの そこだと あかるい みずいろに みえる', `
      ${sky('sblue-colors-s', 90)}${cloud(48, 26, 0.8)}${cloud(268, 24, 0.7)}<defs>${grad('sblue-colors-g', '#7fbf92', '#3c8a68')}${grad('sblue-colors-b', '#c9a56c', '#94703f')}${grad('sblue-colors-t', '#8fe0dc', '#5cc6cf')}</defs>
      <path d="M0 82Q22 66 48 74T104 82Z" fill="#8fb59b"/>
      <path d="M107 84L107 60Q134 34 160 46T213 58V84Z" fill="#86b27a"/><path d="M107 70Q134 50 160 58T213 68V84H107Z" fill="#6f9f68"/>${tree(124, 66, 0.6)}${tree(198, 66, 0.6)}
      <path d="M156 46Q170 54 154 62T150 84H178Q172 72 170 64T162 46Z" fill="#c9a56c"/>
      <path d="M276 82Q292 70 320 72V82Z" fill="#f1e7cc"/><path d="M304 76Q302 60 306 48" stroke="#9a7450" stroke-width="4" fill="none"/><path d="M306 48Q294 40 286 50Q296 48 306 50Q298 52 296 62Q304 56 307 50Q314 52 318 60Q318 48 306 48Q312 40 320 42Q312 36 306 48Z" fill="#5f9f7f"/>
      <rect y="82" width="107" height="144" fill="url(#sblue-colors-g)"/><rect x="107" y="82" width="106" height="144" fill="url(#sblue-colors-b)"/><rect x="213" y="82" width="107" height="144" fill="url(#sblue-colors-t)"/>
      <path d="M0 82H320V85H0Z" fill="#fff" opacity=".45"/>
      ${pl.map(p => plk(...p)).join('')}${mud.map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${3 + i % 3}" ry="${2.4 + i % 2}" fill="${i % 2 ? '#6e4f2b' : '#7f5d35'}"/>`).join('')}
      <path d="M213 146Q240 136 266 144T320 140V226H213Z" fill="#fbf4e0"/><path d="M213 160Q250 150 320 156V226H213Z" fill="#f0e4c6"/>
      ${line('M238 88L258 142L278 88', WHITE, 3, 'opacity=".9"')}<path d="M279 86l-7 5l7 4z" fill="#fff"/><path d="M296 144l3 -6l3 6l-3 2z" fill="#e9a58e"/>
      <path d="M107 82V226M213 82V226" stroke="#fffdf8" stroke-width="3"/>
      ${cap(53, 176, 'みどり', 14)}${cap(160, 176, 'ちゃいろ', 14)}${cap(266, 176, 'みずいろ', 14)}
      ${tag(53, 206, 'プランクトン')}${tag(160, 206, 'どろ')}${tag(266, 206, 'しろい すな')}`);
  }

  add('sblue-secchi', '320 260', 'ちょっけい 30センチの しろい えんばんを しずかに しずめ、みえなく なる ふかさと、ひきあげて みえはじめる ふかさを はかって へいきんする', `
    ${sky('sblue-secchi-s', 72)}${cloud(230, 26, 0.9)}<defs>${grad('sblue-secchi-w', '#7fc0d8', '#1f5a88')}</defs><rect y="70" width="320" height="190" fill="url(#sblue-secchi-w)"/><path d="M0 69H320V73H0Z" fill="#d3ecf2"/>
    ${person(54, 74, 1.15, { top: '#e09d62', bottom: '#4f6f8c' })}${person(92, 74, 1.15, { top: '#5f9f7f', hair: '#3f3a36', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21L18 -20" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="20" cy="-20" r="2" fill="#f3cfae"/>' })}
    <path d="M14 56H132Q126 84 106 86H34Q18 82 14 56Z" fill="#c9634e"/><path d="M14 56H132L131 62H15Z" fill="#fffdf8"/><path d="M20 72H128Q122 85 106 86H34Q24 83 20 72Z" fill="#a84c3c"/>
    ${line('M115 51L140 49V206', '#fffdf8', 1.8)}${[86, 106, 126, 146, 166].map(y => `<path d="M136 ${y}h8" stroke="#c9634e" stroke-width="2.4"/>`).join('')}
    <ellipse cx="140" cy="126" rx="20" ry="6.500" fill="#c7dde2"/><ellipse cx="140" cy="123" rx="20" ry="6.500" fill="#fffdf8"/><circle cx="140" cy="122" r="2" fill="#8fa3ad"/>
    <ellipse cx="140" cy="182" rx="20" ry="6.500" fill="#a9cbdc" opacity=".55"/><ellipse cx="140" cy="206" rx="20" ry="6.500" fill="#a9cbdc" opacity=".22"/>
    <path d="M40 182H304M40 206H304" stroke="#fffdf8" stroke-width="1.6" stroke-dasharray="4 4" opacity=".8"/>
    ${arrow(82, 200, 180, 46, '#f2cf6b', 8)}${arrow(100, 150, 0, 44, '#f0a08c', 8)}
    ${tag(238, 100, 'しろい えんばん', 151, 123)}${cap(238, 124, '30センチ', 12)}
    ${cap(236, 170, 'みえはじめる ふかさ', 12)}${cap(236, 220, 'みえなく なる ふかさ', 12)}
    ${T(82, 222, 'しずめる', 12, '#fff')}${T(100, 142, 'あげる', 12, '#123c5e')}
    ${T(160, 250, 'なんども はかって へいきんする', 13, '#fff')}`);

  add('sblue-secchi-history', '320 230', '1865ねん4がつ、イタリアの てんもんがくしゃ セッキが、きょうこうの じょうきせんで、うみの すきとおりかたと いろを はかった', `
    ${sky('sblue-secchi-history-s', 142, '#a9d0dc', '#f6ecd6')}<path d="M0 140Q30 118 64 128T130 140Z" fill="#b8c4ae"/><path d="M222 140Q262 122 320 126V140Z" fill="#c4c9b0"/>
    <defs>${grad('sblue-secchi-history-w', '#4f97bf', '#245f92')}</defs><rect y="138" width="320" height="92" fill="url(#sblue-secchi-history-w)"/>
    <path d="M148 34Q168 20 186 28T222 16Q230 26 216 34T180 40Q164 48 148 34Z" fill="#8c9296" opacity=".6"/>
    ${line('M86 112V18M226 112V24', '#8a6449', 4)}${line('M86 20L28 112M86 20L142 112M226 26L278 108M226 26L176 112', '#9a8a74', 1)}<path d="M58 32H114L110 44H62ZM200 38H252L248 50H204Z" fill="#fbf4e0"/><path d="M62 44H110L108 40H60ZM204 50H248L250 46H202Z" fill="#dccfae"/>
    <path d="M146 112V44H166V112Z" fill="#3f454a"/><path d="M146 44H152V112H146Z" fill="#6b7479"/><path d="M144 42H168V50H144Z" fill="#c9634e"/>
    <path d="M22 108H286L268 150H50Q32 140 22 108Z" fill="#4a4038"/><path d="M22 108H286L283 116H25Z" fill="#c79a5a"/><path d="M36 134H275L268 150H50Q42 146 36 134Z" fill="#7a3d34"/>
    <circle cx="156" cy="132" r="25" fill="#e5d6b4"/><circle cx="156" cy="132" r="19" fill="#4a4038"/><path d="M156 113V151M137 132H175M142.500 118.500L169.500 145.500M169.500 118.500L142.500 145.500" stroke="#c9634e" stroke-width="4"/><circle cx="156" cy="132" r="4" fill="#e5d6b4"/><path d="M128 146H186V158H128Z" fill="#4289b4"/>${waves([[122, 148, 10], [168, 148, 10]], '#fff', 0.8)}
    ${person(250, 111, 1.35, { hair: '#7a6a58', top: '#34343c', bottom: '#34343c', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21L19 -21" stroke="#34343c" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="21" cy="-21" r="2" fill="#f3cfae"/>' })}<path d="M241 78H259L262 109H238Z" fill="#34343c"/><path d="M246 78H254L250 84Z" fill="#fffdf8"/>
    ${person(204, 110, 1.15, { top: '#4f6f8c', bottom: '#e6e0d0', hair: '#3f3a36' })}
    ${line('M279 82L296 80V186', '#f1ead8', 1.8)}<path d="M50 150H268L262 156H56Z" fill="#1f5684" opacity=".5"/>
    <ellipse cx="296" cy="190" rx="16" ry="5.500" fill="#a9cbdc"/><ellipse cx="296" cy="187.500" rx="16" ry="5.500" fill="#fffdf8"/>
    ${waves([[14, 168], [90, 176], [186, 172], [40, 200, 18], [240, 208], [150, 204]])}
    ${tag(284, 40, 'セッキ', 252, 66)}${tag(204, 206, 'しろい えんばん', 282, 188)}${cap(74, 210, '1865ねん 4がつ')}`);

  add('sblue-look', '320 240', 'みてみよう。うみの しゃしんで、あさい ところと おきの ふかい ところの いろを くらべる。うみの ちかくでは みずぎわに ちかづかず、みるだけ', `
    ${bg(240, '#f3e2c8')}<rect y="196" width="320" height="44" fill="#d2ab7c"/><rect y="192" width="320" height="5" fill="${WHITE}"/>
    <path d="M22 26H224V170H22Z" fill="#b58c62" opacity=".35"/><rect x="16" y="18" width="204" height="146" rx="4" fill="#a8764a"/><path d="M16 22Q16 18 20 18H216Q220 18 220 22L212 26H24Z" fill="#c99565"/><rect x="24" y="26" width="188" height="130" fill="#cfe6ee"/>
    ${cloud(66, 42, 0.7)}<path d="M24 62H212V156H24Z" fill="#23598f"/><path d="M24 84Q80 76 130 88T212 82V156H24Z" fill="#3f87b5"/><path d="M24 104Q80 94 130 108T212 102V156H24Z" fill="#74cbd0"/><path d="M24 128Q80 118 130 132T212 126V156H24Z" fill="#fff"/><path d="M24 132Q80 122 130 136T212 130V156H24Z" fill="#f0e2be"/>
    <path d="M150 66l9 -14v14zM161 66v-10l6 10z" fill="#fffdf8"/><path d="M146 67h24l-4 5h-16z" fill="#c9634e"/>
    ${waves([[40, 74, 9], [96, 72, 9], [176, 78, 8], [60, 112, 9], [156, 116, 9]])}
    ${shadow(270, 218, 30, 5)}${person(270, 218, 2.3, { top: '#cf5a48', bottom: '#4a7199', arm: '<path d="M-5.500 -21L-15 -26" stroke="#cf5a48" stroke-width="3.600" stroke-linecap="round"/><circle cx="-17" cy="-27" r="2" fill="#f3cfae"/><path d="M6 -21.500L8.600 -13.500" stroke="#b0483a" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    ${tag(66, 88, 'おき', 106, 76)}${tag(150, 142, 'あさい', 112, 116)}
    ${cap(114, 182, 'どっちが こい あおかな？')}${cap(112, 220, 'みずぎわには ちかづかない', 12)}`);

  add('sblue-look-snow', '320 220', 'みてみよう。ゆきの ひ、つもった ゆきに あいた ふかい あなの なかが、ふちより あおっぽく みえるか くらべる', `
    ${sky('sblue-look-snow-s', 100, '#b4c8d6', '#e6eef1')}
    ${[[22, 84, 1], [62, 78, 0.8], [292, 84, 1.1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 8V-4H3V8Z" fill="#7d6350"/><path d="M0 -58L20 -4H-20Z" fill="#6c9486"/><path d="M0 -58L10 -30Q4 -34 0 -28T-10 -30ZM-14 -20Q-8 -26 -2 -18T14 -20L20 -4Q8 -10 0 -4T-20 -4Z" fill="#f6fafb"/></g>`).join('')}
    <path d="M0 84Q70 66 150 78T320 78V220H0Z" fill="#dfe9ee"/><path d="M0 106Q90 84 190 100T320 96V220H0Z" fill="#f1f6f8"/>
    <defs><radialGradient id="sblue-look-snow-h" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#3f86bd"/><stop offset=".55" stop-color="#6facd2"/><stop offset="1" stop-color="#bcdcec"/></radialGradient></defs>
    <path d="M56 138Q58 112 112 112T168 138Q166 172 112 172T56 138Z" fill="#fff"/><path d="M66 140Q68 121 112 121T158 140Q156 164 112 164T66 140Z" fill="url(#sblue-look-snow-h)"/><path d="M66 140Q68 121 112 121T158 140Q150 130 112 130T66 140Z" fill="#d8eaf3"/>
    ${[[40, 60], [90, 30], [140, 52], [200, 24], [262, 44], [180, 62], [16, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.200" fill="#fff"/>`).join('')}
    ${shadow(226, 178, 26, 5, 0.12)}${person(226, 178, 2.1, { top: '#cf5a48', bottom: '#4a7199', arm: '<path d="M-5.500 -21L-13 -15" stroke="#cf5a48" stroke-width="4.200" stroke-linecap="round"/><circle cx="-14.500" cy="-14" r="2.600" fill="#e5b844"/><path d="M6 -21.500L9 -13.500" stroke="#b0483a" stroke-width="4.200" stroke-linecap="round"/><circle cx="9.400" cy="-12" r="2.600" fill="#e5b844"/>' })}
    <path d="M207 105Q206 88 226 87T245 105Q226 98 207 105Z" fill="#5f9f7f"/><path d="M206 102Q226 95 246 102V108Q226 101 206 108Z" fill="#f3ead6"/><circle cx="226" cy="86" r="5" fill="#f3ead6"/><path d="M212 126Q226 132 240 126V132Q226 139 212 132Z" fill="#e5b844"/>
    ${tag(40, 184, 'ふち', 65, 154)}${cap(226, 202, 'あなの なかは あおいかな？', 12)}`);

  // ===== かげ =====
  const KID = { top: '#cf5a48', bottom: '#4a7199' };
  // かげの かたち。person と おなじ りんかく
  const SIL = `<path d="M-5.600 -14H5.600L5 0H.8L0 -10L-.8 0H-5Z"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${SH}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L-8.800 -12.500M6 -21.500L8.800 -12.500" stroke="${SH}" stroke-width="3.800" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500H-7L-7.200 -20Q-7 -23.500 -5 -24Z"/><path d="M-8.800 -31C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.800 -31A8.700 8.700 0 0 1 -8.800 -31Z"/>`;
  // (x,y) あしもと、(tx,ty) あたまの さきが おちる ところ、w はばの むき
  const cast = (x, y, tx, ty, w = [0.35, 0.5], o = 0.42, m = '') => `<g fill="${SH}" opacity="${o}" ${m} transform="matrix(${w[0]} ${w[1]} ${f(-(tx - x) / 0.41) / 100} ${f(-(ty - y) / 0.41) / 100} ${x} ${y})">${SIL}</g>`;
  const grass = (y, a = '#a5cf90', b = '#8cbf78') => `<path d="M0 ${y}Q90 ${y - 12} 180 ${y - 3}T320 ${y - 5}V260H0Z" fill="${a}"/><path d="M0 ${y + 16}Q120 ${y + 6} 320 ${y + 13}V260H0Z" fill="${b}"/>`;

  {
    let rays = '';
    for (let i = 0; i < 16; i++) { const a = i * 22.5 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); rays += `M${f(160 + 27 * c)} ${f(98 + 27 * s)}L${f(160 + 82 * c)} ${f(98 + 82 * s)}`; }
    add('shadow-light-straight', '320 230', 'ひかりは、ひかる ものから まわりへ まっすぐ すすむ', `
      ${bg(230, '#34445f')}<path d="M0 104L52 62L98 100L150 70L214 108L262 74L320 106V230H0Z" fill="#2b3a53"/>
      ${[[30, 26], [70, 48], [112, 18], [212, 22], [252, 48], [296, 24], [18, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" fill="#f6eccb"/>`).join('')}
      <path d="M0 142Q160 128 320 142V230H0Z" fill="#3f5a50"/><path d="M0 164Q160 150 320 164V230H0Z" fill="#4a6a5a"/>
      <path d="M12 164L46 108L80 164Z" fill="#c98a4c"/><path d="M46 108L80 164H58Z" fill="#96622f"/><path d="M46 120L56 164H36Z" fill="#7a4d28"/>
      <path d="M272 158V120M288 160V126" stroke="#5e4938" stroke-width="5"/><path d="M272 78L292 128H252Z" fill="#33554a"/><path d="M290 92L308 132H272Z" fill="#3b6153"/>
      <defs><radialGradient id="shadow-light-straight-g"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs><circle cx="160" cy="98" r="92" fill="url(#shadow-light-straight-g)"/>
      ${line(rays, '#ffe08a', 2.6)}
      <path d="M154 122V176H166V122Z" fill="#8a6449"/><path d="M154 122H158V176H154Z" fill="#b08a68"/><path d="M144 118H176V124H144Z" fill="#6b7479"/><path d="M148 82H172L176 118H144Z" fill="#fff3c0"/><circle cx="160" cy="98" r="10" fill="#ffd45a"/><circle cx="160" cy="98" r="5.500" fill="#fffdf0"/><path d="M148 82Q160 70 172 82Z" fill="#6b7479"/>
      ${cap(160, 206, 'ひかりは まっすぐ すすむ', 14)}`);
  }

  // 小さな でんとう（右むき）。先が (x, y)
  const torch = (x, y) => `<rect x="${x - 40}" y="${y - 7}" width="26" height="14" rx="3" fill="#4f7fa8"/><rect x="${x - 40}" y="${y - 7}" width="26" height="5" rx="2.500" fill="#86b2d2"/><path d="M${x - 15} ${y - 7}L${x - 3} ${y - 12}V${y + 12}L${x - 15} ${y + 7}Z" fill="#3d678c"/><rect x="${x - 4}" y="${y - 12}" width="5" height="24" rx="2" fill="#ffe59a"/>`;
  {
    const R = [22, 40];
    add('shadow-block', '320 226', 'ひかりを とおさない ものの うしろには ひかりが とどかない。そこが かげ', `
      ${bg(226, '#5d6676')}<rect x="278" width="42" height="226" fill="#efe0c2"/><rect x="278" width="4" height="226" fill="#d2c09c"/>
      <path d="M50 110L282 -20V158H50Z" fill="#f2cf6b" opacity=".22"/>
      <path d="M140 90L282 59.800V158H176V90Z" fill="#4a5263"/><path d="M282 59.800H320V158H282Z" fill="#8b8794"/>
      ${line(`M52 108L278 14M52 109L278 38M52 109.500L278 57`)}${line('M54 110L137 100M54 111L137 118M54 112L137 138')}
      <rect y="156" width="320" height="70" fill="#b98a5c"/><rect y="156" width="320" height="6" fill="#d8ae7e"/><path d="M176 158H320V162H176Z" fill="#8c6a4a"/>
      <path d="M30 156V126H44V156Z" fill="#8a7a69"/><path d="M20 152H54V158H20Z" fill="#6f6152"/><circle cx="37" cy="110" r="24" fill="#ffe59a" opacity=".45"/><circle cx="37" cy="110" r="16" fill="#ffe08a"/><circle cx="33" cy="106" r="7" fill="#fffdf0"/>
      <rect x="140" y="90" width="36" height="67" rx="2" fill="#a24a3a"/><rect x="140" y="90" width="9" height="67" rx="2" fill="#e58a70"/><rect x="149" y="93" width="24" height="61" fill="#c9634e"/>
      ${T(228, 118, 'とどかない', 14, '#fff')}${tag(37, 180, 'ひかり', 37, 122)}${tag(158, 180, 'もの', 158, 134)}${tag(268, 188, 'かげ', 300, 118, 14)}`);
  }

  {
    const S = [42, 40], hy = 170 - 41 * 1.55, tx = 132 + (170 - hy) * (132 - 42) / (hy - 40);
    add('shadow-between', '320 236', 'かげは、いつも ひかりと はんたいがわに できる。ひかり、もの、かげの じゅんに ならぶ', `
      ${sky('shadow-between-s', 160)}${cloud(212, 34, 0.8)}${sun(...S, 16)}<path d="M200 142Q214 118 232 128Q246 106 266 124Q286 108 320 128V150H200Z" fill="#7fb295"/>${grass(142)}
      ${tree(24, 152, 1)}${line('M262 128V150M304 128V150', '#8a6449', 4)}<rect x="254" y="130" width="58" height="6" rx="2" fill="#b98a5c"/><rect x="254" y="120" width="58" height="5" rx="2" fill="#a87a4c"/>
      ${line(`M58 53L${f(tx)} 176`, '#e8b23c', 2.4, 'stroke-dasharray="6 6"')}
      ${cast(132, 170, f(tx), 182, [0.5, 0.75], 0.45)}${person(132, 170, 1.55, KID)}
      ${tag(42, 84, 'たいよう')}${cap(120, 208, 'もの', 14)}${tag(222, 208, 'かげ', 212, 181, 14)}${tag(238, 84, 'たいようの はんたいがわ', 188, 178)}
      ${line('M72 208H86M154 208H186', '#fffdf8', 3)}<path d="M84 202l8 6l-8 6zM184 202l8 6l-8 6z" fill="#fffdf8"/>${cap(40, 208, 'ひかり', 14)}`);
  }

  {
    const L = [50, 104], star = (cx, cy, r) => [...Array(10)].map((_, i) => { const a = (i * 36 - 90) * Math.PI / 180, q = i % 2 ? r * 0.45 : r; return [cx + q * Math.cos(a) * 0.82, cy + q * Math.sin(a)]; });
    const K = 2.45, a = star(130, 102, 24), b = a.map(([x, y]) => [L[0] + K * (x - L[0]), L[1] + K * (y - L[1])]), P = p => 'M' + p.map(q => q.map(f).join(' ')).join('L') + 'Z';
    add('shadow-outline-rays', '320 236', 'ひかりは ものの ふちを かすめて まっすぐ すすむ。だから かげの ふちは ものの ふちと おなじ かたちに なる', `
      ${bg(236, '#5d6676')}<path d="M186 12L306 0V190L186 178Z" fill="#fbeecb"/><path d="M186 12L190 11.600V178.400L186 178Z" fill="#cdbb93"/><rect y="184" width="320" height="52" fill="#a97f58"/><path d="M0 178H186L306 190H320V196H0Z" fill="#c19669"/>
      <path d="${P(b)}" fill="#6b6b78"/>
      <path d="M${L}L${b[0].map(f)}L${b[2].map(f)}L${b[4].map(f)}L${b[6].map(f)}L${b[8].map(f)}Z" fill="#ffe08a" opacity=".16"/>
      ${[0, 2, 4, 6, 8].map(i => line(`M${L}L${b[i].map(f).join(' ')}`, '#e9b030', 2.2, 'stroke-dasharray="6 4"')).join('')}
      <path d="M128 108H132V182H128Z" fill="#c9a27c"/><ellipse cx="130" cy="184" rx="17" ry="4" fill="#7d5d40"/><path d="${P(a)}" fill="#e58a4e"/><path d="M${a[0].map(f)}L${a[1].map(f)}L130 102L${a[9].map(f)}ZM${a[8].map(f)}L${a[9].map(f)}L130 102L${a[7].map(f)}Z" fill="#f4b07c"/>
      ${torch(...L)}<path d="M26 112H34V182H26Z" fill="#8a7a69"/><ellipse cx="30" cy="184" rx="17" ry="4" fill="#7d5d40"/>
      ${tag(104, 34, 'ほしの かみ', 128, 88)}${tag(252, 172, 'ほしの かげ', 247, 112)}
      ${T(160, 218, 'ふちを かすめた ひかりが、かげの ふちに なる', 12.5, '#fff')}`);
  }

  add('shadow-no-face', '320 240', 'かげには かおも ふくの いろも うつらない。うつるのは りんかく だけ', `
    ${bg(240, '#f0ddb8')}<path d="M0 0H320V10H0Z" fill="#c98f6a"/><path d="M0 10H320V15H0Z" fill="#d9c094"/><path d="M0 60H44M80 60H150M0 110H26M96 110H140M286 110H320M296 60H320M0 154H20M140 140H170" stroke="#dcc597" stroke-width="2"/>
    <rect y="172" width="320" height="68" fill="#b9ad99"/><rect y="172" width="320" height="4" fill="#93876f"/>
    <g fill="${SH}" opacity=".62"><clipPath id="shadow-no-face-c"><rect width="320" height="174"/></clipPath><g clip-path="url(#shadow-no-face-c)"><g transform="translate(232 190) scale(3.100)">${SIL}</g></g><path d="M84 199L223 176M99 199L241 176" stroke="${SH}" stroke-width="9"/></g>
    ${person(91, 200, 3.1, KID)}<path d="M71 144H111V152H71Z" fill="#f2cf6b"/><path d="M91 128l2.600 5l5.400 .8l-4 3.800l1 5.400l-5 -2.600l-5 2.600l1 -5.400l-4 -3.800l5.400 -.8z" fill="#fffdf8"/>
    ${cap(91, 34, 'じぶん', 14)}${cap(232, 34, 'かげ', 14)}${cap(160, 222, 'かおも いろも なく、りんかく だけ', 12.5)}`);

  add('shadow-transparent', '320 220', 'ガラスの コップの かげは うすい。ひかりを とおさない マグカップの かげは こい', `
    ${bg(220, '#f1e2cc')}<rect x="14" y="10" width="112" height="78" rx="3" fill="#fffdf8"/><rect x="20" y="16" width="100" height="66" fill="#a9d6e6"/>${sun(44, 36, 11)}<path d="M20 70Q50 58 80 66T120 62V82H20Z" fill="#8cbf78"/><path d="M68 16H72V82H68Z" fill="#fffdf8"/>
    <rect y="124" width="320" height="96" fill="#dcb88a"/><rect y="124" width="320" height="4" fill="#ecd0a8"/><path d="M0 176H320M0 200H320" stroke="#cda677" stroke-width="1.6"/>
    <path d="M66 158L100 154L172 176Q166 190 146 188Z" fill="${SH}" opacity=".16"/><path d="M104 172L148 184" stroke="#fff6da" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <path d="M210 158L248 152L318 176Q310 192 288 188Z" fill="${SH}" opacity=".62"/>
    <path d="M58 86H106L101 156Q82 164 63 156Z" fill="#d8eef4" opacity=".72"/><ellipse cx="82" cy="86" rx="24" ry="6" fill="#f6fcfd"/><ellipse cx="82" cy="87" rx="20" ry="4" fill="#cfe6ee"/><path d="M64 156Q82 163 100 156L100.500 149Q82 157 63.500 149Z" fill="#a9cfdc"/><path d="M66 96L69 144" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <path d="M204 104H196Q184 104 184 118T196 134H206" fill="none" stroke="#b0483a" stroke-width="7"/><path d="M202 92H252V150Q250 160 227 161T202 150Z" fill="#cf5a48"/><path d="M238 92H252V150Q250 157 238 160Z" fill="#a84234"/><path d="M206 98H213V152Q207 150 206 146Z" fill="#e58a70"/><ellipse cx="227" cy="92" rx="25" ry="6.500" fill="#f0b09c"/><ellipse cx="227" cy="93" rx="21" ry="4.500" fill="#7a332a"/>
    ${tag(94, 204, 'ガラス：うすい', 155, 178, 13)}${tag(244, 204, 'マグ：こい', 276, 176, 13)}`);

  {
    const row = (y0, id, a, b, g, S, k, w, tx, ty, lab) => `<g transform="translate(0 ${y0})"><defs>${grad(id, a, b)}</defs><rect width="320" height="84" fill="url(#${id})"/>${sun(...S, 9)}<path d="M0 50Q60 42 130 48T320 46V84H0Z" fill="${g[0]}"/><path d="M0 57Q160 50 320 56V84H0Z" fill="${g[1]}"/>${cast(160, 64, k[0], k[1], w, 0.5)}${person(160, 64, 0.8, KID)}${cap(tx, ty, lab, 13)}</g>`;
    add('shadow-length-day', '320 252', 'たいようが ひくい あさと ゆうがたは かげが ながく、たかい おひるは みじかい', `
      ${row(0, 'shadow-length-day-a', '#a9cfe2', '#fbe6c4', ['#a8c996', '#93ba80'], [44, 18], [286, 69], [0.3, 0.42], 258, 24, 'あさ：ながい')}
      ${row(84, 'shadow-length-day-b', '#6fb2da', '#d9eef2', ['#a5cf90', '#8cbf78'], [152, 13], [166, 75], [0.75, -0.05], 254, 24, 'おひる：みじかい')}
      ${row(168, 'shadow-length-day-c', '#d9a08c', '#f8d79c', ['#a5b07a', '#8f9d68'], [276, 18], [34, 69], [0.3, -0.42], 66, 24, 'ゆうがた：ながい')}
      <path d="M0 84H320M0 168H320" stroke="#fffdf8" stroke-width="3"/>`);
  }

  add('shadow-length-calc', '320 236', 'とうきょうの ふゆの おひる、たいようの たかさが 30.7どの とき、1メートルの ぼうの かげは 1.7メートル', `
    ${sky('shadow-length-calc-s', 176, '#9cc7de', '#f3f1e6')}
    <path d="M0 150V120H18V132H30V108H46V128H60V150ZM196 150V126H212V112H232V130H246V96H264V122H280V108H300V130H320V150Z" fill="#a9bbc6"/><path d="M168 150L175 84L176 66L177 84L184 150Z" fill="#c98a74"/><path d="M172 112H180V117H172ZM174 90H178V94H174Z" fill="#e9d6c8"/>
    <path d="M0 148H320V236H0Z" fill="#cdbd94"/><path d="M0 162H320V236H0Z" fill="#d9caa2"/>
    ${line('M296 156V112M296 134L282 116M296 126L310 106M296 118L288 98M289 125L280 126', '#8a6f5a', 3.4)}
    ${sun(34, 55, 15)}${line('M50 64.300L227.900 170', '#e8a93c', 2.4, 'stroke-dasharray="6 5"')}
    <path d="M110 167H226Q229 170 226 173H110Z" fill="${SH}" opacity=".55"/><rect x="106" y="100" width="8" height="71" rx="2" fill="#8a5c30"/><rect x="106" y="100" width="3.500" height="71" rx="1.500" fill="#c79a68"/>
    ${line('M190 170A38 38 0 0 1 195.300 150.600', '#c9634e', 3)}
    ${line('M96 100V170M92 100H100M92 170H100', '#6b5a4c', 1.6)}${line('M110 184H228M110 180V188M228 180V188', '#6b5a4c', 1.6)}
    ${cap(48, 136, '1メートル', 12)}${cap(170, 206, 'かげ 1.7メートル', 14)}${tag(270, 148, '30.7ど', 191.500, 160)}${cap(233, 34, 'とうきょう ふゆの おひる', 12)}`);

  add('shadow-season', '320 230', 'おひるの かげは、なつは みじかく、ふゆは ながい', `
    <defs>${grad('shadow-season-a', '#5fb0dc', '#dff1f0')}${grad('shadow-season-b', '#a9c3d3', '#f1efe8')}</defs><rect width="160" height="170" fill="url(#shadow-season-a)"/><rect x="160" width="160" height="170" fill="url(#shadow-season-b)"/>
    <path d="M0 104Q24 78 52 94T104 84Q134 78 160 96V160H0Z" fill="#7cb58c"/><path d="M160 116Q200 96 240 108T320 100V160H160Z" fill="#cdd6d6"/>
    <rect y="138" width="160" height="92" fill="#8fc67c"/><path d="M0 138H160V144H0Z" fill="#a9d796"/><rect x="160" y="138" width="160" height="92" fill="#d8cda9"/><path d="M160 138H320V144H160Z" fill="#e6ddc0"/>
    ${tree(128, 146, 1.7, '#4f9c6c')}${line('M288 146V92M288 122L272 98M288 112L304 88M288 102L280 80M279 109L268 110', '#8a6f5a', 4)}
    ${sun(47, 26, 14)}${sun(186, 70, 14)}
    ${cast(64, 164, 75, 172, [1.2, 0], 0.5)}${person(64, 164, 1.3, { ...KID, bottom: '#5a8bb8' })}
    ${line('M200 78L309 169', '#e8a93c', 2, 'stroke-dasharray="5 5"')}
    ${cast(222, 164, 309, 170, [0.5, 0.7], 0.5)}${person(222, 164, 1.3, { ...KID, top: '#4f7f74' })}<path d="M213 131.500Q222 136 231 131.500V137Q222 142 213 137Z" fill="#e5b844"/><path d="M227 137h5v12h-5z" fill="#d4a234"/>
    ${line('M51 41L63 109', '#e8a93c', 2, 'stroke-dasharray="5 5"')}
    <path d="M160 0V230" stroke="#fffdf8" stroke-width="3"/>
    ${cap(80, 192, 'なつの おひる')}${T(80, 218, 'みじかい', 14)}${cap(240, 192, 'ふゆの おひる')}${T(240, 218, 'ながい', 14)}`);

  {
    const top = (x, y, r, c = '#5f9f7f') => `<circle cx="${x + 3}" cy="${y + 4}" r="${r}" fill="#4f7f5a" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.25}" cy="${y - r * 0.3}" r="${r * 0.6}" fill="#fff" opacity=".14"/>`;
    const sh = (x, y) => `<path d="M160 118L${x} ${y}" stroke="${SH}" stroke-width="8" stroke-linecap="round" opacity=".5"/>`;
    add('shadow-move', '320 264', 'うえから みた ところ。たいようが ひがしから みなみ、にしへ うごくと、かげは にしから きた、ひがしへ うごく', `
      ${bg(264, '#a9cf94')}${top(18, 26, 20)}${top(300, 28, 22)}${top(22, 246, 20)}${top(302, 244, 20)}
      <circle cx="160" cy="124" r="98" fill="#d3c296"/><circle cx="160" cy="124" r="94" fill="#eaddb8"/>
      ${sh(91, 100)}${sh(160, 78)}${sh(229, 100)}
      <path d="M92 86Q120 48 152 58" stroke="#7d7f8c" stroke-width="3" fill="none" stroke-dasharray="5 4"/><path d="M168 58Q200 48 224 78" stroke="#7d7f8c" stroke-width="3" fill="none" stroke-dasharray="5 4"/><path d="M151 52l9 6l-9 6zM220 80l10 6l-1 -12z" fill="#7d7f8c"/>
      <circle cx="160" cy="118" r="8" fill="#8a5c30"/><circle cx="159" cy="117" r="5.500" fill="#c79a68"/>
      <path d="M268 172Q236 214 188 214M132 214Q84 214 52 172" stroke="#e08a3c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M190 206l-12 8l12 8zM46 180l4 -14l10 10z" fill="#e08a3c"/>
      ${sun(274, 154, 12)}${sun(160, 214, 12)}${sun(46, 154, 12)}
      ${tag(284, 126, 'あさ')}${tag(160, 246, 'おひる・みなみ')}${tag(37, 126, 'ゆうがた')}
      ${tag(110, 146, 'あさの かげ', 112, 107.300, 11.5)}${tag(206, 146, 'ゆうがたの かげ', 208, 107.300, 11.5)}
      ${tag(160, 14, 'きた')}${tag(290, 92, 'ひがし')}${tag(26, 92, 'にし')}`);
  }

  {
    const row = (y, bx, k) => {
      const L = 50, W = 288, r = 11, ry = r * (W - L) / Math.sqrt((bx - L) ** 2 - r * r), c = y + 46;
      return `<rect y="${y}" width="320" height="116" fill="${k ? '#525d70' : '#5d6676'}"/><path d="M262 ${y}L314 ${y - (k ? 0 : 0)}V${y + 116}H262Z" fill="#fbeecb"/><rect x="262" y="${y}" width="4" height="116" fill="#cdbb93"/>
        <rect y="${y + 94}" width="262" height="22" fill="#a97f58"/><rect y="${y + 94}" width="262" height="4" fill="#c9a077"/>
        <path d="M${L} ${c}L${W} ${f(c - ry)}V${f(c + ry)}Z" fill="#ffe08a" opacity=".2"/><ellipse cx="${W}" cy="${c}" rx="${f(ry * 0.5)}" ry="${f(ry)}" fill="#6b6b78"/>
        ${line(`M${L} ${c}L${W} ${f(c - ry)}M${L} ${c}L${W} ${f(c + ry)}`, '#f0be48', 2.2, 'stroke-dasharray="6 4"')}
        <path d="M${bx} ${c + 9}V${y + 96}" stroke="#c9a27c" stroke-width="2.4"/><ellipse cx="${bx}" cy="${y + 97}" rx="10" ry="3" fill="#7d5d40"/><path d="M24 ${c + 7}V${y + 96}" stroke="#8a7a69" stroke-width="6"/><ellipse cx="24" cy="${y + 97}" rx="13" ry="3.500" fill="#7d5d40"/>
        <circle cx="${bx}" cy="${c}" r="${r}" fill="#cf5a48"/><circle cx="${bx - 3.5}" cy="${c - 3.5}" r="5" fill="#eb9a86"/>${torch(L, c)}`;
    };
    add('shadow-size-distance', '320 248', 'ボールを ひかりに ちかづけると かげは おおきく、とおざけると ちいさく なる', `
      <rect y="230" width="262" height="18" fill="#a97f58"/><rect x="262" y="230" width="52" height="18" fill="#fbeecb"/><rect x="262" y="230" width="4" height="18" fill="#cdbb93"/><rect x="314" y="230" width="6" height="18" fill="#525d70"/>${row(0, 116, 0)}${row(120, 218, 1)}<path d="M0 118H320" stroke="#fffdf8" stroke-width="4"/>
      ${cap(166, 101, 'ひかりに ちかい → おおきい', 12)}${cap(126, 233, 'ひかりから とおい → ちいさい', 12)}`);
  }

  add('shadow-angle-shape', '320 236', 'おなじ おさらでも、うえから てらすと かげは まる、よこから てらすと ほそい ぼうに なる', `
    ${bg(236, '#6a7282')}<rect x="160" width="160" height="236" fill="#5a6374"/>
    <path d="M0 146H160V236H0Z" fill="#e8d3ac"/><path d="M0 146H160V151H0Z" fill="#cdb78e"/><path d="M160 176H320V236H160Z" fill="#a97f58"/><path d="M288 0H320V196L288 176Z" fill="#fbeecb"/><path d="M288 0H291V178L288 176Z" fill="#cdbb93"/>
    <path d="M80 36L18 188H142Z" fill="#ffe08a" opacity=".28"/><ellipse cx="80" cy="180" rx="62" ry="17" fill="#fbeecb"/>
    <path d="M80 0V16" stroke="#3a3f4a" stroke-width="3"/><path d="M58 34Q60 14 80 14T102 34Z" fill="#c9634e"/><path d="M58 34Q60 14 80 14Q68 20 66 34Z" fill="#e58a70"/><circle cx="80" cy="35" r="7" fill="#fff3c0"/>
    <ellipse cx="80" cy="180" rx="45" ry="12.500" fill="#6b6b78"/>
    ${line('M80 38L35 180M80 38L125 180', '#f0be48', 2.2, 'stroke-dasharray="6 4"')}
    <path d="M80 110V180" stroke="#c9a27c" stroke-width="3"/><path d="M51 104Q80 122 109 104Z" fill="#b9c8d0"/><ellipse cx="80" cy="103" rx="29" ry="7" fill="#fffdf8"/><ellipse cx="80" cy="104" rx="19" ry="4" fill="#d3dfe4"/>
    <path d="M209 92L320 88V108L209 96Z" fill="#ffe08a" opacity=".25"/><rect x="288" y="89.500" width="32" height="11" fill="#6b6b78"/>
    ${line('M209 94L288 90M209 95L288 101', '#f0be48', 2.2, 'stroke-dasharray="6 4"')}
    ${torch(208, 95)}<path d="M182 102V178" stroke="#8a7a69" stroke-width="6"/><ellipse cx="182" cy="180" rx="14" ry="4" fill="#7d5d40"/>
    <path d="M247 98V180" stroke="#c9a27c" stroke-width="3"/><ellipse cx="247" cy="181" rx="11" ry="3.200" fill="#7d5d40"/><path d="M222 94Q247 104 272 94Z" fill="#b9c8d0"/><ellipse cx="247" cy="93.500" rx="25" ry="3.200" fill="#fffdf8"/>
    <path d="M160 0V236" stroke="#fffdf8" stroke-width="3"/>
    ${cap(80, 216, 'うえから → まる', 13)}${cap(240, 216, 'よこから → ほそい ぼう', 12)}${tag(129, 72, 'おさら', 104, 102)}${tag(212, 138, 'おさら', 234, 95)}`);

  add('shadow-penumbra', '320 240', 'たいようは おおきさの ある ひかり。ものの ふちの ちかくには、たいようが すこしだけ みえる うすい かげ（はんえい）が できる', `
    ${sky('shadow-penumbra-s', 206, '#8fc4dd', '#e9f1ea')}<defs><linearGradient id="shadow-penumbra-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SH}" stop-opacity="0"/><stop offset="1" stop-color="${SH}" stop-opacity=".72"/></linearGradient></defs>
    <rect y="196" width="320" height="44" fill="#8cbf78"/><rect y="196" width="320" height="4" fill="#a5cf90"/>
    <circle cx="44" cy="96" r="44" fill="#f2cf6b" opacity=".35"/><circle cx="44" cy="96" r="34" fill="#f4cd5c"/><circle cx="36" cy="86" r="16" fill="#fbe08a"/>
    <path d="M146 92L286 129.300V198H172V92Z" fill="${SH}" opacity=".32"/><path d="M146 92L286 45.300V129.300Z" fill="${SH}" opacity=".12"/>
    <rect x="286" y="6" width="26" height="192" fill="#fbeecb"/><rect x="286" y="45.300" width="26" height="84.200" fill="url(#shadow-penumbra-g)"/><rect x="286" y="129.300" width="26" height="68.700" fill="${SH}" opacity=".72"/><rect x="308" y="6" width="4" height="192" fill="#b9a67c"/>
    ${line('M53 63L286 129.300M55 128L286 45.300', '#e39a2c', 2.4, 'stroke-dasharray="6 5"')}
    <rect x="146" y="92" width="26" height="106" fill="#a3684a"/><rect x="146" y="92" width="7" height="106" fill="#d39a74"/><path d="M146 112H172M146 134H172M146 156H172M146 178H172" stroke="#8a5238" stroke-width="1.6"/><rect x="143" y="88.500" width="32" height="6" rx="2" fill="#c98a66"/>
    ${tag(64, 164, 'おおきい たいよう', 46, 116)}${cap(230, 24, 'うすい かげ（はんえい）', 11.5)}${line('M250 34L298 82', INK, 1.3)}<circle cx="298" cy="82" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>${tag(222, 218, 'こい かげ（ほんえい）', 298, 170, 11.5)}${tag(114, 218, 'もの', 156, 170)}`);

  {
    // うえから すこし ななめに みた、ひらいた 右の てのこう。ゆびは 右むき、(0,0) が てのひらの まんなか
    const H = c => `<path d="M-58 -9L-14 -11V11L-58 9Z" fill="${c}"/><rect x="-18" y="-13" width="34" height="27" rx="10" fill="${c}"/><path d="M8 -9L31 -12M10 -3L37 -4M10 4L35 5M8 10L28 13M-6 -10L8 -22" stroke="${c}" stroke-width="6.600" stroke-linecap="round" fill="none"/>`;
    const hand = (x, y) => `<g transform="translate(${x} ${y}) scale(1.150 .8)">${H('#f3cfae')}<path d="M-14 11Q0 17 12 13L28 15" stroke="#dba982" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-70 -13L-32 -13V12L-70 12Z" fill="#cf5a48"/><path d="M-70 5H-32V12H-70Z" fill="#a84234"/></g>`;
    const sw = (x, y, o, m = '') => `<g transform="translate(${x} ${y}) scale(1.150 .55)" opacity="${o}" ${m}>${H(SH)}<path d="M-70 -13H-32V12H-70Z" fill="${SH}"/></g>`;
    add('shadow-blur-distance', '320 230', 'てを じめんに ちかづけると かげは くっきり、はなすと ぼんやり する', `
      ${sky('shadow-blur-distance-s', 90)}<path d="M0 88Q30 58 62 76Q92 54 126 78Q170 58 206 76Q250 56 320 84V100H0Z" fill="#7fb295"/>
      <rect y="92" width="320" height="138" fill="#e4dcc8"/><path d="M0 92H320V97H0Z" fill="#c5bba4"/><path d="M0 124H320M0 172H320M52 97L20 230M118 97L108 230M202 97L212 230M268 97L300 230" stroke="#d0c6b0" stroke-width="2"/>
      <defs><filter id="shadow-blur-distance-f" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="5"/></filter><clipPath id="shadow-blur-distance-c"><rect x="160" width="160" height="230"/></clipPath></defs>
      ${sun(28, 26, 13)}${sun(190, 26, 13)}
      ${sw(92, 168, 0.7)}${hand(80, 148)}
      <g clip-path="url(#shadow-blur-distance-c)">${sw(256, 168, 0.5, 'filter="url(#shadow-blur-distance-f)"')}${hand(240, 78)}</g>
      ${line('M288 102V146', '#c9634e', 3)}<path d="M282 104l6 -9l6 9zM282 144l6 9l6 -9z" fill="#c9634e"/>
      <path d="M160 0V230" stroke="#fffdf8" stroke-width="3"/>
      ${cap(80, 206, 'ちかい：くっきり')}${cap(240, 206, 'はなす：ぼんやり')}`);
  }

  {
    const house = (x, c, r) => `<rect x="${x}" y="82" width="58" height="52" fill="${c}"/><path d="M${x - 6} 84L${x + 29} 58L${x + 64} 84Z" fill="${r}"/><rect x="${x + 10}" y="96" width="14" height="14" fill="#9fc3d2"/><rect x="${x + 34}" y="104" width="14" height="30" fill="#8a6a50"/>`;
    add('shadow-cloudy', '320 230', 'はれた ひは かげが くっきり、くもりの ひは うすく ぼんやり する', `
      <defs>${grad('shadow-cloudy-a', '#6fb2da', '#dcf0f2')}<filter id="shadow-cloudy-f" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3.500"/></filter></defs><rect width="160" height="140" fill="url(#shadow-cloudy-a)"/><rect x="160" width="160" height="140" fill="#b9c1c8"/>
      ${sun(30, 32, 14)}${house(92, '#f6e6c8', '#c9634e')}${house(252, '#cfc8b8', '#9a6a60')}
      ${cloud(218, 30, 1.6, '#98a3ac')}${cloud(278, 26, 1.6, '#a4aeb6')}${cloud(246, 46, 1.6, '#cdd4d8')}
      <rect y="132" width="160" height="98" fill="#e9dfc6"/><rect x="160" y="132" width="160" height="98" fill="#c3bfb4"/><path d="M0 132H160V137H0Z" fill="#8cbf78"/><path d="M160 132H320V137H160Z" fill="#7f9d7c"/>
      ${cast(56, 168, 132, 184, [0.65, 0.75], 0.62)}${person(56, 168, 1.6, KID)}
      <g filter="url(#shadow-cloudy-f)"><ellipse cx="222" cy="170" rx="24" ry="7" fill="${SH}" opacity=".42"/></g>${person(218, 168, 1.6, { ...KID, top: '#b9584a', bottom: '#4b6a89' })}
      <path d="M160 0V230" stroke="#fffdf8" stroke-width="3"/>
      ${cap(80, 210, 'はれ：くっきり')}${cap(240, 210, 'くもり：ぼんやり')}`);
  }

  add('shadow-look-day', '320 250', 'おなじ ばしょに たって、あさ・おひる・ゆうがたの かげの ながさと むきを くらべる。たいようは みない', `
    ${sky('shadow-look-day-s', 110)}${cloud(52, 30, 0.8)}
    <rect x="16" y="54" width="150" height="54" fill="#f3e8d0"/><rect x="16" y="50" width="150" height="7" fill="#b98a6a"/>${[26, 54, 82, 110, 138].map(x => `<rect x="${x}" y="64" width="18" height="13" fill="#8fbdd0"/><rect x="${x}" y="86" width="18" height="13" fill="#8fbdd0"/>`).join('')}${tree(186, 110, 0.6)}${tree(226, 110, 0.6)}${tree(300, 110, 0.6)}
    <rect y="106" width="320" height="144" fill="#e2cf9f"/><path d="M0 106H320V112H0Z" fill="#c9b27e"/><path d="M0 128Q160 116 320 128" stroke="#f3e8cc" stroke-width="3" fill="none"/>
    ${cast(160, 174, 292, 186, [0.6, 0.75], 0.28)}${cast(160, 174, 28, 186, [0.6, -0.75], 0.28)}${cast(160, 174, 162, 200, [1.5, 0], 0.55)}
    <path d="M298 176V196M22 176V196M150 203H174" stroke="#fffdf8" stroke-width="4" stroke-linecap="round"/>
    ${person(160, 174, 1.6, KID)}
    ${sun(262, 34, 13)}<circle cx="262" cy="34" r="22" fill="none" stroke="#c9634e" stroke-width="4"/><path d="M246.500 18.500L277.500 49.500" stroke="#c9634e" stroke-width="4"/>
    ${cap(250, 74, 'たいようは みない', 12)}${cap(250, 154, 'あさ')}${cap(70, 154, 'ゆうがた')}${tag(204, 212, 'おひる', 168, 194)}${T(160, 240, 'どこまで のびるか くらべよう', 13)}`);
})();
