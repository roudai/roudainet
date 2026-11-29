// `nuxt generate` の出力(.output/public)が、公開物の要件を満たしているかを確認する。
// 要件: specs/001-site-foundation/spec.md の FR-013、FR-014(原則 III)
//       specs/002-cube-solution-pages/spec.md の FR-001、FR-004(移植済みのページと画像)
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'
import { enPages, migratedPages, newPages } from './pages.mjs'

const outputDir = '.output/public'
const legacyAppAds = 'legacy/pages/app-ads.txt'
// Web サイトに含めてはならない、Google 広告の痕跡
const adPatterns = [/adsbygoogle/i, /googlesyndication/i, /google[-_]adsense/i, /google_ad_client/i, /pagead2/i]

const errors = []

if (!existsSync(outputDir)) {
  console.error(`${outputDir} がありません。先に pnpm generate を実行してください。`)
  process.exit(1)
}

// CNAME: 独自ドメインの維持
const cnamePath = join(outputDir, 'CNAME')
if (!existsSync(cnamePath)) {
  errors.push('CNAME がありません')
} else if (readFileSync(cnamePath, 'utf8').trim() !== 'roudai.net') {
  errors.push('CNAME の内容が roudai.net ではありません')
}

// app-ads.txt: アプリの広告配信元の検証用。内容は変更しない
const appAdsPath = join(outputDir, 'app-ads.txt')
if (!existsSync(appAdsPath)) {
  errors.push('app-ads.txt がありません')
} else if (existsSync(legacyAppAds) && !readFileSync(appAdsPath).equals(readFileSync(legacyAppAds))) {
  // legacy/ が残っている間だけ、移植元との同一性を確認する(legacy/ は移行完了後に削除される)
  errors.push(`app-ads.txt が ${legacyAppAds} と一致しません`)
}

// Megaminx PLL のページから落とせる、Claude のスキルの zip(pnpm generate が置く)
if (!existsSync(join(outputDir, 'megaminx', 'megaminx-pll-qa.zip'))) {
  errors.push('megaminx/megaminx-pll-qa.zip がありません(pnpm generate で作られる)')
}

// アクセス解析(Cloudflare Web Analytics): nuxt.config.ts の設定が消えていないこと
const topPage = join(outputDir, 'index.html')
if (existsSync(topPage) && !readFileSync(topPage, 'utf8').includes('static.cloudflareinsights.com/beacon.min.js')) {
  errors.push('index.html に Cloudflare Web Analytics のスクリプトがありません')
}

if (!existsSync(join(outputDir, 'favicon.ico'))) {
  errors.push('favicon.ico がありません')
}

// ads.txt: Web サイトの広告を廃止するため、含めない
if (existsSync(join(outputDir, 'ads.txt'))) {
  errors.push('ads.txt が含まれています(含めてはならない)')
}

// 移植済みのページと新しいページ(006 から)と英語のページ(007 から): すべてのパスの index.html があること(原則 II)
for (const page of [...migratedPages, ...newPages, ...enPages]) {
  if (!existsSync(join(outputDir, page, 'index.html'))) errors.push(`${page} のページ(${page}/index.html)がありません`)
}

// 解法の画像: 移植元と同じファイル名で、内容が同一であること(Constitution 1.1.1)
const imageDirs = [
  { legacy: 'legacy/assets/images/pll', output: 'images/pll', count: 13 },
  { legacy: 'legacy/assets/images/two-sided', output: 'images/two-sided', count: 46 },
]
for (const { legacy, output, count } of imageDirs) {
  const dir = join(outputDir, output)
  const files = existsSync(dir) ? readdirSync(dir) : []
  if (files.length !== count) errors.push(`${output} のファイル数が ${files.length} です(${count} のはず)`)
  // legacy/ が残っている間だけ、移植元との同一性を確認する(legacy/ は移行完了後に削除される)
  if (!existsSync(legacy)) continue
  for (const name of readdirSync(legacy)) {
    const file = join(dir, name)
    if (!existsSync(file)) errors.push(`${output}/${name} がありません`)
    else if (!readFileSync(file).equals(readFileSync(join(legacy, name)))) {
      errors.push(`${output}/${name} が ${legacy}/${name} と一致しません`)
    }
  }
}

// 広告のスクリプト、広告枠、広告用の meta タグが含まれていないこと
const textExtensions = new Set(['.html', '.js', '.mjs', '.css', '.json'])
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })

for (const file of walk(outputDir).filter((f) => textExtensions.has(extname(f)))) {
  const text = readFileSync(file, 'utf8')
  for (const pattern of adPatterns) {
    if (pattern.test(text)) errors.push(`${file} に広告の痕跡があります(${pattern})`)
  }
}

if (errors.length > 0) {
  console.error('出力の検証に失敗しました:')
  for (const message of errors) console.error(`  - ${message}`)
  process.exit(1)
}

console.log(
  `出力の検証に成功しました(CNAME、app-ads.txt、favicon.ico、アクセス解析のスクリプト、移植済みの ${migratedPages.length} ページと新しい ${newPages.length} ページと英語の ${enPages.length} ページ、解法の画像があり、ads.txt と広告の痕跡がない)`,
)
