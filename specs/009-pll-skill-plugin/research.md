# Research: Megaminx PLL のスキルを、Claude Code のプラグインのマーケットプレイスでも配る

調べた日:2026-12-04。手元の Claude Code は 2.1.336。

## 1. プラグインとマーケットプレイスの形

- **Decision**:配布用のブランチのルートに `.claude-plugin/marketplace.json` を置き、プラグインの `source` は同じブランチの相対パス `./plugins/megaminx-pll` にする。プラグインの定義は `plugins/megaminx-pll/.claude-plugin/plugin.json`、スキルは `plugins/megaminx-pll/skills/megaminx-pll-qa/`。
- **Rationale**:公式のドキュメント(code.claude.com の plugins/create-marketplace、marketplace-reference、manifest-reference)では、相対パスはマーケットプレイスのルートから解決し、`./` で始める決まり。同じリポジトリ(同じブランチ)にマーケットプレイスとプラグインを置ける。マーケットプレイスの必須項目は `name`・`owner.name`・`plugins`、プラグインの必須項目は `name` だけ。
- **Spike**:scratchpad に組み立てた形で `claude plugin validate` を通した(下の 3)。別の設定フォルダ(`CLAUDE_CONFIG_DIR`)で `plugin marketplace add <フォルダ>` と `plugin install megaminx-pll@roudai` を動かし、入ったスキルのファイルが組み立てたものと `diff -r` で同じであることを確かめた。スキルの呼び名は `megaminx-pll:megaminx-pll-qa`。
- **Alternatives considered**:プラグインをブランチのルートに置く(`source: "./"`)。ルートにマーケットプレイスとプラグインの定義が混ざり、ほかのプラグインを足しにくいので採らない。

## 2. 版(version)を書かない

- **Decision**:`plugin.json` にもマーケットプレイスの項目にも `version` を書かない(spec の FR-004)。
- **Rationale**:ドキュメントでは、`version` を書かないと、使う人の側は git のコミットで新しい版かどうかを判断する。配布用のブランチは中身が変わったときだけコミットする(5)ので、コミットが変わる ⇔ スキルが変わる、になる。`version` を書くと、組み立てのたびに値を作る仕組みが要り、上げ忘れると使う人が古いまま残る。
- **代償**:`claude plugin validate` が「No version specified」の警告を出す。`--strict` では失敗になるので、検証は `--strict` を付けずに動かし、警告は認める(3)。
- **Alternatives considered**:SKILL.md の版の表示(日付とハッシュ)から `version` を作る(例:`2026.12.2-f6c4b50`)。警告は消えるが、仕組みが増え、同じ情報を 2 か所に持つことになる。必要になったら後で足せる。

## 3. 検証の手段

- **Decision**:CI では、版を固定した Claude Code の npm パッケージを `npx -y @anthropic-ai/claude-code@<版> plugin validate <配布物のフォルダ>` で動かす。`--strict` は付けない。終了コードが 0 以外なら止める。加えて、組み立てのスクリプトが、配布物のスキルと zip の元(`.skill-build/megaminx-pll-qa`)が同じであることを自分で確かめる。
- **Rationale**:spike で、何も入っていない設定フォルダと `ANTHROPIC_API_KEY` なしで、npx の 2.1.336 が `plugin validate` を動かせた(終了コード 0、警告は version の 1 件だけ)。検証はファイルを読むだけで、ログインは要らない。版を固定すると、Claude Code の更新で急に検証が変わって配布が止まることを避けられる。
- **Alternatives considered**:
  - JSON の形を自前で確かめる:Claude Code 側の決まりが変わっても気づけない。運営者が決めた「`claude plugin validate` で検証する」にも合わない。
  - `--strict`:version の警告で必ず落ちる(2)。
  - `--profile directory`:公式のプラグインの一覧に出すときの検査で、README とアイコンを求める。一覧に出す予定はないので使わない。ただし README はルートに置く(FR-017)。

## 4. ワークフローの組み方

