---

description: "サイトの日本語・英語の2言語化のタスク一覧"
---

# Tasks: サイトの日本語・英語の2言語化

**Input**: Design documents from `/specs/007-site-i18n/`

**Prerequisites**: plan.md(必須)、spec.md(ユーザーストーリー)、research.md、data-model.md、contracts/i18n.md、quickstart.md

**Tests**: Spec で自動テストを求めていないため、テストのタスクは作らない。品質ゲートは Lint、型チェック、`nuxt generate`、`pnpm verify`(`verify-output.mjs` と新しい `verify-i18n.mjs`)と、ブラウザーでの確認(quickstart.md)である。

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 並行して実行できる(別ファイルで、未完了のタスクに依存しない)
- **[Story]**: タスクが属するユーザーストーリー(US1〜US4)
- 説明には、正確なファイルパスを含める

## Path Conventions

- アプリは、リポジトリのルートの `app/`(Nuxt 4 の構成)。スクリプトは `scripts/`
- 日本語のマークアップ(各ページの `.content.m-3` に出る部分)は 1 文字も変えない。`<template v-if="lang === 'ja'">` で包むだけにする(research.md の 4)
- `app/data/megaminx/pll-recognition.ts`・`pll-basics.ts`(運営者が書く日本語のファイル)、`skills/megaminx-pll-qa/` のスクリプト、`scripts/build-pll-skill.mjs`、`scripts/verify-parity.mjs`、`legacy/` は変えない(glossary-en.md への訳語の追加を除く)
- 英語の文は Claude が下書きし、各段階の終わりに運営者が確認する。運営者の確認が済むまで、次の段階の英語の文に進まない
- 一度だけの確認のスクリプトは、リポジトリの外(scratchpad)で実行し、コミットしない

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: 英語のページのルートを作れることを確かめ、ページの一覧を用意する

- [ ] T001 ルートの複製を小さく確かめる(research.md の 2):`nuxt.config.ts` に `hooks: { 'pages:extend'(pages) { ... } }` を足し、全ページのルートを、パスの先頭に `/en` を付け(トップは `/en`)、`name` に `en-` を付けて複製する(`file` は同じ。子ルートがあれば同じ規則で複製する)。`pnpm generate` で `.output/public/en/index.html` と `.output/public/en/pll/pll/index.html` ができること、`pnpm dev` で `/en/pll/pll` が開けることを確かめる。できない場合は `modules/prerender-pages.ts` で `/en` 付きのパスも routes に足し、結果を research.md の 2 に追記する
- [ ] T002 `scripts/pages.mjs` に `export const enPages = [...migratedPages, ...newPages].map((p) => (p === '/' ? '/en' : `/en${p}`))` と、訳の途中のページの一覧 `export const pendingEnPages = [...enPages]`(段階の進み具合に合わせて減らす。`main` に入れる時点で空)を、コメントを付けて足す。`migratedPages` は変えない
- [ ] T003 `scripts/verify-output.mjs` で、`enPages` の各パスの `index.html` があることも確かめ、成功のメッセージに「英語の N ページ」を加える(contracts/i18n.md の「検証」)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: 言語の判定・パスの変換・UI の文の辞書。すべてのストーリーがこれを使う

**⚠️ CRITICAL**: このフェーズが終わるまで、ユーザーストーリーの作業を始めない

- [ ] T004 `app/i18n/lang.ts` を作る:`type Lang = 'ja' | 'en'`、`langOfPath(path)`(`/en` か `/en/` で始まれば `en`)、`jaPathOf(path)`(`/en` を外す。`/en` は `/`)、`localePath(path, lang)`(英語なら `/en` を付ける。`/` は `/en`。`https://` で始まる外部の URL と、拡張子のあるファイルのパスはそのまま)、`useLang()`(`useRoute().path` から求める `computed`)、`useLocalePath()`(今の言語で `localePath` を返す関数)、`otherLangPath(path)`(他方の言語のパス)を書く(data-model.md の「言語」「ページの対応」)
- [ ] T005 [P] `app/i18n/ui.ts` を作る:`const ui = { ja: {...}, en: {...} } satisfies Record<Lang, Record<UiKey, string>>` の形で、日英で同じキーを持つ辞書と、`useT()`(今の言語の文を引く関数)を書く。最初のキーは、ヘッダー・フッター・切り替え(`langSwitch` の aria-label など)で使うもの。日本語の値は今の画面の文と同じにする
- [ ] T006 `app/data/navigation.ts` の `NavItem`・`NavGroup` の `label` を `{ ja: string; en: string }` にし、日本語の表示名は今のまま、英語の表示名(Claude の下書き。`F2L手順` → `F2L Algorithms` など)を足す。リンク先と順序は変えない。`app/components/AppHeader.vue` は `useLang()` で表示名を選ぶようにだけ直す(リンクは US1 で直す)
- [ ] T007 `app/layouts/default.vue`(または `app/app.vue`)で `useHead` を使い、`htmlAttrs.lang` を `useLang()` の値にする。日本語のページの `<html lang="ja">` が今と変わらないことを、生成した HTML で確かめる

