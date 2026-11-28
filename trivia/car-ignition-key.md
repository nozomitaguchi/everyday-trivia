---
title: 車のキーのSTART位置と抜ける位置
kidtitle: くるまの かぎの ひみつ
tags: [自動車, UI設計]
---

## 見るとわかること

昔ながらの車のキーは LOCK → ACC → ON → START と回るが、START だけは手を離すとバネで ON に戻る。また、キーは LOCK の位置でしか抜けない。

## なぜそうなっているか

- **START が戻る理由**：START はセルモーター（エンジンを回し始めるモーター）をつなぐ位置。取扱説明書にも「START—スターターモーターが回る。手を離すと ON に戻る」とあり、「一度に30秒以上スターターを回さない」と注意がある。エンジンがかかった後まで回し続けないよう、一時的にしか使わない操作を手を離すと戻る（モーメンタリ）形にしている

{{fig:car-key-start-spring}}

- **LOCK でしか抜けない理由**：エンジンがかかったまま、動ける状態のまま人が離れられないようにしている。取扱説明書には「キーを抜けるのは LOCK の位置だけ」とある。AT車ではシフトが P のときだけキーを抜き差しできる車が多い（キーインターロック）。今はボタンでエンジンをかける車が増え、こうしたキーは少なくなっている

{{fig:car-key-lock-only}}

- **LOCK はハンドルもとめる**：取扱説明書には、LOCK の位置でハンドルがロックされる（ステアリングロック）とある。キーを抜いて LOCK にすると、エンジンだけでなくハンドルも動かせなくなる

{{fig:car-key-steering-lock}}

- 対比：エレベーターの[一次消防](elevator-fire-service-keyswitch.md)は「入」で鍵が抜ける。どの位置で鍵を抜けるようにするかで、「その状態のまま人が離れていいか」を設計している。

ドアの鍵は、回すとかんぬきを出し入れする。鍵を回したとき錠の中で何が動くかは→[鍵を回すと、ドアの中で何が動いて開くのか](key-lock.md)

{{fig:key-pull-compare}}

{{fig:spring-vs-stay}}

- STARTでモーターを回すのは、1912年にキャデラックがつけたケタリングの電気のスターターから。その前は、車の前でハンドルを人が回していた（→[車の歴史](car-history.md)）

{{fig:kettering-starter}}

### みてみよう

- 家の車がキーかボタンか、大人に見せてもらう（さわらない）。キーなら LOCK・ACC・ON・START の字をさがし、どこで手をはなすと戻るか予想する

{{fig:key-look-letters}}

- ボタンの車なら、ボタンに書いてある字を読んで、キーの車の字とくらべる

{{fig:key-look-button}}


## 3〜5歳むけ

くるまの かぎを ぐーっと まわすと、ブルルン！ エンジンが かかるよ。

てを はなすと、かぎは ピョンと すこし もどるんだ。

ずっと まわして いると、きかいが つかれちゃうからだよ。

{{fig:car-key-start-spring}}


くるまの かぎは、おとなが つかう ものだよ。えを みて、どこで もどるか さがして みてね。

## 6〜9歳むけ

かぎで エンジンを かける くるまが あるよ。かぎは「ロック」「アクセサリー」「オン」「スタート」の じゅんに まわすんだ。

「スタート」は、エンジンを うごかしはじめる ための、ちいさな モーターを まわす ところ。エンジンが かかったら もう いらないので、てを はなすと「オン」に もどるんだ。

{{fig:car-key-start-spring}}


それから、かぎは「ロック」の ところでしか ぬけないよ。エンジンが かかった まま、くるまから はなれられない ように して いるんだね。

{{fig:car-key-lock-only}}

おうちの くるまの かぎの まわりの もじを、おとなに みせて もらおう。どこで もどるか、よそうして みよう。

{{fig:key-look-letters}}


## 出典

- [トヨタ ヤリス 取扱書「エンジン（イグニッション）スイッチ」](https://manual.toyota.jp/toyota/yaris/yaris/1912/vhcv/ja/html/vhch04se020401.html)：LOCK でステアリングロック、シフトが P のときにキーを抜き差しできる、一度に30秒以上スターターを回さない
- [2006 Toyota RAV4 Owner's Manual p.153](https://www.manualowl.com/am/Toyota/2006-RAV4/Manual/5534?page=153)："START—Starter motor on. The key will return to the ON position when released." / "The key can be removed only at this position (LOCK)." 
- [フランクリン研究所 Case Files: Charles F. Kettering](https://fi.edu/en/news/case-files-charles-f-kettering)：1912年のキャデラックに電気スターター
- 車種によって違うので、くわしくはその車の取扱説明書を見る
