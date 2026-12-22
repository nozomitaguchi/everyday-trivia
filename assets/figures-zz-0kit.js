// 場面の図（scene）の部品。figures-zz-*.js だけが使う。
// 画風：黒い輪郭線は使わず、面の濃淡で立体にする。背景を端まで敷く。名札は白い角丸＋先が点の引き出し線。
// 字と名札は <g class="lb">（中に g を入れない）で囲む。表紙ではこのグループが消える。
(() => {
  const INK = '#3a3833', WHITE = '#fffdf8';
  const len = s => [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : 1), 0);
  // 字だけ
  const T = (x, y, s, size = 13, fill = '', a = 'middle', w = '') => `<text class="tx" x="${x}" y="${y}" text-anchor="${a}" style="font-size:${size}px;letter-spacing:0${fill ? `;fill:${fill}` : ''}${w ? `;font-weight:${w}` : ''}">${s}</text>`;
  // 名札。(cx, cy) が中心。線を引く先があれば (tx, ty)
  const tag = (cx, cy, s, tx, ty, size = 12, c = INK) => {
    const w = len(s) * size + 15, line = tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${c}" stroke="${WHITE}" stroke-width="1.2"/>`;
    return `<g class="lb">${line}<rect x="${(cx - w / 2).toFixed(1)}" y="${cy - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${WHITE}"/>${T(cx, cy + size * 0.36, s, size)}</g>`;
  };
  // 番号の丸
  const num = (x, y, n) => `<g class="lb"><circle cx="${x}" cy="${y}" r="10" fill="#4f7fa8"/>${T(x, y + 4.6, n, 13, '#fff', 'middle', 700)}</g>`;
  // 太い矢印。(x, y) が先、rot=0 で上むき
  const arrow = (x, y, rot, l, c = '#e09d62', w = 7) => `<path transform="translate(${x} ${y}) rotate(${rot})" fill="${c}" d="M0 0L${w} ${(w * 1.15).toFixed(1)}H${(w * 0.42).toFixed(1)}V${l}Q0 ${(l + w * 0.4).toFixed(1)} ${(-w * 0.42).toFixed(1)} ${l}V${(w * 1.15).toFixed(1)}H${-w}Z"/>`;
  const next = (x, y, c = '#c97f3e') => `<path d="M${x} ${y - 7}L${x + 7} ${y}L${x} ${y + 7}Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
  const bg = (h, c, w = 320) => `<rect width="${w}" height="${h}" fill="${c}"/>`;
  // 部屋：壁・巾木・床
  const room = (h, y, wall = '#f3e6d6', floor = '#d8bd97') => `${bg(h, wall)}<rect y="${y}" width="320" height="${h - y}" fill="${floor}"/><rect y="${y - 4}" width="320" height="5" fill="${WHITE}"/>`;
  const shadow = (x, y, rx, ry = rx * 0.14, o = 0.14) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry.toFixed(1)}" fill="#2a2924" opacity="${o}"/>`;
  const cloud = (x, y, s = 1, c = WHITE) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-24 9C-32 9 -32 -1 -24 -2C-24 -11 -12 -14 -7 -8C-2 -18 14 -15 14 -4C24 -6 28 9 18 9Z" fill="${c}"/>`;
  const sun = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r * 1.5}" fill="#f2cf6b" opacity=".3"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f2cf6b"/>`;
  const tree = (x, y, s = 1, c = '#5f9f7f') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2.500 0L-1.500 -16H1.500L2.500 0Z" fill="#8a6449"/><circle cx="0" cy="-26" r="14" fill="${c}"/><circle cx="-4" cy="-30" r="7" fill="${WHITE}" opacity=".15"/></g>`;
  const plant = (x, y) => `<path d="M${x} ${y - 9}c-9 -5 -9 -13 -7 -15c5 3 7 8 7 15c0 -8 3 -14 8 -14c2 5 -1 11 -8 14z" fill="#5f9f7f"/><path d="M${x - 6} ${y - 10}h12l-1.500 10h-9z" fill="#b0835a"/>`;
  const drop = (x, y, r = 3.5, rot = 0, c = '#6a98bd') => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${r / 3.5})" d="M0 -5C3 -1 3.500 1 3.500 2.500A3.500 3.500 0 0 1 -3.500 2.500C-3.500 1 -3 -1 0 -5Z" fill="${c}"/>`;
  // 正面をむいた人。(x, y) は足もと、高さ約 40*s。sit は腰から下をかかない
  const person = (x, y, s, o = {}) => {
    const { skin = '#f3cfae', hair = '#5a4334', top = '#c9634e', bottom = '#4f6f8c', long = false, arm = '', legs = true, mouth = 'M-1.800 -27.600Q0 -26 1.800 -27.600' } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${legs ? `<path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/>` : ''}${long ? `<path d="M-8.600 -32C-9.600 -26 -9.400 -21 -8 -19H8C9.400 -21 9.600 -26 8.600 -32Z" fill="${hair}"/>` : ''}${arm || `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L8.600 -13.500" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${skin}"/><circle cx="8.900" cy="-12.200" r="1.800" fill="${skin}"/>`}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.700 -30.500C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.700 -30.500C7.600 -34 5 -35.400 1.500 -35.200C-2 -35 -6.600 -34.500 -8.700 -30.500Z" fill="${hair}"/><circle cx="-3" cy="-30.400" r="1" fill="${INK}"/><circle cx="3" cy="-30.400" r="1" fill="${INK}"/><circle cx="-5.200" cy="-28" r="1.500" fill="#e3aab2"/><circle cx="5.200" cy="-28" r="1.500" fill="#e3aab2"/><path d="${mouth}" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g>`;
  };
  // 図を登録する。行の頭の空白はけずる（ページを軽くするため）
  const add = (name, box, alt, svg, more = {}) => {
    const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
    F[name] = { alt, box: `0 0 ${box}`, svg: svg.replace(/>\s+</g, '><').replace(/<[^>]*>/g, t => t.replace(/(\.\d*?[1-9])0+(?=\D)|\.0+(?=\D)/g, '$1')).trim(), scene: true, ...more };
  };
  window.AHA_SCENE = { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add };
})();