**Checkpoint**: 日英のルートと言語の判定ができ、日本語のページの見た目と本文は変わっていない

---

## Phase 3: User Story 1 - 言語を切り替えて、同じページの他方の言語を読む (Priority: P1) 🎯 MVP

**Goal**: どのページからも、ヘッダーの「EN / 日本語」で同じページの他方の言語へ移れる。英語のページのリンクは英語のページを指す

**Independent Test**: quickstart.md の 2(全 23 ページで切り替えて行き来できる、Megaminx PLL のタブが保たれる、英語のページのメニューとフッターのリンクが `/en`、幅 375px でヘッダーが 1 行)

- [ ] T008 [US1] `app/components/LangSwitch.vue` を作る:「EN」「日本語」の 2 つを並べたセグメント型(contracts/i18n.md の「切り替え」)。今の言語の方は選ばれた見た目で `aria-current="true"`、他方は `otherLangPath()` への `<a href>`。押したときは `event.preventDefault()` し、`otherLangPath(route.path) + location.hash` へ `navigateTo` で移る。色はサイトの色(`--color-bulma-*`)に合わせ、見た目は MegaminxImageEditor の `css/common.css` の `.nav-switches` を参考にする(`/Users/roudainet/GitHub/roudainet/MegaminxImageEditor` は読むだけ)
- [ ] T009 [US1] `app/components/AppHeader.vue` に `LangSwitch` を置く:広い画面はヘッダーの右(GitHub のアイコンの左)、狭い画面はメニューの中(GitHub のアイコンと同じ段)。ロゴ(`roudai.net`)とメニューの各項目のリンク先を `useLocalePath()` で今の言語にする(外部の URL はそのまま)
- [ ] T010 [P] [US1] `app/components/AppFooter.vue` のサイト内のリンクがあれば `useLocalePath()` で今の言語にする(今は GitHub への外部リンクだけなら、変えずに確認だけする)
- [ ] T011 [US1] `pnpm generate` と `pnpm preview` で quickstart.md の 2 の 1〜6 を確かめる。とくに、`/megaminx/megaminx-pll#F2-5` から切り替えて F2–5 のタブが開くこと、ハイドレーションの警告が出ないこと、幅 375px でヘッダーが崩れないこと

**Checkpoint**: 切り替えで日英の全ページを行き来できる(英語のページの本文は、まだ日本語)

---

## Phase 4: User Story 3 - 英語の文が足りない部分を、公開の前に見つける (Priority: P2)

**Goal**: 英語のページに残った日本語、日本語のページへのリンク、Megaminx PLL の日英の食い違いを、`pnpm verify` で見つける

**Independent Test**: quickstart.md の 4(わざと欠かすと、場所を示して失敗する)

**Note**: spec の「進め方」の段階 1(仕組み)に入るため、US2 の英語の文より先に作る

- [ ] T012 [US3] `scripts/verify-i18n.mjs` を作る(contracts/i18n.md の「検証」の 1・2・5):`enPages` の各 `index.html` から本文の文字(タグ・`<script>`・`<style>`・コメントを除く)と `alt`・`title`・`aria-label` の値を取り出し、`/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u` に当たる文字を、前後 20 文字と一緒に示す。ページごとの許可の一覧(`allowedJapanese: Record<パス, string[]>`。最初は空)に書いた文字列は除く。英語のページの `<a href>` のうち `/` で始まり拡張子の無いものが `/en` で始まらなければ示す。`pendingEnPages` に入っているページは、この 2 つの検査から外し、外したページの数を出力する
- [ ] T013 [US3] `scripts/verify-i18n.mjs` に、Megaminx PLL の日英の対応の検査を足す(data-model.md の「検証のルール」、contracts/i18n.md の 4):`app/data/megaminx/pll-recognition.ts` と `pll-recognition.en.ts`、`pll-basics.ts` と `pll-basics.en.ts` を import し(Node 24 の型の除去。`scripts/build-pll-skill.mjs` と同じ読み方)、段階の説明のキー、判断基準のケースと段落の数、判断の図の数とラベル、基礎知識の行・枠・段落・図の数を比べる。英語のファイルがまだ無い間は「未作成」と出して、この検査を飛ばす(T046 で必須にする)
- [ ] T014 [US3] `package.json` の `verify` を `node scripts/verify-output.mjs && node scripts/verify-i18n.mjs` にする。`pnpm generate && pnpm verify` が成功することを確かめる(この時点では全ページが `pendingEnPages`)

