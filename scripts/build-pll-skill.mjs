// Claude アプリ用のスキル megaminx-pll-qa を組み立てて zip にする。
// 使い方: node scripts/build-pll-skill.mjs [出力先(既定は .skill-build)] [--site 静的サイトの出力(.output/public)]
//   --site を付けると、zip をサイトの /megaminx/megaminx-pll-qa.zip にも置く(pnpm generate が付けて動かす。記事のページから落とせる)
//
// - skills/megaminx-pll-qa/ の手で書いた部分(SKILL.md、用語、スクリプト)を写す
// - megaminx-image(node_modules の dist)を scripts/vendor/ に同梱する(アプリで npm install しなくても動くように)
// - 記事(app/data/megaminx/pll-*.ts)から、references/article/ の Markdown と scripts/data/article.json を作る。
//   ケースごとに、手順・記事の判断基準・判断の図に加えて、計算した特徴とピースの動きも書いておく
//   (アプリでコード実行がオフでも、正確に答えられるように)
// - 記事を直したら、これを動かし直して zip を入れ直す
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { pllBasicsEn, pllBasicsIntroEn } from '../app/data/megaminx/pll-basics.en.ts'
import { pllBasics, pllBasicsIntro } from '../app/data/megaminx/pll-basics.ts'
import { pllMarkLabelsEn, pllRecognitionEn, pllStageNotesEn } from '../app/data/megaminx/pll-recognition.en.ts'
import { pllMarks, pllRecognition, pllStageNotes } from '../app/data/megaminx/pll-recognition.ts'
import { pllGroupNotes, pllStages } from '../app/data/megaminx/pll-stages.ts'
import { confusable } from './pll-skill-confusable.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const siteIndex = args.indexOf('--site')
const site = siteIndex >= 0 ? resolve(args.splice(siteIndex, 2)[1]) : undefined
const outRoot = resolve(args[0] ?? join(root, '.skill-build'))
const name = 'megaminx-pll-qa'
const dir = join(outRoot, name)
const PAGE = 'https://roudai.net/megaminx/megaminx-pll'
const PAGE_EN = 'https://roudai.net/en/megaminx/megaminx-pll'

rmSync(dir, { recursive: true, force: true })
rmSync(join(outRoot, `${name}.zip`), { force: true })
mkdirSync(outRoot, { recursive: true })
cpSync(join(root, 'skills', name), dir, { recursive: true })

// 版:記事のデータ・スキルの元・このスクリプトを最後に変えたコミットの日付とハッシュ。SKILL.md に書き込む
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' }).trim()
const inputs = ['app/data/megaminx', 'skills', 'scripts/build-pll-skill.mjs', 'scripts/pll-skill-confusable.mjs']
const last = git('log', '-1', '--format=%cs %h', '--', ...inputs)
// 履歴が浅い(git clone --depth 1)と、入力を変えたコミットが見つからない。版を正しく出せないので止める
if (!last) throw new Error('入力を最後に変えたコミットが見つかりません(履歴が浅い場合は、深く取り直してください)')
const [date, hash] = last.split(' ')
const dirty = git('status', '--porcelain', '--', ...inputs) !== ''
const release = `${date}${dirty ? '+未コミット' : ` (${hash})`}`
{
  const skillMd = join(dir, 'SKILL.md')
  const text = readFileSync(skillMd, 'utf8')
  const marker = '記事の内容は、このスキルを作った時点のもの。'
  if (!text.includes(marker)) throw new Error(`SKILL.md に「${marker}」が見つかりません`)
  writeFileSync(skillMd, text.replace(marker, `このスキルの版は ${release}。記事の内容は、この日付の時点のもの。`))
}

// megaminx-image を同梱する。PNG の書き出し(png.js)は別のパッケージが要るので外す
const lib = join(root, 'node_modules', 'megaminx-image')
const vendor = join(dir, 'scripts', 'vendor', 'megaminx-image')
cpSync(join(lib, 'dist'), vendor, {
  recursive: true,
  filter: (src) => !src.endsWith('.d.ts') && !/[\\/]png\.js$/.test(src),
})
cpSync(join(lib, 'LICENSE'), join(vendor, 'LICENSE'))
const { version } = JSON.parse(execFileSync('node', ['-p', 'JSON.stringify(require("./package.json"))'], { cwd: lib }))
writeFileSync(join(vendor, 'VERSION'), `megaminx-image ${version}(MIT。roudai/megaminx-image の dist を写したもの)\n`)

