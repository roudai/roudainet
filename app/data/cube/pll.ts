// 移植元: legacy/pages/pll/pll.vue
// data() の値と、mounted() で cubePNG に渡している値を、変換スクリプトでそのまま写した(FR-002、FR-003)。
import type { CubeDiagram } from './types'

export const pll: Record<string, string[]> = {
  '1': [
    "両手：R2 U R U R' U' R' U' R' U R'",
    "両手：R' U R' U' R' U' R' U R U R2",
    "片手：z U' R U' R' U' R' U' R U R U'2",
    "片手：z U2 R U R U' R' U' R' U' R U'",
    "最少：F2 U M' U2 M U F2（9手）",
  ],
  '2': [
    "両手、片手：R U' R U R U R U' R' U' R2",
    "両手、片手：R2 U' R' U' R U R U R U' R",
    "最少：F2 U' M' U2 M U' F2（9手）",
  ],
  '3': ["両手、片手、最少：x' R U' R D2 R' U R D2 R2 x（9手）", "両手：x R2′ D2 R U R' D2 R U' R"],
  '4': [
    "両手、片手、最少：x' R2 D2 R' U' R D2 R' U R' x（9手）",
    "両手：R U R' F' Rw U R' U' Rw' F R2 U' R'",
    "両手：x R' U R' D2 R U' R' D2 R2",
  ],
  '5': [
    "両手：M' U M'2 U M'2 U M' U2 M'2 U'",
    "両手、片手：(U) U R' U' R U' R U R U' R' U R U R2 U' R' U",
    "最少：M2 U' x M2 U2 M2 U2 x' U M2（12手）",
  ],
  '6': [
    "両手：M'2 U M'2 U2 M'2 U M2",
    '片手、多分割：R2 U2 R U2 R2 U2 R2 U2 R U2 R2',
    "最少：L R U2 L' R' F' B' U2 F B（10手）",
  ],
  '7': [
    "両手、片手：x' R U' R' D R U R' D' R U R' D R U' R' D' x",
    "多分割：R2 U R' U' y R U R' U' R U R' U' R U R' F U' F2",
    "最少：R' U L' D2 L U' R L' U R' D2 R U' L（14手）",
  ],
  '8': [
    "両手、片手：R U R' U' R' F R2 U' R' U' R U R' F'",
    "両手：L' U' L U Rw U' Rw'2 F Rw U L' U' Rw U",
    "両手、最少：\tz U2 R' U2 R U2 x U2 R U2 Rw' U2 Rw（11手）",
  ],
  '9': [
    "両手：R' U R U' R' Fw' U' R U2 R' U' R U' R' Fw R",
    "両手、最少：R' U R' U' y R' F' R2 U' R' U R' F R F（14手）",
    "両手：L' U L' U' y' R' F' R2 U' R' U R' F R F",
    "片手：y R U'2 R' U'2 L' U R U' L U' L' U R' U' L",
  ],
  '10': [
    "両手：R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",
    "両手：R' U2 R' U' y R' F' R2 U' R' U R' F R U' F",
    "片手：x R2 U R U' R' y R' U' R U x U'2 R U' R' U R",
    "最少：L B2 F' D2 B R' B' D2 F2 L' F' L B2 L'（14手）",
  ],
  '11': ["両手、片手、最少：R' U2 R U'2 R' F R U R' U' R' F' R2 U'（14手）"],
  '12': [
    "両手、片手：R U' R' U' R U R D R' U' R D' R' U'2 R' U'",
    "両手、最少：L U2 L' U2 L F' L' U' L U Rw U Rw'2 F（14手）",
    "両手：\tx' R' U' F' U R' U' x U R' U' R' U R B R'2",
  ],
  '13': [
    "両手：R U R' F' R U R' U' R' F R2 U' R' U'",
    "片手：R U'2 R' U' R U'2 ",
    "最少：B2 L U L' B2 R D' R D R2（10手）",
  ],
  '14': [
    "両手：R' U L' U2 R U' R' U2 L R U'",
    "両手：L' U R' z R2 U R' U' R2 U D R'",
    "片手：L' U2 L U L' U2 R U' L U R'",
    "最少：B2 R' U' R B2 L' D L' D' L2（10手）",
  ],
  '15': [
    "両手：F R U' R' U' R U R' F' R U R' U' R' F R F'",
    "片手：R2 U' R' U R U' x' U' R' D R' D' R' U R",
    "最少：R2 U' R2 U' R2 U F U F' R2 F U' F'（13手）",
  ],
  '16': [
    "両手：D' R U R' U' D R2 U' R U' R' U R' U R2 U",
    "両手、片手、最少：R U R' y' R2 Uw' R U' R' U R' Uw R2（12手）",
  ],
  '17': [
    "両手：U' R2 U' R U' R U R' U R2 D' U R U' R' D",
    "両手、片手、最少：R'2 Uw' R U' R U R' Uw R2 y R U' R'（12手）",
    "両手：R'2 F2 R U2 R U2 R' F R U R' U' R' F R2",
  ],
  '18': [
    "両手：U R2 U R' U R' U' R U' R2 D U' R' U R D'",
    "両手、最少：R2 Uw R' U R' U' R U'w R'2 F' U F（12手）",
    "片手：\tz U'2 Rw U' R U' R' U Rw' U'2 x' U' R U",
  ],
  '19': [
    "両手：D R' U' R U D' R2 U R' U R U' R U' R2' U'",
    "両手、最少：L' U' L y' R2 Uw R' U R U' R Uw' R'2（12手）",
    "両手、片手：R' U' R y R2 Uw R' U R U' R Uw' R'2",
  ],
  '20': ["両手：R' U R U' R' F' U' F R U R' F R' F' R U' R", "片手、最少：R' U L' U2 R U' R' L U L' U2 R U' L（14手）"],
  '21': [
    "両手：R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'",
    "両手：R U' R' U Lw U F U' R' F' R U' R U Lw' U R'",
    "片手、最少：L U' R U'2 L' U L R' U' R U2 L U R'（14手）",
  ],
}

