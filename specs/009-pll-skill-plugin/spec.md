# Feature Specification: Megaminx PLL のスキルを、Claude Code のプラグインのマーケットプレイスでも配る

**Feature Branch**: `009-pll-skill-plugin`

**Created**: 2026-12-04

**Status**: Implemented

**Input**: User description: "Megaminx PLL のスキル megaminx-pll-qa を、zip での配布に加えて Claude Code のプラグインのマーケットプレイスでも配る。deploy.yml が pnpm generate で組み立てたスキル(.skill-build/megaminx-pll-qa)を、同じリポジトリの別のブランチ skill-dist に自動で push する。skill-dist には .claude-plugin/marketplace.json(マーケットプレイス名 roudai)と plugins/megaminx-pll/.claude-plugin/plugin.json、plugins/megaminx-pll/skills/megaminx-pll-qa/ を置く。使う人は「/plugin marketplace add roudai/roudainet#skill-dist」と「/plugin install megaminx-pll@roudai」で入れる。version は書かず、使う人はコミットを追って更新される。中身が変わったときだけコミットする。main には生成物を入れない。deploy.yml の権限は contents: write が要る(push 先は skill-dist だけ)。zip での配布はそのまま残す。入れ方の説明を skills/README.md と、記事のページ(日本語・英語)の zip の案内の近くに足す。claude plugin validate で検証する。"

**位置付け**: 006 で作り、008 で広げた Megaminx PLL のスキル(megaminx-pll-qa)の**配り方**の追加である。スキルの中身(組み立て方・答え方)は変えない。今は記事のページから zip を落とし、Claude アプリ(claude.ai)にアップロードしてもらう形だけで配っている。Claude Code を使う人は、zip を解いて所定のフォルダに置く手間があり、記事を直しても自分で入れ直さないと新しくならない。

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Claude Code を使う人が、コマンド 2 つでスキルを入れられる (Priority: P1)

Claude Code を使う人が、記事のページか README の案内を見て、マーケットプレイスを足すコマンドと、プラグインを入れるコマンドの 2 つを打つ。zip を落として解く手間なく、Megaminx PLL の質問に、zip で入れたときと同じスキルが答えるようになる。

**Why this priority**: この Spec の目的そのものである。これだけで、Claude Code を使う人への配布ができる。

**Independent Test**: Claude Code を使える環境で、案内どおりの 2 つのコマンドを打ち、スキルが入って、Megaminx PLL の質問(例:「A2+ の見分け方は?」)に記事の判断基準に基づいて答えることを確かめる。入ったスキルの中身が、同じ時点の zip の中身と同じであることを確かめる。

**Acceptance Scenarios**:

1. **Given** Claude Code を使う人が、まだマーケットプレイスを足していない、**When** `/plugin marketplace add roudai/roudainet#skill-dist` を打つ、**Then** マーケットプレイス `roudai` が足され、プラグイン `megaminx-pll` が一覧に出る。
2. **Given** マーケットプレイスを足した、**When** `/plugin install megaminx-pll@roudai` を打つ、**Then** スキル megaminx-pll-qa が入り、メガミンクスの PLL の質問で使われる。
3. **Given** 同じ時点(同じコミット)から組み立てた zip とプラグイン、**When** 両方のスキルのファイルを比べる、**Then** 中身が同じである(版の表示も含む)。

---

### User Story 2 - 記事を直すと、プラグインのスキルも自動で新しくなる (Priority: P1)

運営者が記事(判断基準など)を直して `main` に push すると、サイトの公開と zip の置き直しと一緒に、プラグインで配るスキルも新しくなる。運営者が手で配る作業は要らない。使う人は、マーケットプレイスとプラグインを更新すると(または自動更新をオンにしていれば)、新しい記事の内容で答えるスキルになる。

**Why this priority**: 手で配る作業が要ると、zip とプラグインで中身がずれる。zip の配布で「main に push すれば記事と同じ内容が公開される」としているのと同じ扱いにする必要がある。

**Independent Test**: 記事のデータを直して `main` に push し、デプロイの後に配布用のブランチのスキルが新しい版(版の表示が新しいコミット)になっていることを確かめる。使う人の側で更新して、新しい版が入ることを確かめる。

**Acceptance Scenarios**:

