# Quickstart: Megaminx PLL のスキルを、Claude Code のプラグインのマーケットプレイスでも配る

## 1. 手元で配布物を作って検証する

```sh
node scripts/build-pll-skill.mjs            # .skill-build/megaminx-pll-qa と zip
node scripts/build-pll-plugin.mjs           # .skill-build/skill-dist
claude plugin validate .skill-build/skill-dist
```

期待:検証は「passed with warnings」で終了コード 0。警告は version の 1 件だけ。

```sh
diff -r .skill-build/megaminx-pll-qa .skill-build/skill-dist/plugins/megaminx-pll/skills/megaminx-pll-qa && echo SAME
```

期待:`SAME`(SC-002)。

## 2. 手元で入れてみる(自分の設定を汚さない)

```sh
export CLAUDE_CONFIG_DIR="$(mktemp -d)"
claude plugin marketplace add "$PWD/.skill-build/skill-dist"
claude plugin install megaminx-pll@roudai
claude plugin list        # megaminx-pll@roudai が enabled
unset CLAUDE_CONFIG_DIR
```

## 3. 止まる条件を確かめる

```sh
node scripts/build-pll-plugin.mjs skills/megaminx-pll-qa   # 手で書いた元を渡す → 版の表示が無いので止まる
```

## 4. 公開後に確かめる(main に push したあと)

1. Actions の deploy で、`deploy` と `skill-dist` の両方が成功している。
2. `skill-dist` ブランチに、配布物だけがある(サイトのソースが無い)。
3. 別の設定フォルダで次を打ち、入ることを確かめる(US1)。
   ```text
   claude plugin marketplace add roudai/roudainet#skill-dist
   claude plugin install megaminx-pll@roudai
   ```
4. 入れたスキルの SKILL.md の版の表示が、サイトの zip の版の表示と同じ(SC-002)。
5. スキルに関わらない変更(例:別のページの文言)を push しても、`skill-dist` に新しいコミットができない(SC-004)。
6. 日本語と英語の記事のページで、zip の案内の近くに 2 つのコマンドが載っている(US3)。
