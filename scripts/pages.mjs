// 静的生成の出力に含まれなければならない、移植済みのページのパス。
// 後続の Spec でページを移植したら、ここに追記する(scripts/verify-output.mjs と scripts/verify-parity.mjs が使う)。

/** specs/002-cube-solution-pages の 13 ページ */
export const cubePages = [
  '/pll/pll-view',
  '/pll/pll-chances',
  '/pll/pll',
  '/pll/two-sided-pll',
  '/oll/oll',
  '/oll/coll',
  '/f2l/f2l',
  '/f2l/f2l-advanced',
  '/f2l/winter-variation',
  '/bld/bld-introduction',
  '/bld/bld-method',
  '/bld/old-pochmann-corner',
  '/fmc/intro-fmc',
]

/** specs/003-megaminx-clock-pages の 8 ページ */
export const puzzlePages = [
  '/megaminx/megaminx-eo',
  '/megaminx/megaminx-co',
  '/megaminx/megaminx-ep',
  '/megaminx/megaminx-cp',
  '/clock/clock-no-flip',
]

export const otherPages = ['/other/3x3x3-method', '/other/for-non-cubers', '/other/advent-calendar2014']

/** specs/004-top-page のトップページ */
export const topPages = ['/']

export const migratedPages = [...cubePages, ...puzzlePages, ...otherPages, ...topPages]

/** specs/006-megaminx-pll の新しいページ。本番に無いため、パリティの確認(verify-parity.mjs)の対象にしない */
export const newPages = ['/megaminx/megaminx-pll']

/** specs/007-site-i18n の英語のページ。日本語の全ページの先頭に /en を付けたもの。本番とのパリティの確認の対象にしない */
export const enPages = [...migratedPages, ...newPages].map((page) => (page === '/' ? '/en' : `/en${page}`))

/**
 * 訳の途中の英語のページ(007 の段階の途中だけ使う)。ここにあるページは、verify-i18n.mjs の日本語の残りとリンクの検査から外す。
 * 段階ごとに訳し終えたページを外し、main に入れる時点で空にする(空でなければ verify-i18n.mjs が失敗する)
 */
export const pendingEnPages = []