const {
  E,
  FACE_NAMES,
  PLL_CASES,
  VERTEX_NAMES,
  auf,
  caseOf,
  colorsOfAlg,
  cycles,
  features,
  identify,
  inverseCase,
  isSymmetric,
  leadingAuf,
  moveCount,
  permutationOfAlg,
  postAufByFrontEdge,
  postAufText,
  RELATIVE_FACE_NAMES,
  seenFromSides,
  seenFromStickers,
  sidesFromSeen,
  stateColors,
  stateTable,
  stickerColors,
  stickersFromSeen,
  top15,
  withoutLeadingAuf,
} = await import(pathToFileURL(join(dir, 'scripts', 'lib.mjs')).href)

/** 注釈の中で探す特徴の名前(長い順) */
const KINDS = [
  '偽3x2ブロック',
  '偽逆Jブロック',
  '偽Jブロック',
  '偽ヘッドライト',
  '3x2ブロック',
  '逆Jブロック',
  'Jブロック',
  '左Rブロック',
  '右Rブロック',
  'ヘッドライト',
  '偽ブロック',
  'Yペア',
  '偽バー',
  '偽ペア',
  'ブロック',
  'バー',
  'ペア',
]
const oneLine = (s) => s.replace(/\n/g, '')
// 英語の注釈の改行は空白にする。行末のハイフン(Counter-\nclockwise)はそのままつなげる
const oneLineEn = (s) => s.replace(/-\n/g, '-').replace(/\n/g, ' ')
const fileOf = (label) => `${label.replaceAll('–', '-')}.md`
const stageOf = new Map(pllStages.flatMap((st) => st.cases.map((c, i) => [c, { stage: st, index: i }])))
const warnings = []
// 組み立てを止める誤り(008)。最後(zip を作る前)に 1 件でもあれば、すべてを出して止める
const errors = []
const tabOf = (label) => label.replaceAll('–', '-')

// 英語の記事の文の欠け(contracts/identify.md の止まる条件の 1)
for (const st of pllStages) {
  if (pllStageNotes[st.label] && !pllStageNotesEn[st.label]) errors.push(`段階 ${st.label}:英語の段階の説明が無い`)
  for (const c of st.cases) {
    const ja = pllRecognition[c] ?? []
    const en = pllRecognitionEn[c] ?? []
    if (ja.length !== en.length) errors.push(`${c}:判断基準の段落の数が日本語 ${ja.length}、英語 ${en.length}`)
    const marks = pllMarks[c] ?? []
    const labels = pllMarkLabelsEn[c] ?? []
    if (marks.length !== labels.length)
      errors.push(`${c}:判断の図の数が日本語 ${marks.length}、英語のラベル ${labels.length}`)
    marks.forEach((m, i) => {
      if (m.label && !labels[i]) errors.push(`${c} の図 ${i}:英語のラベルが無い`)
    })
  }
}
if (pllBasicsIntro.length !== pllBasicsIntroEn.length) errors.push('基礎知識:冒頭の段落の数が日本語と英語で違う')
if (pllBasics.length !== pllBasicsEn.length) errors.push('基礎知識:枠の行の数が日本語と英語で違う')
pllBasics.forEach((row, r) =>
  row.forEach((box, b) => {
    const en = pllBasicsEn[r]?.[b]
    if (!en) return errors.push(`基礎知識の ${r} 行目の ${b} 番目の枠:英語が無い`)
    if (box.paragraphs.length !== en.paragraphs.length)
      errors.push(`基礎知識「${box.title}」:段落の数が日本語と英語で違う`)
    if ((box.examples?.length ?? 0) !== (en.examples?.length ?? 0))
      errors.push(`基礎知識「${box.title}」:例の図の数が日本語と英語で違う`)
  }),
)

mkdirSync(join(dir, 'references', 'article'), { recursive: true })