/** 手順の前に付けた持ち方などの名前の英語(007) */
const algLabelsEn: Record<string, string> = {
  両手: 'Two-handed',
  片手: 'One-handed',
  最少: 'Fewest moves',
  多分割: 'Multi-slice',
}

/** 手順の 1 行を英語にする(「両手、片手：」→「Two-handed, One-handed: 」、「（9手）」→「 (9 moves)」) */
const algLineEn = (line: string) =>
  line
    .replace(
      /^([^：]+)：/,
      (_, labels: string) =>
        `${labels
          .split('、')
          .map((l) => algLabelsEn[l] ?? l)
          .join(', ')}: `,
    )
    .replace(/（(\d+)手）/g, ' ($1 moves)')

/** 英語のページの手順(007)。pll と同じキーで、持ち方の名前と手数だけを英語にしたもの */
export const pllEn: Record<string, string[]> = Object.fromEntries(
  Object.entries(pll).map(([key, lines]) => [key, lines.map(algLineEn)]),
)

export const pllName: Record<string, string> = {
  name1: 'U.a Permutation',
  name2: 'U.b Permutation',
  name3: 'A.a Permutation',
  name4: 'A.b Permutation',
  name5: 'Z Permutation',
  name6: 'H Permutation',
  name7: 'E Permutation',
  name8: 'T Permutation',
  name9: 'V Permutation',
  name10: 'F Permutation',
  name11: 'R.a Permutation',
  name12: 'R.b Permutation',
  name13: 'J.b Permutation',
  name14: 'J.a Permutation',
  name15: 'Y Permutation',
  name16: 'G.a Permutation',
  name17: 'G.b Permutation',
  name18: 'G.d Permutation',
  name19: 'G.c Permutation',
  name20: 'N.b Permutation',
  name21: 'N.a Permutation',
}

