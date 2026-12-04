# Implementation Plan: Megaminx PLL のスキルを、Claude Code のプラグインのマーケットプレイスでも配る

**Branch**: `009-pll-skill-plugin` | **Date**: 2026-12-04 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/009-pll-skill-plugin/spec.md`

## Summary

今のスキルの組み立て(`build-pll-skill.mjs`)と zip の配布はそのままにして、組み立てたスキルを Claude Code のプラグインの形に包み、配布用のブランチ `skill-dist` に自動で push する。

- **配布物を作る**:新しい `scripts/build-pll-plugin.mjs`。組み立てたスキル(`.skill-build/megaminx-pll-qa`)を写し、マーケットプレイス `roudai`・プラグイン `megaminx-pll` の定義と README を書き出す。写したスキルが元と同じことを確かめる([research.md](./research.md) の 1・6、[contracts/skill-dist.md](./contracts/skill-dist.md))。
- **検証**:版を固定した Claude Code の npm パッケージで `plugin validate` を動かす。version を書かない方針なので、`--strict` は付けない(research.md の 2・3)。
- **自動の更新**:deploy.yml に `skill-dist` ジョブを足す。`build` が上げたスキルの artifact から配布物を作り、検証して、差分があるときだけコミットして push する。Pages の公開とは別のジョブにして、失敗しても公開を止めない(research.md の 4・5)。
- **CI**:ci.yml では、配布物を作って検証するところまで(push しない)。
- **案内**:記事のページ(日本語・英語)の zip の案内のあとに、Claude Code 向けの 2 つのコマンドを足す。`skills/README.md` に配り方の仕組みを書く(research.md の 7)。

## Technical Context

**Language/Version**:Node 24(LTS)の ES モジュール(配布物を作るスクリプト)、GitHub Actions のワークフロー(YAML)、Vue の SFC(記事のページの案内)

**Primary Dependencies**:
- 新しい実行時の依存は無い。
- CI だけで、`@anthropic-ai/claude-code`(版を固定。spike は 2.1.336)を npx で使う。`package.json` には足さない。

**Storage**:N/A(配布用のブランチのファイル。[data-model.md](./data-model.md))

**Testing**:
- 自動テストは作らない(Spec で必須としていない)。
- `build-pll-plugin.mjs` の中の検査(元と同じか、版の表示があるか)と `plugin validate` を、テストの代わりにする。
- 品質ゲート:Lint、型チェック、`pnpm generate`、`pnpm verify`、ci.yml の配布物の検証。
- 確認:[quickstart.md](./quickstart.md)。

**Target Platform**:Claude Code のプラグイン(使う人の手元)、GitHub Actions(ubuntu-latest)、静的サイト

**Project Type**:静的 Web サイトの付属物(デプロイの時に作る配布物)

**Performance Goals**:`skill-dist` ジョブは数分以内(npx での Claude Code の取得を含む)。Pages の公開の時間は変えない(並行して動く)

- 実装の後の記録(2026-12-04):手元の `build-pll-plugin.mjs` は約 0.06 秒(スキルのファイル 62 個)

**Constraints**:
- `main` に生成物を入れない(FR-011)。
- zip の配布と中身を変えない(FR-013)。
- 書き込みの権限は `skill-dist` ジョブだけに付ける(FR-010)。
- `skill-dist` が失敗しても Pages を止めない(FR-009)。
- `legacy/` は変更しない(原則 VI)。

**Scale/Scope**:
- 新規:`scripts/build-pll-plugin.mjs`。
- 変更:`.github/workflows/deploy.yml`、`.github/workflows/ci.yml`、`app/pages/megaminx/megaminx-pll.vue`(案内の段落)、`skills/README.md`、`.gitignore`(要れば)。
- 新しいブランチ:`skill-dist`(初めてのデプロイで自動で作る)。

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| 原則 | 判定 | 根拠 |
|------|------|------|
| I. 最新の安定版 Nuxt、TypeScript、静的生成のみ | ⚠ 逸脱(001 から継続) | サイトの生成の仕組みは変えない。TypeScript の版の固定は 001 の Complexity Tracking を引き継ぐ |
| II. URL の互換性 | ✅ 合格 | サイトの URL を足さない・変えない。zip の URL も同じ |
| III. Web サイトに広告を含めない | ✅ 合格 | 関係しない。`pnpm verify` の検査も変えない |
| IV. 機能パリティを最優先 | ✅ 合格 | 公開済みの記事とスキルへの、別の Spec としての追加。ページの変更は、スキルの案内の段落を足すだけ |
| V. CI による品質ゲート | ✅ 合格 | ci.yml で配布物の検証までを動かす。パッケージマネージャーとロックファイルは増やさない(npx は CI の一時的な実行だけ) |
| VI. `legacy/` は読み取り専用 | ✅ 合格 | 触れない |
| VII. 本番デプロイは `main` からのみ | ✅ 合格 | `skill-dist` への push は、`main` への push で動く deploy.yml の中だけで行う。PR(ci.yml)では push しない。Pages へのデプロイは変えない |
| VIII. 依存ライブラリは spike で検証 | ✅ 合格 | CI で使う Claude Code の `plugin validate` は、spike で、空の設定と API キーなしで動くことを確かめた(research.md の 3)。インストールまでの流れも spike で確かめた(research.md の 1) |

**再確認(Phase 1 の後)**:データモデルと契約を決めた後も、上の判定は変わらない。新しい逸脱は無い。

## Project Structure

### Documentation (this feature)

```text
specs/009-pll-skill-plugin/
├── plan.md              # このファイル
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/
│   └── skill-dist.md    # 使う人のコマンド、build-pll-plugin.mjs、検証、ジョブの約束
├── checklists/
│   └── requirements.md
└── tasks.md             # /speckit-tasks で作る
```

### Source Code (repository root)

```text
scripts/
└── build-pll-plugin.mjs           # 新規。組み立てたスキルからプラグインの配布物を作り、元と同じか確かめる
.github/workflows/
├── deploy.yml                     # build でスキルの artifact を上げ、新しい skill-dist ジョブ(contents: write)で検証・push
└── ci.yml                         # pnpm generate のあとで、配布物を作って検証(push しない)
app/pages/megaminx/
└── megaminx-pll.vue               # スキルの案内のあとに、Claude Code 向けの段落(日本語・英語)
skills/
└── README.md                      # 配布の節に、プラグインでの配り方を足す
```

**Structure Decision**:スキルの組み立て(`build-pll-skill.mjs`)は変えず、その出力を包むスクリプトを別に足す。zip とプラグインは、同じ組み立ての出力から作る。

## 進め方

1. `build-pll-plugin.mjs` を書き、手元で検証とインストールを確かめる(quickstart の 1〜3)。
2. ci.yml に、配布物の作成と検証を足す。
3. deploy.yml に、artifact の受け渡しと `skill-dist` ジョブを足す。actionlint を通す。
4. 記事のページの案内と `skills/README.md`。
5. `main` に push したあと、quickstart の 4 を確かめる。

## Complexity Tracking

> 新しい逸脱は無い。TypeScript の版の固定は 001 から継続している。

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| (なし) | | |
