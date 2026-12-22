// 場面の図 おうちの なか（きほん）その2
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, add } = window.AHA_SCENE;

  // ---------- ふとん ----------
  add('futon-basics', '320 252', 'ふとんは、ぬのの ふくろ（がわ）に、わたや はねを つめた もの。したに しく しきぶとんと、うえに かける かけぶとんが ある', `
    ${bg(252, '#5b6a8a')}<rect x="20" y="20" width="84" height="84" rx="3" fill="#8a6449"/><rect x="26" y="26" width="72" height="72" fill="#33415f"/><circle cx="76" cy="46" r="11" fill="#f7e6a6"/><circle cx="81" cy="42" r="9.500" fill="#33415f"/><path d="M62 26V98M26 62H98" stroke="#8a6449" stroke-width="3"/><g fill="#f7e6a6"><circle cx="40" cy="44" r="1.500"/><circle cx="50" cy="78" r="1.500"/><circle cx="84" cy="80" r="1.500"/></g>
    <path d="M0 176H320V252H0Z" fill="#b8bd86"/><path d="M0 176H320V183H0Z" fill="#8a6449"/><path d="M0 220H320" stroke="#5f7d4a" stroke-width="7"/><path d="M0 194H320M0 204H320M0 234H320M0 244H320" stroke="#a5ab73" stroke-width="1.500"/>
    ${shadow(164, 208, 146, 9)}
    <path d="M32 178Q20 178 20 190T32 205H270L282 196L276 188L284 178Z" fill="#f3dfb4"/><path d="M20 192Q20 205 32 205H270L279 198Q150 202 20 192Z" fill="#d9bf8a"/><path d="M80 179v24M134 179v24M188 179v24M242 179v24" stroke="#d9bf8a" stroke-width="2"/>
    <path d="M270 205L282 196L276 188L284 178C298 176 306 182 303 188C311 192 306 202 298 201C292 209 280 208 270 205Z" fill="#fffdf8"/><path d="M284 184q7 -3 10 2M284 196q6 4 12 0" stroke="#d5d8d6" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M30 178Q26 160 40 158H92Q104 160 100 178Z" fill="#fffdf8"/><path d="M30 178Q28 170 30 168Q64 176 101 170L100 178Z" fill="#d9dee4"/>
    <circle cx="74" cy="146" r="21" fill="#f3cfae"/><path d="M53 150C48 128 62 120 76 122C88 122 96 130 95 138C84 134 74 136 70 144C66 154 60 158 55 156Z" fill="#5a4334"/><path d="M75 148q3 3 6 0M87 148q2.500 3 5 0" stroke="${INK}" stroke-width="1.800" fill="none" stroke-linecap="round"/><circle cx="78" cy="155" r="3.200" fill="#e3aab2"/><path d="M84 158q3 2 5 0" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/>
    <path d="M100 178C92 170 92 152 104 142C122 126 160 128 184 132C214 136 246 146 262 160L254 168L264 178Z" fill="#6a98bd"/><path d="M100 178C94 172 92 164 94 158C130 168 200 166 254 168L264 178Z" fill="#4f7fa8"/>
    <path d="M104 142C98 148 95 156 96 164C104 172 110 158 118 146C120 140 124 134 126 131Q112 134 104 142Z" fill="#fffdf8"/>
    <path d="M150 129Q146 150 152 176M198 134Q194 154 200 176" stroke="#4f7fa8" stroke-width="2.200" fill="none"/>${[[134, 146], [174, 144], [174, 164], [222, 152], [134, 166], [222, 169]].map(([x, y]) => `<path d="M${x} ${y - 5}l1.500 3.500l3.500 1.500l-3.500 1.500l-1.500 3.500l-1.500 -3.500l-3.500 -1.500l3.500 -1.500z" fill="#cfe3f0"/>`).join('')}
    <path d="M264 178L254 168L262 160C272 152 286 156 284 163C294 164 294 175 286 176C280 181 272 180 264 178Z" fill="#fffdf8"/><path d="M268 164q6 -3 9 2M270 173q5 2 9 -1" stroke="#d5d8d6" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${tag(164, 88, 'かけぶとん', 176, 136, 14)}${tag(256, 100, 'がわ（ぬの）', 240, 154, 12)}
    ${tag(270, 224, 'わたや はね', 293, 190, 12)}
    ${tag(76, 230, 'しきぶとん', 106, 194, 14)}${tag(176, 236, 'ゆか・たたみ', null, null, 12)}`);

  // ---------- カーテン ----------
  {
    const drape = (x, w, n) => Array.from({ length: n }, (_, i) => { const p = w / n, a = x + i * p; return `<path d="M${a} 72H${a + p}L${a + p} 226Q${a + p / 2} 234 ${a} 226Z" fill="#6a98bd"/><path d="M${a + p * 0.62} 72H${a + p}V226Q${a + p * 0.8} 230 ${a + p * 0.62} 229Z" fill="#4f7fa8"/><path d="M${a + p * 0.24} 80V222" stroke="#8fb8d6" stroke-width="3" stroke-linecap="round"/>`; }).join('');
    const hang = x => `<circle cx="${x}" cy="58" r="5" fill="none" stroke="#fffdf8" stroke-width="2.600"/><path d="M${x} 62V68Q${x} 72 ${x + 4} 72V78" stroke="#c9634e" stroke-width="2.600" fill="none" stroke-linecap="round"/>`;
    add('curtain-basics', '320 262', 'カーテンは、まどの うえの レールの なかを はしる ランナーに、フックで つるした ぬの。まどがわに うすい レース、へやがわに あつい ドレープ', `
      ${room(262, 232, '#efdcc0', '#c49a70')}<path d="M112 240H214L236 262H90Z" fill="#e2bf92"/>
      <rect x="64" y="66" width="196" height="154" fill="#fffdf8"/><rect x="72" y="72" width="180" height="140" fill="#bfe0ee"/>${sun(140, 100, 12)}${cloud(196, 108, 0.8)}<path d="M72 184Q120 164 170 178T252 172V212H72Z" fill="#8fb583"/><rect x="158" y="70" width="8" height="144" fill="#fffdf8"/>
      <path d="M92 70H236V214${Array.from({ length: 12 }, () => 'q-6 5 -12 0').join('')}Z" fill="#fffdf8" opacity=".74"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${104 + i * 12} 72V212" stroke="#fffdf8" stroke-width="2.200" opacity=".85"/>`).join('')}<path d="M92 205h144" stroke="#fffdf8" stroke-width="3" stroke-dasharray="3 3"/>
      ${drape(30, 78, 5)}${drape(222, 72, 5)}
      <rect x="22" y="44" width="278" height="15" rx="4" fill="#8a6449"/><rect x="22" y="44" width="278" height="5" rx="2.500" fill="#b0835a"/><rect x="28" y="54" width="266" height="4" fill="#5a4334"/>
      ${[38, 53, 69, 84, 100, 230, 244, 258, 273, 287].map(hang).join('')}
      ${T(160, 28, 'まどに つるす ぬの', 15)}
      ${tag(164, 84, 'レール', 178, 53)}${tag(140, 110, 'ランナー', 104.5, 60)}${tag(202, 110, 'フック', 232, 71)}
      ${tag(178, 174, 'うすい レース', 206, 196)}${tag(70, 248, 'あつい ドレープ', 60, 200)}`);
  }

  // ---------- でんき ----------
  {
    const glow = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#lights-basics-g)"/>`;
    add('lights-basics', '320 252', 'でんきを ひかりに かえる やりかたは 3つ。ほそい せんを あつくする でんきゅう、ガスに でんきを とおす けいこうとう、ちいさな つぶを ひからせる エルイーディー', `
      <defs><radialGradient id="lights-basics-g"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient></defs>
      ${bg(252, '#3d4d68')}<rect width="320" height="12" fill="#55678a"/>
      <path d="M0 186H320V252H0Z" fill="#8a6449"/><rect y="182" width="320" height="7" fill="#b0835a"/>
      ${glow(54, 100, 72)}${glow(160, 100, 76)}${glow(266, 104, 72)}
      <path d="M54 12V40M124 12V84M196 12V84M266 12V38" stroke="#222b3b" stroke-width="3"/>
      <rect x="42" y="38" width="24" height="24" rx="3" fill="#b7bdbf"/><path d="M42 45H66M42 52H66" stroke="#7f8a90" stroke-width="2.500"/>
      <path d="M44 62H64C64 76 84 82 84 106A30 30 0 0 1 24 106C24 82 44 76 44 62Z" fill="#ffefb0" opacity=".82"/><path d="M34 100Q34 88 43 82" stroke="#fffdf8" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M49 62L42 104M59 62L66 104" stroke="#8a7a69" stroke-width="1.800"/><path d="M42 104l4 -7l4 9l4 -9l4 9l4 -9l4 7" stroke="#fffdf8" stroke-width="7" fill="none" stroke-linejoin="round" opacity=".6"/><path d="M42 104l4 -7l4 9l4 -9l4 9l4 -9l4 7" stroke="#e2552f" stroke-width="3.200" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
      <rect x="106" y="78" width="108" height="10" rx="3" fill="#dfe3e3"/><rect x="106" y="84" width="108" height="4" rx="2" fill="#aab4b8"/><rect x="106" y="86" width="10" height="28" rx="2" fill="#b7bdbf"/><rect x="204" y="86" width="10" height="28" rx="2" fill="#b7bdbf"/>
      <rect x="114" y="92" width="92" height="22" rx="5" fill="#fffdf4"/><rect x="117" y="96" width="86" height="14" rx="4" fill="#dcd2ee"/>
      ${[[124, 101], [134, 106], [146, 100], [157, 105], [169, 100], [180, 106], [192, 101]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.200" fill="#8f7bb8"/>`).join('')}<path d="M122 103l8 -3l-2 6l10 -4l-1 5l12 -5l-2 5l12 -5l-1 5l12 -5l-2 5l12 -5l-1 4l13 -4" stroke="#e5a52e" stroke-width="1.600" fill="none" stroke-linejoin="round"/>
      <rect x="254" y="36" width="24" height="22" rx="3" fill="#b7bdbf"/><path d="M254 43H278M254 50H278" stroke="#7f8a90" stroke-width="2.500"/>
      <path d="M252 58H280L294 88H238Z" fill="#eceeea"/><path d="M272 58H280L294 88H280Z" fill="#c6cdcf"/><path d="M252 64L244 84M260 62L256 84M272 62L276 84" stroke="#b7bdbf" stroke-width="2"/>
      <path d="M234 92A32 32 0 0 0 298 92Z" fill="#fff6d2" opacity=".85"/><rect x="236" y="87" width="60" height="9" rx="2" fill="#5f9f7f"/>
      ${[245, 259, 273, 287].map(x => `<rect x="${x - 4.500}" y="94" width="9" height="7" rx="1.500" fill="#f2c23e"/><path d="M${x} 104v7M${x - 4} 103l-2.500 5M${x + 4} 103l2.500 5" stroke="#eab02e" stroke-width="1.700" stroke-linecap="round"/>`).join('')}
      ${T(54, 158, 'あつくする', 14, WHITE)}${T(160, 158, 'ガスに でんき', 14, WHITE)}${T(266, 158, 'つぶが ひかる', 14, WHITE)}
      <ellipse cx="54" cy="196" rx="44" ry="6" fill="#d6ab78" opacity=".7"/><ellipse cx="160" cy="196" rx="48" ry="6" fill="#d6ab78" opacity=".7"/><ellipse cx="266" cy="196" rx="44" ry="6" fill="#d6ab78" opacity=".7"/>
      ${tag(54, 220, 'でんきゅう', null, null, 13)}${tag(160, 220, 'けいこうとう', null, null, 13)}${tag(266, 220, 'エルイーディー', null, null, 12)}`);
  }

  // ---------- リモコン ----------
  add('remote-basics', '320 252', 'リモコンの ボタンを おすと、さきっぽから みえない ひかりが でて、テレビの ちいさな まどに とどく', `
    ${room(252, 178, '#dfe9dc', '#c9a27c')}<rect x="20" y="24" width="60" height="46" rx="2" fill="#b0835a"/><rect x="25" y="29" width="50" height="36" fill="#fbf1d9"/><path d="M25 65L42 44L54 56L63 48L75 65Z" fill="#8fb583"/>
    ${shadow(232, 200, 90)}<rect x="150" y="160" width="162" height="38" rx="3" fill="#b0835a"/><rect x="150" y="160" width="162" height="7" rx="3" fill="#d0a377"/><path d="M231 168V197" stroke="#8a6449" stroke-width="2"/><circle cx="224" cy="182" r="2.500" fill="#6b4a35"/><circle cx="238" cy="182" r="2.500" fill="#6b4a35"/>
    <path d="M214 144H246L252 160H208Z" fill="#33373d"/><rect x="152" y="36" width="156" height="112" rx="6" fill="#33373d"/><rect x="159" y="43" width="142" height="86" rx="2" fill="#bfe0ee"/>
    <path d="M159 104Q200 86 240 100T301 94V129H159Z" fill="#8fb583"/>${sun(276, 64, 9)}<path d="M206 112C196 100 204 84 218 86C222 74 242 74 246 86C260 84 268 100 258 112Q232 122 206 112Z" fill="#fffdf8"/><circle cx="232" cy="98" r="10" fill="#4a4540"/><circle cx="228.500" cy="96" r="1.500" fill="#fffdf8"/><circle cx="235.500" cy="96" r="1.500" fill="#fffdf8"/><path d="M218 116v8M246 116v8" stroke="#4a4540" stroke-width="4" stroke-linecap="round"/>
    <rect x="166" y="133" width="18" height="10" rx="2" fill="#7a2f2a"/><rect x="168" y="135" width="8" height="3" rx="1.500" fill="#d98472"/><circle cx="175" cy="138" r="13" fill="none" stroke="#e0694e" stroke-width="2.200"/>
    <g fill="none" stroke="#e0694e" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7"><path d="M118 176L168 140"/><path d="M112 168L160 133"/><path d="M123 184L172 149"/></g>
    <path d="M0 214L38 206L78 240V252H0Z" fill="#e5b844"/><path d="M20 252L52 219L78 240V252Z" fill="#c4972c"/>
    <path d="M34 210C36 194 52 186 66 192L96 214C100 226 84 244 66 240C52 240 34 226 34 210Z" fill="#e8b993"/>
    <g transform="translate(80 208) rotate(54)"><rect x="-19" y="-48" width="42" height="104" rx="10" fill="#2a2924" opacity=".18"/><rect x="-21" y="-52" width="42" height="104" rx="10" fill="#4a4f57"/><path d="M12 -52H13Q21 -50 21 -42V42Q21 51 11 52Q15 48 15 40V-42Q15 -49 12 -52Z" fill="#33373d"/><rect x="-10" y="-56" width="20" height="7" rx="3" fill="#8d4a5a"/><circle cx="-10" cy="-39" r="4.500" fill="#e0694e"/>${[-22, -10, 2].map(y => [-11, 0, 11].map(x => `<circle cx="${x}" cy="${y}" r="3.800" fill="#fffdf8"/>`).join('')).join('')}<rect x="-13" y="13" width="10" height="18" rx="5" fill="#b7bdbf"/><rect x="3" y="13" width="10" height="18" rx="5" fill="#b7bdbf"/></g>
    <path d="M36 206C34 190 46 178 60 180L84 186C92 188 92 200 83 200L64 199C60 206 44 216 36 206Z" fill="#f3cfae"/><path d="M80 188.500Q88 189 87 194Q86 197.500 80 197Q78 192 80 188.500Z" fill="#fbe6d3"/>
    ${tag(92, 132, 'みえない ひかり', 131, 155, 12)}${tag(226, 220, 'うけとる まど', 180, 140, 13)}${tag(142, 236, 'リモコン', 74, 226, 13)}`);

  // ---------- 水の3つのすがた ----------
  {
    const cube = (x, y, s, c = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -14L14 -8V8L0 15L-14 8V-8Z" fill="#b9dcea"/><path d="M0 -14L14 -8L0 -1L-14 -8Z" fill="#f1fafc"/><path d="M0 -1L14 -8V8L0 15Z" fill="#8fc3dc"/><path d="M-10 -2V5" stroke="#fffdf8" stroke-width="2.500" stroke-linecap="round"/></g>`;
    add('steam-basics', '320 252', 'みずには こおり・みず・すいじょうきの みっつの すがたが ある。すいじょうきは めに みえず、しろい ゆげは ひえて できた みずの つぶ', `
      ${bg(252, '#6d8a96')}<path d="M0 44H320M0 88H320M0 132H320M40 0V44M120 0V44M200 0V44M280 0V44M80 44V88M160 44V88M240 44V88M40 88V132M120 88V132M200 88V132M280 88V132" stroke="#7d99a5" stroke-width="2"/>
      <rect y="178" width="320" height="74" fill="#c9a27c"/><rect y="174" width="320" height="8" fill="#e6c79e"/>
      ${shadow(46, 190, 40)}<path d="M8 164H84Q80 188 60 190H32Q12 188 8 164Z" fill="#c9634e"/><path d="M64 164H84Q80 188 60 190H50Q64 184 64 164Z" fill="#a84c39"/>${cube(30, 156, 1)}${cube(62, 157, 1)}${cube(46, 144, 1.05)}<path d="M8 164H84Q83 170 80 174Q46 180 12 174Q9 170 8 164Z" fill="#c9634e"/>
      ${shadow(122, 191, 25)}<path d="M100 130H144L139 190H105Z" fill="#dcebee" opacity=".55"/><path d="M101.500 146Q112 142 122 146T142.700 146L139 188Q122 193 105 188Z" fill="#6a98bd"/><path d="M130 146Q136 148 142.700 146L139 188Q134 190 128 190.500Q132 168 130 146Z" fill="#4f7fa8"/><path d="M108 138L111 180" stroke="#fffdf8" stroke-width="3.500" stroke-linecap="round" opacity=".85"/><ellipse cx="122" cy="130" rx="22" ry="3" fill="none" stroke="#eef6f8" stroke-width="2"/>
      <rect x="156" y="182" width="106" height="14" rx="3" fill="#3f474d"/><path d="M168 182V176H250V182" stroke="#2a2f33" stroke-width="5" fill="none"/><circle cx="209" cy="189" r="3.500" fill="#c9634e"/>
      ${[178, 192, 206, 220, 234].map(x => `<path d="M${x} 181q-4 -5 0 -10q4 5 0 10z" fill="#5f9fd0"/>`).join('')}
      <path d="M172 118Q206 84 240 118" stroke="#3f474d" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M238 150L262 122L272 128L250 166Z" fill="#c4972c"/><path d="M166 170C160 138 178 118 206 118S252 138 246 170Q206 178 166 170Z" fill="#e5b844"/><path d="M222 120C246 126 250 146 246 170Q236 173 222 174Q236 146 222 120Z" fill="#c4972c"/><path d="M178 156Q176 138 190 129" stroke="#f7e3a3" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M192 119Q206 108 220 119Z" fill="#c4972c"/><circle cx="206" cy="110" r="4.500" fill="#3f474d"/>
      ${[[272, 117, 3], [279, 110, 3.500], [274, 104, 2.500], [285, 101, 3], [282, 118, 2.500], [290, 109, 2.500], [278, 95, 2.500]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#cfe6ee" stroke-width="1.300" stroke-dasharray="2 1.500"/>`).join('')}
      <path d="M278 92C262 88 262 72 274 68C264 54 278 40 290 44C296 32 318 36 316 50C326 58 320 72 312 72C316 86 300 94 292 90Q284 94 278 92Z" fill="#fffdf8" opacity=".92"/><path d="M272 80Q280 88 290 82M284 54Q292 48 300 54" stroke="#cbd9de" stroke-width="2.500" fill="none" stroke-linecap="round"/>${[[282, 66], [296, 64], [306, 74], [292, 76], [308, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.300" fill="#8dbbd3"/>`).join('')}
      ${tag(46, 216, 'こおり', null, null, 14)}${tag(122, 216, 'みず', null, null, 14)}
      <g class="lb"><path d="M288 214L281 112" stroke="${INK}" stroke-width="1.300"/><circle cx="281" cy="112" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tag(236, 222, 'すいじょうき（みえない）')}
      ${tag(194, 48, 'しろい ゆげ', 272, 62, 13)}${T(194, 74, 'ひえて できた', 12.5, WHITE)}${T(194, 90, 'みずの つぶ', 12.5, WHITE)}`);
  }

  // ---------- ばね ----------
  {
    const coil = (x, y0, y1, n = 8, r = 19) => { const p = (y1 - y0) / n; let b = '', f = '', g = ''; for (let i = 0; i < n; i++) { const y = y0 + i * p; f += `M${x - r} ${(y).toFixed(1)}C${x - r} ${(y + p * 0.55 + 3).toFixed(1)} ${x + r} ${(y + p * 0.75 + 3).toFixed(1)} ${x + r} ${(y + p * 0.5).toFixed(1)}`; b += `M${x + r} ${(y + p * 0.5).toFixed(1)}C${x + r} ${(y + p * 0.4 - 1).toFixed(1)} ${x - r} ${(y + p * 0.75 - 1).toFixed(1)} ${x - r} ${(y + p).toFixed(1)}`; g += `M${x - r * 0.6} ${(y + p * 0.42 + 1.4).toFixed(1)}q${r * 0.3} 1.600 ${r * 0.6} 1.800`; }
      return `<path d="${b}" stroke="#5d6c75" stroke-width="3.400" fill="none"/><path d="${f}" stroke="#a9b9c0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="${g}" stroke="#eef3f3" stroke-width="1.400" fill="none" stroke-linecap="round"/>`; };
    const S = (x, y1, w) => `<path d="M${x} 40v12" stroke="#5d6c75" stroke-width="4"/>${coil(x, 52, y1)}<path d="M${x} ${y1}v12" stroke="#5d6c75" stroke-width="3.400"/><g transform="translate(${x} ${y1 + 11})"><rect x="-19" width="38" height="${w}" rx="4" fill="#c98f5e"/><path d="M9 0H15Q19 0 19 4V${w - 4}Q19 ${w} 15 ${w}H9Z" fill="#a26d42"/><path d="M-13 9H3M-13 17H-2" stroke="#e0b184" stroke-width="2.200" stroke-linecap="round"/></g>`;
    const hand = (x, y) => `<path d="M${x - 13} ${y + 72}L${x - 9} ${y + 22}H${x + 12}L${x + 16} ${y + 72}Z" fill="#c9634e"/><path d="M${x - 9} ${y + 28}C${x - 18} ${y + 18} ${x - 18} ${y + 4} ${x - 12} ${y}H${x + 10}C${x + 18} ${y + 2} ${x + 18} ${y + 18} ${x + 12} ${y + 28}Z" fill="#f3cfae"/>`;
    add('slinky-basics', '320 292', 'ばねは、ちからを かけると のび、てを はなすと もとの かたちに もどる', `
      ${bg(292, '#f3e6d6')}<path d="M0 92H320" stroke="#ead7bf" stroke-width="3"/>
      <path d="M44 122H276" stroke="#c9634e" stroke-width="2" stroke-dasharray="5 5" opacity=".65"/>
      <rect y="24" width="320" height="18" fill="#a57b52"/><rect y="24" width="320" height="6" fill="#c99a6c"/><path d="M20 35H120M150 36H290" stroke="#8a6449" stroke-width="1.500"/>
      ${[54, 160, 266].map(x => `<rect x="${x - 9}" y="39" width="18" height="6" rx="2" fill="#5d6c75"/>`).join('')}
      ${S(54, 110, 26)}${S(160, 166, 26)}${hand(160, 192)}<path d="M144 192q-6 -10 0 -13q7 1 5 13zM152 193q-3 -13 3 -14q7 1 4 14zM161 193q-3 -13 3 -14q7 2 4 14z" fill="#f3cfae"/><path d="M151 192v8M160 193v8M169 192v7" stroke="#e8b993" stroke-width="1.800" stroke-linecap="round"/>
      ${S(266, 110, 26)}${hand(266, 200)}<path d="M252 204l-7 -14q3 -5 7 0l6 11zM259 202l-3 -18q4 -5 7 0l2 17zM266 202l2 -19q5 -4 7 1l-2 18zM274 204l7 -14q5 -2 5 4l-6 14z" fill="#f3cfae"/>
      <path d="M0 256H320V292H0Z" fill="#d8bd97"/><rect y="252" width="320" height="5" fill="${WHITE}"/>
      ${arrow(120, 184, 180, 34, '#e09d62', 9)}${arrow(304, 122, 0, 34, '#5f9f7f', 9)}
      ${tag(54, 170, 'かるい', null, null, 14)}${tag(118, 210, 'のびる', null, null, 14)}${tag(228, 168, 'もどる', null, null, 14)}
      ${T(160, 280, 'ひっぱると のび、はなすと もどる', 15)}`);
  }

  // ---------- ガラスびん ----------
  add('bottle-basics', '320 252', 'ガラスびんが 3ぼん。ビールの ちゃいろい びん、ジャムの びん、ぎゅうにゅうの びん', `
    ${bg(252, '#dfe9dc')}<rect x="22" y="16" width="276" height="150" rx="3" fill="#fffdf8"/><rect x="30" y="24" width="260" height="142" fill="#cfe6ec"/>${cloud(120, 58, 0.9)}${sun(262, 50, 11)}<path d="M30 136Q90 116 160 130T290 122V166H30Z" fill="#a9c79a"/><rect x="156" y="20" width="8" height="146" fill="#fffdf8"/>
    <path d="M0 166H320V252H0Z" fill="#c9a27c"/><rect y="162" width="320" height="7" fill="#e6c79e"/><path d="M0 226H320" stroke="#b98a63" stroke-width="2"/>
    ${shadow(74, 198, 36)}<path d="M61 52H87V76C87 92 106 98 106 122V188Q106 198 96 198H52Q42 198 42 188V122C42 98 61 92 61 76Z" fill="#96602f"/><path d="M80 52H87V76C87 92 106 98 106 122V188Q106 198 96 198H84Q96 190 95 160V122C95 100 80 94 80 76Z" fill="#6e431f"/><path d="M42 134Q74 140 106 134V178Q74 184 42 178Z" fill="#fbf1d9"/><path d="M95 135.500L106 134V178L95 180Z" fill="#dccba6"/><path d="M62 144H84L82 170H64ZM84 149H90V163H83" fill="#e5b844" stroke="#e5b844" stroke-width="2.500" stroke-linejoin="round"/><path d="M60 146q0 -7 7 -6q5 -5 9 0q8 -2 9 6z" fill="#fffdf8"/><path d="M52 124C52 112 60 106 64 98M52 184V188" stroke="#d3a067" stroke-width="4.500" fill="none" stroke-linecap="round"/><rect x="59" y="42" width="30" height="12" rx="3" fill="#e5b844"/><rect x="78" y="42" width="11" height="12" rx="3" fill="#c4972c"/><path d="M64 45v8M70 45v8M76 45v8" stroke="#c4972c" stroke-width="1.500"/>
    ${shadow(166, 206, 38)}<path d="M140 116H192V122Q202 126 202 136V194Q202 206 190 206H142Q130 206 130 194V136Q130 126 140 122Z" fill="#dcecf0"/><path d="M135 142Q150 137 166 142T197 141V192Q197 201 188 201H144Q135 201 135 192Z" fill="#c9443c"/><path d="M182 143Q190 143 197 141V192Q197 201 188 201H176Q186 176 182 143Z" fill="#a03129"/><path d="M144 156q4 -5 8 0q-1 7 -4 8q-3 -1 -4 -8zM160 178q4 -5 8 0q-1 7 -4 8q-3 -1 -4 -8zM166 152q4 -5 8 0q-1 7 -4 8q-3 -1 -4 -8z" fill="#e5766a"/><path d="M138 134V188" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" opacity=".85"/><rect x="134" y="100" width="64" height="18" rx="4" fill="#5f9f7f"/><rect x="180" y="100" width="18" height="18" rx="4" fill="#46806a"/><path d="M142 104v11M152 104v11M162 104v11M172 104v11" stroke="#46806a" stroke-width="2"/>
    ${shadow(256, 200, 32)}<path d="M242 78H270V88C270 102 284 108 284 130V190Q284 200 274 200H238Q228 200 228 190V130C228 108 242 102 242 88Z" fill="#dcecf0"/><path d="M245 92H267C268 104 280 112 280 130V188Q280 196 272 196H240Q232 196 232 188V130C232 112 244 104 245 92Z" fill="#fffdf8"/><path d="M262 92H267C268 104 280 112 280 130V188Q280 196 272 196H262Q272 184 270 130C269 114 262 106 262 92Z" fill="#dfe0da"/><path d="M236 132V184" stroke="#cfe3ea" stroke-width="3" stroke-linecap="round"/><rect x="239" y="72" width="34" height="9" rx="3" fill="#eaf5f7"/><path d="M240 66H272V74H240Z" fill="#6a98bd"/><path d="M262 66H272V74H262Z" fill="#4f7fa8"/>
    ${tag(74, 218, 'ビール', null, null, 14)}${tag(166, 218, 'ジャム', null, null, 14)}${tag(260, 218, 'ぎゅうにゅう', null, null, 13)}
    ${T(160, 245, 'すなを とかした ガラスの いれもの', 14)}`);

  // ---------- ティッシュ ----------
  add('tissue-basics', '320 246', 'ティッシュの はこから 1くみ でて いる。うすい かみが 2まい かさなって 1くみ', `
    ${bg(246, '#e8c9b4')}<path d="M0 0H320V34H0Z" fill="#dfbba3"/><path d="M0 150H320V246H0Z" fill="#b0835a"/><path d="M0 146H320V154H0Z" fill="#cfa277"/><path d="M0 186H320" stroke="#a27549" stroke-width="2"/>
    ${shadow(84, 206, 78, 8)}
    <path d="M12 144L42 118H156L138 144Z" fill="#a5d0c0"/><path d="M12 144H138V204H12Z" fill="#7fb8a5"/><path d="M138 144L156 118V174L138 204Z" fill="#5b9582"/><path d="M12 144H138V149H12Z" fill="#94c7b5"/>
    <path d="M30 186q10 -22 20 0q10 -22 20 0q10 -22 20 0q10 -22 20 0" stroke="#dff0e8" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <ellipse cx="84" cy="131" rx="42" ry="7.500" fill="#3f6b5e"/>
    <path d="M62 132C54 104 62 88 58 66C72 72 80 62 90 54C96 70 110 72 122 74C108 92 116 112 106 132Q84 138 62 132Z" fill="#dbe7ea"/>
    <path d="M58 132C50 106 56 90 50 74C64 78 74 68 84 62C90 78 102 80 114 84C100 98 110 114 102 132Q80 138 58 132Z" fill="#fffdf8"/><path d="M84 62C90 78 102 80 114 84C100 98 110 114 102 132Q96 134 90 134.500Q98 100 84 62Z" fill="#e6e9e6"/><path d="M66 82Q74 104 72 130" stroke="#dfe3e0" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M196 58L300 50L310 172L206 182Z" fill="#2a2924" opacity=".13"/>
    <path d="M200 46L304 40L310 160L206 168Z" fill="#cfe1e8"/><path d="M200 46L304 40L304.600 52L201 59Z" fill="#dfecf0"/>
    <path d="M192 54L258 50C262 70 278 84 298 88L302 168L198 176Z" fill="#fffdf8"/><path d="M258 50C262 70 278 84 298 88C288 96 262 92 252 78C248 68 252 56 258 50Z" fill="#e3e7e4"/><path d="M252 78C262 92 288 96 298 88L298.600 98C280 104 254 98 252 78Z" fill="#2a2924" opacity=".08"/>
    <path d="M208 84Q230 80 246 92M206 112Q244 104 288 114M210 142Q250 134 290 146" stroke="#eceee9" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${tag(68, 38, '1くみ', 78, 84, 14)}${tag(178, 26, '1まいめ', 214, 72, 12)}${tag(278, 22, '2まいめ', 290, 62, 12)}
    ${tag(252, 194, '2まいで 1くみ', null, null, 14)}
    ${T(160, 233, 'うすい かみが 2まい かさなって いる', 14, WHITE)}`);
})();
