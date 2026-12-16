# Mika's iPhone theme ☂ rainy day

雨の日の絵（白い傘の女の子）を使った、ピンクじゃないほうのテーマです。
くすんだセージグリーンの雨の背景に、ニットのスカートの色のボーダーのマスキングテープ、水滴、傘、赤いメガネに合わせた小さなハートを入れています。

![preview](preview/overview.png)

## 中身

| フォルダ | 内容 | サイズ |
|---|---|---|
| `wallpapers/` | 壁紙 3枚（ロック画面 2種・ホーム画面 1種） | 1320×2868 |
| `icons/` | アプリアイコン 56種（セージに雨、記号の色はスカートのボーダーの色をミックス） | 1024×1024 |
| `icons_by_color/` | 同じ56種で、記号の色を1色にそろえたもの（pink / blue / mustard / lilac / green / orange） | 512×512 |
| `icons_art/` | イラストのステッカーアイコン 4種（顔・バッグ・スカート・上半身） | 1024×1024 |
| `widgets/` | 写真ウィジェット用の画像（小 3・中 1・大 1） | 小 510×510 / 中 1092×510 / 大 1092×1146 |
| `preview/` | 完成イメージ | |

### 壁紙

| ファイル | 内容 |
|---|---|
| `lock_rain_print.png` | ロック画面A：絵をプリントのように少しななめに置いて、ニットのテープでとめたもの |
| `lock_rain_full.png` | ロック画面B：絵を画面いっぱいに。上のほうは雨の空になじませて、顔が時計の下にくるようにしています（ブーツの先は少し切れます） |
| `home_rain.png` | ホーム画面：セージの雨とニットのテープ |

時計の色は **こげ茶（ほぼ黒）** がおすすめです。アイコンの線と同じ色なので、まとまって見えます。
ウィジェットは `medium_rain_stickers` `small_umbrella` `small_rain_face` `small_rain_skirt` `large_rain_print` です。

## 設定のしかた

1番目のテーマ（`iphone-theme/README.md`）と同じです。
1. 画像を「写真」に保存
2. 設定 → 壁紙 →「新しい壁紙を追加」→ ロック画面に `lock_rain_print.png` か `lock_rain_full.png`、「ホーム画面をカスタマイズ」で `home_rain.png`（ぼかしはオフ）
3. アイコンはショートカットApp、またはまとめて入れるならプロファイル（.mobileconfig）
4. ウィジェットは Widgetsmith などの写真ウィジェットで画像を選ぶ

> ※ ロック画面は iOS の壁紙の設定から、テーマごとに切りかえられます。ピンクのテーマも残しておけば、気分で戻せます。

## アイコン対応表

`icons/` のファイルと、おすすめのアプリです（`icons_by_color/` も同じ名前で入っています。1番目のテーマと同じ番号なので、同じプロファイルの作り方が使えます）。

| ファイル | おすすめのアプリ |
|---|---|
| 01_phone.png | 電話 |
| 02_messages.png | メッセージ |
| 03_line.png | LINE |
| 04_camera.png | カメラ |
| 05_photos.png | 写真 |
| 06_settings.png | 設定 |
| 07_safari.png | Safari / Chrome |
| 08_mail.png | メール / Gmail |
| 09_calendar.png | カレンダー |
| 10_clock.png | 時計 / アラーム |
| 11_notes.png | メモ |
| 12_goodnotes.png | GoodNotes / ノートアプリ |
| 13_music.png | ミュージック |
| 14_spotify.png | Spotify / 音楽アプリ |
| 15_youtube.png | YouTube |
| 16_instagram.png | Instagram |
| 17_x.png | X / Threads |
| 18_tiktok.png | TikTok |
| 19_tv.png | Netflix / Prime Video / 動画 |
| 20_appstore.png | App Store |
| 21_shopping.png | Amazon / 楽天 / ZOZO |
| 22_maps.png | マップ / Google マップ |
| 23_weather.png | 天気 |
| 24_reminders.png | リマインダー / ToDo |
| 25_files.png | ファイル |
| 26_facetime.png | FaceTime |
| 27_wallet.png | ウォレット |
| 28_money.png | PayPay / 銀行 / 家計簿 |
| 29_health.png | ヘルスケア |
| 30_calculator.png | 計算機 |
| 31_shortcuts.png | ショートカット |
| 32_books.png | ブック / Kindle |
| 33_translate.png | 翻訳 / 辞書 |
| 34_podcast.png | Podcast / ボイスメモ |
| 35_findmy.png | 探す |
| 36_search.png | Google |
| 37_ai.png | Gemini などのAIアプリ |
| 38_train.png | 乗換案内 / Suica |
| 39_food.png | Uber Eats / 出前館 / レシピ |
| 40_game.png | ゲーム |
| 41_diary.png | 日記アプリ |
| 42_study.png | 勉強アプリ / 単語帳 |
| 43_pinterest.png | Pinterest |
| 44_home.png | ホーム |
| 45_fitness.png | フィットネス / 歩数計 |
| 46_work.png | Slack / Teams / 仕事 |
| 47_cafe.png | スタバ / カフェ |
| 48_art.png | アイビス / Procreate |
| 49_travel.png | 旅行 / 航空 |
| 50_bank.png | 銀行 |
| 51_gift.png | ギフト / ポイント |
| 52_night.png | 睡眠 / 集中モード |
| 53_cat.png | なんでも |
| 54_butterfly.png | なんでも |
| 55_claude.png | Claude |
| 56_chatgpt.png | ChatGPT |

`icons_art/` は好きなアプリ（写真・SNS・お絵かきなど）に使ってください。

## クレジット

- イラスト：Mikaのイラストを使用しています
- アイコンの記号：[Phosphor Icons](https://phosphoricons.com)（MIT License）を色と影をつけて加工

## 作り直し方（開発用）

`src/` に画像を書き出すスクリプトがあります（Node.js ＋ Playwright ＋ Python/Pillow）。
イラストは `src/art/` に置いてください（ファイル名は `src/lib.js` の `ART` を参照）。

```bash
cd src && npm install && npm run build
```