1. **Given** スキルの中身に関わる変更(記事のデータ、スキルの元、組み立てのスクリプト)を `main` に push した、**When** デプロイが終わる、**Then** 配布用のブランチに新しいスキルがコミットされ、その版の表示は zip と同じである。
2. **Given** スキルの中身に関わらない変更(別のページの直しなど)を `main` に push した、**When** デプロイが終わる、**Then** 配布用のブランチには新しいコミットができない(使う人に余計な更新が届かない)。
3. **Given** 使う人がプラグインを入れたあと、配布用のブランチが新しくなった、**When** マーケットプレイスとプラグインを更新する、**Then** 新しい版のスキルが入る。

---

### User Story 3 - 記事のページと README で、入れ方が分かる (Priority: P2)

記事のページ(日本語・英語)の、zip の案内の近くに、Claude Code を使う人向けの入れ方(2 つのコマンド)が載っている。運営者向けには、`skills/README.md` に、プラグインでの配り方の仕組みが書いてある。

**Why this priority**: 案内が無ければ使う人は配っていることに気づかない。ただし、仕組み(US1・US2)ができていれば、案内は後から足せる。

**Independent Test**: 日本語と英語の記事のページを開き、zip の案内の近くに 2 つのコマンドが載っていて、そのままコピーして打てることを確かめる。`skills/README.md` に、配布用のブランチの仕組みと入れ方が書いてあることを確かめる。

**Acceptance Scenarios**:

1. **Given** 日本語の記事のページ、**When** 見出しの下のスキルの案内を見る、**Then** zip の案内(Claude アプリ向け)と並んで、Claude Code 向けの 2 つのコマンドが載っている。
2. **Given** 英語の記事のページ、**When** 同じところを見る、**Then** 同じ内容が英語で載っている。
3. **Given** `skills/README.md`、**When** 配布の節を読む、**Then** zip とプラグインの 2 つの配り方と、プラグインがデプロイで自動で新しくなる仕組みが分かる。

---

### Edge Cases

- 配布用のブランチがまだ無い(初めてのデプロイ):デプロイが配布用のブランチを新しく作る。`main` の履歴とはつながらない、配布物だけのブランチにする。
- スキルの中身が前のコミットと同じ:コミットも push もしない。デプロイは失敗にしない。
- 配布用のブランチへの push に失敗した(権限・競合など):サイトの公開は止めない。ただし、失敗したことはワークフローの結果で分かるようにする。
- 組み立てたプラグインがプラグインの形式として正しくない:配布用のブランチに push しない(壊れたものを配らない)。
- 続けて 2 回 `main` に push され、デプロイが順番に動いた:それぞれが、そのときの `main` から組み立てたものを配布用のブランチに積む。後のデプロイの中身が最後に残る。
- 使う人が自動更新をオンにしていない:更新のコマンドを打つまで前の版のまま使う。入れ方の案内に、更新のしかたも書く。
- `main` や PR のビルド(ci.yml)では、配布用のブランチに push しない(本番の配布は `main` へのデプロイだけ。原則 VII と同じ扱い)。

## Requirements *(mandatory)*

### Functional Requirements

**配布物の形**

- **FR-001**: 配布用のブランチ `skill-dist` は、同じリポジトリ(`roudai/roudainet`)に置き、そのルートに、マーケットプレイス名 `roudai` のマーケットプレイスの定義(`.claude-plugin/marketplace.json`)を置かなければならない(MUST)。
- **FR-002**: マーケットプレイスには、プラグイン `megaminx-pll` を 1 つ載せ、そのプラグインは同じブランチの `plugins/megaminx-pll/` を指さなければならない(MUST)。プラグインの定義(`plugins/megaminx-pll/.claude-plugin/plugin.json`)には、名前・説明・作者を書く。
- **FR-003**: プラグインのスキルは `plugins/megaminx-pll/skills/megaminx-pll-qa/` に置き、その中身は、同じデプロイで組み立てて zip にしたスキルと同じでなければならない(MUST)。スキルを別に組み立て直したり、中身を変えたりしてはならない。
- **FR-004**: プラグインとマーケットプレイスの定義には、版(version)を書いてはならない(MUST NOT)。使う人の側は、配布用のブランチのコミットで新しい版かどうかを判断する。スキルの版は、今までどおり SKILL.md の版の表示(記事のデータを最後に変えたコミットの日付とハッシュ)で示す。
- **FR-005**: 配布用のブランチには、配布物(マーケットプレイスの定義、プラグイン、短い README)だけを置き、サイトのソースや生成したサイトを置いてはならない(MUST NOT)。

**自動での更新**