**Checkpoint**: 検証の仕組みができ、段階ごとに `pendingEnPages` から外したページを検査できる

---

## Phase 5: User Story 4 - 検索エンジンから、言語に合ったページにたどり着く (Priority: P2)

**Goal**: 全ページに `<html lang>` と `hreflang` の 3 つの `link` が入る

**Independent Test**: quickstart.md の 3 と、`verify-i18n.mjs` の 3 の検査

- [ ] T015 [US4] `app/layouts/default.vue`(T007 と同じ場所)の `useHead` に、`hreflang` の `ja`・`en`・`x-default` の `<link rel="alternate">` を足す(contracts/i18n.md の「ページの情報」。`https://roudai.net` + 日本語のパス、`https://roudai.net/en` + 日本語のパス。トップは `/` と `/en/`)
- [ ] T016 [US4] `scripts/verify-i18n.mjs` に、全ページ(日本語 23 + 英語 23)の `<html lang>` と `hreflang` の 3 つの `link` を確かめる検査を足す(contracts/i18n.md の 3)。`pnpm generate && pnpm verify` が成功することを確かめる

**Checkpoint**: 段階 1 の仕組みがそろった。ここで運営者に、切り替えと検証の動きを確認してもらう

---

## Phase 6: User Story 2 - 英語でサイトの全ページを読む (Priority: P1)

**Goal**: 英語の 23 ページの UI と本文を英語にする。spec の「進め方」の段階 1〜5 の順に進め、各段階の終わりに運営者が確認する

**Independent Test**: 段階ごとに、そのまとまりのページを `pendingEnPages` から外し、`pnpm generate && pnpm verify` が成功すること、英語のページを開いて日本語が残っていないこと、固有名詞が日本語のページと同じ表記であることを確かめる

**共通のやり方(各ページ)**:ページの `<template>` の中身を `<template v-if="lang === 'ja'">`(今のマークアップをそのまま)と `<template v-else>`(英語のマークアップ)に分け、`const lang = useLang()` を足す。英語のマークアップの中のサイト内リンクは `/en` 付きにする。文を持つデータのファイルは、同じファイルに英語の値を足す(research.md の 4)。ケース名・手順・人名・作品名・画像は訳さない(FR-009)。日本語の出典の題名など、日本語のまま残すものは `verify-i18n.mjs` の `allowedJapanese` に書く

### 段階 1:共通部分とトップ

- [ ] T017 [US2] `app/pages/index.vue` の本文に英語のマークアップを足す。リンクは `/en` 付き
- [ ] T018 [US2] `app/i18n/ui.ts` に、ページをまたいで使う UI の文(`comingSoon`:準備中 / Coming soon、`basics`:基礎知識 / Basics など)を足す。使う部品の置き換えは各段階で行う
- [ ] T019 [US2] `scripts/pages.mjs` の `pendingEnPages` から `/en` を外し、`pnpm generate && pnpm verify` を通す。**運営者の確認**:トップの英語のページ、ヘッダーのメニューの英語の表示名

### 段階 2:3x3 系の解法のページ(13 ページ)

