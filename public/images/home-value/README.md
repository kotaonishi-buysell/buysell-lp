# Home Value images

2026-12-08 の写真版デザインで使う写真18点です（それまでの仮SVGイラストは削除しました）。

## 公開前に必要なこと：Adobe Stock のライセンス購入（17点）

**下の17点は、Adobe Stock の透かし入りプレビューです（ライセンス未購入）。** 2026-12-08 から、本番でのテストのために、この状態で `/home-value` に出しています（検索には出しません：`noindex`）。早めに17点のライセンスを購入し、ライセンス版に差し替えてください。差し替えが済んだら、`src/content/lps/home-value/index.ts` の `meta.noindex` を消します。17点とも、通常アセット（プレミアムではない）、生成AIではない、エディトリアル専用ではないことを、素材ページで確認しています（2026-12-08、制作会社による確認）。

| ファイル | Adobe Stock ID | 使用箇所 |
|---|---|---|
| garage-boxes.jpg | 25207918 | ファーストビュー |
| hero-c.jpg | 1445829688 | Sound familiar? 1枚目 |
| hero-a.jpg | 2105551735 | Sound familiar? 2枚目 |
| familiar-camera-shelf.jpg | 498581949 | Sound familiar? 3枚目 |
| item-bags.jpg | 110045173 | Different kinds of belongings: Bags |
| item-watches.jpg | 318322342 | 同 Watches |
| item-jewelry.jpg | 2044153934 | 同 Jewelry and accessories |
| item-tableware.jpg | 2004010621 | 同 Tableware |
| item-film-camera.jpg | 88214821 | 同 Cameras |
| item-instruments.jpg | 1086512526 | 同 Musical instruments |
| item-coins.jpg | 68915297 | 同 Coins and stamps |
| item-art.jpg | 372937012 | 同 Art and antiques |
| item-other.jpg | 997944101 | 同 Other belongings you would like us to assess |
| step-call.jpg | 1989554890 | How a home visit works 01 |
| step-visit.jpg | 1475587626 | How a home visit works 02 |
| step-appraise.jpg | 354047690 | How a home visit works 03 |
| step-collect.jpg | 2049817603 | How a home visit works 04 |

素材ページ：`https://stock.adobe.com/jp/images/x/<ID>`

### ライセンス版への差し替え

1. ライセンス版をダウンロードし、横1000px前後に縮小します（縦横比は変えない）。
2. 上の表と同じファイル名で、このフォルダに上書きします。
3. 縦横の画素数が今のファイルと変わる場合は、`width` と `height` を新しい画素数に直します。品目9点は `src/content/items.ts`（`homeValueItems`）、それ以外は `src/content/lps/home-value/index.ts` にあります。
4. キャッシュで古い画像が出ないよう、同じ場所の画像パスに `?v=日付`（例：`?v=20261214`）を付けます。

## ライセンス購入が不要な写真

`store-japan.jpg`（1600×1066）は、バイセルのコーポレートサイトで使っている店舗写真（支給素材）です。Adobe Stock ではありません。

## alt と注記

- ファーストビューと品目9点、店舗写真には alt があります。「Sound familiar?」と「How a home visit works」の写真は飾りで、alt は空です。
- 写真は実際のお客様や訪問の様子ではないため、ファーストビューに「Photo for illustration only.」、品目の下に「Photos for illustration only.」と出しています。
- OG 画像（共有時の画像、1200×630）は、まだありません。
