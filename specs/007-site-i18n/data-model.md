# Data Model: サイトの日本語・英語の2言語化

静的な文とデータの定義のみ。保存するデータは無い。

## 言語(Lang)

- 値:`'ja' | 'en'`
- 決め方:ルートのパスが `/en` か `/en/` で始まれば `en`、それ以外は `ja`(research.md の 3)。保存しない。

## ページの対応

| 日本語のパス | 英語のパス |
|---|---|
| `/` | `/en` |
| `/<パス>` | `/en/<パス>` |

- 全 23 ページが 1 対 1 で対応する。`scripts/pages.mjs` の `enPages` は、`migratedPages` と `newPages` のそれぞれに `/en` を付けたもの。
- `pendingEnPages`:訳の途中の英語のページ(段階の途中だけ使う。`main` に入れる時点で空)。

## UI の文(`app/i18n/ui.ts`)

```text
ui: { ja: Record<UiKey, string>, en: Record<UiKey, string> }
```

- `UiKey` は日英で同じ集合(型で保証する)。例:`comingSoon`(準備中 / Coming soon)、`basics`(基礎知識 / Basics)、`downloadSkill`、`langSwitchLabel` など。
- 日本語の値は、今のページに出ている文と同じにする(パリティ)。

## メニュー(`app/data/navigation.ts`)

```text
NavItem  { label: { ja: string, en: string }, to: string }
NavGroup { label: { ja: string, en: string }, items: NavItem[] }
```

- `to` は日本語のパス(または外部の URL)。英語のページでは `localePath` で `/en` を付ける。外部の URL はそのまま。
- 日本語の表示名・リンク先・順序は今と同じ(001 の contracts/navigation.md)。

## ページの本文

- 各ページの `.vue` の中に、日本語と英語のマークアップを並べて持つ(research.md の 4)。
- 文を持つデータ(`app/data/cube/*.ts`、`app/data/megaminx/{co,cp,eo,ep,pll-stages}.ts` の文の部分)は、同じファイルに英語の値を持つ。手順・ケース名・図の指定は日英で共通。

## Megaminx PLL の英語のデータ

日本語のファイルと同じキー・同じ形(research.md の 5)。

| 英語のファイル | 中身 | 日本語のファイルとの対応 |
|---|---|---|
| `pll-recognition.en.ts` | `pllStageNotesEn: Record<段階, string>` | `pllStageNotes` と同じキー |
| | `pllRecognitionEn: Record<ケース名, string[]>` | `pllRecognition` と同じケース、各ケースの段落の数が同じ |
| | `pllMarkLabelsEn: Record<ケース名, string[]>` | `pllMarks` の各ケースの図の数と同じ数のラベル(図の `show` は日本語のファイルのものを使う) |
| `pll-basics.en.ts` | `pllBasicsIntroEn: string[]`、`pllBasicsEn` | `pllBasicsIntro`・`pllBasics` と同じ行・枠・段落・図の数。図の指定(`pll`・`case`・`rotate`・`show`)は持たず、見出し・段落・図のラベルだけ |

**検証のルール**(`verify-i18n.mjs`):上の「対応」が 1 つでも食い違えば、ケース名(または段階・行の番号)と項目を示して失敗する。日本語が空のところは、英語も空でよい。

## 英語の訳の表

- `skills/megaminx-pll-qa/references/glossary-en.md`(既存)。Megaminx PLL の英語の文は、この表の訳語を使う。表に無い言葉を訳したら、表に足す。
