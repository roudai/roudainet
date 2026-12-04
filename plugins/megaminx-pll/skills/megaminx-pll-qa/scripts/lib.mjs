// Megaminx PLL の計算の共通の処理。megaminx-image は vendor/ に同梱したものを使う(ネットワークも npm install も要らない)。
// 番号と呼び方の決まりは references/stickers.md、用語の定義は references/terms.md。
import { DEFAULT_SCHEME, stickerColors, svg } from './vendor/megaminx-image/index.js'
import { PLL_CASES } from './vendor/megaminx-image/cases/index.js'

export { PLL_CASES, stickerColors, svg }

/** 5 を法とした面・頂点の番号 */
export const mod = (k) => ((k % 5) + 5) % 5

/** 側面 k の上の列の番号:左のコーナー・エッジ・右のコーナー */
export const L = (k) => 11 + 3 * mod(k)
export const E = (k) => 12 + 3 * mod(k)
export const R = (k) => 13 + 3 * mod(k)

/** 面 k の呼び方(図の上での位置) */
export const FACE_NAMES = ['左上', '左下', '下(手前)', '右下', '右上']
/** 頂点 v の呼び方。頂点 v のコーナーは、面 v-1 の右(R(v-1))と面 v の左(L(v)) */
export const VERTEX_NAMES = ['上', '左上', '左下', '右下', '右上']

/** 頂点 v のコーナーの 2 枚(面 v-1 側、面 v 側) */
export const corner = (v) => [R(v - 1), L(v)]

/** 色コードの呼び方(既定の配色の側面の 5 色) */
const COLOR_NAMES = { p: 'ピンク', c: 'クリーム', a: '水色', o: 'オレンジ', l: '緑' }
export const colorName = (c) => COLOR_NAMES[c] ?? c

/** 既定の配色で、側面の面 k の色(揃った状態) */
export const homeColor = (k) => DEFAULT_SCHEME[['BL', 'L', 'F', 'R', 'BR'][mod(k)]]

/** ケース名から、ケースのデータ({ name, group, alg, setup })を引く。無ければ例外 */
export function caseOf(name) {
  const found = PLL_CASES.find((c) => c.name.toLowerCase() === String(name).toLowerCase())
  if (!found) throw new Error(`PLL に無いケース名です: ${name}(例:A1+、E1、H2-、F2–5 の段階は F2+ など)`)
  return found
}

/** ケース名から手順を引く。無ければ例外 */
export const algOf = (name) => caseOf(name).alg

