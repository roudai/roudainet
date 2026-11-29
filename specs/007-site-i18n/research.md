# Research: サイトの日本語・英語の2言語化

## 1. i18n のライブラリを使うか

- **Decision**:使わない。言語の判定、パスの変換、UI の文の辞書、`<head>` の情報を、自前の小さな仕組み(`app/i18n/`)で作る。
- **Rationale**:
  - 必要なのは、日英の 2 言語、URL の先頭による判定、全ページの複製、`hreflang`、切り替えのリンクだけで、数十行で書ける。
  - このサイトの文の大半は、ページの `.vue` に直接書いた記事のマークアップ(表・リンク・強調を含む)で、キーごとの短い文を前提にしたメッセージ形式には向かない(4 を参照)。
  - 新しい依存を入れないので、原則 VIII の spike が要らない。Nuxt の版を上げるときの影響も小さい。
- **Alternatives considered**:
  - `@nuxtjs/i18n`(`prefix_except_default` 戦略):`/en` の付与、`hreflang`、`switchLocalePath` がそろう。ただし、記事の本文をメッセージにする前提で、既存の prerender のモジュール(`modules/prerender-pages.ts`)との組み合わせの検証も要る。必要な機能に対して大きい。
  - MegaminxImageEditor と同じく、同じ URL で画面の文を入れ替える方式:運営者の決定(URL を分ける)と合わない。

## 2. 英語のページのルートの作り方

- **Decision**:`nuxt.config.ts` の `pages:extend` のフックで、全ページのルートを、パスの先頭に `/en` を付け、名前に `en-` を付けて複製する(同じ部品のファイルを使う)。トップは `/en`。
- **Rationale**:ページのファイルを複製しないので、日英で構成がずれない。既存の `modules/prerender-pages.ts` は解決済みのルートから静的なパスを集めるので、複製したルートも prerender の対象になる見込み。
- **確かめること**:最初のタスクで、複製した 1 ページが `nuxt generate` で `/en/.../index.html` として出力されること、開発サーバーで開けることを確かめる。集まらない場合は、`prerender-pages.ts` で `/en` 付きのパスも足す。
- **Alternatives considered**:`app/pages/en/` にページを複製する:23 ファイルを二重に持つことになり、構成の変更が片方に漏れる。

## 3. 言語の判定と UI の文

- **Decision**:
  - `useLang()`:ルートのパスが `/en` か `/en/` で始まれば `en`、それ以外は `ja`。保存はしない(FR-003)。
  - `localePath(path, lang)`:サイト内のパスに、英語なら `/en` を付ける。`otherLangPath()`:今のページの他方の言語のパス。
  - UI の文は `app/i18n/ui.ts` に `{ ja: {...}, en: {...} }` で書き、`useT()` で引く。キーは英語の短い名前(`comingSoon`、`basics`、`downloadSkill` など)。
  - メニュー(`navigation.ts`)の表示名は `{ ja, en }` にする。日本語の表示名は今のまま。
- **Rationale**:URL だけで言語が決まるので、サーバー側の描画とブラウザーで食い違わない(ハイドレーションの不一致が起きない)。

## 4. ページの本文の持ち方

- **Decision**:各ページの `.vue` の `<template>` で、今の日本語のマークアップを `<template v-if="lang === 'ja'">` で包み、英語のマークアップを `<template v-else>` に並べて書く。日本語のマークアップの中身は 1 文字も変えない。文を持つデータのファイル(`app/data/cube/*.ts`、`app/data/megaminx/*.ts`)は、同じファイルに英語の値を足す(例:`pllName` に対して `pllNameEn`、または `{ ja, en }`。ファイルごとに形の素直な方を選ぶ)。
- **Rationale**:
  - 日本語のマークアップが変わらないので、パリティを保てる(SC-003)。
  - 日英が同じファイルの中で隣り合うので、運営者が日本語を直したときに英語の直し漏れに気づきやすい。
  - 図・表などの構造が日英で同じものは、部品やデータを共通にできる。
- **Alternatives considered**:
  - 本文をキーごとのメッセージに分ける:段落の中のリンクや強調が分断され、読みにくく、訳しにくい。
  - 言語ごとに別の部品ファイル(`content/en/...`)にする:日英が離れ、直し漏れに気づきにくい。

## 5. Megaminx PLL の英語の文

- **Decision**:`pll-recognition.en.ts`(段階の説明・151 ケースの判断基準・判断の図のラベル)と `pll-basics.en.ts`(基礎知識)を足す。日本語のファイルと同じキー・同じ形にする。図の `show` の番号は日本語のファイルのものを使い、英語のファイルにはラベルだけを書く。
- **Rationale**:
  - 日本語のファイルは運営者が書くもので、スキルのビルドもこれを読む(FR-017)。日本語のファイルの形を変えない。
  - 運営者が日本語を直していく間も、英語の対応の欠けを検証で見つけられる(8)。
- **訳語**:`skills/megaminx-pll-qa/references/glossary-en.md` の訳に合わせる。表に無い言葉を訳したら、表に足す(FR-010)。「縦」「横」は、表の注意書きのとおり、直訳せずに位置で言い直す。

