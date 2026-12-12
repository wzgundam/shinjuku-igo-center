# 新宿囲碁センター ホームページ

新宿駅南口徒歩3分の碁会所「新宿囲碁センター」の公式ホームページ（静的サイト）です。

## 構成

```
index.html        … ページ本体（1ページ構成）
css/style.css     … デザイン
js/main.js        … 碁盤アニメーション・メニュー・ギャラリー拡大など
images/           … 写真
```

ビルド不要です。`index.html` をブラウザで開けば確認できます。

## 更新のしかた（おすすめ：更新ページ admin.html）

`admin.html` を開くと、次の内容を画面から更新できます。

- **お知らせ**（`data/news.js`）
- **合宿案内**（`data/camp.js`）… 毎年4月・10月の合宿ごとに書き換え
- **合宿写真**（`images/camp/`）… ドラッグ＆ドロップで追加。自動で縮小・位置情報削除

「GitHub連携設定」にトークンを登録すると、保存ボタンでGitHubへ直接反映されます。
未設定の場合は更新ファイルがダウンロードされるので、`data/`・`images/camp/` に上書きしてください。

`合宿/` フォルダ（元写真・案内チラシ）は個人の電話番号を含むため `.gitignore` でGitHubに上げない設定にしています。

## 手作業で更新する場合

- **お知らせ**：`data/news.js` に項目を追加（新しいものを上に）
- **合宿案内・写真**：`data/camp.js`
- **料金・営業時間**：`index.html` の `#price` セクション
- **教室情報**：`index.html` の `#classes` セクション
- **写真の差し替え**：`images/` 内のファイルを同じ名前で上書き

## GitHub Pages で公開する場合

1. GitHub に新しいリポジトリを作成し、このフォルダを push
2. リポジトリの Settings → Pages → Branch を `main` / `(root)` に設定
3. 数分後に `https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます

## 写真のクレジット

| ファイル | 出典 |
|---|---|
| images/room1〜4.jpg, logo_official.png, hours_official.png | 新宿囲碁センター旧公式サイト（igo-center.jimdofree.com） |
| images/takizawa_profile.jpg | Gemini で生成した画像（代表・講師紹介で使用中） |
| images/takizawa.jpg | 囲碁94ブログ「滝沢千晴先生 還暦祝（新宿）」 https://igo94.blog.jp/archives/36596130.html（現在は未使用） |
| images/takizawa_go.jpg | 上の写真の背景を差し替えたもの（現在は未使用） |
| images/room_about.jpg | 提供画像 room4_hennkou.jpeg（「新宿囲碁センターについて」で使用中） |
| images/takizawa_shidou2.jpg | 提供画像 takizawa_shidou_hennkou.jpeg（「センターでの指導碁風景」で使用中） |
| images/takizawa_shidou.jpg | 囲碁94ブログ「ボランティア 滝沢千晴・相談役」 https://igo94.blog.jp/archives/39711302.html |


