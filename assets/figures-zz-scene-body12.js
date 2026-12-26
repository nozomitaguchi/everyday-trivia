// 場面の図：かさぶたの れきし（sc-h）と ことば（sc-w）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#dfae88', PUR = '#8d7cc4';
  const g = (x, y, s, b, r = 0) => `<g transform="translate(${x} ${y}) scale(${s})${r ? ` rotate(${r})` : ''}">${b}</g>`;
  const B = (x, y, s, z = 13, c = '', a = 'middle') => T(x, y, s, z, c, a, 700);
  // かさぶた（まんなかが x, y）
  const scab = (x, y, s) => g(x, y, s, `<g transform="translate(-160 -94)"><path d="M98 94C104 84 116 86 124 80C136 74 146 80 158 75C172 72 182 80 194 80C204 84 216 84 222 94C212 100 204 104 196 110C184 120 172 121 160 121C146 121 134 119 124 110C116 102 106 100 98 94Z" fill="#8f4c38"/><path d="M98 94C104 84 116 86 124 80C136 74 146 80 158 75C172 72 182 80 194 80C204 84 216 84 222 94C206 90 190 92 176 88C160 84 140 92 126 90C114 90 106 92 98 94Z" fill="#b56a50"/><path d="M140 84L146 94L141 104M174 84L170 96L178 106M122 92L128 100M198 88L194 98" stroke="#6f3829" stroke-width="2.200" fill="none" stroke-linecap="round"/></g>`);
  // うえから みた ちいさな かさぶた
  const scabT = (x, y, s) => g(x, y, s, '<path d="M-13 -1C-14 -8 -7 -10 -1 -9C5 -11 14 -8 13 0C14 7 7 10 0 9C-7 11 -14 7 -13 -1Z" fill="#8f4c38"/><path d="M-13 -1C-14 -8 -7 -10 -1 -9C5 -11 13 -8 12 -2C6 3 -6 5 -13 -1Z" fill="#a8604a"/><path d="M-7 -4Q-3 -6 1 -5M4 1L8 -1M-5 4L0 2" stroke="#c98a70" stroke-width="2" fill="none" stroke-linecap="round"/>');
  // ひふの だんめん。cx に あさい きず
  const cut = (x, y, w, h, cx, r = 40) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eebd96"/><rect x="${x}" y="${y}" width="${w}" height="15" fill="#f9ddc4"/><path d="M${x} ${y + 15}H${x + w}" stroke="#dca07c" stroke-width="3"/><rect x="${x}" y="${y + h - 14}" width="${w}" height="14" fill="#f0dfa6"/><path d="M${cx - r} ${y - 1}C${cx - r + 8} ${y + 20} ${cx - r * 0.4} ${y + 28} ${cx} ${y + 28}S${cx + r - 8} ${y + 20} ${cx + r} ${y - 1}Z" fill="#f6b8b0"/>`;
  const cells = p => `<path d="${p.map(([x, y]) => `M${x - 6} ${y}a6 5 0 1 0 12 0a6 5 0 1 0 -12 0`).join('')}" fill="#fde6da" stroke="#e58f86" stroke-width="1.500"/><path d="${p.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="#d9786a" stroke-width="3.600" stroke-linecap="round"/>`;
  const plt = (x, y, s = 1, r = 0) => g(x, y, s, `<path d="M-9 -3L-6 -4L-5 -9L0 -6L5 -9L6 -3L10 0L6 4L6 9L0 7L-5 9L-6 4L-10 2Z" fill="${PUR}"/><circle cx="-1" cy="-1" r="3" fill="#c5b9e6"/>`, r);
  const rbc = (x, y, r = 0) => g(x, y, 1, '<ellipse rx="9" ry="6" fill="#d9574a"/><ellipse rx="4.500" ry="2.500" fill="#b23c35"/>', r);
  const gauze = (x, y, s, r = 0) => g(x, y, s, '<rect x="-34" y="-11" width="68" height="25" rx="12" fill="#7a5a40" opacity=".2"/><rect x="-34" y="-12.500" width="68" height="25" rx="12" fill="#eab98c"/><path d="M-34 1Q0 8 34 1A12 12 0 0 1 22 12.500H-22A12 12 0 0 1 -34 1Z" fill="#d79f6d"/><rect x="-12" y="-10" width="24" height="20" rx="2" fill="#fffdf8"/><path d="M-7 -10V10M-1 -10V10M5 -10V10M-12 -4H12M-12 3H12" stroke="#d9d4c6" stroke-width="1"/><path d="M-26 -4h.1M-20 -4h.1M-26 4h.1M-20 4h.1M20 -4h.1M26 -4h.1M20 4h.1M26 4h.1" stroke="#b97f50" stroke-width="2.400" stroke-linecap="round"/>', r);
  const pad = (x, y, s, r = 0) => g(x, y, s, '<rect x="-32" y="-14" width="66" height="32" rx="15" fill="#7a5a40" opacity=".2"/><rect x="-33" y="-16" width="66" height="32" rx="15" fill="#eed3a4"/><path d="M-33 2Q0 12 33 1Q32 16 18 16H-18Q-32 16 -33 2Z" fill="#d6b27c"/><ellipse rx="17" ry="9" fill="#fbf4e2"/><path d="M-10 -3Q-5 -6 1 -6" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/>', r);
  // むねから うえの ひと。(x, y) は むねの した。あたまは y-58
  const HAIR = {
    short: c => `<path d="M-19.500 -57C-22 -74 -12 -81 0 -81S22 -74 19.500 -57C17 -65 11 -68 3 -67.500C-5 -67 -14 -66 -19.500 -57Z" fill="${c}"/>`,
    wig: () => `<path d="M-19 -56C-24 -76 -11 -83 0 -83S24 -76 19 -56C17 -66 10 -70 0 -70S-17 -66 -19 -56Z" fill="#eeeae0"/><path d="M-21 -61h.1M-22 -52h.1M21 -61h.1M22 -52h.1" stroke="#eeeae0" stroke-width="10" stroke-linecap="round"/><path d="M-24 -56h6M18 -56h6M-10 -76Q0 -80 10 -76" stroke="#cbc4b4" stroke-width="1.600" stroke-linecap="round" fill="none"/>`,
    side: c => `<path d="M-19 -50C-23 -74 -12 -81 0 -81S23 -74 19 -50L15 -53C16 -64 12 -69 4 -69C-4 -69 -11 -73 -14 -65L-15 -53Z" fill="${c}"/>`,
    bald: c => `<path d="M-18.500 -52C-23 -60 -21 -68 -16 -70L-16.500 -56ZM18.500 -52C23 -60 21 -68 16 -70L16.500 -56Z" fill="${c}"/><path d="M-9 -72Q-4 -75 2 -75" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5" fill="none"/>`
  };
  const bust = (x, y, s, o = {}) => {
    const { coat = '#4f6f8c', dark = '#3d5870', hair = '#5a4334', style = 'short', neck = '', stache = '', specs = 0 } = o;
    return g(x, y, s, `<path d="M-31 0C-32 -24 -24 -33 -9 -37H9C24 -33 32 -24 31 0Z" fill="${coat}"/><path d="M31 0C32 -24 24 -33 9 -37C18 -26 18 -10 16 0Z" fill="${dark}"/><path d="M-9 -37L0 -13L9 -37Z" fill="${WHITE}"/>${neck}<path d="M-6 -45H6V-37Q0 -31 -6 -37Z" fill="${SD}"/><circle cy="-58" r="19" fill="${SK}"/>${HAIR[style](hair)}<circle cx="-7" cy="-57" r="2.200" fill="${INK}"/><circle cx="7" cy="-57" r="2.200" fill="${INK}"/><circle cx="-12" cy="-51" r="3.200" fill="#e3aab2"/><circle cx="12" cy="-51" r="3.200" fill="#e3aab2"/>${specs ? '<circle cx="-7" cy="-57" r="5.500" fill="none" stroke="#6b5a4c" stroke-width="1.500"/><circle cx="7" cy="-57" r="5.500" fill="none" stroke="#6b5a4c" stroke-width="1.500"/><path d="M-1.500 -57h3" stroke="#6b5a4c" stroke-width="1.500"/>' : ''}${stache ? `<path d="M0 -51.500C-3 -54 -9 -52 -10 -47C-6 -48 -3 -48 0 -49.500C3 -48 6 -48 10 -47C9 -52 3 -54 0 -51.500Z" fill="${stache}"/>` : '<path d="M-4 -49Q0 -45.500 4 -49" stroke="#3a3833" stroke-width="1.800" fill="none" stroke-linecap="round"/>'}`);
  };
  const arm = (d, c, x, y, w = 13) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="6.500" fill="${SK}"/>`;
  const CRAVAT = `<path d="M-7 -37Q0 -33 7 -37L9 -22Q0 -15 -9 -22Z" fill="${WHITE}"/><path d="M-3 -33L-4 -21M3 -33L4 -21" stroke="#d9d4c6" stroke-width="1.500"/>`;
  const TIE = c => `<path d="M-3 -34H3L4 -18L0 -13L-4 -18Z" fill="${c}"/>`;
  const LAB = { coat: '#f4f1e8', dark: '#d9d6cc' };
  const HEW = { coat: '#7a5a78', dark: '#5f4560', style: 'wig', neck: CRAVAT }, BUC = { coat: '#4d6a5c', dark: '#3a5246', style: 'side', hair: '#8a6449', neck: CRAVAT }, BIZ = { coat: '#5c5f73', dark: '#46495b', hair: '#4a3a30', stache: '#4a3a30', neck: TIE('#a04635') }, MOR = { ...LAB, hair: '#6b4a35', specs: 1, neck: TIE('#4f6f8c') };
  const pig = (x, y, s, patch = '') => g(x, y, s, `<path d="M-42 -34q-10 -2 -7 -9t8 0" stroke="#d98c8a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-28 -14V0M-14 -12V0M14 -12V0M27 -14V0" stroke="#dd9290" stroke-width="9"/><path d="M-32 -2.500h8.500M-18 -2.500h8.500M10 -2.500h8.500M23 -2.500h8.500" stroke="#8a5a58" stroke-width="5"/><ellipse cx="-4" cy="-29" rx="39" ry="21" fill="#f0b0ac"/><path d="M-42 -25C-36 -8 26 -4 35 -26C30 -14 -18 -16 -42 -25Z" fill="#dd9290"/><circle cx="35" cy="-37" r="17" fill="#f4bbb6"/><path d="M22 -47L20 -61L34 -53ZM40 -53L50 -60L49 -45Z" fill="#dd9290"/><ellipse cx="49" cy="-33" rx="6.500" ry="7.500" fill="#dd9290"/><path d="M48 -34h.1M52 -34h.1" stroke="#9c5552" stroke-width="2.600" stroke-linecap="round"/><circle cx="38" cy="-41" r="2.200" fill="${INK}"/>${patch}`);
  const film = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#a9d8ec" opacity=".85"/><path d="M${x + 3} ${y + h - 3}L${x + w * 0.5} ${y + 3}" stroke="#fff" stroke-width="2" opacity=".9" stroke-linecap="round"/>`;
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="9.500" fill="#2e8a63"/><circle cx="${x}" cy="${y}" r="4.300" fill="none" stroke="#fff" stroke-width="2.300"/>`;
  const ng = (x, y) => `<circle cx="${x}" cy="${y}" r="9.500" fill="#c9634e"/><path d="M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`;
  const wood = (y, h, c = '#b98a5e', l = '#d0a477') => `<rect y="${y}" width="320" height="${h}" fill="${c}"/><rect y="${y}" width="320" height="6" fill="${l}"/>`;

  // ---------- ちの しくみの リレー ----------
  {
    const row = (i, y, n, a, who, icon) => { const t = i * 52; return `<rect y="${t}" width="320" height="52" fill="${['#ecd3b4', '#e4c5a0', '#ddb98f', '#cfd9cf', '#c4d8e0'][i]}"/><clipPath id="sc-h-relay-${i}"><path d="M52 ${t}H120V${t + 52}H52Z"/></clipPath><g clip-path="url(#sc-h-relay-${i})">${who.map(([dx, o]) => bust(90 + dx, t + 52, 0.57, o)).join('')}</g><path d="M0 ${t + 52}H320" stroke="${WHITE}" stroke-width="2.500"/><circle cx="300" cy="${t + 20}" r="14" fill="${WHITE}"/>${g(300, t + 20, 1, icon)}${B(31, t + 32, y, 16)}${B(122, t + 21, n, 13, '', 'start')}${T(122, t + 41, a, 11.5, '', 'start')}`; };
    add('sc-h-relay', '320 260', 'ちがかたまるしくみをすこしずつあきらかにしたひとたち。1771ヒューソン、1835ブキャナン、1882ビッツォツェロ、1905モラヴィッツ、1964いんしのリレー', `
      ${row(0, 1771, 'ヒューソン', 'かたまる もとの たんぱく', [[0, HEW]], '<path d="M-7 -7L7 6M-8 1L4 8M-3 -9L8 -1M-7 7L6 -7" stroke="#d3a02c" stroke-width="2.400" stroke-linecap="round"/>')}
      ${row(1, 1835, 'ブキャナン', 'かたまりを はじめる せいぶん', [[0, BUC]], '<circle r="4.500" fill="#e5b844"/><path d="M0 -7V-10M0 7V10M-7 0H-10M7 0H10M5 -5L7 -7M-5 5L-7 7M5 5L7 7M-5 -5L-7 -7" stroke="#c97f3e" stroke-width="2.200" stroke-linecap="round"/>')}
      ${row(2, 1882, 'ビッツォツェロ', 'けっしょうばん', [[0, BIZ]], plt(0, 0, 0.95))}
      ${row(3, 1905, 'モラヴィッツ', '4つの いんし', [[0, MOR]], '<path d="M-5 -5h.1" stroke="#e5b844" stroke-width="8.500" stroke-linecap="round"/><path d="M5 -5h.1" stroke="#e09d62" stroke-width="8.500" stroke-linecap="round"/><path d="M-5 5h.1" stroke="#e08a94" stroke-width="8.500" stroke-linecap="round"/><path d="M5 5h.1" stroke="#6a98bd" stroke-width="8.500" stroke-linecap="round"/>')}
      ${row(4, 1964, '2つの チームが', 'いんしの リレー', [[-17, { ...LAB, hair: '#7d6f60', neck: TIE('#c9634e') }], [11, { ...LAB, hair: '#4a3a30', specs: 1, neck: TIE('#5f9f7f') }]], '<path d="M-5 -6h.1" stroke="#e5b844" stroke-width="6.500" stroke-linecap="round"/><path d="M1.500 -1h.1" stroke="#e09d62" stroke-width="6.500" stroke-linecap="round"/><path d="M7 5h.1" stroke="#6a98bd" stroke-width="6.500" stroke-linecap="round"/><path d="M-8 0Q-6 6 0 8" stroke="#8a6449" stroke-width="2" fill="none" stroke-linecap="round"/>')}`);
  }

  // ---------- 1771 ヒューソン ----------
  add('sc-h-hewson', '320 220', '1771ねん、イギリスのヒューソンは、かたまるリンパのせいしつをしらべ、のちにフィブリノーゲンとよばれるたんぱくしつをはじめてしるした', `
    ${bg(220, '#cdbfa6')}<path d="M0 0H320V8H0ZM0 120H320V124H0Z" fill="#b5a486"/><rect x="14" y="44" width="50" height="72" fill="#8a6449"/><rect x="19" y="49" width="40" height="62" fill="#bcd7e2"/><path d="M39 49V111M19 80H59" stroke="#8a6449" stroke-width="3"/>
    ${bust(112, 178, 1.25, HEW)}${wood(172, 48, '#8a6040', '#a97b54')}
    ${arm('M142 152Q160 160 172 146', '#6b4e69', 178, 141, 15)}
    <path d="M22 188L62 182L78 200L34 207Z" fill="#f7eed8"/><path d="M34 190L60 186M38 196L66 191M42 201L64 198" stroke="#a08c70" stroke-width="1.400"/><path d="M66 192L84 158Q78 160 72 172Z" fill="${WHITE}"/>
    ${shadow(226, 197, 44, 6, .25)}<path d="M188 74H264V182Q264 196 250 196H202Q188 196 188 182Z" fill="#e8f2f3" opacity=".8"/><path d="M193 104H259V146H193Z" fill="#f0cf72"/><path d="M193 146H259V180Q259 191 249 191H203Q193 191 193 180Z" fill="#b8433c"/><path d="M193 146H259V152H193Z" fill="#d06a58"/><path d="M193 104H259V109H193Z" fill="#f9e6a8"/>
    <path d="M196 116L222 141L254 114M194 132L214 112L238 142L257 126M203 143L232 111L256 140M196 124H256M198 137H254" stroke="#c4902a" stroke-width="2.200" fill="none" stroke-linejoin="round"/>
    <path d="M196 84V178" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/><rect x="184" y="68" width="84" height="8" rx="4" fill="#c5d8dc"/>
    ${shadow(294, 192, 16, 3, .25)}<path d="M282 190H306L302 184H286Z" fill="#c9a03c"/><rect x="290" y="146" width="8" height="40" fill="#f7eed8"/><path d="M294 146C287 140 291 133 294 128C297 133 301 140 294 146Z" fill="#f2b84a"/>
    ${tag(160, 22, '1771ねん ヒューソン', null, null, 14)}${tag(264, 54, 'かたまる リンパ', 244, 119, 12)}`);

  // ---------- 1835 ブキャナン ----------
  {
    const ar = [0, 60, 120, 180, 240, 300].map(r => `<path transform="translate(215 108) rotate(${r})" d="M0 -20V-33M-5 -29L0 -35L5 -29" stroke="#f4d98a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    add('sc-h-buchanan', '320 220', '1835ねん、グラスゴーだいがくのブキャナンは、ちのなかにかたまりをはじめさせるとくべつなせいぶんがあるとかんがえた', `
      ${bg(220, '#d9cbb0')}<rect y="184" width="320" height="36" fill="#a97b54"/><rect y="180" width="320" height="5" fill="#8a6040"/>
      <rect x="118" y="40" width="194" height="142" rx="4" fill="#9a6f49"/><rect x="125" y="47" width="180" height="128" fill="#3f5a50"/><path d="M125 47H305L125 110Z" fill="#fff" opacity=".05"/>
      <circle cx="215" cy="108" r="51" fill="#a84a42"/><circle cx="215" cy="108" r="51" fill="none" stroke="#e7b3a8" stroke-width="2.500"/>
      ${[[184, 82], [247, 80], [178, 122], [253, 124], [190, 140], [236, 143]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.500" fill="#d9857a"/>`).join('')}
      ${ar}<circle cx="215" cy="108" r="13" fill="#f0c64e"/><circle cx="211" cy="104" r="4.500" fill="#fae9b0"/>
      ${bust(58, 184, 1.25, BUC)}<path d="M108 140L166 116" stroke="#e6cfa0" stroke-width="3.500" stroke-linecap="round"/>${arm('M86 160Q98 158 104 146', '#3a5246', 108, 140, 15)}
      <rect x="10" y="184" width="98" height="36" fill="#8a6040"/><rect x="4" y="178" width="110" height="9" rx="2" fill="#b98a5e"/>
      ${tag(160, 21, '1835ねん ブキャナン', null, null, 14)}${tag(228, 201, 'はじめる せいぶん', 217, 116, 12.5)}`);
  }

  // ---------- 1882 ビッツォツェロ ----------
  {
    const cx = 230, cy = 118;
    add('sc-h-bizzozero', '320 226', '1882ねん、イタリアのビッツォツェロはけっしょうばんをみつけ、きずついたちくだにさいしょにくっつくちのせいぶんだとしめした', `
      ${bg(226, '#cfd8cc')}<rect x="8" y="50" width="52" height="66" fill="#a98a63"/><rect x="13" y="55" width="42" height="56" fill="#bfe0ea"/><path d="M34 55V111M13 83H55" stroke="#a98a63" stroke-width="3"/>
      ${bust(58, 190, 1.2, BIZ)}${wood(184, 42)}
      <g transform="translate(0 10)"><path d="M132 120L160 86L160 146Z" fill="#fffdf8" opacity=".6"/>
      ${shadow(118, 195, 30, 4, .25)}<path d="M92 194V188Q92 184 98 184H140V194Z" fill="#4a5359"/><path d="M130 186C148 174 146 146 128 138L124 146C134 152 134 168 122 178Z" fill="#6c7880"/><rect x="94" y="164" width="38" height="5" rx="1.500" fill="#4a5359"/><path d="M96 162h28" stroke="#bfe0ea" stroke-width="3"/><g transform="rotate(-10 112 134)"><rect x="106" y="102" width="13" height="46" rx="2" fill="#d3aa4c"/><rect x="106" y="102" width="4.500" height="46" fill="#efd58e"/><rect x="104" y="96" width="17" height="8" rx="2" fill="#4a5359"/><rect x="109" y="148" width="7" height="10" fill="#4a5359"/></g>
      <clipPath id="sc-h-bizzozero-c"><circle cx="${cx}" cy="${cy}" r="68"/></clipPath><circle cx="${cx + 2}" cy="${cy + 4}" r="73" fill="#2a2924" opacity=".18"/><circle cx="${cx}" cy="${cy}" r="73" fill="#4a5359"/>
      <g clip-path="url(#sc-h-bizzozero-c)"><rect x="160" y="50" width="140" height="140" fill="#eebd96"/><rect x="160" y="94" width="140" height="62" fill="#f6cfc8"/><path d="M160 90H208L212 98H160ZM252 90H300V98H248ZM160 152H300V160H160Z" fill="#d9675c"/><path d="M208 90L200 50H260L252 90L248 98H212Z" fill="#fbf0e6"/>
        ${rbc(178, 116, 10)}${rbc(190, 138, -12)}${rbc(224, 142, 14)}${rbc(262, 138, -8)}${rbc(284, 118, 20)}</g>
      ${plt(214, 97, 1)}${plt(229, 93, 1, 40)}${plt(245, 97, 1, 80)}${plt(222, 108, .9, 20)}${plt(238, 108, .9, 60)}${plt(256, 118, .8, 10)}</g>
      ${tag(160, 20, '1882ねん けっしょうばんを みつけた', null, null, 13.5)}${tag(234, 45, 'さいしょに くっつく', 230, 103, 12)}${tag(50, 212, 'けんびきょう', 99, 199, 12)}`);
  }

  // ---------- 1905 モラヴィッツ ----------
  {
    const jar = (x, c, l, d, a, b) => `${shadow(x, 214, 34, 5, .25)}<path d="M${x - 24} 130H${x + 24}V138Q${x + 33} 142 ${x + 33} 152V206Q${x + 33} 214 ${x + 25} 214H${x - 25}Q${x - 33} 214 ${x - 33} 206V152Q${x - 33} 142 ${x - 24} 138Z" fill="#e6f0f1"/><path d="M${x - 29} 150H${x + 29}V204Q${x + 29} 210 ${x + 23} 210H${x - 23}Q${x - 29} 210 ${x - 29} 204Z" fill="${c}"/><path d="M${x + 16} 150H${x + 29}V204Q${x + 29} 210 ${x + 23} 210H${x + 12}Z" fill="${d}"/><rect x="${x - 29}" y="150" width="58" height="5" fill="${l}"/><rect x="${x - 27}" y="122" width="54" height="11" rx="4" fill="#8a6449"/><rect x="${x - 27}" y="122" width="54" height="4" rx="2" fill="#b08a68"/><rect x="${x - 31}" y="164" width="62" height="35" rx="2" fill="${WHITE}"/>${T(x, b ? 179 : 186, a, 11.5)}${b ? T(x, 194, b, 11.5) : ''}`;
    add('sc-h-morawitz', '320 250', '1905ねん、ドイツのモラヴィッツは、ちがかたまるには4つ（トロンボキナーゼ、プロトロンビン、フィブリノーゲン、カルシウム）あればたりるとかんがえた', `
      ${bg(250, '#cbdad8')}<path d="M0 0H320V6H0Z" fill="#a9bfbd"/>
      <rect x="6" y="84" width="84" height="5" fill="#a98a63"/><path d="M14 84V62h12V84M34 84V54h10V84" fill="#8fb7c4"/><path d="M52 84L60 64V56h8v8L76 84Z" fill="#b8d3a8"/>
      <rect x="232" y="84" width="82" height="5" fill="#a98a63"/><path d="M240 84V56h9V84M251 84V60h8V84M261 84V52h11V84" fill="#a86a5a"/><path d="M286 84V66q8 -8 16 0V84Z" fill="#d8b66e"/>
      ${bust(160, 142, 1.15, MOR)}${wood(140, 110)}
      ${jar(42, '#eec653', '#f7e09a', '#cfa232', 'トロンボ', 'キナーゼ')}${jar(121, '#eba264', '#f6c79c', '#cc7f40', 'プロ', 'トロンビン')}${jar(200, '#e89aa6', '#f5c4cb', '#c97683', 'フィブリ', 'ノーゲン')}${jar(279, '#86b9d3', '#bcdbe8', '#5f97b5', 'カルシウム')}
      ${tag(160, 21, '1905ねん 4つで たりる', null, null, 14)}${tag(160, 235, 'モラヴィッツの かんがえ', null, null, 11.5)}`);
  }

  // ---------- 1964 たき ----------
  {
    const P = [[134, 72], [190, 104], [134, 136], [190, 168], [134, 200]], C = [['#e5b844', '#f6e1a0'], ['#e09d62', '#f5cda6'], ['#e08a94', '#f7ccd1'], [PUR, '#cbbfe8'], ['#5f9f7f', '#b0d8c0']];
    const basin = ([x, y], i) => `<path d="M${x - 32} ${y}Q${x - 28} ${y + 17} ${x} ${y + 18}T${x + 32} ${y}Z" fill="#7d8580"/><path d="M${x + 32} ${y}Q${x + 28} ${y + 17} ${x} ${y + 18}Q${x + 16} ${y + 12} ${x + 18} ${y}Z" fill="#646c68"/><ellipse cx="${x}" cy="${y}" rx="31" ry="7" fill="#8cc3dd"/><ellipse cx="${x - 4}" cy="${y - 1}" rx="22" ry="3.500" fill="#cbe7f2"/>`;
    const fall = i => { const [x, y] = P[i], [u, v] = P[i + 1], s = u > x ? 1 : -1; return `<path d="M${x + s * 28} ${y}Q${x + s * 40} ${y + 3} ${u - s * 14} ${v}" stroke="#8cc3dd" stroke-width="13" fill="none"/><path d="M${x + s * 28} ${y - 2}Q${x + s * 41} ${y + 1} ${u - s * 12} ${v}" stroke="#e4f4fa" stroke-width="3.500" fill="none"/>`; };
    const ball = ([x, y], i) => `<circle cx="${x}" cy="${y - 7}" r="10" fill="${C[i][0]}"/><circle cx="${x - 3}" cy="${y - 11}" r="3.500" fill="${C[i][1]}"/>`;
    const sci = (x, y, hair, t) => person(x, y, 1.15, { top: '#f4f1e8', bottom: t, hair });
    add('sc-h-cascade', '320 260', '1964ねん、2つのチームがべつべつに、いんしがつぎつぎにつぎをうごかすたきやリレーのかんがえをはっぴょうした', `
      ${bg(260, '#cfe6ee')}${cloud(48, 62, .9)}${cloud(268, 56, .7)}
      <path d="M84 260L92 60Q106 40 140 44H190Q220 42 230 70L240 260Z" fill="#a9a08c"/><path d="M196 44Q220 42 230 70L240 260H206Z" fill="#8d8573"/><path d="M96 92l20 -8M98 158l16 10M212 70l12 10M214 140l16 -6" stroke="#8d8573" stroke-width="3" stroke-linecap="round"/>
      <path d="M0 196Q50 182 96 196L104 260H0ZM224 196Q280 182 320 194V260H216Z" fill="#a8ca8e"/><path d="M0 230Q60 222 100 232V260H0ZM220 232Q270 222 320 230V260H220Z" fill="#8fb878"/>
      ${tree(18, 190, 1)}${tree(300, 190, 1.05)}
      <path d="M118 40Q130 44 128 72" stroke="#8cc3dd" stroke-width="15" fill="none"/><path d="M116 40Q128 44 126 70" stroke="#e4f4fa" stroke-width="4" fill="none"/>
      ${P.map((p, i) => basin(p, i) + (i ? fall(i - 1) : '')).join('')}${P.map(ball).join('')}
      <path d="M112 216Q130 226 160 222T220 236V260H104Z" fill="#8cc3dd"/><path d="M126 234q10 -5 20 0t20 0M150 246q10 -5 20 0t20 0" stroke="#e4f4fa" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      ${sci(42, 228, '#7d6f60', '#5a5f70')}${sci(72, 230, '#4a3a30', '#8a6449')}${sci(262, 229, '#8a6449', '#4f6f8c')}
      ${tag(160, 20, '1964ねん たきの ように', null, null, 14)}${tag(276, 104, 'いんし', 196, 96, 12)}${tag(61, 245, 'アメリカの チーム', null, null, 11.5)}${tag(259, 245, 'イギリスの チーム', null, null, 11.5)}`);
  }

  // ---------- しめらせる リレー ----------
  {
    const row = (i, y, a, b, pic) => { const t = 4 + i * 52; return `${shadow(92, t + 45, 25, 2.500, .2)}${pic(92, t + 45)}<rect y="${t + 45}" width="320" height="7" fill="#b98a5e"/><rect y="${t + 45}" width="320" height="2.500" fill="#d8ae80"/>${B(31, t + 31, y, 16)}${B(130, t + 19, a, 13, '', 'start')}${T(130, t + 37, b, 11.5, '', 'start')}`; };
    add('sc-h-moist-relay', '320 264', 'かわかすからしめらせるへ。1962ウィンター、1967チェンのくちのなかのばんそうこう、1978おなかのひふをまもるいた、1983きずにはるデュオダーム、2004にほんのかていよう', `
      ${bg(264, '#dfe9dc')}<rect width="62" height="264" fill="#cfdccb"/>
      ${row(0, 1962, 'ウィンター', 'かわかすと おそいと しめす', (x, y) => pig(x - 3, y, .56, film(-20, -46, 24, 14)))}
      ${row(1, 1967, 'チェン', 'くちの なかの ばんそうこう', (x, y) => g(x, y - 20, 1.55, `<path d="M-15 0C-9 -10 -4 -10 0 -7C4 -10 9 -10 15 0C9 13 -9 13 -15 0Z" fill="#d9786a"/><path d="M-11 0C-6 -5 6 -5 11 0C7 8 -7 8 -11 0Z" fill="#8e3b30"/><path d="M-7 -2.800Q0 -4.600 7 -2.800L6 0H-6Z" fill="${WHITE}"/><path d="M-3.500 5H3.500" stroke="#f0cf9c" stroke-width="4" stroke-linecap="round"/>`))}
      ${row(2, 1978, 'コンバテック', 'おなかの ひふを まもる いた', (x, y) => `<circle cx="${x + 1.5}" cy="${y - 19}" r="19" fill="#c79f68"/><circle cx="${x - 0.5}" cy="${y - 19}" r="18.500" fill="#eed3a4"/><circle cx="${x - 0.5}" cy="${y - 19}" r="6" fill="#dfe9dc"/><path d="M${x - 13} ${y - 24}Q${x - 9} ${y - 33} ${x - 1} ${y - 33}" stroke="#fbf0d8" stroke-width="3" fill="none" stroke-linecap="round"/>`)}
      ${row(3, 1983, 'コンバテック', 'きずに はる デュオダーム', (x, y) => `<rect x="${x - 18}" y="${y - 36}" width="38" height="36" rx="6" fill="#c79f68"/><rect x="${x - 20}" y="${y - 36}" width="37" height="36" rx="6" fill="#eed3a4"/><ellipse cx="${x - 1}" cy="${y - 18}" rx="9" ry="8" fill="#fbf4e2"/>`)}
      ${row(4, 2004, 'にほん', 'かていようが でる', (x, y) => `<rect x="${x - 25}" y="${y - 37}" width="50" height="37" rx="2" fill="#5f93b8"/><path d="M${x + 17} ${y - 37}H${x + 25}V${y}H${x + 17}Z" fill="#46769a"/>${pad(x - 4, y - 18, .5)}`)}`);
  }

  // ---------- 1962 ウィンター ----------
  add('sc-h-winter', '320 252', '1962ねん、ウィンターはこブタのあさいきずのはんぶんをフィルムでおおってくらべた。かわいたかさぶたはなおるのをおくらせた', `
    ${bg(252, '#dcebee')}<path d="M0 82H320V160H0Z" fill="#e9d59a"/><path d="M0 40H320M0 62H320" stroke="#c4a27a" stroke-width="7"/><path d="M34 28V86M286 28V86" stroke="#a98058" stroke-width="10"/><path d="M22 98l14 -5M60 106l12 4M262 100l14 4M288 92l12 -5M230 108l14 -4" stroke="#cbb067" stroke-width="2.500" stroke-linecap="round"/>
    ${shadow(158, 104, 48, 6)}${pig(156, 104, 1.12, `<path d="M-28 -38h.1M-20 -35h.1" stroke="#a3543a" stroke-width="6.500" stroke-linecap="round"/><path d="M-3 -38h.1M5 -35h.1" stroke="#e58078" stroke-width="6.500" stroke-linecap="round"/>${film(-10, -47, 24, 18)}`)}
    <rect y="124" width="157" height="128" fill="#f3e2c0"/><rect x="163" y="124" width="157" height="128" fill="#cfe6ef"/><rect x="157" y="124" width="6" height="128" fill="${WHITE}"/><rect y="121" width="320" height="4" fill="${WHITE}"/>
    ${cut(0, 184, 157, 68, 78, 44)}${cut(163, 184, 157, 68, 241, 44)}
    ${cells([[38, 194], [47, 203], [109, 203], [118, 194]])}${scab(78, 184, .68)}
    ${cells([[201, 194], [210, 201], [221, 205], [234, 207], [248, 207], [261, 205], [272, 201], [281, 194]])}
    <path d="M196 183Q241 176 286 183L281 189Q241 200 201 189Z" fill="#8cc3dd" opacity=".75"/><path d="M178 182Q241 170 304 182" stroke="#5fa9cb" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M196 177Q220 173 241 173" stroke="#fff" stroke-width="1.800" fill="none" stroke-linecap="round"/>
    <path d="M30 172q5 -4 0 -9t0 -9M126 172q5 -4 0 -9t0 -9" stroke="#d99a55" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tag(78, 140, 'くうきに さらす')}${tag(241, 140, 'フィルムで おおう')}${tag(84, 231, 'おそい', null, null, 13)}${ng(46, 231)}${tag(248, 231, 'はやい', null, null, 13)}${ok(210, 231)}${tag(160, 18, '1962ねん ウィンター', null, null, 13)}`);

  // ---------- 1963 ひとでも ----------
  add('sc-h-hinman', '320 220', '1963ねん、ヒンマンとマイバッハは、ブタでおおうと2ばいのはやさになったことを、ひとのきずでたしかめた', `
    ${bg(220, '#d9e6c8')}<rect y="150" width="160" height="70" fill="#e3cb8a"/><path d="M0 92H150M0 116H150" stroke="#bd9468" stroke-width="7"/><path d="M22 78V152M122 78V152" stroke="#a57c54" stroke-width="9"/>
    ${shadow(68, 170, 46, 6)}${pig(66, 170, 1.12, film(-20, -47, 28, 19))}
    <path d="M160 0H320V220H160Z" fill="#dcebee"/><rect x="160" y="172" width="160" height="48" fill="#b98a5e"/><rect x="160" y="172" width="160" height="6" fill="#d0a477"/><rect x="157" width="6" height="220" fill="${WHITE}"/>
    ${bust(244, 176, 1.15, { coat: '#5f9f7f', dark: '#4a8268', hair: '#6b4a35', neck: `<path d="M-9 -37Q0 -27 9 -37L6 -39H-6Z" fill="${SD}"/>` })}
    <path d="M214 152Q196 176 214 184H232" stroke="#4a8268" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M226 175H286Q296 175 296 184T286 193H226Z" fill="${SK}"/><path d="M226 187H295Q293 193 286 193H226Z" fill="${SD}"/><path d="M286 178H303M287 184H306M286 190H302" stroke="${SK}" stroke-width="6" stroke-linecap="round"/><path d="M252 183h.1M260 181h.1" stroke="#e58078" stroke-width="6" stroke-linecap="round"/>${film(241, 173, 31, 17)}
    ${arrow(182, 124, 90, 32, '#e09d62', 10)}
    ${tag(160, 21, '2ばいの はやさを ひとでも', null, null, 14)}${tag(66, 200, 'ブタ', null, null, 13)}${tag(190, 206, 'ひと', null, null, 13)}${tag(66, 54, 'おおうと 2ばい', 62, 124, 12)}`);

  // ---------- 1967 チェン ----------
  {
    const tooth = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fffdf6"/><path d="M${x + w - 4} ${y + 2}V${y + h - 3}" stroke="#ddd8c8" stroke-width="2.500" stroke-linecap="round"/>`;
    add('sc-h-chen', '320 226', '1967ねんにとっきょになったチェンのばんそうこうは、つばでぬれたくちのなかにはれる。ねばるゴムに、みずをすってふくらむこなをまぜて、うすいフィルムにのばした', `
      ${bg(226, SK)}<path d="M0 0H20Q-6 110 24 226H0Z" fill="${SD}" opacity=".5"/><ellipse cx="86" cy="118" rx="80" ry="66" fill="#d9786a"/><path d="M8 132A80 66 0 0 0 164 132A84 74 0 0 1 8 132Z" fill="#bd5d52"/><path d="M34 74Q58 58 80 64" stroke="#efa89c" stroke-width="6" fill="none" stroke-linecap="round"/>
      <clipPath id="sc-h-chen-m"><ellipse cx="86" cy="118" rx="66" ry="52"/></clipPath><g clip-path="url(#sc-h-chen-m)"><rect x="16" y="60" width="140" height="120" fill="#8e3b30"/><path d="M16 60H156V84Q86 70 16 84Z" fill="#e58f8c"/>${[27, 47, 67, 88, 108].map((x, i) => tooth(x, [80, 77, 75, 77, 80][i], 18, 22)).join('')}<ellipse cx="86" cy="124" rx="38" ry="14" fill="#d9786a"/><path d="M16 146Q86 156 156 146V180H16Z" fill="#e58f8c"/>${[33, 51, 69, 87, 105, 122].map((x, i) => tooth(x, [128, 131, 133, 133, 131, 128][i], 16, 18)).join('')}</g>
      <rect x="63" y="151" width="48" height="14" rx="5" fill="#c79f68"/><rect x="63" y="150" width="48" height="13" rx="5" fill="#f3dcae"/>${drop(48, 156, 3.5)}${drop(124, 154, 3.5)}${drop(140, 118, 3.5)}${drop(34, 116, 3.5)}
      <path d="M108 153L192 76L210 158Z" fill="${WHITE}" opacity=".6"/><circle cx="244" cy="112" r="62" fill="#b06f55"/><clipPath id="sc-h-chen-z"><circle cx="243" cy="111" r="58"/></clipPath>
      <g clip-path="url(#sc-h-chen-z)"><rect x="180" y="50" width="130" height="130" fill="#f7e3dc"/><rect x="180" y="88" width="130" height="8" fill="#8fc6de"/><rect x="180" y="88" width="130" height="2.500" fill="#d6eef7"/><rect x="180" y="96" width="130" height="36" fill="#ecc988"/><rect x="180" y="132" width="130" height="50" fill="#e58f8c"/><path d="M180 132H310" stroke="#8cc3dd" stroke-width="5"/>
      <path d="${[[196, 104], [212, 112], [204, 123], [226, 103], [232, 120], [246, 109], [252, 124], [264, 104], [274, 117], [286, 107], [292, 122], [218, 126]].map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="#a8713a" stroke-width="8" stroke-linecap="round"/></g>
      ${tag(160, 20, '1967ねん チェンの とっきょ', null, null, 13.5)}${tag(250, 70, 'うすい フィルム', 226, 92, 11.5)}${tag(208, 180, 'ねばる ゴム', 219, 118, 11.5)}${tag(268, 203, 'ふくらむ こな', 252, 124, 11.5)}${tag(84, 206, 'つばで ぬれても はれる', null, null, 11.5)}`);
  }

  // ---------- 1978 ストーマ ----------
  add('sc-h-stoma', '320 224', '1978ねん、チェンのはつめいは、おなかのストーマのまわりにはって、ひふをまもるいたになった', `
    ${bg(224, '#d3e3e0')}<rect x="272" y="60" width="48" height="164" fill="#bcd2ce"/>
    <path d="M70 40H250Q240 104 254 190H66Q80 104 70 40Z" fill="${SK}"/><path d="M250 40Q240 104 254 190H226Q218 104 226 40Z" fill="${SD}"/>
    <path d="M46 34H274L262 74Q240 84 206 78T130 80T58 74Z" fill="#6a98bd"/><path d="M240 34H274L262 74Q252 80 240 81Z" fill="#4f7fa8"/><path d="M62 66Q100 76 134 71T206 69T258 66" stroke="#8fb6d3" stroke-width="3" fill="none"/>
    <path d="M58 180Q160 196 262 180L272 224H48Z" fill="#5a5f70"/><path d="M58 180Q160 196 262 180L264 192Q160 208 56 192Z" fill="#757b8e"/>
    <ellipse cx="146" cy="138" rx="4" ry="6" fill="#c98f68"/>
    <circle cx="199" cy="130" r="35" fill="#b9905c"/><circle cx="197" cy="127" r="35" fill="#eed3a4"/><path d="M170 117A29 29 0 0 1 192 98" stroke="#fbf0d8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="197" cy="127" r="14" fill="#c79f68"/><circle cx="197" cy="127" r="12" fill="#e08a86"/><circle cx="194" cy="123" r="5" fill="#f2b5b0"/><circle cx="197" cy="127" r="2.500" fill="#b85f5c"/>
    ${tag(160, 21, '1978ねん おなかの ひふを まもる', null, null, 13)}${tag(48, 116, 'ストーマ', 191, 128, 12.5)}${tag(242, 204, 'ひふを まもる いた', 208, 153, 12.5)}`);

  // ---------- 1982・1983 デュオダーム ----------
  add('sc-h-hydrocolloid', '320 238', '1982ねんにきずにまくつぶ、1983ねんにきずにはるいたのデュオダームを、コンバテックがアメリカでとどけでた。きずのみずけをすってゲルになる', `
    ${bg(238, '#f3e2c4')}<path d="M160 0H320V238H160Z" fill="#cfe6ef"/>${cut(0, 142, 320, 96, 80, 46)}<path d="M194 141C202 162 222 170 240 170S278 162 286 141Z" fill="#f6b8b0"/>
    <g transform="rotate(38 46 78)"><rect x="18" y="54" width="50" height="38" rx="3" fill="#6a98bd"/><path d="M56 54H68V92H56Z" fill="#4f7fa8"/><rect x="24" y="62" width="26" height="22" rx="2" fill="${WHITE}"/><path d="M31 69h.1M42 69h.1M36 76h.1M44 78h.1" stroke="#d6a860" stroke-width="4.500" stroke-linecap="round"/></g>
    <path d="${[[72, 104], [80, 112], [70, 119], [86, 122], [77, 129], [64, 132], [90, 134], [54, 146], [64, 150], [74, 154], [84, 155], [94, 152], [104, 147], [70, 143], [82, 145], [94, 142]].map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="#c4924e" stroke-width="7.500" stroke-linecap="round"/><path d="${[[71, 103], [79, 111], [69, 118], [85, 121], [76, 128], [63, 131], [89, 133], [53, 145], [63, 149], [73, 153], [83, 154], [93, 151], [103, 146], [69, 142], [81, 144], [93, 141]].map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="#f0d3a0" stroke-width="4" stroke-linecap="round"/>
    <path d="M176 142Q178 118 206 114Q240 108 274 114Q302 118 304 142Z" fill="#eed3a4"/><path d="M304 142Q302 118 274 114Q290 126 290 142Z" fill="#d6b27c"/><path d="M196 142Q202 124 240 122T284 142Q276 154 240 156T196 142Z" fill="#fbf4e2"/><path d="M210 138Q218 130 232 129" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${[216, 240, 264].map(x => arrow(x, 143, 0, 17, '#6a98bd', 6)).join('')}
    ${tag(80, 21, '1982ねん まく つぶ', null, null, 12.5)}${tag(240, 21, '1983ねん はる いた', null, null, 12.5)}${tag(240, 78, 'みずけを すって ゲルに', 262, 134, 11.5)}${tag(160, 204, 'コンバテックの デュオダーム', null, null, 13)}`);

  // ---------- なつい ----------
  add('sc-h-natsui', '320 228', '1996ねんからにほんのいしゃのなついまことが、けがややけどのしつじゅんちりょうをよびかけ、2001ねんにホームページでひろめはじめた', `
    ${bg(228, '#dfe9dc')}<rect x="6" y="54" width="28" height="70" fill="#bcd2ce"/><rect x="10" y="58" width="20" height="30" fill="#eef4f2"/><rect x="10" y="92" width="20" height="28" fill="#eef4f2"/>
    ${bust(76, 186, 1.25, { ...LAB, hair: '#3f3a36', neck: TIE('#5f9f7f') })}${wood(180, 48)}
    <path d="M112 74L104 92L126 86Z" fill="${WHITE}"/><rect x="92" y="38" width="68" height="50" rx="14" fill="${WHITE}"/>${drop(112, 60, 7)}${pad(137, 64, .52, -20)}
    ${shadow(236, 186, 58, 5, .22)}<path d="M212 170H260L268 184H204Z" fill="#b9b3a2"/><rect x="172" y="58" width="130" height="114" rx="8" fill="#d8d2c0"/><path d="M290 58H294Q302 58 302 66V164Q302 172 294 172H288Z" fill="#b9b3a2"/><rect x="181" y="67" width="104" height="92" rx="3" fill="#fdfdfb"/><path d="M181 70Q181 67 184 67H282Q285 67 285 70V82H181Z" fill="#5f93b8"/><path d="M188 75h.1M196 75h.1" stroke="${WHITE}" stroke-width="4.500" stroke-linecap="round"/><path d="M190 94H238M190 102H232M190 110H236M190 138H276M190 147H262" stroke="#a9b7bd" stroke-width="3" stroke-linecap="round"/><rect x="243" y="89" width="36" height="38" rx="2" fill="#f7dcc8"/>${pad(261, 108, .46)}<path d="M190 124H226" stroke="#6a98bd" stroke-width="3.500" stroke-linecap="round"/><circle cx="293" cy="165" r="2" fill="#5f9f7f"/>
    <path d="M136 190H200L206 202H130Z" fill="#e6e0d0"/><path d="M140 194H198M138 198H200" stroke="#b9b3a2" stroke-width="2" stroke-dasharray="4 2"/>
    ${tag(160, 20, '1996ねんから よびかけ', null, null, 14)}${tag(230, 213, '2001ねん ホームページ', null, null, 12)}`);

  // ---------- 2004 かていよう ----------
  {
    const box = (x, y, w, h, c, d) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + w - 6}" y="${y}" width="6" height="${h}" fill="${d}"/><rect x="${x + 5}" y="${y + h * 0.35}" width="${w - 16}" height="${h * 0.3}" rx="3" fill="${WHITE}" opacity=".8"/>`;
    add('sc-h-kizupower', '320 224', '2004ねん、にほんではじめての、きずをしめらせてなおすかていようのばんそうこうがでた', `
      ${bg(224, '#eee3cd')}<rect x="0" y="82" width="320" height="6" fill="#c9b48f"/>
      ${box(8, 46, 34, 36, '#e5b0a0', '#c98f7e')}${box(46, 52, 30, 30, '#b5cfa8', '#93b185')}${box(246, 48, 34, 34, '#e8cd8c', '#c9ac68')}${box(284, 44, 30, 38, '#c3b6dd', '#a294c0')}
      ${box(6, 112, 38, 58, '#b5cfa8', '#93b185')}${box(276, 116, 38, 54, '#e5b0a0', '#c98f7e')}${wood(168, 56, '#c49a70', '#dcb78c')}
      ${shadow(160, 184, 96, 7, .25)}<path d="M66 62L78 50H262L250 62Z" fill="#8fb9d6"/><path d="M250 62L262 50V170L250 182Z" fill="#42719a"/><rect x="66" y="62" width="184" height="120" fill="#5f93b8"/><rect x="66" y="62" width="184" height="30" fill="#4f82a8"/>${T(158, 82, 'しめらせて なおす', 14, '#fff', 'middle', 700)}
      <ellipse cx="158" cy="136" rx="76" ry="36" fill="#cfe6ef"/>${pad(150, 138, 1.35, -8)}${drop(216, 128, 7)}${drop(202, 146, 5)}
      ${tag(160, 22, '2004ねん かていようが でた', null, null, 14)}${tag(160, 206, 'しめらせて なおす ばんそうこう', null, null, 12.5)}`);
  }

  // ---------- いいつたえと わかった こと ----------
  {
    const leg = (x, c, d) => `<path d="M${x - 27} 112C${x - 29} 146 ${x - 22} 160 ${x - 20} 208H${x + 20}C${x + 22} 160 ${x + 29} 146 ${x + 27} 112Z" fill="${SK}"/><path d="M${x + 27} 112C${x + 29} 146 ${x + 22} 160 ${x + 20} 208H${x + 8}C${x + 10} 166 ${x + 14} 140 ${x + 12} 112Z" fill="${SD}"/><path d="M${x - 36} 84H${x + 36}L${x + 33} 120Q${x} 128 ${x - 33} 120Z" fill="${c}"/><path d="M${x + 14} 84H${x + 36}L${x + 33} 120Q${x + 25} 123 ${x + 14} 124Z" fill="${d}"/><path d="M${x - 13} 169Q${x} 175 ${x + 13} 169" stroke="${SD}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    add('sc-h-myth', '320 252', 'いいつたえ「きずはくうきにあてかわかすとはやくなおる」。わかったこと、かさぶたはひふのひろがりをおくらせる、しめらせてかさぶたをつくらない', `
      ${bg(252, '#f3dfb2')}<rect x="160" width="160" height="252" fill="#cfe6ef"/><rect y="208" width="160" height="44" fill="#dbbd82"/><rect x="160" y="208" width="160" height="44" fill="#a5cbd9"/>
      ${leg(80, '#c9634e', '#a84a38')}${leg(240, '#5f9f7f', '#4a8268')}
      ${sun(28, 104, 11)}<path d="M8 146H40q7 0 7 -6M6 156H46M12 166H38q7 0 7 6" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
      <ellipse cx="78" cy="146" rx="18" ry="14.500" fill="#eeb0a4"/>${scabT(78, 146, 1.05)}
      ${pad(238, 148, .72, -6)}${drop(286, 140, 7)}${drop(300, 156, 5)}${drop(194, 146, 6)}
      <rect x="157" y="36" width="6" height="216" fill="${WHITE}"/>
      ${tag(160, 19, 'くらべて みると', null, null, 14)}${B(80, 52, 'いいつたえ', 14, '#8c4a24')}${B(240, 52, 'わかった こと', 14, '#2f6480')}${tag(80, 72, 'かわかすと はやい？', null, null, 12)}${tag(240, 72, 'しめらせると はやい', null, null, 12)}${tag(80, 192, 'かさぶたが おくらせる', null, null, 11.5)}${tag(240, 192, 'かさぶたを つくらない', null, null, 11.5)}${T(240, 235, '1962ねんの じっけん', 12.5)}`);
  }

  // ---------- いま ----------
  add('sc-h-now', '320 218', 'いまアメリカひふかがっかいは、ワセリンをぬってしめらせておくことをすすめている', `
    ${bg(218, '#d5e6e3')}<path d="M0 46H320M0 92H320M46 0V130M120 0V130M194 0V130M268 0V130" stroke="#e9f2f0" stroke-width="3"/><rect y="128" width="320" height="90" fill="#d9cbb0"/><rect y="128" width="320" height="6" fill="#efe5d0"/>
    ${shadow(64, 178, 46, 6, .2)}<path d="M26 104H102V166Q102 178 90 178H38Q26 178 26 166Z" fill="#f4f6f2"/><path d="M84 104H102V166Q102 178 90 178H78Q84 174 84 166Z" fill="#d5dad4"/><ellipse cx="64" cy="104" rx="38" ry="10" fill="#dfe4de"/><ellipse cx="64" cy="105" rx="32" ry="7.500" fill="#f4e6ae"/><path d="M42 104Q56 99 66 104T86 103" stroke="#fffbe6" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="26" y="126" width="76" height="28" fill="#5f93b8"/><rect x="84" y="126" width="18" height="28" fill="#46769a"/>${T(63, 145, 'ワセリン', 14, '#fff', 'middle', 700)}
    ${shadow(44, 202, 32, 4, .2)}<path d="M12 190H76V197Q76 202 70 202H18Q12 202 12 197Z" fill="#5f93b8"/><ellipse cx="44" cy="190" rx="32" ry="6" fill="#8fb9d6"/>
    ${shadow(230, 196, 90, 7, .2)}<path d="M320 134H268V192H320Z" fill="#e5b844"/><path d="M320 178H268V192H320Z" fill="#c4952c"/><path d="M272 140C240 138 214 146 190 148L160 146Q146 146 146 154L128 160Q120 164 128 168L146 168Q138 176 148 178L176 182C210 188 240 190 272 188Z" fill="${SK}"/><path d="M146 172Q138 176 148 178L176 182C210 188 240 190 272 188V178C236 182 190 176 146 172Z" fill="${SD}"/><path d="M146 160H164M146 168H162" stroke="${SD}" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="222" cy="162" rx="25" ry="11" fill="#eeb0a4"/><path d="M208 160L230 157M212 166L234 163" stroke="#d9675c" stroke-width="2.500" stroke-linecap="round"/><path d="M194 162C194 148 214 146 226 147S252 152 250 164S230 178 216 176S194 174 194 162Z" fill="#f6ebb4" opacity=".72"/><path d="M203 157Q210 151 220 151" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <path d="M320 58L286 74L296 104L320 98Z" fill="#8fa9c4"/><path d="M290 76C276 80 262 92 256 106L238 138Q234 148 241 151T253 146L268 122Q290 112 296 102Z" fill="${SK}"/><path d="M296 102Q290 112 268 122L253 146Q249 152 243 151L262 116Q272 104 293 96Z" fill="${SD}"/><path d="M262 116Q254 112 258 104M270 114Q276 124 286 118" stroke="${SD}" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${tag(160, 23, 'いまは しめらせる', null, null, 15)}`);

  // ---------- みてみよう ----------
  {
    const bx = (x, c, d, l, s) => `<path d="M${x} 116L${x + 8} 108H${x + 136}L${x + 128} 116Z" fill="${l}"/><path d="M${x + 128} 116L${x + 136} 108V178L${x + 128} 186Z" fill="${d}"/><rect x="${x}" y="116" width="128" height="70" fill="${c}"/><rect x="${x + 6}" y="122" width="116" height="22" rx="2" fill="${WHITE}"/>${B(x + 64, 138, s, 13)}`;
    add('sc-look-history', '320 232', 'みてみよう。きゅうきゅうばこのなかのばんそうこうが、ガーゼのついたふつうのものか、はるとふくらむハイドロコロイドのものか、はこのじでみわける', `
      ${room(232, 150, '#e6ead2', '#c49a70')}
      ${person(258, 134, 1.75, { top: '#e5b844', hair: '#6b4a35', long: true })}
      <path d="M40 44H196Q204 44 204 52V106H32V52Q32 44 40 44Z" fill="#f4f1e8"/><path d="M192 44H196Q204 44 204 52V106H192Z" fill="#d5d1c4"/><rect x="42" y="54" width="146" height="48" rx="3" fill="#dcd8ca"/><path d="M108 60h16v11h11v14h-11v11h-16v-11h-11v-14h11z" fill="#c9634e"/>
      <path d="M12 104H308V204Q308 212 300 212H20Q12 212 12 204Z" fill="#cfc9b8"/><rect x="18" y="104" width="284" height="84" fill="#a9a392"/>
      ${bx(23, '#e59c86', '#b96a56', '#f2c0b0', 'ガーゼつき')}${bx(161, '#8fb9d6', '#5f8fb2', '#bcd9ea', 'ハイドロコロイド')}
      ${gauze(87, 165, .95, -6)}${pad(225, 165, .95, -6)}
      <path d="M12 188H308V204Q308 212 300 212H20Q12 212 12 204Z" fill="#f4f1e8"/><path d="M12 200H308V204Q308 212 300 212H20Q12 212 12 204Z" fill="#d5d1c4"/><rect x="146" y="184" width="28" height="12" rx="3" fill="#8d969c"/>
      ${tag(160, 22, 'どっちが あるかな', null, null, 14)}`);
  }

  // ---------- ことば：おなじ ふた ----------
  add('sc-w-parts', '320 226', 'ふたは、おなべのふたとおなじことば。かさのうえにかぶせるふた', `
    ${bg(226, '#f1e3c6')}<path d="M0 40H160M0 78H160M0 116H160M40 0V160M80 0V160M120 0V160" stroke="#fbf3e0" stroke-width="2.500"/><rect y="170" width="160" height="56" fill="#8d969c"/><rect y="170" width="160" height="6" fill="#b7bfc3"/><path d="M40 170H120L114 162H46Z" fill="#4a5055"/>
    <path d="M52 158Q46 152 52 148Q54 156 58 156ZM78 158Q72 152 78 146Q84 152 84 158ZM100 158Q104 156 106 148Q112 154 106 158Z" fill="#5f93c8"/>
    <path d="M22 124H36V132H22ZM124 124H138V132H124Z" fill="#a0432f"/><path d="M34 114H126V146Q126 160 112 160H48Q34 160 34 146Z" fill="#d06a50"/><path d="M106 114H126V146Q126 160 112 160H98Q106 154 106 142Z" fill="#a84a38"/><path d="M43 122V144" stroke="#eba58f" stroke-width="5" stroke-linecap="round"/><ellipse cx="80" cy="114" rx="46" ry="7" fill="#a0432f"/><ellipse cx="80" cy="115" rx="40" ry="5" fill="#f3dc9c"/>
    <path d="M30 82C34 64 58 56 80 56S126 64 130 82Q80 92 30 82Z" fill="#d06a50"/><path d="M104 59Q126 66 130 82Q118 85 106 86Q114 70 104 59Z" fill="#a84a38"/><path d="M42 76Q50 65 66 62" stroke="#eba58f" stroke-width="4.500" fill="none" stroke-linecap="round"/><rect x="72" y="46" width="16" height="10" rx="4" fill="#6b4a35"/>
    <path d="M160 0H320V226H160Z" fill="#dcebee"/>${cut(160, 138, 160, 88, 240, 46)}${scab(240, 76, .78)}<path d="M178 138C176 124 180 116 186 110M302 138C302 126 306 118 310 114" stroke="#7d604c" stroke-width="2.200" fill="none" stroke-linecap="round"/>
    ${arrow(80, 107, 180, 14, '#e09d62', 7)}${arrow(240, 134, 180, 22, '#e09d62', 9)}<rect x="157" width="6" height="226" fill="${WHITE}"/>
    ${tag(160, 21, 'おなじ「ふた」', null, null, 14)}${tag(80, 202, 'おなべの ふた', null, null, 13)}${tag(240, 202, 'きずの ふた', null, null, 13)}`);

  // ---------- かさ ----------
  {
    const spot = (x, id, art, s) => `<clipPath id="sc-w-kasa-${id}"><circle cx="${x}" cy="118" r="34"/></clipPath><circle cx="${x}" cy="118" r="37" fill="#c9a97a"/><g clip-path="url(#sc-w-kasa-${id})"><rect x="${x - 36}" y="82" width="72" height="72" fill="#dcebee"/><rect x="${x - 36}" y="122" width="72" height="34" fill="#eebd96"/>${art}<rect x="${x - 36}" y="122" width="72" height="8" fill="#f9ddc4" opacity="0"/></g>${tag(x, 168, s, null, null, 12.5)}`;
    add('sc-w-kasa', '320 238', 'かさ（瘡）は、できもの、はれもの、ひふのびょうきのそうしょう。きずのなおりぎわのかさぶたもかさといった', `
      ${bg(238, '#a97b54')}<path d="M0 60H320M0 130H320M0 206H320" stroke="#966a45" stroke-width="3"/>
      <path d="M8 40Q84 30 160 42Q236 30 312 40V206Q236 196 160 208Q84 196 8 206Z" fill="#7a4a3a"/><path d="M14 36Q84 26 160 38Q236 26 306 36V200Q236 190 160 202Q84 190 14 200Z" fill="#fbf3df"/><path d="M160 38Q178 33 196 32V194Q178 196 160 202Q142 196 124 194V32Q142 33 160 38Z" fill="#e9dcbc" opacity=".6"/>
      ${spot(58, 'a', '<path d="M32 122Q35 112 42 112T52 122ZM50 122Q54 107 62 107T75 122ZM74 122Q76 115 80 115T87 122Z" fill="#e07c72"/><path d="M38 116h2M58 112h3" stroke="#f9d0c8" stroke-width="3" stroke-linecap="round"/>', 'できもの')}
      ${spot(160, 'b', '<path d="M124 123C138 122 140 107 160 107S182 122 196 123V138H124Z" fill="#eebd96"/><path d="M134 121C142 117 146 107 160 107S178 117 186 121C176 134 144 134 134 121Z" fill="#e39a86"/><path d="M150 113Q155 111 161 111" stroke="#f7cfc0" stroke-width="3" fill="none" stroke-linecap="round"/>', 'はれもの')}
      ${spot(262, 'c', `<path d="M234 122Q262 146 290 122Z" fill="#f6b8b0"/>${scab(262, 121, .42)}`, 'かさぶた')}
      ${B(160, 72, 'ひふの びょうき ぜんぶ', 14, '#8c4a24')}${tag(160, 19, 'むかしの ことば「かさ」', null, null, 14)}${tag(160, 223, 'にほん こくご だいじてん より', null, null, 12)}`);
  }

  // ---------- やまいだれ ----------
  {
    const card = (x, y, k, s) => `<rect x="${x - 23}" y="${y + 2}" width="49" height="62" rx="4" fill="#7a5a40" opacity=".22"/><rect x="${x - 25}" y="${y}" width="50" height="62" rx="4" fill="${WHITE}"/><circle cx="${x}" cy="${y + 2}" r="3" fill="#c9634e"/><text x="${x}" y="${y + 38}" text-anchor="middle" style="font:900 32px serif;fill:${INK}">${k}</text>${T(x, y + 56, s, 11.5)}`;
    add('sc-w-yamaidare', '320 254', 'やまいだれ（疒）は、びょうきのひとがねどこにねているかたちなどとせつめいされる。やまい、いたい、しょう、つかれるなどにつく', `
      ${bg(254, '#e2d8bf')}<rect y="178" width="320" height="76" fill="#b5c08a"/><path d="M0 214H320" stroke="#8f9b66" stroke-width="5"/><rect y="174" width="320" height="6" fill="#a98058"/>
      <rect x="22" y="38" width="96" height="6" rx="3" fill="#8a6040"/><rect x="28" y="42" width="84" height="124" fill="#8fa9a0"/><rect x="35" y="50" width="70" height="104" fill="#fbf6e6"/><rect x="22" y="164" width="96" height="6" rx="3" fill="#8a6040"/>
      <path d="M71 58L77 68M51 74H98M57 74V96Q56 118 44 130M46 84L51 94M42 110L54 102" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(70, 148, 'やまいだれ', 12)}
      ${card(162, 38, '病', 'やまい')}${card(220, 38, '痛', 'いたい')}${card(278, 38, '症', 'しょう')}${card(191, 106, '疲', 'つかれる')}${card(249, 106, '痂', 'かさぶた')}
      ${shadow(162, 240, 128, 8, .16)}<rect x="38" y="216" width="248" height="24" rx="10" fill="#f4f1e8"/><path d="M38 228H286V230Q286 240 276 240H48Q38 240 38 230Z" fill="#d5d1c4"/><rect x="42" y="204" width="52" height="16" rx="8" fill="${WHITE}"/>
      <circle cx="82" cy="200" r="16" fill="${SK}"/><path d="M66 204C62 188 72 181 84 183C76 188 76 192 75 198C74 206 72 212 70 211C67 209 66 207 66 204Z" fill="#5a4334"/><path d="M80 192v5M90 192v5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path d="M83 207Q86 204 89 207" stroke="${INK}" stroke-width="1.600" fill="none" stroke-linecap="round"/><circle cx="76" cy="203" r="3" fill="#e3989a"/><circle cx="94" cy="203" r="2.500" fill="#e3989a"/><path d="M73 186Q84 178 95 187" stroke="#bfe0ea" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M98 228V212Q100 200 118 200Q170 192 220 200Q276 198 284 214V230H98Z" fill="#6a98bd"/><path d="M98 220Q190 214 284 220V230H98Z" fill="#4f7fa8"/><path d="M98 228V212Q100 200 118 200L122 230Z" fill="#dcebee"/>
      ${tag(160, 19, 'からだの ぐあいの じに つく', null, null, 14)}`);
  }

  // ---------- にっぽじしょ ----------
  add('sc-w-nippo', '320 230', '1603〜04ねんのにっぽじしょに「カサフタ」とのっている。むかしはにごらずにかさふたといった', `
    ${bg(230, '#dccfae')}<rect x="14" y="44" width="54" height="78" fill="#9a6f49"/><path d="M19 49H63V117H19Z" fill="#f4efdc"/><path d="M41 49V117M19 72H63M19 95H63" stroke="#9a6f49" stroke-width="2.500"/>
    ${bust(112, 152, 1.15, { coat: '#4b4a52', dark: '#37363d', hair: '#8a6449', stache: '#8a6449', neck: '<path d="M-10 -38H10L8 -30H-8Z" fill="#fffdf8"/><path d="M-9 -30L0 -13L9 -30Z" fill="#4b4a52"/>' })}
    ${wood(148, 82, '#8a6040', '#a97b54')}
    <path d="M12 142Q56 130 104 142Q152 130 196 142V200Q152 190 104 202Q56 190 12 200Z" fill="#6b4334"/><path d="M17 137Q58 126 104 138Q150 126 191 137V193Q150 184 104 196Q58 184 17 193Z" fill="#fbf1d6"/><path d="M104 138Q114 135 124 133V191Q114 192 104 196Q94 192 84 191V133Q94 135 104 138Z" fill="#e4d3a8" opacity=".6"/>
    <path d="M26 146Q50 140 88 146M26 155Q50 149 80 153M26 164Q50 158 88 164M26 173Q50 167 84 172M26 182Q50 176 88 181M120 146Q150 139 182 145M120 180Q150 173 182 180M120 187Q150 180 170 184" stroke="#b39c72" stroke-width="1.800" fill="none"/>
    <rect x="114" y="151" width="72" height="20" rx="3" fill="#f2d27e"/><text x="150" y="166" text-anchor="middle" style="font:700 15px serif;fill:${INK}">Casafuta</text>
    ${arm('M142 128Q168 134 184 124', '#37363d', 190, 126, 14)}<path d="M186 134L206 96Q196 100 190 116Z" fill="${WHITE}"/>
    <rect x="212" y="58" width="96" height="44" rx="10" fill="#f6e2b0"/>${T(260, 74, 'むかし', 11.5)}${B(260, 94, 'カサフタ', 17)}${arrow(260, 126, 180, 14, '#c97f3e', 9)}<rect x="212" y="130" width="96" height="44" rx="10" fill="#f3c6bd"/>${T(260, 146, 'いま', 11.5)}${B(260, 166, 'カサブタ', 17)}
    ${tag(160, 21, 'むかしは にごらない', null, null, 14)}${tag(106, 214, 'にっぽ じしょ 1603〜04ねん', null, null, 11.5)}`);

  // むかしの きものの ひと（たちすがた）。(x, y) は あしもと
  const kimono = (x, y, s, c, d, obi, o = {}) => g(x, y, s, `<path d="M-6 -1H-1M1 -1H6" stroke="#8a6449" stroke-width="2.600" stroke-linecap="round"/><path d="M-6 -24H6Q8 -20 7.500 -2H-7.500Q-8 -20 -6 -24Z" fill="${c}"/><path d="M1 -14L4 -24H6Q8 -20 7.500 -2H2Z" fill="${d}"/><path d="M-3.500 -24L1 -17L3.500 -24Z" fill="#fffdf8"/><rect x="-7.500" y="-15.500" width="15" height="4" fill="${obi}"/><path d="M-6 -22L-11 -13L-7 -11L-4 -16ZM6 -22L11 -13L7 -11L4 -16Z" fill="${c}"/><circle cx="-8.500" cy="-11.500" r="1.800" fill="${SK}"/><circle cx="8.500" cy="-11.500" r="1.800" fill="${SK}"/><circle cy="-31" r="8.400" fill="${SK}"/>${o.f ? `<path d="M-9 -29C-11 -38 -6 -41 0 -41S11 -38 9 -29C7 -35 4 -36.500 0 -36.500S-7 -35 -9 -29Z" fill="#3a3330"/><ellipse cy="-42" rx="5" ry="3.600" fill="#3a3330"/><path d="M-7 -43L7 -41" stroke="#e5b844" stroke-width="1.300" stroke-linecap="round"/>` : `<path d="M-8.500 -28C-10 -35 -7 -38 -5.500 -38L-6.500 -32ZM8.500 -28C10 -35 7 -38 5.500 -38L6.500 -32Z" fill="#3a3330"/><path d="M0 -42.500V-37" stroke="#3a3330" stroke-width="3" stroke-linecap="round"/>`}<circle cx="-3" cy="-30.400" r="1" fill="${INK}"/><circle cx="3" cy="-30.400" r="1" fill="${INK}"/><circle cx="-5.200" cy="-28" r="1.500" fill="#e3aab2"/><circle cx="5.200" cy="-28" r="1.500" fill="#e3aab2"/><path d="M-1.800 -27.600Q0 -25.500 1.800 -27.600" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/>`);

  // ---------- えど ----------
  add('sc-w-edo', '320 244', 'えどじだいのおわりごろのほんに「もうかさぶたができたから、いまにじきになおります」とある', `
    ${bg(244, '#8a6040')}<path d="M10 40H314V212H10Z" fill="#6b4634"/><rect x="8" y="36" width="302" height="172" fill="#f3e6c6"/><path d="M296 36H310V208H296Z" fill="#4f6f8c"/><path d="M296 54H310M296 96H310M296 146H310M296 190H310M296 36V208" stroke="${WHITE}" stroke-width="1.800"/>
    <rect x="16" y="112" width="272" height="66" fill="#e6d3a4"/><rect x="16" y="178" width="272" height="24" fill="#b5c08a"/>
    <rect x="22" y="116" width="58" height="62" fill="#fbf6e6"/><path d="M22 137H80M22 157H80M41 116V178M61 116V178M22 116H80V178H22Z" stroke="#a98058" stroke-width="2" fill="none"/><path d="M238 178V128H282V178Z" fill="#a98058"/><path d="M238 144H282M238 161H282" stroke="#7d5a3c" stroke-width="2"/><path d="M258 136h5M258 152h5M258 169h5" stroke="#4a3a30" stroke-width="2.500"/>
    ${shadow(120, 195, 22, 3)}${shadow(198, 195, 20, 3)}${kimono(120, 195, 1.75, '#7a8fb0', '#5f7494', '#c9634e', { f: 1 })}${kimono(198, 195, 1.6, '#a8896a', '#8a6d50', '#4f6f8c')}
    <path d="M124 106L122 120L140 106Z" fill="${WHITE}"/><rect x="24" y="48" width="258" height="60" rx="14" fill="${WHITE}"/>${T(153, 72, '「もう かさぶたが できたから、', 14)}${T(153, 95, 'いまに じきに なおります」', 14)}
    ${tag(160, 19, 'えどじだいの おわりごろの ほん', null, null, 13.5)}${tag(160, 227, 'いまと おなじ いいかた', null, null, 13)}`);

  // ---------- いろいろな いいかた ----------
  {
    const sp = (x, y, s, c, big) => `<path d="M${x - 6} ${y + 14}L${x} ${y + 28}L${x + 8} ${y + 14}Z" fill="${c}"/><rect x="${x - 36}" y="${y - 16}" width="72" height="32" rx="15" fill="${c}"/>${B(x, y + 5.5, s, big ? 15.5 : 15)}`;
    const house = (x, w, c) => `<rect x="${x}" y="92" width="${w}" height="84" fill="${c}"/><path d="M${x - 8} 94L${x + 6} 66H${x + w - 6}L${x + w + 8} 94Z" fill="#6f7b82"/><path d="M${x - 8} 94H${x + w + 8}V99H${x - 8}Z" fill="#535e65"/>${[0.2, 0.4, 0.6, 0.8].map(k => `<path d="M${(x + w * k).toFixed(0)} 104V170" stroke="#8a6040" stroke-width="3"/>`).join('')}`;
    add('sc-w-variants', '320 228', 'かさぶたのほかに、かさふた、かさはた、かさびたといういいかたもあった', `
      ${bg(228, '#cfe3e6')}${house(8, 92, '#d8bf98')}${house(118, 88, '#e3cfa8')}${house(224, 92, '#d8bf98')}<rect y="172" width="320" height="56" fill="#cdb48a"/><path d="M0 172H320V178H0Z" fill="#b59a6e"/>
      ${[42, 121, 199, 278].map(x => shadow(x, 206, 20, 3)).join('')}
      ${kimono(42, 206, 1.7, '#c9796a', '#a85c4e', '#e5b844', { f: 1 })}${kimono(121, 206, 1.75, '#7a8fb0', '#5f7494', '#4a3a30')}${kimono(199, 206, 1.7, '#7fa58a', '#64896f', '#c9634e', { f: 1 })}${kimono(278, 206, 1.75, '#a8896a', '#8a6d50', '#4f6f8c')}
      ${sp(42, 98, 'かさぶた', '#f6c3b8', 1)}${sp(121, 72, 'かさふた', '#fbeec4')}${sp(199, 98, 'かさはた', '#fbeec4')}${sp(278, 72, 'かさびた', '#fbeec4')}
      ${tag(160, 21, 'いろいろな いいかた', null, null, 14)}`);
  }

  // ---------- かひ ----------
  add('sc-w-kahi', '320 232', 'おいしゃさんのことばでは、かさぶたをかひ（痂皮）という', `
    ${room(232, 176, '#d5e6e3', '#c9b48f')}<rect x="250" y="34" width="56" height="60" rx="2" fill="${WHITE}"/><path d="M262 46H294M264 58H292M267 69H289M270 80H286" stroke="#a9b7bd" stroke-width="4"/>
    <rect x="8" y="150" width="96" height="8" fill="#b98a5e"/><path d="M16 158V214M94 158V214" stroke="#9a6f49" stroke-width="7"/><rect x="14" y="116" width="30" height="34" rx="2" fill="#9ca7ad"/><rect x="18" y="120" width="22" height="22" fill="#dcebee"/>
    ${shadow(120, 214, 34, 4)}${person(120, 214, 2.7, { ...{ top: '#f4f1e8', bottom: '#5a5f70', hair: '#4a3a30' }, arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21L14 -17" stroke="#dedacd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SK}"/><circle cx="16" cy="-16.500" r="1.800" fill="${SK}"/>` })}<path d="M112 150Q112 168 120 170T129 150" stroke="#4f7fa8" stroke-width="3" fill="none"/><circle cx="120" cy="171" r="4" fill="#8d969c"/>
    ${shadow(252, 216, 36, 4)}<rect x="234" y="180" width="46" height="8" rx="3" fill="#5f9f7f"/><path d="M257 188V212M242 214H272" stroke="#8d969c" stroke-width="5" stroke-linecap="round"/>
    <path d="M238 170H272V182H238Z" fill="#c9634e"/><path d="M242 176H222Q214 176 214 184V206" stroke="${SK}" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="M264 176H236" stroke="#c9634e" stroke-width="15" stroke-linecap="round"/><path d="M205 210H220" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><ellipse cx="216" cy="178" rx="9" ry="7.500" fill="#eeb0a4"/>${scabT(216, 177, .52)}
    ${person(256, 202, 2.1, { top: '#e5b844', hair: '#6b4a35', legs: false })}
    <path d="M142 84L138 104L160 84Z" fill="${WHITE}"/><rect x="128" y="42" width="112" height="44" rx="14" fill="${WHITE}"/>${B(184, 70, 'かひ（痂皮）', 16)}
    ${tag(160, 20, 'おいしゃさんの ことば', null, null, 13.5)}${tag(176, 200, 'かさぶた', 211, 181, 12)}`);
})();