- [ ] T020 [P] [US2] `app/pages/pll/pll-view.vue`・`app/data/cube/pll-view.ts` に英語を足す
- [ ] T021 [P] [US2] `app/pages/pll/pll-chances.vue`・`app/data/cube/pll-chances.ts` に英語を足す
- [ ] T022 [P] [US2] `app/pages/pll/pll.vue`・`app/data/cube/pll.ts`(`pllName` など)に英語を足す
- [ ] T023 [P] [US2] `app/pages/pll/two-sided-pll.vue`・`app/data/cube/two-sided-pll.ts` に英語を足す
- [ ] T024 [P] [US2] `app/pages/oll/oll.vue`・`app/data/cube/oll.ts` に英語を足す
- [ ] T025 [P] [US2] `app/pages/oll/coll.vue`・`app/data/cube/coll.ts` に英語を足す
- [ ] T026 [P] [US2] `app/pages/f2l/f2l.vue`・`app/data/cube/f2l.ts` に英語を足す
- [ ] T027 [P] [US2] `app/pages/f2l/f2l-advanced.vue`・`app/data/cube/f2l-advanced.ts` に英語を足す
- [ ] T028 [P] [US2] `app/pages/f2l/winter-variation.vue`・`app/data/cube/winter-variation.ts` に英語を足す
- [ ] T029 [P] [US2] `app/pages/bld/bld-introduction.vue` に英語を足す
- [ ] T030 [P] [US2] `app/pages/bld/bld-method.vue` に英語を足す
- [ ] T031 [P] [US2] `app/pages/bld/old-pochmann-corner.vue`・`app/data/cube/old-pochmann-corner.ts` に英語を足す
- [ ] T032 [P] [US2] `app/pages/fmc/intro-fmc.vue` に英語を足す
- [ ] T033 [US2] 段階 2 の 13 ページを `pendingEnPages` から外し、`pnpm generate && pnpm verify` を通す。**運営者の確認**:13 ページの英語

### 段階 3:Megaminx・Clock のページ(5 ページ)

- [ ] T034 [P] [US2] `app/pages/megaminx/megaminx-eo.vue`・`megaminx-co.vue`・`megaminx-ep.vue`・`megaminx-cp.vue` と `app/data/megaminx/{eo,co,ep,cp}.ts` の文に英語を足す
- [ ] T035 [P] [US2] `app/pages/clock/clock-no-flip.vue` に英語を足す
- [ ] T036 [US2] 段階 3 の 5 ページを `pendingEnPages` から外し、`pnpm generate && pnpm verify` を通す。**運営者の確認**:5 ページの英語

### 段階 4:その他のページ(3 ページ)

- [ ] T037 [P] [US2] `app/pages/other/3x3x3-method.vue` に英語を足す
- [ ] T038 [P] [US2] `app/pages/other/for-non-cubers.vue` に英語を足す
- [ ] T039 [P] [US2] `app/pages/other/advent-calendar2014.vue` に英語を足す(記事の題名など、日本語のまま残すものは `allowedJapanese` に書く)
- [ ] T040 [US2] 段階 4 の 3 ページを `pendingEnPages` から外し、`pnpm generate && pnpm verify` を通す。**運営者の確認**:3 ページの英語

### 段階 5:Megaminx PLL

- [ ] T041 [US2] `app/data/megaminx/pll-basics.en.ts` を作る:`pll-basics.ts` と同じ行・枠・段落・図の数で、見出し・段落・図のラベルの英語(data-model.md)。訳語は `skills/megaminx-pll-qa/references/glossary-en.md` に合わせ、「縦」「横」は直訳せずに位置で言い直す
- [ ] T042 [US2] `app/data/megaminx/pll-recognition.en.ts` を作る:`pllStageNotesEn`(27 段階)、`pllRecognitionEn`(151 ケース。各ケースの段落の数は日本語と同じ)、`pllMarkLabelsEn`(各ケースの判断の図のラベル。数は日本語と同じ)。位置・向きの主張は日本語の文のとおりに訳し、言い換えない。表に無い訳語を使ったら `glossary-en.md` に足す
- [ ] T043 [US2] `app/pages/megaminx/megaminx-pll.vue`・`app/components/MegaminxPllCase.vue`・`app/components/MegaminxPllBasicsBlock.vue` を、言語に合わせて日本語または英語のデータ(段階の説明・判断基準・図のラベル・基礎知識)と UI の文(「基礎知識」のタブ、「準備中」、スキルの配布の案内)を使うようにする。日本語のページの出力は変えない。スキルの zip へのリンクは日英で同じ
- [ ] T044 [US2] `/en/megaminx/megaminx-pll` を `pendingEnPages` から外し、`pnpm generate && pnpm verify` を通す(Megaminx PLL の日英の対応の検査を含む)。**運営者の確認**:基礎知識、段階の説明、判断基準、図のラベル、スキルの案内の英語

