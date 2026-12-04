# Data Model: Megaminx PLL のスキルを、Claude Code のプラグインのマーケットプレイスでも配る

データベースは無い。扱うのは、配布用のブランチに置くファイルと、それを作る流れである。

## 配布物(`skill-dist` ブランチの中身)

```text
(skill-dist のルート)
├── README.md                                # 自動で作ること・入れ方・更新のしかた・記事の URL(日本語と英語)
├── .claude-plugin/
│   └── marketplace.json                     # マーケットプレイスの定義
└── plugins/
    └── megaminx-pll/
        ├── .claude-plugin/
        │   └── plugin.json                  # プラグインの定義
        └── skills/
            └── megaminx-pll-qa/             # .skill-build/megaminx-pll-qa をそのまま写す(zip の中身と同じ)
```

### マーケットプレイスの定義(`.claude-plugin/marketplace.json`)

| 項目 | 値 | 決まり |
|------|----|--------|
| `name` | `roudai` | 使う人が `@roudai` で打つ名前。変えると、入れた人が更新できなくなる |
| `owner.name` | `roudai` | 必須 |
| `owner.url` | `https://roudai.net` | |
| `description` | サイトのスキルの一覧である旨(日本語と英語) | |
| `plugins[0].name` | `megaminx-pll` | `plugin.json` の `name` と同じ |
| `plugins[0].source` | `./plugins/megaminx-pll` | `./` で始める。`..` を使わない |
| `plugins[0].description` | プラグインの説明 | |

`version` は書かない(research.md の 2)。

### プラグインの定義(`plugins/megaminx-pll/.claude-plugin/plugin.json`)

| 項目 | 値 |
|------|----|
| `name` | `megaminx-pll` |
| `description` | Megaminx PLL の質問に記事の判断基準と計算で答えるスキル(英語と日本語) |
| `author` | `{ "name": "roudai", "url": "https://roudai.net" }` |
| `homepage` | `https://roudai.net/megaminx/megaminx-pll` |
| `repository` | `https://github.com/roudai/roudainet` |

`version` と `license` は書かない。リポジトリにライセンスのファイルが無いため。同梱の megaminx-image は、今までどおりスキルの中に自分の LICENSE を持つ。

### スキル(`plugins/megaminx-pll/skills/megaminx-pll-qa/`)

- 同じデプロイの `build` ジョブが組み立てた `.skill-build/megaminx-pll-qa` を、そのまま写す。zip の元と同じ。
- 写したあとで、元とファイルの一覧・中身が同じであることを確かめる(違えば止める)。

## 流れ(状態の移り変わり)

```text
main に push
  └─ build ジョブ:pnpm generate(サイト + スキル + zip)
        ├─ Pages の artifact ─→ deploy ジョブ ─→ GitHub Pages に公開
        └─ スキルの artifact ─→ skill-dist ジョブ
              ├─ build-pll-plugin.mjs で配布物を作る
              ├─ claude plugin validate(失敗 → 止める。push しない)
              ├─ skill-dist を取る(無ければ、履歴とつながらないブランチを作る)
              ├─ 中身を置き換えて、差分が無ければ終わり
              └─ 差分があればコミットして push
```

`skill-dist` ジョブが失敗しても、`deploy` ジョブは動く(どちらも `build` だけを待つ)。
