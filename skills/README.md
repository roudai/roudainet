# skills

Claude アプリ(claude.ai)に入れるスキルの元。

## megaminx-pll-qa

メガミンクスの PLL の質問に、記事(`/megaminx/megaminx-pll`)の判断基準と計算に基づいて答えるスキル。

- `skills/megaminx-pll-qa/` は手で書く部分(SKILL.md、用語、計算のスクリプト)
- 記事のデータ(`app/data/megaminx/pll-*.ts`)から作る部分と、同梱する megaminx-image は、組み立てるときに足す

```sh
node scripts/build-pll-skill.mjs   # .skill-build/megaminx-pll-qa.zip ができる
```

できた zip を、Claude アプリのスキルの設定からアップロードする(コード実行をオンにしておくと、図と計算が使える)。
記事を直したら、組み立て直して入れ直す。

### 配布

同じ組み立ての結果を、2 つの形で配る。どちらも main に push すれば、記事と同じ内容で公開される(手で配る作業は要らない)。

#### zip(Claude アプリ向け)

`pnpm generate` が、サイトを生成したあとにスキルも組み立てて、`/megaminx/megaminx-pll-qa.zip` に置く。
Megaminx PLL のページの見出しの下から、これを落とせる。

#### プラグイン(Claude Code 向け)

deploy.yml の `skill-dist` ジョブが、組み立てたスキルを Claude Code のプラグイン(マーケットプレイス `roudai`、プラグイン `megaminx-pll`)に包み、`skill-dist` ブランチに push する。
中身が変わったときだけコミットする。`skill-dist` ブランチは手で直さない(次のデプロイで上書きされる)。

```sh
node scripts/build-pll-skill.mjs                 # .skill-build/megaminx-pll-qa
node scripts/build-pll-plugin.mjs                # .skill-build/skill-dist(skill-dist ブランチの中身)
claude plugin validate .skill-build/skill-dist   # version の警告 1 件は認める
```

使う人の入れ方と更新のしかた:

```text
/plugin marketplace add roudai/roudainet#skill-dist
/plugin install megaminx-pll@roudai

/plugin marketplace update roudai
/plugin update megaminx-pll@roudai
```

`/plugin` → Marketplaces → roudai で、自動更新をオンにもできる。
