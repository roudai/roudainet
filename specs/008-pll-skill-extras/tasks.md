---

description: "008 のタスク:Megaminx PLL のスキルに、英語の記事・色からの判定・間違えやすい組・逆手順・手数を足す"
---

# Tasks: Megaminx PLL のスキルに、英語の記事・色からの判定・間違えやすい組・逆手順・手数を足す

**Input**: Design documents from `/specs/008-pll-skill-extras/`

**Prerequisites**: plan.md、spec.md、research.md、data-model.md、contracts/identify.md、quickstart.md

**Tests**: 自動テストは作らない(Spec で求めていない)。組み立ての中の検査と、色からの判定の自己確認(3,775 通り)を、テストの代わりにする。

**Organization**: タスクはユーザーストーリーごとにまとめる。スキルの元は `skills/megaminx-pll-qa/`、組み立ては `scripts/build-pll-skill.mjs`。組み立ては、写した後のスキルの `scripts/lib.mjs` を import するので、`lib.mjs` の関数は組み立てとスキルのスクリプトの両方から使える。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 並行して進められる(別のファイルで、終わっていないタスクに依存しない)
- **[Story]**: どのユーザーストーリーのタスクか(US1〜US4)

---

## Phase 1: Setup

**Purpose**: 今の組み立ての結果を、比べる元として取っておく

- [X] T001 `node scripts/build-pll-skill.mjs` を実行し、今の `.skill-build/megaminx-pll-qa/references/article/` を一時フォルダ(スクラッチパッド)に写す。後で、日本語の既存の内容が消えていないかを比べる元にする

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: 状態の照合の土台と、組み立てを止める検査の仕組み。US2 と US4 の両方が使う

- [X] T002 `skills/megaminx-pll-qa/scripts/lib.mjs` に、状態の照合の土台を足す(research.md の 2):
  - `auf(n)`:U を n 回(0–4)にあたる記号(`''`・`U`・`U2`・`U2'`・`U'`)を返す
  - `stateColors(alg, a, b)`:「揃った状態 → U を b 回 → 手順の逆 → U を a 回」の 26 色(`stickerColors({ start, case })` で作る)
  - `faceKey(stickers15, sides5)`:15 枚の色を、側面の色から面の番号(0–4)に置き換えた文字列。側面の色に無い色があれば `null`
  - `patternKey(stickers15)`:15 枚の色を、出てきた順に a・b・c… と付け替えた文字列
  - `stateTable()`:151 ケース × a × b の状態から、`faceKey`(既定の配色の側面の色で)→ `[{ case, a, b }]` と、`patternKey` → `[{ case, a }]` の 2 つの対応表を作って返す(1 回だけ作り、使い回す)
- [X] T003 `scripts/build-pll-skill.mjs` に、組み立てを止める誤りを集める仕組みを足す。`errors` の配列に場所つきの文を入れ、最後(zip を作る前)に 1 件でもあれば、すべてを出して例外を投げる。今の `warnings`(注釈と特徴の食い違い)は注意のまま残す(research.md の 8)
- [X] T004 `scripts/build-pll-skill.mjs` の版の入力(`inputs`)に `scripts/pll-skill-confusable.mjs` を足し、空の配列を返す `scripts/pll-skill-confusable.mjs` を作る(中身は US3 で書く)

**Checkpoint**: 組み立てが今までどおり成功し、生成物が T001 と同じ

---

## Phase 3: User Story 1 - 英語の記事の文で答える (Priority: P1) 🎯 MVP

**Goal**: 英語の判断基準・段階の説明・図のラベル・基礎知識をスキルに入れ、英語の質問にはその文で答える

**Independent Test**: 組み立てた zip に 151 ケースと 27 段階の英語の文があり、英語で A2+ を聞くと英語の記事の文で答える(quickstart.md の 1・2・4)