## 6. ページの情報(`<html lang>`・`hreflang`)

- **Decision**:レイアウトで `useHead` を使い、全ページに次を入れる。
  - `<html lang="ja">` または `<html lang="en">`
  - `<link rel="alternate" hreflang="ja" href="https://roudai.net<日本語のパス>">`
  - `<link rel="alternate" hreflang="en" href="https://roudai.net/en<日本語のパス>">`
  - `<link rel="alternate" hreflang="x-default" href="https://roudai.net<日本語のパス>">`
- **タイトルと説明**:今は全ページ共通で、タイトルは `roudainet`、説明は `roudai.net`(サイト名)。どちらも言語によらない名前なので、英語のページでも同じ値にする。ページごとのタイトルは、今の Spec(006 まで)と同じく付けない(FR-013 は「日本語のまま英語のページに出さない」ことを満たす)。
- **Alternatives considered**:サイトマップに `hreflang` を書く:サイトマップが今は無い(spec の Assumptions)。

## 7. 言語の切り替え

- **Decision**:`LangSwitch.vue` を新しく作る。「EN」と「日本語」の 2 つのリンクを、セグメント型に並べる。いまの言語の方は選ばれた見た目にし、`aria-current` を付ける。他方の言語の方は、`otherLangPath()` へのリンク(`<a href>`)にする。押したときは、ブラウザーの今のハッシュ(`location.hash`)を付けて移る(Megaminx PLL のタブは `history.replaceState` でハッシュを変えるため、ルーターの値ではなくブラウザーの値を読む)。
- **置き場所**:広い画面ではヘッダーの右(GitHub のアイコンの左)。狭い画面ではメニューの中(GitHub のアイコンと同じ段)。見た目は MegaminxImageEditor の `.nav-switches` を参考にし、サイトの色(`--color-bulma-*`)に合わせる。
- **スクリプトが動かないとき**:普通のリンクなので、ハッシュ無しで他方の言語のページへ移る。

## 8. 検証(`scripts/verify-i18n.mjs`)

`pnpm verify` を `node scripts/verify-output.mjs && node scripts/verify-i18n.mjs` にする(CI でも動く)。確かめることは次のとおり([contracts/i18n.md](./contracts/i18n.md) の「検証」)。

1. 日本語のページ(`migratedPages` と `newPages`)ごとに、`/en` 付きの `index.html` があること(FR-014。`verify-output.mjs` の側で確かめる)。
2. 英語のページの本文の文字(タグ・スクリプト・コメントを除く)と、`alt`・`title`・`aria-label` の値に、ひらがな・カタカナ・漢字が無いこと。許すもの(日本語の出典の題名など)は、ページごとの許可の一覧に、文字列で書く。見つけたら、ページと前後の文字を示す。
3. 英語のページのサイト内のリンク(`href` が `/` で始まるもの)が、`/en` で始まること。ただし、画像・zip などのファイル(拡張子のあるもの)は除く。
4. 日本語のページに `lang="ja"`、英語のページに `lang="en"` があり、どちらにも `hreflang` の 3 つの `link` があること。
5. Megaminx PLL:日本語のデータと英語のデータで、段階の説明のキー、判断基準のケース、各ケースの段落の数、判断の図の数とラベルの有無、基礎知識の行・枠・段落・図の数が一致すること。食い違ったら、ケース名と項目を示す。日本語が空(準備中)のところは、英語も空でよい。

## 9. 段階の進め方と、訳の途中のページ

- **Decision**:5 段階(spec の「進め方」)をすべて `007-site-i18n` ブランチで進め、全段階を運営者が確認してから `main` に入れて公開する。途中では、`scripts/pages.mjs` の `pendingEnPages`(訳の途中のページ)に入れたページを、8 の 2・3 の検査から外す。英語のマークアップをまだ書いていないページは、`v-else` が無いので、英語のページにも日本語の本文が出る。`main` に入れる時点で、`pendingEnPages` は空でなければならない(空でないとき、8 は警告ではなく失敗にする設定を最後のタスクで入れる)。
- **Rationale**:公開した英語のページに日本語の本文が混ざらない。段階ごとの確認は、ブランチの上の `pnpm dev` と `pnpm preview` で行える。
- **Alternatives considered**:段階ごとに `main` に入れて公開し、訳の途中のページは英語のページを出さない(生成しない):切り替えで行き先が無いページができ、切り替えの表示を出し分ける手間が増える。公開を早めたい場合は、運営者の指示でこちらに変える。

## 10. パリティへの影響

- `scripts/verify-parity.mjs` は、本文の領域(`class` に `content` と `m-3` を持つ `div`)の中だけを比べる。ヘッダーの切り替えと `<head>` の追加は、この領域の外なので結果に影響しない。
- 日本語のマークアップを `<template v-if>` で包んでも、生成される HTML の本文は変わらない(`v-else` がある場合は、空のコメントも出ない)。最後に `pnpm verify:parity` で、006 の公開後と結果が同じであることを確かめる。
- 英語のページは、`migratedPages` に入れないので、パリティの確認の対象にならない(FR-016)。
