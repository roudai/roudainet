// Megaminx PLL のスキル(megaminx-pll-qa)の「間違えやすいケースの組」の表の元(008)。
// 記事(app/data/megaminx/pll-recognition.ts とその英語版)が、2 つのケース・段階を見分けるために比べている箇所だけを書く。
// 文は書かず、出典の箇所だけを書く。組み立て(scripts/build-pll-skill.mjs)が、記事のデータから日本語と英語の文を引く。
// - pair:表示する組(ケース名、または段階・グループの呼び方)
// - sources:{ stage: '段階' }(段階の説明)か、{ case: 'ケース', paragraph: 0 から数えた段落 }(ケースの判断基準)
// - kind:'recognition'(判断で取り違えやすい組)か 'algorithm'(判断は違うが、手順を取り違えやすい組)
// 計算の上で似ているだけの組、やり方が同じという意味でケースの名前を出している箇所、ミラー(+ と -)だけの組は入れない。
// 組は運営者が確認して決める。

/** @type {{ pair: [string, string], kind: 'recognition' | 'algorithm', sources: ({ stage: string } | { case: string, paragraph: number })[] }[]} */
export const confusable = [
  // 判断で取り違えやすい組(2026-11-30 に運営者が確認)
  {
    pair: ['A2', 'W'],
    kind: 'recognition',
    sources: [{ stage: 'A' }, { stage: 'W' }, { case: 'W', paragraph: 0 }],
  },
  {
    pair: ['U2', 'M'],
    kind: 'recognition',
    sources: [{ stage: 'U' }, { stage: 'M' }, { case: 'M', paragraph: 0 }],
  },
  {
    pair: ['K2', 'L'],
    kind: 'recognition',
    sources: [{ stage: 'K2' }, { case: 'L3+', paragraph: 0 }, { case: 'L3-', paragraph: 0 }],
  },
  {
    pair: ['V1', 'V3'],
    kind: 'recognition',
    sources: [
      { case: 'V3+', paragraph: 0 },
      { case: 'V3-', paragraph: 0 },
    ],
  },
  {
    pair: ['N1', 'N2'],
    kind: 'recognition',
    sources: [
      { case: 'N2+', paragraph: 0 },
      { case: 'N2-', paragraph: 0 },
    ],
  },
  { pair: ['X', 'K1'], kind: 'recognition', sources: [{ stage: 'K1' }] },
  {
    pair: ['S1', 'S4'],
    kind: 'recognition',
    sources: [
      { case: 'S4+', paragraph: 0 },
      { case: 'S4-', paragraph: 0 },
    ],
  },
  // 判断は全然違うが、手順を取り違えやすい組
  {
    pair: ['S4', 'C4'],
    kind: 'algorithm',
    sources: [
      { case: 'C4+', paragraph: 0 },
      { case: 'C4-', paragraph: 0 },
    ],
  },
]