// 基礎知識
{
  const lines = [
    '# 記事:基礎知識',
    '',
    `出典:roudai.net「Megaminx PLL」の「基礎知識」タブ(${PAGE}#basics)。記事のデータから生成したもの。`,
    '',
    ...pllBasicsIntro.flatMap((p) => [p, '']),
  ]
  for (const row of pllBasics) {
    for (const box of row) {
      lines.push(`## ${box.title}`, '', ...box.paragraphs.flatMap((p) => [p, '']))
      for (const ex of box.examples ?? []) {
        const what = ex.pll ? `${ex.pll} の図` : `手順「${ex.case}」で揃う図`
        const cmd = ex.pll
          ? `node scripts/figure.mjs ${ex.pll}${ex.rotate ? ` --rotate ${ex.rotate}` : ''}${ex.show ? ` --show ${ex.show.join(',')}` : ''}`
          : ''
        lines.push(
          `- 例の図:${what}${ex.rotate ? `(rotate ${ex.rotate})` : ''}${ex.show ? `、色を残すステッカー [${ex.show.join(', ')}]` : ''}${ex.label ? `、注釈「${oneLine(ex.label)}」` : ''}${cmd ? `。描くなら \`${cmd}\`` : ''}`,
        )
      }
      if (box.examples?.length) lines.push('')
    }
  }
  writeFileSync(join(dir, 'references', 'article', 'basics.md'), lines.join('\n'))
}

// 基礎知識(英語の記事)。構成は basics.md と同じ。例の図の指定は日本語のデータから、ラベルは英語のデータから
{
  const lines = [
    '# Article: Basics (English)',
    '',
    `Source: the "Basics" tab of "Megaminx PLL" on roudai.net (${PAGE_EN}#basics). Generated from the article data; the text is the operator-reviewed English article.`,
    '',
    ...pllBasicsIntroEn.flatMap((p) => [p, '']),
  ]
  pllBasics.forEach((row, r) =>
    row.forEach((box, b) => {
      const en = pllBasicsEn[r]?.[b]
      if (!en) return
      lines.push(`## ${en.title}`, '', ...en.paragraphs.flatMap((p) => [p, '']))
      ;(box.examples ?? []).forEach((ex, i) => {
        const label = en.examples?.[i]?.label
        const what = ex.pll ? `diagram of ${ex.pll}` : `diagram of the case solved by "${ex.case}"`
        const cmd = ex.pll
          ? `node scripts/figure.mjs ${ex.pll}${ex.rotate ? ` --rotate ${ex.rotate}` : ''}${ex.show ? ` --show ${ex.show.join(',')}` : ''}`
          : ''
        lines.push(
          `- Example: ${what}${ex.rotate ? ` (rotate ${ex.rotate})` : ''}${ex.show ? `, colored stickers [${ex.show.join(', ')}]` : ''}${label ? `, label "${oneLineEn(label)}"` : ''}${cmd ? `. Draw with \`${cmd}\`` : ''}`,
        )
      })
      if (box.examples?.length) lines.push('')
    }),
  )
  writeFileSync(join(dir, 'references', 'article', 'basics.en.md'), lines.join('\n'))
}

// 段階の一覧
{
  const lines = [
    '# 記事:覚える順の 27 段階',
    '',
    `出典:roudai.net「Megaminx PLL」(${PAGE})。覚える順は、さむぶろぐ「Megaminx PLL 全手順会議議事録」`,
    '前編(http://sumblog.net/archives/40859395.html)・後編(http://sumblog.net/archives/40977418.html)による。',
    '段階ごとの詳しい中身(ケースの手順・判断基準・計算した特徴)は cases/ の各ファイル。',
    '',
    '| 順 | 段階 | グループの説明 | ケース(覚える順) | ファイル |',
    '| --- | --- | --- | --- | --- |',
  ]
  pllStages.forEach((st, i) => {
    const group = caseOf(st.cases[0]).group
    lines.push(
      `| ${i + 1} | ${st.label} | ${pllGroupNotes[group]} | ${st.cases.join('・')} | cases/${fileOf(st.label)} |`,
    )
  })
  lines.push('', '## 段階の説明(記事の各タブの冒頭の文)', '')
  // 向きに触れている段階の説明には、向きは必須ではないことを冒頭に添える(答えで「必ずこの向き」と強めないため)。
  // B の向きは判断でなく手順を始める向きなので、そう添える(手順を始める向きは手順の上では要るので「必須ではない」とは書かない)
  const orientationNote = '(向きは判断しやすいように置き方をそろえているだけで、必須ではない)'
  const stageNotePrefix = {
    B: '(ここでの向きは、判断の向きではなく、手順を始める向きの話)',
    R: orientationNote,
    P: orientationNote,
    I: orientationNote,
    K2: orientationNote,
    L: orientationNote,
  }
  for (const st of pllStages) {
    const note = pllStageNotes[st.label]
    lines.push(`- **${st.label}**:${note ? `${stageNotePrefix[st.label] ?? ''}${note}` : '(記事に説明なし)'}`)
  }
  // 英語の記事の段階の説明。向きの前置きは日本語と同じ段階に、英語で添える
  const orientationNoteEn = '(The orientation is only a convention that makes recognition easier; it is not required.)'
  const stageNotePrefixEn = {
    B: '(The orientation here is where the algorithm starts, not an orientation for recognition.)',
    R: orientationNoteEn,
    P: orientationNoteEn,
    I: orientationNoteEn,
    K2: orientationNoteEn,
    L: orientationNoteEn,
  }
  lines.push(
    '',
    '## Stage notes (English article)',
    '',
    `Source: ${PAGE_EN}. Use this text when answering in English.`,
    '',
  )
  for (const st of pllStages) {
    const note = pllStageNotesEn[st.label]
    lines.push(
      `- **${st.label}**: ${note ? `${stageNotePrefixEn[st.label] ? `${stageNotePrefixEn[st.label]} ` : ''}${note}` : '(no note in the article)'}`,
    )
  }
  writeFileSync(join(dir, 'references', 'article', 'stages.md'), lines.join('\n') + '\n')
}

// ケース
const article = { cases: {} }
const summary = []
const edgeNames = FACE_NAMES.map((n) => `${n}の面のエッジ`)
mkdirSync(join(dir, 'references', 'article', 'cases'), { recursive: true })
for (const st of pllStages) {
  const lines = [
    `# 段階 ${st.label}`,
    '',
    `出典:roudai.net「Megaminx PLL」の「${st.label}」タブ(${PAGE}#${tabOf(st.label)})。記事のデータから生成したもの。`,
    `英語の記事:${PAGE_EN}#${tabOf(st.label)}(英語で答えるときは、各ケースの「Recognition (English article)」と図の English label を使う)`,
    '「記事」の項は記事の文章そのまま、「計算」の項は megaminx-image で計算したもの(ケースの図と同じ向き、rotate 0)。',
    '手数の数え方と逆のケースの意味は summary.md。',
    '',
    `段階の説明(記事):${pllStageNotes[st.label] || '(なし)'}`,
    '',
  ]
  for (const caseName of st.cases) {
    const c = caseOf(caseName)
    const { index } = stageOf.get(caseName)
    const labelsEn = pllMarkLabelsEn[caseName] ?? []
    const marks = (pllMarks[caseName] ?? []).map((m, i) => ({ ...m, labelEn: labelsEn[i] ?? '' }))
    let moves
    try {
      moves = moveCount(c.alg)
    } catch (e) {
      errors.push(e.message)
    }
    const preAuf = leadingAuf(c.alg)
    const inverse = inverseCase(caseName)
    const postAuf = postAufByFrontEdge(caseName)
    article.cases[caseName] = { stage: st.label, marks, moves, preAuf, inverse, postAufByFrontEdge: postAuf }
    summary.push({
      stage: st.label,
      name: caseName,
      moves,
      preAuf,
      inverse,
      noAufEdge: RELATIVE_FACE_NAMES[postAuf.indexOf('')],
    })
    const fs = features(colorsOfAlg(c.alg))
    const loose = fs.filter((f) => f.kind === 'ペア' && !f.inBlock).length
    const p = permutationOfAlg(c.alg)
    const fixedCorners = p.corners.map((h, v) => (h === v ? VERTEX_NAMES[v] : null)).filter(Boolean)
    const fixedEdges = p.edges.map((h, k) => (h === k ? FACE_NAMES[k] : null)).filter(Boolean)
    lines.push(
      `## ${caseName}`,
      '',
      `- グループ:${c.group}(${pllGroupNotes[c.group]})。段階 ${st.label} の ${index + 1} 番目に覚える`,
      `- 手順:\`${c.alg}\``,
      `- ケースを作る手順(揃った状態から):\`${c.setup}\``,
      `- 手数:${moves ?? '?'} 手`,
      ...(preAuf ? [`- 回し始める前の AUF:\`${preAuf}\`(手順の先頭の括弧。手数には数えない)`] : []),
      `- 逆のケース(この手順の逆手順で揃うケース):${inverse === caseName ? '自分自身' : inverse}`,
      `- 回し終わった後の U(手順の本体を回し始める向き${preAuf ? `(先頭の \`(${preAuf})\` を回した後)` : ''}で、手前のエッジがどの面の色かで決まる):${postAufText(caseName)}`,
      // 確率は、ほとんどが 1/144 で答えに入れても意味が薄いので、1/720 の 5 回対称のケースだけ書く(ほかは基礎知識の豆知識の枠)
      ...(isSymmetric(c.alg) ? ['- 5 回対称(U で回しても同じ形)のため、出る確率は 1/720'] : []),
      '',
      '### 記事の判断基準',
      '',
      ...((pllRecognition[caseName] ?? []).length
        ? pllRecognition[caseName].flatMap((t) => [t, ''])
        : ['(記事に判断基準の文章なし)', '']),
      '### Recognition (English article)',
      '',
      ...((pllRecognitionEn[caseName] ?? []).length
        ? pllRecognitionEn[caseName].flatMap((t) => [t, ''])
        : ['(no recognition text in the article)', '']),
    )
    if (marks.length) {
      lines.push('### 記事の判断の図', '')
      marks.forEach((m, i) => {
        const caseForMark = m.start ? withoutLeadingAuf(c.alg) : c.alg
        const shown = new Set(m.show)
        const inside = features(colorsOfAlg(caseForMark)).filter((f) => !f.inBlock && f.show.every((n) => shown.has(n)))
        lines.push(
          `${i}. 注釈「${oneLine(m.label ?? '')}」${m.labelEn ? `(English label: "${oneLineEn(m.labelEn)}")` : ''}${m.start ? '(手順の先頭の AUF を回した後の向き)' : ''}。色を残すステッカー [${m.show.join(', ')}]` +
            `${m.arrows ? `、矢印 ${JSON.stringify(m.arrows)}` : ''}。` +
            `図に収まる特徴(計算):${inside.map((f) => `${f.kind}(${f.where})`).join('、') || 'なし(色を見る図)'}。` +
            `描くなら \`node scripts/figure.mjs ${caseName} --mark ${i}\``,
        )
        // 注釈に書いた特徴の名前が、図の中に本当にあるかを確かめる(記事の注釈と計算の食い違いを見つける)。
        // 長い名前から順に注釈の中を探す(「偽逆Jブロック」を「Jブロック」と読まないため)。
        // 「〜と絡まない」「〜の(形の・色の)」の部分は修飾なので、図に無くてよい(「Yペアの形の偽ペア」は偽ペアだけを見る)
        let rest = oneLine(m.label ?? '')
          .replace(/[^、\s]*と絡まない/g, '')
          .replace(/^.*の/, '')
        for (const kind of KINDS) {
          if (!rest.includes(kind)) continue
          rest = rest.replaceAll(kind, '|')
          if (!inside.some((f) => f.kind === kind)) {
            warnings.push(`${caseName} の図 ${i}「${oneLine(m.label ?? '')}」:図の中に ${kind} が見つからない`)
          }
        }
      })
      lines.push('')
    }
    lines.push(
      '### 計算:図の特徴',
      '',
      `ブロック・バーの外のペア:${loose} 個`,
      '',
      ...fs.map((f) => `- ${f.kind}:${f.where}  show [${f.show.join(', ')}]`),
      ...(fs.length ? [] : ['- (なし)']),
      '',
      '### 計算:ピースの動き',
      '',
      `揃えるには、手順のあと U を ${p.auf} 回分ずれている状態として数えた(AUF を除いた動き)。「X → Y」は、図で X にあるピースが揃ったときに Y へ行くこと。`,
      '',
      `- コーナー:${cycles(p.corners, VERTEX_NAMES).join('、') || '動かない'}${fixedCorners.length && fixedCorners.length < 5 ? `(動かない:${fixedCorners.join('・')})` : ''}`,
      `- エッジ:${cycles(p.edges, edgeNames).join('、') || '動かない'}${fixedEdges.length && fixedEdges.length < 5 ? `(動かない:${fixedEdges.join('・')})` : ''}`,
      '',
    )
  }
  writeFileSync(join(dir, 'references', 'article', 'cases', fileOf(st.label)), lines.join('\n'))
}
mkdirSync(join(dir, 'scripts', 'data'), { recursive: true })
writeFileSync(join(dir, 'scripts', 'data', 'article.json'), JSON.stringify(article, null, 1) + '\n')

// 記事の判断基準の「〇〇の逆手順」が、計算した逆のケースと合っているか(FR-016)
{
  const names = new Set(PLL_CASES.map((c) => c.name))
  let checked = 0
  for (const [caseName, paragraphs] of Object.entries(pllRecognition)) {
    for (const text of paragraphs) {
      for (const m of text.matchAll(/([A-Z][0-9]*[+-]?)の逆手順/g)) {
        if (!names.has(m[1])) continue
        checked++
        const computed = article.cases[caseName]?.inverse
        if (computed !== m[1]) {
          errors.push(`${caseName}:記事は「${m[1]}の逆手順」だが、計算した逆のケースは ${computed}(記事の文:${text})`)
        }
      }
    }
  }
  console.log(`逆手順の文:${checked} 件を計算と照合した`)
}

// 一覧(手数・回し始める前の AUF・逆のケース)と、回し終わった後の AUF の決まり
{
  const lines = [
    '# 151 ケースの手数・逆のケース',
    '',
    `記事(${PAGE})の手順から計算したもの。`,
    '',
    '## 手数の数え方',
    '',
    "- 回転記号(R、U2、R2'、BR など)を 1 つ 1 手と数える。",
    '- 手順の先頭の括弧の AUF(`(U)` など)は手数に数えず、「回し始める前の AUF」の列に書く。',
    "- 持ち替え(`y`、`y'`)は数えない(H2+・H2- にある)。",
    '',
    '## 逆のケース',
    '',
    '- そのケースの記事の手順を、逆から(各記号を逆向きにして)回すと揃うケース。ピースの動きが逆になる。',
    '- 「自分自身」は、逆手順でも同じケースが揃う(同じケースの逆向きの動きが、向きと AUF を除いて同じ)。',
    '- 記事の判断基準の「〇〇の逆手順」の文は、この列と一致することを組み立てで確かめている。',
    '',
    '## 回し終わった後の U(手前のエッジの色で決まる)',
    '',
    '- 回し終わった後に U が要るかは、ケースだけでは決まらず、手元の上面が側面の色とどれだけずれているかで決まる。',
    '- 手順の本体を回し始める向き(先頭の括弧の AUF があれば、それを回した後)で、**手前のエッジがどの面の色か**を見れば決まる。図は要らない。',
    '- 下の表の「要らない色」は、回し終わった後の U が要らないときの、手前のエッジの色。',
    "  手前のエッジの色がそこから右隣の向き(手前 → 右下 → 右上 → 左上 → 左下 → 手前)に k 面先の面の色なら、回し終わった後に U' を k 回回す(k = 1:U'、2:U2'、3:U2、4:U)。",
    '- ケースごとの 5 通りの対応は、cases の各ケースの節の「回し終わった後の U」に書いてある。',
    '- 手元の色を伝えてもらえれば、`scripts/identify.mjs`(側面の色つき)も回し終わった後の U まで計算する。',
    '',
    '## 一覧',
    '',
    '| 段階 | ケース | 手数 | 回し始める前の AUF | 逆のケース | 後の U が要らない手前のエッジの色 |',
    '| --- | --- | --- | --- | --- | --- |',
    ...summary.map(
      (r) =>
        `| ${r.stage} | ${r.name} | ${r.moves ?? '?'} | ${r.preAuf ? `\`${r.preAuf}\`` : ''} | ${r.inverse === r.name ? '自分自身' : r.inverse} | ${r.noAufEdge} |`,
    ),
  ]
  writeFileSync(join(dir, 'references', 'article', 'summary.md'), lines.join('\n') + '\n')
}

// 間違えやすい組(記事が比べている箇所だけ。scripts/pll-skill-confusable.mjs)
{
  const caseNames = new Set(PLL_CASES.map((c) => c.name))
  const textOf = (src) => {
    if ('stage' in src) {
      const ja = pllStageNotes[src.stage]
      if (!ja) return errors.push(`間違えやすい組:段階 ${src.stage} の説明が無い`) && null
      return { where: `段階 ${src.stage} の説明`, ja, en: pllStageNotesEn[src.stage] ?? '' }
    }
    if (!caseNames.has(src.case)) return errors.push(`間違えやすい組:ケース ${src.case} が無い`) && null
    const ja = pllRecognition[src.case]?.[src.paragraph]
    const en = pllRecognitionEn[src.case]?.[src.paragraph]
    if (!ja || !en) return errors.push(`間違えやすい組:${src.case} の判断基準の段落 ${src.paragraph} が無い`) && null
    return { where: `${src.case} の判断基準`, ja, en }
  }
  const lines = [
    '# 間違えやすいケースの組',
    '',
    `記事(${PAGE}、英語は ${PAGE_EN})が、2 つのケース・段階を比べている箇所だけを集めた表(判断で取り違えやすい組と、手順を取り違えやすい組)。`,
    '見分け方の答えは、この表の記事の文を土台にする。ここに無い組の見分け方は、それぞれの記事の判断基準を示すだけにし、記事に無い決め手を作らない。',
    '英語で答えるときは English の文を使う。',
    '',
  ]
  const section = (kind, title, note) => {
    const items = confusable.filter((item) => item.kind === kind)
    lines.push(`## ${title}`, '', note, '')
    for (const item of items) {
      lines.push(`### ${item.pair[0]} と ${item.pair[1]}`, '')
      for (const src of item.sources) {
        const t = textOf(src)
        if (!t) continue
        lines.push(`- 出典:${t.where}`, `  - 記事:${t.ja}`, `  - English: ${t.en}`)
      }
      lines.push('')
    }
  }
  for (const item of confusable) {
    if (item.kind !== 'recognition' && item.kind !== 'algorithm')
      errors.push(`間違えやすい組 ${item.pair.join('・')}:kind が不正`)
  }
  section(
    'recognition',
    '判断で取り違えやすい組',
    '見た目が似ていて、判断で取り違えやすい組。見分け方を聞かれたら、この記事の文の決め手で答える。',
  )
  section(
    'algorithm',
    '手順を取り違えやすい組',
    '判断(見た目)は全然違うが、手順の作りが似ていて取り違えやすい組。見分け方の話ではないので、見分け方の答えには使わない。手順の違いを聞かれたときに使う。',
  )
  if (!confusable.length) lines.push('(まだ無い)', '')
  writeFileSync(join(dir, 'references', 'article', 'confusable.md'), lines.join('\n'))
}

// 色からの判定の自己確認(SC-002)。全ケース × 回し始める前 × 回し終わった後の状態を、3 つの形で渡し、元の組が返るか。
// あわせて、返した U と手順で、本当に揃うかを、手順の文字列から作った状態で確かめる
{
  const t0 = Date.now()
  const solvedColors = stickerColors({}).join('')
  const { homeSides } = stateTable()
  const turns = (n) => Array(n).fill('U').join(' ')
  const invert = (alg) =>
    alg
      .replace(/[()]/g, ' ')
      .trim()
      .split(/\s+/)
      .reverse()
      .map((m) => (m.endsWith("'") ? m.slice(0, -1) : `${m}'`))
      .join(' ')
  // 色の名前によらないことを確かめるため、言葉の形では別の名前に付け替える
  const words = new Map(homeSides.map((c, i) => [c, ['赤', 'black', '黄色', 'Blue', 'しろ'][i]]))
  let count = 0
  for (const c of PLL_CASES) {
    const turnsOfLead = ['', 'U', 'U2', "U2'", "U'"].indexOf(leadingAuf(c.alg))
    for (let a = 0; a < 5; a++) {
      for (let b = 0; b < 5; b++) {
        count++
        const s = top15(stateColors(c.alg, a, b))
        // 持ち替え(H2± の y)は、見る向きを戻すために、手順の持ち替えを最後に足して打ち消す
        const rotations = c.alg.split(/\s+/).filter((m) => /^[xyz]/.test(m))
        const made = [turns(b), invert(c.alg), turns(a), ...rotations].filter(Boolean).join(' ')
        if (top15(stickerColors({ alg: made })).join('') !== s.join(''))
          errors.push(`判定の自己確認:${c.name} a=${a} b=${b} の状態が手順と合わない`)
        // 手前のエッジの色で決める回し終わった後の U(手順の本体を回し始める向き = a が先頭の括弧の AUF の回数のとき)
        if (a === turnsOfLead) {
          const m = (homeSides.indexOf(s[E(2) - 11]) - 2 + 5) % 5
          if (postAufByFrontEdge(c.name)[m] !== auf(-b)) {
            errors.push(`判定の自己確認:${c.name} b=${b} で、手前のエッジの色で決めた回し終わった後の U が合わない`)
          }
        }
        const want = (r, withPost) =>
          r.status === 'match' &&
          r.matches.some(
            (m) => m.case === c.name && m.preAuf === auf(turnsOfLead - a) && (!withPost || m.postAuf === auf(-b)),
          )
        const seen = seenFromStickers(s.map((x) => words.get(x)))
        const seenSides = seenFromSides(homeSides.map((x) => words.get(x)))
        const byWords = identify({ stickers: stickersFromSeen(seen), sides: sidesFromSeen(seenSides) })
        const byNumber = identify({ stickers: s, sides: homeSides })
        const noSides = identify({ stickers: s })
        if (!want(byWords, true)) errors.push(`判定の自己確認:${c.name} a=${a} b=${b}(言葉の形)が外れた`)
        if (!want(byNumber, true)) errors.push(`判定の自己確認:${c.name} a=${a} b=${b}(番号の形)が外れた`)
        if (!want(noSides, false)) errors.push(`判定の自己確認:${c.name} a=${a} b=${b}(側面の色なし)が外れた`)
        for (const m of byNumber.matches) {
          // 回し始める前の U は先頭の括弧の AUF をまとめたものなので、手順は本体から回す
          const solve = [
            m.preAuf,
            withoutLeadingAuf(c.alg),
            m.postAuf,
            rotations.length ? invert(rotations.join(' ')) : '',
          ]
            .filter(Boolean)
            .join(' ')
          const after = stickerColors({ start: made, alg: solve }).join('')
          if (after !== solvedColors)
            errors.push(`判定の自己確認:${c.name} a=${a} b=${b} で ${m.preAuf}・手順・${m.postAuf} を回しても揃わない`)
        }
      }
    }
  }
  console.log(`色からの判定の自己確認:${count} 通り(${Date.now() - t0} ms)`)
}

// 全ケースが段階に入っているか
const missing = PLL_CASES.map((c) => c.name).filter((n) => !stageOf.has(n))
if (missing.length) warnings.push(`段階に入っていないケース: ${missing.join(', ')}`)
// 5 回対称のケースの数(記事の基礎知識では 9)
const symmetric = PLL_CASES.filter((c) => isSymmetric(c.alg)).map((c) => c.name)
console.log(`5 回対称(1/720)のケース: ${symmetric.length} 件(${symmetric.join('・')})`)

if (errors.length) {
  for (const e of errors) console.error(`誤り: ${e}`)
  throw new Error(`組み立てを止めた(誤り ${errors.length} 件)`)
}

execFileSync('zip', ['-qr', `${name}.zip`, name, '-x', '*.DS_Store'], { cwd: outRoot })
const count = (d) => readdirSync(d, { recursive: true }).length
console.log(`組み立てた: ${dir}(${count(dir)} 個のファイル)`)
console.log(`zip: ${join(outRoot, `${name}.zip`)}`)
if (site) {
  mkdirSync(join(site, 'megaminx'), { recursive: true })
  cpSync(join(outRoot, `${name}.zip`), join(site, 'megaminx', `${name}.zip`))
  console.log(`サイトに置いた: ${join(site, 'megaminx', `${name}.zip`)}`)
}
console.log(`版: ${release}${dirty ? '(配布する前にコミットする)' : ''}`)
for (const w of warnings) console.warn(`注意: ${w}`)
