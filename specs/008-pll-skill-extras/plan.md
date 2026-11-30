# Implementation Plan: Megaminx PLL のスキルに、英語の記事・色からの判定・間違えやすい組・逆手順・手数を足す

**Branch**: `008-pll-skill-extras` | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/008-pll-skill-extras/spec.md`

## Summary

スキル(megaminx-pll-qa)の組み立て(`scripts/build-pll-skill.mjs`)を広げ、記事のデータから次を生成する。サイトのページは変えない。

- **英語の記事の文**:英語の判断基準・図のラベルはケースの節に、段階の説明は `stages.md` に、日本語と並べて入れる。基礎知識は `basics.en.md` に分ける。SKILL.md の英語の答え方を「英語の記事の文を使い、出典は `/en/megaminx/megaminx-pll`」に改める([research.md](./research.md) の 1)。
- **色からの判定**:新しい `scripts/identify.mjs`。151 ケース × 前の U 5 通り × 後の U 5 通りの状態を megaminx-image で作り、15 枚の色の並びを完全に一致するものだけで照合する。側面の色があれば、回し終わった後の U まで返す。側面の色が無くても、ケース名と向きは 1 つに決まることを確かめた(research.md の 2・3、[contracts/identify.md](./contracts/identify.md))。
- **間違えやすい組**:組と出典の箇所だけを手で書き(`scripts/pll-skill-confusable.mjs`)、文は記事から引いて `confusable.md` に書き出す。組は運営者の確認を経て決める(research.md の 7)。
- **逆のケースと手数**:ケースの節と、新しい一覧 `summary.md` に載せる。記事の「〇〇の逆手順」の文は、計算とすべて一致することを確かめた。組み立てで毎回照合する(research.md の 5・6)。
- **回し終わった後の AUF**:ケースごとには載せない(spec の Clarifications)。色からの判定で返し、一般の決まりを SKILL.md と `summary.md` に書く(research.md の 4)。
- **検査**:新しい検査(英語の欠け、逆手順の食い違い、組の出典、手数、判定の自己確認)は、組み立てを止める(research.md の 8・9)。

## Technical Context

**Language/Version**:Node 24(LTS)の ES モジュール(スキルのスクリプトと組み立て)。サイトの TypeScript は変えない

**Primary Dependencies**:megaminx-image 1.2.0(スキルに同梱済み)。新しい依存は無い

**Storage**:N/A(組み立ての出力のファイルのみ。[data-model.md](./data-model.md))

**Testing**:
- 自動テストは作らない(Spec で必須としていない)。
- 組み立ての中の検査(contracts/identify.md の「止まる条件」)と、判定の自己確認(3,775 通り)を、テストの代わりにする。
- 品質ゲート:Lint、型チェック、`pnpm generate`(組み立てを含む)、`pnpm verify`。
- 確認:[quickstart.md](./quickstart.md)。

**Target Platform**:Claude アプリのスキル(コード実行がオンなら Node でスクリプトを動かす。オフなら文書だけを読む)と、静的サイト(zip の配布)

**Project Type**:静的 Web サイトの付属物(ビルドの時に生成する配布物)

**Performance Goals**:`identify.mjs` は 1 回 1 秒程度で答える(3,775 通りの生成を含む)。`pnpm generate` の増加は数秒以内。実装の後に記録する

- 実装の後の記録(2026-11-30):`identify.mjs` は 1 回約 0.25 秒。組み立ての判定の自己確認(3,775 通り × 3 つの形と、揃うことの確かめ)は約 0.4 秒。手元の `pnpm generate` は約 4.4 秒(前は約 4 秒)

**Constraints**:
- 記事とその手順の計算の範囲を出ない(FR-018)。記事に無い見分け方を作らない(FR-012・FR-014)。
- サイトのページの本文・URL・データの形は変えない(FR-020)。
- コード実行がオフでも、逆のケース・手数・間違えやすい組・英語の文は文書で読める(FR-021)。
- `legacy/` は変更しない(原則 VI)。

**Scale/Scope**:変更:`scripts/build-pll-skill.mjs`、`skills/megaminx-pll-qa/SKILL.md`、`scripts/lib.mjs`、`scripts/figure.mjs`、`references/stickers.md`(並べ方の順番)。新規:`skills/megaminx-pll-qa/scripts/identify.mjs`、`scripts/pll-skill-confusable.mjs`。生成するもの:`summary.md`、`confusable.md`、`basics.en.md` と、既存の生成物への追記。

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| 原則 | 判定 | 根拠 |
|------|------|------|
| I. 最新の安定版 Nuxt、TypeScript、静的生成のみ | ⚠ 逸脱(001 から継続) | サイトの生成の仕組みは変えない。zip は今と同じく生成の時に作って置く。TypeScript の版の固定は 001 の Complexity Tracking を引き継ぐ |
| II. URL の互換性 | ✅ 合格 | URL を足さない・変えない。zip の URL(`/megaminx/megaminx-pll-qa.zip`)も同じ |
| III. Web サイトに広告を含めない | ✅ 合格 | 関係しない |
| IV. 機能パリティを最優先 | ✅ 合格 | 公開済みの記事とスキルへの、別の Spec としての機能の追加。ページの本文は変えない。007 の FR-017(スキルは変えない)は、この Spec で範囲を広げることを spec の位置付けに記録した |
| V. CI による品質ゲート | ✅ 合格 | `pnpm generate` が組み立てを含むので、新しい検査も CI で効く。依存は変えない |
| VI. `legacy/` は読み取り専用 | ✅ 合格 | 触れない |
| VII. 本番デプロイは `main` からのみ | ✅ 合格 | ワークフローは変えない |
| VIII. 依存ライブラリは spike で検証 | ✅ 合格 | 新しい依存は無い。判定と逆のケースの計算は、研究の段階で一度だけのスクリプトで確かめた(research.md の 2・5) |

**再確認(Phase 1 の後)**:データモデルと契約を決めた後も、上の判定は変わらない。新しい逸脱は無い。

## Project Structure

### Documentation (this feature)

```text
specs/008-pll-skill-extras/
├── plan.md              # このファイル
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/
│   └── identify.md      # 色からの判定のコマンドと、組み立てが止まる条件
├── checklists/
│   └── requirements.md
└── tasks.md             # /speckit-tasks で作る
```

### Source Code (repository root)

```text
scripts/
├── build-pll-skill.mjs            # 英語の文・逆のケース・手数・組の表・summary を生成。新しい検査と判定の自己確認。版の入力に組の表のファイルを足す
└── pll-skill-confusable.mjs       # 間違えやすい組と出典の箇所(新規。運営者が確認して決める)
skills/megaminx-pll-qa/
├── SKILL.md                       # 英語の答え方、どこを読むかの表、identify.mjs、逆のケース・手数・後の AUF の答え方
├── references/
│   └── stickers.md                # 色を並べる順番(手前の面から右隣へ、面の中は左から右)を足す
└── scripts/
    ├── lib.mjs                    # identify()、moveCount()、leadingAuf()、inverseCase() を足す
    ├── identify.mjs               # 色からケースを当てる(新規)
    └── figure.mjs                 # --lang en で、判断の図の英語のラベルを出す
app/data/megaminx/                 # 読むだけ(pll-recognition(.en).ts、pll-basics(.en).ts、pll-stages.ts)
```

**Structure Decision**:今の組み立ての仕組み(手で書いたスキルの元を写し、記事のデータから references を生成する)をそのまま広げる。計算は `lib.mjs` にまとめ、組み立てとスキルのスクリプトの両方から使う(組み立ては、写した後のスキルの `lib.mjs` を import している)。

## 進め方

1. 計算の土台(`lib.mjs` の関数、`identify.mjs`)と、組み立ての逆のケース・手数・summary・検査。
2. 英語の記事の文の生成と、SKILL.md の英語の答え方。
3. 間違えやすい組:候補の表(research.md の 7)を運営者に見せ、確認してから `pll-skill-confusable.mjs` を書く。
4. SKILL.md の残り(判定・逆のケース・手数・後の AUF の答え方)と、quickstart の確かめ。

## Complexity Tracking

> 新しい逸脱は無い。TypeScript の版の固定は 001 から継続している。

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| (なし) | | |
