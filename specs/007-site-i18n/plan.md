# Implementation Plan: サイトの日本語・英語の2言語化

**Branch**: `007-site-i18n` | **Date**: 2026-11-29 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/007-site-i18n/spec.md`

## Summary

日本語の 23 ページは今の URL と本文のまま残し、同じ部品から `/en` を付けた英語のページを静的に生成する。ヘッダーに「EN / 日本語」の切り替えを置き、英語の文は Claude が下書きして運営者が確認する。英語の文の欠けと、英語のページに残った日本語は、ビルドの後の検証で見つける。

主な設計判断は次のとおり。

- **仕組み**:i18n のライブラリは入れず、小さな自前の仕組みにする。ビルドの設定で、全ページのルートを `/en` 付きで複製し、言語は URL の先頭だけで決める([research.md](./research.md) の 1・2)。
- **UI の文**:ヘッダー・フッター・「準備中」などの短い文は、1 つの辞書(`app/i18n/ui.ts`)に、日本語と英語を並べて書く。メニューの表示名も言語ごとに持つ(research.md の 3、[data-model.md](./data-model.md))。
- **本文**:各ページの `.vue` の中で、今の日本語のマークアップはそのまま残し、英語のマークアップを横に並べて書く(`v-if` で言語ごとに出し分ける)。データのファイルの文は、同じファイルに英語の値を足す(research.md の 4)。
- **Megaminx PLL**:運営者が書く日本語のファイル(`pll-recognition.ts`・`pll-basics.ts`)は変えない。同じ形の英語のファイル(`pll-recognition.en.ts`・`pll-basics.en.ts`)を足す。スキルは日本語のファイルから作るまま(research.md の 5)。
- **ページの情報**:`<html lang>` と、相互の言語のページを指す `hreflang` の `link`(`x-default` は日本語)を、全ページに入れる(research.md の 6、[contracts/i18n.md](./contracts/i18n.md))。
- **切り替え**:他方の言語のページへの普通のリンクにし、押したときにハッシュを付け足す(research.md の 7)。
- **検証**:新しい `scripts/verify-i18n.mjs` を `pnpm verify` に加える。英語のページの有無、英語のページの本文に残った日本語、英語のページのサイト内リンク、Megaminx PLL の日英の対応(ケース・段落の数・図のラベル)を確かめる(research.md の 8)。
- **進め方**:5 段階をすべて `007-site-i18n` ブランチで行い、全段階が終わってから `main` に入れる。途中の段階では、まだ訳していないページを「訳の途中のページ」の一覧に入れ、日本語の検出から外す。一覧は `main` に入れる時点で空にする(research.md の 9)。

## Technical Context

**Language/Version**:TypeScript 5.9.x(001 から。7 未満に固定)、Node 24(LTS)

**Primary Dependencies**:Nuxt 4.7.0、Vue 3、Tailwind CSS 4.3.3、megaminx-image 1.2.0、sr-visualizer 1.0.13。新しい依存は無い(research.md の 1)

**Storage**:N/A(静的な文とデータの定義のみ。[data-model.md](./data-model.md))

**Testing**:
- 自動テストは作らない(Spec で必須としていない)。
- 品質ゲート:Lint、型チェック、`nuxt generate`、`pnpm verify`(`verify-output.mjs` と新しい `verify-i18n.mjs`)。
- 確認:切り替え・ハッシュ・リンクの動き、狭い画面のヘッダー、日本語のページのパリティ([quickstart.md](./quickstart.md))。

**Target Platform**:静的サイト。モダンなブラウザー(モバイルとデスクトップ)。配信は GitHub Pages

**Project Type**:静的 Web サイト(フロントエンドのみ)

**Performance Goals**:ページの数が 2 倍(46 ページ)になるだけで、1 ページの大きさは今と同じ程度。生成の時間の増加を実装の後に記録する

- 実装の後の記録(2026-11-29):生成した `index.html` は 46 ページ(日本語 23、英語 23)。手元の `pnpm generate` は約 4 秒(スキルの zip の組み立てを含む)

**Constraints**:
- SSG のみ(原則 I)。英語のページも静的生成した HTML に本文を含める。
- 日本語のページの URL と本文(`.content.m-3` の中)は変えない(原則 II、FR-001、SC-003)。
- `legacy/` は変更しない(原則 VI)。
- スキル(megaminx-pll-qa)と、その元の日本語のデータは変えない(FR-017)。

**Scale/Scope**:日本語 23 ページ + 英語 23 ページ。新しいファイル:仕組み 2〜3(言語の判定・UI の辞書・切り替えの部品)、Megaminx PLL の英語のデータ 2、検証のスクリプト 1。変更:23 ページ、ヘッダー・フッター・メニューのデータ、本文を持つデータのファイル(`app/data/cube/*` など)、`nuxt.config.ts`、`scripts/pages.mjs`、`package.json`(`verify` のスクリプト)。

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| 原則 | 判定 | 根拠 |
|------|------|------|
| I. 最新の安定版 Nuxt、TypeScript、静的生成のみ | ⚠ 逸脱(001 から継続) | 英語のページも静的生成する。サーバーは使わない。TypeScript を 5.9 に固定している点は、001 の Complexity Tracking を引き継ぐ(新しい逸脱ではない) |
| II. URL の互換性 | ✅ 合格 | 日本語のページの URL は変えない。`/en` 付きの URL を足すだけで、既存の URL を消さない・移さない |
| III. Web サイトに広告を含めない | ✅ 合格 | 広告に関わる変更は無い。`verify-output.mjs` の広告の検査は、英語のページにもそのまま効く |
| IV. 機能パリティを最優先 | ✅ 合格 | 001〜006 を公開した後の、別の Spec としての機能の追加である。日本語のページの本文は変えず、ヘッダーと `<head>` への追加は spec.md の「現行の内容から変更した箇所」に記録した。パリティの確認は本文の領域(`.content.m-3`)だけを比べるため、ヘッダーの切り替えは結果に影響しない(research.md の 10) |
| V. CI による品質ゲート | ✅ 合格 | `ci.yml` の `pnpm verify` に、新しい検証が加わる。依存は変えない |
| VI. `legacy/` は読み取り専用 | ✅ 合格 | `legacy/` には触れない |
| VII. 本番デプロイは `main` からのみ | ✅ 合格 | ワークフローは変えない。全段階を終えてから `main` に入れる |
| VIII. 依存ライブラリは spike で検証 | ✅ 合格 | 新しい依存は無い。ルートの複製と prerender の組み合わせは、最初のタスクで小さく確かめる(research.md の 2) |
| Technology & Delivery Constraints:解法画像 | ✅ 合格 | 画像は両言語で同じファイルを使い、足さない・変えない |

**再確認(Phase 1 の後)**:データモデルと契約を決めた後も、上の判定は変わらない。新しい逸脱は無い。

## Project Structure

### Documentation (this feature)

```text
specs/007-site-i18n/
├── plan.md              # このファイル
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/
│   └── i18n.md          # URL・切り替え・ページの情報・検証の契約
├── checklists/
│   └── requirements.md
└── tasks.md             # /speckit-tasks で作る
```

### Source Code (repository root)

```text
nuxt.config.ts                     # pages:extend で全ルートを /en 付きで複製
app/
├── app.vue / layouts/default.vue  # <html lang> と hreflang の link を入れる
├── i18n/
│   ├── lang.ts                    # useLang()・localePath()・otherLangPath()(新規)
│   └── ui.ts                      # UI の文の辞書(新規)
├── components/
│   ├── AppHeader.vue              # 切り替えを置く。メニューの表示名とリンクを言語ごとに
│   ├── AppFooter.vue              # リンクを言語ごとに
│   ├── LangSwitch.vue             # 「EN / 日本語」の切り替え(新規)
│   ├── MegaminxPllCase.vue        # 「準備中」などを辞書から。英語の判断基準を受け取る
│   └── MegaminxPllBasicsBlock.vue # 同上
├── data/
│   ├── navigation.ts              # 表示名を { ja, en } に
│   ├── cube/*.ts                  # 本文の文に英語の値を足す
│   └── megaminx/
│       ├── *.ts                   # 同上(co・cp・eo・ep・pll-stages の文)
│       ├── pll-recognition.en.ts  # 英語の段階の説明・判断基準・図のラベル(新規)
│       └── pll-basics.en.ts       # 英語の基礎知識(新規)
└── pages/**/*.vue                 # 日本語のマークアップはそのまま、英語のマークアップを並べる
scripts/
├── pages.mjs                      # enPages(全ページの /en 版)と、訳の途中のページの一覧
├── verify-output.mjs              # 英語のページの存在も確かめる
└── verify-i18n.mjs                # 日本語の残り・リンク・Megaminx PLL の日英の対応(新規)
skills/megaminx-pll-qa/references/glossary-en.md  # 新しく訳した Megaminx PLL の用語を足す
```

**Structure Decision**:既存の Nuxt の構成のまま、言語の仕組みを `app/i18n/` にまとめる。ページの部品は日英で共通にし、ページを複製しない。

## Complexity Tracking

> 新しい逸脱は無い。TypeScript の版の固定は 001 から継続している。

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| (なし) | | |
