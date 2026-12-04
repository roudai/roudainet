// 組み立てたスキル megaminx-pll-qa を、Claude Code のプラグインのマーケットプレイスの形に包む(009)。
// 使い方: node scripts/build-pll-plugin.mjs [スキルのフォルダ(既定は .skill-build/megaminx-pll-qa)] [--out 出力先(既定は .skill-build/skill-dist)]
//
// - 先に node scripts/build-pll-skill.mjs で組み立てておく(pnpm generate も組み立てる)。手で書いた元(skills/)は渡せない
// - 出力は skill-dist ブランチの中身そのもの。deploy.yml の skill-dist ジョブが、これを skill-dist ブランチに push する
// - スキルは写すだけで、中身は変えない(zip と同じ)。写した後で元と同じかを確かめる
// - マーケットプレイスとプラグインの定義に version は書かない(使う人の側は skill-dist のコミットで新しい版かを判断する)
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const outIndex = args.indexOf('--out')
const out = resolve(root, outIndex >= 0 ? args.splice(outIndex, 2)[1] : join('.skill-build', 'skill-dist'))
const src = resolve(root, args[0] ?? join('.skill-build', 'megaminx-pll-qa'))

const SKILL = 'megaminx-pll-qa'
const PLUGIN = 'megaminx-pll'
const MARKETPLACE = 'roudai'
const PAGE = 'https://roudai.net/megaminx/megaminx-pll'
const PAGE_EN = 'https://roudai.net/en/megaminx/megaminx-pll'
const REPO = 'https://github.com/roudai/roudainet'
const author = { name: 'roudai', url: 'https://roudai.net' }

const fail = (message) => {
  console.error(`誤り: ${message}`)
  process.exit(1)
}

// 入力を確かめる
const skillMd = join(src, 'SKILL.md')
if (!existsSync(skillMd)) fail(`${skillMd} がありません(先に node scripts/build-pll-skill.mjs で組み立ててください)`)
const text = readFileSync(skillMd, 'utf8')
const name = text.match(/^---\n[\s\S]*?^name:\s*(.+?)\s*$/m)?.[1]
if (name !== SKILL) fail(`SKILL.md の name が ${SKILL} ではありません(${name ?? 'なし'})`)
const release = text.match(/このスキルの版は (.+?)。/)?.[1]
if (!release) fail('SKILL.md に版の表示(「このスキルの版は …」)がありません。組み立てる前の元を渡していませんか')

// 作り直す
rmSync(out, { recursive: true, force: true })
const pluginDir = join(out, 'plugins', PLUGIN)
const skillDir = join(pluginDir, 'skills', SKILL)
mkdirSync(join(out, '.claude-plugin'), { recursive: true })
mkdirSync(join(pluginDir, '.claude-plugin'), { recursive: true })

const description =
  'Answers questions about Megaminx PLL (151 cases) based on the recognition guide on roudai.net. ' +
  'メガミンクスの PLL の質問に、roudai.net の記事の判断基準と計算で答えるスキル。'
const writeJson = (file, value) => writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`)
writeJson(join(out, '.claude-plugin', 'marketplace.json'), {
  name: MARKETPLACE,
  owner: author,
  description: 'Skills from roudai.net. roudai.net のスキル。',
  plugins: [{ name: PLUGIN, source: `./plugins/${PLUGIN}`, description }],
})
writeJson(join(pluginDir, '.claude-plugin', 'plugin.json'), {
  name: PLUGIN,
  description,
  author,
  homepage: PAGE,
  repository: REPO,
})

// スキルを写す。zip と同じく .DS_Store は入れない
const ignored = (path) => path.split(/[\\/]/).pop() === '.DS_Store'
cpSync(src, skillDir, { recursive: true, filter: (path) => !ignored(path) })

writeFileSync(
  join(out, 'README.md'),
  `# roudai.net skills (skill-dist)

このブランチは、[roudai/roudainet](${REPO}) の \`main\` へのデプロイ(\`.github/workflows/deploy.yml\` の \`skill-dist\` ジョブ)が自動で作ります。手で直さないでください。
This branch is generated automatically by the deployment of \`main\` in [roudai/roudainet](${REPO}). Do not edit it by hand.

## megaminx-pll

メガミンクスの PLL の質問に、記事「[Megaminx PLL](${PAGE})」の判断基準と計算で答えるスキル(megaminx-pll-qa)です。
A skill (megaminx-pll-qa) that answers questions about Megaminx PLL based on the recognition guide "[Megaminx PLL](${PAGE_EN})".

### 入れ方 / Install (Claude Code)

\`\`\`text
/plugin marketplace add roudai/roudainet#skill-dist
/plugin install ${PLUGIN}@${MARKETPLACE}
\`\`\`

### 更新 / Update

記事を直すと、このブランチも新しくなります。次のコマンドで更新できます。\`/plugin\` → Marketplaces → ${MARKETPLACE} で自動更新をオンにもできます。
When the article is updated, this branch is updated too. Update with the commands below, or turn on auto-update in \`/plugin\` → Marketplaces → ${MARKETPLACE}.

\`\`\`text
/plugin marketplace update ${MARKETPLACE}
/plugin update ${PLUGIN}@${MARKETPLACE}
\`\`\`

Claude アプリ(claude.ai)では、記事のページから zip を落として、スキルの設定からアップロードしてください。
For the Claude app (claude.ai), download the zip from the article page and upload it in the skill settings.
`,
)

// 写したものが元と同じかを確かめる(.DS_Store は比べない)
const files = (dir) =>
  readdirSync(dir, { recursive: true })
    .map(String)
    .filter((path) => !ignored(path) && statSync(join(dir, path)).isFile())
    .sort()
const before = files(src)
const after = files(skillDir)
if (before.join('\n') !== after.join('\n'))
  fail(`写したスキルのファイルの一覧が元と違います(${relative(root, skillDir)})`)
for (const path of before) {
  if (!readFileSync(join(src, path)).equals(readFileSync(join(skillDir, path))))
    fail(`写したスキルの ${path} が元と違います`)
}

console.log(`作った: ${out}(スキルのファイル ${after.length} 個)`)
console.log(`release: ${release}`)
