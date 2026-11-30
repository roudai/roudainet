# Data Model: Megaminx PLL のスキルに、英語の記事・色からの判定・間違えやすい組・逆手順・手数を足す

サイトのデータ(`app/data/megaminx/pll-*.ts`、`pll-*.en.ts`)の形は変えない。足すのは、組み立ての入力 1 つと、スキルの中に生成するものだけ。

## 入力(手で書く)

### 間違えやすい組(`scripts/pll-skill-confusable.mjs`、新規)

```js
/** @type {{ pair: [string, string], sources: ({ stage: string } | { case: string, paragraph: number })[] }[]} */
export const confusable = [
  { pair: ['A2', 'W'], sources: [{ stage: 'W' }, { case: 'W', paragraph: 0 }] },
  // ...
]
```

- `pair`:ケース名か段階の名前(`A2`、`K2±` のような段階・グループの呼び方も可。表示用)。
- `sources`:記事の中で、この組を比べている箇所。`stage` は段階の説明、`case` + `paragraph` はケースの判断基準の段落(0 から)。
- 検査:`stage` が `pllStageNotes` にあり空でない、`case` の `paragraph` が `pllRecognition` と `pllRecognitionEn` の両方にある。無ければ組み立てを止める。
- 運営者が確認してから書く(FR-013)。

## 生成するもの(スキルの中)

### ケースの節に足す項目(`references/article/cases/<段階>.md`)

| 項目 | 中身 |
| --- | --- |
| `- 手数:N 手(数え方は summary.md)` | 先頭の括弧の AUF と持ち替えを除いた回転記号の数 |
| `- 回し始める前の AUF:(U)` | 手順の先頭の括弧の AUF。無ければ行を出さない |
| `- 逆のケース:X`(自分自身なら「自分自身」) | 手順の逆手順で揃うケース |
| `### Recognition (English article)` | `pllRecognitionEn[ケース]` の段落そのまま |
| 判断の図の各行の `English label: "..."` | `pllMarkLabelsEn[ケース][i]`(空ならラベルなし) |

### `references/article/summary.md`(新規)

151 ケースの一覧の表:段階、ケース、手数、回し始める前の AUF、逆のケース。表の前に、手数の数え方と、回し終わった後の AUF をケースごとに載せない理由と一般の決まり(research.md の 4)を書く。

### `references/article/confusable.md`(新規)

組ごとに:組、出典の箇所、記事の文(日本語)、記事の文(英語)。表の前に「記事が比べている組だけ。ここに無い組の見分け方を作らない」と書く。

### `references/article/stages.md` に足す節

`## Stage notes (English article)`:段階ごとの `pllStageNotesEn`。

### `references/article/basics.en.md`(新規)

`pllBasicsIntroEn` と `pllBasicsEn`(節の題・段落・例の図の英語のラベル)。例の図の描き方のコマンドは日本語の `basics.md` と同じ。

### `scripts/data/article.json` に足す値

```json
{ "cases": { "A1+": { "stage": "A", "marks": [{ "show": [], "label": "…", "labelEn": "…" }], "moves": 14, "preAuf": null, "inverse": "A1-" } } }
```

## 判定(`identify`、`scripts/lib.mjs` に足す関数)

- 入力:`{ stickers: string[15](番号 11–25 の順の色の名前), sides?: string[5](面 0–4 の順の側面の色) }`。言葉で並べる形は、`identify.mjs` が番号の順に並べ替えてから渡す([contracts/identify.md](./contracts/identify.md))。
- 出力:`{ status: 'match' | 'solved' | 'none', matches: { case, preAuf, rotate, postAuf? }[], reason? }`
  - `preAuf`・`postAuf` は `''`(無し)、`U`、`U2`、`U2'`、`U'` のいずれか。
  - `postAuf` は `sides` があるときだけ。
  - `solved` は PLL が揃っていて、AUF だけずれているとき(`matches` は空で、`auf` に要る U を入れる)。
  - `none` のとき、`reason` に原因(側面の色に無い色がある、色の数が合わない、どのケースの並びとも一致しない)。
