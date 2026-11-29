// 移植元: legacy/pages/megaminx/megaminx-cp.vue
// 手順の文字列は、data() の値を変換スクリプトでそのまま写した(003 の FR-002)。図の指定は、005 で megaminx-image の形に書き換えた。
// 2026-11-29、手順を Megaminx Image Editor の PLL の手順に合わせた(ケースごとの PLL の名前はコメント)。
// 同じ日、隣のコーナーに一周移動の時計回り・反時計回りが、移植元から逆だったため、手順と図を入れ替えた(ケース 12・13)。
// 表示用の書き方(megacase_view)は、エディターの手順と同じになったため無くした。
import type { MegaminxDiagram } from './types'

export const megacase: Record<string, string[]> = {
  '1': ["R' U2' R U' R' F' R U R' U' R' F R U2' R"], // A2+
  '2': ["R' U2 R' F' R U R U' R' F R U R' U2 R"], // A2-
  '3': ["F' R' F R U' R' F' R2 U R' U' R' F R"], // A1+
  '4': ["R' F' R U R U' R2' F R U R' F' R F"], // A1-
  '5': ["F' R2' U2 R U R' U' R U R' U' R U R' U2 R2 F"], // E2
  '6': ["R U R' U R' U' R F' R U R' U' R' F R2 U' R2' U R"], // E1
  '7': ["(U) L' R U2 R' U' R U R' U' R U R' U' R U' R' L"], // E3
  '8': ["R2 U2' R2' U' R2 U2' R' U R' U' R' F R2 U' R' U' R U R' F'"], // K2-
  '9': ["R U R' U2' R U R' U2' R U' R' U2' R U2 R' U' R U2 R'"], // K2+
  '10': ["R2 U2' R2' U' R2 U R2' U' R2 U R2' U' R2 U2' R2'"], // K1-
  '11': ["R2' U2 R2 U R2' U' R2 U R2' U' R2 U R2' U2 R2"], // K1+
  '12': ["F' R U R' U' R' F R U' R U2' R' U R U R' U2' R U2' R'"], // H1-
  '13': ["R U2 R' U2 R U' R' U' R U2 R' U R' F' R U R U' R' F"], // H1+
  '14': ["R2' U2' R2 U R2' U R2 y R2 U R2' U R2 U2' R2'"], // H2-
  '15': ["R2 U2 R2' U' R2 U' R2' y' R2' U' R2 U' R2' U2 R2"], // H2+
}

/**
 * 図の指定。キーは描画先の id。
 * arrows は、動くコーナー(上面のステッカー 1・3・5・7・9)に付ける矢印(揃えるには、矢印の元のコーナーが先へ行く)。
 * 手順の後に AUF が要るケースは、エッジが揃う向きに AUF のずれを打ち消した動きで描く(Megaminx PLL のページの判断の図と同じ)
 */
export const diagrams: Record<string, MegaminxDiagram> = {
  megacase1: {
    case: "R' U2' R U' R' F' R U R' U' R' F R U2' R",
    arrows: [
      [1, 7],
      [3, 1],
      [7, 3],
    ],
  },
  megacase2: {
    case: "R' U2 R' F' R U R U' R' F R U R' U2 R",
    arrows: [
      [1, 3],
      [3, 7],
      [7, 1],
    ],
  },
  megacase3: {
    case: "F' R' F R U' R' F' R2 U R' U' R' F R",
    arrows: [
      [5, 9],
      [7, 5],
      [9, 7],
    ],
  },
  megacase4: {
    case: "R' F' R U R U' R2' F R U R' F' R F",
    arrows: [
      [1, 7],
      [7, 9],
      [9, 1],
    ],
  },
  megacase5: {
    case: "F' R2' U2 R U R' U' R U R' U' R U R' U2 R2 F",
    arrows: [
      [1, 9],
      [3, 7],
      [7, 3],
      [9, 1],
    ],
  },
  megacase6: {
    case: "R U R' U R' U' R F' R U R' U' R' F R2 U' R2' U R",
    arrows: [
      [1, 3],
      [3, 1],
      [7, 9],
      [9, 7],
    ],
  },
  megacase7: {
    case: "(U) L' R U2 R' U' R U R' U' R U R' U' R U' R' L",
    arrows: [
      [1, 7],
      [3, 9],
      [7, 1],
      [9, 3],
    ],
  },
  megacase8: {
    case: "R2 U2' R2' U' R2 U2' R' U R' U' R' F R2 U' R' U' R U R' F'",
    arrows: [
      [1, 9],
      [3, 1],
      [5, 7],
      [7, 3],
      [9, 5],
    ],
  },
  megacase9: {
    case: "R U R' U2' R U R' U2' R U' R' U2' R U2 R' U' R U2 R'",
    arrows: [
      [1, 5],
      [3, 7],
      [5, 3],
      [7, 9],
      [9, 1],
    ],
  },
  megacase10: {
    case: "R2 U2' R2' U' R2 U R2' U' R2 U R2' U' R2 U2' R2'",
    arrows: [
      [1, 5],
      [3, 9],
      [5, 7],
      [7, 3],
      [9, 1],
    ],
  },
  megacase11: {
    case: "R2' U2 R2 U R2' U' R2 U R2' U' R2 U R2' U2 R2",
    arrows: [
      [1, 9],
      [3, 7],
      [5, 1],
      [7, 5],
      [9, 3],
    ],
  },
  megacase12: {
    case: "F' R U R' U' R' F R U' R U2' R' U R U R' U2' R U2' R'",
    arrows: [
      [1, 9],
      [3, 1],
      [5, 3],
      [7, 5],
      [9, 7],
    ],
  },
  megacase13: {
    case: "R U2 R' U2 R U' R' U' R U2 R' U R' F' R U R U' R' F",
    arrows: [
      [1, 3],
      [3, 5],
      [5, 7],
      [7, 9],
      [9, 1],
    ],
  },
  megacase14: {
    case: "R2' U2' R2 U R2' U R2 y R2 U R2' U R2 U2' R2'",
    arrows: [
      [1, 7],
      [3, 9],
      [5, 1],
      [7, 3],
      [9, 5],
    ],
  },
  megacase15: {
    case: "R2 U2 R2' U' R2 U' R2' y' R2' U' R2 U' R2' U2 R2",
    arrows: [
      [1, 5],
      [3, 7],
      [5, 9],
      [7, 1],
      [9, 3],
    ],
  },
}
