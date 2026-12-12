// か（きほん mqb-・はおと mqe-・かとりせんこう mqh-）の絵。部品は figures-kit2.js。（さされて かゆい は figures-mosquito.js）
// 色の約束：か＝こい はいいろ、みず＝みずいろ、おと＝うすい むらさきの なみ、けむり＝はいいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, bar, ok, ng, flow, sun, moon, say } = window.AHA_KIT2;
  const BODY = '#4a4a52', WING = '#d6e2ea', WATER = '#8fc6e0', SOUND = '#a58ab8', GREEN = '#2e8a63', SMOKE = '#b8b8b8', COIL = '#3e6a3e';
  // よこむきの か（みぎが あたま）。stripes で しましま
  const mosq = (x, y, s = 1, stripes = false, male = false) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-14" cy="0" rx="18" ry="5" style="fill:${BODY}"/>${stripes ? `<path d="M-24 -4V4M-16 -5V5M-8 -5V5" style="stroke:#ffffff;stroke-width:2"/>` : ''}<circle cx="8" cy="-2" r="6" style="fill:${BODY}"/><path d="M14 -2L34 4" style="stroke:${BODY};stroke-width:1.8"/>${male ? `<path d="M12 -6l10 -10M12 -6l4 -14M12 -6l12 -4" style="stroke:${BODY};stroke-width:1"/>` : `<path d="M12 -6L22 -14" style="stroke:${BODY};stroke-width:1"/>`}<ellipse cx="-6" cy="-14" rx="16" ry="6" transform="rotate(-20 -6 -14)" style="fill:${WING};opacity:.85"/><path d="M0 4L-6 22M4 4L4 22M-4 4L-16 20" style="stroke:${BODY};stroke-width:1.2"/></g>`;
  const waterLine = (y = 120) => `<rect x="0" y="${y}" width="320" height="${200 - y}" style="fill:${WATER};opacity:.5"/><path d="M0 ${y}H320" style="stroke:#6a98bd;stroke-width:2"/>`;
  const larva = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q4 14 0 30" style="fill:none;stroke:${BODY};stroke-width:4"/><circle cx="0" cy="34" r="5" style="fill:${BODY}"/><path d="M0 0L-4 -8" style="stroke:${BODY};stroke-width:2"/></g>`;
  const pupa = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0Q0 -12 10 0Q12 12 2 14Q0 26 -4 30" style="fill:${BODY}"/></g>`;
  const wave = (x, y, n = 3, col = SOUND) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 10} ${y - 10 - i * 4}q8 ${10 + i * 4} 0 ${20 + i * 8}" style="fill:none;stroke:${col};stroke-width:2.5"/>`).join('');
  const coil = (x, y, r = 50, turns = 4) => {
    let d = `M${x} ${y}`;
    for (let i = 1; i <= turns * 24; i++) { const a = (i / 24) * Math.PI * 2, rr = (r * i) / (turns * 24); d += `L${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr * 0.6).toFixed(1)}`; }
    return `<path d="${d}" style="fill:none;stroke:${COIL};stroke-width:6;stroke-linecap:round"/>`;
  };

  // ---------- きほん ----------
  F['mosquito-basics'] = {
    alt: 'かは、たまご、ボウフラ、オニボウフラ、おとなの か、と すがたを かえる。なつは やく 12にちで おとなに なる',
    svg: `${waterLine(110)}<ellipse cx="40" cy="108" rx="10" ry="4" style="fill:${BODY}"/>${T(40, 92, 'たまご', 'tx-s')}${larva(110, 120, 1)}${T(110, 92, 'ボウフラ', 'tx-s')}${pupa(190, 116, 1.2)}${T(190, 92, 'オニボウフラ', 'tx-s')}${mosq(270, 70, 1.3)}${T(270, 40, 'おとな', 'tx-s')}${sub('なつは やく 12にちで おとな', 192)}`,
  };
  F['mqb-female'] = {
    alt: 'ちを すうのは メスだけ。オスは くさの しるや はなの みつを すって いきる',
    svg: `${mosq(90, 90, 2)}${T(90, 150, 'メス：ち', 'tx-s')}<circle cx="236" cy="110" r="16" style="fill:#f2c2b8"/><circle cx="236" cy="110" r="6" style="fill:#e5b844"/>${mosq(236, 70, 1.6, false, true)}${T(236, 150, 'オス：はなの みつ', 'tx-s')}${sub('ちを すうのは メスだけ', 192)}`,
  };
  F['mqb-eggs'] = {
    alt: 'メスは ちを すった あと、みずぎわや みずの うえに たまごを うむ。ちを すって うむのを 3〜4かい くりかえす',
    svg: `${waterLine(120)}${mosq(140, 90, 1.8)}${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${150 + i * 10}" cy="118" rx="4" ry="2" style="fill:${BODY}"/>`).join('')}${chip(266, 70, '3〜4かい', '#eeeeee', 32)}${sub('みずに たまごを うむ', 192)}`,
  };
  F['mqb-two'] = {
    alt: 'ヒトスジシマカは しろい しましまで、ひるに そとで さす。アカイエカは うすちゃいろで、よるに いえの なかで さす',
    svg: `${mosq(90, 80, 2, true)}${sun(40, 40, 14)}${T(90, 140, 'ヒトスジシマカ', 'tx-s')}${T(90, 158, 'ひる・そと', 'tx-s')}${mosq(236, 80, 2).replace(/#4a4a52/g, '#a8865a')}${moon(290, 40, 12)}${T(236, 140, 'アカイエカ', 'tx-s')}${T(236, 158, 'よる・いえの なか', 'tx-s')}`,
  };
  F['mqb-water'] = {
    alt: 'うえきばちの うけざらの みずは しゅうに 1かい すてる。みずが たまる ものを そとに おかない',
    svg: `<path d="M80 80H140L130 130H90Z" style="fill:#c9634e"/><ellipse cx="110" cy="136" rx="44" ry="8" style="fill:#c9634e"/><ellipse cx="110" cy="134" rx="36" ry="5" style="fill:${WATER}"/>${A('M160 120H200')}<path d="M210 110l20 30l20 -30" style="fill:none;stroke:${WATER};stroke-width:4"/>${T(240, 80, 'しゅうに 1かい', 'tx-s')}${sub('たまった みずを すてる', 192)}`,
  };
  F['mqb-look'] = {
    alt: 'みてみよう。にわや ベランダで、みずが たまって いる ところを さがして、おとなと すてる',
    svg: `${waterLine(150)}${kid(100, 60, 0.9)}<ellipse cx="230" cy="150" rx="40" ry="8" style="fill:#c9634e"/>${sub('みずたまりを さがそう', 192)}`,
  };

  // ---------- はおと ----------
  F['mosquito-ear'] = {
    alt: 'かの オスは、あたまの しょっかくを「みみ」に して、メスの はおとを きいて いる',
    svg: `${mosq(110, 110, 3, false, true)}${wave(210, 90, 4)}${T(180, 40, 'しょっかくが みみ', 'tx')}${sub('はおとを きく', 192)}`,
  };
  F['mqe-470'] = {
    alt: 'メスの かは、1びょうかんに やく 470かい はねを うごかす。それが「プーン」という はおとに なる',
    svg: `${mosq(100, 100, 2.4)}${wave(180, 90, 4)}${chip(270, 90, '470かい', '#eeeeee', 34)}${T(270, 146, '1びょうに', 'tx-s')}${sub('はばたきが おとに なる', 192)}`,
  };
  F['mqe-slow'] = {
    alt: 'メスの はばたきは、オスより ゆっくり。だから はおとの たかさが ちがう',
    svg: `${mosq(90, 90, 1.8)}${T(90, 150, 'メス：ゆっくり', 'tx-s')}${mosq(240, 90, 1.8, false, true)}${T(240, 150, 'オス：はやい', 'tx-s')}${sub('はおとの たかさが ちがう', 192)}`,
  };
  F['mqe-amp'] = {
    alt: 'オスは みみの なかで、メスの はおとを 1000ばいいじょうに おおきく して きく',
    svg: `${wave(60, 100, 2)}${A('M110 100H170')}${wave(190, 100, 5)}${chip(270, 90, '1000ばい', '#e8d9f0', 36)}${sub('メスの おとを おおきく する', 192)}`,
  };
  F['mqe-swarm'] = {
    alt: 'じっけんでは、ふつうの オスは ゆうがたに あつまって とび、メスの はおとに ひきよせられた',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:#f6e2c8"/>${[[140, 60], [170, 50], [150, 90], [180, 80], [160, 120], [130, 100]].map(([x, y]) => mosq(x, y, 0.8, false, true)).join('')}${mosq(260, 110, 1)}${wave(230, 110, 2)}${sub('ゆうがたの オスの むれ', 192)}`,
  };
  F['mqe-look'] = {
    alt: 'みてみよう。かが ちかくを とんだら、「プーン」という おとに みみを すます',
    svg: `${kid(110, 50, 1.1)}${mosq(230, 80, 1.4)}${wave(200, 80, 2)}${sub('はおとを きいて みよう', 192)}`,
  };

  // ---------- かとりせんこう ----------
  F['mosquito-coil-history'] = {
    alt: 'かとりせんこうは、じょちゅうぎくを つかって めいじじだいに うまれた。はじめは ぼうの かたち、あとで うずまきに なった',
    svg: `<path d="M60 160V60" style="stroke:${COIL};stroke-width:8;stroke-linecap:round"/><path d="M60 56q8 -10 0 -20t0 -20" style="fill:none;stroke:${SMOKE};stroke-width:3"/>${T(60, 186, 'ぼう', 'tx-s')}${A('M100 110H140')}${coil(230, 110, 60, 4)}${T(230, 186, 'うずまき', 'tx-s')}`,
  };
  F['mqh-chrysanthemum'] = {
    alt: '1886ねん、うえやま えいいちろうは アメリカの ひとから じょちゅうぎくの たねを もらって そだてはじめた',
    svg: `${[80, 160, 240].map(x => `<path d="M${x} 170V100" style="stroke:${GREEN};stroke-width:4"/><circle cx="${x}" cy="90" r="20" style="fill:#ffffff;stroke:#ddd"/><circle cx="${x}" cy="90" r="8" style="fill:#e5b844"/>`).join('')}${sub('1886ねん じょちゅうぎく', 192)}`,
  };
  F['mqh-1890'] = {
    alt: '1890ねん、じょちゅうぎくの こなを まぜて ぼうの かたちの かとりせんこうを つくった。もえる じかんは やく 40ぷん',
    svg: `<path d="M120 160V50" style="stroke:${COIL};stroke-width:8;stroke-linecap:round"/><path d="M120 46q8 -10 0 -20" style="fill:none;stroke:${SMOKE};stroke-width:3"/>${chip(230, 100, '40ぷん', '#eeeeee', 34)}${sub('1890ねん ぼうの せんこう', 192)}`,
  };
  F['mqh-snake'] = {
    alt: 'つまの ゆきが、くらの なかで とぐろを まく ヘビを みて、うずまきの かたちを おもいついた',
    svg: `${coil(110, 110, 50, 3).replace(COIL, '#8a9a5a')}<circle cx="110" cy="110" r="8" style="fill:#8a9a5a"/><circle cx="108" cy="108" r="2" style="fill:#222"/>${A('M170 110H210')}${coil(260, 110, 44, 4)}${sub('ヘビの とぐろから', 192)}`,
  };
  F['mqh-6hours'] = {
    alt: '1895ねん、うずまきがたが うまれた。もえる じかんが やく 6じかんに のびて、ぜんこくに ひろまった',
    svg: `${bar(110, 70, 40 / 360 * 180, 26, '#b8b8b8', 'ぼう', '40ぷん')}${bar(110, 120, 180, 26, COIL, 'うずまき', '')}${T(250, 160, 'やく 6じかん', 'tx-s')}${sub('1895ねん うずまきがた', 192)}`,
  };
  F['mqh-look'] = {
    alt: 'みてみよう。かとりせんこうの うずまきを、ゆびで なぞって ながさを そうぞう する（ひの ついて いない もので）',
    svg: `${coil(120, 100, 70, 4)}${kid(260, 90, 0.9)}${sub('うずまきを なぞって みよう', 192)}`,
  };
  // ---------- みがき ----------
  const puff = (x, y) => [0, 1, 2].map(i => `<path d="M${x + i * 6} ${y - i * 22}q-12 -10 0 -20q12 -10 0 -20" style="fill:none;stroke:${SMOKE};stroke-width:4;stroke-linecap:round;opacity:${0.9 - i * 0.25}"/>`).join('');

  F['mqb-100'] = {
    alt: 'にほんには やく100しゅるいの かが いる。からだの ながさは 5〜6ミリ',
    svg: `${mosq(120, 90, 2.2, true)}<path d="M70 140H170" class="ln"/><path d="M70 134V146M170 134V146" class="ln"/>${T(120, 164, '5〜6ミリ', 'tx-s')}${chip(250, 80, '100しゅ', '#e8eef2', 36)}${sub('にほんの かは やく100しゅるい', 192)}`,
  };
  F['mqb-boufuri'] = {
    alt: 'ボウフラは みずの なかで からだを くねらせて あがったり さがったり する',
    svg: `${waterLine(40)}${larva(110, 60, 1.3)}${larva(200, 110, 1.3)}${A('M140 70Q170 90 180 110')}${A('M230 110Q240 80 230 60')}${sub('くねって うきしずみ', 192)}`,
  };
  F['mqe-high'] = {
    alt: 'はばたきが とても はやいので、かの はおとは たかい おとに なる',
    svg: `${mosq(90, 96, 2)}${wave(170, 96, 4)}${T(250, 150, 'たかい おと', 'tx-s')}${sub('はやい はばたき → たかい おと', 192)}`,
  };
  F['mqh-kayari'] = {
    alt: 'むかしは くさや きを いぶして、けむりで かを おいはらった。まんようしゅうにも かびが でて くる',
    svg: `<path d="M110 150l-30 -10M110 150l30 -12M110 150l-6 -16" style="stroke:#8a6a3a;stroke-width:5;stroke-linecap:round"/><path d="M96 140q14 -20 28 0" style="fill:#e09d62"/>${puff(110, 128)}${mosq(240, 70, 1.4)}${A('M220 90L270 120')}${sub('けむりで おいはらう', 192)}`,
  };
  F['mqh-temp'] = {
    alt: 'かとりせんこうの ひの さきは やく700〜800ど。すこし はなれた やく250どの ところから せいぶんが でる',
    svg: `${coil(100, 100, 50, 3)}<circle cx="150" cy="100" r="6" style="fill:#e05a3a"/>${T(220, 60, 'ひの さき 700〜800ど', 'tx-s')}${T(240, 146, 'でる ところ 250ど', 'tx-s')}<path d="M156 96L190 66M150 110L180 134" class="ln"/>${sub('ひの さきは とても あつい', 192)}`,
  };
  F['mqh-electric'] = {
    alt: '1963ねんに でんきの かとりきが でて、1980ねんには かとりせんこうより たくさん うれた',
    svg: `${coil(90, 96, 40, 3)}${T(90, 160, 'せんこう', 'tx-s')}<rect x="200" y="60" width="60" height="70" rx="8" style="fill:#eef1f2;stroke:${C.gray};stroke-width:2"/><rect x="214" y="48" width="32" height="14" rx="3" style="fill:#7fb0c9"/>${T(230, 160, 'でんき', 'tx-s')}${chip(160, 50, '1980', '#e5b844', 22)}${sub('でんきの かとりきが ふえた', 192)}`,
  };

  // ---------- ことば ----------
  F['mosquito-words'] = {
    alt: '「か」と いう ことばは 794ねんの ほんにも でて くる。むかしは 「カー」と ながく いった',
    svg: `${mosq(90, 90, 2)}${say(150, 50, 140, 60, 'カー', 120, 90)}${chip(270, 140, '794', '#e5b844', 22)}${sub('むかしは 「カー」', 192)}`,
  };
  F['mqw-sound'] = {
    alt: '「か」は はおとを まねた ことば と いう せつが ある',
    svg: `${mosq(90, 96, 2)}${wave(160, 96, 3)}${T(250, 104, '「かあ」', 'tx')}${sub('はおとから？', 192)}`,
  };
  F['mqw-bou'] = {
    alt: 'ボウフラは 「ぼうふり」とも かく。からだを ふって およぐ',
    svg: `${waterLine(40)}${larva(100, 70, 1.6)}<path d="M80 60q-10 20 0 40M124 60q10 20 0 40" style="fill:none;stroke:${BODY};stroke-width:2;stroke-dasharray:4 4"/>${chip(230, 100, 'ぼうふり', '#ffffff', 40)}${sub('ぼうを ふる みたい', 192)}`,
  };
  F['mqw-kayari'] = {
    alt: 'けむりで かを おいはらう ことを 「かやり」と いう',
    svg: `<path d="M110 150l-30 -10M110 150l30 -12" style="stroke:#8a6a3a;stroke-width:5;stroke-linecap:round"/><path d="M96 140q14 -20 28 0" style="fill:#e09d62"/>${puff(110, 128)}${chip(230, 90, 'かやり', '#eef1f2', 36)}${sub('けむりで かを やる', 192)}`,
  };
  F['mqw-english'] = {
    alt: 'えいごの モスキートは スペインごで 「ちいさな ハエ」',
    svg: `${flow(['ムスカ', 'モスカ', 'モスキート'], 80, 60, 100, 34, ['#eeeeee', '#eeeeee', '#d6e2ea'])}${T(60, 140, 'ハエ', 'tx-s')}${T(160, 140, 'ハエ', 'tx-s')}${T(260, 140, 'ちいさな ハエ', 'tx-s')}${sub('もとは 「ちいさな ハエ」', 192)}`,
  };
  F['mqw-look'] = {
    alt: 'みてみよう。か、かやり、ぼうふらは なつの きご。かの でて くる はいくを さがす',
    svg: `<rect x="50" y="40" width="100" height="120" rx="4" style="fill:#f3e6c8;stroke:#b89a64;stroke-width:2"/>${[80, 110, 130].map(x => `<path d="M${x} 56V146" style="stroke:#b89a64;stroke-width:2"/>`).join('')}${mosq(200, 60, 1)}${kid(250, 100, 0.85)}${sub('かの はいくを さがそう', 192)}`,
  };
})();
