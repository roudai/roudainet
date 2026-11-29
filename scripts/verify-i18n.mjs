// 英語のページ(007)の検証。`pnpm generate` の後に `pnpm verify` から実行する。
// 契約: specs/007-site-i18n/contracts/i18n.md の「検証」
//   1. 英語のページの本文の文字と alt・title・aria-label の値に、日本語(ひらがな・カタカナ・漢字)が残っていない
//   2. 英語のページのサイト内のリンクが /en で始まる(ファイルへのリンクを除く)
//   3. 全ページの <html lang> と hreflang の 3 つの link
//   4. Megaminx PLL の日本語のデータと英語のデータが対応している
// 訳の途中のページ(scripts/pages.mjs の pendingEnPages)は 1・2 から外すが、main に入れる時点で空にするため、
// 空でなければ失敗にする(research.md の 9)。
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { enPages, migratedPages, newPages, pendingEnPages } from './pages.mjs'

const outputDir = '.output/public'
const origin = 'https://roudai.net'
const errors = []

/** すべての英語のページで許す日本語(言語の切り替えの「日本語」) */
const allowedEverywhere = ['日本語']

/**
 * ページごとに、英語のページでも日本語のまま残す文字列(日本語の出典の題名など)。
 * キーは英語のページのパス
 */
const allowedJapanese = {}

const japanese = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]+/gu

const fileOf = (page) => join(outputDir, page, 'index.html')
const absolute = (path) => `${origin}${path.endsWith('/') ? path : `${path}/`}`
const enOf = (page) => (page === '/' ? '/en' : `/en${page}`)

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
const decode = (text) =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name) => {
    if (name[0] === '#') {
      const code = name[1] === 'x' || name[1] === 'X' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10)
      return String.fromCodePoint(code)
    }
    return entities[name.toLowerCase()] ?? whole
  })

