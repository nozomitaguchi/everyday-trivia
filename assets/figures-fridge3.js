// れいぞうこ（3）：れきし（trivia/fridge-history.md）と ことば（trivia/fridge-words.md）
// れきし：ひむろ → こおりの れいぞうこ（うえに こおり、15どくらい）→ パーキンス → リンデと ビール → こおりの はこの うえに のせた ドメルレ
// → みっぺいの モニタートップ → どくの ガスと フロン → にほんの いちごうき → ひろまり → ほうねつパイプが うしろから よこへ → ノンフロン → バトンの ひょう。
// ことば：れいぞう → れいぞうこ 1903 → ラテンごの さむさ → refrigerator 1611 → fridge 1920ねんだい → フランスの フリジデール → おんどの ことば → チルドと パーシャル。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));
  const C = { cold: '#6a98bd', coldL: '#cde2e8', coldD: '#3f6f99', hot: '#c9634e', body: '#f6f7f4', inside: '#e3eff3', wood: '#b0835a', woodL: '#d9b98f', foam: '#f0e2b0', metal: '#a7adb0', warm: '#f6e3d0', green: '#2e8a63', purple: '#8f83bf', yellow: '#e5b844', skin: '#f3d9c2', hair: '#4a3b30', ice: '#e9f4f8' };
  const ln = 'class="ln thin"';
  const panel = (x, y, w, h, fill, o = 0.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`;
  const box = (x, y, w, h, fill, rx = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${fill}"/><rect ${ln} x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const arrow = (x1, y1, x2, y2, c = '#5b5a52', w = 2.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.3;
    const p1 = [x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)];
    const p2 = [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)];
    const bx = x2 - h * 0.7 * Math.cos(a), by = y2 - h * 0.7 * Math.sin(a);
    return `<path d="M${x1} ${y1}L${bx.toFixed(1)} ${by.toFixed(1)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/><path d="M${x2} ${y2}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}Z" style="fill:${c}"/>`;
  };
  const heatH = (x, y, len = 16, dir = 1, c = C.hot) => `<path d="M${x} ${y}q${dir * len / 4} -3 ${dir * len / 2} 0t${dir * len / 2} 0" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round"/>`;
  const flake = (x, y, r = 6, c = C.cold) => `<g transform="translate(${x} ${y})" style="stroke:${c};stroke-width:1.6;stroke-linecap:round">${[0, 60, 120].map(d => `<path transform="rotate(${d})" d="M0 ${-r}V${r}M-2 ${-r + 2}L0 ${-r + 4}L2 ${-r + 2}M-2 ${r - 2}L0 ${r - 4}L2 ${r - 2}"/>`).join('')}</g>`;
  const iceBlock = (x, y, w = 40, h = 26) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${C.ice}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:none;stroke:${C.cold};stroke-width:1.6"/><path d="M${x + 6} ${y + 6}l8 6" style="stroke:#fff;stroke-width:2"/>`;
  const thermo = (x, y, level = 0.5, c = C.hot, h = 46) => `<g transform="translate(${x} ${y})">
    <rect x="-5" y="${-h}" width="10" height="${h}" rx="5" style="fill:#fffdf8"/><rect ${ln} x="-5" y="${-h}" width="10" height="${h}" rx="5"/>
    <rect x="-2.2" y="${-h * level}" width="4.4" height="${h * level}" style="fill:${c}"/>
    <circle cx="0" cy="4" r="7" style="fill:${c}"/><circle ${ln} cx="0" cy="4" r="7"/></g>`;
  // きの こおり れいぞうこ（うえに こおり、したに たべもの）
  const icebox = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="0" width="90" height="130" rx="4" style="fill:${C.wood}"/><rect ${ln} x="0" y="0" width="90" height="130" rx="4"/>
    <rect x="8" y="8" width="74" height="44" rx="2" style="fill:${C.woodL}"/><rect ${ln} x="8" y="8" width="74" height="44" rx="2"/>
    <rect x="8" y="60" width="74" height="62" rx="2" style="fill:${C.woodL}"/><rect ${ln} x="8" y="60" width="74" height="62" rx="2"/>
    <rect x="70" y="24" width="6" height="12" rx="2" style="fill:${C.metal}"/><rect x="70" y="84" width="6" height="14" rx="2" style="fill:${C.metal}"/></g>`;
  // ひと（かんたん）
  const person = (x, y, s = 1, coat = C.cold) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-15 18Q-18 46 -13 58H13Q18 46 15 18Q0 12 -15 18Z" style="fill:${coat}"/><path ${ln} d="M-15 18Q-18 46 -13 58H13Q18 46 15 18Q0 12 -15 18Z"/>
    <circle cx="0" cy="0" r="14" style="fill:${C.skin}"/><circle ${ln} cx="0" cy="0" r="14"/>
    <path d="M-14 -1Q-16 -17 0 -17Q16 -17 14 -1Q8 -9 0 -9Q-8 -9 -14 -1Z" style="fill:${C.hair}"/>
    <circle cx="-5" cy="1" r="1.7" class="coal"/><circle cx="5" cy="1" r="1.7" class="coal"/></g>`;
  // れいぞうこ（まえから）
  const fridge = (x, y, w = 96, h = 160) => {
    const sp = y + h * 0.6;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" style="fill:${C.body}"/><rect ${ln} x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/><path ${ln} d="M${x} ${sp}H${x + w}"/>
      <rect x="${x + w - 14}" y="${y + 18}" width="5" height="34" rx="2.5" style="fill:${C.metal}"/>`;
  };
  // モニタートップ（あしつきの はこの うえに まるい きかい）
  const monitorTop = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-28" y="30" width="56" height="20" rx="10" style="fill:#7d8589"/><rect ${ln} x="-28" y="30" width="56" height="20" rx="10"/>
    <rect x="-20" y="10" width="40" height="22" rx="4" style="fill:#7d8589"/><rect ${ln} x="-20" y="10" width="40" height="22" rx="4"/>
    <rect x="-34" y="50" width="68" height="90" rx="4" style="fill:${C.body}"/><rect ${ln} x="-34" y="50" width="68" height="90" rx="4"/>
    <rect x="18" y="80" width="5" height="18" rx="2" style="fill:${C.metal}"/>
    <path d="M-28 140v14M28 140v14" style="stroke:#5b5a52;stroke-width:4;stroke-linecap:round"/></g>`;

  // ================= れきし =================
  F['fridge-history'] = TL([
    { y: 'むかし', t: 'ひむろ：ふゆの こおりを', t2: 'なつまで しまう', c: 'blue' },
    { y: '1834', t: 'パーキンス：ガスを ちぢめて', t2: 'ひやす きかい', c: 'gray' },
    { y: '1879', t: 'リンデ：ビールの ための', t2: 'れいとうきの かいしゃ', c: 'yellow' },
    { y: '1903', t: 'にほんで こおりの', t2: 'れいぞうこ', c: 'brown' },
    { y: '1913', t: 'ドメルレ：こおりの はこに', t2: 'のせる でんきの きかい', c: 'orange' },
    { y: '1927', t: 'モニタートップ：', t2: 'きかいを とじこめた', c: 'gray' },
    { y: '1928', t: 'フロン：どくの ない', t2: 'れいばい', c: 'purple' },
    { y: '1930', t: 'にほんの いちごうき', t2: 'エスエス1200', c: 'red' },
    { y: '1970', t: '100けんに 89けんが', t2: 'もつ ように', c: 'green' },
    { y: '2002', t: 'ノンフロン：', t2: 'イソブタンへ', c: 'green' },
  ], 'れいぞうこの れきし。ひむろ、1834ねん パーキンス、1879ねん リンデ、1903ねん こおりの れいぞうこ、1913ねん ドメルレ、1927ねん モニタートップ、1928ねん フロン、1930ねん にほんの いちごうき、1970ねん 100けんに 89けん、2002ねん ノンフロン');

  F['fh-himuro'] = {
    alt: 'ひむろは、ふゆの こおりを なつまで しまって おく ちょぞうこ。なつに みやこへ こおりを とどけた',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      <path d="M20 120Q80 60 160 70Q240 60 300 120Z" style="fill:#c9b98f"/><path ${ln} d="M20 120Q80 60 160 70Q240 60 300 120"/>
      <path d="M20 120H300V170H20Z" style="fill:#a98e66"/>
      <path d="M110 120V160H210V120" style="fill:#5f4a36"/>
      ${iceBlock(124, 128, 34, 22)}${iceBlock(164, 128, 34, 22)}
      ${T(160, 40, 'ふゆの こおりを なつまで', 'tx')}${T(160, 182, 'つちの なかの ひむろ', 'tx-s')}
      ${flake(60, 40, 7)}${flake(270, 40, 7)}`,
  };

  F['fh-icebox'] = {
    alt: 'こおりの れいぞうこは きの はこ。うえの だんに こおりを いれ、したの だんに たべものを いれて、こおりの つめたさで ひやした',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${icebox(100, 30, 1.2)}
      ${iceBlock(120, 50, 50, 30)}
      <circle cx="132" cy="140" r="11" style="fill:${C.hot}" opacity="0.85"/><rect x="152" y="128" width="20" height="24" rx="3" style="fill:${C.yellow}"/>
      ${arrow(150, 92, 150, 114, C.cold, 1.8)}${arrow(170, 92, 170, 114, C.cold, 1.8)}
      ${T(50, 76, 'うえ：', 'tx-s')}${T(50, 92, 'こおり', 'tx')}
      ${T(50, 142, 'した：', 'tx-s')}${T(50, 158, 'たべもの', 'tx')}
      ${T(268, 100, 'きの はこ', 'tx-s')}`,
  };

  F['fh-icebox-15'] = {
    alt: 'こおりの れいぞうこの なかは 15どくらいで、10どより ひやすのは むずかしかった。こおりは ときどき たさなければ ならなかった',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${thermo(70, 150, 0.6, C.hot, 100)}${T(70, 186, '15ど くらい', 'tx')}
      <path d="M52 110H88" style="stroke:${C.cold};stroke-width:2;stroke-dasharray:4 3"/>${T(100, 114, '10ど', 'tx-s', 'start')}
      ${T(100, 70, 'ここまで', 'tx-s', 'start')}${T(100, 86, 'さがらない', 'tx-s', 'start')}
      ${iceBlock(200, 40, 60, 36)}${arrow(230, 82, 230, 104, '#5b5a52', 1.6)}
      <path d="M206 122h48q4 0 4 4v4q0 4 -4 4h-48q-4 0 -4 -4v-4q0 -4 4 -4Z" style="fill:${C.ice}"/><path d="M200 140q30 10 60 0" style="fill:none;stroke:${C.cold};stroke-width:2"/>
      ${T(230, 168, 'とけるので', 'tx-s')}${T(230, 184, 'ときどき たす', 'tx-s')}`,
  };

  F['fh-perkins'] = {
    alt: '1834ねんに パーキンスが とった とっきょは「こおりを つくり、えきを ひやす そうち」。ガスを ちぢめて ひやす しくみで、はじめて うごいた きかい',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      ${person(50, 70, 1)}${T(50, 158, 'パーキンス', 'tx-s')}
      <rect x="110" y="70" width="40" height="60" rx="4" style="fill:#7d8589"/><rect ${ln} x="110" y="70" width="40" height="60" rx="4"/>
      <path d="M130 70V44" style="stroke:#5b5a52;stroke-width:5"/><rect x="118" y="36" width="24" height="10" rx="2" style="fill:#5b5a52"/>
      <path d="M150 100H200V130" style="fill:none;stroke:${C.cold};stroke-width:4"/>
      ${iceBlock(186, 130, 40, 26)}
      ${T(240, 60, '1834ねん', 'tx')}${T(240, 80, 'こおりを つくる', 'tx-s')}${T(240, 96, 'きかいの とっきょ', 'tx-s')}
      ${T(130, 158, 'ガスを ちぢめる', 'tx-s')}`,
  };

  F['fh-linde'] = {
    alt: 'リンデは アンモニアを ちぢめて ひやす、たよれる れいとうきを つくった。1879ねんの かいしゃの なかまには ビールを つくる ひとが いた',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      ${person(50, 70, 1, C.green)}${T(50, 158, 'リンデ', 'tx-s')}
      <rect x="96" y="80" width="70" height="56" rx="6" style="fill:#7d8589"/><rect ${ln} x="96" y="80" width="70" height="56" rx="6"/>${T(131, 112, 'アンモニア', 'tx-w')}
      ${arrow(170, 108, 196, 108, C.cold, 2)}
      <ellipse cx="250" cy="74" rx="34" ry="10" style="fill:${C.wood}"/><rect x="216" y="74" width="68" height="64" style="fill:${C.wood}"/><ellipse cx="250" cy="138" rx="34" ry="10" style="fill:${C.wood}"/>
      <path d="M216 74V138M284 74V138" class="ln thin"/><path d="M216 96q34 10 68 0M216 118q34 10 68 0" style="fill:none;stroke:#7a5634;stroke-width:2"/>
      ${flake(250, 104, 9)}${T(250, 166, 'ビールの たる', 'tx-s')}
      ${T(160, 40, '1879ねん かいしゃを つくる', 'tx')}`,
  };

  F['fh-domelre'] = {
    alt: '1913ねんの ドメルレは、こおりの はこの うえに のせて、コンセントに さすだけで つかえた。こおりを つくる さらも はじめて ついた',
    box: '0 0 320 222',
    svg: `${panel(4, 4, 312, 214, '#ffffff', 0.5)}
      <rect x="90" y="24" width="90" height="34" rx="4" style="fill:#7d8589"/><rect ${ln} x="90" y="24" width="90" height="34" rx="4"/>${T(135, 46, 'きかい', 'tx-w')}
      ${icebox(90, 58, 1)}
      <path d="M180 40Q220 40 230 100T270 170" style="fill:none;stroke:#5b5a52;stroke-width:2.5"/>
      <rect x="262" y="166" width="22" height="16" rx="3" style="fill:#fffdf8"/><rect ${ln} x="262" y="166" width="22" height="16" rx="3"/>
      ${T(270, 60, 'のせて', 'tx-s')}${T(270, 76, 'さすだけ', 'tx-s')}
      <rect x="24" y="110" width="50" height="16" rx="2" style="fill:${C.metal}"/>${[0, 1, 2, 3].map(i => `<rect x="${28 + i * 11}" y="113" width="8" height="10" style="fill:${C.ice}"/>`).join('')}
      ${T(49, 100, 'こおりの さら', 'tx-s')}${T(135, 210, '1913ねん ドメルレ', 'tx-s')}`,
  };

  F['fh-monitor-top'] = {
    alt: '1927ねん、ジーイーの ステーンストラップが きかいを とじこめた れいぞうこを つくった。うえの まるい きかいが ぐんかん モニターの ほうだいに にて いたので、モニタートップと よばれた',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, '#ffffff', 0.5)}
      ${monitorTop(90, 20, 1.1)}
      ${T(90, 200, 'モニタートップ', 'tx-s')}
      <path d="M180 140H300L290 160H190Z" style="fill:#8e979b"/><rect x="226" y="112" width="34" height="28" rx="12" style="fill:#7d8589"/><path d="M260 124H290" style="stroke:#5b5a52;stroke-width:4"/>
      <path d="M170 172q20 -6 40 0t40 0t40 0" style="fill:none;stroke:${C.cold};stroke-width:2"/>
      ${T(240, 196, 'ぐんかん モニター', 'tx-s')}
      ${T(240, 60, 'まるい ところが', 'tx-s')}${T(240, 76, 'にて いる', 'tx-s')}
      <path d="M126 50Q180 40 240 108" style="fill:none;stroke:${C.yellow};stroke-width:2;stroke-dasharray:4 3"/>`,
  };

  F['fh-cfc'] = {
    alt: 'むかしの れいばいは アンモニアなど どくの ある ガスで、1920ねんだいに もれて ひとが なくなる じこが あった。1928ねん ミジリーが フロンを つくった',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      <rect x="30" y="50" width="70" height="90" rx="10" style="fill:#d8d8d0"/><rect ${ln} x="30" y="50" width="70" height="90" rx="10"/>
      <path d="M55 74l20 20M75 74l-20 20" style="stroke:${C.hot};stroke-width:4;stroke-linecap:round"/>${T(65, 124, 'どく', 'tx')}
      ${T(65, 40, 'むかしの ガス', 'tx-s')}${T(65, 166, 'もれると あぶない', 'tx-s')}
      ${arrow(110, 95, 150, 95, '#5b5a52', 2)}${T(130, 80, '1928', 'tx-s')}
      <rect x="160" y="50" width="70" height="90" rx="10" style="fill:${C.purple}" opacity="0.7"/><rect ${ln} x="160" y="50" width="70" height="90" rx="10"/>
      ${T(195, 100, 'フロン', 'tx-k')}${T(195, 40, 'どくが ない', 'tx-s')}
      ${person(272, 80, 0.95, C.purple)}${T(272, 166, 'ミジリー', 'tx-s')}`,
  };

  F['fh-ss1200'] = {
    alt: '1930ねん、しばうらせいさくしょ（いまの とうしば）が にほんで はじめての いえの でんき れいぞうこ エスエス1200を つくった。125リットル、157キロ、720えんで、ぎんこういんの はじめの きゅうりょうの 10ばい いじょう',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, '#ffffff', 0.5)}
      ${monitorTop(80, 16, 1.1)}${T(80, 200, 'エスエス1200', 'tx-s')}
      ${T(230, 40, '1930ねん', 'tx')}
      ${T(230, 66, '125リットル', 'tx-s')}${T(230, 84, '157キロ', 'tx-s')}
      ${T(230, 112, '720えん', 'tx')}
      ${T(230, 136, 'はじめの きゅうりょう', 'tx-s')}${T(230, 152, '70えんの 10ばい いじょう', 'tx-s')}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${172 + i * 12}" y="164" width="9" height="16" rx="2" style="fill:${C.yellow}"/>`).join('')}`,
  };

  F['fh-spread'] = {
    alt: 'でんき れいぞうこを もつ いえは、1957ねんに 100けんに 3けんくらい（2.8パーセント）、1970ねんに 100けんに 89けん（89.1パーセント）',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <path d="M40 160H290" class="ln"/>
      <rect x="80" y="${160 - 2.8 * 1.3}" width="50" height="${2.8 * 1.3}" style="fill:${C.green}"/>
      <rect x="190" y="${160 - 89.1 * 1.3}" width="50" height="${89.1 * 1.3}" style="fill:${C.green}"/>
      ${T(105, 140, '100けんに', 'tx-s')}${T(105, 154, '3けん くらい', 'tx-s')}${T(215, 30, '100けんに 89けん', 'tx-s')}
      ${T(105, 180, '1957ねん', 'tx-s')}${T(215, 180, '1970ねん', 'tx-s')}
      ${T(60, 60, 'れいぞうこの', 'tx-s', 'start')}${T(60, 76, 'ある いえ', 'tx-s', 'start')}`,
  };

  F['fh-toshiba-steps'] = {
    alt: 'とうしばの「にほんで はじめて」。1959ねん しもとりの みずを じどうで じょうはつ、1966ねん れいきゃくきを 2つに、1978ねん うしろの ほうねつパイプを なくした、1988ねん じどうで こおりを つくる',
    box: '0 0 320 220',
    svg: `${panel(4, 4, 312, 212, '#ffffff', 0.5)}
      ${[['1959', 'しもとりの みずを じょうはつ', C.cold], ['1966', 'れいきゃくきを 2つに', C.coldD], ['1978', 'うしろの パイプを なくした', C.hot], ['1988', 'じどうで こおりを つくる', C.yellow]].map(([y, s, c], i) => `
        <rect x="16" y="${18 + i * 50}" width="288" height="40" rx="6" style="fill:${c}" opacity="0.15"/>
        ${T(60, 43 + i * 50, y + 'ねん', 'tx', 'middle')}${T(108, 43 + i * 50, s, 'tx-s', 'start')}`).join('')}`,
  };

  F['fh-pipe-moved'] = {
    alt: 'むかしの れいぞうこは うしろに くねくねの ほうねつパイプが でて いた。1978ねんに うしろの パイプを なくした かたちが でて、いまは よこの かべの なかに パイプが ある',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <rect x="40" y="30" width="90" height="140" rx="6" style="fill:${C.body}"/><rect ${ln} x="40" y="30" width="90" height="140" rx="6"/>
      <path d="M50 44h70v14h-70v14h70v14h-70v14h70v14h-70v14h70v14h-70" style="fill:none;stroke:#2a2924;stroke-width:2.2"/>
      ${T(85, 22, 'むかし：うしろ', 'tx-s')}${T(85, 190, 'うしろから みた', 'tx-s')}
      ${arrow(140, 100, 170, 100, '#5b5a52', 1.8)}
      ${fridge(190, 30, 90, 140)}
      <path d="M196 40V160" style="stroke:${C.hot};stroke-width:3;stroke-dasharray:6 4"/><path d="M274 40V160" style="stroke:${C.hot};stroke-width:3;stroke-dasharray:6 4"/>
      ${heatH(282, 80, 14, 1)}${heatH(282, 110, 14, 1)}
      ${T(235, 22, 'いま：よこの かべの なか', 'tx-s')}${T(235, 190, 'まえから みた', 'tx-s')}`,
  };

  F['fh-nonfron'] = {
    alt: '1987ねん モントリオールぎていしょで フロンを へらす ことに なった。にほんの いえの れいぞうこは 1993ねんから だいたいフロン、2002ねんから イソブタンの ノンフロンへ',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      <path d="M30 100H290" class="ln thin s-soft"/>
      ${[[46, '1987', 'せかいで', 'やくそく', C.yellow], [122, '1993', 'だいたい', 'フロンへ', C.cold], [198, '1995', 'フロンを', 'やめる', C.purple], [274, '2002', 'ノンフロン', 'へ', C.green]].map(([x, y, a, b, c]) => `
        <circle cx="${x}" cy="100" r="9" style="fill:${c}"/><circle ${ln} cx="${x}" cy="100" r="9"/>
        ${T(x, 80, y, 'tx')}${T(x, 128, a, 'tx-s')}${b ? T(x, 144, b, 'tx-s') : ''}`).join('')}`,
  };

  F['fh-relay'] = {
    alt: 'すこしずつ いまの かたちに した ひとたちの バトン。こおりの はこ、ガスを ちぢめる きかい、でんきで うごかす、きかいを とじこめる、どくの ない ガス、にほんで つくる、ノンフロン',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${[['こおりの はこ', C.wood], ['ちぢめる きかい', '#7d8589'], ['でんきで うごく', C.yellow], ['とじこめる', '#7d8589'], ['どくの ない ガス', C.purple], ['にほんで つくる', C.hot], ['ノンフロン', C.green]].map(([s, c], i) => {
        const col = i % 2, row = Math.floor(i / 2);
        const x = col ? 200 : 60, y = 30 + row * 44;
        return `<circle cx="${x - 36}" cy="${y}" r="10" style="fill:${c}"/><circle ${ln} cx="${x - 36}" cy="${y}" r="10"/>${T(x - 20, y + 5, s, 'tx-s', 'start')}${T(x - 36, y + 4, String(i + 1), 'tx-w')}`;
      }).join('')}`,
  };

  F['fh-look'] = {
    alt: 'れいとうしつの こおりを つくる ところを みる。むかしの くらしの てんじで こおりの れいぞうこを みかけたら、こおりを いれる うえの だんと たべものを いれる したの だんを みくらべる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <rect x="30" y="40" width="110" height="80" rx="6" style="fill:${C.inside}"/><rect ${ln} x="30" y="40" width="110" height="80" rx="6"/>
      <rect x="44" y="70" width="80" height="22" rx="3" style="fill:#fffdf8"/><rect ${ln} x="44" y="70" width="80" height="22" rx="3"/>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="${48 + i * 15}" y="74" width="11" height="14" rx="2" style="fill:${C.ice}"/>`).join('')}
      ${T(85, 30, 'こおりを つくる ところ', 'tx-s')}
      <circle cx="84" cy="81" r="28" style="fill:none;stroke:${C.yellow};stroke-width:3;stroke-dasharray:5 4"/>
      ${icebox(196, 40, 0.9)}${iceBlock(212, 54, 36, 22)}
      ${T(237, 30, 'てんじの こおりの れいぞうこ', 'tx-s')}
      ${T(300, 70, 'うえ', 'tx-s', 'end')}${T(300, 130, 'した', 'tx-s', 'end')}
      ${T(160, 180, 'みるだけ', 'tx')}`,
  };

  // ================= ことば =================
  F['fridge-words'] = {
    alt: 'れいぞうこの ことば。にほんごは「ひやして ためて おく はこ」、えいごの リフリジレーターは ラテンごの「さむさ」から',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${fridge(30, 30, 80, 140)}
      ${T(210, 50, 'れいぞうこ', 'tx-b')}${T(210, 72, 'ひくい おんどで しまう', 'tx-s')}
      <path d="M130 100H290" class="ln thin s-soft"/>
      ${T(210, 130, 'リフリジレーター', 'tx')}${T(210, 152, 'ラテンごの「さむさ」から', 'tx-s')}`,
  };

  F['fw-reizou'] = {
    alt: '「れいぞう」は たべものが くさらない ように、ひくい おんどで しまって おく こと。たべものの ふくろの「ようれいぞう」も この ことば',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      ${T(90, 50, 'れいぞう', 'tx-b')}${T(90, 74, 'ひくい おんどで', 'tx-s')}${T(90, 90, 'しまって おく', 'tx-s')}
      ${flake(90, 120, 9)}
      <rect x="190" y="40" width="96" height="110" rx="8" style="fill:#fffdf8"/><rect ${ln} x="190" y="40" width="96" height="110" rx="8"/>
      <rect x="193" y="54" width="90" height="26" rx="4" style="fill:${C.cold}"/>${T(238, 72, 'ようれいぞう', 'tx-w')}
      ${[92, 104, 116, 128].map(y => `<path d="M204 ${y}H272" style="stroke:#c8c4b8;stroke-width:2"/>`).join('')}
      ${T(238, 170, 'ふくろの もじ', 'tx-s')}`,
  };

  F['fw-1903'] = {
    alt: '「れいぞうこ」の いちばん ふるい れいは 1903ねんの ざっし。こおりの れいぞうこが うおがしに でた ころで、でんきの れいぞうこより まえから ある ことば',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      <rect x="30" y="34" width="80" height="110" rx="3" style="fill:#f3ead0"/><rect ${ln} x="30" y="34" width="80" height="110" rx="3"/>
      ${[56, 70, 84, 98, 112, 126].map(y => `<path d="M40 ${y}H100" style="stroke:#b8ab88;stroke-width:2"/>`).join('')}
      ${T(70, 164, '1903ねんの ざっし', 'tx-s')}
      ${icebox(150, 30, 0.85)}${T(188, 164, 'こおり', 'tx-s')}
      ${arrow(236, 90, 254, 90, '#5b5a52', 1.6)}${fridge(262, 46, 44, 90)}${T(284, 164, 'でんき', 'tx-s')}`,
  };

  F['fw-frigus'] = {
    alt: 'えいごの リフリジレート（ひやす）は ラテンごから。リ（ふたたび）と フリゲラーレ（ひやす）。フリゲラーレは フリグス（さむさ）から',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${box(30, 30, 260, 34, C.coldL, 6)}${T(160, 52, 'リフリジレート（ひやす）', 'tx-k')}
      ${arrow(100, 68, 100, 88, '#5b5a52', 1.6)}${arrow(220, 68, 220, 88, '#5b5a52', 1.6)}
      ${box(40, 92, 120, 34, '#fffdf8', 6)}${T(100, 114, 'リ', 'tx')}
      ${box(170, 92, 110, 34, '#fffdf8', 6)}${T(225, 114, 'フリゲラーレ', 'tx-s')}
      ${arrow(225, 130, 225, 148, '#5b5a52', 1.6)}
      ${T(225, 168, 'フリグス＝さむさ', 'tx')}${flake(290, 162, 7)}`,
  };

  F['fw-refrigerator'] = {
    alt: 'リフリジレーターは「ひやす もの」。えいごで はじめて みえるのは 1611ねん。いまは たべものを ひやして おく へやや きかいの こと',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      ${T(160, 34, 'ひやす ＋ もの', 'tx-b')}
      ${T(80, 70, '1611ねん', 'tx')}${T(80, 90, 'えいごで はじめて', 'tx-s')}
      ${fridge(200, 54, 60, 104)}${T(100, 120, 'いまは れいぞうこ', 'tx-s')}`,
  };

  F['fw-fridge'] = {
    alt: 'フリッジは 1920ねんだいに リフリジレーターを みじかく した ことば。はじめは フリグと かいた',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      <rect x="20" y="40" width="280" height="40" rx="8" style="fill:${C.coldL}"/>
      <rect x="20" y="40" width="96" height="40" rx="8" style="fill:${C.cold}"/>${T(68, 66, 'リフリジ', 'tx-w')}${T(212, 66, 'レーター', 'tx-s')}
      ${arrow(68, 86, 68, 112, '#5b5a52', 1.8)}
      ${T(100, 136, 'フリッジ', 'tx-b', 'start')}${T(230, 136, '1920ねんだい', 'tx-s')}
      ${T(100, 162, 'はじめは フリグと かいた', 'tx-s', 'start')}`,
  };

  F['fw-frigidaire'] = {
    alt: 'フランスでは かいしゃの なまえ フリジデールが れいぞうこの いみで つかわれる。もとは ローマの おふろの つめたい へやの ことば。くだけた いいかたでは フリゴ',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <path d="M30 70H120V140H30Z" style="fill:${C.coldL}"/><path d="M30 70L75 44L120 70" style="fill:#d8d8d0"/><path ${ln} d="M30 70L75 44L120 70V140H30Z"/>
      <path d="M44 110Q75 96 106 110V130H44Z" style="fill:${C.cold}" opacity="0.6"/>
      ${T(75, 162, 'ローマの おふろの', 'tx-s')}${T(75, 178, 'つめたい へや', 'tx-s')}
      ${arrow(130, 100, 156, 100, '#5b5a52', 1.8)}
      ${fridge(170, 50, 52, 96)}${T(196, 166, 'フリジデール', 'tx-s')}
      ${arrow(232, 100, 250, 100, '#5b5a52', 1.6)}${T(284, 96, 'フリゴ', 'tx')}${T(284, 116, 'くだけて', 'tx-s')}`,
  };

  F['fw-temp-table'] = {
    alt: 'おんどの ことば。れいぞうこは 10どいかが めやす、れいとうしょくひんは マイナス18どいか（ほうりつでは マイナス15どいか）、チルドは 0どくらい、パーシャルは マイナス3どくらい',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, '#ffffff', 0.5)}
      ${thermo(40, 186, 1, C.cold, 168)}
      ${[['れいぞう', '10ど いか', 30, C.coldL], ['チルド', '0ど くらい', 74, '#c5dbe7'], ['パーシャル', 'マイナス3ど くらい', 112, '#b3cfe1'], ['れいとう', 'マイナス18ど いか', 156, '#9fbfd6']].map(([a, b, y, c]) => `
        <rect x="64" y="${y - 16}" width="240" height="30" rx="5" style="fill:${c}" opacity="0.7"/>
        ${T(76, y + 4, a, 'tx-k', 'start')}${T(296, y + 4, b, 'tx-k', 'end')}`).join('')}
      ${T(184, 202, '（ほうりつの れいとうは マイナス15ど いか）', 'tx-s')}`,
  };

  F['fw-minus18'] = {
    alt: 'れいとうしょくひんの おんど。ほうりつの きじゅんは マイナス15どいか、れいとうしょくひんきょうかいの きじゅんは それより ひくい マイナス18どいか',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${thermo(90, 150, 0.3, C.cold, 110)}${T(90, 30, 'ほうりつ', 'tx')}${T(90, 182, 'マイナス15ど いか', 'tx-s')}
      ${thermo(230, 150, 0.15, C.coldD, 110)}${T(230, 30, 'きょうかい', 'tx')}${T(230, 182, 'マイナス18ど いか', 'tx-s')}
      <path d="M110 ${150 - 110 * 0.3}H210" style="stroke:${C.cold};stroke-width:1.5;stroke-dasharray:4 3"/>
      ${T(160, 80, 'もっと ひくく', 'tx-s')}${arrow(160, 90, 160, 120, C.coldD, 1.6)}`,
  };

  F['fw-chilled'] = {
    alt: 'チルドは えいごで「ひやした」と いう いみ。パーシャルは パーシャル フリージングを みじかく した よびな',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, '#ffffff', 0.5)}
      ${box(20, 30, 130, 100, '#d6e7ee', 8)}${T(85, 66, 'チルド', 'tx-b')}${T(85, 92, '＝ひやした', 'tx-s')}${flake(85, 114, 7)}
      ${box(170, 30, 130, 100, '#c5dbe7', 8)}${T(235, 66, 'パーシャル', 'tx-b')}${T(235, 92, 'パーシャル', 'tx-s')}${T(235, 108, 'フリージング', 'tx-s')}
      ${T(160, 156, 'れいぞうこの ひきだしの なまえ', 'tx-s')}`,
  };

  F['fridge-fw-look'] = {
    alt: 'いえの たべものの ふくろで「ようれいぞう」「ようれいとう」「マイナス18どいかで ほぞん」の もじを さがす。れいぞうこの ひきだしの なまえも みる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      <rect x="30" y="30" width="110" height="130" rx="8" style="fill:#fffdf8"/><rect ${ln} x="30" y="30" width="110" height="130" rx="8"/>
      <rect x="40" y="44" width="90" height="26" rx="4" style="fill:${C.cold}"/>${T(85, 62, 'ようれいとう', 'tx-w')}
      ${T(85, 92, 'マイナス18ど', 'tx-s')}${T(85, 108, 'いかで ほぞん', 'tx-s')}
      <ellipse cx="85" cy="57" rx="54" ry="20" style="fill:none;stroke:${C.yellow};stroke-width:3;stroke-dasharray:5 4"/>
      ${fridge(190, 30, 100, 130)}
      <rect x="198" y="118" width="84" height="16" rx="3" style="fill:#d6e7ee"/>${T(240, 130, 'チルド', 'tx-k')}
      ${T(160, 182, 'もじを さがす', 'tx-s')}`,
  };
})();