/** 図の指定。キーは、移植元の描画先の id */
export const diagrams: Record<string, CubeDiagram> = {
  pll1: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "R2 U R U R' U' R' U' R' U R'",
    arrows: 'U3U5-s7-red,U5U7-s7-red,U7U3-s7-red',
  },
  pll2: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "R U' R U R U R U' R' U' R2",
    arrows: 'U5U3-s7-red,U7U5-s7-red,U3U7-s7-red',
  },
  pll3: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "x' R U' R D2 R' U R D2 R2 x（9手）",
    arrows: 'U2U6-s8-red,U6U8-s8-red,U8U2-s8-red',
  },
  pll4: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "x' R2 D2 R' U' R D2 R' U R' x（9手）",
    arrows: 'U6U2-s8-red,U8U6-s8-red,U2U8-s8-red',
  },
  pll5: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "M' U M'2 U M'2 U M' U2 M'2 U'",
    arrows: 'U1U5-red,U5U1-red,U3U7-red,U7U3-red',
  },
  pll6: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "M'2 U M'2 U2 M'2 U M2",
    arrows: 'U1U7-red,U7U1-red,U3U5-red,U5U3-red',
  },
  pll7: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "x' R U' R' D R U R' D' R U R' D R U' R' D' x",
    arrows: 'U0U6-red,U6U0-red,U2U8-red,U8U2-red',
  },
  pll8: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "R U R' U' R' F R2 U' R' U' R U R' F'",
    arrows: 'U2U8-red,U8U2-red,U3U5-s8-red,U5U3-s8-red',
  },
  pll9: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "R' U R U' R' Fw' U' R U2 R' U' R U' R' Fw R",
    arrows: 'U0U8-red,U8U0-red,U1U5-red,U5U1-red',
  },
  pll10: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",
    arrows: 'U1U7-red,U7U1-red,U2U8-red,U8U2-red',
  },
  pll11: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "R' U2 R U'2 R' F R U R' U' R' F' R2 U'（14手）",
    arrows: 'U0U2-red,U2U0-red,U5U7-red,U7U5-red',
  },
  pll12: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "R U' R' U' R U R D R' U' R D' R' U'2 R' U'",
    arrows: 'U2U8-red,U8U2-red,U1U3-red,U3U1-red',
  },
  pll13: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "R U R' F' R U R' U' R' F R2 U' R' U'",
    arrows: 'U2U8-red,U8U2-red,U5U7-s8-red,U7U5-s8-red',
  },
  pll14: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "R' U L' U2 R U' R' U2 L R U'",
    arrows: 'U0U2-red,U2U0-red,U1U3-s8-red,U3U1-s8-red',
  },
  pll15: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "F R U' R' U' R U R' F' R U R' U' R' F R F'",
    arrows: 'U0U8-red,U8U0-red,U1U3-red,U3U1-red',
  },
  pll16: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "D' R U R' U' D R2 U' R U' R' U R' U R2 U",
    arrows: 'U0U2-s8-red,U2U6-s8-red,U6U0-s8-red,U1U3-s6-blue,U3U7-s6-blue,U7U1-s6-blue',
  },
  pll17: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "U' R2 U' R U' R U R' U R2 D' U R U' R' D",
    arrows: 'U2U0-s8-red,U6U2-s8-red,U0U6-s8-red,U3U1-s6-blue,U7U3-s6-blue,U1U7-s6-blue',
  },
  pll18: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "U R2 U R' U R' U' R U' R2 D U' R' U R D'",
    arrows: 'U0U8-s8-red,U8U6-s8-red,U6U0-s8-red,U1U3-s6-blue,U3U7-s6-blue,U7U1-s6-blue',
  },
  pll19: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "D R' U' R U D' R2 U R' U R U' R U' R2' U'",
    arrows: 'U8U0-s8-red,U6U8-s8-red,U0U6-s8-red,U3U1-s6-blue,U7U3-s6-blue,U1U7-s6-blue',
  },
  pll20: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "R' U R U' R' F' U' F R U R' F R' F' R U' R",
    arrows: 'U0U8-red,U8U0-red,U3U5-red,U5U3-red',
  },
  pll21: {
    view: 'plan',
    width: 80,
    height: 80,
    case: "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'",
    arrows: 'U2U6-red,U6U2-red,U3U5-red,U5U3-red',
  },
}
