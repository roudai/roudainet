# roudai.net skills (skill-dist)

このブランチは、[roudai/roudainet](https://github.com/roudai/roudainet) の `main` へのデプロイ(`.github/workflows/deploy.yml` の `skill-dist` ジョブ)が自動で作ります。手で直さないでください。
This branch is generated automatically by the deployment of `main` in [roudai/roudainet](https://github.com/roudai/roudainet). Do not edit it by hand.

## megaminx-pll

メガミンクスの PLL の質問に、記事「[Megaminx PLL](https://roudai.net/megaminx/megaminx-pll)」の判断基準と計算で答えるスキル(megaminx-pll-qa)です。
A skill (megaminx-pll-qa) that answers questions about Megaminx PLL based on the recognition guide "[Megaminx PLL](https://roudai.net/en/megaminx/megaminx-pll)".

### 入れ方 / Install (Claude Code)

```text
/plugin marketplace add roudai/roudainet#skill-dist
/plugin install megaminx-pll@roudai
```

### 更新 / Update

記事を直すと、このブランチも新しくなります。次のコマンドで更新できます。`/plugin` → Marketplaces → roudai で自動更新をオンにもできます。
When the article is updated, this branch is updated too. Update with the commands below, or turn on auto-update in `/plugin` → Marketplaces → roudai.

```text
/plugin marketplace update roudai
/plugin update megaminx-pll@roudai
```

Claude アプリ(claude.ai)では、記事のページから zip を落として、スキルの設定からアップロードしてください。
For the Claude app (claude.ai), download the zip from the article page and upload it in the skill settings.
