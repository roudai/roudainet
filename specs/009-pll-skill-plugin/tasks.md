---

description: "009 のタスク:Megaminx PLL のスキルを、Claude Code のプラグインのマーケットプレイスでも配る"
---

# Tasks: Megaminx PLL のスキルを、Claude Code のプラグインのマーケットプレイスでも配る

**Input**: Design documents from `/specs/009-pll-skill-plugin/`

**Prerequisites**: plan.md、spec.md、research.md、data-model.md、contracts/skill-dist.md、quickstart.md

**Tests**: 自動テストは作らない(Spec で求めていない)。`build-pll-plugin.mjs` の中の検査(元と同じか、版の表示があるか)と `claude plugin validate` を、テストの代わりにする。

**Organization**: タスクはユーザーストーリーごとにまとめる。スキルの組み立て(`scripts/build-pll-skill.mjs`)と zip の配布は変えない。配布物は、新しい `scripts/build-pll-plugin.mjs` が、組み立てたスキル(`.skill-build/megaminx-pll-qa`)から作る。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 並行して進められる(別のファイルで、終わっていないタスクに依存しない)
- **[Story]**: どのユーザーストーリーのタスクか(US1〜US3)

---

## Phase 1: Setup

**Purpose**: 比べる元を用意する

- [X] T001 `node scripts/build-pll-skill.mjs` を実行し、`.skill-build/megaminx-pll-qa` と `.skill-build/megaminx-pll-qa.zip` が今までどおりできることを確かめる(後の作業で zip が変わっていないことを比べる元にする。zip の中身の一覧を `unzip -l` でスクラッチパッドに取っておく)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: 配布物を作るスクリプト。US1・US2 の両方が使う

- [X] T002 `scripts/build-pll-plugin.mjs` を新しく作る([contracts/skill-dist.md](./contracts/skill-dist.md)、[data-model.md](./data-model.md)、research.md の 6):
  - 引数:1 つめはスキルのフォルダ(既定は `.skill-build/megaminx-pll-qa`)。`--out` は出力先(既定は `.skill-build/skill-dist`)。パスはリポジトリのルートから解決する(`build-pll-skill.mjs` と同じ書き方)
  - 出力先を消してから作り直す
  - 書き出すもの:`.claude-plugin/marketplace.json`(name `roudai`、owner `{ name: 'roudai', url: 'https://roudai.net' }`、description、plugins は `megaminx-pll` 1 つで source `./plugins/megaminx-pll`)、`plugins/megaminx-pll/.claude-plugin/plugin.json`(name、description、author、homepage `https://roudai.net/megaminx/megaminx-pll`、repository `https://github.com/roudai/roudainet`)。`version` と `license` は書かない
  - スキルを `plugins/megaminx-pll/skills/megaminx-pll-qa/` に写す(`.DS_Store` は除く。zip の `-x '*.DS_Store'` と合わせる)
  - ルートの `README.md`(日本語と英語):このブランチは `main` へのデプロイが自動で作るもので手で直さないこと、入れ方の 2 つのコマンド、更新のしかた(`/plugin marketplace update roudai`、`/plugin update megaminx-pll@roudai`、自動更新のオンのしかた)、記事の URL(日本語・英語)、元のリポジトリ
  - 止まる条件(終了コード 1、理由を出す):スキルのフォルダか `SKILL.md` が無い。frontmatter の `name` が `megaminx-pll-qa` でない。「このスキルの版は」の表示が無い(手で書いた元を渡したとき)。写したあとで、元とファイルの一覧か中身が違う(比べるときも `.DS_Store` は除く)
  - 標準出力:出力先のパスと、SKILL.md の版の表示(例:`2026-12-02 (f6c4b50)`)。ワークフローがコミットのメッセージに使えるよう、最後の行を `release: <版>` にする
  - ファイルの頭に、`build-pll-skill.mjs` と同じ書き方で、使い方と役割のコメントを書く
- [X] T003 `.gitignore` に `.skill-build` がすでにあり、`.skill-build/skill-dist` も無視されることを `git check-ignore` で確かめる(要らなければ変えない)

**Checkpoint**:`node scripts/build-pll-plugin.mjs` で配布物ができる

---

## Phase 3: User Story 1 - Claude Code を使う人が、コマンド 2 つでスキルを入れられる (Priority: P1) 🎯 MVP

**Goal**:配布物がプラグインの形として正しく、入れると zip と同じスキルが使える

**Independent Test**:quickstart.md の 1〜3。手元で検証が通り、別の設定フォルダで入れたスキルが元と同じ

