<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core'

import EpTab from '~/components/tab/EpTab.vue'
import { useMedia } from '~/composables/useMedia'
import { routes } from '~/routes'

const { isMobile } = useMedia()

const tabRef = ref<HTMLElement | null>(null)
const isSticky = ref(false)

const top = computed(() => (isMobile.value ? 60 : 76))
const stickyTop = computed(() => top.value + 'px')
const rootMargin = computed(() => -top.value - 1 + 'px 0px 0px 0px')

useIntersectionObserver(
  tabRef,
  ([ { intersectionRatio } ]) => {
    isSticky.value = intersectionRatio < 1
  },
  { threshold: [ 1 ], rootMargin: rootMargin.value }
)

const tabList = [
  {
    label: 'Home',
    value: routes.getContentPage(),
  },
  {
    label: 'Youtube',
    value: routes.getContentPage('youtube'),
  },
  {
    label: 'Event',
    value: routes.getContentPage('event'),
  },
  // {
  //   label: 'Research',
  //   value: routes.getContentPage('research')
  // },
  {
    label: 'Blog',
    value: routes.getContentPage('blog'),
  },
]

const route = useRoute()
const router = useRouter()

const activeTabList = computed(() => {
  return tabList.map((tab) => {
    return {
      ...tab,
      isActive: tab.value === route.path,
    }
  })
})

const goPage = (path: string) => {
  router.push(path)
}
</script>

<template>
  <EpTab
    :tab-list="activeTabList"
    @click-tab="goPage"
    bold
    class="contents-tab"
    :class="[isSticky || 'px-0']"
    :is-sticky="isSticky"
    ref="tabRef"
  />
</template>

<style scoped lang="scss">
.contents-tab {
  @apply sticky z-[4000] overflow-x-auto;
  top: v-bind(stickyTop);

  &::-webkit-scrollbar {
    background: none;
    width: 0;
    height: 0;
  }

  &::-webkit-scrollbar-thumb {
    background: none;
    border-radius: 0;
  }
}
</style>