// こえ（ことば vcw-）の絵。部品は figures-kit2.js。
// 色の約束：こえ＝あお、むかし＝うす ちゃ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, sub, kid, adult, chip, say } = window.AHA_KIT2;
  const VOICE = '#bcd6ea', OLD = '#efe3c8';
  const kanji = (x, y, ch, sc = 3) => `<g transform="translate(${x} ${y}) scale(${sc})">${T(0, 8, ch, 'tx-b')}</g>`;
  const crane = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="26" ry="14" style="fill:#fff;stroke:#999;stroke-width:1.5"/><path d="M18 -6Q30 -40 36 -50" style="fill:none;stroke:#999;stroke-width:4"/><circle cx="38" cy="-52" r="6" style="fill:#fff;stroke:#999"/><circle cx="38" cy="-56" r="2.5" style="fill:#d33"/><path d="M44 -52L58 -50" style="stroke:#555;stroke-width:2"/><path d="M-6 12V44M6 12V44" style="stroke:#555;stroke-width:2"/><path d="M-26 -2L-40 6" style="stroke:#333;stroke-width:6"/></g>`;
  const sparrow = (x, y) => `<g><ellipse cx="${x}" cy="${y}" rx="10" ry="7" style="fill:#a8784a"/><circle cx="${x + 8}" cy="${y - 5}" r="5" style="fill:#a8784a"/><path d="M${x + 12} ${y - 5}l4 1" style="stroke:#333;stroke-width:1.5"/></g>`;

  F['voice-words'] = {
    alt: '「声」は「こえ」とも「こわ」とも よむ。こわいろ、こわだか、こわね',
    svg: `${kanji(80, 100, '声')}${chip(200, 60, 'こえ', VOICE, 28)}${chip(270, 110, 'こわ', VOICE, 28)}${T(220, 170, 'こわいろ・こわだか', 'tx-s')}`,
  };
  F['vcw-kei'] = {
    alt: '「こえ」の ふるい じ「聲」は、うちならす いしの がっき「けい」と「みみ」で できて いる',
    svg: `${kanji(70, 100, '聲', 3.4)}<path d="M170 40H290" style="stroke:#8a7a60;stroke-width:3"/><path d="M200 40L190 70H250L240 40" style="fill:none;stroke:#8a7a60"/><path d="M180 70L230 110L280 70Z" style="fill:#9aa5a9"/>${T(230, 140, 'いしの がっき', 'tx-s')}${T(230, 160, '＋ みみで きく', 'tx-s')}${sub('ふるい「こえ」の じ', 192)}`,
  };
  F['vcw-kawari'] = {
    alt: 'こえがわりは、のどの はこが おおきく なり、せいたいが ながく あつく なって こえが ひくく なる こと',
    svg: `${kid(80, 110)}${A('M120 100H180')}${adult(230, 110)}${say(120, 140, 70, 26, 'ひくく')}${sub('こえがわり', 28)}`,
  };
  F['vcw-tsuru'] = {
    alt: '「つるの ひとこえ」は、もとは ききての こころに しみこむ、ほかより すぐれた こえの こと',
    svg: `${crane(130, 120, 1.3)}${[0, 1, 2].map(i => `<path d="M${215 + i * 18} ${40 + i * 6}q10 10 0 20" style="fill:none;stroke:#6a98bd;stroke-width:3"/>`).join('')}${sub('すぐれた こえ', 192)}`,
  };
  F['vcw-suzume'] = {
    alt: '「すずめの せんこえ つるの ひとこえ」。すずめが いくら ないても、つるの ひとこえには かなわない',
    svg: `${[[40, 140], [70, 120], [100, 150], [60, 170], [110, 110], [30, 110]].map(([x, y]) => sparrow(x, y)).join('')}${T(70, 80, 'ちゅんちゅん', 'tx-s')}${crane(230, 130, 1.1)}${T(250, 50, 'ひとこえ', 'tx-s')}`,
  };
  F['vcw-vox'] = {
    alt: 'えいごの ボイスは ラテンごの ウォクス（こえ）から。ウォカーレ（よぶ）と なかま',
    svg: `${chip(60, 90, 'vox', OLD, 30)}${A('M94 90H130')}${chip(170, 90, 'voiz', OLD, 30)}${A('M204 90H240')}${chip(275, 90, 'voice', VOICE, 32)}${T(60, 150, 'ラテンご', 'tx-s')}${T(275, 150, 'えいご', 'tx-s')}${sub('「よぶ」と なかま', 190)}`,
  };
  F['vcw-look'] = {
    alt: 'みてみよう。かぞくの こえを ろくおんして、こわいろを まねして くらべる',
    svg: `${adult(80, 110)}${kid(220, 120)}<rect x="135" y="80" width="40" height="60" rx="8" style="fill:#555"/><circle cx="155" cy="125" r="6" style="fill:#d33"/>${sub('まねして くらべよう', 28)}`,
  };
})();
