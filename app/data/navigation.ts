/** 表示名(日本語と英語。007) */
export interface NavLabel {
  ja: string
  en: string
}

export interface NavItem {
  /** 表示名 */
  label: NavLabel
  /** サイト内の日本語のパス(`/` で始まる。英語のページでは /en を付ける)か、外部の URL(`https://` で始まる) */
  to: string
}

export interface NavGroup {
  /** カテゴリ名 */
  label: NavLabel
  /** ドロップダウンに並ぶ項目。順序に意味がある */
  items: NavItem[]
}

/**
 * ヘッダーのメニュー構成。表示名、リンク先、順序は現行サイト(legacy/components/NavBar.vue)と同一にする。
 * 契約は specs/001-site-foundation/contracts/navigation.md を参照。
 */
export const navigation: NavGroup[] = [
  {
    label: { ja: 'F2L', en: 'F2L' },
    items: [
      { label: { ja: 'F2L手順', en: 'F2L Algorithms' }, to: '/f2l/f2l' },
      { label: { ja: '発展形F2L', en: 'Advanced F2L' }, to: '/f2l/f2l-advanced' },
      { label: { ja: 'Winter Variation', en: 'Winter Variation' }, to: '/f2l/winter-variation' },
    ],
  },
  {
    label: { ja: 'OLL', en: 'OLL' },
    items: [
      { label: { ja: 'OLL手順', en: 'OLL Algorithms' }, to: '/oll/oll' },
      { label: { ja: 'COLL', en: 'COLL' }, to: '/oll/coll' },
    ],
  },
  {
    label: { ja: 'PLL', en: 'PLL' },
    items: [
      { label: { ja: 'PLL一覧', en: 'PLL Overview' }, to: '/pll/pll-view' },
      { label: { ja: 'PLLの確率', en: 'PLL Probabilities' }, to: '/pll/pll-chances' },
      { label: { ja: 'PLL手順', en: 'PLL Algorithms' }, to: '/pll/pll' },
      { label: { ja: '2側面判断', en: 'Two-Sided PLL Recognition' }, to: '/pll/two-sided-pll' },
    ],
  },
  {
    label: { ja: 'BLD', en: 'BLD' },
    items: [
      {
        label: { ja: 'ルービックキューブを目隠しで揃えるには', en: 'How to Solve the Cube Blindfolded' },
        to: '/bld/bld-introduction',
      },
      { label: { ja: 'ルービックキューブ目隠しの解法', en: 'Blindfolded Solving Method' }, to: '/bld/bld-method' },
      {
        label: { ja: 'Old Pochmann method(corner)', en: 'Old Pochmann method(corner)' },
        to: '/bld/old-pochmann-corner',
      },
    ],
  },
  {
    label: { ja: 'Megaminx', en: 'Megaminx' },
    items: [
      { label: { ja: 'Megaminx EO', en: 'Megaminx EO' }, to: '/megaminx/megaminx-eo' },
      { label: { ja: 'Megaminx CO', en: 'Megaminx CO' }, to: '/megaminx/megaminx-co' },
      { label: { ja: 'Megaminx EP', en: 'Megaminx EP' }, to: '/megaminx/megaminx-ep' },
      { label: { ja: 'Megaminx CP', en: 'Megaminx CP' }, to: '/megaminx/megaminx-cp' },
      // 006 で足した新しいページ(現行サイトには無い)
      { label: { ja: 'Megaminx PLL', en: 'Megaminx PLL' }, to: '/megaminx/megaminx-pll' },
    ],
  },
  {
    label: { ja: 'FMC', en: 'FMC' },
    // 現行の表記は「最小手数競技の紹介」。ページ本文の「最少手数競技」に合わせて直した(原則 IV の例外、contracts/navigation.md に記録)
    items: [{ label: { ja: '最少手数競技の紹介', en: 'Introduction to Fewest Moves' }, to: '/fmc/intro-fmc' }],
  },
  {
    label: { ja: 'Clock', en: 'Clock' },
    items: [{ label: { ja: 'No-Flip Method', en: 'No-Flip Method' }, to: '/clock/clock-no-flip' }],
  },
  {
    label: { ja: 'Other', en: 'Other' },
    items: [
      { label: { ja: '各種解法', en: '3x3x3 Methods' }, to: '/other/3x3x3-method' },
      { label: { ja: '知っておいてほしいこと', en: 'For Non-Cubers' }, to: '/other/for-non-cubers' },
      { label: { ja: '続ける意味について', en: 'Why Keep Cubing' }, to: '/other/advent-calendar2014' },
      {
        label: { ja: 'ルービックキューブの世界', en: "The World of Rubik's Cube (Japanese)" },
        to: 'https://competition.roudai.net',
      },
      { label: { ja: 'ブログ版ろーだいねっと', en: 'roudai.net Blog (Japanese)' }, to: 'https://blog.roudai.net' },
    ],
  },
  {
    // 現行の表記は `Tooks`。明らかな誤字のため直した(原則 IV の例外、contracts/navigation.md に記録)
    label: { ja: 'Tools', en: 'Tools' },
    items: [
      { label: { ja: 'VisualCube Editor', en: 'VisualCube Editor' }, to: 'https://visualcube.roudai.net/' },
      {
        label: { ja: 'Megaminx Image editor', en: 'Megaminx Image editor' },
        to: 'https://roudai.github.io/MegaminxImageEditor/',
      },
      { label: { ja: 'PLL Trainer', en: 'PLL Trainer' }, to: 'https://roudai.github.io/PLLTrainer/' },
    ],
  },
]

/** GitHub リポジトリの URL(ヘッダーとフッターのアイコンのリンク先) */
export const repositoryUrl = 'https://github.com/roudai/roudainet'
