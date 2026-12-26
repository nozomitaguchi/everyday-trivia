// 場面の図：なみだの れきし・なみだの ことば・かぜの じょうきどう
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#e6b58e', HR = '#5a4334';
  const g = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${c}</g>`;
  const line = (d, c, w, more = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
  const tear = (x, y, s = 1) => g(x, y, s, `<path d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -10 6C-10 1 -7 -4 0 -14Z" fill="#8cc3dd"/><path d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -5 14.500C4 12 6 0 0 -14Z" fill="#6aa9c9"/><ellipse cx="-4" cy="4" rx="2.200" ry="4" fill="${WHITE}"/>`);
  const brain = (x, y, s) => g(x, y, s, `<path d="M-22 10C-32 4 -28 -10 -18 -12C-14 -20 0 -20 4 -14C14 -20 26 -12 24 -4C32 2 26 12 16 12C8 16 -14 16 -22 10Z" fill="#eab0b4"/>${line('M1 -14V12M-18 -4Q-10 -6 -10 2M10 -8Q18 -8 16 0M-8 8Q-4 4 -8 0', '#cf858c', 2.4)}`);
  const clock = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8a6449"/><circle cx="${x}" cy="${y}" r="${r - 4}" fill="${WHITE}"/><path d="M${x} ${y}L${(x + (r - 9) / 2).toFixed(1)} ${(y - (r - 9) * 0.866).toFixed(1)}A${r - 9} ${r - 9} 0 0 0 ${x} ${y - r + 9}Z" fill="#f2cf6b"/>${line(`M${x} ${y}V${y - r + 8}M${x} ${y}L${(x + (r - 9) / 2).toFixed(1)} ${(y - (r - 9) * 0.866).toFixed(1)}`, HR, 2.2)}<circle cx="${x}" cy="${y}" r="2.200" fill="#c9634e"/>`;
  // 目の大写し。右が耳がわ。黒目が (x, y)
  const eye = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-172 -112)">${o.brow === false ? '' : `<path d="M90 52C130 28 200 22 262 46C268 50 264 56 256 54C200 40 140 42 98 60C88 62 84 58 90 52Z" fill="${HR}"/>`}<path d="M84 118C112 78 200 66 252 112C216 150 126 156 84 118Z" fill="${WHITE}"/><path d="M84 118C112 78 200 66 252 112L246 117C204 88 124 92 94 124Z" fill="#dfe2de"/><path d="M84 118Q94 108 102 114Q104 124 98 128Z" fill="#eda9a0"/><circle cx="172" cy="112" r="28" fill="#8a5b38"/><path d="M172 84A28 28 0 0 1 172 140A34 34 0 0 0 172 84Z" fill="#6d4529"/><circle cx="172" cy="112" r="13" fill="${INK}"/><circle cx="162" cy="102" r="6" fill="${WHITE}"/>${line('M80 119C108 74 202 60 256 111', HR, 6.5)}${line('M246 100l11 -4M253 107l12 -2', HR, 4.5)}${line('M96 84C130 58 190 52 232 72M254 113C216 154 124 162 82 120', '#dca07c', 3)}${o.gland ? `<path d="M226 66C244 58 268 66 274 82C276 94 262 98 250 92C240 86 222 80 226 66Z" fill="#e38f8a"/>${line('M234 70q6 -3 9 3M248 72q7 -2 9 4M259 84q5 -2 7 2', '#f5c0ba', 3.5)}${line('M240 84C236 90 232 94 226 97M250 92C247 98 243 102 237 105', '#5a9cc0', 4)}` : ''}</g>`;
  // 正面の人の胸から上。(x, y) は顔のまんなか
  const bust = (x, y, s, o = {}) => {
    const { hair = HR, top = '#6a98bd', dark = '#4f7fa8', eyes = 'open', style = 'short', beard = '', mouth = 'M-8 26Q0 32 8 26', neck = '', over = '', skin = SK, look = 0, brow = '' } = o;
    const hi = { [HR]: '#7d604c', '#3f3834': '#6a5f58' }[hair] || WHITE;
    const back = style === 'long' ? `<path d="M-58 -6C-62 -52 -34 -70 0 -70S62 -52 58 -6C58 26 64 48 56 64H-56C-64 48 -58 26 -58 -6Z" fill="${hair}"/>` : style === 'bun' ? `<circle cy="-74" r="17" fill="${hair}"/>` : '';
    const cap = style === 'bald' ? `<path d="M-53 8C-60 -8 -56 -28 -45 -34C-47 -20 -46 -8 -46 6ZM53 8C60 -8 56 -28 45 -34C47 -20 46 -8 46 6Z" fill="${hair}"/>${line('M-28 -36C-20 -44 -12 -46 -4 -46', '#fbe6d2', 6)}`
      : `<path d="M-52 4C-60 -44 -36 -70 0 -70S60 -44 52 4C51 -8 50 -14 46 -20C16 -14 -16 -14 -46 -20C-50 -14 -51 -8 -52 4Z" fill="${hair}"/>${line('M-38 -44C-30 -55 -18 -61 -4 -62', hi, 6, ' opacity=".55"')}`;
    const ey = eyes === 'open' ? [-19, 19].map(a => `<ellipse cx="${a + look}" cy="2" rx="5" ry="6.200" fill="${INK}"/><circle cx="${a + look - 1.5}" cy="-.5" r="1.900" fill="${WHITE}"/>`).join('')
      : eyes === 'shut' ? line('M-27 1Q-19 8 -11 1M27 1Q19 8 11 1', INK, 3.2) : line('M-25 -4L-14 2L-25 8M25 -4L14 2L25 8', INK, 3.4);
    return g(x, y, s, `<path d="M-66 122C-66 80 -40 66 0 66S66 80 66 122Z" fill="${top}"/><path d="M34 70C56 78 66 92 66 122H30C40 102 42 84 34 70Z" fill="${dark}"/>${back}<path d="M-15 40H15V66Q0 80 -15 66Z" fill="${SD}"/>${neck}<ellipse cx="-49" cy="6" rx="10" ry="13" fill="${skin}"/><ellipse cx="49" cy="6" rx="10" ry="13" fill="${SD}"/><path d="M-49 -8C-49 -40 -28 -56 0 -56S49 -40 49 -8C49 30 28 50 0 50S-49 30 -49 -8Z" fill="${skin}"/><path d="M40 -36C46 -28 49 -20 49 -8C49 30 28 50 0 50C-10 50 -19 47 -27 42C14 44 46 12 40 -36Z" fill="${SD}" opacity=".6"/><circle cx="-31" cy="18" r="8" fill="#eda9a0" opacity=".7"/><circle cx="31" cy="18" r="8" fill="#eda9a0" opacity=".7"/>${beard ? `<path d="M-50 2C-52 40 -32 72 0 74S52 40 50 2C44 14 34 20 22 20Q0 12 -22 20C-34 20 -44 14 -50 2Z" fill="${beard}"/><path d="M50 2C52 40 32 72 0 74C24 60 40 36 44 12Z" fill="${INK}" opacity=".1"/>` : ''}${ey}${line('M-3 13Q0 16 3 13', SD, 3)}${brow || line('M-27 -11Q-19 -15 -12 -12M27 -11Q19 -15 12 -12', beard || hair, 3)}${line(mouth, '#8e3b30', 3)}${cap}${over}`);
  };
  const SAD = 'M-8 32Q0 25 8 32', OPEN = 'M-7 29Q0 25 7 29Q0 35 -7 29Z';
  // 巻いたり開いたりした本
  const book = (x, y, s, c = '#b0835a') => g(x, y, s, `<path d="M-50 -30H50V32H-50Z" fill="${c}"/><path d="M0 -30Q-24 -38 -46 -32V26Q-24 20 0 28Z" fill="${WHITE}"/><path d="M0 -30Q24 -38 46 -32V26Q24 20 0 28Z" fill="#f3ead4"/>${line('M0 -30V28', '#d9c4a2', 2)}`);
  const lines = (x, y, w, n, c = '#cdbb98') => line(Array.from({ length: n }, (_, i) => `M${x} ${y + i * 7}h${w - (i === n - 1 ? 10 : 0)}`).join(''), c, 2);
  const column = (x, y, h, w = 22) => `<path d="M${x - w / 2} ${y}h${w}v${h}h${-w}z" fill="#efe6d2"/><path d="M${x + w / 6} ${y}h${w / 3}v${h}h${-w / 3}z" fill="#d6c7a6"/><path d="M${x - w / 2 - 6} ${y - 8}h${w + 12}v8h${-w - 12}zM${x - w / 2 - 5} ${y + h - 7}h${w + 10}v7h${-w - 10}z" fill="#e2d5b8"/>`;
  // よこむきの頭（右むき）
  const HEAD = `<path d="M-72 134C-66 100 -58 70 -66 40C-94 22 -102 -12 -92 -44C-82 -84 -44 -100 -4 -98C38 -96 62 -72 64 -40C64 -30 62 -23 66 -14L83 9C86 16 82 21 74 21L68 23C67 27 73 29 74 33C75 37 70 39 66 40C72 42 73 47 70 51C66 55 66 58 68 64C70 76 62 84 48 84C34 84 26 84 21 88C16 94 17 110 20 134Z" fill="${SK}"/><path d="M-72 134C-66 100 -58 70 -66 40C-60 56 -40 60 -44 134ZM48 84C34 84 26 84 21 88C16 94 17 110 20 134H12C8 110 8 92 14 84C24 78 48 80 60 78Q56 84 48 84Z" fill="${SD}" opacity=".7"/>`;
  const HAIR = c => `<path d="M64 -40C62 -72 38 -96 -4 -98C-44 -100 -82 -84 -92 -44C-102 -12 -94 22 -66 40C-54 42 -46 34 -46 24C-46 6 -44 -10 -36 -18C-24 -22 -8 -30 0 -44C16 -52 46 -56 64 -40Z" fill="${c}"/>`;
  const PEYE = `<ellipse cx="47" cy="-27" rx="4.500" ry="6" fill="${INK}"/><circle cx="48.500" cy="-29.500" r="1.700" fill="${WHITE}"/>`;
  const heart = (x, y, s) => g(x, y, s, `<path d="M0 20C-20 6 -26 -4 -18 -12C-11 -18 -3 -15 0 -8C3 -15 11 -18 18 -12C26 -4 20 6 0 20Z" fill="#c9634e"/><path d="M0 20C20 6 26 -4 18 -12Q16 -14 13 -14.500C18 -2 12 10 0 20Z" fill="#a34a38"/>${line('M-15 -4Q-14 -9 -10 -9', '#f0aaa0', 3.5)}`);
  // 紙の細い帯。上から wet だけぬれている
  const strip = (x, y, w, h, wet) => `<path d="M${x + 2} ${y + 2}h${w}v${h}h${-w}z" fill="#2a2924" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.500" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${wet}" rx="1.500" fill="#8cc3dd"/>`;
  const dish = (x, y, r, n = 34) => `<circle cx="${x + r * 0.05}" cy="${y + r * 0.07}" r="${r}" fill="#2a2924" opacity=".14"/><circle cx="${x}" cy="${y}" r="${r}" fill="#dfeaec"/><circle cx="${x}" cy="${y}" r="${r * 0.91}" fill="#ecd9a0"/><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="#f8efd2"/>${Array.from({ length: n }, (_, i) => { const a = i * 2.4 * (n < 34 ? 1.03 : 1), d = r * (0.6 + (i * 7 % 10) / 10 * 0.24); return `<circle cx="${(x + d * Math.cos(a)).toFixed(1)}" cy="${(y + d * Math.sin(a)).toFixed(1)}" r="${(r * (0.045 + (i % 3) * 0.012)).toFixed(1)}" fill="${i % 3 ? '#4f9a74' : '#3c7f5d'}"/>`; }).join('')}<path d="M${x - r * 0.2} ${y}C${x - r * 0.24} ${y - r * 0.2} ${x} ${y - r * 0.24} ${x + r * 0.1} ${y - r * 0.16}C${x + r * 0.26} ${y - r * 0.1} ${x + r * 0.22} ${y + r * 0.16} ${x + r * 0.04} ${y + r * 0.17}C${x - r * 0.12} ${y + r * 0.2} ${x - r * 0.2} ${y + r * 0.12} ${x - r * 0.2} ${y}Z" fill="#b5d5dc"/><ellipse cx="${x - r * 0.05}" cy="${y - r * 0.08}" rx="${r * 0.06}" ry="${r * 0.04}" fill="${WHITE}"/>`;

  // ---------- なみだの れきし ----------
  add('trs-hi-brain', '320 230', 'ギリシャの ヒポクラテスの ころは、なみだは のうから くると かんがえられた', `
    ${bg(230, '#cfe3ea')}${cloud(62, 60, .6)}<path d="M0 140Q80 118 160 138T320 130V200H0Z" fill="#a9c3a0"/>
    ${column(20, 40, 156)}${column(112, 40, 156)}<path d="M0 22H134V34H0Z" fill="#d6c7a6"/><rect y="196" width="320" height="34" fill="#d9c49a"/>
    ${bust(66, 108, .72, { style: 'bald', hair: '#e4e0d6', beard: '#ece8de', top: '#f6efe0', dark: '#d8ccb2', over: '<path d="M-64 104C-40 84 10 92 52 74L60 92C20 104 -20 100 -60 122H-66Z" fill="#c9634e" opacity=".85"/>' })}
    <circle cx="122" cy="72" r="4" fill="${WHITE}"/><circle cx="133" cy="78" r="6" fill="${WHITE}"/>
    <defs><clipPath id="f-trs-hi-brain-x"><circle cx="226" cy="104" r="86"/></clipPath></defs><circle cx="226" cy="104" r="89" fill="${WHITE}"/><circle cx="226" cy="104" r="86" fill="#f6dfb2"/>
    <g clip-path="url(#f-trs-hi-brain-x)">${g(230, 104, .8, `${HEAD}${HAIR('#8a6449')}<ellipse cx="-26" cy="-48" rx="58" ry="40" fill="#fbf1d9"/>${brain(-26, -46, 1.9)}${PEYE}${line('M22 -40C30 -38 34 -34 39 -30', '#4f93b8', 5, ' stroke-dasharray="1 9"')}${line('M66 40Q58 42 54 40', '#b9705a', 2.5)}`)}</g>
    ${tear(271, 98, .7)}${tear(272, 124, .85)}
    ${tag(266, 24, 'のう', 212, 62)}${T(160, 218, 'ヒポクラテス：なみだは のうから？', 14)}`);

  add('trs-hi-galen', '320 230', 'ガレノスは、まぶたの ちいさな つぶを かんがえたが、おおきな るいせんは かんがえなかった', `
    ${bg(230, '#e8cfa8')}<path d="M8 230V74A34 34 0 0 1 76 74V230Z" fill="#bcd7e0"/><path d="M8 150Q40 134 76 146V200H8Z" fill="#9dbb93"/><path d="M2 200V74A40 40 0 0 1 82 74V200H74V74A32 32 0 0 0 10 74V200Z" fill="#c79f72"/><rect y="194" width="320" height="36" fill="#c9a27c"/><rect y="190" width="320" height="5" fill="#b0835a"/>
    ${bust(48, 126, .56, { hair: '#6b5a4c', beard: '#6b5a4c', top: '#a84c39', dark: '#8e3b30' })}
    <path d="M102 30H304V166H102Z" fill="#2a2924" opacity=".14"/><path d="M98 26H302V162H98Z" fill="#f8ebc9"/><path d="M286 26H302V162H286Z" fill="#ecd9ac"/><rect x="92" y="18" width="216" height="11" rx="5.500" fill="#8a6449"/><rect x="92" y="158" width="216" height="11" rx="5.500" fill="#8a6449"/><path d="M94 20H306" stroke="#b0835a" stroke-width="3" stroke-linecap="round"/>
    ${eye(186, 106, .92)}
    ${[[128, 92], [147, 80], [168, 73], [190, 72], [211, 77], [229, 86]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4.600" fill="#e38f8a"/><circle cx="${a - 1.3}" cy="${b - 1.3}" r="1.500" fill="#fbd9d4"/>`).join('')}
    <ellipse cx="262" cy="78" rx="21" ry="13" transform="rotate(18 262 78)" fill="none" stroke="#8a7a69" stroke-width="2.400" stroke-dasharray="5 5"/>${T(262, 84, '？', 16, '#8a7a69')}
    ${tag(250, 40, 'ここは しらない', 262, 66, 11.5)}${tag(186, 148, 'まぶたの ちいさな つぶ', 128, 92, 11.5)}${T(160, 217, 'ガレノス（2せいき）', 14)}`);

  add('trs-hi-descartes', '320 244', 'デカルトは、しんぞうの ねつで できた ゆげが めで あめの ように なると かんがえた', `
    ${bg(244, '#c9b48e')}<rect x="214" y="16" width="92" height="98" rx="3" fill="#8a6449"/><rect x="220" y="22" width="80" height="86" fill="#9fb6c4"/>${line('M230 36l-3 10M250 30l-3 10M272 38l-3 10M290 30l-3 10M238 62l-3 10M262 58l-3 10M284 64l-3 10M232 88l-3 10M254 84l-3 10M276 90l-3 10', '#dcebee', 2)}<path d="M260 22V108M220 65H300" stroke="#8a6449" stroke-width="4"/>
    <path d="M0 40H34V206H0Z" fill="#a98a63"/>${[[2, 52, '#6a98bd'], [12, 48, '#a84c39'], [22, 54, '#5f9f7f'], [3, 112, '#e5b844'], [14, 106, '#8f83bf'], [24, 114, '#6a98bd']].map(([a, b, c]) => `<rect x="${a}" y="${b}" width="8" height="${96 + (b > 90 ? 60 : 0) - b}" fill="${c}"/>`).join('')}<path d="M0 96H34V101H0ZM0 156H34V161H0Z" fill="#8a6449"/>
    ${bust(120, 88, 1.02, { style: 'long', hair: '#3f3834', top: '#4a4f58', dark: '#363a42', mouth: 'M-6 33Q0 36 6 33', neck: `<path d="M-46 70L0 60L46 70L34 92L0 74L-34 92Z" fill="#b8a988"/><path d="M0 74L46 70L34 92Z" fill="#a09170"/>`, over: line('M-13 26Q-6 20 0 23Q6 20 13 26', '#3f3834', 4) })}
    <rect y="212" width="320" height="32" fill="#b0835a"/>
    <circle cx="120" cy="190" r="17" fill="#f2a65e" opacity=".7"/><circle cx="120" cy="190" r="21" fill="#f2a65e" opacity=".35"/>${heart(120, 190, .85)}
    ${line('M112 174C104 164 118 158 112 148C107 140 113 136 106 128C97 120 106 114 100 100M128 174C136 164 122 158 128 148C133 140 127 136 134 128C143 120 134 114 140 100M120 172C114 162 126 158 120 148C118 145 121 143 120 141', '#eef6f8', 6, ' opacity=".8"')}
    ${[[93, 108, .5], [104, 126, .55], [92, 144, .5], [148, 108, .5], [137, 126, .55], [149, 144, .5]].map(a => tear(...a)).join('')}
    ${tag(250, 146, 'あめの ように', 151, 144)}${tag(254, 172, 'ゆげ', 129, 158)}${tag(250, 198, 'しんぞうの ねつ', 133, 188)}${T(160, 233, 'デカルト：ゆげが あめに？', 14)}`);

  add('trs-hi-unknown', '320 226', 'どこで つくられるのか、めで たしかめた ひとは まだ いなかった', `
    ${bg(226, '#7f8b8a')}<path d="M0 0H320V60Q160 96 0 60Z" fill="#6f7b7c"/><circle cx="286" cy="112" r="62" fill="#f2cf6b" opacity=".2"/><circle cx="286" cy="112" r="34" fill="#f2cf6b" opacity=".3"/>
    <rect y="184" width="320" height="42" fill="#c9a27c"/><rect y="180" width="320" height="5" fill="#dfbf98"/>
    ${bust(84, 100, .78, { style: 'long', hair: '#8a6449', top: '#c98a5e', dark: '#a96c44', mouth: SAD })}${tear(69, 120, .55)}${tear(100, 118, .55)}${tear(67, 138, .45)}
    ${bust(206, 96, .72, { hair: '#4a4038', beard: '#4a4038', top: '#5b5170', dark: '#463e58', look: -4, neck: `<ellipse cy="68" rx="40" ry="13" fill="${WHITE}"/>${line('M-32 64l4 10M-18 66l3 13M0 66v14M18 66l-3 13M32 64l-4 10', '#cfcabd', 2)}` })}
    ${line('M146 152L124 122', '#8a6449', 6)}${line('M172 182Q160 172 149 157', '#5b5170', 14)}<circle cx="148" cy="154" r="8" fill="${SK}"/>
    <circle cx="105" cy="101" r="26" fill="#dcebee" opacity=".22"/><circle cx="105" cy="101" r="26" fill="none" stroke="#d9a441" stroke-width="4.500"/>
    <path d="M0 184H320V226H0Z" fill="#c9a27c"/><path d="M0 180H320V185H0Z" fill="#dfbf98"/>
    <rect x="280" y="136" width="13" height="42" fill="#f8efdc"/><rect x="288" y="136" width="5" height="42" fill="#e2d2ae"/><path d="M270 178H303Q300 186 286 186T270 178Z" fill="#b08a3c"/><path d="M286 108Q296 124 286 134Q277 124 286 108Z" fill="#f2cf6b"/><path d="M286 118Q291 126 286 132Q282 126 286 118Z" fill="${WHITE}"/>
    ${[[34, 58, 24, -12], [146, 58, 24, 0], [264, 62, 24, 12]].map(([a, b, c, r]) => `<g transform="rotate(${r} ${a} ${b})">${T(a, b, '？', c, '#f7e08a', 'middle', 700)}</g>`).join('')}
    ${tag(160, 18, 'なみだは どこで つくられる？', null, null, 12)}${T(160, 211, 'まだ だれも めで たしかめて いない', 14)}`);

  add('trs-hi-steno', '320 256', 'ステノは ヒツジの あたまを しらべて つばの くだを みつけ、1662ねんの ほんに、るいせんが なみだを つくり くだで だすと かいた', `
    ${bg(256, '#b9c9bd')}<rect y="152" width="320" height="104" fill="#c9a27c"/><rect y="148" width="320" height="6" fill="#dfbf98"/>
    ${bust(56, 80, .6, { style: 'long', hair: '#6b4a35', top: '#6f62a0', dark: '#574c82', neck: `<path d="M-34 72L0 62L34 72L22 94L0 78L-22 94Z" fill="${WHITE}"/>` })}
    <rect x="116" y="12" width="196" height="130" rx="3" fill="#8a6449"/><rect x="122" y="18" width="184" height="118" fill="#f8ebc9"/>
    ${eye(202, 90, .88, { gland: 1 })}${tag(270, 32, 'るいせん', 270, 61)}${tag(284, 103, 'くだ', 254, 83)}${tag(197, 126, 'なみだを つくって だす', null, null, 11.5)}
    ${g(76, 196, .92, `<path d="M-50 -30H50V32H-50Z" fill="#7a5a3c"/><path d="M0 -30Q-24 -38 -46 -32V26Q-24 20 0 28Z" fill="${WHITE}"/><path d="M0 -30Q24 -38 46 -32V26Q24 20 0 28Z" fill="#f3ead4"/>${line('M0 -30V28', '#d9c4a2', 2)}${lines(8, -22, 32, 6)}`)}${T(53, 192, '1662', 13, '#b8503c', 'middle', 700)}${T(53, 208, 'ねん', 12)}
    <path d="M132 170L310 164L314 228L136 232Z" fill="#fbf4e2"/>
    ${g(184, 194, 1, `<path d="M-38 24C-48 18 -46 6 -38 2C-42 -10 -30 -20 -20 -17C-14 -26 2 -24 6 -16C12 -12 10 -4 6 0L-4 28C-14 34 -30 32 -38 24Z" fill="#e6dfcf"/><path d="M-12 -12C4 -18 18 -10 28 2C36 10 44 14 43 22C41 30 28 32 16 27C2 23 -14 14 -16 2Q-17 -8 -12 -12Z" fill="#cdb79a"/><path d="M43 22C41 30 28 32 16 27C2 23 -14 14 -16 2C-4 16 24 24 43 22Z" fill="#b59c7c"/><path d="M-12 -8C-24 -10 -34 -4 -36 4C-26 8 -14 4 -10 -2Z" fill="#b59c7c"/><circle cx="12" cy="-2" r="2.800" fill="${INK}"/>${line('M42 22Q34 25 27 20M39 14l2 2', '#7a6248', 1.8)}<ellipse cx="-6" cy="9" rx="6" ry="7" fill="#e38f8a"/>${line('M-2 10C8 12 16 14 25 19', '#4f93b8', 4)}`)}
    ${tag(272, 178, 'ヒツジ', 206, 194, 11.5)}${tag(274, 214, 'つばの くだ', 196, 206.5, 11.5)}
    ${T(160, 249, 'ステノ：るいせんと くだ（1662ねん）', 13.5)}`);

  add('trs-hi-schirmer', '320 240', 'シルマーは 1903ねん、ほそながい かみを したまぶたに はさみ、5ふんで なんミリ ぬれるかで なみだの りょうを はかった', `
    ${bg(240, SK)}<path d="M0 0H320V14C230 32 120 20 52 60C24 80 22 130 14 160C10 178 4 184 0 186Z" fill="#f9dcc2"/><path d="M0 128C14 138 22 156 20 176C18 190 8 196 0 196Z" fill="${SD}"/><path d="M320 120C296 150 280 190 276 240H320Z" fill="${SD}" opacity=".7"/>
    ${eye(136, 92, 1.12)}
    <g>${strip(168, 118, 16, 86, 44)}<path d="M168 118h16v6h-16z" fill="#6aa9c9"/>${line(Array.from({ length: 15 }, (_, i) => `M184 ${124 + i * 5}h${i % 5 === 4 ? -8 : -4}`).join(''), '#5d6c75', 1)}</g>
    ${line('M192 121h8M192 162h8M196 121V162', '#c9634e', 2.4)}
    ${clock(276, 42, 26)}${tag(276, 82, '5ふん')}${tag(254, 142, 'ぬれた ながさ', 196, 142)}${tag(98, 190, 'ほそながい かみ', 170, 190)}${T(160, 229, 'シルマー：かみで はかる（1903ねん）', 14)}`);

  add('trs-hi-today', '320 236', 'いまも めいしゃさんで、ほそい かみを したまぶたに いれて 5ふん。10ミリより ながく ぬれれば なみだは ふつうに でて いる', `
    ${room(236, 200, '#d5e6e0', '#b9cbbd')}
    <rect x="12" y="16" width="38" height="62" rx="2" fill="${WHITE}"/>${[[24, 6, 0], [42, 4.5, 90], [56, 3.4, 180], [68, 2.4, 270]].map(([b, r, a]) => `<circle cx="31" cy="${b + 3}" r="${r}" fill="none" stroke="${INK}" stroke-width="${(r * .4).toFixed(1)}" stroke-dasharray="${(r * 5.3).toFixed(1)} ${(r).toFixed(1)}" transform="rotate(${a} 31 ${b + 3})"/>`).join('')}
    <path d="M46 200V120Q46 104 62 104H138Q154 104 154 120V200Z" fill="#5d7f8c"/>
    ${bust(100, 104, .8, { eyes: 'shut', top: '#e5b844', dark: '#c99a2c', mouth: 'M-6 32Q0 35 6 32', over: [-26, 18].map(a => strip(a, 5, 8, 34, 21)).join('') + line('M-27 1Q-19 8 -11 1M27 1Q19 8 11 1', INK, 3.2) })}
    ${clock(167, 36, 22)}${tag(167, 72, '5ふん')}
    <path d="M194 22H306V190H194Z" fill="#f6ecd2"/><path d="M194 22H306V28H194Z" fill="#6a98bd"/>
    ${strip(208, 38, 28, 142, 96)}${line(Array.from({ length: 14 }, (_, i) => `M236 ${46 + i * 8}h${i === 9 ? -14 : -6}`).join(''), '#5d6c75', 1.4)}<path d="M202 118H248" stroke="#c9634e" stroke-width="2.600" stroke-dasharray="5 3"/>
    ${T(274, 122, '10ミリ', 13.5, '#b8503c', 'middle', 700)}${T(272, 146, 'もっと', 12)}${T(272, 162, 'ぬれれば', 12)}${T(272, 178, 'ふつう', 12)}
    ${T(160, 223, 'いまも つかう シルマーテスト', 14)}`);

  add('trs-hi-fleming', '320 240', 'フレミングは、かぜの はなみずの まわりで ばいきんが ふえない ことに きづき、なみだにも おなじ ものを みつけた（1922ねん）', `
    ${bg(240, '#cbd8cf')}<rect x="8" y="32" width="96" height="6" fill="#a98a63"/>${[[16, '#8f83bf', 16], [36, '#5f9f7f', 20], [58, '#b0835a', 14], [80, '#6a98bd', 18]].map(([a, c, h]) => `<rect x="${a}" y="${32 - h}" width="13" height="${h}" rx="2" fill="${c}"/>`).join('')}
    <rect y="176" width="320" height="64" fill="#b98f68"/><rect y="172" width="320" height="6" fill="#d3ad84"/>
    ${bust(60, 100, .68, { hair: '#8b8378', top: '#f4f1e8', dark: '#d8d4c8', neck: '<path d="M-16 68L0 96L16 68L8 62H-8Z" fill="#8fa9bd"/><path d="M-10 72L0 77L10 72V84L0 79L-10 84Z" fill="#a84c39"/>' })}
    ${dish(212, 96, 78)}
    <path d="M20 184H34V206A7 7 0 0 1 20 206Z" fill="#dcebee"/><path d="M20 198H34V206A7 7 0 0 1 20 206Z" fill="#8cc3dd"/><rect x="18" y="182" width="18" height="4" rx="2" fill="${WHITE}"/>
    ${tag(82, 198, 'なみだにも ある', 28, 202, 11.5)}${tag(216, 60, 'ふえない', 212, 76, 11.5)}${tag(212, 126, 'はなみず', 212, 100, 11.5)}${tag(276, 188, 'ばいきん', 262, 132, 11.5)}
    ${T(160, 230, 'フレミング：リゾチーム（1922ねん）', 14)}`);

  add('trs-hi-lemon', '320 244', 'なみだを あつめる ために レモンの かわを めの まえで しぼった。てつだいの ひとには 1かい 3ペンス', `
    ${bg(244, '#d9cfae')}<path d="M0 0H320V20H0Z" fill="#c6ba94"/>
    ${bust(212, 90, .92, { eyes: 'squint', top: '#7fa58a', dark: '#5f856b', mouth: SAD, brow: line('M-29 -15L-13 -19M29 -15L13 -19', HR, 3.4) })}${tear(196, 111, .6)}${tear(228, 111, .6)}${tear(231, 132, .55)}<rect y="188" width="320" height="56" fill="#b98f68"/><rect y="184" width="320" height="6" fill="#d3ad84"/>
    ${line('M193 124L154 158', WHITE, 6, ' opacity=".9"')}${line('M184 132L160 153', '#8cc3dd', 3)}
    ${line('M0 160C26 150 40 128 54 114', '#f4f1e8', 32)}${line('M4 172C30 162 48 140 62 126', '#d8d4c8', 5)}
    <path d="M84 72C102 58 124 70 122 92C120 108 104 114 90 108C104 104 108 90 100 82Q94 76 84 72Z" fill="#e5b844"/><path d="M84 72Q94 76 100 82C108 90 104 104 90 108Q98 98 95 88Q92 78 84 72Z" fill="#fbf1c4"/>
    <path d="M44 104C46 88 66 78 86 70C96 66 100 76 92 80L78 88C88 92 88 98 92 102C100 108 96 116 86 114L76 112C72 124 58 130 50 124Z" fill="${SK}"/><path d="M76 112C72 124 58 130 50 124L46 114Q62 116 72 106Z" fill="${SD}"/>
    ${[[134, 74, 2.6], [144, 86, 3], [150, 70, 2], [158, 80, 2.6], [140, 98, 2.4], [156, 94, 2.2], [168, 86, 2], [170, 74, 1.8]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#f0d65c"/>`).join('')}
    ${[[260, 206], [276, 200], [291, 207]].map(([a, b]) => `<ellipse cx="${a}" cy="${b + 3}" rx="12" ry="7" fill="#8f5a34"/><ellipse cx="${a}" cy="${b}" rx="12" ry="7" fill="#c98a5e"/><ellipse cx="${a}" cy="${b}" rx="8" ry="4.200" fill="#dca47c"/>`).join('')}
    ${tag(74, 40, 'レモンの かわ', 110, 78)}${tag(190, 206, '1かい 3ペンス', 251, 206)}${T(160, 235, 'レモンで なみだを あつめた', 13.5)}`);

  const FACES = [
    ['ステノ', { style: 'long', hair: '#6b4a35', top: '#6f62a0', dark: '#574c82', neck: `<path d="M-34 72L0 62L34 72L22 94L0 78L-22 94Z" fill="${WHITE}"/>` }],
    ['ダーウィン', { style: 'bald', hair: '#d9d5ca', beard: '#e4e0d6', top: '#6b5a4c', dark: '#51443a' }],
    ['シルマー', { hair: '#4a4038', top: '#4f7fa8', dark: '#3c6486', mouth: 'M-5 32Q0 34 5 32', neck: `<path d="M-14 66L0 84L14 66L8 60H-8Z" fill="${WHITE}"/>`, over: line('M-13 25Q-6 19 0 22Q6 19 13 25', '#4a4038', 5) }],
    ['フレミング', { hair: '#8b8378', top: '#f4f1e8', dark: '#d8d4c8', neck: '<path d="M-10 72L0 77L10 72V84L0 79L-10 84Z" fill="#a84c39"/>' }]];
  const baby = (x, y, s) => g(x, y, s, `<path d="M-20 34C-22 16 -12 12 0 12S22 16 20 34Z" fill="#f2cf6b"/><circle r="17" fill="${SK}"/><path d="M12 -12A17 17 0 0 1 -8 15A20 20 0 0 0 12 -12Z" fill="${SD}" opacity=".6"/>${line('M-2 -17q6 -5 5 1', HR, 2.2)}${line('M-10 -2q3 3 6 0M4 -2q3 3 6 0', INK, 1.8)}<ellipse cy="7" rx="4" ry="3.500" fill="#8e3b30"/><path d="M-8 2q4 5 0 7q-4 -2 0 -7zM8 2q4 5 0 7q-4 -2 0 -7z" fill="#6aa9c9"/>`);
  add('trs-hi-people', '320 236', 'なみだの なぞを すこしずつ といた ひとたち', `
    ${bg(236, '#a9bdb0')}<path d="M0 0H320V10H0Z" fill="#8fa698"/><rect y="200" width="320" height="36" fill="#c9a27c"/>
    ${FACES.map(([n, o], i) => { const x = 41 + i * 79.3; return `<path d="M${x - 32} 24h70v94h-70z" fill="#2a2924" opacity=".13"/><rect x="${x - 35}" y="20" width="70" height="94" rx="3" fill="#c99a4c"/><rect x="${x - 30}" y="25" width="60" height="84" fill="${['#e8dcc0', '#cfdde0', '#eadbc6', '#d6e2cf'][i]}"/>${bust(x, 60, .4, o)}${tag(x, 131, n, null, null, 11.5)}`; }).join('')}
    <rect y="190" width="320" height="7" fill="#8a6449"/><rect y="197" width="320" height="4" fill="#6f4f38"/>
    ${book(41, 172, .5, '#6f62a0')}${lines(23, 163, 14, 3)}${lines(45, 163, 14, 3)}${baby(120, 166, .7)}
    <g transform="rotate(12 200 168)">${strip(194, 146, 12, 44, 24)}</g>${dish(279, 169, 20, 20)}
    ${T(160, 223, 'なみだの なぞを といた ひとたち', 14)}`);

  add('trs-hi-timeline', '320 254', 'ねんぴょう：1662 ステノ、1872 ダーウィン、1903 シルマー、1922 フレミング、2002 タマネギの こうそ', `
    ${bg(254, '#cfe3ea')}${cloud(100, 26, .7)}${cloud(226, 30, .8)}<path d="M0 92Q80 74 160 90T320 84V246H0Z" fill="#a9c79c"/><path d="M0 160Q90 146 190 160T320 154V246H0Z" fill="#97b98a"/><rect y="224" width="320" height="30" fill="#d9c49a"/>
    ${line('M-6 124C40 116 70 116 98 120S180 128 222 120S290 116 326 122', '#c4a67c', 17)}${line('M-6 122C40 114 70 114 98 118S180 126 222 118S290 114 326 120', '#ecd9b4', 13)}
    ${[36, 98, 160, 222, 284].map((x, i) => { const u = i % 2 === 0, y = [118, 119, 123, 119, 118][i]; return `${line(`M${x} ${y}V${u ? 96 : 138}`, '#8a6449', 3)}<circle cx="${x}" cy="${y}" r="6" fill="${['#8f83bf', '#b0835a', '#4f7fa8', '#2e8a63', '#e09d62'][i]}"/><circle cx="${x}" cy="${u ? 72 : 162}" r="25" fill="${WHITE}"/>`; }).join('')}
    <defs><clipPath id="f-trs-hi-timeline-x"><circle cx="36" cy="72" r="22"/><circle cx="98" cy="162" r="22"/><circle cx="160" cy="72" r="22"/></clipPath></defs><g clip-path="url(#f-trs-hi-timeline-x)"><path d="M12 48h48v48h-48zM136 48h48v48h-48z" fill="${SK}"/><path d="M74 138h48v48h-48z" fill="#dcebee"/>${eye(22, 82, .33, { gland: 1, brow: false })}${baby(98, 159, .8)}${eye(155, 66, .22, { brow: false })}</g>${strip(161, 71, 6, 19, 10)}${dish(222, 162, 22, 24)}
    <path d="M284 52C287 60 304 62 304 76C304 87 295 92 284 92S264 87 264 76C264 62 281 60 284 52Z" fill="#d99a4e"/><path d="M284 58V90M282 60C272 68 270 82 276 90M286 60C296 68 298 82 292 90" stroke="#b5762f" stroke-width="1.800" fill="none"/>
    ${[['1662', 'るいせん', 36], ['1872', 'あかちゃん', 98], ['1903', 'かみ', 160], ['1922', 'リゾチーム', 222], ['2002', 'タマネギ', 284]].map(([a, b, x], i) => { const y = i % 2 ? 201 : 20; return `${T(x, y, a, 14, '#b8503c', 'middle', 700)}${T(x, y + 15, b, 12)}`; }).join('')}
    ${T(160, 244, 'なみだの ねんぴょう', 14)}`);

  add('trs-hi-look', '320 240', 'コーヒーの フィルターを ほそながく きって さきを みずに つけ、なんぷんで どこまで しみるか みる。めには いれない', `
    ${room(240, 178, '#f0dcc0', '#c9a27c')}<rect x="150" y="14" width="66" height="52" rx="3" fill="${WHITE}"/><rect x="155" y="19" width="56" height="42" fill="#bcdbe6"/><path d="M183 19V61" stroke="${WHITE}" stroke-width="3"/>
    ${bust(244, 106, .74, { style: 'long', top: '#c9634e', dark: '#a84c39', look: -5 })}<rect y="176" width="320" height="64" fill="#d3ad84"/><rect y="173" width="320" height="6" fill="#e6c8a2"/>
    ${clock(40, 40, 24)}
    ${shadow(108, 206, 48, 7)}<path d="M72 92H144L138 206H78Z" fill="#e8f2f4" opacity=".75"/><path d="M77 184H139L138 206H78Z" fill="#7dbbdb"/><ellipse cx="108" cy="184" rx="31" ry="4" fill="#a9d6ea"/>
    <rect x="100" y="86" width="17" height="101" fill="#fbf6ea"/><rect x="100" y="138" width="17" height="49" fill="#8cc3dd"/><path d="M100 140q4 -5 8 -2t9 -2v6h-17z" fill="#8cc3dd"/><path d="M112 86h5v101h-5z" fill="#2a2924" opacity=".07"/>
    ${line('M60 90H156', '#a9713f', 5)}<rect x="98" y="80" width="21" height="17" rx="3" fill="#e5b844"/><rect x="98" y="91" width="21" height="6" rx="3" fill="#c99a2c"/>${line('M80 100L84 176', WHITE, 4, ' opacity=".8"')}
    ${line('M154 186V141', '#e09d62', 4)}<path d="M147 143L154 131L161 143Z" fill="#e09d62"/>
    ${tag(48, 112, 'かみ', 103, 112)}${tag(44, 152, 'どこまで？', 102, 138)}${tag(40, 192, 'みず', 88, 196)}${tag(246, 202, 'めには いれない', null, null, 12.5)}${T(160, 230, 'かみに しみる ながさを みて みよう', 14)}`);

  // ---------- なみだの ことば ----------
  const hat = `<path d="M-40 -42C-36 -66 36 -66 40 -42Q0 -52 -40 -42Z" fill="#2f2d2b"/><path d="M-13 -58C-16 -84 12 -90 16 -78L14 -58Z" fill="#3f3c39"/>`;
  const robe = c => `<path d="M-22 68L0 94L22 68L14 62L0 78L-14 62Z" fill="${c}"/>`;
  const vert = (x, y, s, size, dy) => [...s].map((c, i) => T(x, y + i * dy, c, size, HR, 'middle', 500)).join('');
  add('trs-w-manyo', '320 236', 'まんようしゅうでは「那美多」と かいて「なみた」、「奈美太」と かいて「なみだ」と よんだらしい', `
    ${bg(236, '#d8e6d2')}<path d="M0 118Q60 88 120 112T230 100T320 116V200H0Z" fill="#a9c79c"/><path d="M0 0H320V16H0Z" fill="#8a5a44"/>${[0, 152, 304].map(x => `<rect x="${x}" y="16" width="16" height="184" fill="#c9634e"/><rect x="${x + 11}" y="16" width="5" height="184" fill="#a84c39"/>`).join('')}<rect y="196" width="320" height="40" fill="#d3ad84"/><rect y="193" width="320" height="5" fill="#b98f68"/>
    ${[[54, '那美多'], [208, '奈美太']].map(([x, s]) => `<path d="M${x - 24} 30h54v104h-54z" fill="#2a2924" opacity=".12"/><path d="M${x - 27} 26h54v104h-54z" fill="#f8ebc9"/><rect x="${x - 31}" y="22" width="62" height="6" rx="3" fill="#8a6449"/><rect x="${x - 31}" y="127" width="62" height="6" rx="3" fill="#8a6449"/>${vert(x, 58, s, 28, 31)}`).join('')}
    ${bust(118, 154, .38, { top: '#6a98bd', dark: '#4f7fa8', mouth: OPEN, neck: robe('#f3ead4'), hair: '#3f3834', over: hat })}${bust(273, 154, .38, { top: '#8f83bf', dark: '#6f62a0', mouth: OPEN, neck: robe('#f3ead4'), hair: '#3f3834', style: 'bun' })}
    ${[[118, 'なみた'], [273, 'なみだ']].map(([x, s]) => `<path d="M${x - 5} 100L${x + 2} 114L${x + 9} 100Z" fill="${WHITE}"/>${tag(x, 92, s, null, null, 14)}`).join('')}
    ${T(160, 222, 'まんようしゅうの かきかた', 14)}`);

  add('trs-w-nanda', '320 226', '720ねんの にほんしょきには「なんだ」と いう かたちも ある', `
    ${bg(226, '#e3d3b0')}<path d="M0 0H320V12H0Z" fill="#a98a63"/>${[20, 84].map(x => `<rect x="${x}" y="24" width="58" height="92" fill="#8a6449"/><rect x="${x + 4}" y="28" width="50" height="84" fill="#dcebee"/>${line(`M${x + 14} 28V112M${x + 24} 28V112M${x + 34} 28V112M${x + 44} 28V112`, '#8a6449', 3)}`).join('')}<rect y="150" width="320" height="76" fill="#c2cf9c"/><rect y="147" width="320" height="4" fill="#8a9a68"/>
    ${bust(92, 86, .72, { top: '#5f9f7f', dark: '#47836a', mouth: OPEN, neck: robe('#f3ead4'), hair: '#3f3834', over: hat, brow: line('M-27 -11Q-19 -15 -12 -12M27 -11Q19 -15 12 -12', '#3f3834', 3) })}
    ${shadow(126, 190, 118, 7)}<path d="M20 146H216L226 184H10Z" fill="#8a5a44"/><path d="M10 184H226V192H10Z" fill="#6f4534"/>
    <path d="M44 148H180L186 176H38Z" fill="#fbf1d9"/>${line(Array.from({ length: 11 }, (_, i) => `M${58 + i * 11} 152L${(55 + i * 11.6).toFixed(1)} ${i % 3 ? 171 : 164}`).join(''), '#8a7a69', 2, ' stroke-dasharray="4 2.5"')}<path d="M34 142H46L42 180H28Z" fill="#c9a24c"/><path d="M178 142H190L196 180H182Z" fill="#c9a24c"/>
    <path d="M160 74L142 92L172 88Z" fill="${WHITE}"/><rect x="152" y="38" width="140" height="54" rx="24" fill="${WHITE}"/>${T(222, 74, 'なんだ', 26, '#4f7fa8', 'middle', 700)}
    ${tag(258, 132, 'にほんしょき', 172, 158)}${tag(270, 172, '720ねん')}${T(160, 215, 'なみだを「なんだ」とも いった', 14)}`);

  add('trs-w-kokin', '320 236', 'こきんしゅうの ころから、なみだを よむ うたが ふえた', `
    ${bg(236, '#4d5a78')}<circle cx="268" cy="42" r="30" fill="#f2e3a8" opacity=".2"/><circle cx="268" cy="42" r="20" fill="#f6ebc0"/><path d="M180 136Q230 112 320 128V200H180Z" fill="#3f4c63"/><path d="M0 0H172V200H0Z" fill="#e3cf9f"/><path d="M0 0H172V14H0Z" fill="#b98f68"/><path d="M0 14H172V52Q86 60 0 52Z" fill="#a9b77c"/>${[12, 60, 108, 154].map(x => `<rect x="${x}" y="14" width="8" height="42" fill="#c9634e"/>`).join('')}<rect x="168" width="10" height="200" fill="#8a6449"/>
    <rect y="186" width="320" height="50" fill="#c9a27c"/><rect y="183" width="320" height="4" fill="#a98a63"/>
    <path d="M34 98C24 140 24 180 14 214H146C134 180 136 140 126 98Z" fill="#2f2d2b"/><path d="M4 214C10 172 40 148 80 148S152 172 158 214Z" fill="#c9634e"/><path d="M80 148L52 214H110Z" fill="#f3ead4"/>${line('M72 150L40 214M66 151L28 214M88 150L122 214M94 151L134 214', '#5f9f7f', 4)}${line('M61 152L18 214M99 152L144 214', '#e5b844', 4)}
    ${bust(80, 100, .66, { style: 'long', hair: '#2f2d2b', top: '#d98472', dark: '#c9634e', eyes: 'shut', mouth: 'M-4 30Q0 32 4 30', brow: '<ellipse cx="-19" cy="-14" rx="6" ry="3.500" fill="#6a5f58"/><ellipse cx="19" cy="-14" rx="6" ry="3.500" fill="#6a5f58"/>', neck: '<path d="M-26 68L0 102L26 68L16 60L0 80L-16 60Z" fill="#f3ead4"/>' })}${tear(66, 118, .42)}${tear(94, 118, .42)}
    ${[[196, 78, -8, '#f3dfe0'], [232, 100, 4, '#f8ebc9'], [270, 84, -4, '#dcebee'], [300, 112, 8, '#e2ddf0']].map(([x, y, r, c]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-10" y="-30" width="20" height="64" fill="${c}"/>${line('M4 -22V24M-3 -16V16', '#6a5f58', 2, ' stroke-dasharray="6 3 9 3"')}${tear(0, 40, .55)}</g>`).join('')}
    <g transform="translate(234 184)"><path d="M-38 8L-26 -10H40L30 8Z" fill="#6f62a0"/><path d="M-38 8H30V14H-38Z" fill="#f3ead4"/><path d="M-38 14H30L30 17H-38Z" fill="#574c82"/><path d="M-6 -7H12L6 4H-14Z" fill="#f8ebc9"/></g>
    ${tag(262, 214, 'こきんしゅう', 254, 190)}${T(104, 230, 'なみだの うたが ふえた', 13.5)}`);

  const paper = (x, y, w, h, c = WHITE) => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" fill="#2a2924" opacity=".13"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  add('trs-w-kanji', '320 236', '「涙」の むかしの じは「淚」。みずの さんずいと、おとを あらわす「戻」。もっと むかしは「涕」と かいた', `
    ${bg(236, '#b98f68')}${line('M0 58H320M0 118H320M0 178H320', '#a97e58', 2)}
    <rect x="8" y="12" width="222" height="146" fill="#4f6f62"/><rect x="12" y="16" width="214" height="138" fill="#5f8474"/>${paper(18, 24, 92, 104)}${T(64, 98, '淚', 66, INK)}${T(121, 88, '＝', 18, WHITE, 'middle', 700)}
    ${paper(134, 40, 40, 72, '#dcebee')}<path d="M134 108h40v4h-40z" fill="#8cc3dd"/>${T(162, 90, '氵', 38, '#3f7599')}${paper(182, 40, 40, 72, '#fbe6cf')}<path d="M182 108h40v4h-40z" fill="#e09d62"/>${T(202, 90, '戾', 34, '#a34a38')}
    ${tear(154, 30, .6)}${line('M198 30q6 -5 0 -10M206 34q10 -9 0 -18', '#fbe6cf', 2.6)}${tag(154, 134, 'みず')}${tag(202, 134, 'おと')}${tag(64, 142, 'むかしの じ')}
    <rect x="244" y="24" width="64" height="42" rx="5" fill="#3f3c39"/><rect x="250" y="30" width="52" height="30" rx="3" fill="#55524d"/><path d="M250 44Q276 38 302 46V57Q302 60 299 60H253Q250 60 250 57Z" fill="#23211f"/>
    <g transform="translate(276 118) rotate(24)"><rect x="-4.500" y="-42" width="9" height="66" rx="4" fill="#d9b26a"/><rect x="1" y="-42" width="3.500" height="66" rx="1.700" fill="#b98f48"/><path d="M-5 24H5Q7 36 0 46Q-7 36 -5 24Z" fill="#23211f"/></g>
    ${paper(206, 168, 54, 54, '#ecdcb4')}${T(233, 209, '涕', 38, HR)}${tag(150, 190, 'もっと むかし', 212, 194)}${T(82, 220, 'むかしの じは「淚」', 13.5, '#fff8ea')}`);

  add('trs-w-tree', '320 250', 'えいごの ティア、ラテンごの ラクリマ、ギリシャごの ダクリュは、おなじ ねっこ（ダクル）から わかれた', `
    ${bg(250, '#cfe3ea')}${cloud(28, 28, .7)}${cloud(296, 22, .7)}<path d="M0 168Q80 158 160 164T320 166V250H0Z" fill="#a47c55"/><path d="M0 168Q80 158 160 164T320 166V176Q240 170 160 174T0 178Z" fill="#7fa869"/><path d="M0 214Q160 200 320 214V250H0Z" fill="#8f6a47"/>
    <path d="M142 172C150 150 148 136 140 126C122 112 90 106 66 88L72 80C100 96 130 98 148 108C154 100 154 80 154 62H166C166 80 166 100 172 108C190 98 220 96 248 80L254 88C230 106 198 112 180 126C172 136 170 150 178 172Z" fill="#8a6449"/><path d="M166 62C166 80 166 100 172 108C190 98 220 96 248 80L254 88C230 106 198 112 180 126C172 136 170 150 178 172H164C162 146 162 100 160 62Z" fill="#6f4f38"/>
    ${line('M146 170C136 184 110 184 88 196M174 170C184 184 210 184 232 196M154 172C150 186 134 196 126 208M166 172C170 186 186 196 194 208', '#7a563d', 6)}<path d="M150 170H170L166 196H154Z" fill="#7a563d"/>
    ${[[62, 76, '#6fae88'], [160, 56, '#5f9f7f'], [258, 76, '#6fae88']].map(([x, y, c]) => `<g fill="#4a8468"><circle cx="${x}" cy="${y}" r="35"/><circle cx="${x - 25}" cy="${y + 10}" r="22"/><circle cx="${x + 25}" cy="${y + 10}" r="22"/></g><g fill="${c}"><circle cx="${x - 3}" cy="${y - 3}" r="32"/><circle cx="${x - 27}" cy="${y + 8}" r="20"/><circle cx="${x + 21}" cy="${y + 6}" r="20"/></g><circle cx="${x - 14}" cy="${y - 17}" r="10" fill="${WHITE}" opacity=".16"/>`).join('')}
    ${[[62, 76, 'えいご', 'ティア'], [160, 56, 'ラテンご', 'ラクリマ'], [258, 76, 'ギリシャご', 'ダクリュ']].map(([x, y, a, b]) => `${T(x, y - 8, a, 12, WHITE)}${tag(x, y + 11, b, null, null, 13)}`).join('')}
    <ellipse cx="160" cy="210" rx="38" ry="19" fill="#e5b844"/><path d="M194 202A38 19 0 0 1 130 222Q178 224 194 202Z" fill="#c99a2c"/>${T(160, 215, 'ダクル', 15, INK, 'middle', 700)}${T(160, 243, 'ふるい ねっこは おなじ', 13, '#fff8ea')}`);

  add('trs-w-lacrimal', '320 232', 'るいせんは えいごで ラクリマル・グランド。ラテンごの ラクリマ（なみだ）から', `
    ${bg(232, '#7a5a44')}<path d="M0 0H320V20H0Z" fill="#8f6b52"/>${line('M0 70H320M0 140H320', '#6d4f3b', 2)}
    <path d="M10 26H310V194H10Z" fill="#2a2924" opacity=".25"/><path d="M8 22H312V190H8Z" fill="#a84c39"/><path d="M118 26Q64 14 14 22V182Q64 174 118 186Z" fill="#fbf4e2"/><path d="M118 26Q200 12 306 22V182Q200 172 118 186Z" fill="#f3e6c6"/><path d="M118 26Q134 20 146 21V181Q132 182 118 186ZM118 26Q108 23 98 22V182Q110 184 118 186Z" fill="#2a2924" opacity=".07"/>
    ${tear(62, 92, 2.1)}${T(62, 46, 'ラテンご', 12)}${T(62, 144, 'ラクリマ', 15, '#3f7599', 'middle', 700)}${T(62, 162, '＝なみだ', 13)}
    <defs><clipPath id="f-trs-w-lacrimal-x"><rect x="138" y="58" width="160" height="100" rx="8"/></clipPath></defs><rect x="138" y="58" width="160" height="100" rx="8" fill="${SK}"/><g clip-path="url(#f-trs-w-lacrimal-x)">${eye(210, 114, .76, { gland: 1 })}</g>
    ${tag(222, 42, 'ラクリマル・グランド', 269, 89, 12)}${tag(236, 170, 'るいせん', null, null, 12)}${arrow(134, 110, 90, 16, '#e09d62', 9)}
    <path d="M0 200H320V232H0Z" fill="#c9a27c"/>${T(160, 221, 'るいせんの なまえも「なみだ」', 14)}`);

  add('trs-w-wasabi', '320 236', 'すしやでは、わさびの ことを「なみだ」と よぶ ことが ある', `
    ${bg(236, '#ead3aa')}<path d="M0 0H320V12H0Z" fill="#a9713f"/>${[0, 1, 2, 3].map(i => `<path d="M${68 + i * 48} 12h46v34q-23 5 -46 0z" fill="#3f6485"/><path d="M${68 + i * 48} 12h46v5h-46z" fill="#33526e"/>`).join('')}<path d="M0 60H50V66H0Z" fill="#a9713f"/>${[6, 26].map(x => `<path d="M${x} 42h16l-2 18h-12z" fill="#6a98bd"/>`).join('')}
    ${bust(88, 92, .66, { hair: '#3f3834', top: '#fffdf8', dark: '#dcd9d0', mouth: OPEN, neck: '<path d="M-22 66L0 96L22 66L14 60L0 78L-14 60Z" fill="#6a98bd"/>', over: `<path d="M-53 -22C-54 -56 -30 -74 0 -74S54 -56 53 -22Q0 -36 -53 -22Z" fill="${WHITE}"/><path d="M-53 -22Q0 -36 53 -22L52 -32Q0 -46 -52 -32Z" fill="#6a98bd"/>` })}
    ${bust(262, 106, .62, { style: 'long', eyes: 'squint', top: '#e5b844', dark: '#c99a2c', mouth: SAD })}${tear(249, 121, .45)}${tear(275, 121, .45)}
    <rect y="156" width="320" height="80" fill="#d8b07e"/><rect y="152" width="320" height="7" fill="#efcf9f"/>
    <path d="M136 72L120 86L146 84Z" fill="${WHITE}"/><rect x="130" y="54" width="92" height="34" rx="16" fill="${WHITE}"/>${T(176, 77, '「なみだ」', 15.5, '#4f7fa8', 'middle', 700)}
    <rect x="104" y="196" width="142" height="9" rx="2" fill="#a9713f"/><path d="M120 205h14v7h-14zM216 205h14v7h-14z" fill="#8a5a34"/>
    <path d="M128 196C118 190 120 172 134 170H216C230 172 232 190 222 196Z" fill="#fffdf8"/><path d="M222 196C232 190 230 172 216 170C222 182 214 190 128 196Z" fill="#e6e1d4"/>${line('M136 182l5 -2M150 188l5 1M168 184l5 -2M186 189l5 0M202 182l4 2M146 177l4 1M194 178l5 -1', '#d6cfbd', 2)}
    <path d="M154 171Q158 162 174 162T196 171Q176 176 154 171Z" fill="#8fbf6a"/><path d="M196 171Q176 176 154 171Q176 171 194 166Z" fill="#6fa04e"/>
    <path d="M112 168C114 152 138 146 172 146S234 150 238 168C230 172 222 166 212 163Q176 156 140 163C130 166 120 174 112 168Z" fill="#c9634e"/>${line('M134 152L128 164M154 149L149 158M176 148L173 156M198 149L197 157M218 153L219 162', '#e39a88', 2.6)}
    ${tag(56, 188, 'わさび', 162, 169, 12.5)}${T(160, 229, 'すしやの ことば：わさび＝なみだ', 13.5)}`);

  add('trs-w-sparrow', '320 226', '「すずめの なみだ」は、ほんの すこし という たとえ', `
    ${bg(226, '#cfe0d6')}${tree(292, 196, 1.7, '#9fc0a4')}${tree(26, 196, 1.5, '#9fc0a4')}<path d="M0 186Q160 172 320 186V226H0Z" fill="#a9c08c"/>
    <path d="M0 158Q120 150 240 164L238 172Q120 160 0 172Z" fill="#8a6449"/><path d="M0 168Q120 158 238 170L238 172Q120 162 0 172Z" fill="#6f4f38"/>${[[22, 148, -30], [212, 154, 20]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 10Q-12 -4 0 -18Q12 -4 0 10Z" fill="#6fae88"/>`).join('')}
    <path d="M66 118L14 132L20 142L72 136Z" fill="#6f4f38"/><path d="M66 126L16 136L20 142L72 136Z" fill="#56392a"/>
    <path d="M58 126C56 96 82 76 104 70C120 50 154 50 164 74C172 100 160 128 140 142C112 160 66 154 58 126Z" fill="#efe4d0"/><path d="M66 140C84 158 118 156 140 142C158 130 168 108 166 88C156 122 110 146 66 140Z" fill="#d9c9ad"/>
    <path d="M58 124C52 100 78 78 104 72C120 78 126 96 116 112C104 128 80 134 58 134Z" fill="#a9713f"/>${line('M66 118Q86 116 102 98M64 126Q90 126 110 106M72 106Q86 104 96 90', '#5a4334', 4)}${line('M108 94Q112 106 104 116', '#fbf4e2', 3.5)}
    <path d="M98 78C98 50 122 42 140 44C158 46 168 58 168 70C150 62 128 66 114 84Z" fill="#8a4f2e"/><path d="M118 84C122 70 140 66 158 74C164 84 160 100 148 104C132 106 118 98 118 84Z" fill="#fbf6ea"/><ellipse cx="129" cy="89" rx="6" ry="6.500" fill="#3a3833"/><path d="M154 84C164 80 170 88 164 99C158 104 150 100 152 92Z" fill="#3a3833"/><path d="M150 69Q160 66 168 71L166 82Q158 76 150 74Z" fill="#3a3833"/><path d="M164 70L184 78L164 85Z" fill="#4a4640"/><path d="M164 78L184 78L164 85Z" fill="#2f2c28"/><circle cx="147" cy="70" r="6" fill="#fbf6ea"/><circle cx="147" cy="70" r="4.800" fill="#23211f"/><circle cx="148.500" cy="68.400" r="1.600" fill="${WHITE}"/>
    ${line('M104 151V163M122 148V163M98 165H110M116 165H128', '#c98a5e', 3.4)}
    ${tear(145, 86, .27)}<circle cx="145" cy="86" r="8" fill="none" stroke="#e08a4a" stroke-width="2"/>
    ${line('M153 87L208 100', '#e08a4a', 1.8)}<circle cx="252" cy="104" r="46" fill="${WHITE}"/><circle cx="252" cy="104" r="42" fill="#e6f1f2"/>${tear(252, 80, .5)}${T(252, 110, 'ほんの', 15)}${T(252, 129, 'すこし', 15)}
    ${T(160, 213, 'すずめの なみだ', 14.5)}`);

  add('trs-w-croc', '320 236', 'うそなきは「そらなみだ」。えいごでは「ワニの なみだ」と いい、1400ねんごろから ある', `
    ${bg(236, '#cfe3c4')}<path d="M0 60Q60 40 120 56T206 50V120H0Z" fill="#a3c492"/><path d="M0 110H206V200H0Z" fill="#8dbfcf"/>${line('M12 122h30M150 118h32M160 178h26', '#c4e0e8', 3)}<path d="M0 150Q70 138 130 164T206 190V206H0Z" fill="#d6bf8c"/>
    ${line('M176 118V78M186 120V88M196 118V72', '#6f9a5a', 4)}<path d="M173 76h6v16h-6zM193 70h6v16h-6z" fill="#8a6449"/>
    <path d="M0 96L10 84L18 94L28 82L36 92L46 82L54 92C62 78 78 74 86 84C92 92 100 98 118 102L166 106C178 100 188 108 186 118L182 124L92 132C80 136 74 146 62 156C40 170 20 172 0 172Z" fill="#4f9a74"/><path d="M0 140C30 144 50 134 70 128L182 124L92 132C80 136 74 146 62 156C40 170 20 172 0 172Z" fill="#3c7f5d"/>
    <path d="M76 134L92 130L176 126C184 130 182 140 172 142L104 152C84 158 64 160 50 162C62 154 70 146 76 134Z" fill="#cfd79c"/><path d="M50 162C64 160 84 158 104 152L172 142C180 141 182 134 180 130C160 138 110 142 82 150Z" fill="#a9b876"/>
    <path d="${Array.from({ length: 10 }, (_, i) => `M${94 + i * 8.6} ${(130.5 - i * .5).toFixed(1)}l3.600 8l3.600 -8.300z`).join('')}" fill="${WHITE}"/>
    <circle cx="75" cy="90" r="11" fill="#5fae86"/><circle cx="77" cy="91" r="7.500" fill="#f2df8a"/><ellipse cx="78" cy="91" rx="2.400" ry="6.400" fill="${INK}"/><path d="M65 88Q74 76 87 86Q76 84 65 88Z" fill="#3c7f5d"/><ellipse cx="176" cy="108" rx="3" ry="2" fill="#2f5f48"/>
    <path d="M20 158C34 156 44 164 42 176L56 184H18Z" fill="#4f9a74"/><path d="M42 176L56 184H18L20 178Z" fill="#3c7f5d"/>${tear(84, 111, .75)}${tear(92, 164, .5)}
    <path d="M206 0H320V206H206Z" fill="#f3dfb8"/><path d="M203 0H208V206H203Z" fill="${WHITE}"/>
    ${bust(264, 98, .68, { top: '#6a98bd', dark: '#4f7fa8', mouth: 'M-9 28Q0 38 12 26' })}
    ${line('M302 176C312 156 304 134 288 112', '#4f7fa8', 16)}${line('M300 176C309 156 301 136 287 114', '#6a98bd', 12)}<path d="M266 98C266 88 276 86 284 90C292 92 296 102 290 109C284 116 272 114 268 108Z" fill="#f9dcc2"/><path d="M290 109C284 116 272 114 268 108L266 102Q280 108 292 98Q294 104 290 109Z" fill="${SD}"/>${line('M273 90l1 7M280 89l0 7', SD, 2)}${tear(251, 118, .55)}
    <rect y="204" width="320" height="32" fill="#c9b283"/>${tag(102, 26, 'ワニの なみだ')}${T(102, 52, 'えいごで 1400ねんごろから', 12)}${tag(264, 26, 'そらなみだ')}${T(160, 225, 'どちらも うそなきの こと', 14)}`);

  add('trs-w-look', '320 236', 'じしょで「涙」の じを ひき、みぎがわに「戻」が はいって いるか みる。「涕」とも くらべる', `
    ${room(236, 150, '#dbe6d8', '#c9a27c')}<rect x="12" y="66" width="74" height="7" fill="#a98a63"/>${[[16, '#c9634e', 34], [29, '#e5b844', 28], [42, '#6a98bd', 38], [57, '#5f9f7f', 30]].map(([x, c, h]) => `<rect x="${x}" y="${66 - h}" width="11" height="${h}" rx="1.500" fill="${c}"/>`).join('')}
    ${bust(116, 70, .66, { style: 'long', top: '#6a98bd', dark: '#4f7fa8', eyes: 'open' })}<rect y="140" width="320" height="96" fill="#d3ad84"/><rect y="136" width="320" height="6" fill="#e6c8a2"/>
    <path d="M22 118L298 118L310 204H10Z" fill="#2a2924" opacity=".14"/><path d="M26 110H294L304 200H16Z" fill="#4f7fa8"/><path d="M160 112Q92 98 32 106L24 192Q92 184 160 198Z" fill="${WHITE}"/><path d="M160 112Q228 98 288 106L296 192Q228 184 160 198Z" fill="#f6eedb"/>${line('M160 112V198', '#d9c4a2', 2)}
    <rect x="104" y="124" width="35" height="54" rx="6" fill="#f7d9a8"/>${T(108, 172, '涙', 58, INK)}${T(226, 172, '涕', 58, INK)}${line('M46 124V178M56 124V170M64 124V176M270 124V176M278 124V168', '#cdbb98', 2.4, ' stroke-dasharray="6 3"')}
    ${tag(244, 66, 'みぎがわは「戻」？', 134, 128, 12)}${T(172, 156, 'と', 14)}
    ${T(160, 224, 'じしょで「涙」の じを みて みよう', 14)}`);

  add('trs-w-o4', '320 236', 'ひとみの えいごの ピューピルも、ラテンごの ことばが からだの なまえに なった', `
    ${bg(236, '#b9cfd6')}${Array.from({ length: 4 }, (_, i) => `<path d="M0 ${40 + i * 44}H320" stroke="#cbdde2" stroke-width="2.500"/>`).join('')}${line('M50 0V200M130 0V200M210 0V200M290 0V200', '#cbdde2', 2.5)}<rect y="196" width="320" height="40" fill="#d9c49a"/><rect y="192" width="320" height="5" fill="${WHITE}"/>
    ${bust(52, 128, .5, { top: '#e09d62', dark: '#c47f45' })}
    ${line('M74 176C88 194 104 188 111 168', '#e09d62', 13)}<path d="M104 166L128 142L138 152L114 176Z" fill="#c9634e"/><circle cx="112" cy="165" r="9" fill="${SK}"/>
    <circle cx="208" cy="106" r="88" fill="#a84c39"/><circle cx="206" cy="104" r="86" fill="#c9634e"/><defs><clipPath id="f-trs-w-o4-x"><circle cx="206" cy="104" r="77"/></clipPath></defs><circle cx="206" cy="104" r="77" fill="${SK}"/><g clip-path="url(#f-trs-w-o4-x)"><path d="M120 20H300V50C230 60 160 70 120 120Z" fill="#f9dcc2"/>${eye(198, 112, .78, { gland: 1 })}<path d="M250 20L290 60L180 190L150 170Z" fill="${WHITE}" opacity=".13"/></g>
    ${tag(196, 164, 'ピューピル', 198, 115)}${tag(258, 26, 'ラクリマル', 259, 86)}${T(52, 40, 'どちらも', 13)}${T(52, 58, 'ラテンごから', 13)}${T(160, 221, 'ラテンごが からだの なまえに', 14)}`);

  // ---------- かぜ ----------
  add('cb-airway', '320 240', 'はなのあなのおく（びくう）から、のどのおくのこえをだすところ（こうとう）までが、じょうきどう', `
    ${bg(240, '#d9c7dc')}<rect x="206" y="14" width="100" height="78" rx="4" fill="${WHITE}"/><rect x="212" y="20" width="88" height="66" fill="#9fbccb"/><path d="M212 74Q240 64 300 76V86H212Z" fill="#eef4f5"/>${[[222, 32], [240, 44], [262, 30], [284, 42], [274, 58], [230, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${WHITE}"/>`).join('')}<path d="M256 20V86" stroke="${WHITE}" stroke-width="4"/><path d="M0 206H320V240H0Z" fill="#b59bbb"/>
    ${g(104, 106, 1, `${HEAD}<path d="M-72 134C-52 118 6 118 20 134Z" fill="#5f9f7f"/>
    <path d="M62 30C50 25 20 26 4 30C-4 34 -10 42 -10 52C-6 60 40 62 60 48Z" fill="#a85f58"/><path d="M57 41C48 31 20 29 5 35C-5 41 -11 53 -11 66C0 75 30 73 48 64C57 58 61 49 57 41Z" fill="#dc857a"/>${line('M8 40C22 34 42 35 52 42', '#eba99f', 3)}<path d="M57 25h7l-1 8h-5zM57 49h7l-1 -7h-5z" fill="${WHITE}"/>
    <path d="M-29 70H-19V134H-29Z" fill="#e8b0a6"/><path d="M-15 92H0V134H-15Z" fill="#cfe5ee"/>
    <path d="M74 19C65 17 61 5 50 -3C34 -15 4 -15 -12 -1C-24 11 -29 28 -29 46V74C-28 80 -20 82 -17 86V102Q-8 106 2 102V86C2 80 -8 76 -11 70C-13 62 -14 58 -11 52C-16 44 -14 34 -4 27C2 23 10 21.500 20 21.500H60C66 22.500 71 22 74 19Z" fill="#f2cf6b" stroke="#f2cf6b" stroke-width="8" stroke-linejoin="round" opacity=".75"/>
    <path d="M74 19C65 17 61 5 50 -3C34 -15 4 -15 -12 -1C-24 11 -29 28 -29 46V74C-28 80 -20 82 -17 86V102Q-8 106 2 102V86C2 80 -8 76 -11 70C-13 62 -14 58 -11 52C-16 44 -14 34 -4 27C2 23 10 21.500 20 21.500H60C66 22.500 71 22 74 19Z" fill="#e0705f"/>${line('M52 6C40 -4 20 -4 6 2M56 13C42 5 20 6 4 12', '#b94f42', 3.5)}${line('M-15 92L-9 95M0 92L-6 95', '#fbd9d4', 3)}
    ${PEYE}${HAIR(HR)}${line('M-72 -46C-64 -68 -42 -82 -14 -84', '#7d604c', 8)}`)}
    ${tag(238, 112, 'びくう', 144, 110, 13)}${tag(238, 198, 'こうとう', 97, 200, 13)}
    ${line('M270 114H284V196H278', '#b8503c', 2.6)}${T(236, 150, 'ここまでが', 12.5)}${T(230, 169, 'じょうきどう', 15, '#a34a38', 'middle', 700)}`);
})();