**Checkpoint**: 英語の 23 ページがすべて英語になり、`pendingEnPages` が空

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: `main` に入れる前の確認と、記録

- [ ] T045 `scripts/pages.mjs` の `pendingEnPages` が空であることを確かめ、`scripts/verify-i18n.mjs` で、`pendingEnPages` が空でないときに失敗するようにする(research.md の 9)
- [ ] T046 `scripts/verify-i18n.mjs` の Megaminx PLL の検査で、英語のファイルが無いときも失敗するようにする(T013 の「未作成」の扱いをやめる)
- [ ] T047 quickstart.md の 1〜4 と 6 をすべて実行する:Lint、型チェック、生成、`pnpm verify`、切り替え・リンク・ページの情報の確認、わざと欠かしたときの失敗の確認(確かめたら戻す)
- [ ] T048 `pnpm verify:parity` を実行し、結果が 006 の公開後と同じ(日本語のページの本文が変わっていない)ことを確かめる。違いがあれば原因を直す
- [ ] T049 [P] 生成の時間とページ数(46)を、plan.md の Performance Goals の下に「実装の後の記録」として書く。spec.md の Status を Implemented にする
- [ ] T050 運営者の指示で、`007-site-i18n` を `main` に入れる(コミット・push は運営者の指示があるときだけ)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**:依存なし。T001 の確認が通らなければ、research.md の 2 の代わりの方法に切り替えてから先へ進む
- **Foundational (Phase 2)**:Phase 1 の後。すべてのストーリーの前提
- **US1 (Phase 3)**:Phase 2 の後
- **US3 (Phase 4)**:Phase 2 の後。US1 と並行できるが、検証の確認は US1 の後のほうが分かりやすい
- **US4 (Phase 5)**:T007(レイアウトの `useHead`)の後
- **US2 (Phase 6)**:US1・US3・US4 の後(spec の「進め方」の段階 1 = 仕組み、が先)。段階 1〜5 はこの順に、運営者の確認を挟んで進める
- **Polish (Phase 7)**:US2 の段階 5 の後

### User Story Dependencies

- US1:Foundational のみ
- US3:Foundational のみ(Megaminx PLL の検査は、US2 の T041・T042 で英語のファイルができてから効く)
- US4:Foundational のみ
- US2:US1(英語のページへの入口)、US3(段階ごとの検証)、US4(段階 1 の仕組み)

### Within Each Story

- US2 の各段階:ページごとのタスク([P])→ `pendingEnPages` から外して検証 → 運営者の確認 → 次の段階

### Parallel Opportunities

- T005 は T004 と並行できる
- T010 は T008・T009 と並行できる
- US1・US3・US4 は、Phase 2 の後に並行できる
- US2 の段階 2〜4 の各ページのタスク(T020〜T032、T034〜T035、T037〜T039)は、別ファイルなので並行できる

---

## Parallel Example: User Story 2(段階 2)

```text
Task: "app/pages/pll/pll-view.vue・app/data/cube/pll-view.ts に英語を足す"
Task: "app/pages/oll/oll.vue・app/data/cube/oll.ts に英語を足す"
Task: "app/pages/bld/bld-method.vue に英語を足す"
```

---

## Implementation Strategy

### MVP First(US1 まで)

1. Phase 1・2 を終え、英語のページのルートと言語の判定を作る
2. Phase 3(US1)で切り替えを作る
3. **止めて確認**:全ページで日英を行き来でき、日本語のページが変わっていない

### Incremental Delivery

1. 段階 1:仕組み(US1・US3・US4)+ 共通部分とトップ → 運営者の確認
2. 段階 2:3x3 系 13 ページ → 確認
3. 段階 3:Megaminx・Clock 5 ページ → 確認
4. 段階 4:その他 3 ページ → 確認
5. 段階 5:Megaminx PLL → 確認
6. Polish → 運営者の指示で `main` へ

全段階を `007-site-i18n` ブランチで進め、公開は最後にまとめて行う(research.md の 9)。

---

## Notes

- 日本語のマークアップを `<template v-if>` で包むときに、中身を整形し直さない(Prettier の整形で行が動くのは構わないが、文字・属性・順序は変えない)
- Megaminx PLL の英語の文は、日本語の主張(位置・向き・色)をそのまま訳す。言い換えや補足を足すときは、運営者に確認する
- 運営者が日本語の判断基準を直したら、同じコミットで英語も直す(`verify-i18n.mjs` が段落の数の食い違いを見つける)
