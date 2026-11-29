<script setup lang="ts">
import { useLang } from '~/i18n/lang'
// 移植元: legacy/pages/megaminx/megaminx-eo.vue
import { megacase, diagrams } from '~/data/megaminx/eo'

const lang = useLang()
</script>

<template>
  <div>
    <template v-if="lang === 'ja'">
      <h2>Megaminx EO</h2>
      <h3>2つ反転</h3>
      <h4>隣り合った2つ反転</h4>
      <MegaminxView image="megacase1" :algorithm="megacase[1]" :diagram="diagrams['megacase1']" />
      <h4>離れた2つ反転</h4>
      <MegaminxView image="megacase2" :algorithm="megacase[2]" :diagram="diagrams['megacase2']" />
      <h2>4つ反転</h2>
      <MegaminxView image="megacase3" :algorithm="megacase[3]" :diagram="diagrams['megacase3']" />
    </template>
    <template v-else>
      <h2>Megaminx EO</h2>
      <h3>2 flipped edges</h3>
      <h4>2 adjacent flipped edges</h4>
      <MegaminxView image="megacase1" :algorithm="megacase[1]" :diagram="diagrams['megacase1']" />
      <h4>2 non-adjacent flipped edges</h4>
      <MegaminxView image="megacase2" :algorithm="megacase[2]" :diagram="diagrams['megacase2']" />
      <h2>4 flipped edges</h2>
      <MegaminxView image="megacase3" :algorithm="megacase[3]" :diagram="diagrams['megacase3']" />
    </template>
  </div>
</template>