- **FR-006**: `main` への push で動くデプロイが、サイトを生成するときに組み立てたスキルから配布物を作り、配布用のブランチに push しなければならない(MUST)。
- **FR-007**: 配布物が前のコミットと同じときは、コミットも push もしてはならない(MUST NOT)。
- **FR-008**: 配布物は、push する前にプラグインの形式の検証(`claude plugin validate` に相当)を通らなければならない(MUST)。通らないときは push しない。
- **FR-009**: 配布用のブランチへの push の失敗や検証の失敗で、サイトの公開(GitHub Pages へのデプロイ)を止めてはならない(MUST NOT)。失敗はワークフローの結果で分かるようにする。
- **FR-010**: デプロイに足す書き込みの権限は、配布用のブランチへの push に要る分だけにしなければならない(MUST)。`main` やほかのブランチに書き込んではならない。
- **FR-011**: `main` には、組み立てたスキルや配布物を入れてはならない(MUST NOT)。プラグインの定義のもと(名前・説明など)は、組み立てのスクリプトか、`main` の小さなファイルに置く。
- **FR-012**: PR や `main` の品質ゲート(ci.yml)では、配布物を作って検証まではしてよい(SHOULD)が、配布用のブランチに push してはならない(MUST NOT)。

**今までの配布との関係**

- **FR-013**: zip での配布(`/megaminx/megaminx-pll-qa.zip`、記事のページからのダウンロード)は、今までどおり残さなければならない(MUST)。zip の中身も変えない。
- **FR-014**: ローカルでスキルを組み立てるとき(`node scripts/build-pll-skill.mjs`)は、今までどおり zip を作れなければならない(MUST)。プラグインの形の配布物をローカルで作って確かめる手段も SHOULD 用意する。

**案内**

- **FR-015**: 記事のページ(日本語・英語)の、見出しの下のスキルの案内に、Claude Code 向けの入れ方(マーケットプレイスを足すコマンドと、プラグインを入れるコマンド)を足さなければならない(MUST)。今の zip の案内は残す。
- **FR-016**: `skills/README.md` に、プラグインでの配布の仕組み(配布用のブランチ、デプロイでの自動の更新、入れ方、更新のしかた)を足さなければならない(MUST)。
- **FR-017**: 配布用のブランチのルートの README に、このブランチは自動で作るもので手で直さないこと、入れ方、元のリポジトリの記事の URL を書く(SHOULD)。

### Key Entities

- **配布用のブランチ(`skill-dist`)**: 配布物だけを置くブランチ。デプロイだけが書き込む。`main` の履歴とは別。
- **マーケットプレイス(`roudai`)**: 使う人が足す、プラグインの一覧。いまはプラグイン `megaminx-pll` だけを載せる。
- **プラグイン(`megaminx-pll`)**: スキル megaminx-pll-qa を 1 つ含む。使う人が入れる単位。
- **スキル(`megaminx-pll-qa`)**: 記事のデータから組み立てたもの。zip とプラグインで同じ中身を配る。

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Claude Code を使う人が、案内にある 2 つのコマンドだけで、1 分以内にスキルを入れて使い始められる。
- **SC-002**: 同じコミットから配った zip とプラグインのスキルは、ファイルの中身が 100% 同じである。
- **SC-003**: スキルの中身に関わる変更を `main` に push すると、運営者が手で作業しなくても、デプロイが終わったときには配布用のブランチが新しい版になっている。
- **SC-004**: スキルの中身に関わらない変更を push しても、配布用のブランチに新しいコミットはできない。
- **SC-005**: 配布用のブランチの作業がどう失敗しても、サイトの公開は今までどおり終わる。
- **SC-006**: `main` のファイルの一覧に、組み立てたスキルの生成物(記事から作った Markdown・データ、同梱したライブラリ)が 1 つも入っていない。

## Assumptions

- 使う人は、Claude Code のプラグインの機能(マーケットプレイスを足す・プラグインを入れる)を使える版の Claude Code を使っている。
- リポジトリ `roudai/roudainet` は公開リポジトリで、使う人は認証なしで配布用のブランチを取れる。
- Claude Code でのスキルの呼び名は `megaminx-pll:megaminx-pll-qa` になる(プラグイン名とスキル名がつながる)。使う人が名前を打たなくても、質問の内容でスキルが使われるので、困らない。
- Claude アプリ(claude.ai)向けの配り方は、今までどおり zip だけで、この Spec では変えない。
- 自動更新は、使う人が自分でオンにしない限りオフのままである。この Spec では、案内に更新のしかたを書くところまでとする。
- 配布用のブランチは、デプロイのワークフローが持つトークンで push する。別のリポジトリやトークンの設定は要らない。
- この Spec のあいだに、マーケットプレイスへほかのプラグインやスキルを載せることはしない(載せられる形にはしておく)。