- [X] T005 [US1] `scripts/build-pll-skill.mjs` で `pllStageNotesEn`・`pllMarkLabelsEn`・`pllRecognitionEn`(`app/data/megaminx/pll-recognition.en.ts`)と `pllBasicsIntroEn`・`pllBasicsEn`(`app/data/megaminx/pll-basics.en.ts`)を import し、英語の文の欠けを検査する(contracts/identify.md の「止まる条件」の 1。T003 の `errors` に入れる)
- [X] T006 [US1] `scripts/build-pll-skill.mjs` のケースの節に、`### 記事の判断基準` の後へ `### Recognition (English article)` と英語の段落を足し、`### 記事の判断の図` の各行に `English label: "..."` を足す。ケースのファイルの冒頭の出典の行に、英語の記事の URL(`https://roudai.net/en/megaminx/megaminx-pll#<タブ>`)を足す。`scripts/data/article.json` の判断の図に `labelEn` を入れる
- [X] T007 [US1] `scripts/build-pll-skill.mjs` の `stages.md` の生成に `## Stage notes (English article)` の節を足す(段階の説明の前置き `stageNotePrefix` の英語版も添える:「(The orientation is only a convention that makes recognition easier; it is not required.)」など。運営者の確認を受ける)
- [X] T008 [US1] `scripts/build-pll-skill.mjs` に `references/article/basics.en.md` の生成を足す(日本語の `basics.md` と同じ構成。出典は英語の記事の `#basics`)
- [X] T009 [P] [US1] `skills/megaminx-pll-qa/scripts/figure.mjs` に `--lang en` を足す。`--mark` と一緒のとき、案内の行に `labelEn` を出す(使い方の行も直す)
- [X] T010 [US1] `skills/megaminx-pll-qa/SKILL.md` の英語の答え方を改める(FR-002〜FR-004):
  - 「答え方」の 0:英語で聞かれたら、ケースの節の `Recognition (English article)`、`stages.md` の `Stage notes (English article)`、`basics.en.md` の文に基づいて答える。日本語の記事の文を訳さない。英語の記事の文に無いこと(計算の結果など)だけを `glossary-en.md` の訳語で言う
  - 英語の答えの図は `figure.mjs --mark i --lang en` のラベルを使う
  - 出典を聞かれたら、英語の答えでは `https://roudai.net/en/megaminx/megaminx-pll`、日本語の答えでは今の URL
  - 「どこを読むか」の表に、英語の文の場所を足す。`description` の英語の部分は変えない
- [X] T011 [US1] 組み立てを実行し、T001 と比べて日本語の既存の内容が消えていないこと、英語の文が入ったことを確かめる。英語の段落を 1 つ消して止まることを確かめ、戻す(quickstart.md の 2)

**Checkpoint**: US1 だけで配布できる(英語の質問に英語の記事の文で答える)

---

## Phase 4: User Story 2 - 色からケースを当てる (Priority: P1)

**Goal**: 手元の 15 枚の色(と側面の色)から、ケース名・回し始める前の U・向き・回し終わった後の U を返す

**Independent Test**: 3,775 通りの自己確認が通り、quickstart.md の 3 の各コマンドが契約どおりに答える

