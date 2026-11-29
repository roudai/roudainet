# Quickstart: サイトの日本語・英語の2言語化の確かめ方

## 前提

- ブランチ `007-site-i18n`、`pnpm install` 済み。
- 本番とのパリティの確認には、ネットワーク接続が要る。

## 1. 品質ゲート(各段階の終わりに毎回)

```sh
pnpm lint
pnpm typecheck
pnpm generate
pnpm verify          # verify-output.mjs と verify-i18n.mjs
```

期待:すべて成功する。`verify-output.mjs` が、日本語 23 ページと英語 23 ページを数える。

## 2. 切り替えとリンク(段階 1 の後)

`pnpm preview` で開き、次を確かめる。

1. `/pll/pll` で「EN」を押すと `/en/pll/pll` へ移り、「日本語」を押すと戻る。全 23 ページで同じ。
2. `/megaminx/megaminx-pll#F2-5` で「EN」を押すと、`/en/megaminx/megaminx-pll#F2-5` の F2–5 のタブが開く。
3. 英語のページで、ヘッダーのメニューとフッターのリンクをたどると、移った先も `/en` のページ。
4. 幅 375px で、ヘッダーが 1 行に収まり、メニューを開くと切り替えがある。英語のページも横にはみ出さない。
5. ブラウザーのスクリプトを止めても、切り替えのリンクで他方の言語のページへ移れる。
6. ブラウザーのコンソールに、ハイドレーションの不一致などの警告が出ない。

## 3. ページの情報

生成した `.output/public/pll/pll/index.html` と `.output/public/en/pll/pll/index.html` を開き、`<html lang>` と `hreflang` の 3 つの `link` が [contracts/i18n.md](./contracts/i18n.md) の表のとおりであることを確かめる(`verify-i18n.mjs` も確かめる)。

## 4. 英語の文の欠けの検出

1. `pll-recognition.en.ts` の 1 ケースの段落を一時的に消して `pnpm verify` を実行し、そのケース名を示して失敗することを確かめる。戻す。
2. 英語のページ(訳し終えた段階のもの)のマークアップに、一時的に日本語を 1 語入れて `pnpm generate && pnpm verify` を実行し、ページと前後の文字を示して失敗することを確かめる。戻す。

## 5. 各段階の確認(運営者)

段階ごとに、そのまとまりの英語のページを開いて読む。Megaminx PLL は、glossary-en の訳語で書かれていることも見る。直したい点は運営者が指示し、Claude が直す。

## 6. `main` に入れる前

1. `scripts/pages.mjs` の `pendingEnPages` が空。
2. 1 の品質ゲートがすべて成功する。
3. `pnpm verify:parity` の結果が、006 の公開後と同じ(日本語のページの本文が変わっていない)。
