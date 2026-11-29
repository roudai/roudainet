// 移植元: legacy/pages/megaminx/megaminx-ep.vue
// 手順の文字列は、data() の値を変換スクリプトでそのまま写した(003 の FR-002)。図の指定は、005 で megaminx-image の形に書き換えた。
// 2026-11-29、コーナー干渉なしの 3 点交換と 4 点交換の手順を、Megaminx Image Editor の PLL(U1±・U2±・Z1〜3)の手順に合わせた(ケース 3・4・11・12)。
// 同じ日、離れた 3 点交換のコーナー干渉ありを直した。移植元では反時計回りの図と手順の文字が別の手順だった。
// 手前と右上のエッジの色を合わせた向きで、残りの 3 つが回る向きで名前を付け、時計回りを R2 U2' R2' U' R2 U2' R2'、
// 反時計回りをその逆手順にした(ケース 5・6)。
// 同じ日、隣り合った 3 点交換の時計回り(コーナー干渉あり)を、反時計回りと同じ J1+ の手順(前後に AUF)にした(ケース 1)。
// 同じ日、4 点交換のコーナー干渉ありを、PLL の T4+ の手順にした(22 手 → 15 手。動かないエッジは右上になる)(ケース 9)。
import type { MegaminxDiagram } from './types'

export const megacase: Record<string, string[]> = {
  '1': ["(U2') R U R' F' R U R' U' R' F R2 U' R' U2"],
  '2': ["R U R' F' R U R' U' R' F R2 U' R' U'"],
  '3': ["R' U' R U' R U R2' U R U' R U' R'"],
  '4': ["(U2') R U R' U R' U' R2 U' R' U R' U R"],
  '5': ["R2 U2' R2' U' R2 U2' R2'"],
  '6': ["R2 U2 R2' U R2 U2 R2'"],
  '7': ["R U R' U2 R' U' R U' R U R2' U R U' R U2' R'"],
  '8': ["R U2 R' U R' U' R2 U' R' U R' U R U2' R U' R'"],
  '9': ["R U R' U R2 U2' R2' U' R2 U2' R2' U2' R U' R'"],
  '10': ["R' U' R' U' R F R' F' U R F' U' F U2 R"],
  '11': ["(U2) R' U2' R' U' R F R' F' U R F' U' F U2' R"],
  '12': ["R' L' U2 L U R BR F U2' BR' U' F'"],
}

export const megacase_view: Record<string, string[]> = {
  '12': ["R' L' U2 L U R BR F U2' BR' U' F'"],
}

/**
 * 図の指定。キーは描画先の id。
 * arrows は、交換されるエッジ(上面のステッカー 2・4・6・8・10)に付ける矢印(揃えるには、矢印の元のエッジが先へ行く)。
 * 手順の後に AUF が要るケースは、AUF のずれを打ち消した動きで描く(Megaminx PLL のページの判断の図と同じ)。
 * ただし、離れた 3 点交換のコーナー干渉あり(megacase5・6)は、手前と右上のエッジの色が合った図の向きのまま、残りの 3 つの動きで描く。
 * 4 点交換のコーナー干渉あり(megacase9)も、右上のエッジの色が合った図の向きのまま、残りの 4 つの動きで描く
 */
export const diagrams: Record<string, MegaminxDiagram> = {
  megacase1: {
    case: "(U2') R U R' F' R U R' U' R' F R2 U' R' U2",
    arrows: [
      [4, 8],
      [6, 4],
      [8, 6],
    ],
  },
  megacase2: {
    case: "R U R' F' R U R' U' R' F R2 U' R' U'",
    arrows: [
      [4, 6],
      [6, 8],
      [8, 4],
    ],
  },
  megacase3: {
    case: "R' U' R U' R U R2' U R U' R U' R'",
    arrows: [
      [4, 8],
      [6, 4],
      [8, 6],
    ],
  },
  megacase4: {
    case: "(U2') R U R' U R' U' R2 U' R' U R' U R",
    arrows: [
      [4, 6],
      [6, 8],
      [8, 4],
    ],
  },
  megacase5: {
    case: "R2 U2' R2' U' R2 U2' R2'",
    arrows: [
      [2, 8],
      [8, 4],
      [4, 2],
    ],
  },
  megacase6: {
    case: "R2 U2 R2' U R2 U2 R2'",
    arrows: [
      [2, 4],
      [4, 8],
      [8, 2],
    ],
  },
  megacase7: {
    case: "R U R' U2 R' U' R U' R U R2' U R U' R U2' R'",
    arrows: [
      [2, 8],
      [4, 2],
      [8, 4],
    ],
  },
  megacase8: {
    case: "R U2 R' U R' U' R2 U' R' U R' U R U2' R U' R'",
    arrows: [
      [2, 4],
      [4, 8],
      [8, 2],
    ],
  },
  megacase9: {
    case: "R U R' U R2 U2' R2' U' R2 U2' R2' U2' R U' R'",
    arrows: [
      [2, 8],
      [8, 2],
      [4, 6],
      [6, 4],
    ],
  },
  megacase10: {
    case: "R' U' R' U' R F R' F' U R F' U' F U2 R",
    arrows: [
      [2, 4],
      [4, 2],
      [6, 8],
      [8, 6],
    ],
  },
  megacase11: {
    case: "(U2) R' U2' R' U' R F R' F' U R F' U' F U2' R",
    arrows: [
      [2, 8],
      [4, 6],
      [6, 4],
      [8, 2],
    ],
  },
  megacase12: {
    case: "R' L' U2 L U R BR F U2' BR' U' F'",
    arrows: [
      [2, 6],
      [4, 8],
      [6, 2],
      [8, 4],
    ],
  },
}
