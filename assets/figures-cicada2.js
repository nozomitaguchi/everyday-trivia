// セミとは何か（きほん）：カメムシの仲間、針の口、道管液、共生菌、さなぎにならない一生、卵、目とはね、種の数、光ファイバー。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const ln = (d, cls = 'ln thin') => `<path class="${cls}" d="${d}"/>`;
  const C = { body: '#3d3a30', belly: '#6b5f45', wing: '#e6f0f3', vein: '#5f6b66', brownw: '#a07a52', bark: '#9a7652', bark2: '#7d5d3f', soil: '#b08c62', soil2: '#8f6d48', root: '#d9bf8f', leaf: '#5e9b6e', sky: '#cde2e8', night: '#3b4a6b', air: '#dceef4', muscle: '#d07a68', sap: '#6a98bd' };
  const fill = c => `style="fill:${c}"`;

  // a cicada seen from the side, facing left; (x, y) = middle of the body. wing: 'clear' or 'brown'
  const cicada = (x, y, s = 1, flip = false, wing = 'clear') => {
    const wf = wing === 'brown' ? `fill:${C.brownw};fill-opacity:.92` : `fill:${C.wing};fill-opacity:.85`;
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
      <path d="M-14 8l-6 12M-6 9l-2 13M2 9l6 12" style="fill:none;stroke:${C.body};stroke-width:1.6;stroke-linecap:round"/>
      <ellipse cx="14" cy="2" rx="22" ry="9" ${fill(C.body)}/>
      <path d="M2 -5v14M10 -6v16M18 -6v16M26 -4v12" style="stroke:${C.belly};stroke-width:1.2"/>
      <ellipse cx="-12" cy="-1" rx="12" ry="11" ${fill(C.body)}/>
      <path d="M-30 -4c-4 4-4 10 2 12l4-2" ${fill(C.body)}/>
      <ellipse cx="-27" cy="1" rx="7" ry="8" ${fill(C.body)}/>
      <circle cx="-29" cy="-4" r="3.6" style="fill:#c9b98a;stroke:#2a281f;stroke-width:1"/>
      <path d="M-26 8l10 7" style="stroke:${C.body};stroke-width:2;stroke-linecap:round"/>
      <path d="M-14 -10C10 -24 50 -20 62 -6C46 2 14 2 -12 -3Z" style="${wf};stroke:${C.vein};stroke-width:1.1"/>
      <path d="M-8 -8C14 -14 38 -14 56 -7M6 -12l4 8M24 -15l2 10M40 -14l0 9" style="fill:none;stroke:${C.vein};stroke-width:.8"/>
    </g>`;
  };
  // a cicada on a trunk seen from above, head up; (x, y) = middle
  const cicadaTop = (x, y, s = 1, wing = 'clear') => {
    const wf = wing === 'brown' ? `fill:${C.brownw};fill-opacity:.92` : `fill:${C.wing};fill-opacity:.85`;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="8" rx="9" ry="20" ${fill(C.body)}/>
      <path d="M-2 -10C-16 0 -18 30 -9 46C-4 38 -2 18 -1 -6Z" style="${wf};stroke:${C.vein};stroke-width:1"/>
      <path d="M2 -10C16 0 18 30 9 46C4 38 2 18 1 -6Z" style="${wf};stroke:${C.vein};stroke-width:1"/>
      <ellipse cx="0" cy="-14" rx="11" ry="9" ${fill(C.body)}/>
      <ellipse cx="0" cy="-25" rx="12" ry="5" ${fill(C.body)}/>
      <circle cx="-12" cy="-25" r="4" style="fill:#c9b98a;stroke:#2a281f;stroke-width:1"/><circle cx="12" cy="-25" r="4" style="fill:#c9b98a;stroke:#2a281f;stroke-width:1"/>
      <path d="M-8 -12l-12 -6M8 -12l12 -6M-8 -4l-13 4M8 -4l13 4" style="stroke:${C.body};stroke-width:1.6;stroke-linecap:round"/>
    </g>`;
  };
  // a cicada larva (nymph), side view facing left; (x, y) = middle
  const larva = (x, y, s = 1, flip = false, c = '#a8794a') => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
      <path d="M-10 8l-8 8M-2 9l-3 10M6 9l5 9" style="fill:none;stroke:#6e4c2c;stroke-width:2;stroke-linecap:round"/>
      <path d="M-8 9l-12 2l-4 -4" style="fill:none;stroke:#6e4c2c;stroke-width:2.6;stroke-linecap:round"/>
      <ellipse cx="10" cy="2" rx="16" ry="9" ${fill(c)}/>
      <path d="M4 -6v15M11 -7v17M18 -5v14" style="stroke:#7a5532;stroke-width:1"/>
      <ellipse cx="-8" cy="0" rx="11" ry="9" ${fill(c)}/>
      <ellipse cx="-20" cy="2" rx="6" ry="7" ${fill(c)}/>
      <circle cx="-21" cy="-1" r="2.2" style="fill:#3d2b1a"/>
    </g>`;
  const note = (x, y, s = 1, c = '#e09d62') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="5" ry="4" transform="rotate(-20)" style="fill:${c}"/><path d="M4 -1v-16l7 4" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round"/></g>`;
  const waves = (x, y, n = 3, dir = 1, c = '#e09d62') => Array.from({ length: n }, (_, i) => {
    const r = 8 + i * 7;
    return `<path d="M${x + dir * r * 0.5} ${y - r}q${dir * r * 0.9} ${r} 0 ${2 * r}" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round"/>`;
  }).join('');
  const trunk = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${fill(C.bark)}/><path d="M${x + w * 0.3} ${y + 8}v${h * 0.3}M${x + w * 0.7} ${y + h * 0.4}v${h * 0.35}M${x + w * 0.5} ${y + h * 0.15}v${h * 0.2}" style="stroke:${C.bark2};stroke-width:2;stroke-linecap:round"/>`;
  const crown = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" ${fill(C.leaf)}/><circle cx="${x - r * 0.7}" cy="${y + r * 0.3}" r="${r * 0.7}" ${fill(C.leaf)}/><circle cx="${x + r * 0.7}" cy="${y + r * 0.3}" r="${r * 0.7}" ${fill(C.leaf)}/>`;
  const sun = (x, y, r = 11) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return `<path d="M${(x + c * (r + 3)).toFixed(1)} ${(y + s * (r + 3)).toFixed(1)}L${(x + c * (r + 8)).toFixed(1)} ${(y + s * (r + 8)).toFixed(1)}" style="stroke:#e5b844;stroke-width:2;stroke-linecap:round"/>`; }).join('')}`;
  const moon = (x, y, r = 10) => `<path d="M${x} ${y - r}a${r} ${r} 0 1 0 ${r * 0.9} ${r * 1.4}a${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.9} ${-r * 1.4}Z" style="fill:#f0e2b0"/>`;
  const kid = (x, y, s = 1, shirt = 'yellow', hair = 'short') => `<g transform="translate(${x} ${y}) scale(${s})">
    ${hair === 'pony' ? `<path d="M12 -70c10 2 12 12 8 20" style="fill:none;stroke:#3a2e24;stroke-width:5;stroke-linecap:round"/>` : ''}
    <circle class="pale" cx="0" cy="-62" r="16"/><path d="M-16 -64c2 -14 30 -14 32 0c-6 -6 -24 -8 -32 0Z" style="fill:#3a2e24"/><circle class="ln thin" cx="0" cy="-62" r="16"/>
    <path class="ln thin" d="M-6 -60h1M5 -60h1M-4 -54c3 2 5 2 8 0"/>
    <path class="${shirt}" d="M-18 -44h36l6 44h-48Z"/><path class="ln thin" d="M-18 -44h36l6 44h-48Z"/></g>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r / 2} ${y}l${r / 3} ${r / 3}l${r / 1.6} ${-r / 1.6}" style="fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round"/>`;
  const no = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l${-r / 1.2} ${r / 1.2}" style="stroke:#fff;stroke-width:2.4;stroke-linecap:round"/>`;
  const ground = (y, w = 320, h = 60) => `<rect x="0" y="${y}" width="${w}" height="${h}" ${fill(C.soil)}/>${[30, 90, 150, 210, 270].map((gx, i) => `<circle cx="${gx}" cy="${y + 14 + (i % 2) * 22}" r="2.2" ${fill(C.soil2)}/>`).join('')}`;

  // simple bug shapes for the relatives picture; (x, y) = middle, top view
  const bugTop = (x, y, s, body, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-8 -4l-12 -8M8 -4l12 -8M-8 4l-13 2M8 4l13 2M-7 12l-11 10M7 12l11 10" style="stroke:#3d3a30;stroke-width:1.8;stroke-linecap:round"/>
      ${body}${extra}</g>`;
  const shieldBug = (x, y, s = 1) => bugTop(x, y, s, `<path d="M0 -18C14 -18 16 -6 14 4L0 26L-14 4C-16 -6 -14 -18 0 -18Z" class="green"/><path d="M-10 -6h20L0 14Z" style="fill:#2e6b4e"/><ellipse cx="0" cy="-20" rx="7" ry="5" class="green"/>`);
  const aphid = (x, y, s = 1) => bugTop(x, y, s, `<ellipse cx="0" cy="4" rx="11" ry="15" style="fill:#8fbf6a"/><ellipse cx="0" cy="-14" rx="6" ry="5" style="fill:#8fbf6a"/><path d="M-6 14l-4 8M6 14l4 8" style="stroke:#5d8a3e;stroke-width:2.4;stroke-linecap:round"/>`);
  const strider = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-6 0l-30 -14M6 0l30 -14M-4 4l-40 22M4 4l40 22M-3 -6l-10 -12M3 -6l10 -12" style="fill:none;stroke:#3d3a30;stroke-width:1.6;stroke-linecap:round"/>
      <ellipse cx="0" cy="0" rx="4" ry="16" ${fill('#5a4b3a')}/></g>`;
  const leafShape = (x, y, s = 1, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C14 -14 40 -14 54 0C40 14 14 14 0 0Z" ${fill(C.leaf)}/>`;
  // a branch cross-section showing the water pipe (xylem)
  const pipe = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" style="fill:#dceef4;stroke:#6a98bd;stroke-width:1.6"/>`;
  const drop = (x, y, s = 1, c = '#6a98bd') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -8C4 -2 6 2 6 5a6 6 0 0 1 -12 0C-6 2 -4 -2 0 -8Z" style="fill:${c}"/>`;
  const egg = (x, y, r = 0, c = '#f3e7c4') => `<ellipse cx="${x}" cy="${y}" rx="2.4" ry="5.6" transform="rotate(${r} ${x} ${y})" style="fill:${c};stroke:#b8962f;stroke-width:.8"/>`;

  // the hind pair of wings, peeking out from under the fore wings (top view)
  const hind = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 -4C-26 0 -30 22 -20 30C-12 22 -6 10 -2 0Z" style="fill:${c};fill-opacity:.8;stroke:#5f6b66;stroke-width:1"/><path d="M4 -4C26 0 30 22 20 30C12 22 6 10 2 0Z" style="fill:${c};fill-opacity:.8;stroke:#5f6b66;stroke-width:1"/></g>`;

  // ---------- いちばん上 ----------
  F['cicada-basics'] = {
    alt: 'セミは カメムシの なかま。はりの ような くちを きに さして、きの なかの みずの とおりみちの しるを すう。めは いつつ、はねは 4まい',
    box: '0 0 320 220',
    svg: `${trunk(208, 0, 70, 220)}
      ${pipe(240, 0, 10, 220)}
      ${[30, 80, 130, 180].map(y => A(`M245 ${y + 30}V${y}`)).join('')}
      ${cicada(130, 104, 1.6, true)}
      <path d="M186 118L242 122" style="stroke:#3d3a30;stroke-width:2.6;stroke-linecap:round"/>
      ${T(110, 30, 'はりの ような くち', 'tx')}${A('M130 38L210 114')}
      ${T(90, 180, 'カメムシの なかま', 'tx-b')}
      <rect x="196" y="186" width="118" height="24" rx="6" class="pale"/>${T(255, 203, 'みずの とおりみち', 'tx-k')}`,
  };

  // ---------- セミは、カメムシの仲間 ----------
  F['cb-relatives'] = {
    alt: 'セミは カメムシもくの なかま。カメムシ、アブラムシ、アメンボも おなじ なかま',
    box: '0 0 320 200',
    svg: `<rect x="8" y="8" width="304" height="184" rx="18" style="fill:#f0e2b0;fill-opacity:.55;stroke:#b0835a;stroke-width:1.6;stroke-dasharray:6 5"/>
      ${T(160, 32, 'カメムシもくの なかま', 'tx-b')}
      ${cicadaTop(70, 102, 0.85)}${T(70, 168, 'セミ', 'tx')}
      ${shieldBug(140, 98, 1.3)}${T(140, 168, 'カメムシ', 'tx')}
      ${aphid(204, 100, 1.1)}${T(204, 168, 'アブラムシ', 'tx')}
      ${strider(270, 100, 0.9)}${T(270, 168, 'アメンボ', 'tx')}`,
  };

  F['cb-beak'] = {
    alt: 'カメムシもくの むしは、はりの ような ほそい くちで しょくぶつの しるを すう',
    box: '0 0 320 180',
    svg: `${trunk(220, 0, 80, 180)}
      <g transform="translate(118 90) scale(2.4)">
        <ellipse cx="0" cy="0" rx="16" ry="14" ${fill(C.body)}/>
        <circle cx="-6" cy="-8" r="5" style="fill:#c9b98a;stroke:#2a281f;stroke-width:.6"/>
        <path d="M8 2L42 8" style="stroke:#3d3a30;stroke-width:1.6;stroke-linecap:round"/>
      </g>
      ${T(110, 162, 'セミの あたま（よこ）', 'tx')}
      ${T(180, 50, 'はりの ような くち', 'tx-s')}${A('M190 58L214 104')}
      ${drop(238, 118, 1)}${T(260, 150, 'しる', 'tx-w')}`,
  };

  F['cb-no-jaws'] = {
    alt: 'バッタは あごで はを かみきる。セミには あごが なく、はりを さして すう',
    box: '0 0 320 180',
    svg: `${ln('M160 16V164', 'ln thin s-soft dash')}
      ${leafShape(20, 80, 1.6, -10)}
      <g transform="translate(110 92)"><ellipse cx="0" cy="0" rx="18" ry="16" style="fill:#8fbf6a"/><circle cx="-4" cy="-6" r="4" style="fill:#3d3a30"/>
        <path d="M-14 6l-10 4l2 6M-14 12l-8 8" style="fill:none;stroke:#3d3a30;stroke-width:2.4;stroke-linecap:round"/></g>
      ${T(80, 150, 'バッタ：あごで かむ', 'tx')}
      ${trunk(274, 20, 40, 140)}
      ${cicada(226, 90, 0.9, true)}
      <path d="M250 98L276 100" style="stroke:#3d3a30;stroke-width:2;stroke-linecap:round"/>
      ${T(236, 150, 'セミ：さして すう', 'tx')}
      ${ok(236, 30, 9)}${T(236, 60, 'セミは こっち', 'tx-s')}`,
  };

  // ---------- 食べものは、道管液 ----------
  F['cb-xylem'] = {
    alt: 'きは ねから すった みずを、どうかんと いう くだで はまで はこぶ。セミは この くだに くちを さして しるを すう',
    box: '0 0 320 230',
    svg: `${crown(160, 40, 34)}
      ${trunk(140, 54, 40, 136)}${ground(190, 320, 40)}
      <path d="M160 190c-10 14 -40 20 -70 24M160 190c10 14 40 20 74 22M160 190v32" style="fill:none;stroke:${C.root};stroke-width:6;stroke-linecap:round"/>
      ${pipe(155, 44, 10, 160)}
      ${[180, 140, 100, 60].map(y => A(`M160 ${y + 22}V${y}`)).join('')}
      ${drop(110, 214, 1)}${drop(214, 214, 1)}
      ${cicada(96, 120, 0.9, true)}
      <path d="M120 128L156 128" style="stroke:#3d3a30;stroke-width:2;stroke-linecap:round"/>
      ${T(240, 40, 'はっぱ', 'tx')}${T(250, 130, 'どうかん', 'tx-b')}${A('M226 126H170')}
      ${T(250, 150, '（みずの くだ）', 'tx-s')}
      ${T(270, 212, 'ねから みず', 'tx-k')}`,
  };

  F['cb-pump'] = {
    alt: 'どうかんの しるは うえへ ひっぱられて いるので、セミは くちの なかの ポンプを おおきな きんにくで うごかして すいあげる',
    box: '0 0 320 190',
    svg: `${pipe(250, 0, 22, 190)}
      ${A('M261 170V120')}${A('M261 70V20')}
      ${T(196, 150, 'うえへ', 'tx-s')}${T(196, 164, 'ひっぱられる', 'tx-s')}
      <path d="M40 100h80" style="stroke:#3d3a30;stroke-width:3"/>
      <ellipse cx="80" cy="100" rx="56" ry="40" style="fill:#e6dcc2;stroke:#3d3a30;stroke-width:2"/>
      <ellipse cx="80" cy="100" rx="22" ry="14" style="fill:#dceef4;stroke:#6a98bd;stroke-width:2"/>
      <path d="M80 86V56M68 58h24" style="stroke:${C.muscle};stroke-width:8;stroke-linecap:round"/>
      <path d="M102 100H250" style="stroke:#3d3a30;stroke-width:3"/>
      ${A('M230 92H130')}
      ${T(80, 40, 'おおきな きんにく', 'tx')}
      ${T(80, 162, 'くちの なかの ポンプ', 'tx')}
      ${T(180, 84, 'しる', 'tx-s')}`,
  };

  F['cb-pee'] = {
    alt: 'セミの たべものは しるだけ。だから だす ものも おしっこだけで、うんちは でない',
    box: '0 0 320 180',
    svg: `${trunk(20, 0, 60, 180)}
      ${cicadaTop(108, 70, 0.9)}
      ${drop(110, 128, 1.1)}${drop(116, 150, 0.9)}${drop(104, 168, 0.8)}
      ${T(220, 50, 'たべもの：しるだけ', 'tx')}
      ${T(220, 96, 'だす もの', 'tx-b')}
      ${T(220, 124, 'おしっこ', 'tx')}${ok(280, 120, 9)}
      ${T(220, 152, 'うんち', 'tx')}${no(280, 148, 9)}`,
  };

  // ---------- 共生 ----------
  F['cb-symbiont'] = {
    alt: 'セミの おなかの なかに すむ 2しゅるいの さいきんが、しるに たりない えいようを つくる',
    box: '0 0 320 200',
    svg: `<ellipse cx="140" cy="100" rx="120" ry="64" style="fill:#e6dcc2;stroke:#3d3a30;stroke-width:3"/>
      <ellipse cx="120" cy="104" rx="44" ry="30" style="fill:#f3c9b8;stroke:#c9634e;stroke-width:1.6"/>
      ${[[100, 96], [114, 112], [130, 94], [140, 112], [108, 120], [124, 84]].map(([a, b], i) => i % 2 ? `<ellipse cx="${a}" cy="${b}" rx="6" ry="3" style="fill:#8f83bf"/>` : `<circle cx="${a}" cy="${b}" r="3.6" style="fill:#2e8a63"/>`).join('')}
      ${drop(220, 70, 1.2)}${A('M216 86L170 100')}
      <rect x="196" y="122" width="52" height="22" rx="6" class="yellow"/>${T(222, 138, 'えいよう', 'tx-k')}
      ${A('M164 116L196 128')}
      ${T(120, 26, 'セミの おなか', 'tx')}
      ${T(120, 186, 'すんで いる さいきん', 'tx-s')}${A('M120 176L120 136')}
      ${T(270, 66, 'しる', 'tx-s')}`,
  };

  F['cb-fungus'] = {
    alt: 'アブラゼミや ツクツクボウシなどでは、さいきんの かわりに、セミに きせいする きのこ、とうちゅうかそうに ちかい きんが すんで いた',
    box: '0 0 320 200',
    svg: `${ln('M160 16V184', 'ln thin s-soft dash')}
      <g transform="translate(80 120)">
        ${larva(0, 20, 1, false, '#c9a678')}
        <path d="M-18 10C-22 -20 -18 -50 -12 -70" style="fill:none;stroke:#e09d62;stroke-width:4;stroke-linecap:round"/>
        <ellipse cx="-12" cy="-74" rx="6" ry="12" style="fill:#e09d62"/>
      </g>
      ${T(80, 26, 'セミタケ（きのこ）', 'tx')}
      ${T(80, 182, 'セミを ころす', 'tx-s')}
      <ellipse cx="240" cy="110" rx="62" ry="40" style="fill:#e6dcc2;stroke:#3d3a30;stroke-width:2.4"/>
      ${[[220, 100], [236, 116], [252, 98], [264, 118], [228, 126]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" style="fill:#e09d62"/>`).join('')}
      ${T(240, 26, 'しんせきの きん', 'tx')}
      ${T(240, 182, 'セミを いかす', 'tx-s')}
      ${A('M128 70C150 56 178 56 200 74')}`,
  };

  // ---------- さなぎにならない一生 ----------
  F['cb-lifecycle'] = {
    alt: 'セミは さなぎに ならない。たまご、ようちゅう、せいちゅうの じゅんに そだつ。チョウは さなぎに なる',
    box: '0 0 320 200',
    svg: `${T(30, 30, 'セミ', 'tx-b', 'start')}
      <g>${egg(40, 74, 20)}${egg(48, 72, 20)}${egg(56, 70, 20)}</g>${T(48, 104, 'たまご', 'tx')}
      ${A('M74 72H104')}
      ${larva(140, 72, 0.9)}${T(140, 104, 'ようちゅう', 'tx')}
      ${A('M180 72H210')}
      ${cicada(256, 72, 0.8)}${T(256, 104, 'せいちゅう', 'tx')}
      ${ln('M10 122H310', 'ln thin s-soft dash')}
      ${T(30, 146, 'チョウ', 'tx', 'start')}
      ${T(100, 176, 'たまご', 'tx-s')}${T(150, 176, 'いもむし', 'tx-s')}
      <ellipse cx="206" cy="160" rx="9" ry="16" style="fill:#c4a35a"/>${T(206, 192, 'さなぎ', 'tx-s')}
      ${T(260, 176, 'チョウ', 'tx-s')}
      ${no(206, 140, 8)}${T(230, 146, 'セミには ない', 'tx-s', 'start')}`,
  };

  F['cb-life-where'] = {
    alt: 'たまごは えだの なかで ふゆを こし、ようちゅうは つちの なかで なんねんも そだち、せいちゅうは きの うえで なく',
    box: '0 0 320 230',
    svg: `<rect x="0" y="0" width="320" height="150" ${fill(C.sky)}/>${crown(150, 40, 36)}${trunk(136, 60, 28, 90)}${ground(150, 320, 80)}
      <path d="M164 70L240 50" style="stroke:#b8a58a;stroke-width:8;stroke-linecap:round"/>${egg(200, 60, -14)}${egg(214, 56, -14)}
      ${cicadaTop(150, 110, 0.5)}
      ${larva(150, 196, 0.8, false, '#e6cfa0')}
      <path d="M150 150c0 14 -10 22 -30 30M150 150c4 16 20 22 48 26" style="fill:none;stroke:${C.root};stroke-width:5;stroke-linecap:round"/>
      ${T(270, 40, 'たまご：えだ', 'tx')}
      ${T(60, 110, 'せいちゅう', 'tx')}${T(60, 128, '：きの うえ', 'tx')}
      ${T(250, 200, 'ようちゅう', 'tx-k')}${T(250, 218, '：つちの なか', 'tx-k')}`,
  };

  F['cb-eggs-where'] = {
    alt: 'クマゼミや ツクツクボウシは かれえだに、アブラゼミや ヒグラシは いきた きの かわに たまごを うむ',
    box: '0 0 320 200',
    svg: `${ln('M160 16V184', 'ln thin s-soft dash')}
      <path d="M20 90L140 60" style="stroke:#b8a58a;stroke-width:12;stroke-linecap:round"/>
      ${[40, 62, 84, 106].map((x, i) => egg(x, 85 - i * 5.5, -14)).join('')}
      ${cicada(96, 128, 0.7, true)}
      <path d="M118 124L104 82" style="stroke:#3d3a30;stroke-width:1.6"/>
      ${T(80, 26, 'かれえだ', 'tx-b')}${T(80, 178, 'クマゼミ・ツクツクボウシ', 'tx-s')}
      ${trunk(200, 30, 80, 130)}
      ${[60, 80, 100].map(y => egg(240, y, 0)).join('')}
      ${T(240, 26, 'いきた きの かわ', 'tx-b')}${T(240, 178, 'アブラゼミ・ヒグラシ', 'tx-s')}`,
  };

  F['cb-egg-count'] = {
    alt: '1ぴきの メスが うむ たまごの かず。ニイニイゼミ 800こ、ミンミンゼミ 530こ、ツクツクボウシ 400こ、アブラゼミ 300こ くらい',
    box: '0 0 320 190',
    svg: (() => {
      const rows = [['ニイニイゼミ', 800], ['ミンミンゼミ', 530], ['ツクツクボウシ', 400], ['アブラゼミ', 300]];
      return rows.map(([n, v], i) => {
        const y = 36 + i * 38;
        return `${T(110, y + 5, n, 'tx', 'end')}<rect x="120" y="${y - 10}" width="${v * 0.19}" height="20" rx="4" class="yellow"/>${T(126 + v * 0.19, y + 5, v + 'こ', 'tx', 'start')}`;
      }).join('') + T(160, 182, '1ぴきの メスが うむ かず（だいたい）', 'tx-s');
    })(),
  };

  F['cb-egg-rain'] = {
    alt: 'たまごは かれえだの なかで ふゆを こす。クマゼミの たまごは、つゆの あめで しめると かえり、ようちゅうは しめった つちに もぐる',
    box: '0 0 320 210',
    svg: `<rect x="0" y="0" width="320" height="150" style="fill:#d6dde2"/>
      ${[30, 70, 110, 150, 190, 230, 270, 300].map((x, i) => `<path d="M${x} ${10 + (i % 3) * 14}l-6 14" style="stroke:#6a98bd;stroke-width:2;stroke-linecap:round"/>`).join('')}
      <path d="M40 90L280 60" style="stroke:#b8a58a;stroke-width:14;stroke-linecap:round"/>
      ${[110, 140, 170].map((x, i) => egg(x, 82 - i * 4, -8)).join('')}
      ${larva(200, 106, 0.5, true, '#f1e4c4')}${larva(230, 120, 0.5, true, '#f1e4c4')}
      ${A('M236 132L250 160')}
      ${ground(150, 320, 60)}
      ${larva(260, 182, 0.55, true, '#e6cfa0')}
      ${T(80, 42, 'あめで しめる', 'tx')}
      ${T(120, 182, 'しめった つちに もぐる', 'tx-k')}`,
  };

  F['cb-molts'] = {
    alt: 'アブラゼミの ようちゅうは、つちの なかで 4かい だっぴして おおきく なる',
    box: '0 0 320 170',
    svg: `${ground(0, 320, 170)}
      ${[0, 1, 2, 3, 4].map(i => larva(36 + i * 62, 80, 0.36 + i * 0.09, false, '#e6cfa0')).join('')}
      ${[0, 1, 2, 3].map(i => `<path d="M${60 + i * 62} 80h${14 + i * 2}" class="arw"/>`).join('')}
      ${[1, 2, 3, 4].map(i => T(67 + (i - 1) * 62, 64, i + 'かい', 'tx-k')).join('')}
      ${T(160, 30, 'だっぴして おおきく なる', 'tx-k')}
      ${T(160, 150, 'つちの なか（アブラゼミ）', 'tx-k')}`,
  };

  // ---------- 体のつくり ----------
  F['cb-eyes'] = {
    alt: 'セミの めは いつつ。りょうわきの おおきな ふくがん ふたつと、あいだの ちいさな たんがん みっつ',
    box: '0 0 320 190',
    svg: `<ellipse cx="160" cy="100" rx="70" ry="44" ${fill(C.body)}/>
      <ellipse cx="160" cy="86" rx="100" ry="24" ${fill(C.body)}/>
      <circle cx="66" cy="86" r="20" style="fill:#c9b98a;stroke:#2a281f;stroke-width:1.4"/>
      <circle cx="254" cy="86" r="20" style="fill:#c9b98a;stroke:#2a281f;stroke-width:1.4"/>
      ${[[150, 78], [170, 78], [160, 64]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" style="fill:#e3aab2;stroke:#c9634e;stroke-width:1"/>`).join('')}
      ${T(66, 30, 'ふくがん', 'tx')}${A('M66 38V62')}
      ${T(254, 30, 'ふくがん', 'tx')}${A('M254 38V62')}
      ${T(160, 30, 'たんがん 3つ', 'tx')}${A('M160 38V56')}
      ${T(160, 168, 'あたまを まえから みた ところ', 'tx-s')}`,
  };

  F['cb-wings'] = {
    alt: 'セミの はねは 4まい。おおくの セミの はねは すきとおって いるが、アブラゼミの はねは あかちゃいろ',
    box: '0 0 320 200',
    svg: `${hind(90, 96, 1.4, '#e6f0f3')}${hind(240, 96, 1.4, '#a07a52')}${cicadaTop(90, 96, 1.4)}${cicadaTop(240, 96, 1.4, 'brown')}
      ${T(90, 180, 'ミンミンゼミなど', 'tx')}${T(240, 180, 'アブラゼミ', 'tx')}
      ${T(90, 22, 'すきとおる', 'tx-s')}${T(240, 22, 'ちゃいろ', 'tx-s')}
      ${T(160, 100, 'はね 4まい', 'tx-s')}`,
  };

  F['cb-species-count'] = {
    alt: 'にほんに すむ セミは 30しゅ あまり、せかいには 3000しゅ いじょう',
    box: '0 0 320 180',
    svg: `${[0, 1, 2].map(i => cicadaTop(40 + i * 22, 70, 0.32)).join('')}
      ${T(62, 120, 'にほん', 'tx')}${T(62, 142, '30しゅ あまり', 'tx-b')}
      ${Array.from({ length: 30 }, (_, i) => cicadaTop(150 + (i % 10) * 16, 34 + Math.floor(i / 10) * 30, 0.22)).join('')}
      ${T(230, 142, 'せかい 3000しゅ いじょう', 'tx')}
      ${T(230, 164, '（にほんの 100ばい いじょう）', 'tx-s')}`,
  };

  // ---------- 光ファイバー ----------
  F['cb-fiber'] = {
    alt: 'でんちゅうから いえに ひく ひかりファイバーの ケーブルに、クマゼミが さんらんかんを さして、なかの ファイバーが きれた',
    box: '0 0 320 190',
    svg: `<rect x="20" y="10" width="14" height="170" class="gray"/>
      <path d="M34 40C120 70 200 70 300 46" style="fill:none;stroke:#3d3a30;stroke-width:6"/>
      <rect x="250" y="40" width="60" height="140" class="pale"/><path d="M244 44L280 16L316 44" class="ln thin"/>
      ${cicada(150, 50, 0.7, true)}
      <path d="M125 54L126 66" style="stroke:#c9634e;stroke-width:2.4"/>
      <circle cx="172" cy="120" r="34" style="fill:#fffdf8;stroke:#5b5a52;stroke-width:1.4"/>
      <rect x="138" y="108" width="68" height="24" style="fill:#3d3a30"/><path d="M138 120h68" style="stroke:#e5b844;stroke-width:3;stroke-dasharray:28 6"/>
      <path d="M170 98L172 122" style="stroke:#c9634e;stroke-width:2.4"/>
      ${T(100, 120, 'きれる', 'tx', 'end')}
      ${T(150, 20, 'クマゼミ', 'tx')}
      ${T(172, 174, 'ケーブルの なか', 'tx-s')}`,
  };

  F['cb-fiber-fix'] = {
    alt: '2007ねんに ケーブルの なかに かべを いれ、2009ねんからは そとの かわを ささらない つよい ざいりょうに した',
    box: '0 0 320 180',
    svg: `${[[80, '2007ねん', 'なかに かべ', true], [240, '2009ねん', 'かわを つよく', false]].map(([x, y, t, wall]) => `
      <circle cx="${x}" cy="90" r="44" style="fill:${wall ? '#3d3a30' : '#5b5a52'};stroke:${wall ? '#3d3a30' : '#e09d62'};stroke-width:${wall ? 2 : 6}"/>
      ${wall ? `<path d="M${x - 30} 70h60" style="stroke:#6a98bd;stroke-width:5"/>` : ''}
      <circle cx="${x}" cy="94" r="5" class="yellow"/>
      <path d="M${x} 24L${x} ${wall ? 64 : 42}" style="stroke:#c9634e;stroke-width:2.4"/>
      ${no(x + 22, 34, 8)}
      ${T(x, 158, y, 'tx-b')}${T(x, 176, t, 'tx-s')}`).join('')}
      ${T(160, 94, 'ファイバー', 'tx-s')}`,
  };

  // ---------- みてみよう ----------
  F['cb-look'] = {
    alt: 'きの みきに とまった セミを、はなれた ところから よこから みる。くちが みきに のびて いるか。まっしたには たたない',
    box: '0 0 320 200',
    svg: `${trunk(40, 0, 60, 200)}
      ${cicada(140, 80, 0.8)}
      <path d="M118 88L98 88" style="stroke:#3d3a30;stroke-width:2"/>
      <circle cx="112" cy="88" r="22" style="fill:none;stroke:#e09d62;stroke-width:2"/>
      ${kid(260, 190, 0.85, 'green')}
      <rect x="236" y="120" width="12" height="10" rx="3" class="gray"/><rect x="250" y="120" width="12" height="10" rx="3" class="gray"/>
      ${A('M232 120L150 92')}
      ${T(200, 30, 'くちは のびて いるかな', 'tx')}
      ${T(120, 170, 'まっしたに', 'tx-s')}${T(120, 184, 'たたない', 'tx-s')}${no(156, 176, 7)}`,
  };

  F['cb-look-wings'] = {
    alt: 'アブラゼミと ミンミンゼミの はねの いろを みくらべる。はねは なんまいに みえるか',
    box: '0 0 320 170',
    svg: `${cicada(90, 80, 1.2, false, 'brown')}${cicada(240, 80, 1.2)}
      ${T(90, 140, 'アブラゼミ', 'tx')}${T(240, 140, 'ミンミンゼミ', 'tx')}
      ${T(160, 24, 'はねの いろは？ なんまい？', 'tx')}
      ${T(160, 162, 'みるだけで くらべよう', 'tx-s')}`,
  };
})();
