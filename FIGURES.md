# 図の描きかえ（場面の図）

2026-12-22 から、サイトの図を全部「場面の図」に描きかえている。描くのは2組（claude と duet）で、**分野で担当を分け、書くファイルも分ける**ので、同時に進めてもぶつからない。

## 担当と、書いてよいファイル

**2026-12-26 から、duet の担当だった分野（いきもの・そら・からだ）の残りも claude が描く。duet は新しい図を描かない。** `figures-zz-duet-*.js` の描き終えた図はそのまま使う。下の表は、それまでの分担の記録。

| 組 | 分野（README.md の分野の id） | 書いてよいファイル |
|---|---|---|
| claude | home（おうちのなか）、food（たべもの）、town（まちのなか）、vehicles（のりもの） | `assets/figures-zz-face*.js` `assets/figures-zz-scene*.js` と、共通のファイル（下） |
| duet | living-things（いきもの）、sky（そらとけしき）、body（からだ） | `assets/figures-zz-duet-*.js` だけ |

- 共通のファイル（`assets/figures-zz-0kit.js`、`assets/style.css`、`assets/core.js`、`tools/`、`README.md`、`WRITING.md`、`FIGURES.md`、`index.html`）を直すのは claude だけ。duet は、部品が足りないときは自分のファイルの中に関数を書く
- どちらの組も、記事（`trivia/*.md`）と古い図のファイル（`figures-zz-` で始まらないもの）は変えない。記事のまちがいに気づいたら、直さずに報告する
- 2つの分野の記事が同じ図を使うときは、`tools/figs.mjs` が持ち主を1つに決める。`todo` に出た図だけを描けばよい

## 図の種類と順番

1. **ものの顔**（`face`）：`cover-<もの の id>`。表紙や棚に出る、そのものの一枚絵。字は入れない
2. **きほんの図**（`base`）：その「もの」の1枚目の説明図
3. **残りの図**（`all`）：記事の中の説明図。各話のいちばん上に出る図（`first`）が先に並ぶ

`node tools/figs.mjs status` で進みぐあい、`node tools/figs.mjs todo <分野> face|base|first|all 12` で次に描く図が出る（話の多い「もの」が先）。

## 描き方

ファイルの形（1ファイルに 8〜12 枚。`F` にじかに書かず `add` で登録する。古い図と同じ名前なら置きかわる）：

```js
// ものの顔：いきもの その1
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  add('cover-turtle', '320 240', 'あるいて いる カメ', `${bg(240, '#a8cdb4')} …`);
})();
```

部品は `assets/figures-zz-0kit.js` にある。手本は、顔が `figures-zz-face01.js` と `figures-zz-face02.js`、説明図が `figures-zz-scene01.js` と `figures-zz-scene02.js`。**描く前に手本を読み、`sheet` で絵を見る。**

画風：

- 黒い輪郭線を使わない。面の色の濃淡（明るい面・ふつう・かげの面）で立体に見せる。光は左上から
- 背景を端まで敷く。説明図は、そのものがある場所（部屋、地面の断面、空など）に置く
- 色はサイトの落ち着いた色（WRITING.md「絵の色と字」）と、その明るい色・暗い色。ものの本当の色を大事にする
- 人は `person` を使う。顔は小さな点の目と、うすいほお。こわい絵、血や傷が生々しい絵にしない
- 1枚 3〜6KB をめやすに（上限 12KB、コマの多い `-history` と `-making` は 18KB）。`<image>`、外部のリンク、`<script>` は使わない。`id` を使うときは図の名前を頭につける

ものの顔：

- 大きさは `'320 240'`。ものは x 45〜275、y 30〜212 に収める（16:9 や正方形に切りとられる）
- ひと目でそれとわかる形を1つか2つ、大きく。背景は1〜2色で、となりのものと色が続かないようにする

説明図：

- 大きさは幅 320、高さ 200〜300
- **もとの図の alt と、図の中の字が言っていることを落とさない。** 言うことを増やさない。事実は、その図を使っている記事で確かめる（`show` で出る）。alt は、絵が変わって合わなくなったところだけ直す
- 字はひらがな・カタカナと数字。大きさは 11.5 以上。`tag`（名札と引き出し線）は、線の先をその部分にきちんと当てる。名札どうし、名札とだいじな絵を重ねない
- 矢印の向き、数、順番、左右をもとの図と記事に合わせる

## 1回分の流れ

1. `git pull --rebase origin main`
2. `todo` で次の 8〜12 枚を選び、`show` でいまの図と記事を確かめる
3. 自分の組の新しいファイルに描く
4. `node tools/figs.mjs sheet /tmp/s.html <名前>...` で絵を撮り、**1枚ずつ目で見て直す**（名札の線の先、重なり、はみ出し、それに見えるか）。直したらもう一度見る
5. `node tools/figs.mjs check <duet か claude>` が OK になり、`node tools/build.mjs` が警告なしで終わること
6. 自分のファイルだけを `git add` して commit し、`git pull --rebase origin main` のあと `git push origin HEAD:main`。push すると GitHub Actions がサイトに出す。はねられたら pull からやり直す。**force push はしない**
