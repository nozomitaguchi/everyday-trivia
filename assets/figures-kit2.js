// 2026-12 の追加記事（からだ・いきもの・たべもの など28本）で共通に使う部品。
// これより後ろで読みこむ figures-*.js が window.AHA_KIT2 を使う（index.html の順番に注意）。
(() => {
  const C = { skin: '#f3d9c2', skinD: '#e2bfa0', hair: '#4a3b30', shirt: '#6a98bd', shirt2: '#2e8a63', pants: '#5b4636', red: '#c9634e', yellow: '#e5b844', blue: '#6a98bd', green: '#2e8a63', orange: '#e09d62', pink: '#e3aab2', purple: '#8f83bf', brown: '#b0835a', pale: '#f0e2b0', water: '#8fb8d0', waterL: '#cde2e8', gray: '#9aa5a9', grayL: '#eef1f2', night: '#2f3d55' };
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const cap = (s, y = 192) => T(160, y, s, 'tx');
  const sub = (s, y = 192) => T(160, y, s, 'tx-s');
  const box = (x, y, w, h, fill = C.grayL, r = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" style="fill:${fill}"/>`;
  // こどもの かお（まえむき）。o.mouth: smile|flat|open|o, o.hair: 'pony'|'short', o.eyes: 'open'|'closed'|'spin'
  const face = (x, y, s = 1, o = {}) => {
    const eyes = o.eyes === 'closed' ? `<path d="M-11 -2q4 3 8 0M3 -2q4 3 8 0" class="ln thin" style="fill:none"/>`
      : o.eyes === 'spin' ? `<path d="M-7 -2m-4 0a4 4 0 1 1 4 4a2.5 2.5 0 1 1 -2 -3M7 -2m-4 0a4 4 0 1 1 4 4a2.5 2.5 0 1 1 -2 -3" class="ln thin" style="fill:none"/>`
      : `<circle cx="-7" cy="-2" r="2.2" class="coal"/><circle cx="7" cy="-2" r="2.2" class="coal"/>`;
    const m = { smile: '<path d="M-6 8q6 5 12 0" class="ln thin" style="fill:none"/>', flat: '<path d="M-5 9h10" class="ln thin"/>', open: '<ellipse cx="0" cy="9" rx="5" ry="4" style="fill:#c9634e"/>', o: '<circle cx="0" cy="9" r="3.5" style="fill:#c9634e"/>', sour: '<path d="M-6 10q3 -4 6 0q3 4 6 0" class="ln thin" style="fill:none"/>' }[o.mouth || 'smile'];
    const pony = o.hair === 'pony' ? `<path d="M18 -12q16 4 12 24q-4 -10 -12 -14z" style="fill:${C.hair}"/>` : '';
    return `<g transform="translate(${x} ${y}) scale(${s})">${pony}<circle r="20" style="fill:${o.skin || C.skin}"/><path d="M-20 -2Q-20 -22 0 -22Q20 -22 20 -2Q8 -14 -20 -2Z" style="fill:${C.hair}"/>${eyes}${m}${o.blush ? '<circle cx="-12" cy="5" r="3" style="fill:#e3aab2"/><circle cx="12" cy="5" r="3" style="fill:#e3aab2"/>' : ''}</g>`;
  };
  // こども（たちすがた、まえむき）
  const kid = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-16" y="18" width="32" height="40" rx="12" style="fill:${o.shirt || C.shirt}"/>
      <rect x="-14" y="54" width="11" height="24" rx="4" style="fill:${C.pants}"/><rect x="3" y="54" width="11" height="24" rx="4" style="fill:${C.pants}"/>
      ${o.arms === 'up' ? `<path d="M-16 24L-28 2M16 24L28 2" style="stroke:${C.skin};stroke-width:6;stroke-linecap:round"/>` : `<path d="M-16 24L-24 48M16 24L24 48" style="stroke:${C.skin};stroke-width:6;stroke-linecap:round"/>`}
      ${face(0, 0, 1, o)}</g>`;
  // おとな（たちすがた）
  const adult = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-20" y="22" width="40" height="56" rx="14" style="fill:${o.shirt || C.green}"/>
      <rect x="-17" y="74" width="14" height="34" rx="5" style="fill:${C.pants}"/><rect x="3" y="74" width="14" height="34" rx="5" style="fill:${C.pants}"/>
      <path d="M-20 30L-28 62M20 30L28 62" style="stroke:${C.skin};stroke-width:7;stroke-linecap:round"/>
      ${face(0, 0, 1.1, o)}</g>`;
  const drop = (x, y, s = 1, col = C.water) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10Q8 0 6 5A6 6 0 0 1 -6 5Q-8 0 0 -10Z" style="fill:${col}"/>`;
  const star = (x, y, r = 8, col = C.yellow) => `<path d="M${x} ${y - r}L${x + r * 0.3} ${y - r * 0.3}L${x + r} ${y - r * 0.2}L${x + r * 0.45} ${y + r * 0.25}L${x + r * 0.6} ${y + r}L${x} ${y + r * 0.55}L${x - r * 0.6} ${y + r}L${x - r * 0.45} ${y + r * 0.25}L${x - r} ${y - r * 0.2}L${x - r * 0.3} ${y - r * 0.3}Z" style="fill:${col}"/>`;
  const dot = (x, y, r = 4, col = C.brown) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col}"/>`;
  const bug = (x, y, s = 1, col = C.orange) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="8" ry="6" style="fill:${col}"/><circle cx="-3" cy="-1" r="1.2" class="coal"/><circle cx="3" cy="-1" r="1.2" class="coal"/></g>`;
  const ng = (x, y, r = 14) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke:${C.red};stroke-width:3.5;stroke-linecap:round"/>`;
  const ok = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${C.green};stroke-width:3.5"/>`;
  const sun = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.yellow}"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return `<path d="M${x + (r + 4) * c} ${y + (r + 4) * s}l${7 * c} ${7 * s}" style="stroke:${C.yellow};stroke-width:3;stroke-linecap:round"/>`; }).join('');
  const moon = (x, y, r = 14) => `<path d="M${x} ${y - r}a${r} ${r} 0 1 0 ${r * 0.7} ${r * 1.7}a${r * 0.8} ${r * 0.8} 0 1 1 ${-r * 0.7} ${-r * 1.7}Z" style="fill:${C.pale}"/>`;
  const clock = (x, y, r = 20, h = 0, m = 0) => { const ha = (h % 12 + m / 60) * 30 - 90, ma = m * 6 - 90, rad = a => a * Math.PI / 180;
    return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M${x} ${y}l${r * 0.5 * Math.cos(rad(ha))} ${r * 0.5 * Math.sin(rad(ha))}M${x} ${y}l${r * 0.8 * Math.cos(rad(ma))} ${r * 0.8 * Math.sin(rad(ma))}" style="stroke:#5b4636;stroke-width:2.5;stroke-linecap:round"/>`; };
  // ラベルつきの まる（くらべる ときに）
  const chip = (x, y, label, fill = C.grayL, r = 26, cls = 'tx-s') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${fill}"/>${T(x, y + 5, label, cls)}`;
  // よこ ぼうグラフ 1ほん
  const bar = (x, y, w, h, fill, label, val) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${fill}"/>${label ? T(x - 6, y + h / 2 + 4, label, 'tx-s', 'end') : ''}${val ? T(x + w + 6, y + h / 2 + 4, val, 'tx-s', 'start') : ''}`;
  // ふきだし
  const say = (x, y, w, h, s, tx, ty) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${tx !== undefined ? `<path d="M${x + w / 2 - 8} ${y + h}L${tx} ${ty}L${x + w / 2 + 8} ${y + h}" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><path d="M${x + w / 2 - 7} ${y + h - 1}H${x + w / 2 + 7}" style="stroke:#ffffff;stroke-width:3"/>` : ''}${T(x + w / 2, y + h / 2 + 5, s, 'tx-s')}`;
  // かがみ
  const mirror = (x, y, w = 120, h = 140) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" style="fill:#e6eef0;stroke:${C.gray};stroke-width:3"/>`;
  // やじるしの ながれ（ラベルの ならび）
  const flow = (items, y = 90, x0 = 50, dx = 110, r = 30, fills = []) => items.map((s, i) => `${chip(x0 + i * dx, y, s, fills[i] || C.grayL, r)}${i ? A(`M${x0 + (i - 1) * dx + r + 4} ${y}H${x0 + i * dx - r - 6}`) : ''}`).join('');
  window.AHA_KIT2 = { C, T, A, L, cap, sub, box, face, kid, adult, drop, star, dot, bug, ng, ok, sun, moon, clock, chip, bar, say, mirror, flow };
})();
