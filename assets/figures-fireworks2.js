// はなび の つづき（きほん fwb-・いろ fwc-・おと fws-・せんこうはなび fwk-・れきし fwh-・ことば fww-）。部品は figures-kit2.js。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, bar, say, clock, ok, ng } = window.AHA_KIT2;
  const NIGHT = '#2b3350', STARS = ['#f2c230', '#e0625a', '#5fb36f', '#6a98bd'];
  const sky = (x = 0, y = 0, w = 320, h = 200) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${NIGHT}"/>`;
  const W = (x, y, s, cls = 'tx-s', anc = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anc}" style="fill:#ffffff">${s}</text>`;
  const burst = (x, y, r = 50, n = 16, col) => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI / n) * i; return `<path d="M${x + r * 0.3 * Math.cos(a)} ${y + r * 0.3 * Math.sin(a)}L${x + r * Math.cos(a)} ${y + r * Math.sin(a)}" style="stroke:${col || STARS[i % 4]};stroke-width:3;stroke-linecap:round"/><circle cx="${x + r * Math.cos(a)}" cy="${y + r * Math.sin(a)}" r="3" style="fill:${col || STARS[i % 4]}"/>`; }).join('');
  const tube = (x, y, h = 30) => `<rect x="${x - 8}" y="${y}" width="16" height="${h}" rx="2" style="fill:#5b6770"/>`;

  F['fwb-meiji'] = {
    alt: 'どこから みても まるく ひらく うちあげはなびは、めいじより あとに でてきた',
    svg: `${sky()}${burst(160, 80, 55)}${face(60, 160, 0.9)}${face(260, 160, 0.9)}${W(160, 186, 'どこから みても まる', 'tx')}`,
  };
  F['fwb-height'] = {
    alt: '5ごうだまは やく190メートルまで あがり、やく180メートルに ひらく。しゃくだまは やく330メートルまで あがる',
    svg: `${sky()}<path d="M30 175H290" style="stroke:#8b8b8b;stroke-width:2"/>${tube(100, 160, 15)}${tube(220, 160, 15)}<path d="M100 160V95" style="stroke:#f2c230;stroke-width:2;stroke-dasharray:4 4"/><path d="M220 160V40" style="stroke:#f2c230;stroke-width:2;stroke-dasharray:4 4"/>${burst(100, 85, 28)}${burst(220, 35, 22)}${W(100, 194, '5ごう やく190メートル')}${W(220, 194, 'しゃくだま やく330メートル')}`,
  };
  F['fwc-electron'] = {
    alt: 'あつく なると でんしが たかい ところへ あがり、もどる ときに ひかりを だす',
    svg: `<circle cx="120" cy="100" r="18" style="fill:#e0625a"/><circle cx="120" cy="100" r="45" style="fill:none;stroke:${C.gray};stroke-width:1.5"/><circle cx="120" cy="100" r="75" style="fill:none;stroke:${C.gray};stroke-width:1.5;stroke-dasharray:4 4"/><circle cx="165" cy="100" r="7" style="fill:#6a98bd"/><circle cx="195" cy="100" r="7" style="fill:#6a98bd;opacity:0.5"/>${A('M168 90Q182 75 192 90')}${A('M192 112Q215 130 250 120')}<circle cx="270" cy="115" r="14" style="fill:#f2c230"/>${T(270, 150, 'ひかり', 'tx-s')}${T(120, 106, 'げんし', 'tx-s')}${sub('もどる ときに ひかる', 192)}`,
  };
  F['fwc-blue'] = {
    alt: 'いまの あおは あおみどりに なりやすい。もっと こく あかるい あおを めざして けんきゅうして いる',
    svg: `${sky()}${burst(90, 85, 50, 14, '#4fb3a6')}${burst(230, 85, 50, 14, '#3f6fd8')}${A('M150 85H170', '#ffffff')}${W(90, 175, 'いま')}${W(230, 175, 'めざす あお')}`,
  };
  F['fws-three'] = {
    alt: 'はなびの おとは みっつ。うちあげの ズドーン、のぼる ヒュー、ひらく バン',
    svg: `${sky()}${tube(60, 150, 30)}<path d="M60 145Q100 100 150 70" style="stroke:#f2c230;stroke-width:2;stroke-dasharray:4 4"/>${burst(240, 60, 38)}${W(60, 194, 'ズドーン')}${W(140, 120, 'ヒュー')}${W(240, 125, 'バン')}`,
  };
  F['fws-temp'] = {
    alt: 'おとの はやさは きおんで かわる。0どで 1びょうに やく331メートル、20どで やく344メートル',
    svg: `${bar(110, 60, 165, 28, '#6a98bd', 'れいど', 'やく331メートル')}${bar(110, 110, 172, 28, '#e0625a', '20ど', 'やく344メートル')}${sub('あたたかいと すこし はやい', 186)}`,
  };
  F['fwk-drop'] = {
    alt: 'ひのたまの なかの あわが はじけて、ちいさな しずくが とびだす。これが ひばなの しょうたい',
    svg: `<path d="M160 10V70" style="stroke:#d47ca0;stroke-width:3"/><circle cx="160" cy="90" r="22" style="fill:#e9572f"/><circle cx="152" cy="86" r="5" style="fill:#f7b38f"/><circle cx="166" cy="96" r="4" style="fill:#f7b38f"/>${A('M182 90L232 70')}<circle cx="246" cy="64" r="6" style="fill:#f2c230"/>${T(246, 100, 'しずく', 'tx-s')}${T(90, 95, 'ひのたま', 'tx-s')}${sub('ひばなは とけた しずく', 186)}`,
  };
  F['fwk-split'] = {
    alt: 'とんだ しずくが はじけて はんぶんくらいに わかれ、それを くりかえして まつばの ように なる',
    svg: `${sky()}<circle cx="60" cy="100" r="8" style="fill:#f2c230"/>${[[-40], [40]].map(([d]) => `<path d="M68 100L140 ${100 + d}" style="stroke:#f2c230;stroke-width:2"/>${[-20, 20].map(e => `<path d="M140 ${100 + d}L210 ${100 + d + e}" style="stroke:#f2c230;stroke-width:1.5"/>${[-9, 9].map(g => `<path d="M210 ${100 + d + e}L270 ${100 + d + e + g}" style="stroke:#f2c230;stroke-width:1"/>`).join('')}`).join('')}`).join('')}${W(160, 190, 'はじけて わかれる を くりかえす')}`,
  };
  F['fwk-terada'] = {
    alt: '1927ねん、ぶつりがくしゃの てらだ とらひこが ずいひつ「せんこうはなび」を かいた',
    svg: `${adult(90, 110, 1)}<rect x="170" y="50" width="110" height="90" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${T(225, 85, 'せんこうはなび', 'tx-s')}${L(185, 105, 265, 105)}${L(185, 120, 250, 120)}${T(225, 170, '1927ねん', 'tx-s')}${T(225, 190, 'てらだ とらひこ', 'tx-s')}`,
  };
  F['fwh-1659'] = {
    alt: '1659ねん、しょだいの やへえが えどで はなびの みせ かぎやを ひらいた',
    svg: `<rect x="90" y="70" width="140" height="80" style="fill:#e8d5b5"/><path d="M80 70L160 30L240 70Z" style="fill:#8a6a4a"/><rect x="120" y="78" width="80" height="26" rx="4" style="fill:#ffffff"/>${T(160, 96, 'かぎや', 'tx-b')}${sub('1659ねん えどに みせを ひらく', 186)}`,
  };
  F['fwh-1843'] = {
    alt: 'たまやは 1843ねんに かじを だして えどを おわれ、いちだいで おわった',
    svg: `<rect x="70" y="80" width="120" height="70" style="fill:#e8d5b5"/><path d="M60 80L130 45L200 80Z" style="fill:#8a6a4a"/>${T(130, 120, 'たまや', 'tx-b')}<path d="M160 80Q175 40 190 70Q200 30 215 75Q225 50 230 85" style="fill:#e0625a;opacity:0.85"/>${A('M220 130H285')}${sub('1843ねん かじで えどを はなれる', 186)}`,
  };
  F['fwh-1978'] = {
    alt: 'りょうごくの かわびらきは 1978ねんから すみだがわ はなびたいかいと なまえを かえた',
    svg: `${sky()}<path d="M0 150H320" style="stroke:#6a98bd;stroke-width:24"/>${burst(110, 70, 38)}${burst(220, 60, 32)}${W(160, 194, '1978ねんから すみだがわ はなびたいかい')}`,
  };
  F['fireworks-words'] = {
    alt: 'はなびは「ひの はな」と かく。ひが はなの ように ひらく',
    svg: `${sky()}${burst(80, 80, 45)}${W(170, 92, 'はな', 'tx-b')}${W(205, 92, '＋', 'tx')}${W(240, 92, 'ひ', 'tx-b')}${W(160, 180, 'ひの はなと かく', 'tx')}`,
  };
  F['fww-old'] = {
    alt: '1574ねんの だてけの きろくに「はなび」と でて くる',
    svg: `<rect x="70" y="40" width="180" height="110" rx="4" style="fill:#f1e3c4;stroke:#b0835a;stroke-width:2"/>${T(160, 85, 'はな火', 'tx-b')}${L(100, 110, 220, 110)}${L(100, 125, 200, 125)}${sub('1574ねんの きろく', 186)}`,
  };
  F['fww-enka'] = {
    alt: 'ほうりつなどの かたい ことばでは、はなびを「えんか」と いう',
    svg: `${chip(100, 90, 'はなび', '#f6e0a6', 40, 'tx')}${A('M150 90H190')}${chip(235, 90, 'えんか', C.grayL, 40, 'tx')}${sub('かたい ことばでは えんか', 186)}`,
  };
  F['fww-count'] = {
    alt: 'うちあげはなびは いっぱつ、てもちの はなびは いっぽんと かぞえる',
    svg: `${sky(0, 0, 155, 200)}${burst(78, 75, 38)}${W(78, 170, 'いっぱつ', 'tx')}<path d="M240 40V140" style="stroke:#d47ca0;stroke-width:4"/><circle cx="240" cy="40" r="7" style="fill:#e9572f"/>${T(240, 170, 'いっぽん', 'tx')}`,
  };
  F['fww-poka'] = {
    alt: 'たまを わる ときの ポカッと いう おとから「ポカもの」と いう なまえが ついた',
    svg: `${sky()}<path d="M120 70A40 40 0 0 1 200 70Z" style="fill:#b0835a"/><path d="M120 95A40 40 0 0 0 200 95Z" style="fill:#b0835a"/>${W(250, 85, 'ポカッ', 'tx-b')}${W(160, 180, 'おとから ついた なまえ')}`,
  };
  F['fww-english'] = {
    alt: 'えいごの ファイヤーワークスは、ファイヤー（ひ）と ワークス（しかけ）を あわせた ことば',
    svg: `${chip(80, 90, 'ファイヤー', '#f7c6a8', 42)}${T(140, 96, '＋', 'tx')}${chip(200, 90, 'ワークス', C.grayL, 42)}${T(80, 150, 'ひ', 'tx-s')}${T(200, 150, 'しかけ', 'tx-s')}${sub('1570ねんだいからの ことば', 186)}`,
  };
  F['fww-look'] = {
    alt: 'みてみよう。「はなび」の つく ことばを さがす',
    svg: `${kid(70, 110, 1)}${chip(165, 52, 'せんこうはなび', '#f6e0a6', 42)}${chip(265, 92, 'うちあげはなび', C.grayL, 42)}${chip(170, 138, 'てもちはなび', '#d7e8f2', 40)}${sub('「はなび」を さがそう', 192)}`,
  };
})();