/** 先頭の括弧の AUF(`(U)`、`(U2')` など)を外した手順。記事の判断の図で start の付いたものは、この手順で描く */
export const withoutLeadingAuf = (alg) => alg.replace(/^\(U[0-9]*'?\)\s*/, '')

/** ケースを揃える手順(caseAlg)の図の 26 色。rotate は図の向き(上面を時計回りに回す回数) */
export const colorsOfAlg = (caseAlg, rotate = 0) => stickerColors({ case: caseAlg, rotate })

/** ケース(名前)の図の 26 色 */
export const colorsOf = (name, rotate = 0) => colorsOfAlg(algOf(name), rotate)

/**
 * 図の中の特徴をすべて挙げる(references/terms.md の定義)。
 * 返す要素:{ kind, where, show, inBlock? }。show は、その特徴を図で見せるときに色を残す番号
 * (隣のコーナーの反対側の面のステッカーまで含める)
 */
export function features(s) {
  const out = []
  const same = (...ids) => ids.every((i) => s[i] === s[ids[0]])
  const five = (k) => [R(k - 1), L(k), E(k), R(k), L(k + 1)]
  const bar = (k) => same(L(k), E(k), R(k))
  const blockRight = (k) => same(E(k), R(k)) && same(L(k + 1), E(k + 1)) // 面 k と面 k+1 にまたがる(頂点 k+1)
  const fakeBlockRight = (k) => same(E(k), L(k + 1)) && same(E(k + 1), R(k)) && !same(E(k), R(k))
  const fakeLeft = (k) => same(E(k), R(k - 1)) && !same(E(k), L(k))
  const fakeRight = (k) => same(E(k), L(k + 1)) && !same(E(k), R(k))
  const fakeBar = (k) => fakeLeft(k) && fakeRight(k)
  const vertexWhere = (k) => `${VERTEX_NAMES[mod(k + 1)]}の頂点(${FACE_NAMES[mod(k)]}と${FACE_NAMES[mod(k + 1)]}の面)`
  for (let k = 0; k < 5; k++) {
    const face = `${FACE_NAMES[k]}の面`
    if (bar(k)) out.push({ kind: 'バー', where: face, show: five(k) })
    const left = blockRight(k - 1)
    const right = blockRight(k)
    if (bar(k) && left && right) {
      out.push({
        kind: '3x2ブロック',
        where: `${face}を中心に、${FACE_NAMES[mod(k - 1)]}・${FACE_NAMES[mod(k + 1)]}の面まで`,
        show: [E(k - 1), ...five(k), E(k + 1)],
      })
    } else if (bar(k) && left && !bar(k - 1)) {
      // ブロックの先も バーなら、2 つのバーが繋がった形(U など)で、J とは呼ばない
      out.push({
        kind: 'Jブロック',
        where: `${face}のバーと、${FACE_NAMES[mod(k - 1)]}の面へのブロック`,
        show: [E(k - 1), ...five(k)],
      })
    } else if (bar(k) && right && !bar(k + 1)) {
      out.push({
        kind: '逆Jブロック',
        where: `${face}のバーと、${FACE_NAMES[mod(k + 1)]}の面へのブロック`,
        show: [...five(k), E(k + 1)],
      })
    }
    if (right) out.push({ kind: 'ブロック', where: vertexWhere(k), show: [E(k), R(k), L(k + 1), E(k + 1)] })
    // ペア。ブロックの一部のペアは、記事の数え方ではペアと数えない(ブロックと呼ぶ)ので、inBlock の印を付ける
    if (!bar(k)) {
      if (same(E(k), R(k))) {
        const inBlock = right
        out.push({
          kind: 'ペア',
          where: `${face}の右側${inBlock ? '(ブロックの中)' : ''}`,
          show: [E(k), R(k), L(k + 1)],
          inBlock,
        })
      }
      if (same(E(k), L(k))) {
        const inBlock = left
        out.push({
          kind: 'ペア',
          where: `${face}の左側${inBlock ? '(ブロックの中)' : ''}`,
          show: [R(k - 1), L(k), E(k)],
          inBlock,
        })
      }
    }
    const headlight = (j) => same(L(j), R(j)) && !same(L(j), E(j))
    if (headlight(k)) {
      out.push({ kind: 'ヘッドライト', where: face, show: five(k) })
      // Rブロック:ヘッドライトの片方のコーナーが、隣の面のエッジとペアになっている。ペアのある側で左・右と呼ぶ
      if (same(R(k - 1), E(k - 1)) && !bar(k - 1)) {
        out.push({
          kind: '左Rブロック',
          where: `${face}のヘッドライトと、${FACE_NAMES[mod(k - 1)]}の面のペア`,
          show: [E(k - 1), ...five(k)],
        })
      }
      if (same(L(k + 1), E(k + 1)) && !bar(k + 1)) {
        out.push({
          kind: '右Rブロック',
          where: `${face}のヘッドライトと、${FACE_NAMES[mod(k + 1)]}の面のペア`,
          show: [...five(k), E(k + 1)],
        })
      }
    }
    // 偽ヘッドライト:その面の両側のコーナーの、隣の面の側のステッカー(R(k-1) と L(k+1))が同じ色で、エッジとは違う色。
    // 記事の図にならい、show はその 2 枚だけ
    if (same(R(k - 1), L(k + 1)) && !same(R(k - 1), E(k))) {
      out.push({ kind: '偽ヘッドライト', where: face, show: [R(k - 1), L(k + 1)] })
    }
    // Yペア:1 つのコーナー(頂点 k+1)を挟んで、面 k の左側と面 k+1 の右側にペアがある。どちらもブロック・バーの一部でない
    const loosePairLeft = (j) => same(E(j), L(j)) && !bar(j) && !blockRight(j - 1)
    const loosePairRight = (j) => same(E(j), R(j)) && !bar(j) && !blockRight(j)
    if (loosePairLeft(k) && loosePairRight(k + 1)) {
      out.push({
        kind: 'Yペア',
        where: `${VERTEX_NAMES[mod(k + 1)]}の頂点を挟む(${FACE_NAMES[k]}の面の左側と${FACE_NAMES[mod(k + 1)]}の面の右側)`,
        show: [R(k - 1), L(k), E(k), E(k + 1), R(k + 1), L(k + 2)],
      })
    }
    if (fakeBar(k)) {
      out.push({ kind: '偽バー', where: face, show: five(k) })
      const fl = fakeBlockRight(k - 1)
      const fr = fakeBlockRight(k)
      if (fl && fr) {
        out.push({ kind: '偽3x2ブロック', where: `${face}を中心に`, show: [E(k - 1), ...five(k), E(k + 1)] })
      } else if (fl && !fakeBar(k - 1)) {
        // 偽ブロックの先も偽バーなら、2 つの偽バーが繋がった形(C2 など)で、偽J とは呼ばない
        out.push({
          kind: '偽Jブロック',
          where: `${face}の偽バーと、${FACE_NAMES[mod(k - 1)]}の面への偽ブロック`,
          show: [E(k - 1), ...five(k)],
        })
      } else if (fr && !fakeBar(k + 1)) {
        out.push({
          kind: '偽逆Jブロック',
          where: `${face}の偽バーと、${FACE_NAMES[mod(k + 1)]}の面への偽ブロック`,
          show: [...five(k), E(k + 1)],
        })
      }
    } else {
      if (fakeRight(k)) {
        out.push({
          kind: '偽ペア',
          where: `${face}の右側(${VERTEX_NAMES[mod(k + 1)]}の頂点)`,
          show: [E(k), R(k), L(k + 1)],
        })
      }
      if (fakeLeft(k))
        out.push({ kind: '偽ペア', where: `${face}の左側(${VERTEX_NAMES[k]}の頂点)`, show: [R(k - 1), L(k), E(k)] })
    }
    if (fakeBlockRight(k))
      out.push({ kind: '偽ブロック', where: vertexWhere(k), show: [E(k), R(k), L(k + 1), E(k + 1)] })
  }
  return out
}

/** 面ごとの 3 枚の色の 1 行(例:「左上: クリーム・クリーム・クリーム」) */
export function faceRows(s) {
  return FACE_NAMES.map(
    (n, k) => `${n}: ${[L(k), E(k), R(k)].map((i) => colorName(s[i])).join('・')}  (番号 ${L(k)}・${E(k)}・${R(k)})`,
  )
}

/**
 * ケースを揃える手順(caseAlg)の図で、どのピースがどこへ動くかを求める(AUF のずれを打ち消す)。
 * U を t 回足した状態のうち、動くピースが最も少ないものを選び、図の上の位置に戻して返す。
 * 返す値:{ auf, corners, edges }。corners・edges は、図の位置 → 揃ったときの位置(図の上の位置)
 */
export function permutationOfAlg(caseAlg) {
  const solved = stickerColors({})
  const key = (s, v) => `${s[R(v - 1)]}${s[L(v)]}`
  const cornerHome = new Map([0, 1, 2, 3, 4].map((v) => [key(solved, v), v]))
  const edgeHome = new Map([0, 1, 2, 3, 4].map((k) => [solved[E(k)], k]))
  let best
  for (let t = 0; t < 5; t++) {
    // 図の状態に U を t 回足した状態。case は手順の逆を回すので、手順の前に U' を t 回置く。
    // U を t 回回すと、位置 w に、もとは位置 w+t にあったピースが来る
    const s = stickerColors({ case: `${"U' ".repeat(t)}${caseAlg}` })
    const corners = [0, 1, 2, 3, 4].map((v) => mod(cornerHome.get(key(s, mod(v - t))) + t))
    const edges = [0, 1, 2, 3, 4].map((k) => mod(edgeHome.get(s[E(mod(k - t))]) + t))
    if (corners.some(Number.isNaN) || edges.some(Number.isNaN)) {
      throw new Error('最後の層のピースの入れ替えだけでない手順です(PLL の手順を渡してください)')
    }
    const moved = corners.filter((h, v) => h !== v).length + edges.filter((h, k) => h !== k).length
    if (!best || moved < best.moved) best = { auf: t, corners, edges, moved }
  }
  return best
}

/** ケース名で permutationOfAlg */
export const permutation = (name) => permutationOfAlg(algOf(name))

/** 置換を巡回の文字列にする(例:「上 ↔ 左上」「上 → 左上 → 右下 → 上」) */
export function cycles(perm, names) {
  const seen = new Set()
  const out = []
  for (let i = 0; i < perm.length; i++) {
    if (seen.has(i) || perm[i] === i) continue
    const cyc = []
    for (let j = i; !seen.has(j); j = perm[j]) {
      seen.add(j)
      cyc.push(names[j])
    }
    out.push(cyc.length === 2 ? `${cyc[0]} ↔ ${cyc[1]}` : `${cyc.join(' → ')} → ${cyc[0]}`)
  }
  return out
}

/** 置換から矢印の組を作る(動くピースだけ。向きは「揃えるには from のピースが to へ行く」) */
export const toArrows = (perm, sticker) => perm.flatMap((h, i) => (h === i ? [] : [[sticker(i), sticker(h)]]))

/** 図を U で回しても同じ形になるか(5 回対称。出る確率が 1/720 になる) */
export function isSymmetric(caseAlg) {
  const a = colorsOfAlg(caseAlg, 0)
  const b = colorsOfAlg(caseAlg, 1)
  // 色の付け替え(持ち替えで色が変わる分)を許して、同じ模様かを見る
  const map = new Map()
  for (let i = 11; i <= 25; i++) {
    if (map.has(a[i]) && map.get(a[i]) !== b[i]) return false
    map.set(a[i], b[i])
  }
  return new Set(map.values()).size === map.size
}

// ---- 色からの判定・逆のケース・手数(008) ----
// 手元の状態を「揃った状態 → U を b 回 → ケースの手順の逆 → U を a 回」と表す。
// 揃えるには、U' を a 回(回し始める前)→ 手順 → U' を b 回(回し終わった後)。

/** U を n 回(5 を法とする)にあたる記号。0 回は '' */
export const auf = (n) => ['', 'U', 'U2', "U2'", "U'"][mod(n)]

/** U を n 回の手順の文字列 */
const turns = (n) => Array(mod(n)).fill('U').join(' ')

/** 26 色のうち、側面の上の列(番号 11–25)の 15 枚 */
export const top15 = (s) => s.slice(11, 26)

/** 「揃った状態 → U を b 回 → 手順の逆 → U を a 回」の 26 色 */
export function stateColors(caseAlg, a = 0, b = 0) {
  const start = turns(b)
  return stickerColors({ ...(start ? { start } : {}), case: `${"U' ".repeat(mod(a))}${caseAlg}` })
}

/** 色を言葉で並べるときの面の順番:手前の面から右隣の面へ(手前 → 右下 → 右上 → 左上 → 左下)。値は面の番号 */
export const SEEN_FACES = [2, 3, 4, 0, 1]

/** 言葉で並べた形(手前の面から、各面は左から右の 3 枚 × 5)を、番号 11–25 の順の 15 枚にする */
export function stickersFromSeen(groups) {
  const out = Array(15)
  SEEN_FACES.forEach((k, i) => {
    for (let j = 0; j < 3; j++) out[L(k) - 11 + j] = groups[i][j]
  })
  return out
}

/** 番号 11–25 の順の 15 枚を、言葉で並べる形(手前の面から 3 枚 × 5)にする */
export const seenFromStickers = (stickers) => SEEN_FACES.map((k) => stickers.slice(L(k) - 11, L(k) - 11 + 3))

/** 手前の面から右隣へ並べた側面の色を、面 0–4 の順にする(逆も同じ形で使えるよう、面の番号で置く) */
export function sidesFromSeen(seenSides) {
  const out = Array(5)
  SEEN_FACES.forEach((k, i) => (out[k] = seenSides[i]))
  return out
}

/** 面 0–4 の順の側面の色を、手前の面から右隣への順にする */
export const seenFromSides = (sides) => SEEN_FACES.map((k) => sides[k])

/** 15 枚の色を、側面の色(面 0–4 の順)から面の番号に置き換えた文字列。側面の色に無い色があれば null */
export function faceKey(stickers, sides) {
  const face = new Map(sides.map((c, k) => [c, k]))
  let key = ''
  for (const c of stickers) {
    if (!face.has(c)) return null
    key += face.get(c)
  }
  return key
}

/** 15 枚の色を、出てきた順に a・b・c… と付け替えた文字列(色の名前によらない模様) */
export function patternKey(stickers) {
  const m = new Map()
  let key = ''
  for (const c of stickers) {
    if (!m.has(c)) m.set(c, String.fromCharCode(97 + m.size))
    key += m.get(c)
  }
  return key
}

let table
/**
 * 151 ケース × a × b の状態の対応表(1 回だけ作る)。
 * byFace:faceKey(既定の配色)→ [{ case, a, b }]、byPattern:patternKey → [{ case, a }]、
 * rotates:`ケース/a` → その模様と同じ模様になる図の向き(figure.mjs の --rotate)の一覧、
 * solvedFace:揃った状態に U を n 回の faceKey → n、solvedPattern:揃った状態の patternKey
 */
export function stateTable() {
  if (table) return table
  const solved = stickerColors({})
  const homeSides = [0, 1, 2, 3, 4].map((k) => solved[E(k)])
  const byFace = new Map()
  const byPattern = new Map()
  const rotates = new Map()
  const push = (m, k, v) => (m.has(k) ? m.get(k).push(v) : m.set(k, [v]))
  for (const c of PLL_CASES) {
    const figure = [0, 1, 2, 3, 4].map((r) => patternKey(top15(colorsOfAlg(c.alg, r))))
    for (let a = 0; a < 5; a++) {
      for (let b = 0; b < 5; b++) {
        const s = top15(stateColors(c.alg, a, b))
        push(byFace, faceKey(s, homeSides), { case: c.name, a, b })
        if (b === 0) {
          const p = patternKey(s)
          push(byPattern, p, { case: c.name, a })
          rotates.set(
            `${c.name}/${a}`,
            figure.flatMap((f, r) => (f === p ? [r] : [])),
          )
        }
      }
    }
  }
  const solvedFace = new Map(
    [0, 1, 2, 3, 4].map((n) => [faceKey(top15(stickerColors(n ? { alg: turns(n) } : {})), homeSides), n]),
  )
  const solvedPattern = patternKey(top15(solved))
  table = { byFace, byPattern, rotates, solvedFace, solvedPattern, homeSides }
  return table
}

/** 色の数の誤りを探す(5 色が 3 枚ずつのはず)。誤りの説明、無ければ null */
function countProblem(stickers, sides) {
  const counts = new Map()
  for (const c of stickers) counts.set(c, (counts.get(c) ?? 0) + 1)
  if (sides) {
    if (new Set(sides).size !== 5) return `側面の色が 5 色になっていない(${sides.join('・')})`
    const extra = [...counts.keys()].filter((c) => !sides.includes(c))
    if (extra.length) return `側面の色に無い色がある(${extra.join('・')})`
  }
  if (counts.size !== 5) return `色が ${counts.size} 種類ある(5 種類のはず)`
  const wrong = [...counts].filter(([, n]) => n !== 3)
  if (wrong.length) return `3 枚ずつでない色がある(${wrong.map(([c, n]) => `${c} ${n} 枚`).join('・')})`
  return null
}

/** U の記号(''・U・U2・U2'・U')を、U を何回回すか(0–4)にする */
const turnsOf = (m) => ['', 'U', 'U2', "U2'", "U'"].indexOf(m)

/**
 * 回し始める前の U。手順の先頭の括弧の AUF があれば、それもまとめた 1 つの U にする
 * (回した後は、手順の本体(先頭の括弧の後)から回し始める)
 */
const preAufOf = (name, a) => auf(-a + turnsOf(leadingAuf(algOf(name))))

/**
 * 15 枚の色(番号 11–25 の順)と、側面の色(面 0–4 の順。無くてよい)から、ケースを当てる。
 * 返す値:{ status: 'match' | 'solved' | 'none', matches: [{ case, preAuf, rotate, postAuf? }], auf?, reason? }
 * preAuf は回し始める前に回す U(手順の先頭の括弧の AUF もまとめたもの。回した後は手順の本体から回す)、
 * absorbed はまとめた先頭の括弧の AUF(無ければ '')、postAuf は回し終わった後に回す U(側面の色があるときだけ)。
 * rotate は、今の見え方と同じ模様になる図の向き(figure.mjs の --rotate)
 */
export function identify({ stickers, sides }) {
  if (!Array.isArray(stickers) || stickers.length !== 15 || stickers.some((c) => !c)) {
    throw new Error('色は 15 枚すべてを渡してください')
  }
  if (sides && (sides.length !== 5 || sides.some((c) => !c))) throw new Error('側面の色は 5 つすべてを渡してください')
  const t = stateTable()
  const problem = countProblem(stickers, sides)
  if (problem) return { status: 'none', matches: [], reason: problem }
  if (sides) {
    const key = faceKey(stickers, sides)
    if (t.solvedFace.has(key)) return { status: 'solved', matches: [], auf: auf(-t.solvedFace.get(key)) }
    const hits = t.byFace.get(key) ?? []
    if (!hits.length) return { status: 'none', matches: [], reason: 'どのケースの並びとも一致しない' }
    return {
      status: 'match',
      matches: hits.map((h) => ({
        case: h.case,
        preAuf: preAufOf(h.case, h.a),
        absorbed: leadingAuf(algOf(h.case)),
        rotate: t.rotates.get(`${h.case}/${h.a}`),
        postAuf: auf(-h.b),
      })),
    }
  }
  const key = patternKey(stickers)
  if (key === t.solvedPattern) return { status: 'solved', matches: [], auf: undefined }
  const hits = t.byPattern.get(key) ?? []
  if (!hits.length) return { status: 'none', matches: [], reason: 'どのケースの並びとも一致しない' }
  return {
    status: 'match',
    matches: hits.map((h) => ({
      case: h.case,
      preAuf: preAufOf(h.case, h.a),
      absorbed: leadingAuf(algOf(h.case)),
      rotate: t.rotates.get(`${h.case}/${h.a}`),
    })),
  }
}

/** 手前の面から右隣の向きに m 面先の面の呼び方(m = 0–4) */
export const RELATIVE_FACE_NAMES = ['手前の面', '右下の面(手前の右隣)', '右上の面', '左上の面', '左下の面(手前の左隣)']

/**
 * 回し終わった後の U を、手前のエッジの色で決める表。
 * 手順の本体を回し始める向き(先頭の括弧の AUF があれば、それを回した後。記事の判断の図の「開始の向き」)で、手前のエッジ(番号 18)が
 * 手前の面から右隣の向きに m 面先の面の色なら、回し終わった後に要る U は返す配列の m 番目('' は要らない)
 */
export function postAufByFrontEdge(name) {
  const { homeSides } = stateTable()
  const d = mod(homeSides.indexOf(colorsOfAlg(withoutLeadingAuf(algOf(name)))[E(2)]) - 2)
  return [0, 1, 2, 3, 4].map((m) => auf(d - m))
}

/** postAufByFrontEdge の表を、要らない色から順に「〇〇の面の色 → U」の文にする */
export function postAufText(name) {
  const table = postAufByFrontEdge(name)
  const d = table.indexOf('')
  return [0, 1, 2, 3, 4]
    .map((k) => mod(d + k))
    .map((m) => `${RELATIVE_FACE_NAMES[m]}の色 → ${table[m] || '要らない'}`)
    .join('、')
}

/** 手順の先頭の括弧の AUF(`(U)` なら `U`)。無ければ '' */
export const leadingAuf = (alg) => alg.match(/^\((U[0-9]*'?)\)/)?.[1] ?? ''

/** 手数:先頭の括弧の AUF と持ち替え(x・y・z)を除いた回転記号の数。先頭以外に括弧があれば例外 */
export function moveCount(alg) {
  const body = alg.replace(/^\(U[0-9]*'?\)\s*/, '')
  if (/[()]/.test(body)) throw new Error(`先頭以外に括弧がある手順は、手数の数え方が決まりません: ${alg}`)
  return body
    .trim()
    .split(/\s+/)
    .filter((m) => m && !/^[xyz]/.test(m)).length
}

/** ケースの手順の逆手順で揃うケース(揃った状態に手順を回した状態の模様で引く)。1 つに決まらなければ例外 */
export function inverseCase(name) {
  const { byPattern } = stateTable()
  const s = top15(stickerColors({ alg: algOf(name) }))
  const names = [...new Set((byPattern.get(patternKey(s)) ?? []).map((h) => h.case))]
  if (names.length !== 1) throw new Error(`${name} の逆のケースが 1 つに決まりません(${names.join('・') || 'なし'})`)
  return names[0]
}

// 誤り(ケース名の打ち間違い、読めない手順など)は、スタックトレースでなく一言で出す
process.on('uncaughtException', (e) => {
  console.error(`エラー: ${e.message}`)
  process.exit(1)
})
