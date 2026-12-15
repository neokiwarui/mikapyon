# Mika's iPhone theme ★

ピンクの星柄、星のマスキングテープ、レースのロケットフレームとイラストを使ったiPhoneテーマです。

![preview](preview/overview.png)

## 中身

| フォルダ | 内容 | サイズ |
|---|---|---|
| `wallpapers/` | 壁紙 2枚（ロック画面・ホーム画面） | 1320×2868 |
| `icons/` | アプリアイコン 56種（薄いピンクにシルバーの星、記号の色はミックス） | 1024×1024 |
| `icons_by_color/` | 同じ56種で、記号の色を1色にそろえたもの（pink / blue / yellow / purple / mint / orange） | 512×512 |
| `icons_art/` | イラストのステッカーアイコン 14種（星のマスキングテープつき） | 1024×1024 |
| `widgets/` | 写真ウィジェット用の画像（小 6・中 4・大 3） | 小 510×510 / 中 1092×510 / 大 1092×1146 |
| `preview/` | 完成イメージ | |

壁紙は iPhone 16 Pro Max のサイズで作っていますが、ほかの機種でも自動で縮小されてぴったり合います。

### 壁紙

| ファイル | 内容 |
|---|---|
| `lock_locket_cat.png` | ロック画面：女の子と猫の絵をレースのロケットに入れて、リボンと星のテープをつけたもの |
| `home_pink_stars.png` | ホーム画面：ピンクの星柄と星のマスキングテープ |

ロック画面は上の方を時計とウィジェットのためにあけてあります。
ピンクの星柄に合うウィジェットは `medium_stickers` `small_cat` `small_glasses` `large_locket_cat` です。

## 設定のしかた

### 1. 画像を「写真」に保存する
zipをダウンロード →「ファイル」アプリでタップして展開 → 使いたい画像を選択 → 共有ボタン →「画像を保存」。

### 2. 壁紙
1. 設定 → 壁紙 →「新しい壁紙を追加」→「写真」で `lock_locket_cat.png` を選ぶ
2. 時計をタップして色を **プラム（こい紫）** にすると、ピンクの星柄の上でも読みやすく、プレビューと同じ雰囲気になります
3. 「壁紙を両方に設定」ではなく **「ホーム画面をカスタマイズ」** →「写真」で `home_pink_stars.png` を選ぶ（ぼかしはオフ）

### 3. アイコン（ショートカットAppで設定）
1. 「ショートカット」App → 右上の「＋」
2. 「アクションを追加」→「**Appを開く**」→ 開きたいアプリを選ぶ
3. 画面上の名前をタップ →「**ホーム画面に追加**」
4. 左のアイコンをタップ →「写真を選択」→ アイコン画像を選ぶ
5. 名前を入れて「追加」
6. もとのアプリは長押し →「Appを削除」→「ホーム画面から取り除く」（Appライブラリに残るので消えません）

> ※ たくさんのアイコンをまとめて追加したいときは、`src/make_profile.py` で構成プロファイル（.mobileconfig）を作れます。各アイコンに開くアプリのURLスキーム（`line://` など）を書き、`fullscreen` を `true` にしてください（`false` だとアプリではなくブラウザが開きます）。プロファイルを削除すると、追加したアイコンもまとめて消えます。

> ※ ショートカットで作ったアイコンには通知バッジ（赤い数字）が出ません。LINEなど通知が大事なアプリは、もとのアイコンをAppライブラリやドックに残しておくと安心です。

### 4. アイコンの名前を消したいとき
iOS 18以降なら、ホーム画面を長押し →「編集」→「カスタマイズ」→「**大**」で名前が消えてアイコンが大きくなります（プレビューはこの表示です）。

### 5. ウィジェット
「写真」Appで `widgets/` の画像を入れたアルバムを作る → ホーム画面を長押し → 「＋」→「写真」ウィジェット → ウィジェットを長押しして「ウィジェットを編集」→ そのアルバムを選ぶ。
1枚ずつ固定したいときは Widgetsmith などの写真ウィジェットAppが便利です。

## アイコン対応表

`icons/` のファイルと、おすすめのアプリです（`icons_by_color/` も同じ名前で入っています）。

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
