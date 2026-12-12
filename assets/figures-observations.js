// Side-by-side observations. One drawing per state, in a 140 × 120 panel.
(() => {
  const F=window.AHA_FIGURES;
  const ink='#374851', blue='#5389b5', red='#c75440', green='#348461', gold='#e7b849', sky='#cde5ea', tan='#bc895a', paper='#fffcf4';
  const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const path=(d,s=ink,w=3,f='none')=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const oval=(x,y,a,b,f,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="2"/>`;
  const dot=(x,y,r,f)=>oval(x,y,r,r,f);
  const box=(x,y,w,h,f,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const at=(x,y,g)=>`<g transform="translate(${x} ${y})">${g}</g>`;
  const txt=(x,y,v)=>`<text x="${x}" y="${y}" text-anchor="middle" class="tx">${v}</text>`;
  const views=[
    // Mixer, corn, tadpole, kangaroo and interleaved tissues
    b=>path('M25 42L100 24L123 39L120 67L50 90L20 74Z',ink,2,sky)+rep(3,i=>at(31+i*22,0,path('M0 45Q40 45 13 75',blue,5)))+path(b?'M35 67L116 43M99 38L116 43L106 56':'M116 43L35 67M42 54L35 67L52 71',red,5)+path('M121 57L137 85',ink,5)+box(15,91,108,7,ink)+dot(34,103,10,ink)+dot(104,103,10,ink),
    b=>rep(6,i=>box(24+i*16,78,15,24,gold,6))+rep(6,i=>path('M'+(31+i*16)+' 79Q'+(35+i*13)+' 45 '+(b?32+i*15:67+i*2)+' 21',i===2?red:tan,i===2?4:2))+(b?'':path('M14 45Q77 61 113 108H27Z',green,2,green))+dot(b?62:71,16,4,red),
    b=>path(b?'M88 54Q104 70 118 48Q110 84 87 74Z':'M82 50Q113 64 134 28Q130 93 81 77Z',green,2,'#a9d2ae')+path('M74 50L98 25L70 23M74 74L98 100L70 102M42 49L29 32L16 35M42 73L29 90L16 87',green,7)+oval(57,61,36,24,green)+rep(2,i=>dot(32,49+i*24,9,paper)+dot(30,49+i*24,4,ink)),
    b=>oval(70,60,57,52,'#e6bf91')+(b?path('M53 48Q35 4 54 12L68 39Q85 0 94 14L83 47',tan,6,'#edc695')+oval(70,55,27,22,tan)+dot(54,51,3,ink)+dot(85,51,3,ink)+oval(70,60,7,4,ink):path('M57 83Q42 66 55 49L47 53M55 49L60 58',red,3)+oval(54,85,9,6,'#db8478')+dot(47,84,2,ink))+path('M22 55Q70 78 118 55Q103 112 70 111Q34 106 22 55',tan,3,b?'#ce996a':'none'),
    b=>path('M15 36V111H125V36M15 36H54M86 36H125',ink,4)+path('M109 101H29Q14 94 29 88H105',gold,4)+path(b?'M32 95H110Q122 95 111 79L75 48V22':'M32 95H110Q125 81 110 73H27',blue,4)+path(b?'M49 5L130 5':'M106 80H28Q14 62 30 62L63 36V9',red,4),
    // Strings, textile, bottle, fat globules and gelatin
    b=>path('M8 64H132',ink,2)+path('M12 64Q70 '+(b?64:42)+' 128 64M12 64Q70 '+(b?64:86)+' 128 64',blue,2)+box(81,b?42:15,36,21,red)+path(b?'M99 41V18':'M99 15V6',ink,5)+path('M13 106L49 87',tan,6)+oval(51,85,14,7,gold),
    b=>b?rep(6,i=>path('M'+(20+20*i)+' 14v92',blue,6))+rep(5,i=>path('M10 '+(20+20*i)+'h120',tan,6)+rep(3,j=>path('M'+(20+40*j+20*(i%2))+' '+(14+20*i)+'v12',blue,6))):rep(3,i=>rep(4,j=>at(11+j*30,12+i*29,path('M0 32Q20 33 10 15C-4 -6 34 -6 20 15Q10 33 30 32',i===1?red:blue,4)))),
    b=>path('M53 10H87V40Q112 45 112 69V109H28V69Q28 45 53 40Z',ink,3,sky)+box(30,b?60:92,80,b?47:15,blue)+path('M51 10H89',ink,5)+rep(3,i=>dot(63+i*7,29,2,red)),
    b=>box(13,12,114,95,sky,12)+(b?box(14,80,112,26,paper)+oval(69,67,39,21,gold)+dot(52,57,15,gold)+dot(82,53,17,gold):rep(20,i=>oval(27+21*(i%5),26+22*Math.floor(i/5),7,7,'#f8dc87',paper))),
    b=>box(12,14,116,92,sky,9)+rep(4,i=>path('M'+(28+i*28)+' 20v'+(b?'80':'26m0 24v30'),blue,3)+path('M18 '+(26+i*22)+'h'+(b?'104':'40m23 0h41'),blue,3))+(b?'':path('M63 51l13 13M63 64l13 -13',red,4)),
    // Underground fruit, folding wings, ribs, wave riding, strobila
    b=>box(4,68,132,48,'#e3c5a3')+path('M31 92V23L72 33Q90 43 90 '+(b?91:56),green,4)+oval(47,19,18,8,green)+oval(18,35,15,8,green)+path('M31 74L15 96M31 76L48 103',tan,3)+(b?oval(82,94,14,10,gold,tan)+oval(102,94,14,10,gold,tan):dot(90,56,5,red)),
    b=>oval(70,60,23,39,ink)+dot(70,22,13,ink)+rep(2,i=>`<g transform="translate(70 37) scale(${i?1:-1} 1)">`+path(b?'M0 5L10 71L20 56L8 39Z':'M0 4Q80 45 57 68Q27 83 0 4Z',blue,2,sky)+`<g transform="rotate(${b?0:-55})">`+path('M1 0C38 -6 34 61 1 58Z',ink,2,red)+dot(12,13,5,ink)+dot(20,31,5,ink)+dot(9,45,4,ink)+'</g></g>'),
    b=>path(b?'M10 75Q70 5 130 75':'M20 72Q70 28 120 72Q70 138 20 72',blue,10)+rep(2,i=>at(28+i*58,b?69:26,path('M0 0L25 0L13 21Z',red,4,red)))+dot(70,b?42:50,6,ink),
    b=>b?rep(3,i=>at(26+42*i,60,oval(0,0,16,10,i===2?tan:gold)+dot(11,0,7,i===2?green:gold)+path('M-10 -10L-20 -25M-10 10L-20 25',blue,2))):path('M4 82Q34 45 68 77T136 77V108H4Z',blue,2,sky)+oval(51,59,21,12,gold)+dot(66,45,12,gold)+dot(69,43,2,ink)+path('M78 47h9',red,4),
    b=>b?rep(8,i=>`<g transform="rotate(${45*i} 70 60)">`+path('M70 60L60 16L70 24L80 16Z',red,2,'#edacac')+'</g>')+dot(70,60,17,'#f6d6c3'):box(24,100,92,9,tan)+path('M70 100V27',red,9)+rep(5,i=>at(70,87-i*15,path('M-31 -8Q0 28 31 -8Q0 3 -31 -8',red,2,'#edacac'))),
    // Growth, ridge details, angular momentum, buoyancy and a falling spring
    b=>path('M10 108H131',green,3)+path('M70 105V'+(b?20:52),tan,b?17:10)+path('M70 76L112 60',tan,6)+oval(70,b?27:47,b?47:32,b?24:18,green)+path('M10 76H130',blue,1)+dot(70,76,6,red),
    b=>rep(6,i=>i===2?'':path('M12 '+(23+i*15)+'q32 -13 58 -3t58 -3',blue,3))+path(b?'M12 53Q44 40 70 50L106 57M70 50L103 45':'M12 53Q44 40 70 50',red,5)+dot(70,50,5,red),
    b=>oval(70,60,b?27:62,b?27:51,sky)+oval(70,60,27,14,blue)+path(b?'M47 61L56 82L66 75M93 61L84 82L74 75':'M48 60H10M92 60H130',blue,8)+dot(70,57,17,tan)+rep(2,i=>dot(b?65+i*10:10+i*120,b?76:60,5,red)),
    b=>box(4,7,132,106,sky,7)+rep(6,j=>rep(7,i=>dot(b?129-i*i*3.2:11+i*i*3.2,17+j*17,2,blue)))+path(b?'M70 111L39 48M70 9L98 80':'M70 111L101 48M70 9L42 80',ink,2)+oval(b?39:101,40,19,24,red)+dot(b?98:42,80,9,ink),
    b=>path('M5 100H135',tan,2)+rep(10,i=>oval(70,b&&i<5?49+i*2:10+i*10,34,7,'none',i===9?red:blue))
  ];
  const captions = [
  [
    "mixer-drum",
    "はこぶ とき",
    "だす とき",
    "ミキサーしゃは なぜ まわって いるの？"
  ],
  [
    "corn-silk",
    "かわの そと",
    "かわの なか",
    "とうもろこしの ヒゲは なんの ため？"
  ],
  [
    "tadpole-tail",
    "あしが そろう",
    "しっぽが ちぢむ",
    "おたまじゃくしの しっぽは どこへ いくの？"
  ],
  [
    "kangaroo-pouch",
    "うまれた ころ",
    "ふくろで そだつ",
    "カンガルーの あかちゃんは どうやって ふくろに はいるの？"
  ],
  [
    "tissue-pop",
    "はしを はさむ",
    "つぎが でる",
    "ティッシュは なぜ つぎの かみも でるの？"
  ],
  [
    "piano-action",
    "おとが ひびく",
    "おとが とまる",
    "ピアノの なかで なにが うごくの？"
  ],
  [
    "knit-loops",
    "あみもの",
    "おりもの",
    "セーターは どうして よく のびるの？"
  ],
  [
    "bottle-pitch",
    "みずが すこし",
    "みずが たっぷり",
    "びんに みずを たすと おとは どう かわる？"
  ],
  [
    "butter-cream",
    "ちいさな つぶ",
    "あつまった あと",
    "クリームを ふると なぜ バターに なるの？"
  ],
  [
    "pineapple-gelatin",
    "なまの くだもの",
    "かんづめ",
    "パイナップルを いれると ゼリーが かたまらないの？"
  ],
  [
    "peanut-underground",
    "はなの あと",
    "つちの なか",
    "ピーナッツは どうやって つちに もぐるの？"
  ],
  [
    "ladybug-wings",
    "とぶ とき",
    "しまう とちゅう",
    "てんとうむしの おおきな はねは どこ？"
  ],
  [
    "turtle-shell",
    "ひとの せなか",
    "カメの せなか",
    "カメは こうらを ぬげるの？"
  ],
  [
    "duckling-waves",
    "よこから みる",
    "うえから みる",
    "こガモは ならぶと およぎやすいの？"
  ],
  [
    "moon-jelly-growth",
    "かさなる おさら",
    "はなれた いちまい",
    "クラゲの あかちゃんは どんな かたち？"
  ],
  [
    "tree-branch-height",
    "ことし",
    "なんねんか あと",
    "きが のびると えだも うえに あがるの？"
  ],
  [
    "twin-fingerprints",
    "いきどまり",
    "ふたまた",
    "ふたごの ゆびの もようは おなじ？"
  ],
  [
    "skating-spin",
    "うでを ひらく",
    "むねに よせる",
    "うでを ちぢめると なぜ はやく まわるの？"
  ],
  [
    "balloon-car",
    "はしりだす",
    "とまる まえ",
    "くるまが はしりだすと ふうせんは どちらに いくの？"
  ],
  [
    "slinky-drop",
    "はなす まえ",
    "はなした すぐあと",
    "ばねを おとすと したの はしは どう なるの？"
  ]
];
  captions.forEach(([slug, left, right, question], i) => {
    const draw = views[i];
    F[slug] = {alt: question + ' ' + left, box:'0 0 160 132', svg:at(10,6,draw(false))};
    F[slug+'-compare'] = {
      alt: left + ' と ' + right, box:'0 0 320 156',
      svg:at(7,5,draw(false))+at(173,5,draw(true))+txt(77,143,left)+txt(243,143,right)
    };
  });
})();
