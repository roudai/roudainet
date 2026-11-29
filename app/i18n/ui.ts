import { useLang, type Lang } from './lang'

/**
 * ページをまたいで使う UI の短い文(007)。日英で同じキーを持つ。
 * 日本語の値は、今の画面に出ている文と同じにする(日本語のページを変えないため)
 */
const ja = {
  /** 言語の切り替えのまとまりの説明(aria-label) */
  langSwitch: '言語',
  /** まだ書いていないところの表示 */
  comingSoon: '準備中',
} as const

type UiKey = keyof typeof ja

const en: Record<UiKey, string> = {
  langSwitch: 'Language',
  comingSoon: 'Coming soon',
}

const ui: Record<Lang, Record<UiKey, string>> = { ja, en }

/** 今の言語の UI の文を引く関数 */
export function useT() {
  const lang = useLang()
  return (key: UiKey) => ui[lang.value][key]
}
