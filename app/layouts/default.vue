<script setup lang="ts">
import { navigation } from '~/data/navigation'
import { jaPathOf, localePath, useLang } from '~/i18n/lang'

// ページの言語と、相互の言語のページ(007。contracts/i18n.md の「ページの情報」)
const origin = 'https://roudai.net'
const route = useRoute()
const lang = useLang()
// GitHub Pages は末尾の / が無いパスを / 付きへリダイレクトするため、リダイレクトしない形(末尾に /)で書く
const absolute = (path: string) => `${origin}${path.endsWith('/') ? path : `${path}/`}`

// ページの名前(ヘッダーのメニューの表示名)。<title> と、リンクを貼ったときのカード(OGP)に使う
const siteName = 'roudainet'
const siteDescription = {
  ja: 'ルービックキューブの手順、解法その他についてまとめています。',
  en: "Algorithms, methods, and other notes on the Rubik's Cube.",
}
const pageLabel = (ja: string) => {
  const path = ja.length > 1 ? ja.replace(/\/$/, '') : ja
  for (const group of navigation) {
    const item = group.items.find((i) => i.to === path)
    if (item) return item.label
  }
  return undefined
}

useHead(() => {
  const ja = jaPathOf(route.path)
  const label = pageLabel(ja)?.[lang.value]
  const title = label ? `${label} | ${siteName}` : siteName
  return {
    htmlAttrs: { lang: lang.value },
    title,
    meta: [
      { property: 'og:title', content: title },
      { property: 'og:description', content: siteDescription[lang.value] },
      { property: 'og:url', content: absolute(route.path) },
      { property: 'og:type', content: ja === '/' ? 'website' : 'article' },
      { property: 'og:site_name', content: siteName },
      { property: 'og:image', content: `${origin}/images/ogp.png` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:locale', content: lang.value === 'ja' ? 'ja_JP' : 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    link: [
      { rel: 'alternate', hreflang: 'ja', href: absolute(ja) },
      { rel: 'alternate', hreflang: 'en', href: absolute(localePath(ja, 'en')) },
      { rel: 'alternate', hreflang: 'x-default', href: absolute(ja) },
    ],
  }
})
</script>

<template>
  <div>
    <div class="tablet:flex">
      <!-- 現行の `container column is-10`: 769px 以上で 10/12 幅、中央寄せ。最大幅は幅に応じて段階的に変わる -->
      <div
        class="w-full tablet:mx-auto tablet:w-10/12 tablet:flex-none desktop:max-w-[960px] widescreen:max-w-[1152px] fullhd:max-w-[1344px]"
      >
        <AppHeader />
        <div class="content m-3">
          <slot />
        </div>
        <AppFooter />
      </div>
    </div>
  </div>
</template>