- [X] T012 [US2] `skills/megaminx-pll-qa/scripts/lib.mjs` に `identify({ stickers, sides })` を足す(data-model.md の判定)。`stateTable()` で照合し、`preAuf` は `auf((5 - a) % 5)`、`postAuf` は `auf((5 - b) % 5)`、`rotate` は図の向き(`colorsOf(case, r)` の模様が今の模様と一致する r を、`patternKey` で求める)。揃っている状態(どのケースの状態でもなく、U だけずれている)は `solved` と要る U を返す。当てはまらないときは原因(側面の色に無い色、色の数・枚数の誤り、一致なし)を返す
- [X] T013 [US2] `skills/megaminx-pll-qa/scripts/identify.mjs` を作る(contracts/identify.md):`--seen`(手前の面から右隣へ、面の中は左から右)を番号 11–25 の順に並べ替える、`--stickers "11=…,…"`、`--sides`(手前の面から右隣へ。面 0–4 の順に並べ替える)、`--json`。人が読む出力は、受け取った並びの読み方、ケース、回し始める前の U、今の見え方(`figure.mjs <ケース> --rotate r`)、回し終わった後の U。5 回対称は全組と「どれを選んでも同じ」。使い方の誤りは終了コード 1
- [X] T014 [US2] `scripts/build-pll-skill.mjs` に、色からの判定の自己確認を足す(research.md の 9):3,775 通りの状態を、言葉で並べる形(`identify.mjs` と同じ並べ替えの関数を `lib.mjs` に置いて使う)・番号ごとの形・側面の色を省いた形で `identify` に渡し、元の (case, a, b) が結果に含まれるかを確かめる。外れは `errors` に入れる。件数を出す
- [X] T015 [P] [US2] `skills/megaminx-pll-qa/references/stickers.md` に「色を並べる順番」の節を足す:手前の面から右隣の面へ(手前 → 右下 → 右上 → 左上 → 左下)、面の中は左から右、番号との対応(17–19、20–22、23–25、11–13、14–16)
- [X] T016 [US2] `skills/megaminx-pll-qa/SKILL.md` に、色からの判定の答え方を足す(FR-010):
  - 「どこを読むか」の表とスクリプトの表に `identify.mjs`
  - 使う人の言葉の色を `--seen` の順に並べ直して渡す。順番が分からないときは、stickers.md の順番を示して聞き直す
  - 答えには、ケース名、回し始める前の U、回し終わった後の U(側面の色があるとき)、そのケースの記事の判断基準と判断の図を添え、受け取った順番も一言添える。判定の結果を見分け方として説明しない
  - 当てはまらないときは推測で答えず、原因を伝えて聞き直す。コード実行がオフなら、判定できないことを一言断る
- [X] T017 [US2] quickstart.md の 3 を実行して確かめる(K2+ の rotate 2、側面の色なし、当てはまらない並び、5 回対称の H1+)。`identify.mjs` の 1 回の時間を測る

**Checkpoint**: US2 が単独で動く

---

## Phase 5: User Story 3 - 間違えやすい組 (Priority: P2)

**Goal**: 記事が比べている組だけを、記事の文(日本語・英語)と出典つきで表にする

**Independent Test**: `confusable.md` の各組に出典があり、文が記事と同じ。出典の番号を壊すと組み立てが止まる

- [X] T018 [US3] 候補の組(research.md の 7)について、出典の段落の番号を記事のデータで確かめ、組・出典の箇所・日本語の文・英語の文の表を運営者に見せて、入れる組を決めてもらう(FR-013)。**ここで止まって運営者の確認を受ける**
- [X] T019 [US3] 確認を受けた組を `scripts/pll-skill-confusable.mjs` に書く(data-model.md の形)
- [X] T020 [US3] `scripts/build-pll-skill.mjs` に、組の出典の検査(`errors`)と `references/article/confusable.md` の生成を足す。表の前に「記事が比べている組だけ。ここに無い組の見分け方を作らない」と書く
- [X] T021 [US3] `skills/megaminx-pll-qa/SKILL.md` の「どこを読むか」の表に「2 つのケースの見分け方 → `confusable.md`(無ければ、それぞれの判断基準)」を足し、表に無い組では決め手を作らないことを、今の答え方の 2 に添える(FR-014)。英語の答えでは表の英語の文を使う
- [X] T022 [US3] 組み立てを実行して `confusable.md` を確かめ、出典の番号を無い番号にして止まることを確かめて戻す

**Checkpoint**: US3 が単独で動く

---

## Phase 6: User Story 4 - 逆のケースと手数 (Priority: P3)

**Goal**: 151 ケースに逆のケースと手数を載せ、記事の「〇〇の逆手順」を毎回照合する

**Independent Test**: `summary.md` に 151 行があり、F2+ の逆手順の文を壊すと組み立てが止まる

