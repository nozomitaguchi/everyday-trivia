// 場面の図：ゆげの ことば・きりと もやと ドライアイス・やかんの ふえ
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const lb = s => `<g class="lb">${s}</g>`;
  const X = (...a) => lb(T(...a));
  const RED = '#b8503c';
  // ---------- 部品 ----------
  const puff = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M-17 9C-27 9 -27 -5 -17 -5C-18 -16 -3 -20 2 -11C10 -19 22 -12 18 -3C28 -2 26 10 16 9Q0 13 -17 9Z" fill="#d3dee3"/><path d="M-17 5C-25 5 -25 -6 -17 -6C-17 -16 -4 -19 1 -11C9 -18 19 -12 16 -4C23 -3 22 5 14 5Q0 8 -17 5Z" fill="${WHITE}"/></g>`;
  // みえない すいじょうき（点線の丸）
  const vap = (pts, r = 4.5, c = '#e2f0f5', w = 1.6) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="2.500 2"/>`).join('');
  const wet = (pts, c = '#5f94bf') => pts.map(([x, y, r = 4]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.35}" r="${(r * 0.3).toFixed(1)}" fill="${WHITE}"/>`).join('');
  const dry = (pts, c = '#a3764c') => pts.map(([x, y, r = 4]) => `<path transform="translate(${x} ${y})" d="M${-r} ${r * 0.3}L${-r * 0.4} ${-r * 0.9}L${r * 0.7} ${-r * 0.7}L${r} ${r * 0.4}L${r * 0.1} ${r}Z" fill="${c}"/>`).join('');
  const ice = (x, y, r) => `<path transform="translate(${x} ${y})" d="M0 ${-r}V${r}M${-r * 0.87} ${-r / 2}L${r * 0.87} ${r / 2}M${-r * 0.87} ${r / 2}L${r * 0.87} ${-r / 2}" stroke="#7fb3d3" stroke-width="2" stroke-linecap="round"/>`;
  const loupe = (x, y, r, rot, inner, h = 26) => `<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 ${r}V${r + h}" stroke="#8a6449" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r + 3}" fill="#5b4636"/><circle cx="${x}" cy="${y}" r="${r}" fill="#eaf4f7"/>${inner}`;
  const cross = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3.200" stroke-linecap="round"/>`;
  const wave = (x, y, r, c = '#c9634e', w = 3.2) => `<path d="M${x} ${y - r}Q${(x + r * 0.7).toFixed(1)} ${y} ${x} ${y + r}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const kettle = (x, y, s, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-25 -52C-32 -98 32 -98 25 -52" stroke="#5b4636" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M26 -20C44 -24 46 -46 58 -65L68 -59C60 -40 58 -12 28 -5Z" fill="#a3afb5"/><path d="M27 -11C46 -16 52 -36 63 -62L68 -59C60 -40 58 -12 28 -5Z" fill="#7f8d94"/><path d="M-38 0C-46 -34 -30 -54 0 -54S46 -34 38 0Q0 5 -38 0Z" fill="#c2cbcf"/><path d="M12 -53C46 -48 45 -28 38 0Q22 3 8 3C26 -14 28 -38 12 -53Z" fill="#94a1a7"/><path d="M-31 -16C-33 -32 -26 -41 -16 -45" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-22 -52Q0 -63 22 -52Q0 -47 -22 -52Z" fill="#8a979d"/><circle cy="-61" r="5" fill="#5b4636"/>${extra}</g>`;
  const whis = '<g transform="translate(63 -62) rotate(32)"><path d="M-9 -16H9V3H-9Z" fill="#c9634e"/><path d="M3 -16H9V3H3Z" fill="#a84c39"/><path d="M-11 0H11V6H-11Z" fill="#8a3f31"/><path d="M-6 -20H6V-15H-6Z" fill="#d98472"/></g>';
  const flame = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-5 0Q-5 -7 0 -12Q5 -7 5 0Z" fill="#5f9bd0"/><path transform="translate(${x} ${y}) scale(${s})" d="M-2.500 0Q-2 -4 0 -7Q2 -4 2.500 0Z" fill="#cfe8f5"/>`;
  const stove = (x, y, w) => `<path d="M${x - w / 2} ${y}h${w}v7h-${w}z" fill="#4a5359"/><path d="M${x - w / 2} ${y}h${w}v2.500h-${w}z" fill="#76838a"/>${[-1.500, -0.5, 0.5, 1.500].map(i => flame((x + i * w * 0.16).toFixed(1), y + 1)).join('')}<path d="M${x - w * 0.42} ${y}V${y - 13}h${w * 0.84}V${y}" stroke="#4a5359" stroke-width="3.500" fill="none"/>`;
  // ガラスの なべ。(x, y) が底のまんなか。水の上の すきまは すいじょうき
  const pot = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 -40h-9q-3 9 9 11M46 -40h9q3 9 -9 11" stroke="#5b4636" stroke-width="5" fill="none"/><path d="M-46 -62H46V-8Q46 0 38 0H-38Q-46 0 -46 -8Z" fill="#dcecf0" opacity=".5"/><path d="M-43 -28H43V-9Q43 -3 37 -3H-37Q-43 -3 -43 -9Z" fill="#7fb4d3"/><path d="M-43 -28Q-32 -33 -22 -28T0 -28T22 -28T43 -28V-22H-43Z" fill="#b5d9ea"/>${[[-28, -11, 4], [-10, -17, 3], [6, -10, 4.5], [22, -18, 3.500], [34, -10, 3], [-34, -20, 2.500]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#e6f4f9"/>`).join('')}<path d="M-46 -62V-8Q-46 0 -38 0H38Q46 0 46 -8V-62" stroke="#f1f8fa" stroke-width="3" fill="none"/><path d="M-50 -63H50" stroke="#f1f8fa" stroke-width="5" stroke-linecap="round"/><path d="M-46 -66Q0 -84 46 -66Z" fill="#c9dfe6"/><circle cy="-79" r="5" fill="#5b4636"/></g>`;
  const house = (x, y, w, h, c, r, o = 1) => `<g opacity="${o}"><path d="M${x} ${y}v${-h}h${w}v${h}z" fill="${c}"/><path d="M${x + w * 0.68} ${y}v${-h}h${w * 0.32}v${h}z" fill="#3a3833" opacity=".1"/><path d="M${x - 5} ${y - h}L${x + w / 2} ${y - h - w * 0.42}L${x + w + 5} ${y - h}Z" fill="${r}"/><path d="M${x + w * 0.16} ${y - h + 7}h${w * 0.26}v9h${-w * 0.26}zM${x + w * 0.58} ${y - h + 7}h${w * 0.26}v9h${-w * 0.26}z" fill="#8fb9cf"/><path d="M${x + w * 0.4} ${y}v-14h${w * 0.22}v14z" fill="#8a6449"/></g>`;
  const tower = (x, y, w, h, c, o = 1) => `<g opacity="${o}"><path d="M${x} ${y}v${-h}h${w}v${h}z" fill="${c}"/><path d="M${x + w * 0.7} ${y}v${-h}h${w * 0.3}v${h}z" fill="#3a3833" opacity=".12"/>${Array.from({ length: Math.floor((h - 10) / 14) }, (_, i) => `<path d="M${x + 5} ${y - h + 8 + i * 14}h${w - 10}v6h${10 - w}z" fill="#cfe3ec"/>`).join('')}</g>`;
  // 左の人から右へ、白さが こくなる かすみ
  const mist = (id, stops, h, c = '#eef2f1') => `<defs><linearGradient id="${id}">${stops.map(([o, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const ruler = (x0, x1, y, marks, c = INK) => `<path d="M${x0} ${y}H${x1}" stroke="${c}" stroke-width="2.500"/><path d="${marks.map(m => `M${m} ${y - 6}v12`).join('')}" stroke="${c}" stroke-width="2.500" stroke-linecap="round"/>`;
  // よこ顔（右むき）。原点は頭のまんなか
  const profile = (x, y, s, top, hair, blow = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 98C-34 54 -20 44 -2 44S28 54 30 98Z" fill="${top}"/><path d="M-12 34H14V46Q2 56 -12 46Z" fill="#e8b993"/><path d="M0 -42C24 -42 39 -27 39 -8C39 -3 41 0 44 5C47 10 45 14 40 14C38 15 38 17 38 20C37 33 24 42 4 42C-22 42 -42 26 -42 0C-42 -26 -22 -42 0 -42Z" fill="#f3cfae"/>${blow ? '<path d="M37 18Q43 18 43 21.500T37 26Z" fill="#d98472"/>' : `<path d="M28 25Q33 28 37 23" stroke="${INK}" stroke-width="2.400" fill="none" stroke-linecap="round"/>`}<circle cx="16" cy="18" r="7" fill="#eda9a0" opacity=".8"/><ellipse cx="25" cy="-1" rx="2.800" ry="4" fill="${INK}"/><path d="M37 -16C30 -20 25 -24 22 -30C18 -22 8 -16 -4 -15C-4 -6 -8 -2 -10 4C-20 4 -18 22 -8 20C-10 30 -16 36 -24 35C-40 28 -47 14 -47 -4C-47 -32 -26 -49 2 -49C24 -49 37 -36 37 -16Z" fill="${hair}"/><ellipse cx="-11" cy="11" rx="6.500" ry="8.500" fill="#f3cfae"/></g>`;

  // ========== ことば ==========
  add('sw-suijoki', '320 212', '「すいじょうき」の いちばん ふるい れいは えどじだいの『せいみかいそう』（1837から1847ねん）。いまの じしょでは みずが じょうはつして できた むしょくとうめいの きたい', `
    ${bg(212, '#e2cda6')}<path d="M0 0H146V150H0Z" fill="#cdb183"/><path d="M12 14H134V104H12Z" fill="#f2e6cb"/><path d="M42 14V104M73 14V104M104 14V104M12 44H134M12 74H134" stroke="#a5815a" stroke-width="2.500"/><path d="M12 14H134V104H12Z" fill="none" stroke="#8a6449" stroke-width="5"/>
    <path d="M0 150H146V212H0Z" fill="#b5b07c"/><path d="M0 178H146" stroke="#9c9866" stroke-width="2"/>
    <path d="M14 136H132V146H14Z" fill="#8a5a3c"/><path d="M22 146h9v12h-9zM115 146h9v12h-9z" fill="#6f452e"/>
    <path d="M30 128L98 128L108 136H24Z" fill="#e8dcc0"/><path d="M30 122L96 122L106 132H24Z" fill="#48688a"/><path d="M24 132H106V136H24Z" fill="#35506d"/>
    <g transform="rotate(-6 76 82)"><path d="M46 44H102V120H46Z" fill="#35506d"/><path d="M46 44H98V117H46Z" fill="#557a9f"/><path d="M52 50H65V106H52Z" fill="#f7efd9"/><path d="M58.500 54v48" stroke="#5b4636" stroke-width="2.500" stroke-dasharray="6 4"/><path d="M98 50h-5M98 66h-5M98 82h-5M98 98h-5" stroke="#f7efd9" stroke-width="1.800"/></g>
    <path d="M146 0H320V212H146Z" fill="#6f909a"/><path d="M146 48H320M146 96H320M196 0V48M262 0V48M174 48V96M236 48V96M300 48V96M196 96V152M262 96V152" stroke="#82a1aa" stroke-width="2"/><path d="M146 158H320V212H146Z" fill="#b98d63"/><path d="M146 158H320V164H146Z" fill="#d3aa7f"/><path d="M143 0H149V212H143Z" fill="#f2e6cb"/>
    ${stove(232, 166, 104)}${pot(232, 152, 1)}${vap([[202, 110], [220, 103], [236, 113], [252, 102], [266, 112]], 4.5, WHITE)}
    ${lb(`<rect x="14" y="162" width="118" height="42" rx="12" fill="${WHITE}"/>${T(73, 179, 'せいみかいそう', 13)}${T(73, 197, '1837〜1847ねん', 13, INK, 'middle', 700)}`)}
    ${tag(233, 32, 'むしょくとうめいの きたい', 236, 108)}${tag(233, 194, 'すいじょうき', null, null, 13)}`);

  {
    const row = (y, h, c, d, name, year, mean, art) => `<path d="M0 ${y}H320V${y + h}H0Z" fill="${c}"/><path d="M0 ${y + h - 12}H320V${y + h}H0Z" fill="${d}"/>${art}${lb(`<rect x="102" y="${y + 9}" width="78" height="19" rx="9.500" fill="#4f7fa8"/>${T(141, y + 23, year, 12.5, '#fff', 'middle', 700)}`)}${X(192, y + 24, name, 15, INK, 'start', 700)}${X(104, y + 45, mean, 13, INK, 'start')}`;
    add('sw-table', '320 216', 'ゆげは 1420ねんから、じょうきは 1810ねんから、すいじょうきは 1837から1847ねんの れい。いまの いみは、ゆげは みずの つぶ、すいじょうきは みえない きたい', `
      ${row(0, 72, '#eac9a4', '#b98d63', 'ゆげ', '1420', 'みずの つぶ（みえる）', `${shadow(48, 65, 28, 3)}<path d="M20 40H78Q76 62 58 64H40Q22 62 20 40Z" fill="#c9634e"/><path d="M58 40H78Q76 62 58 64H50Q62 56 58 40Z" fill="#a84c39"/><ellipse cx="49" cy="40" rx="29" ry="5" fill="#7a3c30"/><ellipse cx="49" cy="40.500" rx="25" ry="3.500" fill="#d9a45c"/>${puff(40, 26, 0.55)}${puff(58, 15, 0.68)}`)}
      ${row(72, 72, '#b9d3dc', '#5f8fb0', 'じょうき', '1810', 'ふつうは すいじょうき', `<path d="M10 122H88L78 138H22Z" fill="#6b4a35"/><path d="M10 122H88L86 126H12Z" fill="#8a6449"/><path d="M40 122V94H52V122Z" fill="#3f4a50"/><path d="M40 98h12v5h-12z" fill="#c9634e"/><circle cx="60" cy="127" r="11" fill="#c9634e"/><path d="M60 116v22M49 127h22M52 119l16 16M68 119l-16 16" stroke="#e8b0a0" stroke-width="2"/><path d="M22 122V88M22 92L34 118H22Z" stroke="#5b4636" stroke-width="2" fill="#f2e6cb"/><path d="M46 90Q48 80 60 83Q70 76 78 84Q86 86 82 92Q68 96 58 92Q50 96 46 90Z" fill="#7f8d94"/><path d="M0 134Q10 129 20 134T40 134T60 134T80 134T100 134V144H0Z" fill="#5f8fb0"/>`)}
      ${row(144, 72, '#83a59c', '#a98a63', 'すいじょうき', '1837〜', 'みえない きたい', `${stove(49, 205, 60)}${pot(49, 196, 0.54)}${vap([[34, 172], [44, 168], [54, 173], [64, 168]], 3, WHITE, 1.4)}`)}`);
  }

  add('sw-teachers', '320 236', 'しょうがっこうの せんせいに やかんの しろい ものを たずねると、「すいじょうき」が 55%、「ゆげ」が 38%', `
    ${room(236, 196, '#efe1c6', '#c9a27c')}
    <rect x="10" y="14" width="196" height="164" rx="3" fill="#a9825c"/><rect x="16" y="20" width="184" height="150" fill="#47705f"/><path d="M16 20H200V26H16Z" fill="#3a5e50"/><path d="M10 172H206V178H10Z" fill="#c9a27c"/><path d="M150 169h16v4h-16z" fill="${WHITE}"/><path d="M172 169h11v4h-11z" fill="#e5b844"/>
    <path d="M36 142V54H82V142Z" fill="#8dbbd3"/><path d="M72 142V54H82V142Z" fill="#6a98bd"/><path d="M130 142V81.200H176V142Z" fill="#f0b27a"/><path d="M166 142V81.200H176V142Z" fill="#d98f55"/><path d="M24 142H190" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>
    ${X(59, 46, '55%', 18, WHITE, 'middle', 700)}${X(153, 73, '38%', 18, WHITE, 'middle', 700)}${X(59, 160, 'すいじょうき', 13, WHITE)}${X(153, 160, 'ゆげ', 13, WHITE)}
    ${person(230, 214, 2.3, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#4a3b30', arm: '<path d="M-6 -21.500L-14 -27M6 -21.500L8.600 -13.500" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-15.400" cy="-28" r="1.800" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    <path d="M248 184H320V194H248Z" fill="#a9825c"/><path d="M248 184H320V187H248Z" fill="#d3aa7f"/><path d="M256 194h8v42h-8zM310 194h8v42h-8z" fill="#8a6449"/>
    ${kettle(276, 183, 0.52)}${puff(302, 138, 0.42)}${puff(296, 118, 0.62)}
    ${lb(`<path d="M242 74L236 108L258 74Z" fill="${WHITE}"/><rect x="216" y="30" width="96" height="46" rx="14" fill="${WHITE}"/>${T(264, 49, 'せんせいの', 13)}${T(264, 67, 'こたえ', 13)}`)}`);

  add('sw-steam', '320 216', 'えいごの スチームは、みえない すいじょうきと、ひえて できた しろい もやの りょうほうの いみで つかう', `
    ${bg(216, '#b8655a')}<path d="M0 54H320M0 108H320M0 162H320M60 0V54M160 0V54M260 0V54M10 54V108M110 54V108M210 54V108M310 54V108M60 108V162M160 108V162M260 108V162" stroke="#c57a6e" stroke-width="2"/>
    <rect y="186" width="320" height="30" fill="#6f4636"/><rect y="186" width="320" height="5" fill="#96664f"/>
    <path d="M-20 186C-40 90 20 84 26 96C60 110 58 150 52 186Z" fill="#e5b844"/><path d="M30 98C60 110 58 150 52 186H26C40 160 44 120 30 98Z" fill="#c4962f"/>
    <path d="M46 176C84 172 86 138 104 116L120 124C108 156 100 192 48 192Z" fill="#d6a838"/><path d="M48 186C92 184 98 152 113 120L120 124C108 156 100 192 48 192Z" fill="#a97f26"/><ellipse cx="112" cy="119.500" rx="9.500" ry="4" transform="rotate(27 112 119.500)" fill="#6b4a1c"/>
    ${vap([[122, 104], [134, 110], [130, 92], [144, 98], [142, 82], [155, 88]], 4.8, WHITE, 1.8)}
    ${puff(186, 90, 1)}${puff(218, 80, 1.500)}${puff(266, 74, 1.750, 0.94)}${wet([[200, 82, 2.5], [216, 88, 3], [230, 76, 2.5], [250, 82, 3], [266, 68, 2.5], [280, 80, 3], [188, 90, 2.5]])}
    ${lb(`<path d="M108 36L122 72M160 26L196 46" stroke="#ffe08a" stroke-width="3.500"/><path d="M114 73L126 84L129 67ZM194 38L207 52L188 53Z" fill="#ffe08a"/><rect x="54" y="9" width="108" height="28" rx="14" fill="#4f7fa8"/>${T(108, 29, 'スチーム', 17, '#fff', 'middle', 700)}`)}
    ${tag(200, 146, 'みえない すいじょうき', 144, 98)}${tag(262, 116, 'しろい もや', 260, 88)}`);

  add('sw-steam-wrong', '320 206', 'デルフト こうか だいがくの ぶつりの きょうざいは、しろい もやを スチームと よぶのは かがくてきには ただしくないと ちゅういしている', `
    ${bg(206, '#cddde0')}<path d="M0 0H320V70H0Z" fill="#b5d2de"/>${cloud(262, 22, 0.8)}
    ${[[4, '#b5694f'], [46, '#8a5a4a'], [88, '#c78a5c'], [130, '#a8604c'], [172, '#8f6a58'], [214, '#bb7a58']].map(([x, c], i) => `<path d="M${x} 76V34h5v-7h6v-7h6v-7h8v7h6v7h6v7h5V76Z" fill="${c}"/><path d="M${x + 8} 40h7v10h-7zM${x + 27} 40h7v10h-7zM${x + 17.5} 24h7v9h-7z" fill="${i % 2 ? '#f0e4c8' : '#dcebee'}"/>`).join('')}
    <path d="M0 62H320V84H0Z" fill="#6f9fb8"/><path d="M20 70h40M120 74h50M230 69h44" stroke="#9cc3d5" stroke-width="2" stroke-linecap="round"/>
    <path d="M0 80H320V88H0Z" fill="${WHITE}"/><path d="M0 88H320V206H0Z" fill="#b98d63"/><path d="M0 88H320V94H0Z" fill="#d3aa7f"/>
    <path d="M286 92V60M294 92V66M279 92V68" stroke="#5f9f7f" stroke-width="2.500"/><path d="M281 62V50l5 5l5 -5v12q-5 4 -10 0zM290 68V58l4 4l4 -4v10q-4 3 -8 0zM275 70V60l4 4l4 -4v10q-4 3 -8 0z" fill="#d9695a"/><path d="M272 82h30l-4 24h-22z" fill="#4f7fa8"/><path d="M291 82h11l-4 24h-9z" fill="#3b6489"/>
    <path d="M22 116L158 106L298 116V200L158 190L22 200Z" fill="#6b4a35"/><path d="M28 108Q96 96 158 108V186Q96 174 28 190Z" fill="#fbf4e2"/><path d="M158 108Q222 96 292 108V190Q222 174 158 186Z" fill="#f1e6cd"/><path d="M158 108Q172 102 184 102V179Q168 180 158 186Z" fill="#d9caa9"/>
    <path d="M40 116Q92 106 146 114V174Q92 166 40 177Z" fill="#7d9fae"/>${puff(92, 136, 1.250)}
    ${tag(93, 164, 'しろい もや', 92, 140)}
    ${X(224, 137, '＝ スチーム', 17, INK, 'middle', 700)}${cross(278, 118, 11)}${X(225, 160, 'かがくでは', 13)}${X(225, 176, 'ただしくない', 13)}`);

  add('steam-sw-look', '320 236', 'すいはんきや でんきポットの「じょうき」と かいて ある ところを さがし、でて くる しろい ものは りかでは なにの つぶか かんがえる。ちかづかない、さわらない', `
    ${room(236, 190, '#cfdccb', '#c9a27c')}<path d="M0 0H206V18H0Z" fill="#a9825c"/><path d="M0 18H206V22H0Z" fill="#8a6449"/><path d="M0 134H206V146H0Z" fill="#e2cda6"/><path d="M0 146H200V206H0Z" fill="#8fa89c"/><path d="M0 146H200V151H0Z" fill="#76907f"/><path d="M66 151V206M134 151V206" stroke="#76907f" stroke-width="2.500"/><path d="M52 160v12M80 160v12M120 160v12M148 160v12" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${shadow(54, 133, 42, 4)}<path d="M12 100Q12 72 54 72T96 100V122Q96 132 86 132H22Q12 132 12 122Z" fill="#f4efe4"/><path d="M76 76Q96 82 96 100V122Q96 132 86 132H68Q82 120 76 76Z" fill="#d6cfbf"/><path d="M12 98H96" stroke="#b9b1a0" stroke-width="2"/><ellipse cx="66" cy="76" rx="9" ry="3" fill="#4a5359"/><rect x="24" y="106" width="22" height="16" rx="3" fill="#8fb9a5"/><circle cx="54" cy="114" r="4" fill="#e09d62"/>
    ${puff(68, 60, 0.6)}${puff(76, 42, 0.8, 0.95)}
    ${shadow(158, 133, 28, 3)}<path d="M132 82Q132 70 144 68H172Q184 70 184 82V132H132Z" fill="#6a98bd"/><path d="M170 68Q184 70 184 82V132H168Q174 100 170 68Z" fill="#4f7fa8"/><path d="M132 84L122 88V97L132 96Z" fill="#4f7fa8"/><path d="M140 66Q158 52 176 66" stroke="#4a5359" stroke-width="4" fill="none"/><ellipse cx="146" cy="69" rx="7" ry="2.500" fill="#33383d"/>${puff(146, 52, 0.5)}${puff(138, 36, 0.62, 0.95)}
    ${lb(`<rect x="38" y="81" width="49" height="17" rx="3" fill="#e5b844"/>${T(62.500, 94, 'じょうき', 11.5)}<rect x="134" y="99" width="49" height="17" rx="3" fill="#e5b844"/>${T(158.500, 112, 'じょうき', 11.5)}`)}
    ${shadow(270, 220, 24)}${person(270, 219, 2.1, { top: '#e09d62', bottom: '#4f6f8c', long: true })}
    ${lb(`<path d="M262 98L268 122L282 98Z" fill="${WHITE}"/><rect x="206" y="52" width="108" height="48" rx="15" fill="${WHITE}"/>${T(260, 71, 'りかでは', 13)}${T(260, 90, 'なにの つぶ？', 13)}`)}
    ${tag(96, 220, 'ちかづかない・さわらない', null, null, 13, RED)}`);

  // ========== きり・もや ==========
  add('sf-fog-1km', '320 208', 'きりは、ちいさな みずの つぶで、みとおせる きょり（してい）が 1キロメートル みまんの じょうたい', `
    ${bg(208, '#c3d3d6')}<path d="M0 142H320V208H0Z" fill="#8fae86"/><path d="M0 150H320V172H0Z" fill="#8d9494"/><path d="M6 161H320" stroke="#dfe3e0" stroke-width="2.500" stroke-dasharray="16 11"/>
    ${tree(60, 146, 1.1)}${house(74, 148, 38, 34, '#e8cfa6', '#b3614f')}${tree(128, 146, 1.1)}${house(144, 148, 38, 36, '#d6c5ae', '#5f7f98')}${tree(200, 146, 1.1)}${house(220, 148, 40, 38, '#e8cfa6', '#b3614f')}${tower(274, 148, 32, 80, '#a08b7c')}
    ${mist('sf-fog-1km-g', [[0.08, 0], [0.36, 0.42], [0.6, 0.86], [0.74, 1]], 176, '#eef2f1')}
    ${puff(238, 128, 1.500, 0.7)}${puff(292, 142, 1.600, 0.7)}${puff(276, 98, 1.300, 0.6)}
    ${wet([[118, 84, 2], [140, 72, 5], [160, 92, 2], [182, 76, 2.6], [204, 100, 2.2], [214, 66, 2.4], [240, 82, 2.6], [262, 70, 2.2], [292, 78, 2.4], [306, 112, 2.2], [252, 112, 2.2]], '#8fb6cf')}
    ${shadow(28, 168, 13, 3)}${person(28, 167, 1.500, { top: '#e5b844', bottom: '#4f6f8c' })}
    <path d="M0 174H320V208H0Z" fill="#b9a27a"/>${ruler(28, 236, 182, [28, 236])}
    ${X(28, 202, 'ここ', 13)}${X(236, 202, '1キロメートル', 13)}
    ${tag(236, 38, 'その さきは みえない', null, null, 13)}${tag(64, 38, 'みずの つぶ', 137, 69)}`);

  // 目もりは 1キロ=27。人が 30、10キロが 300
  add('sf-moya', '320 214', 'もやは、ちいさな みずの つぶや しめった つぶで、みとおせる きょりが 1キロメートル いじょう 10キロメートル みまん', `
    ${bg(214, '#c6d9de')}<path d="M206 150L254 70L276 104L290 88L320 140V150Z" fill="#6f9a86"/><path d="M254 70L276 104L262 150H240Z" fill="#5a8372"/>
    <path d="M44 150Q160 134 320 144V182H44Z" fill="#8fb583"/>
    <path d="M70 162Q180 148 320 158V170Q190 160 92 178Z" fill="#8dbbd3"/><path d="M0 116Q30 112 42 124Q56 150 112 168L128 182H0Z" fill="#6f9f6c"/><path d="M0 116Q30 112 42 124L38 130Q20 122 0 124Z" fill="#8fbb80"/>
    ${house(66, 154, 26, 22, '#e8cfa6', '#b3614f')}${tree(104, 152, 0.8)}${house(114, 150, 24, 20, '#efe1c6', '#5f7f98')}${tower(146, 149, 20, 52, '#c98f6b')}${tree(176, 149, 0.7)}${tower(186, 148, 18, 40, '#b7a690')}${tower(208, 148, 16, 58, '#a9806b')}
    ${mist('sf-moya-g', [[0.18, 0], [0.5, 0.3], [0.8, 0.68], [0.93, 0.95]], 182, '#e6edec')}
    ${wet([[120, 84, 1.8], [150, 72, 2], [180, 90, 1.8], [226, 66, 2], [286, 74, 2], [250, 108, 1.800], [302, 116, 2]], '#8fb6cf')}
    ${person(26, 119, 1.350, { top: '#c9634e', bottom: '#4f6f8c', long: true })}
    <path d="M0 180H320V214H0Z" fill="#b9a27a"/>${ruler(30, 300, 189, [30, 57, 300])}<path d="M57 189H300" stroke="#4f7fa8" stroke-width="5"/><path d="M57 183v12M300 183v12" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/>
    ${X(57, 209, '1キロ', 13)}${X(292, 209, '10キロ', 13)}
    ${tag(206, 32, '1キロより さきも みえる', 156, 104, 13)}`);

  {
    const half = (id, x, art) => `<g transform="translate(${x})"><clipPath id="${id}"><rect width="160" height="206"/></clipPath><g clip-path="url(#${id})">${art}</g></g>`;
    const ar = (a, b, y) => `<path d="M${a + 5} ${y}H${b - 5}" stroke="${INK}" stroke-width="2.500"/><path d="M${a} ${y}l9 -5v10zM${b} ${y}l-9 -5v10z" fill="${INK}"/>`;
    add('sf-noumu', '320 206', 'みとおせる きょりが りくの うえで およそ 100メートル、うみの うえで 500メートル いかの きりは のうむ。のうむちゅういほうと おなじ きじゅん', `
      ${half('sf-noumu-a', 0, `${bg(206, '#c9cfcc', 160)}${house(78, 140, 34, 30, '#c9a98a', '#8f6257')}${tree(66, 140, 1)}<path d="M0 138H160V206H0Z" fill="#7f8685"/><path d="M4 158H160" stroke="#e5e7e2" stroke-width="3" stroke-dasharray="15 10"/><path d="M128 140V84M128 88H146" stroke="#6b7276" stroke-width="4"/><rect x="118" y="78" width="38" height="13" rx="6" fill="#4a5359"/><circle cx="147" cy="84.500" r="4" fill="#c9634e"/>
        <defs><linearGradient id="sf-noumu-g"><stop offset=".25" stop-color="#eceeea" stop-opacity=".15"/><stop offset=".7" stop-color="#eceeea" stop-opacity=".9"/><stop offset=".84" stop-color="#eceeea"/></linearGradient></defs><rect width="160" height="164" fill="url(#sf-noumu-g)"/>${puff(134, 104, 1.300, 0.7)}${puff(146, 144, 1.200, 0.7)}
        <path d="M58 143L112 132V160L58 151Z" fill="#fff0b8" opacity=".75"/>${shadow(34, 163, 30, 3)}<path d="M4 158V142Q5 137 12 136L19 124H40L50 137Q59 138 60 145V158Z" fill="#c9634e"/><path d="M4 150H60V158H4Z" fill="#a84c39"/><path d="M21 127H29V136H16ZM32 127H39L45 136H32Z" fill="#cde2e8"/><circle cx="17" cy="158" r="6.500" fill="#33383d"/><circle cx="48" cy="158" r="6.500" fill="#33383d"/><circle cx="17" cy="158" r="2.500" fill="#c2cbcf"/><circle cx="48" cy="158" r="2.500" fill="#c2cbcf"/><circle cx="58" cy="147" r="3" fill="#fff0b8"/>${ar(60, 134, 173)}`)}
      ${half('sf-noumu-b', 160, `${bg(206, '#bccfd6', 160)}<path d="M118 126L124 76H138L144 126Z" fill="#d6d0c4"/><path d="M122 92h18l1 12h-20z" fill="#b3614f"/><path d="M126 64h10v12h-10z" fill="#5b4636"/><path d="M108 136Q112 122 130 122T156 138Z" fill="#8a8378"/><path d="M0 134H160V206H0Z" fill="#5f8fa8"/><rect width="160" height="164" fill="url(#sf-noumu-g)"/>${puff(134, 92, 1.300, 0.7)}${puff(140, 134, 1.300, 0.7)}
        <path d="M6 138H62L54 156H16Z" fill="#c9634e"/><path d="M6 138H62L60 143H8Z" fill="${WHITE}"/><path d="M20 138V122H42V138Z" fill="#f4efe4"/><path d="M36 138V122H42V138Z" fill="#cfc8b8"/><path d="M24 126h9v7h-9z" fill="#6a98bd"/><path d="M31 122V104" stroke="#5b4636" stroke-width="2.500"/><circle cx="31" cy="103" r="3.500" fill="#ffe08a"/><path d="M0 154Q10 149 20 154T40 154T60 154T80 154T100 154T120 154T140 154T160 154V206H0Z" fill="#4f7f9b"/>${ar(62, 134, 173).replaceAll(INK, WHITE)}`)}
      <path d="M158 0h4V206h-4z" fill="${WHITE}"/>
      ${tag(160, 24, 'のうむ（こい きり）', null, null, 13)}${tag(80, 191, 'りく：100メートル', null, null, 13)}${tag(240, 191, 'うみ：500メートル', null, null, 13)}`);
  }

  {
    const row = (y, c, d, name, l1, l2, art, lens) => `<path d="M0 ${y}H320V${y + 74}H0Z" fill="${c}"/>${art}<path d="M0 ${y + 68}H320V${y + 74}H0Z" fill="${d}"/>${loupe(98, y + 34, 23, -48, lens, 14)}${X(144, y + 28, name, 17, INK, 'start', 700)}${X(144, y + 51, l1, 12.5, INK, 'start')}${lb(`<rect x="204" y="${y + 11}" width="106" height="23" rx="11.500" fill="#4f7fa8"/>${T(257, y + 27.500, l2, 13, '#fff', 'middle', 700)}`)}`;
    add('sf-table', '320 222', 'きりは ちいさな みずの つぶで 1キロ みまん、もやは みずや しめった つぶで 1キロから 10キロ、えんむは かわいた ちいさな つぶで 10キロ みまん', `
      ${row(0, '#d5dfdf', '#8fa8a4', 'きり', 'みずの つぶ', '1キロ みまん', `${house(16, 68, 34, 24, '#d9c4a2', '#a5776c')}${puff(28, 36, 0.8, 0.85)}${puff(46, 54, 0.95, 0.9)}${puff(16, 60, 0.8, 0.9)}`, wet([[88, 26, 5], [104, 22, 4.5], [110, 38, 5], [95, 42, 5.5], [82, 38, 3.500]]))}
      ${row(74, '#b7d0cf', '#7fa58c', 'もや', 'みず・しめった つぶ', '1〜10キロ', `<path d="M0 142L34 92L70 142Z" fill="#8fb3a6"/>${tower(12, 142, 14, 28, '#c9a98a')}${tower(34, 142, 12, 20, '#b39a86')}<path d="M0 118Q30 110 70 120V128Q34 118 0 128Z" fill="${WHITE}" opacity=".6"/>`, wet([[88, 100, 4], [106, 98, 3.500], [84, 114, 3]]) + `<circle cx="100" cy="114" r="6.500" fill="#8dbbd3"/><circle cx="109" cy="110" r="5" fill="#8dbbd3"/>` + dry([[100, 114, 3.500], [109, 110, 2.500]]))}
      ${row(148, '#e0cfa6', '#a98a63', 'えんむ', 'かわいた つぶ', '10キロ みまん', `<path d="M0 216L30 168L70 216Z" fill="#b7ab82"/>${tower(8, 216, 13, 30, '#b08f70')}${tower(40, 216, 12, 22, '#b08f70')}<path d="M0 148H74V216H0Z" fill="#e0cfa6" opacity=".4"/>${dry([[14, 164, 2], [34, 160, 2.2], [54, 172, 2], [64, 158, 2], [24, 180, 2]])}`, dry([[88, 174, 5], [104, 172, 4], [111, 184, 5], [97, 190, 5.500], [83, 188, 3.500]]))}`);
  }

  add('sf-enmu', '320 214', 'えんむは、かわいた ちいさな つぶで みとおせる きょりが 10キロメートル みまんの じょうたい。しろっぽく かすんで みえても、みずの つぶでは ない', `
    ${bg(214, '#e3d8ba')}<circle cx="262" cy="36" r="15" fill="#f5e6b4"/><path d="M120 150L186 74L214 104L238 80L320 150Z" fill="#a9b08f"/><path d="M186 74L214 104L204 150H176Z" fill="#9aa384"/><rect width="320" height="160" fill="#e3d8ba" opacity=".5"/>
    ${tower(196, 156, 22, 54, '#b89a7c', 0.75)}${tower(228, 156, 26, 40, '#a88d78', 0.75)}${tower(266, 156, 20, 62, '#b89a7c', 0.75)}${tower(292, 156, 24, 36, '#a88d78', 0.75)}${tower(142, 156, 24, 38, '#a88d78', 0.8)}
    <rect width="320" height="160" fill="#eadfc2" opacity=".35"/><path d="M0 154Q160 142 320 154V214H0Z" fill="#a8a877"/>
    ${house(258, 184, 42, 30, '#e8cfa6', '#a85a48')}${tree(236, 184, 1.1, '#7f9a66')}${tree(314, 186, 1.100, '#7f9a66')}
    ${dry([[136, 40, 2.4], [164, 58, 2.2], [190, 34, 2.4], [216, 62, 2.2], [238, 46, 2], [292, 66, 2.4], [306, 28, 2.2], [154, 92, 2.2], [276, 92, 2.2], [234, 108, 2.200], [128, 112, 2.200]], '#8a6a4a')}
    ${loupe(66, 84, 44, -36, dry([[48, 62, 8], [76, 58, 7], [92, 80, 8], [68, 84, 10], [40, 88, 7], [58, 108, 8], [84, 106, 7]]) + dry([[46, 60, 4], [66, 81, 5], [90, 78, 4], [56, 106, 4]], '#c49a6c'), 34)}
    ${tag(200, 22, 'しろっぽく かすむ', null, null, 13)}${tag(134, 198, 'かわいた つぶ：みずでは ない', null, null, 13)}`);

  add('sf-kasumi', '320 212', '「かすみ」は きしょう かんそくで きまった いみが ないので、きしょうちょうの よほうや かいせつでは つかわない', `
    ${bg(212, '#51677a')}<path d="M0 0H320V10H0Z" fill="#3f5263"/><path d="M40 10v8M160 10v8M280 10v8" stroke="#2f3f4d" stroke-width="5"/><path d="M28 18h24l-5 11H33zM268 18h24l-5 11h-14z" fill="#e8dfc6"/>
    <rect y="172" width="320" height="40" fill="#8a7a69"/><rect y="172" width="320" height="5" fill="#a89883"/>
    <rect x="14" y="36" width="196" height="122" rx="5" fill="#2f3b45"/><clipPath id="sf-kasumi-c"><rect x="20" y="42" width="184" height="110"/></clipPath><g clip-path="url(#sf-kasumi-c)"><path d="M20 42H204V152H20Z" fill="#cfe0e4"/><path d="M20 116L66 78L104 108L142 72L204 116V152H20Z" fill="#8fae9f"/><path d="M20 128Q70 112 120 126T204 122V152H20Z" fill="#9dbd84"/><circle cx="38" cy="124" r="11" fill="#eab6bd"/><circle cx="52" cy="128" r="9" fill="#f3cdd1"/><circle cx="184" cy="122" r="12" fill="#eab6bd"/><circle cx="170" cy="128" r="9" fill="#f3cdd1"/><path d="M10 100Q50 92 90 100T170 98T214 100V109Q170 104 130 110T50 108T10 112Z" fill="${WHITE}" opacity=".75"/><path d="M10 84Q80 76 130 84T214 82V89Q170 86 130 91T10 91Z" fill="${WHITE}" opacity=".6"/></g>
    <path d="M104 158h16v16h-16z" fill="#2f3b45"/>
    ${shadow(262, 198, 26)}${person(262, 197, 2.200, { top: '#4f7fa8', bottom: '#3f4a5c', mouth: 'M-1.800 -27.200H1.800', arm: '<path d="M-6 -21.500L-15 -24M6 -21.500L8.600 -13.500" stroke="#4f7fa8" stroke-width="3.600" stroke-linecap="round"/><circle cx="-16.500" cy="-24.400" r="1.800" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    ${lb(`<rect x="62" y="54" width="86" height="30" rx="6" fill="${WHITE}"/>${T(105, 75, 'かすみ', 18, INK, 'middle', 700)}`)}${cross(150, 56, 13)}
    ${lb(`<path d="M254 84L260 102L272 84Z" fill="${WHITE}"/><rect x="210" y="38" width="106" height="48" rx="14" fill="${WHITE}"/>${T(263, 57, 'きしょうちょうは', 11.5)}${T(263, 75, 'つかわない', 13)}`)}
    ${tag(112, 192, 'きまった いみが ない', null, null, 13)}`);

  {
    const col = (i, c, art, lens, s) => `<g transform="translate(${i * 80})"><clipPath id="sf-same-drops-${i}"><rect width="80" height="222"/></clipPath><g clip-path="url(#sf-same-drops-${i})"><rect width="81" height="222" fill="${c}"/>${art}</g><path d="M40 92V112" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="4 3"/>${loupe(40, 142, 28, -40, lens, 14)}${tag(40, 204, s, null, null, 14)}</g>`;
    const d = wet([[30, 132, 5.500], [48, 128, 5], [54, 146, 5.500], [37, 150, 6], [24, 147, 4]]);
    add('sf-same-drops', '320 222', 'くもも、きりや もやも、ゆげも、みずや こおりの ちいさな つぶで できている', `
      ${col(0, '#7fb2cf', `${cloud(44, 56, 1.150)}${cloud(20, 76, 0.7, '#dfeaee')}<path d="M0 190Q40 176 81 188V222H0Z" fill="#7fae86"/>`, wet([[30, 130, 5], [52, 146, 5.500], [32, 154, 4.500]]) + ice(48, 129, 7) + ice(36, 143, 5), 'くも')}
      ${col(1, '#b9c9cb', `${house(18, 94, 38, 30, '#d9c4a2', '#a5776c')}<rect width="81" height="100" fill="#dfe6e5" opacity=".5"/>${puff(20, 84, 1.100, 0.9)}${puff(58, 72, 1.100, 0.9)}${puff(42, 92, 1.100, 0.95)}<path d="M0 98H81V222H0Z" fill="#8fa391"/>`, d, 'きり')}
      ${col(2, '#bfd6d6', `<path d="M0 100L40 36L81 100Z" fill="#8fb3a6"/>${tower(12, 100, 16, 36, '#c9a98a')}${tower(48, 100, 18, 26, '#b39a86')}<rect width="81" height="100" fill="#dfe9e8" opacity=".4"/><path d="M0 68Q40 58 81 70V78Q40 68 0 78Z" fill="${WHITE}" opacity=".6"/><path d="M0 98H81V222H0Z" fill="#7f9f8a"/>`, d, 'もや')}
      ${col(3, '#e8c9a4', `<path d="M10 72H70Q68 96 50 99H30Q12 96 10 72Z" fill="#c9634e"/><path d="M52 72H70Q68 96 50 99H42Q56 90 52 72Z" fill="#a84c39"/><ellipse cx="40" cy="72" rx="30" ry="5" fill="#7a3c30"/><ellipse cx="40" cy="72.500" rx="26" ry="3.500" fill="#d9a45c"/>${puff(32, 56, 0.7)}${puff(48, 38, 0.9)}<path d="M0 98H81V222H0Z" fill="#a9825c"/><path d="M0 98H81V103H0Z" fill="#c9a27c"/>`, d, 'ゆげ')}
      <path d="M79 0h2V222h-2zM159 0h2V222h-2zM239 0h2V222h-2z" fill="${WHITE}"/>
      ${X(160, 22, 'みずや こおりの ちいさな つぶ', 14, INK, 'middle', 700).replace('<g class="lb">', `<g class="lb"><rect x="42" y="6" width="236" height="23" rx="11.500" fill="${WHITE}"/>`)}`);
  }

  // ---------- ドライアイス ----------
  const cube = (x, y, a, d) => `<path d="M${x} ${y - a}h${a}v${a}h${-a}z" fill="#eef4f6"/><path d="M${x} ${y - a}l${d} ${-d}h${a}l${-d} ${d}z" fill="${WHITE}"/><path d="M${x + a} ${y - a}l${d} ${-d}v${a}l${-d} ${d}z" fill="#bccdd5"/>`;
  // 0.64リットル = 8.6cm の さいころ、500リットル = 79.4cm の さいころ。へんの ながさは 1:9.2
  add('sf-dryice-sublime', '320 232', 'ドライアイスは こおった にさんかたんそ。マイナス78.5どで、こたいから えきたいに ならずに ちょくせつ きたいに かわる。1キロの ドライアイスは やく 500リットルの きたいに ふくらむ', `
    ${room(232, 184, '#8ba6a4', '#b08a63')}<path d="M0 180H320V185H0Z" fill="#dfe6de"/>
    <path d="M186 72l16 -16H312V166L296 182H186Z" fill="#cfe6ee" opacity=".32"/><path d="M186 72H296V182H186ZM186 72l16 -16H312L296 72M312 56V166L296 182" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="6 4" fill="none"/>
    ${vap([[202, 92], [228, 86], [254, 98], [280, 86], [210, 118], [238, 120], [266, 122], [200, 146], [226, 150], [252, 146], [280, 152], [206, 170], [262, 170]], 5, WHITE, 1.700)}
    ${shadow(130, 184, 16, 2.500)}<path d="M112 178H146V183H112Z" fill="#4f7fa8"/>${cube(121, 178, 12, 3)}
    <path d="M122 170L98 146M131 168L108 128" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 3"/><circle cx="64" cy="108" r="52" fill="${WHITE}"/><circle cx="64" cy="108" r="48" fill="#4f6d7c"/>${cube(38, 134, 40, 12)}<path d="M46 102v18M54 98v10M66 112v14" stroke="#cbdde4" stroke-width="3" stroke-linecap="round"/>${puff(28, 138, 0.500, 0.95)}${puff(92, 138, 0.500, 0.95)}
    ${arrow(178, 156, 90, 18, '#f0b27a', 7)}
    ${tag(74, 24, 'マイナス78.5ど', 62, 90, 13)}${X(66, 200, 'ドライアイス 1キロ', 13)}${X(66, 217, '（0.64リットル）', 13)}
    ${tag(152, 134, 'しょうか')}${tag(246, 28, 'みえない ガス', 254, 98, 13)}${X(246, 208, 'やく 500リットル', 14, INK, 'middle', 700)}`);

  add('sf-dryice-white', '320 222', 'にさんかたんその きたいは いろも においも ない。しろい けむりは、ドライアイスが まわりの くうきを ひやし、くうきの なかの すいじょうきが ひえて できた ちいさな つぶ', `
    ${bg(222, '#5f7f8c')}<path d="M0 0H320V8H0Z" fill="#4f6d7a"/><rect y="146" width="320" height="76" fill="#96694a"/><rect y="146" width="320" height="6" fill="#b88a66"/>
    ${shadow(84, 176, 72, 7)}<path d="M20 152H150L140 174H30Z" fill="#c9634e"/><path d="M20 152H150L148 158H22Z" fill="#dd8a78"/>
    ${cube(50, 154, 50, 14)}<path d="M60 116v20M70 112v10M86 124v16" stroke="#cbdde4" stroke-width="3" stroke-linecap="round"/>
    ${puff(42, 142, 0.9, 0.95)}${puff(76, 152, 0.9, 0.95)}${puff(114, 144, 1, 0.95)}${puff(26, 164, 0.8, 0.95)}${puff(134, 164, 0.8, 0.95)}${puff(130, 124, 0.7, 0.8)}
    ${vap([[66, 80], [84, 74], [96, 84], [122, 98]], 5, '#cfe0a8', 2)}
    <path d="M144 122L186 96" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="5 4"/>
    ${loupe(238, 82, 60, -38, `${vap([[198, 60], [208, 82], [196, 102], [216, 48], [214, 112]], 6, '#6f9ab5', 2)}${arrow(246, 82, 90, 18, '#e09d62', 7)}${wet([[264, 56, 6], [276, 76, 7], [260, 92, 6.500], [276, 104, 6], [254, 116, 5.500], [260, 36, 4.500]])}`, 20)}
    ${tag(84, 28, 'にさんかたんそは みえない', 84, 74, 11.5)}${tag(84, 194, 'ドライアイス', 78, 124)}
    ${lb(`<rect x="158" y="164" width="156" height="46" rx="14" fill="${WHITE}"/>${T(236, 183, 'くうきの すいじょうきが', 13)}${T(236, 201, 'ひえて みずの つぶに', 13)}`)}`);

  add('sf-dryice-safe', '320 236', 'にさんかたんそは くうきの やく 1.5ばいの おもさで ひくい ところに たまる。ドライアイスを つかう ときは へやの かんきを じゅうぶんに する。しろい けむりが きえても にさんかたんそは のこる', `
    ${room(236, 200, '#f0dfc4', '#b98d63')}
    <path d="M222 38H320V146H222Z" fill="#a9d0df"/>${cloud(290, 66, 0.8)}<path d="M222 122Q270 106 320 120V146H222Z" fill="#8fb583"/><path d="M218 34H320V42H218ZM218 34H226V148H218ZM216 144H320V152H216Z" fill="${WHITE}"/><path d="M226 42L246 50V138L226 144Z" fill="#cfe6ee"/><path d="M226 42L246 50V138L226 144Z" fill="none" stroke="${WHITE}" stroke-width="4"/>
    <path d="M192 26H214V152H200Q190 90 192 26Z" fill="#7fa58c"/><path d="M206 26H214V152H208Z" fill="#668a73"/><path d="M186 24H320V28H186Z" fill="#8a6449"/>
    ${shadow(72, 208, 40, 4)}<path d="M36 170H108V206H36Z" fill="#dfe8ec"/><path d="M92 170H108V206H92Z" fill="#b5c5cd"/><path d="M32 166H112V172H32Z" fill="#8fa9b5"/>${cube(54, 170, 22, 8)}
    ${shadow(182, 212, 24)}${person(182, 211, 2.700, { top: '#6a98bd', bottom: '#5a5f70', long: true, hair: '#4a3b30', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L14 -28" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="15.400" cy="-29" r="1.800" fill="#f3cfae"/>' })}
    <path d="M0 176Q20 171 40 176T80 176T120 176T160 176T200 176T240 176T280 176T320 176V236H0Z" fill="#6a98bd" opacity=".32"/>${vap([[16, 188], [128, 186], [142, 204], [218, 190], [246, 184], [276, 192], [304, 184], [232, 206], [20, 206]], 5, WHITE, 1.800)}
    ${arrow(302, 92, 90, 34, '#e09d62', 9)}
    ${tag(95, 24, 'くうきの 1.5ばいの おもさ')}${tag(64, 122, 'さわらない', 66, 158, 13, RED)}${tag(262, 14, 'まどを あける', null, null, 13)}${tag(98, 222, 'みえない ガスが たまる', 142, 204, 13)}`);

  add('steam-sf-look', '320 230', 'きりの あさ、ふだん みえている とおくの たてものが どこまで みえるかを みる。1キロより さきが みえなければ きり、みえれば もや。ちずで きょりを たしかめる', `
    ${bg(230, '#dde5e4')}${tower(246, 132, 30, 84, '#9c9184', 0.22)}${tower(282, 132, 24, 62, '#9c9184', 0.16)}<path d="M0 132H320V172H0Z" fill="#b9c8b4"/>
    ${tower(158, 144, 34, 80, '#b08f78', 0.5)}${puff(214, 126, 1.500, 0.8)}${puff(280, 120, 1.700, 0.85)}${puff(146, 136, 1.200, 0.8)}
    ${tree(20, 160, 1.3)}${tower(44, 162, 48, 100, '#c98f6b')}${tree(108, 160, 1.200)}${puff(126, 158, 1, 0.55)}
    <path d="M0 160H320V230H0Z" fill="#c9b58f"/><path d="M0 160H320V168H0Z" fill="#8a6449"/><path d="M0 168H320V172H0Z" fill="#6f4c36"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${8 + i * 25} 172h5v42h-5z" fill="#a37b57"/>`).join('')}<path d="M0 212H320V230H0Z" fill="#8a7a69"/>
    <g transform="translate(262 216)"><path d="M-26 6C-28 -26 -20 -38 0 -38S28 -26 26 6Z" fill="#c9634e"/><path d="M8 -38C24 -34 28 -22 26 6H12Q20 -16 8 -38Z" fill="#a84c39"/><path d="M-7 -44H7V-34H-7Z" fill="#e8b993"/><circle cy="-62" r="24" fill="#5a4334"/><path d="M8 -84A24 24 0 0 1 10 -40Q22 -62 8 -84Z" fill="#473428"/><circle cx="-24" cy="-58" r="4.500" fill="#f3cfae"/><circle cx="24" cy="-58" r="4.500" fill="#f3cfae"/></g>
    <g transform="translate(200 178) rotate(-5)"><path d="M-34 -18L-12 -22L12 -18L34 -22V18L12 22L-12 18L-34 22Z" fill="#f4ecd2"/><path d="M-12 -22L12 -18V22L-12 18Z" fill="#e2d6b4"/><path d="M-32 8Q-10 -8 10 4T33 -8" stroke="#8dbbd3" stroke-width="4" fill="none"/><path d="M-20 -14L-6 12L26 12" stroke="#d98f55" stroke-width="2.200" fill="none"/><circle cx="-20" cy="-13" r="3.500" fill="#c9634e"/><circle cx="25" cy="12" r="3.500" fill="#4f7fa8"/></g><path d="M238 194L232 184" stroke="#c9634e" stroke-width="10" stroke-linecap="round"/><circle cx="231" cy="181" r="5" fill="#f3cfae"/>
    ${tag(98, 22, 'どこまで みえる？', null, null, 14)}${tag(68, 50, 'ちかい', null, null, 13)}${tag(176, 50, '1キロ？', null, null, 13)}${tag(276, 34, 'とおい', null, null, 13)}${tag(142, 206, 'ちず', 182, 186, 13)}`);

  // ========== やかんの ふえ ==========
  // よこから きった ふえ。たて まんなかが y=0。口の つつは x=-150..0、いたは 0..10 と 76..86、あなは ±8
  const M = '#c9634e', ML = '#e08f7e', MD = '#a84c39', IN = '#54666f', IN2 = '#647780';
  const cut = (spout = true) => `${spout ? `<path d="M-150 -30H4V30H-150Z" fill="${IN}"/><path d="M-150 -30H4V-8H-150Z" fill="${IN2}"/><path d="M-150 -38H0V-30H-150Z" fill="#c2cbcf"/><path d="M-150 -38H0V-35H-150Z" fill="#e3e9ea"/><path d="M-150 30H0V38H-150Z" fill="#94a1a7"/>` : ''}<path d="M8 -46H78V46H8Z" fill="${IN}"/><path d="M8 -46H78V-12H8Z" fill="${IN2}"/><path d="M0 -9H86V9H0Z" fill="#6d8089"/><path d="M0 -54H86V-46H0ZM0 46H86V54H0Z" fill="${M}"/><path d="M0 -54H86V-51H0Z" fill="${ML}"/><path d="M0 51H86V54H0Z" fill="${MD}"/><path d="M0 -54H10V-8H0ZM76 -54H86V-8H76Z" fill="${M}"/><path d="M0 8H10V54H0ZM76 8H86V54H76Z" fill="${MD}"/><path d="M0 -54H3V-8H0ZM76 -54H79V-8H76Z" fill="${ML}"/>`;
  const wh = (x, y, s, inner = '', spout = true) => `<g transform="translate(${x} ${y}) scale(${s})">${cut(spout)}${inner}</g>`;
  const tiles = (h, c, l) => `${bg(h, c)}<path d="M0 50H320M0 100H320M0 150H320M56 0V50M156 0V50M256 0V50M6 50V100M106 50V100M206 50V100M306 50V100M56 100V150M156 100V150M256 100V150" stroke="${l}" stroke-width="2"/>`;
  // だんだん ふくらみが 大きくなる ほそい ながれ。a0→a1 は ゆれの 大きさ
  const jet = (x0, x1, n, r, a0, a1, c = '#d6ecf5') => {
    const N = n * 8, p = Array.from({ length: N + 1 }, (_, i) => { const t = i / N; return [(x0 + (x1 - x0) * t).toFixed(1), r + (a0 + (a1 - a0) * t) * Math.sin(t * n * 2 * Math.PI)]; });
    return `<path d="M${p.map(([x, v]) => `${x} ${(-v).toFixed(1)}`).join('L')}L${p.slice().reverse().map(([x, v]) => `${x} ${v.toFixed(1)}`).join('L')}Z" fill="${c}"/>`;
  };
  const cap = (y, h, c, s, size = 14) => `<rect y="${y}" width="320" height="${h}" fill="${c}"/>${X(160, y + h / 2 + 5, s, size)}`;

  add('kwh-whistle-parts', '320 222', 'ふえを よこから きった ところ。いたが にまい ならび、どちらの いたにも まんなかに あなが ある。いたの あいだは ちいさな へや', `
    ${tiles(222, '#a9c3b8', '#bcd2c8')}
    ${wh(128, 118, 1.150)}
    ${stove(280, 184, 48)}${kettle(272, 178, 0.42, whis)}<circle cx="299" cy="149" r="12" fill="none" stroke="${WHITE}" stroke-width="2.500"/><path d="M288 143L230 118" stroke="${WHITE}" stroke-width="2" stroke-dasharray="5 4"/>
    ${cap(190, 32, '#c9a27c', 'ふえには あなが ふたつ ならぶ')}
    ${tag(66, 28, 'ひとつめの あな', 134, 118)}${tag(250, 28, 'ふたつめの あな', 221, 118)}${tag(178, 142, 'へや', null, null, 13)}${tag(54, 118, 'くち', null, null, 13)}`);

  add('kwh-jet', '320 206', 'くちを のぼって きた ゆげが、ずっと せまい ひとつめの あなを とおって、ほそい ゆげの ながれに なる', `
    ${tiles(206, '#dfc3a0', '#ead3b6')}
    ${wh(152, 92, 1.250, `<path d="M-124 -26H-50C-26 -26 -14 -6 0 -5.500H74V5.500H0C-14 6 -26 26 -50 26H-124Z" fill="#d6ecf5" opacity=".9"/><path d="M-116 -15H-52Q-26 -14 -10 -3M-116 0H-20M-116 15H-52Q-26 14 -10 3" stroke="#6a98bd" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M-70 -20l9 5l-9 5zM-70 -5l9 5l-9 5zM-70 10l9 5l-9 5z" fill="#6a98bd"/><path d="M16 0H58" stroke="#4f7fa8" stroke-width="3"/><path d="M56 -5l11 5l-11 5z" fill="#4f7fa8"/>`)}
    ${cap(172, 34, '#b98d63', 'ひとつめの あなで ほそく なる')}
    ${tag(62, 24, 'ひろい ながれ', 66, 68, 13)}${tag(232, 156, 'ほそい ながれ', 206, 96, 13)}${tag(210, 14, 'ひとつめの あな', 159, 84, 11.5)}`);

  add('kwh-wobble', '320 236', 'ほそい ゆげの ながれは、ホースの みずが とちゅうで みずたまに わかれて いくように、しぜんに ゆらいで くる', `
    ${bg(236, '#bcdbe6')}${cloud(256, 26, 0.8)}<path d="M0 74Q80 60 160 70T320 66V106H0Z" fill="#8fbb80"/><path d="M0 90H320V106H0Z" fill="#7aa76d"/>${tree(296, 78, 0.9)}
    ${person(34, 100, 1.900, { top: '#e09d62', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L14 -20" stroke="#e09d62" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="15" cy="-20" r="1.800" fill="#f3cfae"/>' })}
    <path d="M0 98Q52 104 54 78Q55 62 66 62" stroke="#3f8f68" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M62 58H80L84 60V64L80 66H62Z" fill="#e5b844"/>
    <g transform="translate(84 62)">${jet(0, 90, 5, 3, 0, 2.4, '#5f94bf')}${wet([[97, 0.5, 5], [110, 1.500, 4.500], [122, 3, 4.500], [134, 5, 4], [146, 8, 4], [157, 11, 3.500], [168, 15, 3.500]])}</g>
    <path d="M0 106H320V236H0Z" fill="#dfc3a0"/><path d="M0 106H320V110H0Z" fill="${WHITE}"/><path d="M60 110V160M260 110V160M0 160H320" stroke="#ead3b6" stroke-width="2"/>
    ${wh(112, 158, 0.86, `<path d="M-150 -26H-40C-22 -26 -12 -6 0 -5H4V5H0C-12 6 -22 26 -40 26H-150Z" fill="#d6ecf5" opacity=".85"/>${jet(2, 76, 4, 4.600, 0, 3)}`).replace('scale(0.86)', 'scale(1.1 .84)')}
    ${cap(208, 28, '#b98d63', 'ながれは しぜんに ゆらぐ')}
    ${tag(166, 34, 'ホースの みずも', 172, 60, 13)}${tag(260, 158, 'ゆらゆら', 178, 161, 13)}`);

  add('kwh-pulse', '320 214', 'ゆらいだ ゆげの ながれが、ふたつめの いたの あなの まわりに ぶつかって、まわりの くうきを ぐっと おす', `
    ${tiles(214, '#a8b7c4', '#bac7d1')}
    <clipPath id="kwh-pulse-c"><rect width="320" height="178"/></clipPath><g clip-path="url(#kwh-pulse-c)">${wh(34, 96, 2.150, `${jet(0, 73, 3, 5.400, 0.5, 3.600)}<path d="M70 -7Q75 -9 74 -15M70 7Q75 9 74 15" stroke="#d6ecf5" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M76 -5H92V5H76Z" fill="#d6ecf5" opacity=".6"/>`)}</g>
    ${[-1, 1].map(s => `<path d="M176 ${96 + s * 36}Q160 ${96 + s * 40} 154 ${96 + s * 54}M168 ${96 + s * 24}Q146 ${96 + s * 30} 138 ${96 + s * 48}" stroke="#f0a58f" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
    ${arrow(118, 52, -62, 22, '#f0b27a', 8)}${arrow(118, 140, 242, 22, '#f0b27a', 8)}
    ${cap(180, 34, '#93a08f', 'ふたつめの かべに ぶつかって ぐっと おす', 13.500)}
    ${tag(262, 30, 'ここに ぶつかる', 200, 74, 13)}${tag(264, 140, 'ふたつめの あな', 211, 99, 11.5)}`);

  {
    const swirl = (x, y, r, f) => `<g transform="translate(${x} ${y}) scale(1 ${f})"><circle r="${r}" fill="#eaf5f9"/><path d="M${r * 0.1} ${r * 0.1}C${-r * 0.4} ${r * 0.1} ${-r * 0.3} ${-r * 0.5} ${r * 0.1} ${-r * 0.45}C${r * 0.7} ${-r * 0.4} ${r * 0.6} ${r * 0.6} 0 ${r * 0.6}C${-r * 0.75} ${r * 0.6} ${-r * 0.8} ${-r * 0.3} ${-r * 0.55} ${-r * 0.6}" stroke="#5f94bf" stroke-width="2.600" fill="none" stroke-linecap="round"/><path transform="translate(${r * 0.1} ${r * 0.1})" d="M5 -.5L-2 -4.500V3.500Z" fill="#5f94bf"/></g>`;
    add('kwh-vortex', '320 214', 'その おす ちからで、ゆげが ふたつめの あなから でていく ときに ちいさな うずが できる。うずが おとの なみを だして ピーと なる', `
      ${tiles(214, '#8a7fa0', '#9b91af')}
      ${wh(16, 98, 1.250, `${jet(2, 80, 4, 5, 0.4, 2.600)}<path d="M74 -6H112Q124 -5 134 0Q124 5 112 6H74Z" fill="#d6ecf5"/>`)}
      ${swirl(146, 81, 13, 1)}${swirl(146, 115, 13, -1)}${swirl(180, 75, 15, 1)}${swirl(180, 121, 15, -1)}
      ${wave(210, 98, 18, '#f0b27a', 4)}${wave(224, 98, 28, '#f0b27a', 4)}${wave(239, 98, 38, '#f0b27a', 4)}
      ${X(288, 106, 'ピー', 24, WHITE, 'middle', 700)}
      ${cap(178, 36, '#c9a27c', 'でていく ときの うずが おとを だす')}
      ${tag(190, 26, 'うず', 182, 64, 14)}${tag(216, 162, 'おとの なみ', 233, 123, 12)}`);
  }

  add('kwh-bottle', '320 236', 'あきびんの くちを よこから ふくと、ボーと なる。わきはじめの やかんの ふえも、これと おなじ しくみで なる', `
    ${room(236, 176, '#e9d7a8', '#a9825c')}<rect x="206" y="18" width="98" height="78" rx="3" fill="${WHITE}"/><rect x="212" y="24" width="86" height="66" fill="#b5d9e4"/><path d="M212 74Q250 60 298 72V90H212Z" fill="#8fb583"/><path d="M255 24V90" stroke="${WHITE}" stroke-width="4"/>
    ${profile(68, 74, 1.080, '#5f9f7f', '#5a4334', true)}
    <path d="M0 176H320V184H0Z" fill="#c9a27c"/>
    ${shadow(176, 200, 40, 6)}<path d="M146 192V134Q146 118 162 110V94H190V110Q206 118 206 134V192Q206 200 198 200H154Q146 200 146 192Z" fill="#6fae93" opacity=".85"/><path d="M182 94H190V110Q206 118 206 134V192Q206 200 198 200H184Q194 150 182 112Z" fill="#4d8a72" opacity=".8"/><path d="M154 186V136Q156 126 164 120" stroke="#d3ece0" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="176" cy="94" rx="15" ry="4" fill="#3b6f5b"/><path d="M160 98h32v5h-32z" fill="#8fc4ae"/>
    <path d="M124 88Q150 84 172 90M124 95Q142 92 158 94" stroke="#6a98bd" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M170 84L181 91.500L168 95Z" fill="#6a98bd"/><path d="M190 88Q206 84 220 86" stroke="#6a98bd" stroke-width="3" stroke-dasharray="5 5" fill="none" stroke-linecap="round" opacity=".7"/>
    ${wave(214, 116, 9)}${wave(224, 116, 15)}${wave(234, 116, 21)}${X(272, 124, 'ボー', 22, RED, 'middle', 700)}
    ${X(160, 224, 'びんの くちを ふくと なる', 14, WHITE, 'middle', 700)}${tag(256, 160, 'あきびん', 196, 160, 13)}${tag(150, 56, 'いき', 150, 86, 13)}`);

  add('kwh-spring', '320 222', 'ゆげが すくない わきはじめは、ふえの なかの くうきが ばねの ように おされては もどり、あなの ところの くうきが いったり きたり して ひとつの たかさで なる', `
    ${tiles(222, '#d3a493', '#deb5a6')}
    ${wh(104, 100, 1.350, `<path d="M-150 -3Q-90 -7 -50 -3T0 -3V3Q-30 0 -50 4T-150 3Z" fill="#d6ecf5" opacity=".8"/><path d="M10 -46H76V46H10Z" fill="#f2cf6b" opacity=".18"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${16 + i * 8.500} 13C${11 + i * 8.500} 13 ${11 + i * 8.500} -13 ${17 + i * 8.500} -13S${25 + i * 8.500} 13 ${24.500 + i * 8.500} 13" stroke="${i % 2 ? '#e5b844' : '#f2cf6b'}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`).join('')}<path d="M69 13V-11" stroke="#e5b844" stroke-width="3.400" stroke-linecap="round"/><rect x="71" y="-7" width="20" height="14" rx="5" fill="#8dc3dc"/>`)}
    <path d="M240 100H282" stroke="${WHITE}" stroke-width="6"/><path d="M230 100l15 -10v20zM294 100l-15 -10v20z" fill="${WHITE}"/>
    ${cap(188, 34, '#a9765f', 'なかの くうきが ばねの やく').replace('letter-spacing:0', `letter-spacing:0;fill:${WHITE};font-weight:700`)}
    ${tag(162, 146, 'ばね', 160, 118, 13)}${tag(264, 134, 'いったり きたり', null, null, 12)}${tag(270, 26, 'あなの くうき', 213, 98, 12)}${tag(54, 26, 'すくない ゆげ', 60, 100, 12)}`);
})();
