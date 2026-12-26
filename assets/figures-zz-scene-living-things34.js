// 場面の図：いきもの その34（バッタの れきし・ことば、さかなの きほん）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, shadow, cloud, person, add } = window.AHA_SCENE;
  // ---------- 部品 ----------
  // すわった バッタ（左むき、幅 244*s）。c を わたすと 色が かわる。jump は うしろあしを のばした すがた
  const HOP = `<path d="M116 160L112 180L96 198M144 164L152 184L146 195" stroke="#5c8a3f" stroke-width="6.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 116C166 104 236 122 282 156C284 162 280 166 274 166C228 176 160 178 118 166Z" fill="#9cc06a"/><path d="M118 166L118 150C168 162 228 164 283 158C283 164 280 166 274 166C228 176 160 178 118 166Z" fill="#7da14d"/><path d="M138 158V170M158 161V173M178 162V174M198 162V173M218 162V172" stroke="#5c8a3f" stroke-width="2.2"/><path d="M118 112C170 92 246 114 296 146C296 154 288 154 280 152C230 150 170 152 122 142Z" fill="#7fae52"/><path d="M122 142C170 152 230 150 280 152C288 154 296 154 296 148C240 142 180 136 120 130Z" fill="#5f8f3f"/><path d="M134 116C180 108 236 124 276 142" stroke="#b9d98c" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M94 108C106 98 128 98 146 108C150 124 148 144 138 160C122 166 104 162 94 154Z" fill="#8fbf5f"/><path d="M138 160C122 166 104 162 94 154V140C112 150 134 142 147 116C149 132 146 148 138 160Z" fill="#6d9c45"/><path d="M58 128C54 106 66 90 86 90C104 92 112 108 110 128C108 148 98 162 82 162C68 160 60 146 58 128Z" fill="#9ccb6b"/><path d="M110 128C108 148 98 162 82 162C74 161 68 156 64 149C84 152 102 134 102 100C108 108 111 118 110 128Z" fill="#74a54b"/><path d="M70 94L52 66M80 91L72 58" stroke="#6d9c45" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="82" cy="112" rx="11" ry="14" fill="#6b4a35"/><ellipse cx="80" cy="110" rx="7" ry="10" fill="#4a332a"/><circle cx="78" cy="106" r="3" fill="#fffdf8"/><path d="M64 142Q72 148 82 146" stroke="#4d7a33" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="92" cy="136" r="5" fill="#e3aab2" opacity=".8"/><path d="M108 156L90 176L70 200M132 162L122 184L112 197" stroke="#7fae52" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M156 160C152 144 168 134 182 124C204 104 222 78 238 58C246 54 252 60 248 70C238 104 212 144 184 164C172 172 160 170 156 160Z" fill="#a5d072"/><path d="M184 164C172 172 160 170 156 160C186 150 224 106 244 57C250 58 251 63 248 70C238 104 212 144 184 164Z" fill="#7fae52"/><path d="M176 148L188 146M190 136L202 133M204 120L216 116M218 102L230 97" stroke="#5c8a3f" stroke-width="2.6" stroke-linecap="round"/><path d="M243 64L254 150L262 200" stroke="#7fae52" stroke-width="7.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M262 200L244 206" stroke="#7fae52" stroke-width="6" stroke-linecap="round"/><path d="M250 100l6 -3M252 116l7 -3M254 132l7 -3M256 148l7 -3" stroke="#5c8a3f" stroke-width="2.6" stroke-linecap="round"/>`, JUMP = `<g transform="translate(-6 -14)"><path d="M158 146C176 138 218 150 262 172C268 178 264 184 256 182C220 176 172 176 160 166C152 160 152 150 158 146Z" fill="#7fae52"/><path d="M160 166C152 160 152 154 156 152C190 164 232 166 264 176C266 182 262 184 256 182C220 176 172 176 160 166Z" fill="#5c8a3f"/><path d="M260 178L300 202L340 220L354 214" stroke="#5c8a3f" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M286 190l4 -7M302 200l4 -7M318 207l4 -7" stroke="#4d7a33" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M116 160L112 180L96 198M144 164L152 184L146 195" stroke="#5c8a3f" stroke-width="6.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 116C166 104 236 122 282 156C284 162 280 166 274 166C228 176 160 178 118 166Z" fill="#9cc06a"/><path d="M118 166L118 150C168 162 228 164 283 158C283 164 280 166 274 166C228 176 160 178 118 166Z" fill="#7da14d"/><path d="M138 158V170M158 161V173M178 162V174M198 162V173M218 162V172" stroke="#5c8a3f" stroke-width="2.2"/><path d="M118 112C170 92 246 114 296 146C296 154 288 154 280 152C230 150 170 152 122 142Z" fill="#7fae52"/><path d="M122 142C170 152 230 150 280 152C288 154 296 154 296 148C240 142 180 136 120 130Z" fill="#5f8f3f"/><path d="M134 116C180 108 236 124 276 142" stroke="#b9d98c" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M94 108C106 98 128 98 146 108C150 124 148 144 138 160C122 166 104 162 94 154Z" fill="#8fbf5f"/><path d="M138 160C122 166 104 162 94 154V140C112 150 134 142 147 116C149 132 146 148 138 160Z" fill="#6d9c45"/><path d="M58 128C54 106 66 90 86 90C104 92 112 108 110 128C108 148 98 162 82 162C68 160 60 146 58 128Z" fill="#9ccb6b"/><path d="M110 128C108 148 98 162 82 162C74 161 68 156 64 149C84 152 102 134 102 100C108 108 111 118 110 128Z" fill="#74a54b"/><path d="M70 94L52 66M80 91L72 58" stroke="#6d9c45" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="82" cy="112" rx="11" ry="14" fill="#6b4a35"/><ellipse cx="80" cy="110" rx="7" ry="10" fill="#4a332a"/><circle cx="78" cy="106" r="3" fill="#fffdf8"/><path d="M64 142Q72 148 82 146" stroke="#4d7a33" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="92" cy="136" r="5" fill="#e3aab2" opacity=".8"/><path d="M108 156L90 176L70 200M132 162L122 184L112 197" stroke="#7fae52" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M158 146C176 138 218 150 262 172C268 178 264 184 256 182C220 176 172 176 160 166C152 160 152 150 158 146Z" fill="#a5d072"/><path d="M160 166C152 160 152 154 156 152C190 164 232 166 264 176C266 182 262 184 256 182C220 176 172 176 160 166Z" fill="#7fae52"/><path d="M260 178L300 202L340 220L354 214" stroke="#7fae52" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M286 190l4 -7M302 200l4 -7M318 207l4 -7" stroke="#5c8a3f" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, FLY = `<path d="M8 -4C26 -34 64 -46 92 -36C88 -16 50 2 14 4Z" fill="#e9d9ae" opacity=".85"/><path d="M4 -4C6 -34 34 -66 64 -72C70 -52 44 -14 16 2Z" fill="#c9ab74"/><path d="M-14 -8C20 -12 60 -6 88 8C60 16 14 16 -12 10Z" fill="#a87c4c"/><path d="M-13 4C20 8 60 8 88 8C60 16 14 16 -12 10Z" fill="#7f5a35"/><path d="M16 6L52 24L78 20M-8 10L-16 22M4 12L0 24" stroke="#7f5a35" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-46 -2C-46 -18 -32 -22 -16 -16C-6 -10 -6 10 -14 16C-30 22 -46 14 -46 -2Z" fill="#c0925c"/><path d="M-10 6Q-10 14 -14 16C-30 22 -44 16 -46 2C-34 10 -18 8 -10 -6Z" fill="#96693c"/><circle cx="-33" cy="-5" r="6" fill="#3f2d22"/><circle cx="-35" cy="-7.5" r="1.9" fill="#fffdf8"/><path d="M-38 -15L-48 -26M-32 -18L-38 -30" stroke="#7f5a35" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, CRAY = `<path d="M-7 -44C-14 -74 -20 -96 -6 -116M7 -44C14 -74 14 -96 24 -118" stroke="#a83d31" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M-5 -46L-9 -64M5 -46L9 -64" stroke="#a83d31" stroke-width="2.5" stroke-linecap="round"/><path d="M18 -14L52 -22L72 -6" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 -2L56 -2L76 14" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 10L54 18L70 38" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 20L46 36L58 58" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g transform="scale(-1 1)"><path d="M18 -14L52 -22L72 -6" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 -2L56 -2L76 14" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 10L54 18L70 38" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 20L46 36L58 58" stroke="#a83d31" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M22 -30L46 -36L56 -56" stroke="#a83d31" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 -54C36 -72 38 -96 54 -114C60 -104 60 -94 58 -84C62 -88 66 -96 72 -104C80 -88 78 -66 68 -54C62 -48 52 -48 46 -54Z" fill="#d5604c"/><path d="M68 -54C62 -48 52 -48 46 -54C44 -58 42 -62 41 -67C52 -58 66 -70 72 -104C80 -88 78 -66 68 -54Z" fill="#b04335"/><path d="M45 -74Q45 -88 52 -98" stroke="#f0a898" stroke-width="4" fill="none" stroke-linecap="round"/><g transform="scale(-1 1)"><path d="M22 -30L46 -36L56 -56" stroke="#a83d31" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 -54C36 -72 38 -96 54 -114C60 -104 60 -94 58 -84C62 -88 66 -96 72 -104C80 -88 78 -66 68 -54C62 -48 52 -48 46 -54Z" fill="#d5604c"/><path d="M68 -54C62 -48 52 -48 46 -54C44 -58 42 -62 41 -67C52 -58 66 -70 72 -104C80 -88 78 -66 68 -54Z" fill="#b04335"/><path d="M45 -74Q45 -88 52 -98" stroke="#f0a898" stroke-width="4" fill="none" stroke-linecap="round"/></g><path d="M0 78L-34 88C-38 102 -28 110 -18 108L-4 86ZM0 78L34 88C38 102 28 110 18 108L4 86Z" fill="#b04335"/><path d="M-11 80C-16 98 -10 112 0 112S16 98 11 80Z" fill="#d5604c"/><path d="M-26 92l-3 12M26 92l3 12M0 90V106" stroke="#8e3026" stroke-width="2" stroke-linecap="round"/><path d="M-14 68Q0 62 14 68L17 79Q0 87 -17 79Z" fill="#c4523f"/><path d="M4.9 65L14 68L17 79Q9.8 83 4.9 83Z" fill="#a83d31"/><path d="M-15.7 58.5Q0 52.5 15.7 58.5L18.7 69.5Q0 77.5 -18.7 69.5Z" fill="#d5604c"/><path d="M5.5 55.5L15.7 58.5L18.7 69.5Q11 73.5 5.5 73.5Z" fill="#a83d31"/><path d="M-17.4 49Q0 43 17.4 49L20.4 60Q0 68 -20.4 60Z" fill="#c4523f"/><path d="M6.1 46L17.4 49L20.4 60Q12.2 64 6.1 64Z" fill="#a83d31"/><path d="M-19.1 39.5Q0 33.5 19.1 39.5L22.1 50.5Q0 58.5 -22.1 50.5Z" fill="#d5604c"/><path d="M6.7 36.5L19.1 39.5L22.1 50.5Q13.4 54.5 6.7 54.5Z" fill="#a83d31"/><path d="M-20.8 30Q0 24 20.8 30L23.8 41Q0 49 -23.8 41Z" fill="#c4523f"/><path d="M7.3 27L20.8 30L23.8 41Q14.6 45 7.3 45Z" fill="#a83d31"/><path d="M-22.5 20.5Q0 14.5 22.5 20.5L25.5 31.5Q0 39.5 -25.5 31.5Z" fill="#d5604c"/><path d="M7.9 17.5L22.5 20.5L25.5 31.5Q15.7 35.5 7.9 35.5Z" fill="#a83d31"/><path d="M-26 20C-30 -8 -22 -36 0 -52C22 -36 30 -8 26 20Q0 32 -26 20Z" fill="#d5604c"/><path d="M6 -47C24 -34 30 -8 26 20Q14 26 2 26C18 6 18 -24 6 -47Z" fill="#b04335"/><path d="M-22 -4Q0 12 22 -4" stroke="#8e3026" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-17 -16Q-14 -28 -6 -36" stroke="#f0a898" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-14" cy="-38" r="5" fill="#3a3833"/><circle cx="-15.6" cy="-39.8" r="1.7" fill="#fffdf8"/><circle cx="14" cy="-38" r="5" fill="#3a3833"/><circle cx="12.4" cy="-39.8" r="1.7" fill="#fffdf8"/>`, FISH = `<path d="M238 116C252 106 270 78 286 70C292 86 282 104 278 120C284 136 294 152 288 170C270 164 252 134 238 126Z" fill="#c9604e"/><path d="M240 122C254 124 268 122 278 120C284 136 294 152 288 170C270 164 252 134 238 126Z" fill="#a84a3a"/><path d="M252 112L276 86M252 128L278 154M256 120H272" stroke="#eba092" stroke-width="2.5" stroke-linecap="round"/><path d="M108 70C124 42 160 34 192 46C210 54 224 72 232 94Z" fill="#c9604e"/><path d="M126 62L132 48M144 58L148 40M162 58L166 41M180 62L186 47M198 70L206 58M212 80L220 72" stroke="#eba092" stroke-width="2.5" stroke-linecap="round"/><path d="M168 172C182 184 200 188 210 182C214 172 216 160 222 148Z" fill="#a84a3a"/><path d="M48 128C64 88 104 62 150 62C196 62 226 92 248 116V126C226 152 196 180 150 180C104 180 66 162 48 128Z" fill="#e27f6d"/><path d="M48 128C90 148 200 158 248 118V126C226 152 196 180 150 180C104 180 66 162 48 128Z" fill="#f6d3c4"/><path d="M248 118V126C226 152 196 180 150 180C130 180 112 177 97 171C150 176 206 158 236 122Z" fill="#dda99a"/><path d="M110 74C130 96 132 142 112 170" stroke="#b9523f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M156 84q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M178 80q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M200 86q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M146 104q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M167 100q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M189 100q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M211 104q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M156 122q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M178 120q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M200 122q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M222 118q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M168 140q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M190 140q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M211 136q-12 8 0 16" stroke="#f2b3a4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M84 86Q104 72 130 70" stroke="#f7c5b8" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#8fc6e0"><circle cx="150" cy="76" r="2.6"/><circle cx="176" cy="74" r="2.6"/><circle cx="200" cy="82" r="2.6"/><circle cx="222" cy="102" r="2.6"/><circle cx="214" cy="96" r="2"/></g><path d="M132 130C150 122 172 130 184 146C172 158 148 156 134 146Z" fill="#c9604e"/><path d="M142 136L170 142M142 144L166 150" stroke="#eba092" stroke-width="2.5" stroke-linecap="round"/><circle cx="86" cy="110" r="13" fill="#fffdf8"/><circle cx="84" cy="111" r="8" fill="#3a3833"/><circle cx="81.4" cy="108.1" r="2.7" fill="#fffdf8"/><path d="M49 130Q62 138 74 134" stroke="#a84a3a" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="92" cy="134" r="6" fill="#e59a90" opacity=".8"/>`;
  const RICE = { '#9cc06a': '#c3c978', '#7da14d': '#a5a851', '#7fae52': '#a9b856', '#5f8f3f': '#8a7443', '#8fbf5f': '#b9c569', '#6d9c45': '#93a048', '#9ccb6b': '#c6d07a', '#74a54b': '#a0ac4e', '#a5d072': '#cdd684', '#b9d98c': '#dbe0a4' };
  const tint = (s, c) => (c ? s.replace(/#[0-9a-f]{6}/g, k => c[k] || k) : s);
  const hop = (x, y, s, flip, c, body = HOP, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s}) translate(-175 -135)">${tint(body, c)}</g>`;
  const fly = (x, y, s, r = 0, f = -1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s * f} ${s})">${FLY}</g>`;
  const cray = (x, y, s, r, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${tint(CRAY, c)}</g>`;
  // 小さい バッタ（右むき、長さ やく30*s）。n=1 は はねの ない ようちゅう
  const bug = (x, y, s = 1, r = 0, n = 0, f = 1) => {
    const [a, b, d] = n ? ['#9cc06a', '#7fae52', '#5c8a3f'] : ['#c0925c', '#a87c4c', '#7f5a35'];
    return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s * f} ${s})"><path d="M4 3l3 7M-1 3l-1 7M-10 -7L-13 9" stroke="${d}" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M-19 2Q-8 -5 6 -4V4Q-10 7 -19 2Z" fill="${b}"/>${n ? `<path d="M-13 -1v5M-8 -3v7M-3 -4v8" stroke="${d}" stroke-width="1"/>` : `<path d="M-22 1Q-8 -8 6 -5L3 1Q-10 2 -22 1Z" fill="${d}"/>`}<path d="M-1 4L-10 -7" stroke="${a}" stroke-width="3.6" stroke-linecap="round"/><ellipse cx="8" cy="-1.5" rx="5" ry="5.5" fill="${a}"/><circle cx="10" cy="-3" r="1.6" fill="#3f2d22"/><path d="M9 -7l4 -5M11 -6l5 -3" stroke="${d}" stroke-width="1.1" stroke-linecap="round"/></g>`;
  };
  // たまごの かたまり
  const pod = (x, y, s = 1, r = 0, c = '#d9c08a', e = '#f6e9c6') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-6" y="-12" width="12" height="24" rx="6" fill="${c}"/><path d="M1 -12Q6 -11 6 -5V6Q6 12 0 12Q4 0 1 -12Z" fill="#a88a50" opacity=".45"/><path d="M-3 -6l4 -2M-3 -1l4 -2M-3 4l4 -2M0 8l3 -2" stroke="${e}" stroke-width="3" stroke-linecap="round"/></g>`;
  const podA = [[0, 0, 20], [14, 2, -30], [27, -1, 60], [40, 2, -10], [54, 0, 40], [67, 2, -50], [80, 0, 15], [94, 1, -25]];
  // 木の ます
  const masu = (x, y, s, inside) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -34L-31 -50H31L40 -34Z" fill="#8a6449"/><path d="M-34 -36L-27 -46H27L34 -36Z" fill="#5f4632"/>${inside}<path d="M-40 -34H40V8Q40 10 38 10H-38Q-40 10 -40 8Z" fill="#dcb482"/><path d="M-40 -34H40V-28H-40Z" fill="#efd0a4"/><path d="M40 -34V8Q40 10 38 10H26V-34Z" fill="#c4985f"/><path d="M-40 -18h7v10h-7zM-40 0h7v10h-6zM33 -18h7v10h-7zM33 0h7v9h-7z" fill="#a97c4c"/><path d="M-26 -14Q0 -17 22 -14M-26 0Q0 -4 22 0" stroke="#c4985f" stroke-width="1.4" fill="none"/></g>`;
  const coin = (x, y, r = 9, a = '#e5b844', b = '#b98a2c') => `<ellipse cx="${x}" cy="${y + 2.500}" rx="${r}" ry="${r * 0.5}" fill="${b}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.5}" fill="${a}"/><ellipse cx="${x - 1}" cy="${y - 0.4}" rx="${r * 0.6}" ry="${r * 0.26}" fill="#fff" opacity=".3"/>`;
  // ぼうし。person の あとに おなじ x, y, s で かさねる
  const hat = (x, y, s, k) => `<g transform="translate(${x} ${y}) scale(${s})">${k === 'straw' ? '<path d="M-14 -35Q-4 -48 0 -48T14 -35Q0 -31 -14 -35Z" fill="#dcbf7c"/><path d="M0 -48Q4 -48 14 -35Q8 -33 3 -33Q5 -41 0 -48Z" fill="#bd9c58"/>' : '<path d="M-9 -36Q-10 -45 0 -45T9 -36Q0 -39 -9 -36Z" fill="#33475a"/><path d="M-9 -36.500Q0 -40 9 -36.500V-34.500Q0 -38 -9 -34.500Z" fill="#c9a24a"/><path d="M-8 -34.800Q0 -38.500 8 -34.800Q0 -33 -8 -34.800Z" fill="#22303d"/>'}</g>`;
  const grass = (list, c = '#7fa565', h = 22) => `<path d="${list.map(([x, y, k = 1]) => `M${x - 7 * k} ${y}Q${x - 6 * k} ${y - h * 0.5 * k} ${x - 10 * k} ${y - h * 0.8 * k}Q${x - 3 * k} ${y - h * 0.5 * k} ${x - 2 * k} ${y - h * 0.2 * k}Q${x - 1 * k} ${y - h * 0.8 * k} ${x + 3 * k} ${y - h * k}Q${x + 2 * k} ${y - h * 0.5 * k} ${x + 3 * k} ${y - h * 0.2 * k}Q${x + 6 * k} ${y - h * 0.5 * k} ${x + 11 * k} ${y - h * 0.7 * k}Q${x + 7 * k} ${y - h * 0.3 * k} ${x + 7 * k} ${y}Z`).join('')}" fill="${c}"/>`;
  const V = (x, y, s, size, c = INK) => `<g class="lb">${[...s].map((h, i) => (/[ッっ]/.test(h) ? T(x + size * 0.12, y + size * (0.86 + i * 1.08) - size * 0.14, h, size, c) : T(x, y + size * (0.86 + i * 1.08), h, size, c))).join('')}</g>`;
  const gbug = (...a) => bug(...a).replace(/#a87c4c/g, '#7fae52').replace(/#7f5a35/g, '#5c8a3f').replace(/#c0925c/g, '#9ccb6b');
  const stone = (x, y, s, t = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0H40L36 -9H-36Z" fill="#8a958f"/><path d="M-28 -8C-32 -40 -28 -78 -14 -90C0 -98 20 -92 26 -72C31 -50 30 -26 28 -8Z" fill="#aeb8b4"/><path d="M10 -93C20 -90 25 -82 26 -72C31 -50 30 -26 28 -8H14C20 -40 20 -70 10 -93Z" fill="#8a958f"/><path d="M-20 -72Q-16 -84 -8 -87" stroke="#d3dad6" stroke-width="3" fill="none" stroke-linecap="round"/>${t ? '' : '<path d="M-3 -74V-22" stroke="#6b7772" stroke-width="5" stroke-dasharray="7 4"/>'}</g>`;
  const wood = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#b98f62"/><path d="M${x} ${y + h * 0.25}h${w}M${x} ${y + h * 0.5}h${w}M${x} ${y + h * 0.75}h${w}" stroke="#9a734b" stroke-width="1.500"/>`;
  const rain = (n, w, h, y0, x0 = 0) => `<path d="${Array.from({ length: n }, (_, i) => `M${x0 + ((i * 47) % w)} ${y0 + ((i * 31) % h)}l-4 12`).join('')}" stroke="#7ba6c4" stroke-width="2" stroke-linecap="round"/>`;

  // ---------- バッタの れきし ----------
  add('ghh-buy', '320 226', '1881ねん 6がつから とった バッタを ますで はかって かいあげた', `${bg(226, '#cfe3e4')}
    <path d="M0 96L60 66L120 92L170 72L230 98V130H0Z" fill="#9fb59a"/><path d="M0 108Q100 96 200 106V160H0Z" fill="#b9c98c"/>
    ${wood(196, 40, 124, 110)}<path d="M186 42L206 18H320V42Z" fill="#6d5a40"/><path d="M186 42H320V47H186Z" fill="#54442f"/><rect x="262" y="62" width="40" height="34" fill="#e9dcb8"/><path d="M282 62v34M262 79h40" stroke="#8a6449" stroke-width="3"/>
    <path d="M0 146H320V226H0Z" fill="#c9ad7a"/>
    ${person(62, 178, 1.9, { top: '#6f8fa6', bottom: '#5b4636', legs: false })}${hat(62, 178, 1.9, 'straw')}
    ${person(232, 178, 1.9, { top: '#33475a', bottom: '#33475a', legs: false })}${hat(232, 178, 1.9, 'cap')}<path d="M232 134v22" stroke="#c9a24a" stroke-width="2.500" stroke-dasharray="2.500 5"/>
    <path d="M14 152H306L318 176H2Z" fill="#b0835a"/><path d="M14 152H306L309 158H11Z" fill="#c79a6e"/><path d="M2 176H318V186H2Z" fill="#8a6449"/><path d="M20 186h12v40h-12zM288 186h12v40h-12z" fill="#7a573e"/>
    ${masu(130, 164, 0.92, [[-20, -42, 8], [0, -41, -8], [20, -42, 12], [-10, -50, -14], [11, -51, 6], [0, -58, 0]].map(([x, y, r], i) => bug(x, y, 0.9, r, 0, i % 2 ? -1 : 1)).join(''))}
    ${coin(206, 168)}${coin(206, 164)}${coin(206, 160)}${coin(228, 170)}${coin(228, 166)}${coin(250, 168)}
    ${arrow(192, 142, 90, 14, '#e09d62', 7)}
    ${tag(76, 24, '1881ねん 6がつ〜')}${tag(142, 66, 'ます', 134, 138)}${tag(288, 128, 'おかね', 253, 166)}
    ${tag(160, 206, 'バッタを かいあげた', null, null, 13)}`);

  add('ghh-1882', '320 226', '1882ねん、さっぽろくで ようちゅう やく 33こく（6トン）、たまご やく 752こく（135トン）', `${bg(226, '#d9c4a2')}
    <path d="M0 0H320V20H0Z" fill="#8a6449"/><path d="M40 20V170M120 20V170M200 20V170M280 20V170" stroke="#c9ae86" stroke-width="3"/>
    <path d="M0 162H320V226H0Z" fill="#a98a63"/><path d="M0 90H320V96H0Z" fill="#a97c4c"/><path d="M0 96H320V100H0Z" fill="#8a6449" opacity=".5"/>
    ${shadow(170, 164, 134, 5)}
    ${bug(80, 73, 1.5, 0, 1)}<path d="M32 52Q37 46 42 52V60H32Z" fill="#7fae52"/><path d="M32 56h10v34h-10z" fill="#dcb482"/><path d="M39 56h3v34h-3z" fill="#b98a5c"/><path d="M32 56h10v4h-10z" fill="#efd0a4"/>
    <path d="M32 130Q60 112 100 120Q150 108 190 119Q230 110 257 130V140H32Z" fill="#cdb078"/>
    ${Array.from({ length: 21 }, (_, i) => pod(41 + i * 10.4, 126 - (i % 3) * 3 + (i % 2) * 2, 0.62, (i * 67) % 130 - 65)).join('')}
    <path d="M32 130H257V164H32Z" fill="#dcb482"/><path d="M32 130H257V135H32Z" fill="#efd0a4"/><path d="M247 130H257V164H247Z" fill="#b98a5c"/><path d="M36 147H246" stroke="#c4985f" stroke-width="1.500"/>
    ${pod(286, 146, 1.25, 20)}
    ${tag(84, 30, '1882ねん さっぽろく')}
    ${tag(208, 72, 'ようちゅう 6トン（33こく）')}
    ${T(140, 153, 'たまご 135トン（752こく）', 14)}
    ${tag(160, 200, 'たまごが いっぱい', null, null, 13)}`);

  add('ghh-1883', '320 230', '1883ねん、ようちゅう 1しょう 20せん。やまはなの とんでんへいも たいじに でた', `${bg(230, '#dbe7e2')}
    <path d="M0 92L46 50L96 80L148 44L204 84L262 58L320 88V130H0Z" fill="#a3b8a0"/>
    <path d="M246 104V78L272 62L298 78V104Z" fill="#b98f62"/><path d="M272 62L298 78V104H276Z" fill="#9a734b"/><path d="M240 82L272 56L304 82L300 86L272 64L244 86Z" fill="#6d5a40"/><path d="M262 88h12v16h-12z" fill="#5f4632"/>
    <path d="M0 104Q160 92 320 102V230H0Z" fill="#a9bd7c"/><path d="M0 150Q160 138 320 148V230H0Z" fill="#a08056"/><path d="M0 172Q80 164 150 168M0 196Q80 190 150 192" stroke="#7f6240" stroke-width="5" fill="none"/>
    ${grass([[20, 158], [150, 152, 0.8], [308, 152, 0.9], [96, 150, 0.8]], '#7fa565')}
    <path d="M38 142L22 86" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/><path d="M8 82Q-2 112 16 124Q30 112 36 80Z" fill="#fffdf8" opacity=".75"/><ellipse cx="22" cy="81" rx="14" ry="4.500" fill="none" stroke="#6f7f88" stroke-width="2.500"/>
    <path d="M136 104V182" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/><path d="M128 178H144V192Q136 202 128 192Z" fill="#8d9ca4"/>
    ${shadow(58, 198, 24)}${shadow(110, 198, 24)}
    ${person(58, 198, 2.1, { top: '#3f566b', bottom: '#33475a' })}${hat(58, 198, 2.1, 'cap')}${person(114, 198, 2.1, { top: '#3f566b', bottom: '#33475a', hair: '#3f3a36' })}${hat(114, 198, 2.1, 'cap')}
    <path d="M58 150v22M114 150v22" stroke="#c9a24a" stroke-width="2.500" stroke-dasharray="2.500 5"/>
    ${shadow(204, 188, 34)}${masu(200, 180, 0.75, [[-18, -42, 6], [2, -42, -8], [21, -42, 8], [-8, -51, 0], [12, -51, 8]].map(([x, y, r]) => bug(x, y, 0.95, r, 1)).join(''))}
    ${arrow(256, 170, 90, 12)}${coin(280, 180, 14, '#cfd6d8', '#8d9ca4')}${coin(280, 175, 14, '#cfd6d8', '#8d9ca4')}
    ${tag(50, 20, '1883ねん')}${tag(142, 66, 'とんでんへい', 118, 114)}
    ${tag(208, 118, 'ようちゅう 1しょう', 204, 140)}${tag(282, 150, '20せん', 281, 173)}
    ${tag(160, 214, 'へいたいも たいじ', null, null, 13)}`);

  add('ghh-mound', '320 236', 'うねの かたちに ほった みぞに たまごや ようちゅうを いれ、やく 25センチの つちを かぶせた', `${bg(236, '#cfe3e4')}${cloud(270, 30, 0.8)}
    <path d="M0 78Q80 60 160 70T320 62V120H0Z" fill="#b9c98c"/>
    <path d="M0 96Q12 82 26 96Q40 82 54 96Q68 82 82 96H320V130H0Z" fill="#c9ad7a"/>
    <path d="M96 98L74 66" stroke="#8a6449" stroke-width="3.500" stroke-linecap="round"/><path d="M96 92L106 102Q104 110 94 106L88 98Z" fill="#7d8c94"/>${person(66, 112, 1.35, { top: '#6f8fa6', bottom: '#5b4636' })}${hat(66, 112, 1.35, 'straw')}
    <path d="M0 126Q34 122 64 124C104 122 116 84 166 84S228 122 268 124Q300 122 320 126V236H0Z" fill="#d0b27c"/>
    <path d="M0 132Q34 128 64 130C80 130 94 124 104 118V172H230V118C240 126 252 130 268 130Q300 128 320 132V236H0Z" fill="#a98458"/>
    <path d="M0 196Q160 186 320 196V236H0Z" fill="#8f6d47"/>
    <path d="M104 134H230L222 178Q166 188 112 178Z" fill="#6b4c33"/>
    ${podA.map(([x, y, r]) => pod(119 + x * 1.03, 168 + y, 0.85, r)).join('')}${podA.slice(0, 6).map(([x, y, r]) => pod(126 + x * 1.18, 150 + y, 0.8, -r)).join('')}
    ${bug(150, 143, 0.8, 8, 1)}${bug(196, 145, 0.8, -6, 1, -1)}${bug(176, 161, 0.8, 0, 1)}
    <path d="M128 106l4 2M190 100l4 1M202 116l4 2M144 118l4 -1M172 124l4 1M20 160l5 2M60 180l5 1M280 170l5 2M250 190l5 1M40 210l5 1" stroke="#8a6a42" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <path d="M166 90V128" stroke="${INK}" stroke-width="1.800"/><path d="M166 86l-4 7h8zM166 132l-4 -7h8z" fill="${INK}"/>
    ${tag(218, 74, 'つち 25cm', 166, 108)}${tag(276, 158, 'たまご', 217, 169)}${tag(52, 158, 'ようちゅう', 142, 144)}
    ${tag(160, 214, 'つちに うめた＝バッタづか', null, null, 13)}`);

  {
    const ridge = (x, w) => `<path d="M${160 + (x - 160) * 0.42} 142Q${160 + (x + w / 2 - 160) * 0.42} 132 ${160 + (x + w - 160) * 0.42} 142L${x + w} 232H${x}Z" fill="#cfb27a"/><path d="M${160 + (x + w / 2 - 160) * 0.42} 137Q${160 + (x + w * 0.8 - 160) * 0.42} 137 ${160 + (x + w - 160) * 0.42} 142L${x + w} 232H${x + w * 0.5}Z" fill="#a88a56"/>`;
    add('ghh-teine', '320 232', 'ていねくの バッタづかは、1959ねんの しんぶんで ひがしにし 600メートル、みなみきた 50メートル。うねは 100ぽんほど', `${bg(232, '#dcc795')}
    <path d="M0 0H320V20Q240 30 160 22T0 28Z" fill="#7fb6ce"/><path d="M0 28Q80 14 160 22T320 20" stroke="${WHITE}" stroke-width="3" fill="none"/>
    <path d="M0 40Q80 30 160 38T320 34V126H0Z" fill="#b4c78a"/>
    ${[[8, 50], [40, 46], [300, 48], [264, 46]].map(([x, y]) => `<circle cx="${x + 2}" cy="${y + 2}" r="8" fill="#5f8a55" opacity=".5"/><circle cx="${x}" cy="${y}" r="8" fill="#76a368"/><circle cx="${x - 2}" cy="${y - 2}" r="4" fill="#94bd82"/>`).join('')}
    <path d="M22 72H290V94.300H22Z" fill="#d9bf86"/><path d="M22 83.200H290" stroke="#9a7a48" stroke-width="22.300" stroke-dasharray="1.300 1.380"/>
    <path d="M26 62H286" stroke="${INK}" stroke-width="1.500"/><path d="M22 62l7 -3.500v7zM290 62l-7 -3.500v7z" fill="${INK}"/><path d="M300 76V90" stroke="${INK}" stroke-width="1.500"/><path d="M300 71.500l-3.500 6.500h7zM300 94.500l-3.500 -6.500h7z" fill="${INK}"/>
    <rect x="146" y="69" width="28" height="28" rx="3" fill="none" stroke="#c9634e" stroke-width="2.500"/><path d="M146 97L20 134H300L174 97Z" fill="#fffdf8" opacity=".35"/>
    <path d="M0 134H320V232H0Z" fill="#cfe3e4"/><path d="M0 142H320V232H0Z" fill="#94b06f"/>
    ${[-160, -96, -32, 32, 96, 160, 224, 288, 352, 416].map(x => ridge(x, 54)).join('')}
    ${grass([[30, 226, 0.8], [90, 214, 0.6], [152, 228, 0.8], [216, 212, 0.6], [286, 226, 0.8]], '#7fa565')}
    <path d="M0 134H320" stroke="#c9634e" stroke-width="2.500"/>
    ${tag(160, 48, 'ひがしにし 600m')}${tag(258, 112, 'みなみきた 50m', 300, 84)}
    ${tag(72, 112, 'うね 100ぽんほど', 84, 85)}${tag(160, 210, 'ながい うねが ならぶ', null, null, 13)}`);
  }

  add('ghh-end', '320 236', '1884ねんの なつの ながあめで、かえる まえの バッタの おおくが しんだ。1885ねんに おわりを ほうこく', `${bg(236, '#a9b9c0')}
    ${cloud(40, 32, 1.7, '#7f929b')}${cloud(150, 26, 1.8, '#8a9ca5')}${cloud(92, 44, 1.5, '#93a5ad')}
    ${rain(26, 210, 64, 56)}
    <path d="M0 122Q110 112 212 120V236H0Z" fill="#7f9a68"/><path d="M0 134Q110 126 212 132V236H0Z" fill="#8f6d47"/><path d="M0 168Q110 160 212 168V236H0Z" fill="#775737"/>
    <path d="M18 132Q56 124 96 130Q90 142 56 141Q24 141 18 132Z" fill="#8dbbd3"/><path d="M130 130Q160 124 196 130Q188 140 162 139Q138 139 130 130Z" fill="#8dbbd3"/><path d="M36 133h24M146 132h20" stroke="#cfe3ee" stroke-width="2" stroke-linecap="round"/>
    ${grass([[8, 130, 0.8], [112, 128, 0.8], [204, 130, 0.6]], '#5f8a55')}
    ${[[34, 162, 12], [76, 166, -14], [118, 160, 8], [166, 164, -10]].map(([x, y, r]) => pod(x, y, 1.15, r, '#b3a68a', '#d8d2c0')).join('')}
    <path d="M56 144v8M98 146v8M142 144v8M188 144v8M52 178v6M96 180v6M144 178v6" stroke="#8dbbd3" stroke-width="3" stroke-linecap="round"/>
    <path d="M212 0H320V236H212Z" fill="#f0e2c6"/><path d="M212 150H320V236H212Z" fill="#b98f62"/><path d="M212 0H216V236H212Z" fill="${WHITE}"/>
    ${person(268, 176, 1.8, { top: '#3a4148', bottom: '#3a4148', legs: false, arm: '<path d="M-6 -21L-10 -13L-5 -9M6 -21L10 -13L5 -9" stroke="#3a4148" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
    <path d="M222 168H314V180H222Z" fill="#8a6449"/><path d="M222 168H314V172H222Z" fill="#a97c4c"/><path d="M228 180h9v56h-9zM299 180h9v56h-9z" fill="#7a573e"/>
    <path d="M250 142H286V170H250Z" fill="${WHITE}"/><path d="M278 148v16M271 148v16M264 148v12M257 148v16" stroke="#8a8478" stroke-width="2"/><circle cx="249.500" cy="160" r="3.200" fill="#f3cfae"/><circle cx="286.500" cy="160" r="3.200" fill="#f3cfae"/>
    ${tag(78, 104, '1884ねん ながあめ')}${tag(94, 192, 'かえる まえの たまご', 80, 172)}
    ${tag(268, 24, '1885ねん')}${T(268, 52, 'おわりを ほうこく', 11.5)}
    ${tag(106, 221, 'ながあめで おわった', null, null, 13)}`);

  add('ghh-site', '320 230', '1967ねんに いしぶみ、1978ねんに さっぽろしの しせきに なった', `${bg(230, '#cfe6ee')}${cloud(178, 40, 0.8)}${cloud(258, 22, 0.7)}
    <path d="M0 86H320V112H0Z" fill="#7fb6ce"/><path d="M0 104Q80 94 160 102T320 98V130H0Z" fill="#dcc795"/>
    <path d="M0 120Q30 104 62 120Q94 104 126 120Q158 104 190 120Q222 104 254 120Q286 104 320 120V230H0Z" fill="#9dbb7a"/><path d="${[34, 98, 162, 226].map(x => `M${x} 112Q${x + 18} 113 ${x + 28} 120Q${x + 20} 134 ${x + 6} 146Q${x + 14} 124 ${x} 112Z`).join('')}" fill="#7fa565"/>
    <path d="M0 168Q160 154 320 166V230H0Z" fill="#84a868"/>
    ${grass([[18, 170, 0.9], [130, 164, 0.7], [310, 172, 0.9], [184, 168, 0.8], [40, 206, 0.8], [290, 208, 0.8]], '#668c50')}
    ${shadow(102, 180, 52, 6)}${stone(100, 178, 1.25, 1)}
    ${V(100, 80, 'バッタづか', 14, '#3a3833')}
    ${shadow(236, 184, 34, 4)}<path d="M212 130h6v54h-6zM252 130h6v54h-6z" fill="#7a573e"/><path d="M200 104H270V142H200Z" fill="#8a6449"/><path d="M204 108H266V138H204Z" fill="#f3e6cb"/><path d="M196 104L235 92L274 104Z" fill="#6d5a40"/>
    ${T(235, 128, 'しの しせき', 11.5)}
    ${tag(76, 46, '1967ねん いしぶみ', 92, 70)}${tag(252, 70, '1978ねん', 240, 96)}
    ${tag(160, 208, 'いまも のこる バッタづか', null, null, 13)}`);

  add('ghh-now', '320 230', 'いまは こくれんの きかんが よほうする。のっぽろしんりんこうえんでは 2015ねんごろから トノサマバッタが へった', `${bg(230, '#e3dccb')}
    <path d="M0 170H160V230H0Z" fill="#b98f62"/><path d="M0 166H160V171H0Z" fill="${WHITE}"/>
    <rect x="12" y="50" width="136" height="84" rx="6" fill="#4a5a66"/><rect x="17" y="55" width="126" height="74" rx="3" fill="#8dbbd3"/>
    <path d="M17 66Q40 56 62 66Q84 62 92 78Q104 84 98 98Q84 104 76 129H46Q44 108 28 104H17Z" fill="#e2c98f"/><path d="M106 129Q104 104 116 94Q124 78 143 78V129Z" fill="#e2c98f"/>
    <circle cx="56" cy="88" r="13" fill="#c9634e" opacity=".3"/><path d="${[[49, 84], [58, 81], [53, 90], [63, 89], [49, 96], [59, 96]].map(([x, y]) => `M${x - 4} ${y}q4 -2.500 8 0q-4 2.500 -8 0ZM${x - 1} ${y}l3 -5l1.500 4Z`).join('')}" fill="#7f5a35"/>
    <path d="M72 84Q94 70 112 92" stroke="#c9634e" stroke-width="3" stroke-dasharray="5 4" fill="none"/><path d="M116 98l-9 -4l7 -6z" fill="#c9634e"/>
    <path d="M70 134h20l4 12h-28z" fill="#6f7f88"/><path d="M8 146H152V156H8Z" fill="#a97c4c"/><path d="M16 156h8v48h-8zM136 156h8v48h-8z" fill="#8a6449"/>
    ${person(116, 202, 1.7, { top: '#4f7fa8', bottom: '#4a4f5a', long: true })}
    <path d="M160 0H320V230H160Z" fill="#cfe6d8"/><path d="M160 70Q176 38 196 58Q210 30 232 52Q250 26 270 50Q292 32 320 58V130H160Z" fill="#8fb589"/><path d="M176 60h5v74h-5zM214 56h6v78h-6zM262 54h6v80h-6zM300 60h5v74h-5z" fill="#8a6f50"/><path d="M160 116Q240 104 320 114V230H160Z" fill="#a9c98a"/><path d="M160 160Q240 150 320 158V230H160Z" fill="#7fa565"/>
    <path d="M160 0H164V230H160Z" fill="${WHITE}"/>
    ${[[196, 128], [240, 122], [288, 132], [212, 186], [298, 178]].map(([x, y]) => `<g opacity=".34">${bug(x, y, 1.15, 0, 0).replace(/#[0-9a-f]{6}/g, '#fffdf8')}</g>`).join('')}
    ${hop(250, 158, 0.27, 1)}
    ${grass([[176, 204], [234, 200, 0.7], [270, 198, 0.8], [310, 206, 0.9]], '#668c50')}
    ${tag(80, 26, 'こくれんの よほう', 70, 58)}${tag(242, 26, '2015ねんごろから', null, null, 12)}${tag(242, 50, 'へった')}
    ${tag(242, 98, 'トノサマバッタ', 252, 146)}
    ${tag(160, 214, 'いまの バッタ', null, null, 13)}`);

  {
    const P = [6, 111, 216], W = 98, H = 96;
    const cell = (i, y, year, cap, art) => `<svg x="${P[i]}" y="${y}" width="${W}" height="${H}" style="overflow:hidden" viewBox="0 0 ${W} ${H}">${art}</svg><g class="lb"><rect x="${P[i]}" y="${y + H - 20}" width="${W}" height="20" fill="#fbf1d9"/>${T(P[i] + W / 2, y + H - 5.500, cap, 11.5)}<rect x="${P[i] + 3}" y="${y + 3}" width="${year.length * 7.6 + 12}" height="18" rx="9" fill="#4f7fa8"/>${T(P[i] + 9 + year.length * 3.800, y + 16.500, year, 12, '#fff', 'middle', 700)}</g>`;
    add('ghh-table', '320 240', 'ねんぴょう：1875 こうずい、1880 たいはっせい、1881〜83 かいあげ、1884 バッタづか・ながあめ、1885 ほうこく、1978 しせき', `${bg(240, '#d8bd97')}
    ${T(160, 19, 'バッタたいじの あゆみ', 14)}
    ${cell(0, 30, '1875', 'こうずい', `${bg(96, '#b9c8cc')}<path d="M0 44L30 28L60 42L98 26V60H0Z" fill="#8fa38a"/><path d="M0 50H98V96H0Z" fill="#dcc795"/><path d="M34 44C60 50 30 58 48 66C66 72 40 76 44 80H98C80 70 90 62 66 54Q56 48 50 44Z" fill="#7fa9bd"/><path d="M52 56q8 4 14 2M58 68q10 4 18 1" stroke="${WHITE}" stroke-width="2" fill="none"/><path d="M10 70h14M8 64h8" stroke="#bfa468" stroke-width="3" stroke-linecap="round"/>`)}
    ${cell(1, 30, '1880', 'たいはっせい', `${bg(96, '#e6d9b4')}<path d="M0 60L26 46L56 60L98 44V96H0Z" fill="#a9b598"/><path d="M0 64H98V96H0Z" fill="#a08056"/><defs><g id="f-ghh-table-x">${FLY}</g></defs>${[[26, 40, 0.24], [68, 24, 0.24], [74, 50, 0.26]].map(([x, y, k]) => `<use href="#f-ghh-table-x" transform="translate(${x} ${y}) scale(${-k} ${k})"/>`).join('')}${grass([[20, 78, 0.7], [50, 78, 0.7], [80, 78, 0.7]], '#7fa565')}`)}
    ${cell(2, 30, '1881〜83', 'かいあげ', `${bg(96, '#cfe3e4')}<path d="M0 60H98V96H0Z" fill="#b0835a"/><path d="M0 60H98V64H0Z" fill="#c79a6e"/>${masu(34, 68, 0.52, [[-18, -42, 6], [2, -42, -8], [20, -42, 8]].map(([x, y, r]) => bug(x, y, 1.15, r)).join(''))}${arrow(68, 56, 90, 7, '#e09d62', 5)}${coin(81, 67, 9)}${coin(81, 63, 9)}${coin(81, 59, 9)}`)}
    ${cell(0, 134, '1884', 'うめる・ながあめ', `${bg(96, '#a9b9c0')}${cloud(70, 16, 0.8, '#7f929b')}${rain(12, 92, 24, 22, 6)}<path d="M0 58Q12 56 22 52Q48 36 74 52Q86 56 98 58V96H0Z" fill="#b8955f"/><path d="M26 60H72L68 74H30Z" fill="#6b4c33"/>${[34, 43, 52, 62].map((x, i) => pod(x, 67, 0.5, i * 40 - 50)).join('')}`)}
    ${cell(1, 134, '1885', 'おわり・ほうこく', `${bg(96, '#f0e2c6')}<path d="M0 62H98V96H0Z" fill="#8a6449"/><path d="M32 24H70V66H32Z" fill="${WHITE}"/><path d="M62 30v28M55 30v28M48 30v20M41 30v28" stroke="#8a8478" stroke-width="2"/><rect x="38" y="54" width="7" height="7" fill="#c9634e"/><path d="M82 70L90 34" stroke="#5b4636" stroke-width="3.500" stroke-linecap="round"/>`)}
    ${cell(2, 134, '1978', 'しせき', `${bg(96, '#cfe6ee')}<path d="M0 60Q16 48 32 60Q48 48 64 60Q80 48 98 60V96H0Z" fill="#9dbb7a"/>${stone(56, 74, 0.55)}${grass([[14, 76, 0.7], [88, 76, 0.7]], '#668c50')}`)}
    ${next(105.5, 72, '#8a5a34')}${next(210.5, 72, '#8a5a34')}${next(105.5, 176, '#8a5a34')}${next(210.5, 176, '#8a5a34')}`);
  }

  add('ghh-same', '320 240', 'ひろがる いきものを みはって きろくする みかたは、アメリカザリガニの れきしにも つかえる', `${bg(240, '#cfe6ee')}
    <path d="M0 74Q80 62 160 70V140H0Z" fill="#a9c98a"/><path d="M0 104Q80 96 160 102V140H0Z" fill="#7fa565"/>${grass([[14, 100, 1.2], [144, 100, 1.1], [60, 70, 0.6], [108, 70, 0.6]], '#94bd7a')}
    ${shadow(82, 114, 40, 4)}${hop(82, 88, 0.36, 1)}${grass([[28, 124, 0.8], [134, 122, 0.8]], '#668c50')}
    <path d="M160 0H320V140H160Z" fill="#7fb3b8"/><path d="M160 0H320V30Q280 38 240 32T160 34Z" fill="#a9d0cf"/><path d="M160 104Q240 94 320 102V140H160Z" fill="#cdbb8e"/><path d="M300 104Q292 84 302 68Q310 50 302 36M312 104Q318 84 310 62" stroke="#5f9f7f" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="180" cy="112" rx="15" ry="8" fill="#9aa8a2"/>
    <defs><g id="f-ghh-same-x">${CRAY}</g></defs><use href="#f-ghh-same-x" transform="translate(238 86) rotate(78) scale(.44)"/>
    <path d="M160 0H164V140H160Z" fill="${WHITE}"/>
    <path d="M0 136H320V240H0Z" fill="#c79a6e"/><path d="M0 168H320M0 206H320" stroke="#b0835a" stroke-width="2"/>
    <path d="M32 150H288V228H32Z" fill="#8a5a3c"/><path d="M38 146Q100 140 160 150Q220 140 282 146V220Q220 214 160 224Q100 214 38 220Z" fill="${WHITE}"/><path d="M160 150Q172 146 184 145V219Q172 220 160 224Z" fill="#e5dcc8"/>
    <path d="M52 176H146M52 187H146M176 176H256M176 187H250" stroke="#d5cbb6" stroke-width="1.500"/>
    ${gbug(66, 164, 0.9)}<path d="M90 160v11M96 160v11M102 160v11M108 160v11M86 169L112 162" stroke="#4f7fa8" stroke-width="2.200" stroke-linecap="round"/><path d="M124 160v11M130 160v11" stroke="#4f7fa8" stroke-width="2.200" stroke-linecap="round"/>
    <use href="#f-ghh-same-x" transform="translate(194 164) rotate(80) scale(.13)"/><path d="M222 160v11M228 160v11M234 160v11" stroke="#4f7fa8" stroke-width="2.200" stroke-linecap="round"/>
    <path d="M262 186L300 148" stroke="#e5b844" stroke-width="7" stroke-linecap="round"/><path d="M256 192l3 -9l6 6z" fill="#3a3833"/>
    ${tag(60, 22, 'バッタ', 72, 80)}${tag(236, 22, 'ザリガニ', 238, 80)}
    ${tag(160, 206, 'みはって きろくする', null, null, 13)}`);

  add('ghh-look', '320 232', 'ていねくの やまぐちりょくちの バッタづかで、うねの ように もりあがった じめんを さがす', `${bg(232, '#d5e9ee')}${cloud(52, 30, 1)}${cloud(196, 22, 0.7)}
    <path d="M0 98Q80 84 160 94T320 88V130H0Z" fill="#8fb589"/>
    <path d="M0 112H320V160H0Z" fill="#b4c78a"/>${stone(280, 122, 0.5)}
    <path d="M0 142Q34 108 76 136Q92 146 108 138Q150 104 194 136Q210 146 226 138Q268 106 320 134V232H0Z" fill="#a3bf7c"/>
    <path d="M40 122Q60 122 76 136Q92 146 108 138Q104 160 110 232H70Q80 160 40 122ZM152 120Q176 122 194 136Q210 146 226 138Q226 170 240 232H196Q196 160 152 120ZM272 119Q300 122 320 134V232H318Q306 160 272 119Z" fill="#7f9f5e"/>
    <path d="M10 131Q38 110 74 130Q92 140 110 132Q150 98 194 130Q210 140 228 132Q268 100 312 126" stroke="#e08a4e" stroke-width="3" stroke-dasharray="7 5" fill="none" stroke-linecap="round"/>
    ${grass([[30, 150, 0.7], [134, 140, 0.6], [252, 146, 0.7], [16, 200], [130, 196, 0.8], [290, 196]], '#668c50')}
    ${shadow(92, 198, 26)}${person(92, 198, 2.1, { top: '#6a98bd', bottom: '#8a7a69', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L15 -25" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="16.300" cy="-25.500" r="1.800" fill="#f3cfae"/>' })}<path d="M71 118Q73 102 92 102T113 118Q92 111 71 118Z" fill="#e5b844"/><path d="M66 119Q92 108 118 119Q92 114 66 119Z" fill="#c99a2e"/>
    ${tag(196, 74, 'もりあがった じめん', 156, 116)}
    ${tag(160, 214, 'もりあがった じめんを さがそう', null, null, 13)}`);

  // ---------- 「バッタ」の ことば ----------
  // ショウリョウバッタ（左むき）。とがった あたまと ほそながい からだ。0=とぶ 1=とまる
  const shoryo = (x, y, s, f, sit) => `<g transform="translate(${x} ${y}) rotate(${sit ? 0 : 10}) scale(${s * f} ${s})">${sit ? '' : '<path d="M-14 -4C-6 -34 26 -58 58 -60C58 -36 22 -8 0 0Z" fill="#e6ecc0" opacity=".9"/><path d="M-10 -4C-14 -34 4 -66 28 -76C40 -52 18 -14 2 0Z" fill="#c2d68e"/><path d="M-8 -6Q-2 -40 24 -70M-2 -4Q14 -30 30 -54" stroke="#93b15c" stroke-width="1.500" fill="none"/>'}<path d="M-14 8L-24 24M2 10L-4 26" stroke="#5c8a3f" stroke-width="3" stroke-linecap="round"/><path d="M-56 -18C-40 -18 -24 -10 -8 -8C24 -6 60 0 92 12C60 16 10 16 -14 12C-30 6 -44 -4 -58 -14Q-60 -18 -56 -18Z" fill="#94c264"/><path d="M-14 12C10 16 60 16 92 12C56 4 20 4 -20 2C-34 -2 -48 -10 -59 -16Q-59 -14 -58 -14C-44 -4 -30 6 -14 12Z" fill="#6d9c45"/>${sit ? '<path d="M-10 -8C30 -10 70 0 102 10C60 12 20 10 -8 6Z" fill="#a5d072"/><path d="M-6 2C30 6 70 8 102 10C60 12 20 10 -8 6Z" fill="#7fae52"/><path d="M4 8L52 -30L66 26" stroke="#7fae52" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M6 10L56 20L98 26" stroke="#7fae52" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'}<path d="M-54 -17C-62 -28 -72 -36 -84 -40C-78 -32 -68 -20 -57 -14ZM-52 -18C-56 -32 -62 -42 -72 -50C-70 -38 -62 -26 -54 -16Z" fill="#6d9c45"/><ellipse cx="-42" cy="-10" rx="4" ry="3" transform="rotate(30 -42 -10)" fill="#4a332a"/><circle cx="-43" cy="-11" r="1" fill="#fffdf8"/></g>`;
  add('ghw-hatahata', '320 224', '「ばった」は ショウリョウバッタの よびな「はたはた」が かわった かたちか', `${bg(224, '#d5e9ee')}
    <path d="M0 140Q80 126 170 136T320 128V224H0Z" fill="#bcd59a"/>${grass([[20, 172, 2], [92, 166, 1.6], [150, 170, 2], [300, 168, 2.2], [214, 166, 1.5]], '#a5c987')}
    <path d="M0 168Q80 158 170 164T320 160V224H0Z" fill="#7fa565"/>
    ${shadow(84, 180, 50, 4)}${shoryo(84, 112, 0.78, -1, 0)}<path d="M42 60q-10 6 -12 16M34 50q-14 8 -18 22" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${shadow(238, 172, 56, 4)}${shoryo(232, 150, 0.78, -1, 1)}
    ${grass([[36, 200], [180, 196, 0.9], [284, 200]], '#668c50')}
    <rect x="14" y="14" width="106" height="32" rx="16" fill="${WHITE}"/><path d="M70 44l-2 12l14 -13z" fill="${WHITE}"/>${T(67, 36, 'はたはた', 18)}
    <rect x="212" y="58" width="80" height="32" rx="16" fill="${WHITE}"/><path d="M262 88l2 12l12 -13z" fill="${WHITE}"/>${T(252, 80, 'ばった', 18)}
    ${arrow(204, 72, 113, 54, '#e09d62', 9)}<g class="lb"><circle cx="186" cy="40" r="13" fill="#c97f3e"/>${T(186, 46.5, '？', 18, '#fff', 'middle', 700)}</g>
    ${tag(160, 204, 'ショウリョウバッタの よびなから？', null, null, 12.5)}`);

  add('ghw-1712', '320 236', '1712ねんごろの じょうるりに「ばった くさばに おく しもの」', `${bg(236, '#4f4a5e')}<path d="M0 0H320V16H0Z" fill="#8e3b30"/><path d="M0 16${Array.from({ length: 8 }, (_, i) => `q20 18 40 0`).join('')}Z" fill="#c9634e"/>
    <path d="M150 34H312V150H150Z" fill="#dcc27a"/><path d="M204 34V150M258 34V150" stroke="#b99b52" stroke-width="2"/>
    <path d="M150 130Q230 118 312 128V150H150Z" fill="#9aae7a"/>${grass([[182, 146, 2.2], [234, 142, 1.9], [290, 146, 2.3]], '#6f9560')}${[[182, 146, 2.2], [234, 142, 1.9], [290, 146, 2.3]].map(([x, y, k]) => [[-9, -16.5], [2.6, -20.6], [9.6, -14.6]].map(([a, b]) => `<ellipse cx="${(x + a * k).toFixed(1)}" cy="${(y + b * k).toFixed(1)}" rx="4.500" ry="3" fill="${WHITE}"/>`).join('')).join('')}${gbug(262, 134, 1.3)}
    <path d="M0 150H320V236H0Z" fill="#a9764c"/><path d="M0 150H320V156H0Z" fill="#c79a6e"/><path d="M0 182H320M0 208H320" stroke="#8f603b" stroke-width="2"/>
    ${person(72, 172, 2.2, { top: '#5a7b94', bottom: '#5a7b94', legs: false, hair: '#3f3a36', mouth: 'M-1.800 -27.600Q0 -23.600 1.800 -27.600Z' })}<path d="M36 128L72 134L108 128L98 170H46Z" fill="#3f5d75"/><path d="M62 126L72 146L82 126Z" fill="${WHITE}"/><path d="M36 128L64 132L58 170H46Z" fill="#4f708a"/>
    <path d="M28 176H124L132 184H20Z" fill="#2f2a2c"/><path d="M64 184h24v22h-24z" fill="#3f383a"/><path d="M52 206h48v6h-48z" fill="#2f2a2c"/>
    <path d="M26 158Q50 150 76 158Q102 150 126 158V178Q102 172 76 180Q50 172 26 178Z" fill="#f3e6cb"/><path d="M76 158V180" stroke="#c9b88f" stroke-width="1.500"/><path d="M36 160v13M46 159v13M56 159v13M96 159v13M106 159v13M116 160v13" stroke="#5b5348" stroke-width="2"/>
    ${tag(230, 54, '「ばった くさばに')}${tag(230, 80, 'おく しもの」')}
    ${tag(72, 52, 'じょうるり', 72, 88)}
    ${tag(226, 214, '1712ねんごろ', null, null, 13)}`);

  add('ghw-hikou', '320 230', '「飛蝗」は たいぐんで とぶ バッタ。「ひこう」とも よむ', `${bg(230, '#e8d8ae')}<defs><g id="f-ghw-hikou-x">${FLY}</g></defs>
    <circle cx="250" cy="150" r="46" fill="#f0c98a"/><circle cx="250" cy="150" r="30" fill="#f6dba6"/>
    <path d="M0 160L50 138L110 158L180 140L250 162L320 144V190H0Z" fill="#c0ac7c"/><path d="M0 172Q160 160 320 172V230H0Z" fill="#b99a62"/><path d="M0 200Q160 188 320 200V230H0Z" fill="#a08050"/>
    <path d="${[[18, 20], [66, 14], [112, 26], [150, 12], [196, 18], [240, 12], [290, 20], [150, 60], [146, 100], [168, 150], [120, 150], [60, 152], [22, 148], [206, 146], [300, 140], [308, 90], [240, 132], [10, 100], [180, 40], [232, 40]].map(([x, y]) => `M${x} ${y}q7 -4 14 0q-7 4 -14 0ZM${x + 5} ${y - 1}l5 -7l3 6Z`).join('')}" fill="#97744a"/>
    ${[[180, 78, 0.42, -6], [236, 62, 0.46, 4], [290, 52, 0.4, -4], [206, 116, 0.46, 2], [272, 104, 0.52, -6], [168, 130, 0.36, 4], [44, 138, 0.4, -4], [110, 136, 0.38, 4]].map(([x, y, s, r]) => `<use href="#f-ghw-hikou-x" transform="translate(${x} ${y}) rotate(${r}) scale(${-s} ${s})"/>`).join('')}
    <path d="M14 34H140V106H14Z" fill="#a97c4c"/><path d="M19 39H135V101H19Z" fill="#f6ead0"/><path d="M14 34H140V38H14Z" fill="#c79a6e"/>
    ${T(77, 88, '飛蝗', 48)}
    ${tag(77, 116, 'ひこう', null, null, 14)}
    ${tag(160, 212, 'とぶ バッタの むれ', null, null, 13)}`);

  add('ghw-kou', '320 226', '「蝗」は おんよみ こう、くんよみ ばった・いなご', `${bg(226, '#b98f62')}<path d="M0 54H320M0 112H320M0 170H320" stroke="#a87e53" stroke-width="2"/>
    <path d="M22 26H148V188H22Z" fill="#5a6e62"/><path d="M34 32H140V184H34Z" fill="#2a2924" opacity=".12"/><path d="M32 28H138V180H32Z" fill="${WHITE}"/><path d="M28 24H142V34H28Z" fill="#3f4548"/><path d="M28 24H142V27H28Z" fill="#6b7276"/>
    ${T(85, 134, '蝗', 86)}
    <path d="M156 190L170 92" stroke="#2a2924" stroke-width="8" opacity=".14" stroke-linecap="round"/><path d="M154 160L166 74" stroke="#c9a24a" stroke-width="7.500" stroke-linecap="round"/><path d="M150 158L159 159.500Q160 176 151 188Q146 172 150 158Z" fill="#3a3833"/>
    ${[['こう', 40], ['ばった', 98], ['いなご', 136]].map(([s, y]) => `<path d="M206 ${y + 3}H302V${y + 35}H206Z" fill="#2a2924" opacity=".16"/><path d="M203 ${y}H299V${y + 32}H203Z" fill="#f3e0bb"/><path d="M203 ${y + 28}H299V${y + 32}H203Z" fill="#d6bb8a"/>${T(251, y + 22, s, 19)}`).join('')}
    <path d="M180 56H203M180 114H203M180 114V152H203" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${tag(236, 26, 'おんよみ')}${tag(236, 84, 'くんよみ')}
    ${tag(160, 206, '1つの じに 3つの よみ', null, null, 13)}`);

  add('ghw-wamyo', '320 230', '934ねんごろの じしょ『わみょうしょう』は「蝗」に「おほねむし」', `${bg(230, '#5b5568')}<path d="M0 0H320V150H0Z" fill="#6b6478"/><path d="M36 0h6v150h-6zM278 0h6v150h-6z" fill="#4a4456"/><path d="M42 0H278V20Q160 34 42 20Z" fill="#8a9a78"/>
    <circle cx="288" cy="70" r="52" fill="#f2cf6b" opacity=".16"/><circle cx="288" cy="70" r="30" fill="#f2cf6b" opacity=".22"/><path d="M284 84h7v70h-7z" fill="#3a3238"/><path d="M270 154h36v7h-36z" fill="#3a3238"/><path d="M272 80H304Q300 90 288 90T272 80Z" fill="#8a6449"/><path d="M288 54Q297 68 292 78H284Q279 68 288 54Z" fill="#f2b04e"/><path d="M288 64Q292 72 290 78H286Q284 72 288 64Z" fill="#fff0b8"/>
    <path d="M0 150H320V230H0Z" fill="#a9a468"/><path d="M0 190H320M106 150L84 230M214 150L236 230" stroke="#7f7a48" stroke-width="3"/>
    <path d="M18 168H266L280 182H4Z" fill="#8a5a3c"/><path d="M4 182H280V192H4Z" fill="#6b4430"/><path d="M20 192h12v18h-12zM252 192h12v18h-12z" fill="#5a3826"/>
    <path d="M24 166Q84 158 142 168Q200 158 260 166V172H24Z" fill="#7c4a3a"/><path d="M28 52Q86 40 142 54Q198 40 256 52V166Q198 156 142 168Q86 156 28 166Z" fill="#f0e0b8"/><path d="M142 54Q160 48 178 47V160Q160 162 142 168Z" fill="#d5c08e"/><path d="M142 54V168" stroke="#b39c68" stroke-width="2"/>
    <path d="M36 62Q90 52 134 63V154Q90 146 36 154Z" fill="none" stroke="#b39c68" stroke-width="1.200"/><path d="M150 63Q196 52 248 62V154Q196 146 150 154Z" fill="none" stroke="#b39c68" stroke-width="1.200"/>
    ${T(200, 124, '蝗', 60)}${V(85, 66, 'おほねむし', 15)}<path d="M112 70V138M58 70V138" stroke="#c9b27c" stroke-width="1.200"/>
    ${tag(142, 34, 'わみょうしょう', 142, 56)}${tag(142, 212, '934ねんごろの じしょ', null, null, 13)}`);

  {
    const rice = (x, y, h, d) => `<path d="M${x} ${y}Q${x + d * 2} ${y - h * 0.6} ${x + d * 6} ${y - h}Q${x + d * 14} ${y - h - 14} ${x + d * 26} ${y - h + 6}" stroke="#b5a24a" stroke-width="2.500" fill="none"/><path d="M${x} ${y}Q${x - d * 4} ${y - h * 0.5} ${x - d * 20} ${y - h * 0.75}Q${x - d * 2} ${y - h * 0.6} ${x + 3} ${y}Z" fill="#a9b45a"/><path d="M${x + d * 9} ${y - h - 5}Q${x + d * 18} ${y - h - 10} ${x + d * 27} ${y - h + 10}" stroke="#e0bf5a" stroke-width="7" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>`;
    add('ghw-inago', '320 232', 'イナゴは イナゴぞくの バッタの なかま。せいしょの locust は イナゴと やくされて きた', `${bg(232, '#d5e9ee')}<path d="M0 96L50 76L110 94L190 74V130H0Z" fill="#a3b8a0"/><path d="M0 112H190V232H0Z" fill="#d6bd62"/><path d="M0 116H190M0 126H190M0 140H190" stroke="#c4a64c" stroke-width="3" stroke-dasharray="5 4"/>
    ${rice(24, 214, 116, 1)}${rice(66, 214, 96, 1)}${rice(170, 214, 118, -1)}${rice(126, 214, 90, 1)}${rice(100, 214, 124, -1)}
    <path d="M0 186Q90 176 190 184V232H0Z" fill="#a08a4a"/><path d="M4 180Q90 158 186 168" stroke="#93a048" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${hop(96, 136, 0.52, 0, RICE)}
    <path d="M190 0H320V232H190Z" fill="#e8d9c0"/><path d="M190 166H320V232H190Z" fill="#a97c4c"/><path d="M190 166H320V171H190Z" fill="#c79a6e"/><path d="M190 0H194V232H190Z" fill="${WHITE}"/>
    <path d="M216 90H292Q298 90 298 96V178H222Q214 178 214 170V92Z" fill="#4a332a"/><path d="M222 168H298V178H222Q216 178 216 173T222 168Z" fill="#f3e6cb"/><path d="M222 171H298M222 175H298" stroke="#d5c08e" stroke-width="1"/><path d="M214 92Q214 88 218 88H292Q298 88 298 94V168H222Q216 168 214 172Z" fill="#7a4636"/><path d="M214 92Q214 88 218 88H226V168H222Q216 168 214 172Z" fill="#5f3428"/><path d="M234 96H290V160H234Z" fill="none" stroke="#d9b05c" stroke-width="2"/>${T(262, 134, 'せいしょ', 13, '#f6dba6')}
    <path d="M202 24H312V72H268L258 86L252 72H202Z" fill="${WHITE}"/>${T(257, 43, 'ローカスト', 13)}${T(257, 63, '→ イナゴ', 13)}
    ${tag(44, 44, 'イナゴ', 62, 124, 14)}
    ${tag(160, 214, 'イナゴも バッタの なかま', null, null, 13)}`);
  }

  add('ghw-grass', '320 226', 'グラスホッパーは グラス（くさ）＋ホッパー（はねる もの）', `${bg(226, '#f1e2b4')}<circle cx="284" cy="34" r="17" fill="#f2cf6b"/><path d="M0 150Q100 132 200 142T320 134V226H0Z" fill="#c3d493"/>
    ${Array.from({ length: 11 }, (_, i) => { const x = 8 + i * 11, h = 62 + ((i * 37) % 42), d = i % 2 ? 9 : -9; return `<path d="M${x - 5} 190Q${x - 3} ${190 - h * 0.6} ${x + d} ${190 - h}Q${x + 6} ${190 - h * 0.5} ${x + 6} 190Z" fill="${['#7fae52', '#94bd6a', '#5c8a3f'][i % 3]}"/>`; }).join('')}
    <path d="M0 184Q100 172 200 180T320 174V226H0Z" fill="#7fa565"/>
    ${shadow(244, 188, 40, 4)}<path d="M166 180Q178 132 206 116" stroke="${WHITE}" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round" fill="none"/>
    ${hop(242, 100, 0.52, 1, null, JUMP, -14)}
    ${grass([[156, 192, 0.8], [214, 190, 0.8], [296, 192, 0.9]], '#668c50')}
    <g class="lb"><circle cx="146" cy="104" r="14" fill="#c97f3e"/>${T(146, 111.5, '＋', 21, '#fff', 'middle', 700)}</g>
    ${tag(66, 62, 'グラス＝くさ', 65, 118, 13)}${tag(214, 28, 'ホッパー＝はねる もの', 262, 80)}
    ${tag(160, 208, 'くさの うえで はねる もの', null, null, 13)}`);

  // 海の ロブスター：ザリガニより 青黒く、はさみが 大きい
  const LOB = { '#d5604c': '#5f7f98', '#c4523f': '#547289', '#b04335': '#46627a', '#a83d31': '#3c556b', '#8e3026': '#2f4557', '#f0a898': '#a9c3d3' };
  const lob = (x, y, s, r) => cray(x, y, s, r, LOB);
  add('ghw-lobster', '320 236', 'ラテンごの ロクスタは「イナゴ」と「ロブスター」の りょうほう。かたちが にて いるから', `${bg(236, '#cfe6ee')}
    <path d="M0 0H160V236H0Z" fill="#7fb6ce"/><path d="M0 0H160V60Q120 70 80 62T0 66Z" fill="#a5cfdd"/><path d="M0 176Q80 164 160 172V236H0Z" fill="#dcc795"/><ellipse cx="18" cy="182" rx="16" ry="8" fill="#9aa8a2"/>
    <path d="M160 140Q240 128 320 136V236H160Z" fill="#bcd59a"/>${grass([[176, 176, 2], [306, 174, 2.2], [240, 170, 1.5]], '#a5c987')}<path d="M160 174Q240 164 320 170V236H160Z" fill="#7fa565"/><path d="M158 0H162V236H158Z" fill="${WHITE}"/>
    ${lob(80, 136, 0.56, 84)}
    ${shadow(240, 176, 48, 4)}${hop(240, 144, 0.5, 1)}
    <path d="M104 18Q160 10 216 18V52Q160 44 104 52Z" fill="#f3e0bb"/><path d="M104 18a5 5 0 1 0 -1 0V52a5 5 0 1 0 1 0ZM216 18a5 5 0 1 1 1 0V52a5 5 0 1 1 -1 0Z" fill="#d0ac72" stroke="#b98f62" stroke-width="2"/>${T(160, 38, 'ロクスタ', 18)}
    ${arrow(92, 88, 215, 26, '#e09d62', 8)}${arrow(228, 88, 145, 26, '#e09d62', 8)}
    ${tag(42, 186, 'ロブスター', 50, 146)}${tag(278, 186, 'イナゴ', 262, 146)}
    ${tag(160, 212, 'かたちが にて いる。1つの ことばが 2つに', null, null, 12.5)}`);

  // エビ（よこから、左むき）。ふし 6つと しっぽ
  const shrimp = (x, y, s, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-44 -6C-66 -20 -80 -6 -92 8M-44 -8C-60 -30 -78 -26 -90 -18" stroke="#c9734a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-32 12L-46 26M-24 14L-36 32M-16 15L-24 34M-8 15L-12 35M0 15L0 35" stroke="#c9734a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M12 16l-3 10M24 17l-2 10M36 19l-1 9M46 24l-2 8M54 32l-5 6" stroke="#c9734a" stroke-width="4" stroke-linecap="round"/><path d="M58 38L52 62Q66 66 72 58L80 62Q84 50 70 36Z" fill="#c9734a"/><path d="M-50 2C-48 -10 -30 -20 4 -20C44 -20 74 -2 72 38L56 42C54 26 42 18 6 17C-20 18 -40 14 -50 2Z" fill="#eda37a"/><path d="M-50 2C-40 8 -20 10 6 10C44 10 62 22 64 40L56 42C54 26 42 18 6 17C-20 18 -40 14 -50 2Z" fill="#d4825a"/><path d="M4 -20Q12 -2 6 17M20 -19Q26 0 18 18M35 -15Q38 2 30 20M48 -8Q48 8 40 24M60 4Q56 16 48 30M69 20Q62 26 55 38" stroke="#fbe0cc" stroke-width="2" fill="none"/><path d="M-50 2L-62 -10L-38 -11Z" fill="#eda37a"/><circle cx="-41" cy="-5" r="3.600" fill="#3a3833"/><circle cx="-42" cy="-6" r="1.200" fill="#fffdf8"/></g>`;
  const crab = (x, y, s, id) => { const h = '<path d="M20 2L38 -4L46 10M20 8L40 8L46 22M18 13L34 20L36 32M14 17L24 28L22 38" stroke="#b5683f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 -8L32 -18" stroke="#b5683f" stroke-width="6" stroke-linecap="round"/><path d="M28 -16C24 -32 34 -44 44 -42C42 -36 40 -34 41 -30C45 -32 48 -36 50 -38C54 -24 44 -12 34 -12Z" fill="#dd8a58"/>'; return `<g transform="translate(${x} ${y}) scale(${s})"><g id="${id}">${h}</g><use href="#${id}" transform="scale(-1 1)"/><path d="M-8 -12V-20M8 -12V-20" stroke="#b5683f" stroke-width="3"/><circle cx="-8" cy="-21" r="3.500" fill="${INK}"/><circle cx="8" cy="-21" r="3.500" fill="${INK}"/><path d="M-28 -4C-24 -16 24 -16 28 -4C28 12 14 22 0 22S-28 12 -28 -4Z" fill="#dd8a58"/><path d="M28 -4C28 12 14 22 0 22S-28 12 -28 -4C-14 12 16 12 28 -4Z" fill="#c06f42"/><path d="M-18 -6Q-10 -11 0 -11" stroke="#f3bd96" stroke-width="3" fill="none" stroke-linecap="round"/></g>`; };
  add('ghw-same', '320 240', 'ロブスターも ザリガニも エビや カニと おなじ じっきゃくもくの こうかくるい', `${bg(240, '#6fa8bd')}<path d="M0 0H320V26Q240 36 160 28T0 32Z" fill="#94c3d2"/><path d="M0 74Q80 56 170 66T320 58V240H0Z" fill="#dcc795"/>
    ${shadow(84, 96, 38, 5)}${shrimp(84, 72, 0.6)}
    ${shadow(236, 96, 34, 5)}${crab(236, 78, 0.68, 'f-ghw-same-x')}
    ${lob(80, 160, 0.47, 86)}${cray(240, 154, 0.42, 82)}
    ${tag(160, 18, 'じっきゃくもく', null, null, 14)}
    ${tag(30, 112, 'エビ', 78, 68)}${tag(294, 98, 'カニ', 246, 84)}
    ${tag(64, 198, 'ロブスター', 58, 162)}${tag(256, 198, 'ザリガニ', 222, 154)}
    ${tag(160, 224, 'ロブスターと ザリガニは なかま', null, null, 13)}`);

  add('ghw-look', '320 232', 'ずかんで エビの なかまと バッタの なかまの かたちを くらべる', `${bg(232, '#c79a6e')}<path d="M0 40H320M0 100H320M0 160H320M0 206H320" stroke="#b5875b" stroke-width="2"/>
    <path d="M12 40H308V190H12Z" fill="#2a2924" opacity=".14"/><path d="M12 32H308V184H12Z" fill="#4f8a74"/><path d="M18 28Q92 18 160 32Q228 18 302 28V176Q228 168 160 182Q92 168 18 176Z" fill="${WHITE}"/><path d="M160 32Q176 28 194 26V173Q176 175 160 182Z" fill="#e8dfcc"/>
    <path d="M28 48Q90 40 148 50V126Q90 120 28 126Z" fill="#c4e0e8"/><path d="M172 50Q230 40 292 48V126Q230 120 172 126Z" fill="#dfeac4"/>
    ${shrimp(92, 82, 0.66)}${hop(234, 86, 0.42)}
    <path d="M96 140q26 -1 48 2M36 142q20 -2 40 -2M36 152Q90 146 144 154M36 162Q80 157 122 160M176 154Q230 146 284 152M176 164Q220 157 262 160M176 144q20 -2 30 -2" stroke="#cfc5b0" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <circle cx="260" cy="99" r="24" fill="#fffdf8" opacity=".22"/><circle cx="260" cy="99" r="24" fill="none" stroke="#6f7f88" stroke-width="4"/><path d="M276 118L304 156" stroke="#8a6449" stroke-width="9" stroke-linecap="round"/><path d="M275 117L282 126" stroke="#6f7f88" stroke-width="6"/>
    ${tag(56, 24, 'エビ', null, null, 14)}${tag(260, 24, 'バッタ', null, null, 14)}
    ${tag(134, 140, 'ふし', 126, 78)}${tag(202, 140, 'ふし', 250, 95)}
    ${tag(160, 210, 'かたちを くらべよう', null, null, 13)}`);

  // ---------- さかな ----------
  const fish = (x, y, s, f = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s * f} ${s}) translate(-150 -120)">${FISH}</g>`;
  const mini = (x, y, s, c, d, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M8 0L19 -7V7Z" fill="${d}"/><path d="M-4 -5L4 -10L8 -4Z" fill="${d}"/><path d="M-14 0Q-4 -9 10 0Q-4 9 -14 0Z" fill="${c}"/><path d="M-14 0Q-4 9 10 0Q-4 3 -14 0Z" fill="${d}"/><circle cx="-8" cy="-1" r="1.300" fill="${INK}"/></g>`;
  add('fsb-28000', '320 250', 'さかなは せかいに やく2まん8000しゅ。いちばん ちいさいのは やく7.9ミリ、ジンベエザメは 20メートル ちかく', `${bg(250, '#3f7fa3')}<path d="M0 0H320V70Q240 88 160 72T0 82Z" fill="#6fb0cb"/><path d="M0 0H320V30Q240 42 160 32T0 38Z" fill="#94c8da"/><path d="M0 222Q80 208 170 218T320 210V250H0Z" fill="#6f9a94"/>
    <path d="M282 100C294 96 304 78 316 62C318 82 310 98 302 108C308 116 312 126 312 138C300 132 292 120 280 114Z" fill="#46617a"/>
    <path d="M196 74Q212 54 226 52Q224 66 230 80Z" fill="#46617a"/><path d="M248 88q8 -8 14 -8q-2 6 2 12z" fill="#46617a"/>
    <path d="M116 128C116 144 126 156 142 160C148 150 156 144 164 134Z" fill="#3b5369"/>
    <path d="M48 104C54 84 92 68 144 68C204 70 250 90 288 102V112C250 126 204 140 144 142C92 142 54 132 48 118Z" fill="#5a7890"/>
    <path d="M48 116C100 134 204 132 288 108V112C250 126 204 140 144 142C92 142 54 132 48 118Z" fill="#dfe6e4"/>
    <path d="M60 90Q100 74 150 73" stroke="#7f9cb1" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M48 112Q58 119 74 120" stroke="#33485a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="66" cy="107" r="3.200" fill="#26333d"/><circle cx="65" cy="106" r="1" fill="#fff"/>
    <path d="M104 92q-6 14 2 28M112 92q-6 14 2 28M120 92q-6 14 2 28M128 92q-6 14 2 28M136 92q-6 14 2 28" stroke="#3b5369" stroke-width="1.800" fill="none"/>
    <g fill="#e9f0ee">${[[84, 84], [98, 82], [112, 80], [126, 82], [140, 78], [152, 84], [152, 98], [152, 112], [166, 78], [166, 91], [166, 105], [180, 84], [180, 98], [180, 112], [194, 80], [194, 92], [194, 106], [208, 86], [208, 100], [222, 92], [222, 106], [236, 96], [250, 100], [264, 104], [82, 96], [90, 106]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.200"/>`).join('')}</g>
    ${mini(200, 194, 0.9, '#e5b844', '#c9962e')}${mini(226, 204, 0.8, '#e5b844', '#c9962e')}${mini(258, 188, 1, '#e27f6d', '#b9523f')}${mini(292, 202, 0.9, '#8fc6a8', '#5f9f7f')}${mini(18, 62, 0.8, '#8fc6a8', '#5f9f7f')}
    <path d="M54 166H308" stroke="${WHITE}" stroke-width="2" /><path d="M48 166l8 -4v8zM314 166l-8 -4v8z" fill="${WHITE}"/><path d="M48 158v16M314 158v16" stroke="${WHITE}" stroke-width="2"/>
    <path d="M76 222L96 243" stroke="#8a6449" stroke-width="8" stroke-linecap="round"/><circle cx="56" cy="204" r="27" fill="#d9edf3"/><path d="M34 217Q56 230 78 217Q70 231 56 231T34 217Z" fill="#b9d9e3"/>${mini(55, 202, 1.05, '#e59a5c', '#c9734a')}<circle cx="56" cy="204" r="27" fill="none" stroke="#e5b844" stroke-width="4"/>
    ${tag(110, 24, 'せかいに やく 2まん8000しゅ', null, null, 12)}
    ${tag(190, 166, 'ジンベエザメ 20メートル ちかく', null, null, 11.5)}
    ${tag(134, 196, '7.9ミリ', 70, 203)}
    ${tag(204, 232, 'ちいさい さかなと おおきい さかな', null, null, 12)}`);

  add('fsb-fins', '320 250', 'おびれは ふねの スクリューのように すすむ ちから。むなびれで むきを かえ、しりびれは からだを まっすぐに たもつ', `${bg(250, '#5f9fbd')}<path d="M0 0H320V46H0Z" fill="#d5e9ee"/><path d="M0 42Q40 36 80 42T160 42T240 42T320 42V88Q240 100 160 88T0 96Z" fill="#7fb6ce"/><path d="M0 230Q90 218 180 226T320 220V250H0Z" fill="#dcc795"/>
    <g transform="translate(92 0)"><path d="M22 34H124L112 56Q110 60 104 60H36Q26 60 24 52Z" fill="#c9634e"/><path d="M23 44H118.500L112 56Q110 60 104 60H36Q26 60 24 52Z" fill="#a84a3a"/><path d="M40 18H82V34H40Z" fill="${WHITE}"/><path d="M46 23h7v6h-7zM58 23h7v6h-7zM70 23h7v6h-7z" fill="#6a98bd"/><path d="M52 8h12v10h-12z" fill="#e5b844"/>
    <path d="M26 55H14" stroke="#4a4f52" stroke-width="3"/><ellipse cx="13" cy="50" rx="3" ry="6" fill="#d9b05c"/><ellipse cx="13" cy="61" rx="3" ry="6" fill="#b98a2c"/></g>
    ${fish(168, 146, 0.88, -1)}
    <path d="M22 116Q6 134 22 152" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M27 110l-10 1l6 9zM27 158l-10 -1l6 -9z" fill="${WHITE}"/>
    ${arrow(306, 140, 90, 20, '#f2cf6b', 9)}
    <path d="M192 166Q216 176 230 158" stroke="#f2cf6b" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M235 150l-11 5l9 7z" fill="#f2cf6b"/>
    <path d="M56 206H160" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="7 5"/>
    ${tag(52, 24, 'スクリュー', 105, 60)}
    ${tag(58, 88, 'おびれ：すすむ', 50, 122)}${tag(222, 82, 'せびれ', 170, 80)}
    ${tag(236, 206, 'むなびれ：むき', 174, 160)}${tag(94, 222, 'しりびれ：まっすぐ', 128, 194)}`);

  {
    const sc = (x, y) => `<path d="M${x - 21} ${y}Q${x - 23} ${y + 25} ${x} ${y + 31}Q${x + 23} ${y + 25} ${x + 21} ${y}Z" fill="#b9523f"/><path d="M${x - 20} ${y - 2}Q${x - 21} ${y + 22} ${x} ${y + 27}Q${x + 21} ${y + 22} ${x + 20} ${y - 2}Z" fill="#e27f6d"/><path d="M${x - 14} ${y + 8}Q${x - 11} ${y + 19} ${x - 2} ${y + 22}" stroke="#f7c5b8" stroke-width="2.500" fill="none" stroke-linecap="round"/>`;
    let s = '';
    for (let r = 5; r >= 0; r--) for (let i = 0; i < 6; i++) s += sc(i * 42 - 6 + (r % 2 ? 21 : 0), r * 22 - 8);
    const ring = `<g transform="translate(264 85) scale(.86) translate(-264 -67)">`;
    add('fsb-scales', '320 246', 'うろこは かさなりあって ひふを まもる。うろこの わで としが わかる ことも ある。うろこの ない さかなも いる', `${bg(246, '#d98a78')}${s}
    <path d="M204 0H320V130H204Z" fill="#7fb6ce"/><path d="M204 0H208V130H204Z" fill="${WHITE}"/>
    ${ring}<path d="M226 74C222 40 242 26 264 26S306 40 302 74C300 94 284 106 264 108C244 106 228 94 226 74Z" fill="#f3cfc0"/><path d="M302 74C300 94 284 106 264 108C254 107 244 103 237 97C270 100 292 80 294 40C301 49 303 61 302 74Z" fill="#dda99a"/>
    ${[[33, 34], [25, 26], [17, 18], [9, 10]].map(([a, b]) => `<ellipse cx="264" cy="66" rx="${a}" ry="${b}" fill="none" stroke="#b9523f" stroke-width="2"/>`).join('')}<circle cx="264" cy="66" r="3" fill="#b9523f"/></g>
    <path d="M0 126H320V246H0Z" fill="#8fae9a"/><path d="M0 126H320V130H0Z" fill="${WHITE}"/><path d="M0 196Q90 184 180 192T320 186V246H0Z" fill="#a8946c"/><ellipse cx="294" cy="204" rx="24" ry="11" fill="#8d9a94"/><path d="M18 200Q10 180 20 164M30 200Q36 184 28 170" stroke="#5f8f6f" stroke-width="5" fill="none" stroke-linecap="round"/>
    <g transform="translate(6 2)"><path d="M150 182Q210 192 262 172L256 164L150 172Z" fill="#4f5a4e"/><path d="M250 158Q272 148 284 150Q280 162 284 176Q266 178 250 168Z" fill="#4f5a4e"/><path d="M148 150Q150 138 158 136Q162 142 162 150Z" fill="#4f5a4e"/><path d="M62 170C62 154 84 146 116 146C170 146 220 154 256 162C220 176 170 186 118 186C84 188 62 184 62 170Z" fill="#6f7b68"/><path d="M62 172C90 182 180 180 256 162C220 176 170 186 118 186C84 188 62 184 62 172Z" fill="#dcd8bd"/><path d="M84 154Q110 149 150 151" stroke="#94a08a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M116 172Q132 176 134 190Q120 190 110 180Z" fill="#4f5a4e"/><path d="M66 160Q48 148 40 158M70 157Q58 138 46 142" stroke="#4f5a4e" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M70 180Q66 190 58 190M76 182Q74 192 68 194" stroke="#a8a78c" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M62 172Q72 177 86 175" stroke="#4a5247" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="82" cy="161" r="3" fill="${INK}"/><circle cx="81.200" cy="160.200" r="1" fill="#fff"/></g>
    ${tag(100, 62, 'かさなって まもる', null, null, 14)}
    ${tag(264, 15, 'わで としが', null, null, 11.5)}${tag(264, 38, 'わかる ことも', null, null, 11.5)}
    ${tag(196, 214, 'うろこの ない ナマズ', 170, 168, 13)}`);
  }
})();
