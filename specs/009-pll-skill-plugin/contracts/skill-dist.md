# Contract: 配布物を作るスクリプトと、使う人が打つコマンド

## 使う人が打つコマンド(外向きの約束)

この名前を変えると、入れた人が更新できなくなる。変えるときは、マーケットプレイスの `renames` などで移す手当てが要る。

```text
/plugin marketplace add roudai/roudainet#skill-dist
/plugin install megaminx-pll@roudai
```

更新:

```text
/plugin marketplace update roudai
/plugin update megaminx-pll@roudai
```

ターミナルからは、`claude plugin marketplace add …`・`claude plugin install …` で同じことができる。自動更新は、`/plugin` → Marketplaces → roudai でオンにできる。

## `scripts/build-pll-plugin.mjs`

```text
node scripts/build-pll-plugin.mjs [スキルのフォルダ(既定は .skill-build/megaminx-pll-qa)] [--out 出力先(既定は .skill-build/skill-dist)]
```

- 出力先を消してから作り直す。
- 作るもの:[data-model.md](../data-model.md) の配布物の木。
- 標準出力:出力先のパスと、SKILL.md の版の表示(コミットのメッセージに使う)。

### 止まる条件(終了コード 1)

- スキルのフォルダが無い、または `SKILL.md` が無い。
- `SKILL.md` の frontmatter の `name` が `megaminx-pll-qa` でない。
- `SKILL.md` に版の表示(「このスキルの版は …」)が無い。組み立てる前の、手で書いた元を渡したときに当たる。
- 写したスキルと元とで、ファイルの一覧か中身が違う。

## 検証(CI と手元)

```text
npx -y @anthropic-ai/claude-code@<固定した版> plugin validate .skill-build/skill-dist
```

- 終了コード 0 で通ったとみなす。version の警告は認める。`--strict` は付けない。
- 0 以外なら、push しない。

## deploy.yml の `skill-dist` ジョブ

- 動くとき:`main` への push で、`build` ジョブが成功したあと。
- 権限:`contents: write` だけ。
- push 先:`skill-dist` だけ。ほかのブランチには push しない。
- 差分が無いときは、成功で終わる(コミットしない)。
- 失敗しても、`deploy` ジョブ(Pages)には影響しない。

## ci.yml

- `pnpm generate` のあとで、`build-pll-plugin.mjs` と検証までを動かす。push はしない(FR-012)。