- [X] T023 [US4] `skills/megaminx-pll-qa/scripts/lib.mjs` に `leadingAuf(alg)`(先頭の括弧の AUF。無ければ `''`)、`moveCount(alg)`(先頭の括弧の AUF と持ち替えを除いた回転記号の数。先頭以外に括弧があれば例外)、`inverseCase(name)`(揃った状態に手順を回した状態の `patternKey` を `stateTable()` で引く。1 つに決まらなければ例外)を足す
- [X] T024 [US4] `scripts/build-pll-skill.mjs` のケースの節に、手数・回し始める前の AUF・逆のケース(自分自身なら「自分自身」)の行を足し、`article.json` に `moves`・`preAuf`・`inverse` を入れる。`moveCount` の例外は `errors` に入れる
- [X] T025 [US4] `scripts/build-pll-skill.mjs` に、日本語の判断基準の `<ケース名>の逆手順` の照合を足す(research.md の 5。ケース名は `PLL_CASES` の名前と完全に一致するものだけ)。食い違いは、ケース・記事の文・計算の結果を `errors` に入れる。一致した件数を出す
- [X] T026 [US4] `scripts/build-pll-skill.mjs` に `references/article/summary.md` の生成を足す(data-model.md):手数の数え方、回し終わった後の AUF をケースごとに載せない理由と一般の決まり(research.md の 4。向きと回数の言い方は、`identify` の結果で確かめてから書く)、151 ケースの表(段階・ケース・手数・回し始める前の AUF・逆のケース)
- [X] T027 [US4] `skills/megaminx-pll-qa/SKILL.md` に、逆のケース・手数・回し終わった後の AUF の答え方を足す:「どこを読むか」の表に `summary.md`。回し終わった後の U を聞かれたら、ケースでは決まらないこと(図は AUF なしで揃う状態)と一般の決まりを説明し、色を伝えてもらえれば `identify.mjs` で答える。逆のケースは「記事の手順の逆手順で揃うケース」と説明する
- [X] T028 [US4] 組み立てを実行して `summary.md` を確かめ、F2+ の「F3+の逆手順」を「F4+の逆手順」に変えて止まることを確かめて戻す

**Checkpoint**: すべてのストーリーが動く

---

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T029 `skills/megaminx-pll-qa/SKILL.md` を通して読み、足した節の重なりと、英語・日本語の答え方の食い違いを直す。500 行を超えないこと
- [X] T030 `pnpm lint`、`pnpm typecheck`、`pnpm generate`、`pnpm verify` を実行し、すべて成功することと、`.output/public/megaminx/megaminx-pll-qa.zip` が新しい中身であることを確かめる。`pnpm generate` の時間の増加を plan.md の Performance Goals に記録する
- [ ] T031 quickstart.md の 4(Claude アプリでの答え)を運営者に確かめてもらう。zip の置き場所を伝える
- [X] T032 spec.md の Status を Implemented にし、実装で決めた細部(rotate と a の対応、後の AUF の一般の決まりの言い方)を research.md に追記する

---

## Dependencies & Execution Order

- Setup(T001)→ Foundational(T002〜T004)→ 各ストーリー
- US1(T005〜T011)は Foundational の T003 だけに依存する。US2・US4 は T002 に依存する
- US3 は T018 で運営者の確認を待つ。待つ間に US4 を進めてよい
- US4 の T023 の `inverseCase` は T002 の `stateTable()` を使う
- `scripts/build-pll-skill.mjs` と `SKILL.md` は多くのタスクが触るので、同じファイルのタスクは順に行う
- Polish は全ストーリーの後

### Parallel Opportunities

- T009(figure.mjs)は T005〜T008(build)と並行できる
- T015(stickers.md)は T012〜T014 と並行できる
- US3 の確認待ちの間に US4 を進める

## Implementation Strategy

1. MVP:Phase 1・2 → US1(英語の文)。ここで組み立てて、英語の答えを確かめられる
2. US2(色からの判定)→ US4(逆のケース・手数)→ US3(運営者の確認を経た組の表)
3. Polish で SKILL.md を整え、サイトの生成と検証を通す
4. コミット・`main` への反映は運営者の指示で行う
