// 手元のメガミンクスの色から、PLL のケースを当てる(推測でなく、記事の手順で作った状態との完全な一致で)。
// 使い方:
//   node identify.mjs --seen "赤 赤 青 / 黄 緑 黄 / 青 赤 白 / 緑 黄 緑 / 白 白 赤" [--sides "赤 黄 青 緑 白"] [--json]
//     --seen:5 つの側面の上の列の色。手前の面から右隣の面へ(手前 → 右下 → 右上 → 左上 → 左下)、/ で区切る。
//             各面の中は、その面を正面から見て左から右(左のコーナー、エッジ、右のコーナー)
//   node identify.mjs --stickers "11=赤,12=赤,...,25=白" [--sides "..."]
//     --stickers:ステッカーの番号 11–25(references/stickers.md)ごとの色。15 枚すべて
//   --sides:各側面の色(上の列より下の、揃っている部分の色)。--seen と同じく手前の面から右隣へ。
//            省くと、回し終わった後の U は出さない(ケースと、回し始める前の U は決まる)
// 色の名前は自由(赤、red、ピンクなど)。同じ色は同じ書き方にする(書き方が違うと別の色として数える)
import { SEEN_FACES, L, identify, sidesFromSeen, stickersFromSeen, isSymmetric, algOf, FACE_NAMES } from './lib.mjs'

const usage =
  '使い方: node identify.mjs (--seen "左 中 右 / ... (手前の面から右隣へ 5 面)" | --stickers "11=色,...,25=色") [--sides "手前の面から右隣へ 5 色"] [--json]'
const fail = (msg) => {
  console.error(`エラー: ${msg}\n${usage}`)
  process.exit(1)
}

const args = process.argv.slice(2)
let seenArg
let stickersArg
let sidesArg
let json = false
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--seen') seenArg = args[++i]
  else if (args[i] === '--stickers') stickersArg = args[++i]
  else if (args[i] === '--sides') sidesArg = args[++i]
  else if (args[i] === '--json') json = true
  else fail(`知らない引数です: ${args[i]}`)
}
if (!seenArg === !stickersArg) fail('--seen か --stickers のどちらか 1 つを渡してください')

// 色はカンマ(、)で区切ってあればカンマだけで分ける(light blue のような空白を含む色の名前のため)。無ければ空白で分ける
const words = (s) =>
  s
    .trim()
    .split(/[,、]/.test(s) ? /\s*[,、]\s*/ : /\s+/)
    .filter(Boolean)

let stickers
if (seenArg) {
  const groups = seenArg.split('/').map(words)
  if (groups.length !== 5) fail(`--seen は / で 5 つの面に分けてください(今は ${groups.length} つ)`)
  groups.forEach((g, i) => {
    if (g.length !== 3)
      fail(`--seen の ${i + 1} つ目の面(${FACE_NAMES[SEEN_FACES[i]]})の色が ${g.length} 枚です(3 枚のはず)`)
  })
  stickers = stickersFromSeen(groups)
} else {
  stickers = Array(15)
  for (const part of stickersArg.split(',')) {
    const m = part.trim().match(/^(\d+)\s*[=:]\s*(.+)$/)
    if (!m) fail(`--stickers の「${part}」が「番号=色」の形ではありません`)
    const n = Number(m[1])
    if (n < 11 || n > 25) fail(`番号 ${n} は側面の上の列(11–25)ではありません`)
    stickers[n - 11] = m[2].trim()
  }
  const missing = stickers.flatMap((c, i) => (c ? [] : [i + 11]))
  if (missing.length) fail(`--stickers に無い番号があります: ${missing.join(', ')}`)
}

let sides
if (sidesArg) {
  const list = words(sidesArg)
  if (list.length !== 5) fail(`--sides は 5 色にしてください(今は ${list.length} 色)`)
  sides = sidesFromSeen(list)
}

const result = identify({ stickers, sides })
if (json) {
  console.log(JSON.stringify(result, null, 1))
  process.exit(0)
}

const order = SEEN_FACES.map((k) => `${FACE_NAMES[k]} ${L(k)}–${L(k) + 2}`).join('、')
console.log(`受け取った並び:手前の面から右隣へ、各面は左から右(${order})`)
const u = (m) => (m ? `${m}` : '要らない')
if (result.status === 'none') {
  console.log(`どのケースにも当てはまりません:${result.reason}`)
  console.log('色の読み間違い、面の順番(手前の面から右隣へ)や面の中の向き(左から右)の取り違えがないか確かめてください')
} else if (result.status === 'solved') {
  console.log(
    `揃っています${result.auf !== undefined ? `(AUF:${u(result.auf)})` : '(側面の色が無いので、AUF は決まりません)'}`,
  )
} else {
  const name = result.matches[0].case
  console.log(`ケース:${name}`)
  const symmetric = isSymmetric(algOf(name))
  if (symmetric) console.log('5 回対称のケースです。次のどの組を選んでも同じように揃います')
  for (const m of symmetric ? result.matches : result.matches.slice(0, 1)) {
    const parts = [
      m.absorbed
        ? `回し始める前に:${u(m.preAuf)}(手順の先頭の (${m.absorbed}) もまとめた U。回すと、手順の本体を回し始める向きになるので、先頭の (${m.absorbed}) は回さずに本体から回す)`
        : `回し始める前に:${u(m.preAuf)}(回すと、手順を回し始める向きになる)`,
      `今の見え方:figure.mjs ${name} --rotate ${m.rotate[0]} の図と同じ並び${m.rotate.length > 1 ? '(どの向きでも同じ)' : ''}`,
      sides
        ? `回し終わった後に:${u(m.postAuf)}`
        : '回し終わった後の U:側面の色が無いので決まりません(--sides で側面の色を渡す)',
    ]
    console.log(symmetric ? `- ${parts.join('。')}` : parts.join('\n'))
  }
}
