# Home Appraisal LPs

訪問査定・リセール事業の米国（テキサス）向け英語LP。今あるのは次の4本。

- **Downsizing LP（`/downsizing`）**：共通の部品とデザインシステムで組んだ型。残りの3本（Declutter / Parents' belongings / Brand goods）は、コンテンツファイルを1つ足せば同じ部品で作れる構成にしてある。
- **Silver LP（`/silver`）**：Codex で作ったモックを取り込んだ、専用ページ・専用CSSのLP。フォーム・計測・会社情報だけ共通。詳しくは [Silver LP](#silver-lp-silver)。
- **Gold LP 第2案（`/gold-v2`）**：Figma のスマホ幅のデザインから新しく作った、専用ページ・専用CSSのLP（`/gold` とは別。**公開中だが、検索には出さない**：`/gold` が主のGold LP。`noindex` を付けてある）。960px未満はスマホ幅の1列、960px以上（PC）は同じセクションを並べ直して表示する。色はチャコール（改修B案）。会社と手順の写真は Figma B の書き出し、他は `/gold` と同じ画像（`public/images/gold-v2/` にコピー）。詳しくは [Gold v2 DESIGN_SYSTEM.md](docs/design/gold-v2/DESIGN_SYSTEM.md)。
- **Gold LP（`/gold`）**：デザイナーの静的HTML（金の買取、案2）を取り込んだ、専用ページ・専用CSSのLP。フォーム・計測・会社情報だけ共通。詳しくは [Gold LP](#gold-lp-gold)。
- **Appraisal LP（`/appraisal`）**：総合買取（アクセサリー、ブランド品、時計、ジュエリー、アンティーク、カメラ、金貨、銀食器）のLP。**公開ページ**。Silver と同じ骨格・動きで、専用のCSSとページを持つ。詳しくは [Appraisal DESIGN_SYSTEM.md](docs/design/appraisal/DESIGN_SYSTEM.md)。
- **Replace-pwshp LP（`/replace-pwshp`）**：店頭への持ち込みをやめて出張査定を選んでもらうLP（**公開ページ**。仕様書は [docs/lp-house-call-spec.md](docs/lp-house-call-spec.md)）。Appraisal と同じ骨格・動きで、色・書体は Silver と同じ。専用のCSSとページを持つ。詳しくは [Replace-pwshp DESIGN_SYSTEM.md](docs/design/replace-pwshp/DESIGN_SYSTEM.md)。
- **Home Value LP（`/home-value`）**：専用ページ・専用CSS・専用デザイン仕様のLP（初期実装）。フォーム・計測の部品は共通。詳しくは下の「新LP: Home Value」。

## 新LP: Home Value

- URL: `/home-value`（**公開中**。2026-11-19 に下書きから公開）。**2026-12-08 から、写真版デザインの本番テスト中で、検索には出しません（`noindex`）。2026-12-09 から、ページと写真に Basic 認証をかけています（テスト用のIDとパスワード。`netlify/edge-functions/home-value-auth.ts`。外すときは、このファイルを消します）。** 写真のライセンス版への差し替えが済んだら、`src/content/lps/home-value/index.ts` の `meta.noindex` を消して、検索に戻します。`/` は `/silver` へリダイレクトします。
- 文言・事業設定・制作メモ: [src/content/lps/home-value/](src/content/lps/home-value/README.md)
- 機能・コピー要件: [home-value.en.md](docs/requirements/home-value.en.md)
- 専用ページ: `src/pages/home-value.astro`（既存LPのダミー情報・フォーム送信スタブを読み込まない）
- 新デザイン仕様: [Home Value DESIGN_SYSTEM.md](docs/design/home-value/DESIGN_SYSTEM.md)
- 開発ルール: [AGENTS.md](AGENTS.md)
- 専用スタイル: `src/styles/home-value.css`（`body[data-lp="home-value"]` に限定）
- 写真の配置先: `public/images/home-value/`。2026-12-08 の写真版デザインで、写真18点に替えました。**うち17点は Adobe Stock の透かし入りプレビュー（ライセンス未購入）で、本番に出す前に購入と差し替えが必要です**（一覧と手順は [public/images/home-value/README.md](public/images/home-value/README.md)）。
- フォント: Anton と Manrope を自前ホスト（`public/fonts/`、OFL）。Google Fonts などの外部サービスは読み込みません。

同じAstroアプリ内で新LP専用のページとフォームを管理します。
電話番号未設定時は発信できない表示にし、送信先未接続のフォームは希望日時のローカル入力確認だけを行います。正式な受信先の了承前に送信完了や予約確定を表示しません。
確認済みの無料査定・出張費無料、1点からの訪問、Dallas–Fort Worth対応、購入完了後3営業日以内の振込を反映しています。未確定の公開条件は制作メモに記録しています。

- 仕様：Home Appraisal LPs — Build Specification（2026-10-07）
- デザイン仕様はLPごとに独立して管理します（[一覧](docs/design/README.md)）。
- 仕様と食い違う点は「LP要件定義書（簡易版）」（2026-09-25）に合わせた（[仕様からの変更点](#仕様からの変更点)）

## LPごとのデザインシステム

| LP | 仕様 |
|---|---|
| `/downsizing` | [Downsizing DESIGN_SYSTEM.md](docs/design/downsizing/DESIGN_SYSTEM.md) |
| `/home-value` | [Home Value DESIGN_SYSTEM.md](docs/design/home-value/DESIGN_SYSTEM.md) |
| `/silver` | [Silver DESIGN_SYSTEM.md](docs/design/silver/DESIGN_SYSTEM.md) |
| `/gold` | [Gold DESIGN_SYSTEM.md](docs/design/gold/DESIGN_SYSTEM.md) |
| `/appraisal` | [Appraisal DESIGN_SYSTEM.md](docs/design/appraisal/DESIGN_SYSTEM.md) |
| `/replace-pwshp` | [Replace-pwshp DESIGN_SYSTEM.md](docs/design/replace-pwshp/DESIGN_SYSTEM.md) |

色・フォント・写真・角丸・レイアウトは各LPの仕様で個別に決めます。
Home Value、Silver、Gold は専用のCSSとページを使います。問い合わせフォームと計測は全LP共通です。見た目の変更は対象LPに限定します。

## 使い方

Node.js 22.12 以上。

```sh
npm install
npm run dev      # http://localhost:4321/silver ほか、公開しているページ（下書きがあれば、それも開ける）
npm run build    # dist/ に静的ファイルを出力（公開用。Silver、Gold、Appraisal、`/sms`、法務ページ）
npm run build:drafts  # 下書き（src/draft-pages/）も含めて出力（確認用。公開しない。今は下書きなし）
npm run preview  # build 結果を確認
npm run check    # 型チェック（astro check）
npm run todos    # 未確定の事業情報（TODO）の一覧
npm test         # 共通フォームの入力チェック、送信処理、受付サーバーのテスト
```

`/` は `/silver` へリダイレクトする（`astro.config.mjs` と `netlify.toml`）。

## 公開と下書き
- **公開しているのは、Silver（`/silver`）、Gold（`/gold`）、Gold 第2案（`/gold-v2`）、Appraisal（`/appraisal`）、Downsizing（`/downsizing`）、Home Value（`/home-value`）、SMS 同意の登録ページ（`/sms`）、法務ページ（`/privacy` `/terms` `/do-not-sell`）、404 ページ**です（すべて `src/pages/`）。Downsizing は、`src/pages/[slug].astro` が、LP の一覧（`src/content/lps/index.ts` の `landingPages`）から作ります。`/sms` は、SMS（トールフリー番号）のキャリア審査に出す、同意を取る公開ページで、法務ページと同じレイアウトを使います（[docs/forms/sms-verification.md](docs/forms/sms-verification.md)）。
- **2026-11-19 に、Downsizing と Home Value を、下書きから公開しました。** 今は、下書きは、ありません。
- **Downsizing は、事業側の回答待ちの部分を、外した形で公開しています**（[docs/requirements/downsizing-open-questions.md](docs/requirements/downsizing-open-questions.md)）：「What we look at」（品目のカテゴリと、受け付けられない品目）、FAQ「What happens to the things I sell?」、ヒーローの写真（今は文字だけのヒーロー）、OG 画像（共有時の画像。なし）、連絡までの営業日数。回答が来たら、`src/content/lps/downsizing.ts` の `confirmed` のフラグを `true` にし、内容を入れます。
- **下書きの仕組みは、残してあります**（今後の新しい LP のため）。下書きは、`src/draft-pages/` にページを置き、`astro.config.mjs` の `draftRoutes` に、ルートを書きます。**通常のビルド（Netlify の本番とプレビュー）には、出ません。** `npm run dev` と `npm run build:drafts` のときだけ、ルートとして足されます。公開するときは、ページを `src/pages/` に移し、`draftRoutes` の該当行を消します。
- **Netlify のプレビューで下書きを見ることは、今はできません。** 環境変数 `PUBLIC_DRAFT_LPS=true` を設定しても、下書きの TODO を、公開前の検査（`check:public`）が見つけて、ビルドが失敗します。下書きは、手元（`npm run dev`）で確認します。

## 構成

```
src/
  styles/tokens.css      デザイントークン。仕様のブロックをそのまま貼り、足りない値は下の Additions に追加
  styles/base.css        リセット、文字スタイル（.t-display-xl など）、レイアウト
  styles/form-support.css  フォームが使う部品（ボタン、リンク、.muted、.todo、[hidden] など）。base.css から分離（理由は Silver LP の節）
  styles/fonts.css       自前ホストのフォント（public/fonts/、OFL）
  styles/silver-family.css  Silver 系3本（/silver /appraisal /replace-pwshp）の共通の土台。骨格、動き、配色、フォームの外観。この3つのレイアウトだけが読み込む
  styles/silver.css      Silver LP 専用の差分だけ（カテゴリの円の写真スプライト）。/silver だけが読み込む（土台の後）
  styles/gold.css        Gold LP 専用。/gold だけが読み込む
  styles/appraisal.css   Appraisal LP 専用の差分だけ（カテゴリの円のアイコン）。/appraisal だけが読み込む（土台の後）
  layouts/AppraisalLayout.astro  Document ＋ tokens / form-support / silver-family.css / appraisal.css
  pages/appraisal.astro          Appraisal のページ本体
  content/lps/appraisal.ts       Appraisal：meta、フォーム文言、FAQ、カテゴリ一覧
  content/company.ts     全LP共通の会社情報（唯一の入力元）：ブランド名、会社名、グループ名、住所、受付電話、営業時間、OCCC登録番号・表記。未確定は null
  content/site.ts        Downsizing / Silver 用：company.ts から組み立てた会社情報に、対応エリア、法定リンク、共通UI文言、GTM を加えたもの。company.ts が null の項目は {{TODO}} 表示
  content/items.ts       品物の一覧の唯一の置き場所。Appraisal のリボン、Replace-pwshp のカード、Home Value の9カテゴリと、FAQ の「どの品物か」の文もここから作る。品物を足す・直すときはここだけ
  content/lps/*.ts       LPごと：meta、ボタン文言、セクションの並び順と全コピー、FAQ、フォームの選択肢
  content/lps/index.ts   LPの一覧（1件 = 1ページ /<slug>）。Silver は専用ページなのでここには入れない
  content/lps/silver.ts  Silver：meta、フォーム文言、FAQ
  content/types.ts       コンテンツの型
  components/            仕様の section 4 の部品（1部品1ファイル）＋ PhoneButton / CtaGroup / Section
  layouts/Document.astro    全LP共通の HTML（meta、OG、LocalBusiness 構造化データ、GTM、共通スクリプト）。CSS は読まない
  layouts/BaseLayout.astro  Document ＋ tokens / base / form-support（Downsizing 系）
  layouts/SilverLayout.astro  Document ＋ tokens / form-support / silver-family.css / silver.css（base.css は読まない）
  layouts/GoldLayout.astro    Document ＋ tokens / form-support / gold.css（base.css、silver.css、silver-family.css は読まない）
  pages/[slug].astro     content/lps/*.ts の sections を順に描画
  content/contact-form.ts   全LP共通：問い合わせフォームの送信先、英語の共通文言、SMS同意の仮文言
  components/ContactForm.astro  全LP共通の問い合わせフォーム（スキンはLPごと）
  lib/contact-form.ts    フォームの入力チェック・整形・送信処理（テスト済み）
  pages/silver.astro     Silver のページ本体（Codex のマークアップ）
  pages/sms.astro        SMS 同意の登録ページ（/sms。法務ページと同じレイアウト。文言は content/sms-consent.ts）
  scripts/               ブラウザ側の処理（計測、フォーム、追従バー、FAQ、ZIP判定）
  scripts/silver.ts      Silver 専用の動き（カテゴリのリボン、スクロール演出、FAQ の開閉）
  pages/gold.astro       Gold のページ本体（デザイナーの静的HTMLを取り込んだもの）
  pages/gold-v2.astro    Gold 第2案のページ本体（Figma のスマホ幅デザイン。960px以上は並べ直す）
  scripts/gold.ts        Gold 専用の動き（カルーセル、タブ、メニュー、追従バー）
  content/lps/gold.ts    Gold：meta、フォーム文言、未確定の事実を含む文（{{TODO}}）
  components/ZipCheck.astro  全LP共通のZIP確認の欄（動作は scripts/zip-check.ts、判定は lib/zip-area.ts）
  server/contact.ts      フォームの受付サーバー（確認し直し、迷惑メール対策、保存先への振り分け、メール通知）
  server/sheets.ts       Google スプレッドシートへの1行追加（サービス アカウントの鍵を使う）
netlify/functions/       Netlify Functions（POST /api/contact）。設定は netlify.toml
public/images/           OG 画像（仮）、silver/ は Silver、gold/ は Gold の画像（WebP）
```

- 文言はすべて `src/content/` にあり、部品にはコピーを直書きしていない。
- Downsizingの色・サイズ・角丸は `tokens.css` の変数を参照します。Home Valueは独立した `home-value.css` と専用ページを使用します。

### LP を追加するには

1. `src/content/lps/downsizing.ts` をコピーし、`slug`・`scene`（`move` / `sort` / `memory` / `brand`）・コピー・`sections` の並び順を書き換える。
2. `src/content/lps/index.ts` の `landingPages` に追加する。
3. `docs/design/<slug>/DESIGN_SYSTEM.md` を作成し、`docs/design/README.md` に登録する。
4. 他LPへ影響しない専用スタイルを用意する。既存LPのデザインを自動的に引き継がない。

`scene` を変えると、ヘッダー・ファーストビュー・引用帯・最後の申込みセクションの背景色が切り替わる。`brand` では文字・リンク・フォーカスリング・主ボタンが反転する（濃い背景で pine が読めないため）。フォームの入力欄は、どのLPでも明るいパネルの上に置いている。

### 問い合わせフォーム（全LP共通）

項目、入力チェック、送信処理、送信先は全LPで共通です。見た目（色・余白・角丸）と、見出し・送信ボタン・送信後のメッセージなど少数の文言だけをLPごとに決めます。送信は、全LPで同じ受付の関数（`/api/contact`）に集まり、**Google スプレッドシートに1行ずつ保存**されます（サービス アカウントの鍵で、Google Sheets API を使います）。関数が受け取れなかったときは、ブラウザが **Netlify Forms**（フォーム名 `contact`）に切り替えて送るので、問い合わせは失われません。公開先は Netlify です。設定手順は [docs/forms/contact-form.md](docs/forms/contact-form.md) を見てください。

## Silver LP（`/silver`）

Codex で作ったモック（`BuySell-Silver-source-2026-10-20`）を取り込んだ、デザインの違う3本目。共通の部品に載せ替えず、**見た目はモックのまま**にして、フォーム・計測・会社情報だけ共通にしてある。

### 何が共通で、何が別か

| | |
|---|---|
| 共通 | 問い合わせフォーム（`ContactForm`、入力チェック、UTM、送信、迷惑メール対策、SMS同意。[docs/forms/contact-form.md](docs/forms/contact-form.md)）、ZIP確認の欄（`ZipCheck`、対象ZIPは `site.ts`。DFWとヒューストンの都市圏の756件を、`scripts/build-service-area-zips.mjs` で生成）、計測（`cta_click` / `faq_open` / `form_start` / `form_submit`）、会社名・電話・営業時間・住所・登録番号・OCCC（`company.ts`）、法定リンク（`site.ts`）、`<head>`・GTM・構造化データ（`Document.astro`） |
| 別 | ページのマークアップ（`pages/silver.astro`）、CSS（`styles/silver.css`）、画像、スクロール演出などの動き（`scripts/silver.ts`） |
| 文言の置き場所 | meta・フォームの送信ボタンなど少数の文言・ZIP欄・FAQ は `content/lps/silver.ts`。それ以外の見出し・本文は `silver.astro` に直接書いてある（専用レイアウトで、他LPに流用しないため） |

### CSS が他とぶつからないようにしている仕組み

- Silver 系のCSSは `body` / `a` / `button` / `img` / `h1`〜`h3` / `dialog` などに直接指定がある（モックのまま）。そのため **`silver-family.css` は Silver / Appraisal / Replace-pwshp の3つのレイアウトだけが読み込み、`base.css` と同じページに載せない**。LPごとのファイル（`silver.css` `appraisal.css` `replace-pwshp.css`）は、それぞれ自分のレイアウトだけが、土台の後に読み込む。Astro はCSSをページ単位でまとめるので、`/downsizing` や `/gold` にはどれも入らない（`tests/silver-family-css.test.mjs` が確認する）。
- **土台と差分の分け方：** 3本で同じものは `silver-family.css` に1つだけ置く。LPごとに違うものだけを、LPのファイルに書く（今は、Silver のカテゴリ写真、Appraisal と Replace-pwshp のカテゴリのアイコン、Replace-pwshp の4ステップなど）。3本に同じ変更を入れたいときは、土台を1か所直す。
- フォームが `base.css` に頼っていた部品（`.btn`、`.link`、`.muted`、`.todo`、`.visually-hidden`、`[hidden]`、`.t-lead`）は `form-support.css` に移した。`base.css` は変更前と同じ見た目（ピクセル単位で一致を確認済み）。
- 共通フォームの見た目は、`silver-family.css` の末尾近くにある `[data-lp]` のブロック（`--cf-*` 変数）で、Silver 系の配色（アイボリー、緑、角なし）に合わせている。フォームの見た目を変えたいときはこのブロックを触る。リンクや TODO の表示など `form-support.css` の部品は、同じファイルの `:root` のトークン上書きで合わせている。
- 予約ダイアログ（`<dialog id="booking-dialog">`）の中に共通フォームを入れている。ボタンの `data-booking` で開き、`cta.ts` が最初の入力欄にフォーカスする。
- `silver-family.css` の先頭コメントに、モックからの変更点を書いてある。モックを更新して取り込み直すときは、そこを見て同じ変更を当てる。

### 取り込み時の変更点

- 電話ボタンはモックの `<button data-phone>`（押すと「番号は未確定」のモーダル）から、`tel:` リンク（`data-cta`）にした。番号は `company.ts` の1か所。
- 予約ボタンは `data-booking`。押すとダイアログ（`#booking-dialog`）が開き、中に共通フォームが入っている（`cta.ts` が `<dialog>` を検出して `showModal()` する）。
- モック独自の予約フォーム、情報ダイアログ（ポリシー用）、`[...]` のダミー値は外し、`{{TODO}}` で表示される `company.ts` / `site.ts` の値に置き換えた。
- Google Fonts をやめ、Newsreader（イタリック追加）を自前ホストにした。
- 画像はPNG（合計約10MB）から WebP（約1MB）に変換して `public/images/silver/` に置いた。元のPNGはリポジトリに入れていない。OG 画像は `public/images/og-silver-reworth.jpg`（1200×630。REWORTH のロゴと鑑定士2名の写真）。SNS は画像のURLをキャッシュするので、差し替えるときはファイル名も変える。
- 追従バー（モバイル下部の「Call us / Book a free appraisal」）は、Downsizing と同じく、ヒーローを過ぎたら出て、最後の申込みセクションで隠れる（`scripts/sticky.ts` を共用。モックは常時表示）。

### 公開前に確認が必要なもの（ダミーのまま取り込み済み）

- スタッフ3名（名前・顔写真）：モックの生成画像。実在のスタッフ名に見えるため、使ってよいか確認する
- お客様の声：**非表示**（本物の声がまだないため）。デザインは残してあり、`src/content/lps/silver-testimonials.ts` の `enabled` を `true` にし、実在の声（許可と出典つき）に差し替えると戻せます。（「Paid next day」は削除済み。「25 years」は、創業の経緯と合わず削除済み。グループ名・証券コード 7685 は確認済み）
- 競合比較の表：一般的な説明に書き換え済み（出典と確認すべき点は [docs/design/silver/COMPARISON_SOURCES.md](docs/design/silver/COMPARISON_SOURCES.md)）。**公開前に法務の確認が必要なため、今は非表示**（`src/content/lps/silver-comparison.ts` の `enabled: false`。デザインは残してあり、法務の承認後に `enabled: true` と `legalApproved` で戻せます）
- Google の評価（★）と価格帯（$3,300–$4,400）は削除済み。価格・評価の数字は載せない
- ヒーロー写真は実写。ほかの画像は生成画像。フッターの注記「Illustrative photography.」は、依頼により削除した（2026-11-12）。生成画像を、実在のお客様や実際の訪問の写真に見せないこと
- 画面上部の「DESIGN PREVIEW」の帯と、フッターの「Design preview…」の文言は、削除済み（Silver：2026-11-04、Appraisal：2026-11-12）
- フォーム、電話番号、営業時間、ポリシーのURLなどは Downsizing と同じ未確定事項（`npm run todos`）

## Gold LP（`/gold`）

デザイナーの静的HTML（`Reworth_LP_金_案2_2026-11-01/公開用`、2026-11-01）を取り込んだ、デザインの違う4本目。Silver と同じ方式：**見た目は元のHTMLのまま**にして、フォーム・計測・会社情報・法務リンクだけ共通にしてある。変更点、外した節、公開前の確認事項は [Gold DESIGN_SYSTEM.md](docs/design/gold/DESIGN_SYSTEM.md)。

- 問い合わせフォームは共通の `ContactForm`（最後の申込みセクション）。元の独自フォームは使わない。`gclid` / `fbclid` は送らない。
- 買取の流れは全LP共通のルール（`src/content/purchase-flow.ts`）：訪問は査定だけ（自宅では買い取らない。Occupations Code 1956.067）。査定額を伝え、売ると決めたら、翌日に品物を引き取りに伺う、または郵送してもらう。支払いは銀行振込で、時期は約束しない。
- 「Your appraisers」（サンプル写真・名前なし）と「What people say」（サンプルの声）は、本物の情報がそろうまで載せていない。
- **画面に TODO は出さない**（公開ページのため）。未確認の約束（訪問までの日数、Houston の開始時期、訪問時にIDを見せること、保険）は載せず、確認事項は `gold.ts` の `// TODO:` コメントに残してある（`npm run todos`）。競合比較（「What changes when we come to you」）は、米国弁護士の確認まで**非表示**（`src/content/lps/gold-comparison.ts` の `enabled: false`）。電話・住所・OCCC は `company.ts`。OCCC の登録番号が空の間は、登録の表示をすべて出さない。

## 仕様からの変更点

### 9/25 要件定義書に合わせた点

| 項目 | 実装 |
|---|---|
| メインの問い合わせ手段 | 主ボタンはすべて電話（`tel:`）：ヘッダー、ファーストビュー、中間CTA、最後の申込みセクション、スマホの追従バー。ボタンには電話番号を表示し、直後に「Appraisal only is fine…」と受付時間（CT）を置いた。フォームは補助で、ヘッダーの「Book a consultation」とファーストビューの「Request a visit online」から開く |
| コールトラッキング | ツール未定。電話番号は `company.ts` の1か所から出力し、`data-phone-number` を付けているので、番号差し替え型のツールがそのまま使える。タップは `cta_click`（`method: phone`）で計測 |
| TCPA 同意 | フォームに SMS 同意のチェックボックスを置いた。初期値はオフ、送信の必須条件にはしていない。同意の有無・日時・文言を保存する。文言は仮で、法務確認待ち（[共通問い合わせフォーム](docs/forms/contact-form.md)） |
| 法定表記 | テキサス州の登録番号をヘッダー・会社情報・フッターに表示。フッターに OCCC の連絡先欄と「Do not sell or share my personal information」リンクを追加 |
| ZIP | フォームの郵便番号欄を ZIP code（5桁、または ZIP+4）にした。対応エリアの判定は、対象の ZIP 一覧が未確定のため行っていない |

ファーストビューに補助ボタン（フォーム）が並ぶのは、デザインシステムの「ファーストビューのボタンは1つ」から外れている。9/25 要件定義書の「電話CTA（大）＋オンライン予約（副）」を優先した。

### 米国向けに直したコピー

| 仕様 | 実装 |
|---|---|
| You decide afterwards. | You decide afterward. |
| Now you know its value, … | Now that you know its value, … |
| …at a time that suits you. | …at a time that works for you. |
| Postcode or area | ZIP code |
| Tableware and ornaments | Tableware and decorative items |
| Jewellery and watches | Jewelry and watches |
| A shelf or cupboard | A shelf or cabinet |
| licence number | Texas registration No. |
| 0120-000-000 | (800) 000-0000 |

### 仕様にないため追加した文言（下書き）

Request a visit online / Or send us a request online / Calls answered {hours}. / ZIP の説明 / エラー文言 / (optional) / Sending your request… / 送信失敗時の文言 / Don't see your area? Call us and we'll check. / Company information / フッターのリンク名 / Skip to main content。

## 計測

`window.dataLayer` に push する。`site.ts` の `analytics.gtmId` を設定すると GTM のタグを読み込む。

| event | パラメータ |
|---|---|
| `cta_click` | `location`: `header` / `hero` / `mid` / `final` / `sticky` / `company`、`method`: `phone`（電話）/ `form`（フォームを開く） |
| `faq_open` | `question_id` |
| `form_start` | フォームへの最初の入力 |
| `form_submit` | `lp`（送信成功時。Silver は `silver`） |

UTM パラメータ（`utm_source` / `utm_medium` / `utm_campaign` / `utm_term` / `utm_content`）は、フォームの hidden 項目に入れる。

## 未確定の事業情報

`npm run todos` で一覧を出せる（ソースの `// TODO:` コメントと `{{TODO}}` を拾う）。**公開ページ（Silver、Gold、Appraisal、Downsizing、Home Value、`/sms`、法務ページ、404）には TODO を出さない**：未確認の事実は、項目ごと出さないか、約束にならない書き方にして、確認事項は `// TODO:` コメントで残す。`npm run check:public` が、公開ビルドに TODO が残っていないかを確かめる（Netlify のビルドでも実行）。下書きのページだけは、点線の枠で表示される。主なもの：

- 営業時間、電話番号の受付日（すべて `src/content/company.ts` に入力する。全LPに反映される）
- **OCCC：登録番号（2600083284-237004）と OCCC の連絡先（住所・電話・サイト）は、`company.ts` に登録済み（2026-11-04）。** ヘッダー、フッター、会社情報、Privacy の「Our registration」、Silver・Gold の登録の表示、構造化データに出る。**未確定：登録に必要な表記の文言（苦情窓口の案内など）が、サイトに要るかどうか（弁護士に確認）。** 番号を `null` に戻すと、登録の表示はすべて消える
- 対応エリア（エリア判定をするなら、対象の ZIP 一覧も）
- 出張費・査定料、支払い方法とタイミング、買い取った品の行き先（FAQ）
- 買取できる品目と例、できない品目（カテゴリとフォームの選択肢）
- 申込み後の連絡までの営業日数
- SMS 同意の文言（今は仮。`src/content/contact-form.ts`）
- Google スプレッドシートへの保存の設定（Netlify の環境変数 `GOOGLE_SERVICE_ACCOUNT_EMAIL` `GOOGLE_PRIVATE_KEY` `GOOGLE_SHEET_ID` `GOOGLE_SHEET_GID`（タブの番号。タブ名を変えても動く。おすすめ）`GOOGLE_SHEET_TAB`。手順は [docs/forms/contact-form.md](docs/forms/contact-form.md)）と、予備の Netlify Forms の通知の設定（Netlify の「Forms」→「Form notifications」で、通知先のメールを追加）。メールを関数から送る方式を使う場合は、Netlify の環境変数 `RESEND_API_KEY` `CONTACT_TO_EMAIL` `CONTACT_FROM_EMAIL` と、Resend の送信元ドメインの認証
- プライバシーポリシー・利用規約・個人情報販売拒否のページの URL
- コールトラッキングツール（GTM コンテナ ID は設定済み）
- ファーストビューの写真と OG 画像（今は無地のプレースホルダー）、ロゴ
- 公開ドメイン：Netlify のサイトの URL（独自ドメインを設定すれば、それ）が、自動で canonical と OG の URL になります（`astro.config.mjs`。Netlify 以外では環境変数 `PUBLIC_SITE_URL`）。ドメインがないローカルのビルドでは、これらのタグを出しません