- [X] T004 [US1] quickstart.md の 1 を動かす:`node scripts/build-pll-plugin.mjs` のあと `claude plugin validate .skill-build/skill-dist` が終了コード 0(警告は version の 1 件だけ)、`claude plugin validate .skill-build/skill-dist/plugins/megaminx-pll` も 0、`diff -r` で元と同じ
- [X] T005 [US1] quickstart.md の 2 を動かす:スクラッチパッドの空の `CLAUDE_CONFIG_DIR` で `claude plugin marketplace add <配布物>` と `claude plugin install megaminx-pll@roudai` が成功し、`claude plugin list` に `megaminx-pll@roudai` が enabled で出る。入ったスキルが元と `diff -r` で同じ。自分の設定(`~/.claude`)を変えていないこと
- [X] T006 [US1] quickstart.md の 3 を動かす:`node scripts/build-pll-plugin.mjs skills/megaminx-pll-qa`(手で書いた元)が、版の表示が無い理由で終了コード 1 になる。存在しないフォルダを渡しても 1 になる
- [X] T007 [US1] `.github/workflows/ci.yml` の `check` ジョブで、「静的サイトを生成」のあとに、配布物を作って検証するステップを足す(FR-012。push はしない):`node scripts/build-pll-plugin.mjs` と `npx -y @anthropic-ai/claude-code@2.1.336 plugin validate .skill-build/skill-dist`。版を固定する理由(検証の決まりが急に変わって配布が止まらないように)をコメントに書く

**Checkpoint**:手元と CI で、配布物が作れて検証が通る

---

## Phase 4: User Story 2 - 記事を直すと、プラグインのスキルも自動で新しくなる (Priority: P1)

**Goal**:`main` への push で、`skill-dist` ブランチが中身の変わったときだけ新しくなる。Pages の公開は止めない

**Independent Test**:quickstart.md の 4 の 1・2・4・5(`main` に push したあと)

- [X] T008 [US2] `.github/workflows/deploy.yml` の `build` ジョブの最後に、`actions/upload-artifact` のそのときの最新の主な版(実装時は v7。download-artifact は v8)で `.skill-build/megaminx-pll-qa` を artifact `megaminx-pll-qa` として上げるステップを足す。`include-hidden-files` は要らない(隠しファイルを入れない)。保存期間は短く(1 日)
- [X] T009 [US2] `.github/workflows/deploy.yml` に `skill-dist` ジョブを足す(research.md の 4・5、contracts/skill-dist.md):
  - `needs: build`、`runs-on: ubuntu-latest`、`permissions: contents: write` だけ、`timeout-minutes: 10`
  - 手順:`actions/checkout`(既定の深さ。同じコミット)→ `actions/setup-node`(`node-version-file: .nvmrc`。pnpm の install は要らない)→ `actions/download-artifact` で `.skill-build/megaminx-pll-qa` に下ろす → `node scripts/build-pll-plugin.mjs`(出力の `release:` の行を step の output に取る)→ `npx -y @anthropic-ai/claude-code@2.1.336 plugin validate .skill-build/skill-dist`
  - push の手順(bash、`set -euo pipefail`):`git fetch origin skill-dist` が成功すれば `git worktree add <作業フォルダ> origin/skill-dist` の detached で、失敗すれば `git worktree add --orphan -b skill-dist <作業フォルダ>`。作業フォルダの `.git` 以外を消して配布物を写し、`git add -A`。`git diff --cached --quiet` なら「変更なし」と出して終わる。差分があれば `github-actions[bot]`(`41898783+github-actions[bot]@users.noreply.github.com`)でコミット(メッセージは `megaminx-pll-qa <版> (main <GITHUB_SHA の短いもの>)`)し、`git push origin HEAD:refs/heads/skill-dist`
  - push 先は `skill-dist` に固定し、変数から組み立てない。`deploy` ジョブの `needs` は `build` のままにする(FR-009)
  - ワークフローの頭のコメントに、`skill-dist` ジョブだけが書き込みの権限を持つ理由と、失敗しても Pages を止めないことを書き足す
- [X] T010 [US2] actionlint で `deploy.yml` と `ci.yml` を確かめる(手元に actionlint があれば動かす。無ければ `docker run --rm -v "$PWD":/repo -w /repo rhysd/actionlint:1.7.12 -color`。どちらも無ければ、CI の actionlint ジョブで確かめると記録する)。実装時:手元に actionlint が無く Docker も止まっていたので、YAML として読めることだけを確かめ、actionlint は CI のジョブで確かめる(T018)
- [X] T011 [US2] 手元で、T009 の push の手順と同じ流れ(新しいブランチを作る場合と、差分が無い場合)を、スクラッチパッドに作った使い捨ての git リポジトリで試す。差分が無いと 2 回目はコミットしないことを確かめる