/** body の中の、人が読む文字(本文の文字と alt・title・aria-label の値) */
function readableText(html) {
  const body = (/<body[^>]*>([\s\S]*)<\/body>/i.exec(html)?.[1] ?? html)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
  const attributes = [...body.matchAll(/\s(?:alt|title|aria-label)="([^"]*)"/gi)].map((m) => decode(m[1]))
  const text = decode(body.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ')
  return [text, ...attributes].join(' / ')
}

// 1・2: 英語のページの日本語とリンク
const pending = new Set(pendingEnPages)
if (pending.size > 0) errors.push(`訳の途中のページが残っています(pendingEnPages: ${pendingEnPages.join(' ')})`)
for (const page of enPages) {
  if (pending.has(page) || !existsSync(fileOf(page))) continue
  const html = readFileSync(fileOf(page), 'utf8')

  let text = readableText(html)
  for (const allowed of [...allowedEverywhere, ...(allowedJapanese[page] ?? [])]) text = text.replaceAll(allowed, ' ')
  for (const match of text.matchAll(japanese)) {
    const from = Math.max(0, match.index - 20)
    errors.push(
      `${page}: 日本語が残っています「${match[0]}」(…${text.slice(from, match.index + match[0].length + 20)}…)`,
    )
  }

  const body = /<body[^>]*>([\s\S]*)<\/body>/i.exec(html)?.[1] ?? html
  for (const [tag, href] of body.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>/gi)) {
    // 言語の切り替え(hreflang="ja")は、日本語のページへのリンクでよい
    if (/\bhreflang="ja"/.test(tag)) continue
    const path = decode(href).split(/[?#]/)[0]
    if (!path.startsWith('/') || /\.[a-z0-9]+$/i.test(path)) continue
    if (path !== '/en' && !path.startsWith('/en/')) errors.push(`${page}: 日本語のページへのリンクがあります(${href})`)
  }
}

// 3: <html lang> と hreflang
for (const ja of [...migratedPages, ...newPages]) {
  for (const [page, lang] of [
    [ja, 'ja'],
    [enOf(ja), 'en'],
  ]) {
    if (!existsSync(fileOf(page))) continue
    const html = readFileSync(fileOf(page), 'utf8')
    if (!new RegExp(`<html[^>]*\\blang="${lang}"`).test(html))
      errors.push(`${page}: <html lang="${lang}"> がありません`)
    const expected = { ja: absolute(ja), en: absolute(enOf(ja)), 'x-default': absolute(ja) }
    for (const [hreflang, href] of Object.entries(expected)) {
      if (!html.includes(`<link rel="alternate" hreflang="${hreflang}" href="${href}">`)) {
        errors.push(`${page}: hreflang="${hreflang}" の link(${href})がありません`)
      }
    }
  }
}

// 4: Megaminx PLL の日英の対応
const enRecognition = 'app/data/megaminx/pll-recognition.en.ts'
const enBasics = 'app/data/megaminx/pll-basics.en.ts'
if (!existsSync(enRecognition) || !existsSync(enBasics)) {
  errors.push(`Megaminx PLL の英語のデータがありません(${enRecognition}、${enBasics})`)
} else {
  const ja = await import('../app/data/megaminx/pll-recognition.ts')
  const en = await import(`../${enRecognition}`)
  const jaBasics = await import('../app/data/megaminx/pll-basics.ts')
  const enB = await import(`../${enBasics}`)
  const where = 'Megaminx PLL'

  const sameKeys = (label, a, b) => {
    const missing = Object.keys(a).filter((k) => !(k in b))
    const extra = Object.keys(b).filter((k) => !(k in a))
    if (missing.length) errors.push(`${where} ${label}: 英語に無いキー ${missing.join(' ')}`)
    if (extra.length) errors.push(`${where} ${label}: 日本語に無いキー ${extra.join(' ')}`)
  }
  /** 日本語が空でなければ英語も空でない、日本語が空なら英語も空 */
  const sameFilled = (label, a, b) => {
    if (Boolean(a?.trim()) !== Boolean(b?.trim())) errors.push(`${where} ${label}: 日本語と英語の片方だけが空です`)
  }

  sameKeys('段階の説明', ja.pllStageNotes, en.pllStageNotesEn)
  for (const [stage, note] of Object.entries(ja.pllStageNotes))
    sameFilled(`段階の説明 ${stage}`, note, en.pllStageNotesEn[stage])

  sameKeys('判断基準', ja.pllRecognition, en.pllRecognitionEn)
  for (const [name, paragraphs] of Object.entries(ja.pllRecognition)) {
    const enParagraphs = en.pllRecognitionEn[name] ?? []
    if (paragraphs.length !== enParagraphs.length) {
      errors.push(
        `${where} 判断基準 ${name}: 段落の数が違います(日本語 ${paragraphs.length}、英語 ${enParagraphs.length})`,
      )
    }
  }

  sameKeys('判断の図', ja.pllMarks, en.pllMarkLabelsEn)
  for (const [name, marks] of Object.entries(ja.pllMarks)) {
    const labels = en.pllMarkLabelsEn[name] ?? []
    if (marks.length !== labels.length) {
      errors.push(`${where} 判断の図 ${name}: 図の数が違います(日本語 ${marks.length}、英語 ${labels.length})`)
      continue
    }
    marks.forEach((mark, i) => sameFilled(`判断の図 ${name} の ${i + 1} 枚目のラベル`, mark.label, labels[i]))
  }

  if (jaBasics.pllBasicsIntro.length !== enB.pllBasicsIntroEn.length) {
    errors.push(`${where} 基礎知識の最初の一言: 段落の数が違います`)
  }
  if (jaBasics.pllBasics.length !== enB.pllBasicsEn.length) {
    errors.push(
      `${where} 基礎知識: 行の数が違います(日本語 ${jaBasics.pllBasics.length}、英語 ${enB.pllBasicsEn.length})`,
    )
  } else {
    jaBasics.pllBasics.forEach((row, r) => {
      const enRow = enB.pllBasicsEn[r]
      if (row.length !== enRow.length) {
        errors.push(`${where} 基礎知識 ${r + 1} 行目: 枠の数が違います`)
        return
      }
      row.forEach((box, b) => {
        const enBox = enRow[b]
        const at = `${where} 基礎知識「${box.title}」`
        if (!enBox.title?.trim()) errors.push(`${at}: 英語の見出しがありません`)
        if (box.paragraphs.length !== enBox.paragraphs.length) errors.push(`${at}: 段落の数が違います`)
        if ((box.examples ?? []).length !== (enBox.examples ?? []).length) errors.push(`${at}: 例の図の数が違います`)
        ;(box.examples ?? []).forEach((ex, i) =>
          sameFilled(`${at} の例の図 ${i + 1} のラベル`, ex.label, enBox.examples?.[i]?.label),
        )
      })
    })
  }
}

if (errors.length > 0) {
  console.error('英語のページの検証に失敗しました:')
  for (const message of errors) console.error(`  - ${message}`)
  process.exit(1)
}

console.log(
  `英語のページの検証に成功しました(英語の ${enPages.length - pending.size} ページの日本語の残りとリンク、全ページの言語の情報${
    pending.size ? `。訳の途中の ${pending.size} ページは日本語とリンクの検査から外した` : ''
  })`,
)
