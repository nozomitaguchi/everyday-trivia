// ものの顔：いきもの その1（あり・ダンゴムシ・き・とり・トンボ・カモ・テントウムシ・カブトムシ・カンガルー・カエル）
(() => {
  const { INK, WHITE, bg, shadow, add } = window.AHA_SCENE;
  const face = (id, alt, svg) => add(`cover-${id}`, '320 240', alt, svg);
  const f1 = n => +n.toFixed(1);
  // つやのある 黒い目
  const eye = (x, y, r, c = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${f1(x - r * 0.32)}" cy="${f1(y - r * 0.36)}" r="${f1(r * 0.34)}" fill="${WHITE}"/>`;

  // ---------- あり ----------
  const antLegs = (c, w, l) => `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${l.map(d => `<path d="${d}"/>`).join('')}</g>`;
  face('ant', 'じめんを あるく あり', `${bg(240, '#e6d9a4')}<path d="M0 178Q80 166 170 174T320 168V240H0Z" fill="#c49a68"/><path d="M0 206Q90 196 190 204T320 200V240H0Z" fill="#b1875a"/>
    <path d="M286 172C284 140 276 118 262 104M290 172C292 130 298 104 312 88M282 172C276 156 268 146 258 142" stroke="#7fa565" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${shadow(166, 192, 108, 9, 0.18)}
    ${antLegs('#2c2421', 5.5, ['M136 132L112 160L96 184', 'M150 134L158 164L150 188', 'M160 132L196 156L214 186'])}
    <path d="M170 124C176 104 204 92 230 98C258 104 274 124 268 144C262 162 236 168 210 160C188 154 172 142 170 124Z" fill="#4a3c36"/><path d="M268 144C262 162 236 168 210 160C188 154 172 142 170 126C190 146 232 150 262 118C268 126 270 136 268 144Z" fill="#33291f"/>
    <path d="M206 99C202 116 204 140 212 160M234 98C236 116 236 144 230 163" stroke="#6b584e" stroke-width="3" fill="none"/><path d="M192 112C200 104 212 102 222 104" stroke="#a08c80" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M160 122C166 112 174 112 178 124C178 134 168 138 160 134Z" fill="#3d312c"/>
    <path d="M108 118C112 102 130 98 144 102C160 106 168 118 164 130C156 142 126 142 114 134Z" fill="#54443d"/><path d="M164 130C156 142 126 142 114 134L110 126C128 134 150 130 163 118C165 122 165 126 164 130Z" fill="#33291f"/><path d="M126 108Q136 103 146 107" stroke="#8d7a6f" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${antLegs('#54443d', 7, ['M126 134L98 152L74 188', 'M140 136L134 166L118 194', 'M154 134L180 160L190 194'])}
    <path d="M56 146L46 158L58 160M68 152L60 164L72 162" stroke="#33291f" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M50 122C48 100 68 84 90 88C110 92 120 108 114 126C108 146 88 156 70 154C58 152 51 138 50 122Z" fill="#54443d"/><path d="M114 126C108 146 88 156 70 154C60 152 54 144 52 134C72 146 98 136 112 108C116 114 116 120 114 126Z" fill="#33291f"/><path d="M66 102Q76 93 90 95" stroke="#8d7a6f" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M70 92L62 58L34 70M82 88L88 50L60 38" stroke="#54443d" stroke-width="5.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="78" cy="117" rx="9" ry="10.500" fill="${WHITE}"/>${eye(75.5, 118, 6)}<circle cx="92" cy="133" r="5" fill="#c98a78" opacity=".75"/>`);

  // ---------- ダンゴムシ ----------
  // 殻：ドームに、後ろへ重なる板のふち（かげ＋光）を入れる。(cx, base) が下のまんなか
  const shell = (cx, base, w, h, n) => {
    const at = k => { const t = -1 + 2 * k / n, a = t * 1.35; return [cx + w * Math.sin(a) * 0.99, base - 6 - (h - 6) * Math.cos(a), cx + w * t]; };
    const rim = Array.from({ length: n }, (_, i) => { const b1 = at(i + 1)[2], b0 = at(i)[2]; return `Q${f1((b0 + b1) / 2 + 2)} ${base + 11} ${f1(b1)} ${base}`; }).join('');
    const ribs = Array.from({ length: n - 1 }, (_, i) => { const [x, y, b] = at(i + 1), k = (x - cx) / w * 12 + 7, d = `C${f1(x + k)} ${f1(y + h * 0.3)} ${f1(b + k)} ${f1(base - h * 0.3)} ${f1(b)} ${base}`; return `<path d="M${f1(x)} ${f1(y)}${d}" stroke="#4d585e" stroke-width="3.400" fill="none"/>${i < n - 2 ? `<path transform="translate(3 .5)" d="M${f1(x)} ${f1(y)}${d}" stroke="#aab5b9" stroke-width="2" fill="none" opacity=".8"/>` : ''}`; }).join('');
    return `<path d="M${cx - w} ${base}C${cx - w} ${f1(base - h * 0.75)} ${f1(cx - w * 0.5)} ${base - h} ${cx} ${base - h}S${cx + w} ${f1(base - h * 0.75)} ${cx + w} ${base}Z" fill="#808d93"/><path d="M${cx - w} ${base}${rim}C${cx + w} ${f1(base - h * 0.6)} ${f1(cx + w * 0.8)} ${f1(base - h * 0.85)} ${f1(cx + w * 0.55)} ${f1(base - h * 0.88)}C${f1(cx + w * 0.8)} ${f1(base - h * 0.3)} ${cx} ${f1(base - h * 0.2)} ${cx - w} ${f1(base - h * 0.16)}Z" fill="#66737a"/>${ribs}<path d="M${f1(cx - w * 0.62)} ${f1(base - h * 0.76)}Q${f1(cx - w * 0.4)} ${f1(base - h * 0.93)} ${f1(cx - w * 0.1)} ${f1(base - h * 0.93)}" stroke="#d3dadc" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>`;
  };
  face('pill-bug', 'あるく ダンゴムシと、まるく なった ダンゴムシ', `${bg(240, '#b7cf9d')}<path d="M0 172Q90 160 180 170T320 164V240H0Z" fill="#a37a56"/><path d="M0 210Q80 200 180 208T320 204V240H0Z" fill="#8f6947"/>
    <path d="M196 92C214 52 262 40 300 52C296 92 250 116 204 100Z" fill="#7fa565"/><path d="M196 92C226 84 262 70 300 52C296 92 250 116 204 100Z" fill="#668c50"/><path d="M190 98C222 88 258 72 292 56" stroke="#b7cf9d" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${shadow(130, 190, 88, 8, 0.2)}${shadow(246, 200, 36, 7, 0.2)}
    <path d="M78 178l-6 14M94 180l-5 14M110 181l-4 14M126 181l-2 14M142 181l2 14M158 180l5 14M174 178l7 13" stroke="#4a4f52" stroke-width="5" stroke-linecap="round"/>
    <path d="M62 160L40 150L30 162M66 154L46 136L32 142" stroke="#4a4f52" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M52 172C48 156 56 144 72 142V180C62 182 54 180 52 172Z" fill="#647077"/>${shell(130, 178, 74, 78, 9)}
    ${eye(62, 159, 4.6)}
    <g transform="translate(246 164)"><circle r="36" fill="#7f8c92"/><path d="M22 -28A36 36 0 0 1 -26 25C0 30 26 8 22 -28Z" fill="#5d686e"/>
    ${[-26, -15, -4, 7, 18].map((x, i) => `<path d="M${x} ${-f1(Math.sqrt(1296 - x * x))}Q${x + 13} 0 ${x} ${f1(Math.sqrt(1296 - x * x))}" stroke="${i < 2 ? '#a9b4b8' : '#4d575c'}" stroke-width="2.600" fill="none"/>`).join('')}<path d="M-22 -16C-18 -24 -10 -29 -2 -30" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/></g>`);

  // ---------- き ----------
  const blobs = (c, l) => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  face('tree', 'のはらに たつ おおきな き', `${bg(240, '#bfe0e6')}<path d="M28 62q4 -13 18 -10q8 -13 22 -4q14 -2 13 14H30zM246 46q4 -11 16 -8q8 -11 20 -2q12 -1 12 10H248z" fill="${WHITE}" opacity=".85"/>
    <path d="M0 184Q70 160 160 170T320 160V240H0Z" fill="#a9cb8d"/><path d="M0 204Q90 188 180 196T320 190V240H0Z" fill="#8fb874"/>${shadow(172, 207, 84, 9, 0.18)}
    <path d="M142 118C146 150 144 180 118 206C132 204 138 204 144 208C152 202 166 202 172 209C180 203 192 204 206 207C180 184 176 152 182 118Z" fill="#94694a"/><path d="M162 118H182C176 152 180 184 206 207C192 204 180 203 172 209C164 180 160 150 162 118Z" fill="#754f36"/><path d="M152 134C153 154 151 172 145 188" stroke="#b58a67" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${blobs('#3f7d5b', [[96, 112, 34], [226, 112, 36], [160, 118, 38], [128, 130, 24], [196, 130, 26]])}
    <path d="M152 132L116 100M170 132L206 104" stroke="#754f36" stroke-width="9" stroke-linecap="round"/>
    ${blobs('#559a6e', [[88, 98, 32], [122, 70, 38], [172, 64, 40], [214, 90, 36], [150, 104, 38], [104, 112, 28]])}
    ${blobs('#74b584', [[84, 88, 20], [116, 58, 26], [160, 50, 26], [142, 88, 22], [200, 76, 18]])}
    ${blobs('#9bcf9c', [[110, 48, 10], [150, 40, 11], [78, 80, 7], [134, 80, 8]])}
    ${[[44, 214], [256, 208], [274, 216], [70, 222]].map(([x, y], i) => `<path d="M${x} ${y}v-9" stroke="#5f8f4f" stroke-width="2.500"/><circle cx="${x}" cy="${y - 11}" r="4" fill="${i % 2 ? '#f0cf73' : WHITE}"/>`).join('')}`);

  // ---------- とり（スズメ） ----------
  face('bird', 'えだに とまった スズメ', `${bg(240, '#f2d7a0')}
    <path d="M0 196C70 186 150 200 320 178V190C200 212 90 206 0 212Z" fill="#8a6246"/><path d="M0 206C90 200 200 206 320 184V190C200 212 90 206 0 212Z" fill="#6d4b34"/>
    ${[[34, 190, -36], [58, 188, -70], [286, 178, -110], [300, 180, -50]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C10 -14 28 -14 38 0C28 12 10 12 0 0Z" fill="#7fae74"/><path d="M0 0H38C28 12 10 12 0 0Z" fill="#639359"/></g>`).join('')}
    <path d="M208 142L276 172L284 158L222 116Z" fill="#6b4a35"/><path d="M214 128L284 158L280 164L212 138Z" fill="#8a6246"/>
    <path d="M102 78C80 104 82 152 116 176C150 196 206 184 228 150C238 130 226 104 200 92C176 82 130 60 102 78Z" fill="#f6ead3"/><path d="M116 176C150 196 206 184 228 150C214 160 180 172 150 168C124 166 104 150 94 132C94 150 102 166 116 176Z" fill="#dcc8a6"/>
    <path d="M150 92C182 78 226 96 240 134C248 154 240 162 226 156C196 160 158 146 146 122C140 110 140 98 150 92Z" fill="#a4714a"/><path d="M146 122C158 146 196 160 226 156C240 162 248 154 240 134C232 142 200 146 176 134C160 126 150 118 146 108Z" fill="#7d5236"/>
    <path d="M160 112Q178 128 204 130M172 104Q190 116 216 118" stroke="#5a3a26" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M156 126Q176 144 206 146" stroke="#f6ead3" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M74 84C74 54 98 36 126 38C156 40 174 62 170 90C166 112 148 122 124 122C96 122 76 108 74 84Z" fill="${WHITE}"/><path d="M170 90C166 112 148 122 124 122C112 122 102 119 94 114C124 118 150 104 156 78Z" fill="#eadcc2"/>
    <path d="M74 80C74 52 98 34 126 36C158 38 176 62 170 92C164 100 156 98 152 90C150 78 140 72 124 72C104 72 86 72 74 80Z" fill="#a85c36"/><path d="M126 36C158 38 176 62 170 92C164 100 156 98 152 90C160 70 148 48 126 36Z" fill="#874524"/><path d="M92 54Q104 43 120 44" stroke="#c98558" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="136" cy="95" rx="10" ry="8.500" fill="#3f322b"/><path d="M74 104C80 98 90 100 96 106C96 118 90 126 84 124C78 118 74 112 74 104Z" fill="#3f322b"/>
    <path d="M78 78L50 92L80 100Q88 90 78 78Z" fill="#4a4543"/><path d="M50 92L80 100Q84 95 83 89Z" fill="#2f2b2a"/>
    ${eye(101, 82, 7.5)}
    <path d="M136 178V198M160 178V197M128 200q6 -6 12 0M152 199q6 -6 12 0" stroke="#d08f62" stroke-width="5" fill="none" stroke-linecap="round"/>`);

  // ---------- トンボ（アキアカネ） ----------
  const wing = (d, spot, vein) => `<path d="${d}" fill="${WHITE}" opacity=".78"/><path d="${vein}" stroke="#a9b9bd" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="${spot}" stroke="#8a4a3a" stroke-width="6" stroke-linecap="round"/>`;
  const half = `${wing('M8 -26C40 -52 92 -66 112 -54C122 -44 84 -20 10 -14Z', 'M92 -56L102 -55', 'M12 -22C44 -42 80 -52 108 -50M14 -18C46 -30 80 -38 100 -40M44 -40L50 -25M66 -48L72 -32M86 -52L88 -38')}${wing('M8 -10C46 -16 96 -12 106 4C108 20 62 22 10 2Z', 'M94 -3L101 1', 'M12 -5C46 -8 80 -4 102 6M14 -1C46 2 74 10 92 12M42 -8L46 6M66 -7L66 11M84 -3L82 12')}`;
  face('dragonfly', 'はねを ひろげた あかとんぼ', `${bg(240, '#8fb9cf')}<path d="M0 206Q80 190 170 200T320 192V240H0Z" fill="#d8bb72"/>
    ${[[28, 0], [44, 10], [292, -4], [306, 6]].map(([x, d]) => `<path d="M${x} 236C${x + 2} 190 ${x + d} 160 ${x + d - 6} 132" stroke="#b89a56" stroke-width="3" fill="none"/>${[[-30, 34], [-20, 40], [-10, 45], [0, 46], [10, 44], [20, 38]].map(([r, l]) => `<path transform="translate(${x + d - 6} 140) rotate(${r})" d="M0 0Q4 ${f1(-l * 0.7)} -7 ${-l}" stroke="#f6e8c2" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}`).join('')}
    <g transform="translate(160 98) rotate(18)">${half}<g transform="scale(-1 1)">${half}</g>
    <path d="M-7 8C-9 40 -6 80 -5 104Q0 112 5 104C6 80 9 40 7 8Z" fill="#cf5a4a"/><path d="M1 8H7C9 40 6 80 5 104Q3 109 0 109C3 76 3 40 1 8Z" fill="#a83d31"/><path d="M-7.500 28H7.500M-7 46H7M-6.600 64H6.600M-6 82H6" stroke="#8e3026" stroke-width="2.400"/>
    <path d="M-14 -20C-14 -34 -8 -38 0 -38S14 -34 14 -20C14 -4 10 12 0 14C-10 12 -14 -4 -14 -20Z" fill="#c2654a"/><path d="M4 -38C12 -36 14 -30 14 -20C14 -4 10 12 0 14C8 0 9 -20 4 -38Z" fill="#96402e"/><path d="M-7 -28Q-9 -16 -6 -4" stroke="#e59a80" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="-9" cy="-48" r="13" fill="#a83d31"/><circle cx="9" cy="-48" r="13" fill="#8e3026"/><path d="M-6 -40Q0 -34 6 -40V-50H-6Z" fill="#cf5a4a"/><circle cx="-13" cy="-53" r="4" fill="#eba99a"/><circle cx="5" cy="-53" r="4" fill="#d98472"/></g>`);

  // ---------- カモ（マガモの オス） ----------
  face('duck', 'みずに うかぶ カモ', `${bg(240, '#cfe0c0')}<path d="M0 132Q80 122 170 128T320 124V240H0Z" fill="#6fa3bb"/><path d="M0 132Q80 122 170 128T320 124V138Q200 142 0 144Z" fill="#8dbacd"/>
    <path d="M286 130C284 100 288 70 298 46M298 130C300 104 306 88 316 72M274 130C272 110 266 96 256 86" stroke="#6f9457" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M297 52V34M314 76V60" stroke="#8a6246" stroke-width="9" stroke-linecap="round"/>
    <path d="M64 184Q160 210 262 180Q240 216 160 216T64 184Z" fill="#5488a2"/>
    <path d="M258 150C274 146 284 134 286 122C272 122 258 128 248 138Z" fill="${WHITE}"/><path d="M252 132C254 118 266 112 270 118C274 126 264 132 256 138Z" fill="#33322e"/>
    <path d="M104 120C84 140 82 172 108 186C146 202 214 198 244 178C262 164 264 146 252 134C220 128 190 112 156 114Z" fill="#d8d4c8"/><path d="M108 186C146 202 214 198 244 178C262 164 264 146 252 134C250 156 200 178 150 176C122 176 100 168 92 156C92 170 98 180 108 186Z" fill="#b3aea0"/>
    <path d="M92 142C104 128 124 118 142 120C146 146 140 172 126 190C116 190 106 186 100 180C90 170 88 154 92 142Z" fill="#8a5638"/><path d="M126 190C116 190 106 186 100 180C96 176 93 170 91 164C112 168 130 152 142 124C146 148 140 174 126 190Z" fill="#6d4129"/>
    <path d="M150 126C184 112 228 124 248 146C234 168 196 176 168 166C150 158 142 140 150 126Z" fill="#a89f8c"/><path d="M168 166C196 176 234 168 248 146C228 156 196 158 164 144C160 142 152 138 148 136C148 148 156 160 168 166Z" fill="#857c6a"/><path d="M178 157L216 158L210 169L184 168Z" fill="#4f7fb0"/><path d="M178 157L216 158L215 161H179Z" fill="${WHITE}"/><path d="M170 136Q194 132 218 140" stroke="#cbc4b2" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M90 126C104 134 126 134 140 126L139 116H93Z" fill="${WHITE}"/>
    <path d="M94 120C74 108 64 90 68 70C72 48 92 36 112 40C136 44 146 66 142 88C140 100 140 110 140 120Q116 130 94 120Z" fill="#3f8a68"/><path d="M112 40C136 44 146 66 142 88C140 100 140 110 140 120Q126 126 112 125C128 100 132 66 112 40Z" fill="#2b684c"/><path d="M80 66C84 54 94 48 104 48" stroke="#7fc0a0" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M72 74C60 80 48 88 38 88C32 90 34 100 42 102C58 106 72 104 82 98C86 88 82 76 72 74Z" fill="#ecc04f"/><path d="M36 95C54 98 70 94 83 90C84 93 83 96 82 98C72 104 58 106 42 102C38 101 35 98 36 95Z" fill="#c99a35"/>
    ${eye(98, 72, 6.5, '#1f2a26')}
    <path d="M30 172q14 -6 28 0M262 196q14 -6 28 0M40 218q12 -5 24 0M218 224q12 -5 24 0" stroke="#cde2e8" stroke-width="3.500" fill="none" stroke-linecap="round"/>`);

  // ---------- テントウムシ ----------
  face('ladybug', 'はっぱの うえの テントウムシ', `${bg(240, '#f0d488')}
    <path d="M10 214C20 120 110 60 312 66C306 170 190 236 10 214Z" fill="#7fb077"/><path d="M10 214C96 178 204 118 312 66C306 170 190 236 10 214Z" fill="#639a60"/><path d="M4 220C96 178 204 120 306 70" stroke="#b5d6a2" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M84 184L76 136M124 164L122 104M236 104L262 128M196 126L226 160M150 150L180 186" stroke="#b5d6a2" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <g transform="translate(158 128) rotate(-32)"><ellipse cx="6" cy="12" rx="84" ry="68" fill="#2a2924" opacity=".18"/>
    <path d="M-44 -50L-58 -74L-74 -76M0 -60L2 -84L-10 -94M44 -48L62 -68L60 -82M-44 50L-58 74L-74 76M0 60L2 84L-10 94M44 48L62 68L60 82" stroke="#33302c" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-84 -12C-96 -18 -102 -26 -104 -36M-84 12C-96 18 -102 26 -104 36" stroke="#33302c" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="-76" cy="0" rx="20" ry="24" fill="#33302c"/><path d="M-42 -44C-66 -42 -80 -22 -80 0S-66 42 -42 44Z" fill="#45403a"/><path d="M-60 -36C-70 -30 -76 -22 -78 -12C-68 -14 -60 -22 -56 -36ZM-60 36C-70 30 -76 22 -78 12C-68 14 -60 22 -56 36Z" fill="${WHITE}"/>
    <path d="M78 0C78 38 46 64 8 64C-24 64 -48 40 -52 0C-48 -40 -24 -64 8 -64C46 -64 78 -38 78 0Z" fill="#d5604c"/><path d="M78 0C78 38 46 64 8 64C-24 64 -48 40 -52 4C-20 40 44 36 66 -34C74 -24 78 -12 78 0Z" fill="#b04335"/>
    <path d="M-52 0H78" stroke="#33302c" stroke-width="4"/><ellipse cx="-44" cy="0" rx="15" ry="13" fill="#33302c"/><g fill="#33302c"><ellipse cx="-8" cy="-34" rx="12" ry="11"/><ellipse cx="-8" cy="34" rx="12" ry="11"/><ellipse cx="24" cy="-22" rx="12" ry="10"/><ellipse cx="24" cy="22" rx="12" ry="10"/><ellipse cx="46" cy="-40" rx="9" ry="8"/><ellipse cx="46" cy="40" rx="9" ry="8"/></g>
    <path d="M-28 -44C-18 -53 -4 -57 10 -57" stroke="#f0a898" stroke-width="7" fill="none" stroke-linecap="round"/></g>`);

  // ---------- カブトムシ ----------
  const leg = 'M30 -8L62 -26L72 -58M34 16L74 14L92 40M28 40L58 62L62 96';
  face('beetle', 'きの みきに とまった カブトムシ', `${bg(240, '#a5c79f')}<path d="M70 0H256C246 60 250 180 262 240H58C70 170 78 70 70 0Z" fill="#d2ab7c"/><path d="M206 0H256C246 60 250 180 262 240H214C200 170 198 70 206 0Z" fill="#b98d5f"/><path d="M96 0C100 70 90 160 84 240M232 0C224 80 230 170 238 240M120 176C118 200 114 220 112 240M118 0C120 20 118 40 114 56" stroke="#a87c50" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g transform="translate(160 134) rotate(10) scale(.9)"><path d="M-40 -14C-44 40 -26 82 8 82S54 40 48 -10Z" fill="#2a2924" opacity=".2"/>
    ${[1, -1].map(s => `<g transform="scale(${s} 1)"><path d="${leg}" stroke="#4b2c20" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M72 -58l-7 -8M72 -58l7 -7M92 40l2 10M92 40l10 4M62 96l-5 9M62 96l7 8" stroke="#4b2c20" stroke-width="4" stroke-linecap="round"/></g>`).join('')}
    <path d="M-40 2C-46 44 -28 76 0 76S46 44 40 2Z" fill="#8a4e34"/><path d="M0 0H40C46 44 28 76 0 76Z" fill="#6b3825"/><path d="M0 2V75" stroke="#4b2c20" stroke-width="3"/><path d="M-28 14C-31 32 -28 46 -20 58" stroke="#c08463" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-9 2H9L0 16Z" fill="#4b2c20"/>
    <path d="M-36 4C-44 -18 -30 -38 0 -38S44 -18 36 4Q0 14 -36 4Z" fill="#75402b"/><path d="M8 -38C34 -36 43 -18 36 4Q20 9 4 9C22 -4 22 -24 8 -38Z" fill="#54301f"/><path d="M-26 -12Q-22 -26 -8 -30" stroke="#b57858" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-5 -20L-3 -46L-10 -54L0 -52L10 -54L3 -46L5 -20Z" fill="#4b2c20"/>
    <path d="M-17 -36C-18 -50 -10 -58 0 -58S18 -50 17 -36Q0 -30 -17 -36Z" fill="#5f3423"/><circle cx="-15" cy="-46" r="5" fill="#2a1c16"/><circle cx="15" cy="-46" r="5" fill="#2a1c16"/><circle cx="-16.500" cy="-47.500" r="1.600" fill="${WHITE}"/><circle cx="13.500" cy="-47.500" r="1.600" fill="${WHITE}"/>
    <path d="M-7 -54L-4.500 -82C-14 -84 -22 -90 -26 -100C-28 -106 -20 -106 -17 -102C-13 -95 -7 -92 0 -92S13 -95 17 -102C20 -106 28 -106 26 -100C22 -90 14 -84 4.500 -82L7 -54Z" fill="#75402b"/><path d="M1 -92C7 -92 13 -95 17 -102C20 -106 28 -106 26 -100C22 -90 14 -84 4.500 -82L7 -54H1Z" fill="#54301f"/></g>`);

  // ---------- カンガルー ----------
  face('kangaroo', 'おなかの ふくろに こどもを いれた カンガルー', `${bg(240, '#f0cf96')}<circle cx="262" cy="56" r="22" fill="#e9a35e" opacity=".75"/><path d="M0 176Q90 162 180 172T320 164V240H0Z" fill="#cf9a5e"/><path d="M0 206Q100 196 200 204T320 200V240H0Z" fill="#b98550"/>
    <path d="M30 176c-8 -16 -8 -28 -14 -36M34 176c0 -18 4 -30 10 -40M38 176c6 -10 12 -16 20 -20" stroke="#93934f" stroke-width="5" fill="none" stroke-linecap="round"/>${shadow(178, 206, 92, 8, 0.2)}
    <path d="M196 156C222 170 238 196 284 196C292 196 292 206 284 208C240 214 206 206 184 184Z" fill="#a8663f"/><path d="M190 186C212 204 246 206 288 200C290 204 288 208 284 208C240 214 206 206 184 184Z" fill="#8a4f2e"/>
    <path d="M124 82C128 74 146 72 152 80C176 98 208 124 210 160C210 184 190 200 164 198C138 196 124 176 122 150C121 124 118 100 124 82Z" fill="#c07d4f"/><path d="M152 80C176 98 208 124 210 160C210 184 190 200 164 198C184 176 186 128 152 80Z" fill="#a8663f"/>
    <path d="M123 96C130 108 146 128 146 152C146 172 140 184 134 186C126 176 122 164 122 150C121 130 119 110 123 96Z" fill="#edd0a8"/>
    <path d="M118 116L116 96C125 98 131 106 130 118ZM130 118L140 101C146 107 145 116 138 123Z" fill="#b9784c"/><path d="M146 146C148 124 138 112 124 113C112 113 106 121 104 128C96 132 88 138 88 143C91 150 102 149 112 148L118 156Z" fill="#dfac7c"/><path d="M146 146C148 128 142 116 132 114C138 126 130 138 112 141C102 143 94 143 88 142C91 150 102 149 112 148L118 156Z" fill="#c78f60"/><path d="M88 143C86 138 91 135 97 136C98 140 95 143 91 144Z" fill="#4a332a"/>${eye(115, 128, 3.6)}
    <path d="M104 146Q124 158 150 142C156 160 152 178 138 182C118 180 106 166 104 146Z" fill="#dcb081"/><path d="M104 146Q124 158 150 142L151 150Q126 165 105 154Z" fill="#f6e3c4"/>
    <path d="M148 146C164 132 194 138 204 160C210 178 196 192 180 194L124 198C112 199 100 202 92 206C82 208 80 200 88 196C104 188 130 184 146 176C140 166 140 154 148 146Z" fill="#c98a5c"/><path d="M204 160C210 178 196 192 180 194L124 198C112 199 100 202 92 206C86 207 83 204 84 200C110 194 150 194 170 184C188 176 196 164 192 146C198 150 202 154 204 160Z" fill="#a8663f"/>
    <path d="M136 86C128 98 114 96 102 88" stroke="#a8663f" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M148 88C144 106 122 108 106 97" stroke="#c98a5c" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M100 87l-6 -2M103 97l-7 -1M104 100l-6 3" stroke="#6d3f26" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M126 46C122 30 126 18 134 12C142 20 144 34 140 48Z" fill="#a8663f"/><path d="M138 48C142 32 152 22 162 20C164 32 158 46 148 56Z" fill="#c07d4f"/><path d="M144 46C148 36 153 30 158 27C158 36 154 44 148 50Z" fill="#e5a995"/>
    <path d="M150 88C158 72 158 54 146 46C134 38 118 42 110 52C100 58 86 64 80 70C76 78 82 86 92 86C104 88 118 88 124 90Z" fill="#c98a5c"/><path d="M150 88C158 72 158 54 146 46C148 62 138 74 120 78C106 82 90 82 79 78C81 83 86 86 92 86C104 88 118 88 124 90Z" fill="#a8663f"/><path d="M80 70C76 66 82 62 90 62C94 66 90 72 84 74Z" fill="#4a332a"/>
    ${eye(116, 60, 5.4)}`);

  // ---------- カエル ----------
  const side = `<path d="M36 34C70 24 100 44 98 72C96 86 78 90 58 88C40 84 30 60 36 34Z" fill="#6fae62"/><path d="M98 72C96 86 78 90 58 88C46 86 38 74 35 60C56 78 82 70 90 50C96 56 98 64 98 72Z" fill="#528c4c"/><path d="M54 84L104 90M58 86L98 98M56 88L84 102" stroke="#6fae62" stroke-width="7" stroke-linecap="round"/><g fill="#92c57f"><circle cx="106" cy="90" r="5.500"/><circle cx="100" cy="99" r="5.500"/><circle cx="86" cy="103" r="5.500"/></g>`;
  const arm = `<path d="M26 40C38 54 38 74 28 90" stroke="#5f9f57" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M28 90L12 102M28 92L25 107M30 90L40 104" stroke="#5f9f57" stroke-width="6" stroke-linecap="round"/><g fill="#92c57f"><circle cx="11" cy="103" r="5"/><circle cx="25" cy="108" r="5"/><circle cx="41" cy="105" r="5"/></g>`;
  face('frog', 'はっぱの うえに すわった カエル', `${bg(240, '#79b0c0')}<path d="M0 60Q80 48 160 56T320 50V0H0Z" fill="#a8d0d4"/>
    <path d="M20 196C20 172 82 156 162 156S304 172 304 196S242 230 162 230S20 218 20 196Z" fill="#4d8259"/><path d="M20 190C20 166 82 150 162 150S304 166 304 190S242 222 162 222S20 212 20 190Z" fill="#7bb27a"/><path d="M162 190L60 168M162 190L38 200M162 190L112 220M162 190L214 220M162 190L286 200M162 190L262 168" stroke="#a5cf9a" stroke-width="3" stroke-linecap="round"/>
    ${shadow(160, 198, 92, 13, 0.18)}
    <g transform="translate(160 94)">${side}<g transform="scale(-1 1)">${side}</g>
    <path d="M-46 4C-50 50 -34 94 0 94S50 50 46 4Z" fill="#6fae62"/><path d="M-34 20C-38 58 -24 88 0 88S38 58 34 20Z" fill="#f0ecc8"/><path d="M34 20C38 58 24 88 0 88C-6 88 -12 86 -17 81C14 78 26 50 24 20Z" fill="#dad3a4"/>
    ${arm}<g transform="scale(-1 1)">${arm}</g>
    <path d="M-62 -4C-62 -34 -36 -48 0 -48S62 -34 62 -4C62 20 34 36 0 36S-62 20 -62 -4Z" fill="#7fbd6e"/><path d="M62 -4C62 20 34 36 0 36S-62 20 -62 -4C-40 22 34 22 58 -20C61 -15 62 -10 62 -4Z" fill="#5f9f57"/><path d="M-60 4C-40 12 40 12 60 4C56 24 32 36 0 36S-56 24 -60 4Z" fill="#f0ecc8"/><path d="M-60 3C-36 14 36 14 60 3" stroke="#3f6f3d" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${[-34, 34].map(x => `<circle cx="${x}" cy="-42" r="21" fill="${x < 0 ? '#7fbd6e' : '#6fae62'}"/><circle cx="${x}" cy="-43" r="15" fill="#f2cf6b"/><ellipse cx="${x}" cy="-43" rx="11" ry="8.500" fill="${INK}"/><circle cx="${x - 4}" cy="-47" r="3.200" fill="${WHITE}"/>`).join('')}
    <circle cx="-6" cy="-16" r="1.800" fill="#3f6f3d"/><circle cx="6" cy="-16" r="1.800" fill="#3f6f3d"/><ellipse cx="-44" cy="-4" rx="8" ry="5" fill="#e3aab2" opacity=".8"/><ellipse cx="44" cy="-4" rx="8" ry="5" fill="#e3aab2" opacity=".8"/></g>`);
})();
