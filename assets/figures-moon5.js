// おつきさま（みがき・つづき）: ちきゅうしょうを はじめて かずで はかった ひと、ちきゅうしょうで しょくぶつを さがす（trivia/moon-earthshine.md）、
// ポンゾさっしと かみの つつ（trivia/moon-illusion.md）。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const W = (x, y, s, a = 'middle', size = 11) => `<text x="${x}" y="${y}" text-anchor="${a}" style="fill:#eef0f6;font:700 ${size}px 'Zen Maru Gothic',system-ui,sans-serif">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const SKY = '#1b2440';
  const sky = (x, y, w, h, rx = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${SKY};stroke:var(--line);stroke-width:1"/>`;
  const ground = (x, y, w, h = 18) => `<rect class="green" x="${x}" y="${y}" width="${w}" height="${h}" opacity=".85"/>`;
  const moon = (x, y, r, p) => {
    const dark = `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#4a4f57;stroke:var(--steel);stroke-width:1.2"/>`;
    const q = ((p % 1) + 1) % 1;
    if (Math.abs(q - 0.5) < 0.015) return `${dark}<circle class="pale" cx="${x}" cy="${y}" r="${r}"/>`;
    const k = Math.abs(Math.cos(2 * Math.PI * q)) * r;
    const cres = q < 0.25;
    return `${dark}<path class="pale" d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${k.toFixed(2)} ${r} 0 0 ${cres ? 0 : 1} ${x} ${y - r}Z"/>`;
  };
  // ほそい つき＋うっすら ひかる くらい ところ
  const esMoon = (x, y, r, glow = 0.22) => `${moon(x, y, r, 0.1)}<circle cx="${x}" cy="${y}" r="${r}" style="fill:#9aa3b5;opacity:${glow}"/>`;
  const sun = (x, y, r = 14) => `${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path class="ln s-yellow" style="stroke-width:3" d="M${(x + Math.cos(a) * (r + 4)).toFixed(1)} ${(y + Math.sin(a) * (r + 4)).toFixed(1)}L${(x + Math.cos(a) * (r + 10)).toFixed(1)} ${(y + Math.sin(a) * (r + 10)).toFixed(1)}"/>`; }).join('')}<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/>`;
  const earth = (x, y, r) => `<circle class="blue" cx="${x}" cy="${y}" r="${r}"/><path class="green" d="M${x - r * .6} ${y - r * .45}q${r * .3}-${r * .25} ${r * .55} ${r * .05}t-${r * .1} ${r * .5}q-${r * .4} ${r * .1}-${r * .45}-${r * .55}ZM${x + r * .15} ${y + r * .25}q${r * .3}-${r * .15} ${r * .45} ${r * .15}t-${r * .3} ${r * .3}Z"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>`;
  const cloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="white" d="M-14 6a8 8 0 0 1 2-15a10 10 0 0 1 18-2a8 8 0 0 1 8 17Z"/><path class="ln thin" d="M-14 6a8 8 0 0 1 2-15a10 10 0 0 1 18-2a8 8 0 0 1 8 17Z"/></g>`;
  const looker = (x, y, s = 1, cls = 'orange') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="pale" cx="0" cy="-30" r="8"/><circle class="ln thin" cx="0" cy="-30" r="8"/><path class="ln thin" d="M3 -32h3"/>
    <path class="${cls}" d="M-8 -21h16l2 18h-20Z"/><path class="ln thin" d="M-4 -3v12M4 -3v12"/></g>`;
  const scope = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="ln" d="M-14 0l14-22 14 22M0 -22v22"/><rect class="gray" x="-30" y="-46" width="52" height="14" rx="3" transform="rotate(30 0 -30)"/><rect class="ln thin" x="-30" y="-46" width="52" height="14" rx="3" transform="rotate(30 0 -30)"/></g>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  const q = (x, y) => `<circle class="yellow" cx="${x}" cy="${y}" r="12"/><text class="tx-k" x="${x}" y="${y + 5}" text-anchor="middle">？</text>`;

  F['mn-es-danjon'] = {
    alt: '20せいきのはじめ、フランスのダンジョンがはじめてちきゅうしょうのあかるさをかずではかった。そのあと50ねんちかくつかわれなかった',
    svg: `
      ${sky(10, 18, 140, 140, 10)}${esMoon(80, 70, 28)}
      <path class="ln s-red" d="M80 70v56" style="stroke-width:1.4"/><rect class="pale" x="56" y="120" width="48" height="26" rx="4"/><path class="ln thin" d="M62 140a18 18 0 0 1 36 0"/><path class="ln s-red" d="M80 140l10-12" style="stroke-width:1.6"/>
      ${T(232, 52, 'ダンジョン', 'tx-b')}
      ${T(232, 76, 'フランスの てんもんがくしゃ', 'tx-s')}
      ${T(232, 100, '20せいきの はじめ', 'tx-s')}
      ${T(232, 124, 'はじめて かずで はかる', 'tx-s')}
      ${T(160, 186, 'そのあと 50ねん ちかく ねむって いた', 'tx-s')}`,
  };
  F['mn-es-life'] = {
    alt: '2012ねん、ヨーロッパなんてんてんもんだいはVLTでちきゅうしょうをしらべ、くも・うみ・しょくぶつがあることをよみとった。つきをおおきなかがみにして、ちきゅうをとおくのほしのようにみた',
    svg: `
      ${earth(56, 78, 34)}
      ${esMoon(170, 60, 24)}
      ${scope(280, 150, 1.2)}
      <path class="arw" style="stroke:#5b9bd5" d="M92 72H140"/><path class="arw" style="stroke:#9b7be0" d="M192 74 256 112"/>
      ${T(170, 100, 'おおきな かがみ', 'tx-s')}${T(280, 178, 'VLT', 'tx-s')}
      ${cloud(30, 150, 0.8)}${T(30, 178, 'くも', 'tx-s')}
      <path class="blue" d="M70 152q12-8 24 0t24 0v10h-48Z"/>${T(94, 178, 'うみ', 'tx-s')}
      <path class="green" d="M150 166q4-22 14-24q-2 14-14 24Z"/><path class="green" d="M150 166q-8-16-18-16q4 12 18 16Z"/>${T(150, 178, 'しょくぶつ', 'tx-s')}
      ${T(160, 196, 'ちきゅうを とおくの ほしの ように みる', 'tx-s')}`,
  };
  F['mn-ill-ponzo'] = {
    alt: 'ポンゾさっし。せんろのようにさきがせまくなる2ほんのせんのあいだに、おなじながさのぼうを2ほんおくと、おくのぼうがながくみえる',
    svg: `
      <path class="ln" d="M110 178L150 20M210 178L170 20" style="stroke-width:2.4"/>
      ${[160, 136, 112, 88, 64, 40].map((y, i) => `<path class="ln thin" d="M${118 + i * 6} ${y}H${202 - i * 6}"/>`).join('')}
      <rect class="red" x="130" y="52" width="60" height="9" rx="2"/>
      <rect class="red" x="130" y="146" width="60" height="9" rx="2"/>
      ${T(262, 60, 'おくの ぼう', 'tx-s')}${T(262, 76, 'ながく みえる', 'tx-s')}
      ${T(262, 156, 'てまえの ぼう', 'tx-s')}
      ${T(56, 100, 'どちらも', 'tx-s')}${T(56, 116, 'おなじ ながさ', 'tx-s')}
      ${T(160, 196, 'ポンゾ さっし（やく 100ねん まえ）', 'tx-s')}`,
  };
  F['mn-ill-tube'] = {
    alt: 'かみのつつをとおしてみたり、かがんでまたのあいだからうしろをみたりすると、ちへいせんのつきはそれほどおおきくみえない',
    svg: `
      ${sky(10, 20, 300, 130)}${ground(10, 132, 300)}
      <circle cx="250" cy="108" r="14" class="orange" opacity=".85"/>
      <rect class="pale" x="56" y="96" width="80" height="20" rx="4" transform="rotate(-4 96 106)"/><rect class="ln thin" x="56" y="96" width="80" height="20" rx="4" transform="rotate(-4 96 106)"/>
      <ellipse class="ln thin" cx="140" cy="102" rx="4" ry="10"/>
      ${looker(48, 132, 1)}
      <path class="ln dash thin s-soft" d="M142 102 236 108"/>
      ${W(250, 74, 'けしきを かくす')}
      ${T(160, 172, 'かみの つつで みると', 'tx')}
      ${T(160, 190, 'それほど おおきく みえない', 'tx')}`,
  };})();
