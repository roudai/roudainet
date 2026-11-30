# Quickstart: 008 の確かめ方

前提:リポジトリのルートで `pnpm install` 済み。

## 1. 組み立てと検査

```sh
node scripts/build-pll-skill.mjs          # .skill-build/megaminx-pll-qa に組み立てる
```

- 成功し、「色からの判定の自己確認:3,775 通り」「逆手順の文:N 件が一致」などの行が出る。
- `.skill-build/megaminx-pll-qa/references/article/` に `summary.md`、`confusable.md`、`basics.en.md` があり、`cases/A.md` の各ケースに `### Recognition (English article)`、手数、逆のケースがある。

## 2. 検査が止まることを確かめる(確かめたら戻す)

- `pll-recognition.en.ts` の 1 ケースの段落を消す → 組み立てが、そのケース名を示して止まる。
- `pll-recognition.ts` の F2+ の「F3+の逆手順」を「F4+の逆手順」に変える → 組み立てが、F2+・記事の文・計算の結果(F3+)を示して止まる。
- `scripts/pll-skill-confusable.mjs` の段落の番号を、無い番号にする → 止まる。

## 3. 色からの判定

```sh
cd .skill-build/megaminx-pll-qa
node scripts/figure.mjs K2+ --rotate 2 --out /tmp/k2.svg   # 図を見て、手前の面から色を読む
node scripts/identify.mjs --seen "…" --sides "…"            # K2+ と、向き・前後の U が返る
node scripts/identify.mjs --stickers "11=…,…" --sides "…"   # 同じ結果
node scripts/identify.mjs --seen "…"                        # 側面の色なし:回し終わった後の U は出ない
node scripts/identify.mjs --seen "<同じ色が 4 枚ある並び>"   # 当てはまらない、と原因
node scripts/identify.mjs --seen "<H1+ の並び>" --sides "…" # 5 組が並び、どれでも同じ、と出る
```

## 4. スキルとして答えを確かめる

zip(`.skill-build/megaminx-pll-qa.zip`)を Claude アプリに入れ、次を聞く。

- 「How do I recognize A2+?」→ 英語の記事の A2+ の文に基づく答えと、英語のラベルの判断の図。
- 「Where is this from?」→ `https://roudai.net/en/megaminx/megaminx-pll`。
- 手元の色を言葉で伝えて「これは何のケース?」→ ケース名、回し始める前の U、回し終わった後の U、判断基準と図。
- 「A2 と W の見分け方は?」→ W の段階の説明・判断基準の文に基づく答え。
- 「F2+ の逆のケースは?」「K1+ は何手?」→ F3+、手数。
- 「E1 を回した後に U はいる?」→ ケースでは決まらないことと、色で確かめる方法。

## 5. サイト

```sh
pnpm lint && pnpm typecheck && pnpm generate && pnpm verify
```

- すべて成功する。`.output/public/megaminx/megaminx-pll-qa.zip` が新しい中身になっている。ページの本文は変わらない。
