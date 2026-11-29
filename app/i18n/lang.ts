/**
 * サイトの言語(007)。日本語は今の URL のまま、英語は先頭に /en を付けた URL。
 * 言語は URL の先頭だけで決まり、保存しない(specs/007-site-i18n/contracts/i18n.md)。
 */
export type Lang = 'ja' | 'en'

/** パスの言語。/en か /en/ で始まれば英語 */
export function langOfPath(path: string): Lang {
  return path === '/en' || path.startsWith('/en/') ? 'en' : 'ja'
}

/** 日本語のパス(/en を外したもの。/en は /) */
export function jaPathOf(path: string): string {
  if (langOfPath(path) === 'ja') return path
  const rest = path.slice('/en'.length)
  return rest === '' || rest === '/' ? '/' : rest
}

/**
 * サイト内のパスを、その言語のパスにする。英語なら /en を付ける(/ は /en)。
 * 外部の URL と、拡張子のあるファイル(画像・zip など)のパスはそのまま
 */
export function localePath(path: string, lang: Lang): string {
  if (!path.startsWith('/') || /\.[a-z0-9]+$/i.test(path.split(/[?#]/)[0] ?? '')) return path
  const ja = jaPathOf(path)
  if (lang === 'ja') return ja
  return ja === '/' ? '/en' : `/en${ja}`
}

/** 他方の言語のパス */
export function otherLangPath(path: string): string {
  return localePath(path, langOfPath(path) === 'ja' ? 'en' : 'ja')
}

/** 今のページの言語 */
export function useLang() {
  const route = useRoute()
  return computed<Lang>(() => langOfPath(route.path))
}

/** 今の言語でサイト内のパスを返す関数 */
export function useLocalePath() {
  const lang = useLang()
  return (path: string) => localePath(path, lang.value)
}
