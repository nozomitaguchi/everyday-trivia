// 場面の図 home188：れいぞうこ（fr- しくみの のこり、fh- れきし、fw- ことば）。いろは home187 と おなじ
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, drop, person, add } = window.AHA_SCENE;
  const HOT = '#d2553c', WARM = '#e8944a', COLD = '#4f8fc0', COOL = '#86bedd', FOAM = '#efdfae', STEEL = '#b4c0c5', DARK = '#5d6c75';
  const lb = s => `<g class="lb">${s}</g>`;
  const t = (x, y, s, size = 12, c = '', a = 'middle', w = '') => lb(T(x, y, s, size, c, a, w));
  const ln = (d, c, w, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  // (x1,y1) から (x2,y2) への矢印
  const ar = (x1, y1, x2, y2, c, w = 4) => arrow(x2, y2, +(Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI + 90).toFixed(1), +(Math.hypot(x2 - x1, y2 - y1) - w * 0.7).toFixed(1), c, w * 1.7);
  const wave = (x, y, c = HOT, w = 3) => ln(`M${x} ${y}q4.500 -6 9 0t9 0`, c, w);
  const wup = (x, y, c = HOT, w = 3) => ln(`M${x} ${y}q-6 -4.500 0 -9t0 -9`, c, w);
  // 流れの向き（小さい三角）
  const tri = (x, y, r, c = WHITE) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 -4.500L4 3H-4Z" fill="${c}"/>`;
  const snow = (x, y, r = 6, c = COLD) => ln([0, 60, 120].map(a => { const p = a * Math.PI / 180, u = r * Math.cos(p), v = r * Math.sin(p); return `M${(x - u).toFixed(1)} ${(y - v).toFixed(1)}L${(x + u).toFixed(1)} ${(y + v).toFixed(1)}`; }).join(''), c, 1.8);
  const comp = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 10h26v3h-26z" fill="#3f4a50"/><path d="M-11 11V0Q-11 -10 0 -10T11 0V11Z" fill="#7b888d"/><path d="M4 -9.500Q11 -8 11 0V11H5Z" fill="#5f6d73"/><path d="M-11 2H11" stroke="#4d5a60" stroke-width="1.500"/><path d="M-7 -2Q-6 -6 -2 -7" stroke="#b5c0c4" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  // れいきゃくき（うすい板と くだ）
  const cooler = (x, y, w, h) => { let f = '', p = `M${x + w / 2} ${y - 3}V${y + 3}`; const n = Math.round(h / 5); for (let i = 1; i < n; i++) f += `M${x} ${y + i * h / n}h${w}`; const m = Math.max(2, Math.round(h / 13)); for (let i = 0; i < m; i++) p += `H${i % 2 ? x + 3 : x + w - 3}V${(y + 3 + (i + 1) * (h - 6) / m).toFixed(1)}`; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#e6eef1"/><path d="${f}" stroke="#a9b9c0" stroke-width="1.200"/>${ln(`${p}H${x + w / 2}V${y + h + 3}`, COLD, 3)}`; };
  // だんめんの はこ
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${STEEL}"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="5" fill="${FOAM}"/>`;
  const cav = (x, y, w, h, c = '#dff0f5') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><path d="M${x + 1} ${y + 1}h${w - 2}v5h${2 - w}z" fill="${WHITE}" opacity=".75"/>`;
  const shelf = (x, y, w) => `<path d="M${x} ${y}h${w}" stroke="#a3c5d2" stroke-width="2.500"/>`;
  // しまった れいぞうこ（正面）
  const front = (x, y, w, h, s = 0.56) => { const m = y + h * s; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#f4f5f0"/><path d="M${x + w - 9} ${y}h3q6 0 6 6v${h - 12}q0 6 -6 6h-3z" fill="#d6d9d3"/><path d="M${x} ${m}h${w}" stroke="#aab2b0" stroke-width="2"/><path d="M${x + 9} ${m - h * .24}v${h * .17}M${x + 9} ${m + 9}v${h * .13}" stroke="#87969c" stroke-width="4" stroke-linecap="round"/>`; };
  const milk = (x, y) => `<path d="M${x} ${y}v-13l3 -4v-4h6v4l3 4v13z" fill="${WHITE}"/><path d="M${x} ${y - 10}h12v6h-12z" fill="#6a98bd"/><path d="M${x + 3} ${y - 22}h6v3h-6z" fill="#4f7fa8"/>`;
  const veg = (x, y) => `<circle cx="${x}" cy="${y - 6}" r="6" fill="#d2604a"/><path d="M${x - 3} ${y - 11}q3 -3 6 0q-3 3 -6 0z" fill="#5f9f5f"/><circle cx="${x + 15}" cy="${y - 7}" r="7" fill="#8dbb6f"/>`;
  const butter = (x, y, w = 18) => `<path d="M${x} ${y - 11}h${w}v11h${-w}z" fill="#e5b844"/><path d="M${x} ${y - 11}h${w}v3.500h${-w}z" fill="#f2d57c"/>`;
  const ice = (x, y) => `<path d="M${x} ${y - 9}h10v9h-10z" fill="#b3d9ea"/><path d="M${x} ${y - 9}l3 -3h10l-3 3z" fill="#eef8fb"/><path d="M${x + 10} ${y - 9}l3 -3v9l-3 3z" fill="#83b7d2"/>`;
  const arms = (top, l, skin = '#f3cfae') => l.map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${c}" cy="${d}" r="1.900" fill="${skin}"/>`).join('');
  const card = (x, y, w, h, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${WHITE}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const bubbles = (x, y, w, h, s = 11) => { let d = ''; for (let j = 0; j * s < h - 5; j++) for (let i = 0; i * s < w - 5; i++) { const r = 2.2 + ((i * 7 + j * 5) % 3) * .7; d += `<circle cx="${(x + 5.5 + i * s + (j % 2) * 2).toFixed(1)}" cy="${y + 6 + j * s}" r="${r}"/>`; } return `<g fill="#fff8df">${d}</g>`; };
  // 大きな こおり
  const blk = (x, y, w, h, d = 8) => `<path d="M${x} ${y - h}h${w}v${h}h${-w}z" fill="#b9dcec"/><path d="M${x} ${y - h}l${d} ${-d * .7}h${w}l${-d} ${d * .7}z" fill="#eef8fb"/><path d="M${x + w} ${y - h}l${d} ${-d * .7}v${h}l${-d} ${d * .7}z" fill="#86bbd6"/><path d="M${x + 5} ${y - h + 6}l${w * .22} ${h * .3}M${x + w * .45} ${y - h + 6}l${w * .1} ${h * .16}" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>`;
  // きの こおり れいぞうこ（90×140、あしは +8）。up/low は なかみ
  const ibox = (x, y, s = 1, up = '', low = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M4 138h9v10H4zM77 138h9v10h-9z" fill="#6a4324"/><rect width="90" height="140" rx="4" fill="#b67b47"/><path d="M80 0h6q4 0 4 4v132q0 4 -4 4h-6z" fill="#8d5a30"/><path d="M4 0h82q4 0 4 4v3H0V4q0 -4 4 -4z" fill="#d6a06a"/><path d="M8 14h72v42H8z" fill="#c3cdd0"/><path d="M8 14h72v5H8z" fill="#93a1a6"/><path d="M8 66h72v66H8z" fill="#d5dcdc"/><path d="M8 66h72v5H8z" fill="#9eabaf"/>${up}${low}<path d="M80 14l24 7v41l-24 -6zM80 66l24 7v66l-24 -7z" fill="#cf9760"/><path d="M85 21l14 4v29l-14 -4zM85 74l14 4v52l-14 -4z" fill="#c3cdd0"/><path d="M80 14l24 7v3l-24 -7zM80 66l24 7v3l-24 -7z" fill="#e6b987"/></g>`;
  const shut = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M4 138h9v10H4zM77 138h9v10h-9z" fill="#6a4324"/><rect width="90" height="140" rx="4" fill="#b67b47"/><path d="M80 0h6q4 0 4 4v132q0 4 -4 4h-6z" fill="#8d5a30"/><path d="M4 0h82q4 0 4 4v3H0V4q0 -4 4 -4z" fill="#d6a06a"/><path d="M8 14h72v42H8zM8 66h72v66H8z" fill="#cf9760"/><path d="M14 20h60v30H14zM14 72h60v54H14z" fill="#bd8450"/><path d="M68 28h9v12h-9zM68 90h9v14h-9z" fill="#d9b04c"/></g>`;
  const food = `<path d="M8 102h72v3H8z" fill="#8f9da2"/><path d="M14 102q12 -16 32 -4l9 -6v14l-9 -6q-18 10 -32 2z" fill="#6f8ea0"/><path d="M60 102v-18l3 -3v-5h6v5l3 3v18z" fill="#5f8f6a"/>${veg(20, 132)}<path d="M50 132h24l3 -9H47z" fill="#6a98bd"/><path d="M50 123q12 -9 24 0z" fill="#e5b844"/>`;
  // モニタートップ（まるい きかいを のせた れいぞうこ）。(x, y) は あしもとの まんなか
  const mtop = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -16h7L-25 0h-4zM30 -16h-7L25 0h4z" fill="#8d9ca4"/><rect x="-36" y="-108" width="72" height="96" rx="5" fill="#f4f5f0"/><path d="M27 -108h4q5 0 5 5v86q0 5 -5 5h-4z" fill="#cdd2cd"/><rect x="-28" y="-99" width="50" height="78" rx="3" fill="#e2e6e0"/><rect x="-26" y="-97" width="46" height="74" rx="3" fill="${WHITE}"/><path d="M12 -70v18" stroke="#87969c" stroke-width="4" stroke-linecap="round"/><path d="M-26 -88h5M-26 -34h5" stroke="#87969c" stroke-width="3"/><path d="M-20 -114h40v7h-40z" fill="${DARK}"/><path d="M-27 -134h54v21h-54z" fill="#aeb9bd"/><path d="M12 -134h15v21H12z" fill="#84929a"/><path d="M-27 -129h54M-27 -123.500h54M-27 -118h54" stroke="#6d7b82" stroke-width="1.800"/><ellipse cy="-134" rx="27" ry="6" fill="#d3dadc"/><ellipse cy="-136" rx="13" ry="4" fill="#93a1a7"/></g>`;
  // ひとの ふく：せびろ・ながい うわぎ・ひげ
  const ov = (x, y, s, svg) => `<g transform="translate(${x} ${y}) scale(${s})">${svg}</g>`;
  const man = (x, y, s, o) => person(x, y, s, { ...o, top: o.coat }) + ov(x, y, s, `${o.tails ? `<path d="M-7 -14L-8 -5.500H-1L0 -14L1 -5.500H8L7 -14Z" fill="${o.coat}"/>` : ''}<path d="M-3 -24H3L.8 -13H-.8Z" fill="${WHITE}"/><path d="M-3 -24L-1.500 -23L0 -17L-1.800 -14ZM3 -24L1.500 -23L0 -17L1.800 -14Z" fill="${o.lapel || '#2f3b47'}"/>${o.tie ? `<path d="M-1 -23.500h2l.6 6l-1.600 2l-1.600 -2z" fill="${o.tie}"/>` : ''}${o.beard ? `<path d="M-8.200 -31Q-8 -21.500 0 -20.500Q8 -21.500 8.200 -31Q6 -27 3 -26.500Q0 -25.500 -3 -26.500Q-6 -27 -8.200 -31Z" fill="${o.hair}"/><path d="M-3.500 -28Q0 -29.800 3.500 -28L0 -27.400Z" fill="${o.hair}"/>` : ''}${o.whisk ? `<path d="M-8.600 -34L-6.800 -33L-6.400 -26L-7.600 -27.500ZM8.600 -34L6.800 -33L6.400 -26L7.600 -27.500Z" fill="${o.hair}"/>` : ''}`);
  // きものの ひと（ap：かっぽうぎ）
  const kimono = (x, y, s, o) => ov(x, y, s, `<path d="M-5 -1.200h3.600M1.400 -1.200h3.600" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round"/><path d="M-7 -20L-6 -2H6L7 -20Z" fill="${o.top}"/>`) + person(x, y, s, { ...o, legs: false }) + ov(x, y, s, `<path d="M-2.800 -24L0 -19L2.800 -24" stroke="${WHITE}" stroke-width="1.300" fill="none"/>${o.ap ? `<path d="M-5 -22.500Q0 -17 5 -22.500L7.300 -18L6.800 -5H-6.800L-7.300 -18Z" fill="${WHITE}"/><path d="M-6.900 -13.500h13.800" stroke="#d9dcd6" stroke-width="1"/>` : `<path d="M-7.200 -17h14.400l-.2 4h-14z" fill="${o.obi || '#c9634e'}"/>`}<path d="M-6 -38Q-3 -44 0 -42.500Q3 -44 6 -38Z" fill="${o.hair || '#33302c'}"/>`);
  // はんてんの ひと（いちば・こおりや）
  const hanten = (x, y, s, o = {}) => person(x, y, s, { hair: '#33302c', top: '#3f6788', bottom: '#4a4f58', ...o }) + ov(x, y, s, `<path d="M-7 -13L-7.800 -9H-1L-1.200 -24L-3.500 -24ZM7 -13L7.800 -9H1L1.200 -24L3.500 -24Z" fill="#3f6788"/><path d="M-3.500 -24L-1.200 -9M3.500 -24L1.200 -9" stroke="${WHITE}" stroke-width="1.200"/><path d="M-1.200 -24h2.400v12h-2.400z" fill="#e8e2d2"/><path d="M-8.600 -34.500Q0 -37.500 8.600 -34.500V-32.500Q0 -35.500 -8.600 -32.500Z" fill="${WHITE}"/>`);
  const cross = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/>${ln(`M${x - r * .6} ${y - r * .6}l${r * 1.2} ${r * 1.2}m0 ${-r * 1.2}l${-r * 1.2} ${r * 1.2}`, HOT, r * .5)}`;
  const year = (x, y, s, c = '#4f7fa8', w = 54) => lb(`<rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" rx="11" fill="${c}"/>${T(x, y + 5, s, 13, '#fff', 'middle', 700)}`);

  // ========== しくみの のこり（fr-） ==========
  {
    const cl = (x, y) => `<g transform="translate(${x} ${y}) scale(1.75)">${cooler(0, 0, 42, 54)}</g>`;
    const frost = (x, y) => { let d = ''; for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) if ((i * 3 + j * 5) % 7) d += `<circle cx="${x + 3 + i * 14 + (j % 2) * 4}" cy="${y + 6 + j * 14.5}" r="${5 + (i * 5 + j * 3) % 3}"/>`; return `<g fill="#f2f9fc">${d}</g>`; };
    add('fr-defrost', '320 230', 'れいきゃくきの フィンに しもが つくと、かぜが とおらない。ときどき ヒーターで あたためて、しもを とかす', `
      ${bg(230, FOAM)}<path d="M0 34H157V196H0Z" fill="#b7d6e6"/><path d="M163 34H320V196H163Z" fill="#dcebee"/><path d="M0 34H157v6H0zM163 34H320v6H163z" fill="${WHITE}" opacity=".7"/>${bubbles(2, 198, 316, 34, 14)}<path d="M157 0h6v230h-6z" fill="#93a4ac"/>
      ${cl(74, 62)}${frost(72, 62)}${cl(212, 56)}
      ${ar(8, 86, 62, 86, COLD, 6)}${ar(8, 132, 62, 132, COLD, 6)}${cross(38, 109, 8)}${snow(26, 58, 6, WHITE)}${snow(56, 164, 6, WHITE)}
      ${ln('M208 172q6 -9 12 0t12 0t12 0t12 0t12 0t12 0', '#f0a083', 9)}${ln('M208 172q6 -9 12 0t12 0t12 0t12 0t12 0t12 0', HOT, 4.500)}
      ${[182, 194, 294, 306].map((x, i) => wup(x, 148 - (i % 2) * 24)).join('')}
      ${[[224, 74], [262, 88], [240, 108], [276, 122], [226, 136], [218, 188], [250, 186], [276, 190]].map(([x, y]) => drop(x, y, 4.500, 0, '#4f8fc0')).join('')}
      ${tag(79, 18, 'しもで かぜが とおらない', null, null, 11.5)}${tag(241, 18, 'ヒーターで とかす')}${tag(92, 212, 'フィンに しも', 104, 152)}${tag(204, 212, 'ヒーター', 220, 172)}`);
  }

  add('fr-evap-tray', '320 240', 'しもとりで とけた みずは、あっしゅくきの うえの じょうはつざらに たまり、あっしゅくきの ねつで じょうはつする', `
    ${room(240, 204, '#eadfcb', '#c39a6c')}${shadow(160, 222, 116, 7)}
    <path d="M56 0H264V220H56Z" fill="${STEEL}"/><path d="M56 0h7V220h-7z" fill="#d5dde0"/><path d="M250 0h14V220h-14z" fill="#8d9ca4"/><path d="M70 82H244V212H70Z" fill="#5a4c41"/><path d="M70 82H244V92H70Z" fill="#433830"/><path d="M70 204H244V212H70Z" fill="#8d9ca4"/>
    <path d="M150 0h20v106h-20z" fill="#e9eff1"/><path d="M165 0h5v106h-5z" fill="#b5c2c7"/><path d="M155 0h8v100h-8z" fill="#8fc0dc"/>${drop(160, 116, 4.500)}${drop(160, 127, 3.500)}
    <path d="M88 126H232L223 148H97Z" fill="#cdd6d9"/><path d="M93 132H227L222 144H98Z" fill="#6aa7cd"/><path d="M93 132H227L226 135H94Z" fill="#b4dcee"/><path d="M88 126h144v3h-144z" fill="${WHITE}"/>
    ${comp(160, 180, 2.300)}${wup(118, 176)}${wup(202, 176)}${wup(130, 192)}${wup(190, 192)}
    ${[104, 126, 194, 216].map((x, i) => wup(x, 122 - (i % 2) * 4, '#d9eef7', 3)).join('')}
    ${tag(44, 34, 'とけた みず', 158, 60, 11.5)}${t(36, 112, 'ゆげに', 12)}${t(36, 128, 'なって', 12)}${t(36, 144, 'きえる', 12)}
    ${tag(268, 98, 'じょうはつざら', 218, 138, 11.5)}${tag(270, 178, 'あっしゅくき', 178, 184, 11.500)}`);

  {
    const op = (x, y) => `<rect x="${x}" y="${y}" width="50" height="84" rx="4" fill="#f4f5f0"/><path d="M${x} ${y + 54}h50" stroke="#aab2b0" stroke-width="2"/><path d="M${x + 6} ${y + 63}v12" stroke="#87969c" stroke-width="3" stroke-linecap="round"/>${cav(x + 5, y + 5, 40, 44)}${shelf(x + 5, y + 28, 40)}${milk(x + 9, y + 27)}${butter(x + 25, y + 27, 14)}${veg(x + 14, y + 47)}<path d="M${x + 50} ${y}l20 -7v68l-20 -7z" fill="#cfd8d9"/><path d="M${x + 54} ${y + 5}l12 -4v52l-12 -4z" fill="#e6f1f4"/>`;
    const clk = (x, y, sec) => { const r = 14, a = sec / 60 * 2 * Math.PI, ex = (x + 11 * Math.sin(a)).toFixed(1), ey = (y - 11 * Math.cos(a)).toFixed(1); return `<path d="M${x - 3} ${y - r - 5}h6v5h-6z" fill="${DARK}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${DARK}"/><circle cx="${x}" cy="${y}" r="${r - 2.500}" fill="${WHITE}"/><path d="M${x} ${y}V${y - 11}A11 11 0 ${sec > 30 ? 1 : 0} 1 ${ex} ${ey}Z" fill="#f0a083"/>`; };
    const mini = (x, y, c = 1) => `<g transform="translate(${x} ${y})"><path d="M0 0h13v26H0z" fill="${WHITE}"/><path d="M2 2h9v14H2z" fill="#a9d3e8"/><path d="M13 0l7 -3v22l-7 -2z" fill="#b8c6ca"/></g>`;
    // でんきの ぼう：1キロワットじ＝14
    const kw = (y, v, s) => `<path d="M100 ${y}h${v * 14}v20h${-v * 14}z" fill="#e5b844"/><path d="M100 ${y}h${v * 14}v5h${-v * 14}z" fill="#f4d684"/><path d="M112 ${y + 3}l-6 8h5l-2 7l8 -10h-5l3 -5z" fill="#a8621f"/>${t(130, y + 15, s, 13, '', 'start', 700)}`;
    add('fr-door-kwh', '320 256', 'ドアを あけて いる じかんを 20びょうから 10びょうに すると 1ねんで 6.10キロワットじ、あける かいすうを 2ばいから きまった かいすうに へらすと 10.40キロワットじ でんきが へる', `
      ${bg(256, '#f3e2cd')}<path d="M0 100H320V128H0Z" fill="#c9a67c"/><path d="M0 97H320V101H0Z" fill="${WHITE}"/><path d="M0 128H320V256H0Z" fill="#d6e4e2"/><path d="M0 228H320V256H0Z" fill="#c39a6c"/><path d="M0 225H320V229H0Z" fill="${WHITE}"/>
      ${shadow(44, 116, 36, 4)}${op(16, 32)}${shadow(44, 244, 36, 4)}${op(16, 160)}
      ${t(100, 20, 'あけて いる じかん', 12.500, '', 'start')}${clk(116, 52, 20)}${t(136, 57, '20びょう', 13, '', 'start')}${next(200, 52)}${clk(226, 52, 10)}${t(246, 57, '10びょう', 13, '', 'start', 700)}
      ${kw(76, 6.1, '')}${t(192, 91, '6.10キロワットじ', 13, '', 'start', 700)}${t(100, 118, '1ねんで これだけ へる', 12, '', 'start')}
      ${t(100, 148, 'あける かいすう', 12.500, '', 'start')}${mini(102, 164)}${mini(126, 164)}${t(150, 184, '2ばい', 13, '', 'start')}${next(194, 179)}${mini(208, 164)}${t(232, 176, 'きまった', 12, '', 'start', 700)}${t(232, 191, 'かいすう', 12, '', 'start', 700)}
      ${kw(203, 10.4, '10.40キロワットじ')}${t(100, 246, '1ねんで これだけ へる', 12, '', 'start')}`);
  }

  add('fr-look-side', '320 246', 'れいぞうこの よこの めんと へやの かべ、どっちが あったかいか よそうしてから、おとなに そっと さわって もらって くらべる。うしろや したの きかいは さわらない', `
    ${room(246, 196, '#dfe8e2', '#cda679')}<path d="M246 0H320V210L246 196Z" fill="#efdcbf"/><path d="M246 192L320 206V211L246 197Z" fill="${WHITE}"/>
    ${shadow(92, 222, 82, 7)}<path d="M20 44L92 48V226L20 214Z" fill="#f8f8f3"/><path d="M92 48L146 40V204L92 226Z" fill="#edc0a8"/><path d="M20 44L76 38L146 40L92 48Z" fill="${WHITE}"/><path d="M20 134L92 142" stroke="#aab2b0" stroke-width="2"/><path d="M82 100v28M82 152v26" stroke="#87969c" stroke-width="4" stroke-linecap="round"/><path d="M92 216L146 196V204L92 226Z" fill="#5d4c42"/>
    ${wave(108, 76)}${wave(108, 176)}
    ${shadow(194, 226, 30, 5)}${person(194, 226, 3.100, { top: '#6a98bd', bottom: '#5a5f70', arm: arms('#6a98bd', [[-6, -21.5, -17.5, -28], [6, -21.5, 20, -28]]) })}
    ${shadow(278, 232, 20, 4)}${person(278, 232, 1.800, { top: '#e5b844', bottom: '#4f6f8c', long: true })}
    ${tag(160, 18, 'どっちが あったかい？', null, null, 13)}${tag(50, 72, 'よこの めん', 122, 108)}${tag(284, 56, 'かべ', 268, 104)}
    ${cross(112, 213, 6)}${tag(98, 231, 'うしろや したは さわらない', null, null, 11.500)}`);

  add('fr-look-gap', '320 240', 'れいぞうこの うえと よこを みて、すきまが あるか、ものを のせて ふさいで いないかを みる', `
    ${room(240, 200, '#e9dcc6', '#c39a6c')}
    <path d="M0 0H320V34H0Z" fill="#b98c5c"/><path d="M0 30H320V36H0Z" fill="#8f673d"/><path d="M4 4h100v22H4zM110 4h100v22H110zM216 4h100v22H216z" fill="#cba273"/>
    <path d="M0 104H68V208H0Z" fill="#cba273"/><path d="M62 104h6v104h-6z" fill="#94693e"/><path d="M0 96H72V106H0Z" fill="#e9e4d8"/><path d="M6 114h50v82H6z" fill="#b98c5c"/>
    <path d="M216 36H320V208H216Z" fill="#cba273"/><path d="M216 36h6v172h-6z" fill="#e2bf92"/><path d="M230 44h84v72h-84zM230 124h84v76h-84z" fill="#b98c5c"/>
    ${shadow(143, 211, 56, 5)}${front(92, 74, 102, 136)}
    <path d="M104 74v-22h38v22z" fill="#c79a63"/><path d="M104 52h38v5h-38zM120 52h6v10h-6z" fill="#e2bf92"/><path d="M146 74h28v-8h-28z" fill="#c9634e"/>
    ${[80, 205].map(x => ar(x, 196, x, 88, HOT, 5)).join('')}${wup(182, 70)}
    ${shadow(262, 226, 26, 5)}${person(262, 226, 2.300, { top: '#8dbb6f', bottom: '#4f6f8c', arm: arms('#8dbb6f', [[-6, -21.5, -15, -31], [6, -21.5, 9, -13]]) })}
    ${tag(260, 56, 'うえは あいてる？', 184, 44)}${tag(36, 54, 'ものを', null, null, 11.5)}${tag(54, 78, 'のせて いない？', 122, 66, 11.5)}
    ${tag(52, 226, 'よこの すきま', 80, 184, 11.5)}${tag(172, 226, 'よこの すきま', 205, 184, 11.5)}`);

  // ========== れきし（fh-） ==========
  {
    // ならじだいの ひと（みじかい ころもに おび、ぼうし）
    const nara = (x, y, s, c) => person(x, y, s, { hair: '#33302c', top: c, bottom: '#e8dfc8', arm: arms(c, [[-6, -21.5, -9, -27], [6, -21.5, 8.6, -13.5]]) }) + ov(x, y, s, `<path d="M-7 -14L-8 -6.500H8L7 -14Z" fill="${c}"/><path d="M-7 -14.500h14v2.400h-14z" fill="#6a4a34"/><path d="M-5 -39.500Q-5 -47 1 -46.500Q6 -46 5 -39.500Z" fill="#33302c"/>`);
    add('fh-himuro', '320 244', 'ひむろは、ふゆの こおりを なつまで しまって おく ちょぞうこ。なつに みやこへ こおりを とどけた', `
      ${bg(244, '#cfe6ee')}${sun(30, 74, 13)}${cloud(196, 62, .7)}<path d="M150 124Q210 86 270 112T330 104V170H140Z" fill="#a9cbb0"/>
      <path d="M0 140Q160 128 320 146V244H0Z" fill="#b99565"/><path d="M0 138Q160 126 320 144V154Q160 136 0 148Z" fill="#84b07a"/><path d="M0 200Q160 190 320 204V244H0Z" fill="#a17e50"/>
      <path d="M8 146Q30 62 92 60Q154 64 176 146Z" fill="#6f9f69"/><path d="M92 60Q154 64 176 146H140Q134 84 92 60Z" fill="#568556"/>
      <path d="M34 146Q42 86 92 84Q142 86 150 146L140 206H44Z" fill="#7a5a3c"/><path d="M44 146Q50 98 92 96Q134 98 140 146L132 198H52Z" fill="#4c3828"/>
      ${blk(60, 194, 30, 22)}${blk(94, 194, 30, 22)}${blk(76, 170, 30, 22)}<path d="M50 198H134L132 188Q92 200 52 188Z" fill="#dcb968"/><path d="M66 148Q92 128 122 146L116 152Q92 140 70 152Z" fill="#dcb968"/><path d="M58 192l8 4M78 194l8 4M100 194l8 -2M118 194l6 -4M80 144l8 -4M98 142l10 2" stroke="#b88f3e" stroke-width="2"/>
      <path d="M248 100h64v38h-64z" fill="#f4eddd"/><path d="M248 100h6v38h-6zM264 100h5v38h-5zM291 100h5v38h-5zM306 100h6v38h-6z" fill="#c9543f"/><path d="M269 108h22v30h-22z" fill="#6a4a34"/><path d="M234 102Q256 96 262 82H298Q304 96 326 102Z" fill="#5d6c75"/><path d="M262 82H298V78H262Z" fill="#434f56"/>
      ${shadow(226, 214, 52, 5)}<path d="M186 162H270" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/><path d="M220 164l-6 18M236 164l8 18" stroke="#c9a24c" stroke-width="2.500"/>${blk(214, 204, 28, 20, 7)}<path d="M212 188h32v7h-32z" fill="#dcb968"/>
      ${nara(192, 214, 1.750, '#c9a25a')}${nara(272, 214, 1.750, '#7fa5b8')}
      ${tag(96, 22, 'ふゆの こおりを なつまで', null, null, 12.5)}${tag(280, 62, 'みやこ', 280, 80)}${tag(84, 229, 'つちの なかの ひむろ', null, null, 11.5)}${tag(236, 229, 'なつに とどける', null, null, 11.5)}`);
  }

  add('fh-icebox', '320 240', 'こおりの れいぞうこは きの はこ。うえの だんに こおりを いれ、したの だんに たべものを いれて、こおりの つめたさで ひやした', `
    ${bg(240, '#e9d9ba')}<path d="M0 0H320V14H0Z" fill="#8a6242"/><path d="M212 14h9v182h-9zM0 14h9v182H0z" fill="#8a6242"/><path d="M232 34h80v62h-80z" fill="#8a6242"/><path d="M237 39h70v52h-70z" fill="#f8f3e2"/><path d="M254 39v52M272 39v52M290 39v52M237 65h70" stroke="#b08a62" stroke-width="2"/>
    <path d="M0 194H320V240H0Z" fill="#b98a58"/><path d="M0 194H320V198H0Z" fill="#d7ae7c"/><path d="M0 212H320M0 228H320" stroke="#a07344" stroke-width="1.500"/>
    ${shadow(152, 220, 66, 6)}${ibox(100, 36, 1.220, blk(18, 53, 44, 26), food)}
    ${ar(124, 108, 124, 126, COLD, 4.500)}${ar(176, 108, 176, 126, COLD, 4.500)}
    ${shadow(270, 224, 26, 5)}${kimono(270, 224, 2.500, { top: '#8f6f96', ap: 1, hair: '#33302c', arm: arms('#8f6f96', [[-6, -21.5, -11, -15], [6, -21.5, 9, -13]]) })}
    ${tag(47, 80, 'うえ：こおり', 138, 86)}${tag(49, 160, 'した：たべもの', 130, 156, 11.5)}${tag(50, 34, 'きの はこ', 106, 44)}`);

  {
    // めもり：0ど＝172、1ど＝4
    const Y = v => 172 - v * 4;
    add('fh-icebox-15', '320 240', 'こおりの れいぞうこの なかは 15どくらいで、10どより ひやすのは むずかしかった。こおりは ときどき たさなければ ならなかった', `
      ${bg(240, '#dbe6e2')}<path d="M136 0H320V240H136Z" fill="#e9d9ba"/><path d="M136 0h8v240h-8z" fill="#8a6242"/><path d="M144 196H320V240H144Z" fill="#b98a58"/><path d="M144 196H320V200H144Z" fill="#d7ae7c"/>
      <rect x="14" y="44" width="34" height="156" rx="8" fill="#c99a62"/><rect x="14" y="44" width="28" height="156" rx="8" fill="#dcb380"/><rect x="25" y="54" width="10" height="126" rx="5" fill="${WHITE}"/><circle cx="30" cy="184" r="10" fill="${WHITE}"/><path d="M27.500 ${Y(15)}h5V184h-5z" fill="${HOT}"/><circle cx="30" cy="184" r="7" fill="${HOT}"/><path d="${[0, 5, 10, 15, 20, 25].map(v => `M37 ${Y(v)}h7`).join('')}" stroke="${INK}" stroke-width="1.500"/>
      <path d="M46 ${Y(10)}H130" stroke="${COLD}" stroke-width="2.500" stroke-dasharray="5 4"/><path d="M48 ${Y(10) + 3}H132V${Y(0)}H48Z" fill="${COOL}" opacity=".35"/>
      ${t(54, Y(15) + 1, '15ど くらい', 13.5, '#b23f2a', 'start', 700)}${t(54, 149, '10どより', 12.5, '#2f6a9a', 'start', 700)}${t(54, 166, 'ひやすのは', 11.5, '', 'start')}${t(54, 181, 'むずかしい', 11.5, '', 'start')}
      ${tag(74, 22, 'はこの なか')}
      ${shadow(202, 216, 50, 5)}<g transform="translate(-4 0)">${ibox(160, 64, 1, `<path d="M20 53Q18 38 28 37Q40 33 46 40Q58 42 56 53Z" fill="#b9dcec"/><path d="M24 44q5 -5 12 -3" stroke="${WHITE}" stroke-width="2.500" fill="none"/><path d="M12 56v-3h64v3z" fill="#7fb8d6"/>`, food)}</g>
      ${drop(180, 124, 3)}
      ${shadow(290, 222, 24, 4)}${hanten(290, 222, 1.900, { arm: arms('#3f6788', [[-6, -21.5, -10, -35], [6, -21.5, 9.5, -35]]) })}${blk(268, 154, 40, 26, 7)}
      ${tag(196, 24, 'とけるので', 202, 102)}${tag(271, 50, 'ときどき たす', 290, 134, 11.5)}`);
  }

  add('fh-perkins', '320 236', '1834ねんに パーキンスが とった とっきょは「こおりを つくり、えきを ひやす そうち」。ガスを ちぢめて ひやす しくみで、はじめて うごいた きかい', `
    ${bg(236, '#c98f6f')}<path d="${[...Array(8)].map((_, i) => `M0 ${22 + i * 22}H320` + [...Array(5)].map((_, k) => `M${20 + k * 72 + (i % 2) * 36} ${i * 22}v22`).join('')).join('')}" stroke="#b87c5d" stroke-width="2"/><path d="M0 184H320V236H0Z" fill="#8f6a4a"/><path d="M0 184H320V189H0Z" fill="#b18a63"/>
    <path d="M196 12h112v62H196z" fill="#d9c79c"/><path d="M196 12h112v58H196z" fill="#f6edd3"/><circle cx="298" cy="23" r="5" fill="${HOT}"/>
    ${shadow(184, 206, 96, 6)}
    <path d="M108 122h36v78h-36z" fill="#7b888d"/><path d="M108 122h9v78h-9z" fill="#b5c0c4"/><path d="M136 122h8v78h-8z" fill="#56646b"/><path d="M104 116h44v8h-44zM104 198h44v8h-44z" fill="#4d5a60"/><path d="M123 82h6v36h-6z" fill="#d5dcdf"/><path d="M80 78L153 88" stroke="#6a4a34" stroke-width="7" stroke-linecap="round"/><path d="M147 88h6v30h-6z" fill="#4d5a60"/>
    <path d="M168 142h52l-4 62h-44z" fill="#a9764a"/><path d="M206 142h14l-4 62h-14z" fill="#7f5430"/><path d="M168 156h52M170 186h48" stroke="#4d5a60" stroke-width="3"/><path d="M170 142h48v6h-48z" fill="#8fc0dc"/>
    ${ln('M144 134H186V170H204V178H186', HOT, 5)}${ln('M186 178H204V170H186V134H144', HOT, 5)}${ln('M204 178H234V166H252', WARM, 3)}
    <path d="M240 158h66l-4 46h-58z" fill="#a9764a"/><path d="M290 158h16l-4 46h-14z" fill="#7f5430"/><path d="M241 170h64M243 192h60" stroke="#4d5a60" stroke-width="3"/>${blk(250, 160, 20, 14, 6)}${blk(276, 160, 18, 12, 6)}
    ${ln('M272 146V104H164V128H144', COLD, 5)}${tri(214, 104, -90)}${tri(172, 134, 90)}
    ${shadow(52, 214, 28, 5)}${man(52, 214, 2.500, { coat: '#3f4f66', bottom: '#8d8371', hair: '#9a8f82', tails: 1, whisk: 1, arm: arms('#3f4f66', [[6, -21.5, 13, -51], [-6, -21.5, -9, -13]]) })}
    ${t(252, 30, '1834ねん', 14, '', 'middle', 700)}${t(252, 47, 'こおりを つくる', 11.5)}${t(247, 63, 'きかいの とっきょ', 11.5)}
    ${tag(44, 222, 'パーキンス', null, null, 11.5)}${tag(142, 222, 'ガスを ちぢめる', 126, 176, 11.5)}${tag(270, 222, 'こおり', 262, 154)}`);

  add('fh-linde', '320 232', 'リンデは アンモニアを ちぢめて ひやす、たよれる れいとうきを つくった。1879ねんの かいしゃの なかまには ビールを つくる ひとが いた', `
    ${bg(232, '#e6d8be')}<path d="M168 40H320V232H168Z" fill="#b7cad0"/><path d="M168 96Q170 44 244 42Q318 44 320 96V40H168Z" fill="#e6d8be"/><path d="M160 40h10v156h-10z" fill="#c4b08c"/><path d="M0 192H320V232H0Z" fill="#a08560"/><path d="M0 192H320V196H0Z" fill="#c3a980"/><path d="M168 196H320V232H168Z" fill="#8b9295"/>
    <path d="M178 150h136v6H178z" fill="#7f5430"/><path d="M182 156h7v44h-7zM302 156h7v44h-7z" fill="#6a4324"/>
    ${[[204, 128], [290, 128], [246, 176]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="#8a5a33"/><circle cx="${x}" cy="${y}" r="18" fill="#bd8450"/><path d="M${x - 8} ${y - 16}v32M${x} ${y - 18}v36M${x + 8} ${y - 16}v32" stroke="#9b6638" stroke-width="1.500"/><circle cx="${x}" cy="${y + 9}" r="3" fill="#5a3a20"/>`).join('')}
    ${ln('M118 92H308V104H178', COLD, 5)}${[192, 226, 262, 298].map(x => `<path d="M${x - 4} 107h8l-4 10z" fill="${WHITE}"/>`).join('')}${snow(248, 126, 6)}
    ${shadow(106, 200, 56, 5)}<path d="M66 176h84v24H66z" fill="#8a6f55"/><path d="M66 176h84v5H66z" fill="#a98b6c"/><circle cx="82" cy="146" r="33" fill="none" stroke="#4d5a60" stroke-width="7"/><path d="M82 113v66M49 146h66M59 123l46 46M105 123l-46 46" stroke="#5d6c75" stroke-width="3.500"/><circle cx="82" cy="146" r="6" fill="#33302c"/><path d="M82 143h34v6H82z" fill="#d5dcdf"/><path d="M108 102h40v74h-40z" fill="#5f8a7c"/><path d="M108 102h9v74h-9z" fill="#8bb3a5"/><path d="M139 102h9v74h-9z" fill="#43695d"/><path d="M104 96h48v9h-48zM104 168h48v8h-48z" fill="#4d5a60"/>
    ${shadow(30, 222, 22, 4)}${man(30, 222, 2.200, { coat: '#4a4a55', bottom: '#5d6c75', hair: '#6b4d36', tails: 1, beard: 1, tie: '#7a3f3a', mouth: 'M-1.500 -26.600Q0 -25.600 1.500 -26.600' })}
    ${shadow(202, 226, 22, 4)}${person(202, 226, 1.900, { hair: '#a87b4f', top: '#f2ead8', bottom: '#5a4a3c', arm: arms('#f2ead8', [[-6, -21.5, -9, -13], [6, -21.5, 12, -20]]) })}${ov(202, 226, 1.900, `<path d="M-4.500 -22h9l1.500 17h-12z" fill="#7d5a3c"/>`)}<path d="M222 176h14v17h-14z" fill="#e5b844"/><path d="M236 180h5v9h-5" stroke="#c9d8de" stroke-width="2.500" fill="none"/><path d="M220 178q-1 -7 5 -6q4 -4 8 0q6 -1 5 6z" fill="${WHITE}"/>
    ${tag(160, 18, '1879ねん かいしゃを つくる', null, null, 13)}${tag(32, 118, 'リンデ')}${tag(98, 66, 'アンモニアを ちぢめる', 128, 130, 11.5)}${tag(120, 214, 'たよれる れいとうき', null, null, 11.5)}${tag(271, 214, 'ビールの たる', 256, 182, 11.5)}`);

  {
    const wain = (h, a, b, f) => `${bg(h, a)}<path d="M0 ${h * .5}H320V${h - 42}H0Z" fill="${b}"/><path d="M0 ${h * .5}H320v5H0zM0 ${h - 46}H320v6H0z" fill="${WHITE}"/><path d="${[...Array(13)].map((_, i) => `M${12 + i * 25} ${h * .5 + 5}V${h - 46}`).join('')}" stroke="#c9d3c4" stroke-width="1.500"/><path d="M0 ${h - 41}H320V${h}H0Z" fill="${f}"/>`;
    add('fh-domelre', '320 256', '1913ねんの ドメルレは、こおりの はこの うえに のせて、コンセントに さすだけで つかえた。こおりを つくる さらも はじめて ついた', `
      ${wain(256, '#f0e0c2', '#e2e8da', '#a97c50')}${shadow(154, 238, 62, 6)}${shut(106, 92, .98)}
      <path d="M102 82h100v11h-100z" fill="#4d5a60"/><path d="M112 40h44v42h-44z" fill="#7b888d"/><path d="M112 40h12v42h-12z" fill="#a9b6bb"/><path d="M112 48h44M112 56h44M112 64h44M112 72h44" stroke="#56646b" stroke-width="2"/>${comp(178, 68, 1.250)}
      ${ln('M200 74Q226 76 226 112T258 152', '#4a4038', 3)}<rect x="254" y="142" width="20" height="26" rx="3" fill="${WHITE}"/><path d="M272 142h2v26h-2z" fill="#c9cdc4"/><rect x="255" y="148" width="12" height="9" rx="2" fill="${INK}"/>
      ${ar(82, 36, 82, 80, '#c97f3e', 7)}
      <path d="M8 196h72v7H8z" fill="#c79a63"/><path d="M12 203h6v40h-6zM70 203h6v40h-6z" fill="#8d5a30"/><path d="M12 178l8 -9h54l-6 9z" fill="#dfe6e8"/><path d="M12 178h56v18H12z" fill="#93a1a6"/><path d="M68 178l6 -9v18l-6 9z" fill="#6d7b82"/>${[0, 1, 2, 3].map(i => `<path d="M${20 + i * 12.5} 177l4 -6h8l-4 6z" fill="#a9d6ea"/>`).join('')}
      ${shadow(290, 244, 22, 4)}${person(290, 244, 2.050, { hair: '#8a5a38', top: '#f4eddd', legs: false, arm: arms('#f4eddd', [[-6, -21.5, -11, -34], [6, -21.5, 9, -13]]) })}${ov(290, 244, 2.050, `<path d="M-7 -13.500L-8.500 -1H8.500L7 -13.500Z" fill="#4f6f8c"/><path d="M-7 -14.500h14v2h-14z" fill="#33485c"/><circle cy="-42" r="4" fill="#8a5a38"/>`)}
      ${tag(236, 48, 'きかい', 184, 62)}${tag(50, 22, 'のせて')}${tag(274, 118, 'さすだけ', 262, 150)}${tag(54, 154, 'こおりの さら', 46, 174, 11.5)}${tag(164, 18, '1913ねん ドメルレ', null, null, 12)}`);

    const wave2 = 'q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0';
    add('fh-monitor-top', '320 246', '1927ねん、ジーイーの ステーンストラップが きかいを とじこめた れいぞうこを つくった。うえの まるい きかいが ぐんかん モニターの ほうだいに にて いたので、モニタートップと よばれた', `
      ${bg(246, '#cfe3ea')}<path d="M164 108H320V240H164Z" fill="#6f9fba"/><path d="M164 160H320V246H164Z" fill="#5688a6"/>${cloud(284, 78, .7)}${ln('M164 122' + wave2, '#a9cadb', 2)}
      <path d="M176 164H318L304 178H190Z" fill="#6a4a3c"/><path d="M170 156H320V165H174Z" fill="#8b7a68"/><path d="M170 156H320V159H172Z" fill="#b09c86"/><path d="M282 126h16v30h-16z" fill="#4d5a60"/><path d="M282 126h5v30h-5z" fill="#7b888d"/><path d="M218 120h52v36h-52z" fill="#aeb9bd"/><path d="M256 120h14v36h-14z" fill="#84929a"/><ellipse cx="244" cy="120" rx="26" ry="6" fill="#d3dadc"/><path d="M218 130h52M218 147h52" stroke="#6d7b82" stroke-width="1.500"/><path d="M200 135h26v5h-26zM200 142h26v5h-26z" fill="#4d5a60"/><path d="M200 135h3v5h-3zM200 142h3v5h-3z" fill="#2f3b41"/>
      ${ln('M160 180' + wave2, '#cfe4ee', 3)}${ln('M150 206' + wave2, '#86b2c9', 2.5)}
      <path d="M0 0H156V246H0Z" fill="#f0e0c2"/><path d="M0 116H156V196H0Z" fill="#dfe6da"/><path d="M0 113h156v5H0zM0 192h156v6H0z" fill="${WHITE}"/><path d="M0 198H156V246H0Z" fill="#a97c50"/><path d="M156 0h6v246h-6z" fill="${WHITE}"/>
      ${shadow(82, 218, 48, 6)}${mtop(82, 218, 1.180)}
      ${ln('M118 66Q176 34 226 108', '#e5a91f', 3, ' stroke-dasharray="6 5"')}<path d="M229 114l-9 -5l8 -5z" fill="#e5a91f" stroke="#e5a91f" stroke-width="2" stroke-linejoin="round"/><ellipse cx="82" cy="70" rx="40" ry="22" fill="none" stroke="#e5a91f" stroke-width="3"/><ellipse cx="244" cy="136" rx="36" ry="26" fill="none" stroke="#e5a91f" stroke-width="3"/>
      ${year(38, 20, '1927ねん', '#4f7fa8', 68)}${tag(244, 30, 'まるい ところが', null, null, 12)}${tag(244, 54, 'にて いる', null, null, 12)}${tag(80, 232, 'モニタートップ')}${tag(244, 222, 'ぐんかん モニター')}`);
  }

  {
    const gas = l => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c6bf63" opacity=".75"/>`).join('');
    add('fh-cfc', '320 236', 'むかしの れいばいは アンモニアなど どくの ある ガスで、1920ねんだいに もれて ひとが なくなる じこが あった。1928ねん ミジリーが フロンを つくった', `
      ${bg(236, '#e4dcc2')}<path d="M0 190H146V236H0Z" fill="#a97c50"/><path d="M0 187H146V191H0Z" fill="${WHITE}"/><path d="M152 0H320V236H152Z" fill="#dcdcea"/><path d="M152 190H320V236H152Z" fill="#8b8a9c"/><path d="M146 0h6v236h-6z" fill="${WHITE}"/>
      ${shadow(56, 208, 44, 5)}${mtop(56, 208, 1.060)}${gas([[92, 78, 12], [106, 92, 13], [122, 82, 9], [98, 106, 10], [118, 108, 12], [128, 128, 9], [108, 126, 11]])}<path d="M80 70l6 4l-3 3l7 4" stroke="${HOT}" stroke-width="2.500" fill="none"/>
      ${t(108, 106, 'どく', 15, '#5c2a1e', 'middle', 700)}
      <path d="M164 154h148v8H164z" fill="#8a6f55"/><path d="M164 154h148v3H164z" fill="#b39474"/><path d="M170 162h7v42h-7zM300 162h7v42h-7z" fill="#6a5340"/>
      ${shadow(272, 207, 24, 4)}
      ${person(272, 206, 2.400, { hair: '#5a4334', top: WHITE, bottom: '#5a5f70', arm: arms(WHITE, [[-6, -21.5, -14, -29], [6, -21.5, 9, -13]]) })}${ov(272, 206, 2.400, `<path d="M-7 -14L-8 -5.500H-.5V-14ZM7 -14L8 -5.500H.5V-14Z" fill="${WHITE}"/><path d="M0 -14V-5.500" stroke="#c9cdd0" stroke-width=".8"/><path d="M-2.800 -24h5.600L0 -17z" fill="#8f9bb0"/><path d="M-.9 -23.500h1.800l.4 4l-1.300 2l-1.300 -2z" fill="#7a3f3a"/><circle cx="-3" cy="-30.400" r="2.300" fill="none" stroke="${INK}" stroke-width=".6"/><circle cx="3" cy="-30.400" r="2.300" fill="none" stroke="${INK}" stroke-width=".6"/>`)}
      <path d="M172 154q-6 0 -6 -6v-52q0 -10 13 -12v-7h16v7q13 2 13 12v52q0 6 -6 6z" fill="#a79bd0"/><path d="M196 154h6q6 0 6 -6v-52q0 -10 -13 -12v-7h-4v11q8 2 8 10v50q0 6 -3 6z" fill="#8375b5"/><path d="M176 72h22v7h-22z" fill="${DARK}"/><path d="M172 98v44" stroke="#d6cfea" stroke-width="3" stroke-linecap="round"/><path d="M166 106h42v24h-42z" fill="${WHITE}"/>${t(187, 122.500, 'フロン', 12.5, '', 'middle', 700)}
      <circle cx="149" cy="54" r="22" fill="#ffe08a"/>${t(149, 52, '1928', 13, '', 'middle', 700)}${next(146, 63)}
      ${tag(62, 20, 'むかしの ガス')}${tag(72, 222, 'もれると あぶない')}${tag(204, 20, 'どくが ない')}${tag(278, 72, 'ミジリー')}`);
  }

  {
    // ふくろ 1つ＝70えん。720えん＝10ふくろと すこし
    const env = (x, y, w = 24, id = '') => `<path d="M${x} ${y}h${w}v32h${-w}z" fill="#d9ae62"/><path d="M${x} ${y}h${w}v6h${-w}z" fill="#efcf90"/>${w > 20 ? `<path d="M${x + 5} ${y + 10}h14v16h-14z" fill="#f8efd8"/>` : ''}`;
    add('fh-ss1200', '320 262', '1930ねん、しばうらせいさくしょ（いまの とうしば）が にほんで はじめての いえの でんき れいぞうこ エスエス1200を つくった。125リットル、157キロ、720えんで、ぎんこういんの はじめの きゅうりょうの 10ばい いじょう', `
      ${bg(262, '#ecdfc4')}<path d="M0 0H320V12H0Z" fill="#8a6242"/><path d="M130 12h8v156h-8z" fill="#8a6242"/><path d="M0 166H138V262H0Z" fill="#b98a58"/><path d="M0 166H138V170H0Z" fill="#d7ae7c"/><path d="M0 188H138M0 212H138M0 238H138" stroke="#a07344" stroke-width="1.500"/><path d="M138 128H320V262H138Z" fill="#a9c0ae"/><path d="M138 128H320V131H138Z" fill="#c4d6c6"/>
      ${shadow(66, 222, 52, 6)}${mtop(66, 222, 1.260)}
      ${t(196, 36, '1930ねん', 16, '', 'middle', 700)}${tag(192, 60, '125リットル')}${tag(186, 86, '157キロ')}${t(190, 116, '720えん', 18, '#b23f2a', 'middle', 700)}
      ${shadow(278, 124, 22, 3)}${man(278, 124, 2.050, { coat: '#4a5566', bottom: '#4a5566', hair: '#33302c', tie: '#8a3f3a' })}
      ${t(229, 148, 'はじめの きゅうりょう 70えんの', 11.5)}
      ${[0, 1, 2, 3, 4].map(i => env(148 + i * 27, 158)).join('')}${[0, 1, 2, 3, 4].map(i => env(148 + i * 27, 196)).join('')}${env(283, 196, 6.9)}
      ${tag(229, 246, '10ばい いじょう', null, null, 13)}${tag(66, 246, 'エスエス1200')}`);
  }

  {
    const P = 'fh-spread', hs = (id, r, w, d, win) => `<pattern id="${P}-${id}" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M.500 6L6.500 1L12.500 6Z" fill="${r}"/><path d="M2 6h9v6H2z" fill="${w}"/><path d="M8.500 6h2.500v6H8.500z" fill="${d}"/><path d="M4 7.500h3v3H4z" fill="${win}"/></pattern>`;
    const g = (x, n) => { const a = Math.floor(n / 10), b = n % 10; return `<g transform="translate(${x} 57)"><path d="M0 0h130v130H0z" fill="url(#${P}-n)"/>${a ? `<path d="M0 0h130v${a * 13}H0z" fill="#8fb583"/><path d="M0 0h130v${a * 13}H0z" fill="url(#${P}-y)"/>` : ''}<path d="M0 ${a * 13}h${b * 13}v13H0z" fill="#8fb583"/><path d="M0 ${a * 13}h${b * 13}v13H0z" fill="url(#${P}-y)"/></g>`; };
    add(P, '320 250', 'でんき れいぞうこを もつ いえは、1957ねんに 100けんに 3けんくらい（2.8パーセント）、1970ねんに 100けんに 89けん（89.1パーセント）', `
      <defs>${hs('n', '#a7b0a4', '#cdd2c6', '#b7bdb0', '#a7b0a4')}${hs('y', '#c9543f', '#fff3d6', '#e6cfa0', '#4f8fc0')}</defs>
      ${bg(250, '#8fb583')}<path d="M0 0H320V46H0Z" fill="#cfe6ee"/><path d="M0 42Q80 30 160 42T320 40V56H0Z" fill="#7aa56f"/><path d="M156 46h8v204h-8z" fill="#cfc7ae"/><path d="M160 52v190" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="8 7"/>
      ${g(14, 3)}${g(176, 89)}
      ${year(79, 20, '1957ねん', '#4f7fa8', 70)}${year(241, 20, '1970ねん', '#b8553f', 70)}
      ${lb(`<rect x="8" y="192" width="142" height="20" rx="10" fill="${WHITE}"/>${T(79, 206, '100けんに 3けん くらい', 11.5)}`)}${tag(241, 202, '100けんに 89けん', null, null, 12)}
      <path d="M44 219h232v24H44z" fill="#f0dfb4"/><g transform="translate(56 224)"><path d="M0 6L7 0L14 6Z" fill="#c9543f"/><path d="M1.500 6h11v8h-11z" fill="#fff3d6"/><path d="M9.500 6h3v8h-3z" fill="#e6cfa0"/><path d="M3.500 8h4v3.500h-4z" fill="#4f8fc0"/></g>${t(76, 235.500, 'でんき れいぞうこの ある いえ', 12, '', 'start')}`);
  }

  {
    const cell = (x, y, c) => `<path d="M${x} ${y}h157v92H${x}z" fill="${c}"/><path d="M${x} ${y + 76}h157v62H${x}z" fill="#c9a67c"/><path d="M${x} ${y + 74}h157v3H${x}z" fill="${WHITE}"/>`;
    const cap = (x, y, a, b) => t(x, y, a, 12) + t(x, y + 16, b, 12);
    add('fh-toshiba-steps', '320 314', 'とうしばの「にほんで はじめて」。1959ねん しもとりの みずを じどうで じょうはつ、1966ねん れいきゃくきを 2つに、1978ねん うしろの ほうねつパイプを なくした、1988ねん じどうで こおりを つくる', `
      ${bg(314, '#a07a4f')}<path d="M0 0H320V32H0Z" fill="#e5b844"/>${cell(0, 32, '#dfe8e2')}${cell(163, 32, '#f0e0c6')}${cell(0, 176, '#eadfcb')}${cell(163, 176, '#d9e6ee')}<path d="M157 32h6v282h-6zM0 170h320v6H0z" fill="${WHITE}"/>
      <path d="M62 50h88v68H62z" fill="#5a4c41"/><path d="M62 112h88v6H62z" fill="#8d9ca4"/><path d="M102 40h8v20h-8z" fill="#dfe7ea"/><path d="M104 40h4v18h-4z" fill="#8fc0dc"/>${drop(106, 68, 3)}<path d="M74 74h64l-5 11H79z" fill="#cdd6d9"/><path d="M77 77h58l-3 6H80z" fill="#6aa7cd"/>${comp(106, 102, 1)}${wup(86, 72, '#d9eef7', 2.5)}${wup(126, 72, '#d9eef7', 2.5)}${wup(86, 108, HOT, 2.5)}${wup(126, 108, HOT, 2.5)}
      <g transform="translate(236 40)">${box(0, 0, 62, 80)}${cav(7, 8, 48, 30, '#e6f3f7')}${cav(7, 44, 48, 28, '#8fbcd6')}${cooler(38, 14, 13, 18)}${cooler(38, 50, 13, 17)}${milk(11, 37)}${ice(12, 70)}</g>${[60, 97].map((y, i) => `<path d="M224 ${y}h42" stroke="#c97f3e" stroke-width="2.500"/><path d="M272 ${y}l-8 -5v10z" fill="#c97f3e"/>`).join('')}${t(208, 82, '2つ', 17, '#a8621f', 'middle', 700)}
      <path d="M16 206h48v58H16z" fill="#dfe2dc"/><path d="M58 206h6v58h-6z" fill="#b9bfb9"/>${ln('M22 212H54V219H22V226H54V233H22V240H54V247H22V254H54', '#4a4a48', 2.500)}${ar(70, 238, 88, 238, '#c97f3e', 5)}<path d="M96 206h48v58H96z" fill="#f4f5f0"/><path d="M138 206h6v58h-6z" fill="#cdd2cd"/><path d="M103 213v36" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><path d="M122 194l2.500 6l6 2l-6 2l-2.500 6l-2.500 -6l-6 -2l6 -2z" fill="#e5b844"/>
      <path d="M232 184h80v80h-80z" fill="${STEEL}"/><path d="M237 189h70v75h-70z" fill="#8fbcd6"/><path d="M244 194h56v13h-56z" fill="${WHITE}"/><path d="${[0, 1, 2, 3].map(i => `M${247 + i * 13} 207h11l-2 7h-7z`).join('')}" fill="#d3dadc"/>${ice(252, 230)}${ice(276, 236)}<path d="M242 238h60l-3 24h-54z" fill="#e6f3f7" opacity=".85"/>${ice(249, 260)}${ice(262, 260)}${ice(275, 260)}${ice(257, 249)}${ice(271, 249)}
      ${t(160, 21, 'とうしばの 「にほんで はじめて」', 13, '', 'middle', 700)}
      ${year(33, 48, '1959')}${year(196, 48, '1966')}${year(33, 192, '1978')}${year(196, 192, '1988')}
      ${cap(78, 139, 'しもとりの みずを', 'じょうはつ')}${cap(241, 139, 'れいきゃくきを', '2つに')}${cap(78, 285, 'うしろの パイプを', 'なくした')}${cap(241, 285, 'じどうで', 'こおりを つくる')}`);
  }

  add('fh-pipe-moved', '320 240', 'むかしの れいぞうこは うしろに くねくねの ほうねつパイプが でて いた。1978ねんに うしろの パイプを なくした かたちが でて、いまは よこの かべの なかに パイプが ある', `
    ${room(240, 196, '#e6d6b6', '#b98a58')}<path d="M156 0H320V196H156Z" fill="#dfe8e6"/><path d="M156 196H320V240H156Z" fill="#cda679"/><path d="M156 192H320V197H156Z" fill="${WHITE}"/><path d="M153 0h6v240h-6z" fill="${WHITE}"/>
    ${shadow(76, 212, 56, 6)}<path d="M28 58q0 -14 14 -14h68q14 0 14 14v144q0 6 -6 6H34q-6 0 -6 -6z" fill="#e4e2d2"/><path d="M112 44q12 1 12 14v144q0 6 -6 6h-6z" fill="#bdbba9"/><path d="M36 166h70v38H36z" fill="#5a4c41"/>${comp(70, 190, 1.050)}
    <path d="M46 58v104M94 58v104" stroke="#87969c" stroke-width="3"/>${ln('M40 62H100V76H40V90H100V104H40V118H100V132H40V146H100V160H84V180', '#8f3a29', 6)}${ln('M40 62H100V76H40V90H100V104H40V118H100V132H40V146H100V160H84V180', HOT, 3)}
    ${wave(130, 92)}${wave(130, 126)}${wave(4, 92)}${wave(4, 126)}
    ${shadow(238, 212, 52, 6)}${front(194, 44, 88, 164)}<path d="M194 52h13v148h-13zM269 52h13v148h-13z" fill="${FOAM}"/>${ln('M198 60V192H203V60', HOT, 2.500)}${ln('M273 60V192H278V60', HOT, 2.500)}<path d="M216 94v28M216 146v22" stroke="#87969c" stroke-width="4" stroke-linecap="round"/>
    ${wave(172, 92)}${wave(172, 140)}${wave(286, 92)}${wave(286, 140)}
    ${tag(76, 20, 'むかし：うしろ', 76, 62)}${tag(238, 20, 'いま：よこの かべの なか', 275, 72, 11.5)}
    ${lb(`<rect x="126" y="152" width="60" height="38" rx="9" fill="#ffe08a"/>${T(156, 168, '1978ねん', 11.5, '', 'middle', 700)}`)}${ar(140, 180, 172, 180, '#c97f3e', 5)}
    ${tag(76, 225, 'うしろから みた', null, null, 11.5)}${tag(238, 225, 'まえから みた', null, null, 11.5)}`);

  {
    // ボンベ
    const can = (x, y, c, d) => `<path d="M${x - 11} ${y}v-30q0 -7 7 -9v-6h8v6q7 2 7 9v30z" fill="${c}"/><path d="M${x + 4} ${y}v-39q7 2 7 9v30z" fill="${d}"/><path d="M${x - 5} ${y - 48}h10v5h-10z" fill="${DARK}"/>`;
    const cp = (x, a, b) => t(x, 200, a, 12) + t(x, 216, b, 12);
    add('fh-nonfron', '320 232', '1987ねん モントリオールぎていしょで フロンを へらす ことに なった。にほんの いえの れいぞうこは 1993ねんから だいたいフロン、1995ねんに フロンを やめ、2002ねんから イソブタンの ノンフロンへ', `
      ${bg(232, '#f0e2cb')}<path d="M0 0H80V232H0Z" fill="#2f4f72"/><path d="M160 0H240V232H160Z" fill="#e8d8dc"/><path d="M240 0H320V232H240Z" fill="#d5e6d6"/><path d="M80 164H320V232H80Z" fill="#cda679"/><path d="M80 161H320V165H80Z" fill="${WHITE}"/><path d="M0 180H80V232H0Z" fill="#a9c4d6"/>
      ${[[10, 54], [68, 62], [16, 150], [66, 158], [40, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500" fill="${WHITE}"/>`).join('')}<circle cx="40" cy="108" r="32" fill="#8fc0dc" opacity=".45"/><circle cx="40" cy="108" r="25" fill="${COLD}"/><path d="M22 94q8 -10 18 -10q2 8 -6 12q-2 10 -12 8zM40 106q12 -6 20 2q2 10 -8 20q-8 -2 -6 -12z" fill="#7fb07a"/><path d="M17 100q-1 -14 13 -20" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".7"/>
      ${shadow(120, 172, 34, 4)}${front(88, 72, 40, 98)}${can(142, 172, '#8db9d8', '#5f93ba')}
      ${shadow(200, 172, 30, 4)}<g transform="translate(200 172) scale(1.700) translate(-200 -172)">${can(200, 172, '#a79bd0', '#8375b5')}</g>${ln('M184 112L216 160M216 112L184 160', WHITE, 9)}${ln('M184 112L216 160M216 112L184 160', HOT, 5)}
      ${shadow(280, 172, 34, 4)}${front(248, 58, 42, 112)}${can(304, 172, '#7fb58f', '#4f8f68')}<path d="M262 66q14 -2 14 12q-13 1 -14 -12z" fill="#5f9f5f"/><path d="M264 68l8 8" stroke="${WHITE}" stroke-width="1.300"/>
      ${ln('M18 26H302', '#c97f3e', 3)}${year(40, 26, '1987')}${year(120, 26, '1993')}${year(200, 26, '1995')}${year(280, 26, '2002', '#3f8a63')}
      ${cp(40, 'せかいで', 'やくそく')}${cp(120, 'だいたい', 'フロンへ')}${cp(200, 'フロンを', 'やめる')}${cp(280, 'ノンフロン', 'へ')}`);
  }

  {
    // かお・くつ・て・バトンは 7にん おなじ ものを つかう
    const id = 'fh-relay-p', H1 = 'M-8.700 -30.500C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.700 -30.500C7.600 -34 5 -35.400 1.500 -35.200C-2 -35 -6.600 -34.500 -8.700 -30.500Z';
    const run = (x, y, top, leg, hair, more = '') => `<g transform="translate(${x} ${y}) scale(1.600)"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${leg}"/><path d="M-6 -21.500L-12 -18M6 -21.500L12 -18" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><use href="#${id}"/><path d="${H1}" fill="${hair}"/>${more}</g>`;
    const suit = tie => `<path d="M-3 -24H3L.8 -13H-.8Z" fill="${WHITE}"/><path d="M-1 -23.500h2l.6 6l-1.600 2l-1.600 -2z" fill="${tie}"/>`, coat = c => `<path d="M-7 -14L-8 -5.500H-.6L0 -14L.6 -5.500H8L7 -14Z" fill="${c}"/>`;
    const lbl = (x, y, a, b) => b ? t(x, y, a, 11.5) + t(x, y + 15, b, 11.5) : t(x, y + 7, a, 11.5);
    const lane = y => `<path d="M0 ${y}H320v68H0z" fill="#e6c3a4"/><path d="M0 ${y}H320v34H0z" fill="#c9805c"/><path d="M0 ${y}H320v3H0zM0 ${y + 32}H320v3H0z" fill="#f0dcc6"/>`;
    const X = [36, 116, 196, 276], Z = [48, 156, 264];
    add('fh-relay', '320 316', 'すこしずつ いまの かたちに した ひとたちの バトン。こおりの はこ、ガスを ちぢめる きかい、でんきで うごかす、きかいを とじこめる、どくの ない ガス、にほんで つくる、ノンフロン', `
      <defs><g id="${id}"><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M12 -18h9" stroke="#e5b844" stroke-width="2.800" stroke-linecap="round"/><path d="M-13 -17.500h.1M13 -17.500h.1" stroke="#f3cfae" stroke-width="3.800" stroke-linecap="round"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M-3 -30.400h.1M3 -30.400h.1" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path d="M-5.200 -28h.1M5.200 -28h.1" stroke="#e3aab2" stroke-width="3" stroke-linecap="round"/><path d="M-1.800 -27.600Q0 -26 1.800 -27.600" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g></defs>
      ${bg(316, '#cfe3d2')}${lane(86)}${lane(248)}
      ${[...X.map(x => shadow(x, 108, 16, 3)), ...Z.map(x => shadow(x, 270, 16, 3))].join('')}
      ${run(X[0], 108, '#3f6788', '#4a4f58', '#33302c', `<path d="M-3.500 -24L-1.200 -12M3.500 -24L1.200 -12" stroke="${WHITE}" stroke-width="1.200"/><path d="M-8.600 -34.500Q0 -37.500 8.600 -34.500V-32.500Q0 -35.500 -8.600 -32.500Z" fill="${WHITE}"/>`)}
      ${run(X[1], 108, '#3f4f66', '#8d8371', '#9a8f82', suit('#e8e2d2') + coat('#3f4f66'))}${run(X[2], 108, '#7d5a3c', '#5a4a3c', '#6b4d36', suit('#4f7f5f'))}${run(X[3], 108, '#5d6c75', '#4a5566', '#a87b4f', suit('#b8553f'))}
      ${run(Z[0], 270, WHITE, '#5a5f70', '#5a4334', coat(WHITE) + '<path d="M-2.500 -24h5L0 -17z" fill="#7a3f3a"/>')}${run(Z[1], 270, '#33465e', '#33465e', '#33302c', suit('#c9543f'))}${run(Z[2], 270, '#5f9f7f', '#4a4f58', '#33302c')}
      ${[76, 156, 236].map(x => next(x, 98, '#ffe08a')).join('')}${[102, 210].map(x => next(x, 260, '#ffe08a')).join('')}
      ${shut(29, 5, .2)}<path d="M108 9h16v20h-16z" fill="#7b888d"/><path d="M114 2h4v8h-4z" fill="#d5dcdf"/><path d="M104 8h24v3h-24zM104 28h24v3h-24z" fill="#4d5a60"/><path d="M200 4l-9 14h7l-4 13l12 -16h-7l5 -11z" fill="#e5a91f"/>${mtop(276, 36, .220)}
      <path d="M39 198v-17q0 -5 5 -6v-4h8v4q5 1 5 6v17z" fill="#a79bd0"/><path d="M51 175q6 1 6 6v17h-6z" fill="#8375b5"/><path d="M138 171h36v25h-36z" fill="${WHITE}"/><circle cx="156" cy="183.500" r="7.500" fill="#d2553c"/>${front(252, 168, 18, 30)}<path d="M276 174q14 -2 14 13q-14 1 -14 -13z" fill="#5f9f5f"/>
      ${[...X.map((x, i) => [x - 21.5, 52, i + 1]), ...Z.map((x, i) => [x - 25, 214, i + 5])].map(a => num(...a)).join('')}
      ${lbl(X[0] + 4, 134, 'こおりの', 'はこ')}${lbl(X[1] + 4, 134, 'ガスを', 'ちぢめる')}${lbl(X[2] + 4, 134, 'でんきで', 'うごかす')}${lbl(X[3], 134, 'きかいを', 'とじこめる')}${lbl(Z[0], 296, 'どくの ない', 'ガス')}${lbl(Z[1], 296, 'にほんで', 'つくる')}${lbl(Z[2], 296, 'ノンフロン')}`);
  }

  add('fh-look', '320 246', 'れいとうしつの こおりを つくる ところを みる。むかしの くらしの てんじで こおりの れいぞうこを みかけたら、こおりを いれる うえの だんと たべものを いれる したの だんを みくらべる', `
    ${room(246, 200, '#dbe6e0', '#cda679')}<path d="M150 0H320V246H150Z" fill="#a98f80"/><path d="M150 200H320V246H150Z" fill="#6d5a50"/><path d="M160 8h152l-18 192H182z" fill="#f2d9a0" opacity=".25"/><path d="M147 0h6v246h-6z" fill="${WHITE}"/>
    <path d="M0 48H88V218H0Z" fill="#eef0ea"/><path d="M80 48h8V218h-8z" fill="#c9cfc9"/><path d="M0 100H80" stroke="#aab2b0" stroke-width="2"/><path d="M18 80h44" stroke="#87969c" stroke-width="5" stroke-linecap="round"/><path d="M0 104H80V160H0Z" fill="#5d7e93"/>
    <path d="M0 118H80L98 176H0Z" fill="#8fbcd6"/><path d="M8 122H70L82 166H8Z" fill="#6fa3c2"/><path d="M14 126H66L74 152H14Z" fill="#e6f3f7"/><path d="${[0, 1, 2, 3].map(i => `M${18 + i * 12.5} 129h9l1.500 8h-9.500zM${19 + i * 13.3} 141h9l1.500 8h-9.500z`).join('')}" fill="#a3d2e8"/><path d="M0 170H97L99 206H0Z" fill="#f8f8f3"/><path d="M0 170H97V175H0Z" fill="${WHITE}"/><path d="M22 184h48" stroke="#87969c" stroke-width="5" stroke-linecap="round"/>
    ${shadow(122, 226, 20, 4)}${person(122, 226, 2, { top: '#e5b844', bottom: '#4f6f8c', long: true })}
    <path d="M186 192h116l8 18H178z" fill="#d9c3a4"/><path d="M178 210h132v10H178z" fill="#a98b6c"/>${ibox(194, 64, .92, blk(18, 53, 38, 24), '<path d="M8 100h72v3H8z" fill="#8f9da2"/>')}
    <path d="M168 194v36M314 194v36" stroke="#d9b04c" stroke-width="5" stroke-linecap="round"/><path d="M168 198Q241 224 314 198" stroke="#b8553f" stroke-width="4" fill="none"/>
    ${tag(74, 20, 'こおりを つくる ところ', 46, 139, 11.5)}${tag(236, 20, 'むかしの くらしの てんじ', null, null, 11.5)}${tag(178, 60, 'うえ', 206, 92)}${tag(178, 142, 'した', 210, 142)}${tag(241, 231, 'みるだけ')}`);

  // ========== ことば（fw-） ==========
  add('fw-reizou', '320 236', '「れいぞう」は たべものが くさらない ように、ひくい おんどで しまって おく こと。たべものの ふくろの「ようれいぞう」も この ことば', `
    ${bg(236, '#dfe8e2')}<path d="M0 0H170V236H0Z" fill="#c3dce6"/><path d="M0 0H170V8H0Z" fill="${WHITE}"/><path d="M160 0h10v236h-10z" fill="#eef0ea"/><path d="M160 0h3v236h-3z" fill="#b4c0c5"/><path d="M0 104H160v7H0zM0 200H160v7H0z" fill="#8fb3c2"/><path d="M0 104H160v2H0zM0 200H160v2H0z" fill="${WHITE}"/><path d="M0 207H160V236H0Z" fill="#a9cbd9"/>
    <path d="M170 176H320V236H170Z" fill="#c39a6c"/><path d="M170 173H320V177H170Z" fill="${WHITE}"/>
    <g transform="translate(14 200) scale(1.900)">${milk(0, 0)}${butter(20, 0, 22)}</g><g transform="translate(108 200) scale(1.700)">${veg(6, 0)}</g>${snow(24, 128, 7, WHITE)}${snow(142, 126, 6, WHITE)}
    ${card(12, 18, 138, 76)}${t(81, 44, 'れいぞう', 20, '#2f6a9a', 'middle', 700)}${t(81, 65, 'ひくい おんどで', 12.5)}${t(81, 82, 'しまって おく', 12.5)}
    ${shadow(246, 206, 58, 5)}<path d="M196 48L298 42L302 198L200 204Z" fill="#e8a08e"/><path d="M286 43L298 42L302 198L289 199Z" fill="#c97866"/><path d="M196 48L298 42V52L196 58Z" fill="#f4c6b8"/><path d="M196 194L302 188V198L200 204Z" fill="#c97866"/>
    <g transform="translate(246 122) rotate(-3)"><ellipse cy="38" rx="34" ry="24" fill="#fff3e6"/><path d="M-22 36q8 -12 20 -4q10 -12 22 0q4 14 -8 18q-24 6 -34 -14z" fill="#d9786a"/><path d="M-14 38q8 -4 14 2M4 36q8 -2 12 4" stroke="#f0b0a2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-48 -52h94v32h-94z" fill="#3f79ad"/>${t(-1, -31, 'ようれいぞう', 14, '#fff', 'middle', 700)}<path d="M-38 -10h74M-38 0h56" stroke="#f8dcd2" stroke-width="3"/></g>
    ${tag(246, 22, 'ふくろの もじ', 262, 66)}`);

  add('fw-1903', '320 236', '「れいぞうこ」の いちばん ふるい れいは 1903ねんの ざっし。こおりの れいぞうこが うおがしに でた ころで、でんきの れいぞうこより まえから ある ことば', `
    ${bg(236, '#d3e4ea')}<path d="M0 118H222V160H0Z" fill="#8fb3c4"/><path d="M0 126q14 -5 28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0" stroke="#d3e4ea" stroke-width="2" fill="none"/><path d="M0 152H222V236H0Z" fill="#a98b6c"/><path d="M0 152H222V156H0Z" fill="#c9ad8a"/>
    <path d="M84 40H222V52H84Z" fill="#6a4a34"/><path d="M84 52h138v14q-8.600 7 -17 0q-8.600 7 -17 0q-8.600 7 -17 0q-8.600 7 -17 0q-8.600 7 -17 0q-8.600 7 -17 0q-8.600 7 -17 0q-8.600 7 -19 0z" fill="#4f6f8c"/><path d="M88 52h6v140h-6zM212 52h6v140h-6z" fill="#8a6242"/>
    ${shadow(138, 206, 40, 5)}${shut(104, 82, .8)}
    ${shadow(194, 212, 22, 4)}${hanten(194, 212, 1.900)}
    <path d="M100 224h62v-8h-62z" fill="#8a6242"/><path d="M106 214q12 -14 32 -4l9 -6v14l-9 -5q-18 8 -32 1z" fill="#6f8ea0"/><path d="M110 212q12 -7 24 -1" stroke="#c9d8de" stroke-width="2.500" fill="none"/>
    <path d="M12 88l66 -4v104l-66 6z" fill="#8a7652"/><path d="M8 84l66 -4v104l-66 6z" fill="#f0e2bd"/><path d="M8 84l8 -.5v106l-8 .5z" fill="#c9b27e"/><path d="M52 92h15v62h-15z" fill="#b8553f"/><path d="M22 104h24M22 112h24M22 120h20" stroke="#a8946a" stroke-width="2.500"/><path d="M20 150h26v12h-26z" fill="#ffd978"/><path d="M22 128h24M22 136h22M22 144h24M23 156h20M22 170h24M22 178h18" stroke="#a8946a" stroke-width="2.500"/>
    <path d="M226 0H320V236H226Z" fill="#f0e0c6"/><path d="M226 184H320V236H226Z" fill="#c39a6c"/><path d="M226 181H320V185H226Z" fill="${WHITE}"/><path d="M222 0h5v236h-5z" fill="${WHITE}"/>${shadow(275, 207, 36, 5)}${mtop(275, 207, .930)}
    ${ln('M100 22H252', '#c97f3e', 4)}<path d="M262 22l-12 -7v14z" fill="#c97f3e"/>
    ${lb(`<rect x="8" y="11" width="66" height="22" rx="11" fill="#4f7fa8"/>${T(41, 27, '1903ねん', 13, '#fff', 'middle', 700)}`)}${tag(41, 58, 'ざっし', 34, 98)}${tag(155, 22, 'こおり')}${tag(286, 22, 'でんき')}${tag(46, 216, 'れいぞうこ', 33, 157, 11.5)}${tag(156, 54, 'うおがし')}`);

  add('fw-frigus', '320 244', 'えいごの リフリジレート（ひやす）は ラテンごから。リ（ふたたび）と フリゲラーレ（ひやす）。フリゲラーレは フリグス（さむさ）から', `
    ${bg(244, '#bcd6e4')}<path d="M0 170L44 96L84 150L126 82L186 164L232 104L320 178V244H0Z" fill="#94b8cd"/><path d="M44 96L58 115L48 122L40 114L31 118Z" fill="${WHITE}"/><path d="M0 192Q90 160 180 186T320 178V244H0Z" fill="#eaf4f8"/><path d="M0 218Q110 194 220 214T320 208V244H0Z" fill="#d3e6ef"/>
    ${[[14, 70], [150, 60], [306, 70], [300, 140], [20, 150], [96, 130], [168, 142], [286, 226]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${WHITE}"/>`).join('')}
    <rect x="34" y="14" width="252" height="36" rx="10" fill="#4f7fa8"/>${t(160, 38, 'リフリジレート（ひやす）', 17, '#fff', 'middle', 700)}
    ${ar(76, 54, 76, 75, '#c97f3e', 4.5)}${ar(222, 54, 222, 75, '#c97f3e', 4.5)}
    <rect x="22" y="78" width="108" height="44" rx="10" fill="${WHITE}"/>${t(76, 97, 'リ', 16, '', 'middle', 700)}${t(76, 114, 'ふたたび', 12)}<path d="M143 92v16M135 100h16" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>
    <rect x="156" y="78" width="132" height="44" rx="10" fill="${WHITE}"/>${t(222, 97, 'フリゲラーレ', 15, '', 'middle', 700)}${t(222, 114, 'ひやす', 12)}
    ${ar(222, 125, 222, 147, '#c97f3e', 4.5)}<rect x="156" y="150" width="132" height="46" rx="10" fill="#ffe08a"/>${t(222, 170, 'フリグス', 16, '', 'middle', 700)}${t(222, 188, 'さむさ', 13)}
    ${shadow(76, 226, 26, 4)}${person(76, 226, 2.100, { hair: '#5a4334', top: '#f6efe0', legs: false, mouth: 'M-2.400 -26.800l1.200 -1l1.200 1l1.200 -1l1.200 1', arm: arms('#f6efe0', [[-6, -21.5, -2, -17], [6, -21.5, 2, -16]]) })}${ov(76, 226, 2.100, `<path d="M-7 -14L-8 -3H8L7 -14Z" fill="#f6efe0"/><path d="M4 -24L-7.500 -11L-7.800 -7L7 -21Z" fill="#b8553f"/><path d="M-4 -12V-4M1 -12V-4" stroke="#d9cdb2" stroke-width="1"/><path d="M-4.500 -1.500h3.500M1 -1.500h3.500" stroke="#8a5a33" stroke-width="2.400" stroke-linecap="round"/><circle cx="-1.500" cy="-17" r="1.900" fill="#f3cfae"/><circle cx="2" cy="-16" r="1.900" fill="#f3cfae"/>`)}
    ${ln('M50 164q-5 5 0 10t0 10M102 164q5 5 0 10t0 10', COLD, 2.500)}${snow(306, 170, 7)}${snow(142, 172, 7)}${tag(222, 224, 'むかしの ラテンご')}`);

  add('fw-refrigerator', '320 236', 'リフリジレーターは「ひやす もの」。えいごで はじめて みえるのは 1611ねん。いまは たべものを ひやして おく へやや きかいの こと', `
    ${bg(236, '#d9c6a2')}<path d="M0 44H156V52H0zM18 0h8v190h-8zM128 0h8v190h-8z" fill="#7a5638"/><path d="M44 62h66v58H44z" fill="#7a5638"/><path d="M48 66h58v50H48z" fill="#cfe3ea"/><path d="M48 82l58 -16M48 102l58 -36M52 116l54 -34M82 116l24 -16M48 82l40 34M56 66l50 40M84 66l22 18M48 102l16 14" stroke="#8a7a60" stroke-width="1.500"/><path d="M0 186H156V236H0Z" fill="#8f6a4a"/><path d="M0 186H156V190H0Z" fill="#b18a63"/>
    <path d="M160 0H320V236H160Z" fill="#dfe8e2"/><path d="M160 186H320V236H160Z" fill="#cda679"/><path d="M160 183H320V187H160Z" fill="${WHITE}"/><path d="M155 0h6v236h-6z" fill="${WHITE}"/>
    ${shadow(42, 212, 26, 4)}${person(42, 212, 2.300, { hair: '#7a5638', top: '#5f3f52', bottom: '#5f3f52', arm: arms('#5f3f52', [[-6, -21.5, -9, -13], [6, -21.5, 12.5, -20]]) })}${ov(42, 212, 2.300, `<path d="M-6.500 -14Q-11 -8 -5.500 -6.500H-1L0 -11L1 -6.500H5.500Q11 -8 6.500 -14Z" fill="#7d566d"/><path d="M-4.500 -6.500h3.500l-.3 5h-2.900zM1 -6.500h3.500l-.3 5h-2.900z" fill="#efe6d2"/><path d="M0 -20V-13" stroke="#d9b04c" stroke-width="1.200" stroke-dasharray="1 1.500"/><path d="M-9 -22.500q1.500 -3 3 0q1.500 -3 3 0q1.500 -3 3 0q1.500 -3 3 0q1.500 -3 3 0q1.500 -3 3 0q0 3.500 -9 3.500t-9 -3.500z" fill="${WHITE}"/>`)}
    <path d="M84 172h62v7H84z" fill="#b18a63"/><path d="M90 179h6v32h-6zM134 179h6v32h-6z" fill="#6a4a34"/><path d="M86 160q14 -8 28 0v12q-14 -7 -28 0zM114 160q14 -8 28 0v12q-14 -7 -28 0z" fill="#f6edd3"/><path d="M90 162q10 -5 20 0M118 162q10 -5 20 0M90 166q10 -5 20 0M118 166q10 -5 20 0" stroke="#a8946a" stroke-width="1.500" fill="none"/><path d="M114 160v12" stroke="#c9b27e" stroke-width="2"/>
    ${shadow(240, 212, 48, 5)}<rect x="200" y="62" width="72" height="148" rx="6" fill="#f4f5f0"/><path d="M265 62h1q6 0 6 6v136q0 6 -6 6h-1z" fill="#d6d9d3"/>${cav(208, 70, 56, 82)}${shelf(208, 98, 56)}${shelf(208, 126, 56)}${milk(213, 97)}${butter(232, 97, 24)}${veg(222, 125)}<path d="M216 150h42v-8h-42z" fill="${WHITE}"/><path d="M220 142q17 -14 34 0z" fill="#e09d62"/><path d="M200 158h72" stroke="#aab2b0" stroke-width="2"/><path d="M210 168v24" stroke="#87969c" stroke-width="4" stroke-linecap="round"/><path d="M272 62l28 -9v98l-28 7z" fill="#e4e8e3"/><path d="M277 68l18 -5v80l-18 5z" fill="#cfe3ea"/>${snow(184, 100, 7)}${snow(184, 146, 6)}
    <rect x="64" y="8" width="192" height="32" rx="16" fill="#ffe08a"/>${t(160, 30, 'ひやす ＋ もの', 18, '', 'middle', 700)}
    ${tag(110, 136, '1611ねん', null, null, 11.5)}${tag(78, 222, 'えいごで はじめて')}${tag(240, 222, 'いまは れいぞうこ')}`);
})();