- **Decision**:deploy.yml に、`build` のあとで動く新しいジョブ `skill-dist` を足す。
  - `build` ジョブは、`pnpm generate` のあとで `.skill-build/megaminx-pll-qa` を artifact(`megaminx-pll-qa`)として上げる。権限は今の `contents: read` のまま。
  - `skill-dist` ジョブは `needs: build`、権限は `contents: write` だけ。`main` の同じコミットを取り、artifact を `.skill-build/megaminx-pll-qa` に下ろし、`node scripts/build-pll-plugin.mjs` で配布物を作り、検証して、配布用のブランチに push する。
  - `deploy` ジョブ(Pages)は今までどおり `needs: build` だけ。`skill-dist` の成否に左右されない(FR-009)。
- **Rationale**:
  - スキルを組み立て直さずに、zip にしたのと同じものを使える(FR-003)。
  - 書き込みの権限を 1 つのジョブだけに閉じ込められる(FR-010)。
  - ワークフローの全体に `concurrency: pages`(順番に処理)がすでにあるので、続けて push されても配布用のブランチへの push は重ならない。
- **権限の範囲について**:`GITHUB_TOKEN` の `contents: write` は、ブランチごとには絞れない。push 先は、ワークフローの中で `skill-dist` だけに固定して書く。`main` の保護は、運営者の方針(保護は要らない)に合わせて足さない。
- **Alternatives considered**:
  - `build` ジョブの中で push する:`build` に書き込みの権限が要り、push の失敗でサイトの公開が止まる。
  - `skill-dist` ジョブでスキルを組み立て直す:中身は同じになる(組み立てが決まった出力になることは spike で確かめた)が、時間がかかり、FR-003 の「組み立て直さない」に反する。

## 5. 配布用のブランチへの書き込み

- **Decision**:
  1. `git fetch origin skill-dist` で配布用のブランチを取る。無ければ、`main` の履歴とつながらないブランチ(`git worktree add --orphan`)を新しく作る。
  2. 作業用のフォルダの中身(`.git` 以外)を消し、配布物で置き換える。
  3. `git add -A` のあと、差分が無ければ何もしないで終える(FR-007)。
  4. 差分があれば `github-actions[bot]` でコミットし、`git push origin HEAD:skill-dist` する。
- コミットのメッセージは「megaminx-pll-qa <SKILL.md の版> (main <コミットの短いハッシュ>)」にする。
- **Rationale**:組み立ては決まった出力になる(spike で 2 回組み立てて `diff -r` が空)。SKILL.md の版の表示は、スキルの入力を最後に変えたコミットで決まるので、スキルに関わらない変更では配布物は変わらず、コミットもできない(SC-004)。
- **Alternatives considered**:配布用のブランチを毎回作り直して force push する。履歴が残らず、使う人の側でコミットが毎回変わって余計な更新になるので採らない。

## 6. 配布物を作るスクリプト

- **Decision**:新しく `scripts/build-pll-plugin.mjs` を作る。入力は組み立てたスキル(既定は `.skill-build/megaminx-pll-qa`)、出力は配布物のフォルダ(既定は `.skill-build/skill-dist`)。マーケットプレイスとプラグインの定義、ルートの README は、このスクリプトの中の定数から書き出す。
- **Rationale**:
  - `build-pll-skill.mjs` は変えずに済み、zip の配布に影響しない(FR-013)。
  - ワークフローでもローカルでも同じものを使える(FR-014)。
  - 定義のもとが `main` のスクリプトの中にあるので、生成物を `main` に入れずに済む(FR-011)。
- **Alternatives considered**:
  - `build-pll-skill.mjs` に `--plugin` を足す:組み立てとまとめて動くので、artifact を使うワークフローの形(4)と合わない。
  - 定義を JSON ファイルとして `main` に置く:書き換えの量が少なく、スクリプトにまとめたほうが README と一緒に扱える。

## 7. 記事のページの案内

- **Decision**:記事のページの見出しの下にある、スキルの案内(日本語・英語の `<p>`)のあとに、Claude Code 向けの案内を 1 段落足す。2 つのコマンドは `<code>` で示し、更新のしかたも一言書く。
- **Rationale**:zip の案内の近くに置く(FR-015)。ページのデータの形や URL は変えない。

## 8. 版の入力

- **Decision**:`build-pll-skill.mjs` の版の入力(`inputs`)に `scripts/build-pll-plugin.mjs` は足さない。
- **Rationale**:版の入力は、スキルの中身を決めるものに限る。プラグインの定義を変えても、スキルの版の表示は変わらない。ただし、配布物(定義・README)が変われば配布用のブランチにはコミットができ、使う人に届く。