**Checkpoint**:ワークフローが書けて、push の流れを手元で確かめた

---

## Phase 5: User Story 3 - 記事のページと README で、入れ方が分かる (Priority: P2)

**Goal**:使う人と運営者が、入れ方と仕組みを知れる

**Independent Test**:quickstart.md の 4 の 6。日本語と英語のページで、zip の案内の近くに 2 つのコマンドがある

- [X] T012 [P] [US3] `app/pages/megaminx/megaminx-pll.vue` の、見出しの下のスキルの案内(英語と日本語の `<p>`)のあとに、Claude Code 向けの段落を英語と日本語で足す(`v-if="en"` / `v-else` の今の書き方に合わせる)。内容:Claude Code では次の 2 つのコマンドでも入れられる、`<code>/plugin marketplace add roudai/roudainet#skill-dist</code>` と `<code>/plugin install megaminx-pll@roudai</code>`、記事を直すとこちらも新しくなり `/plugin marketplace update roudai` で更新できる。コメントで、`skill-dist` は deploy.yml が作ることを書く。案内の文は短くし、日本語の文体は今の段落(です・ます)に合わせる
- [X] T013 [P] [US3] `skills/README.md` の「配布(サイト)」の節を「配布」にし、zip(Claude アプリ向け)とプラグイン(Claude Code 向け)の 2 つを書く:配布用のブランチ `skill-dist` を deploy.yml の `skill-dist` ジョブが作ること、中身が変わったときだけコミットすること、手元での確かめ方(`node scripts/build-pll-plugin.mjs` と `claude plugin validate .skill-build/skill-dist`)、使う人の入れ方と更新のしかた、`skill-dist` を手で直さないこと
- [X] T014 [US3] `pnpm dev` か `pnpm generate` の出力で、日本語(`/megaminx/megaminx-pll`)と英語(`/en/megaminx/megaminx-pll`)のページに段落が出て、コマンドがそのままコピーできる(余計な空白や改行が入らない)ことを確かめる

**Checkpoint**:案内ができた

---

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T015 品質ゲートを通す:`pnpm lint`、`pnpm typecheck`、`pnpm generate`、`pnpm verify`
- [X] T016 T001 で取っておいた zip の中身の一覧と、今の `.skill-build/megaminx-pll-qa.zip` の一覧が同じであることを確かめる(FR-013)。`main` に生成物が入っていないこと(`git status` に `.skill-build` が出ない)を確かめる(SC-006)
- [X] T017 spec.md の Status を `Implemented` にし、plan.md の Performance Goals に、手元で計った `build-pll-plugin.mjs` の時間を書き足す
- [X] T018 運営者が `main` に push したあと(push は運営者の了承を得てから)、quickstart.md の 4 を確かめる:Actions の `deploy` と `skill-dist` が成功、`skill-dist` ブランチに配布物だけがある、別の設定フォルダで `roudai/roudainet#skill-dist` から入る、SKILL.md の版の表示がサイトの zip と同じ。CI(ci.yml)の配布物の検証が、ubuntu でログインなしに通ったこと、actionlint のジョブが通ったことも確かめる

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup(T001)→ Foundational(T002・T003)→ US1 → US2。US3 は Foundational の後ならいつでも
- Polish は US1〜US3 の後。T018 は `main` への push の後

### User Story Dependencies

- **US1**:T002 に依存
- **US2**:T002 に依存。CI での検証の書き方(T007)をそのまま使うので、US1 の後に進める
- **US3**:ほかのストーリーに依存しない(ページと README の文だけ)。ただし、ページに載せたコマンドが動くのは US2 の公開の後

### Parallel Opportunities

- T012 と T013 は別のファイルなので並行できる
- US3 は US1・US2 と並行できる

---

## Parallel Example: User Story 3

```text
Task: "T012 [US3] app/pages/megaminx/megaminx-pll.vue に Claude Code 向けの段落を足す"
Task: "T013 [US3] skills/README.md の配布の節を書き直す"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. T001〜T003
2. T004〜T007(手元と CI で、配布物が作れて検証が通る)
3. ここで止めても、手元で作った配布物を確かめられる。ただし使う人に届くのは US2 の後

### Incremental Delivery

1. US1 → US2 で、`main` に push すれば `skill-dist` ができる(この時点では案内が無いが、配布は始まる)
2. US3 で案内を足し、使う人に知らせる
3. 1 回の push にまとめてもよい(案内とブランチが同時に出る)

---

## Notes

- `main` への push は本番のデプロイを動かすので、運営者の了承を得てから行う
- `skill-dist` ブランチは deploy.yml だけが書く。手で直さない
- 各タスクかまとまりごとにコミットする(コミットのメッセージは日本語)
