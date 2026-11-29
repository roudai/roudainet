<script setup lang="ts">
import { otherLangPath, useLang, type Lang } from '~/i18n/lang'
import { useT } from '~/i18n/ui'

/**
 * 「EN / 日本語」の言語の切り替え(007。contracts/i18n.md の「切り替え」)。
 * いまの言語の方を選ばれた見た目にし、他方は対応するページへのリンクにする。
 * 押したときはブラウザーの今のハッシュを付けて移る(Megaminx PLL のタブは history.replaceState でハッシュを変えるため、
 * ルーターの値ではなく location.hash を読む)。スクリプトが動かないときは、普通のリンクとしてハッシュ無しで移る
 */
const route = useRoute()
const lang = useLang()
const t = useT()

const options: { lang: Lang; label: string }[] = [
  { lang: 'en', label: 'EN' },
  { lang: 'ja', label: '日本語' },
]

const href = computed(() => otherLangPath(route.path))

const go = (event: MouseEvent) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
  event.preventDefault()
  navigateTo(href.value + window.location.hash)
}

const base = 'block px-2 py-[0.2rem] leading-tight'
</script>

<template>
  <div
    role="group"
    :aria-label="t('langSwitch')"
    class="flex overflow-hidden rounded-[4px] border border-bulma-border text-[0.8125rem] desktop:border-white/50"
  >
    <template v-for="option in options" :key="option.lang">
      <span
        v-if="option.lang === lang"
        aria-current="true"
        :lang="option.lang"
        :class="[base, 'bg-bulma-link text-white']"
        >{{ option.label }}</span
      >
      <a
        v-else
        :href="href"
        :lang="option.lang"
        :hreflang="option.lang"
        :class="[base, 'text-bulma-text hover:bg-black/5 desktop:text-white desktop:hover:bg-[#292929]']"
        @click="go"
        >{{ option.label }}</a
      >
    </template>
  </div>
</template>
