<template>
  <Common>
    <Analytics>
      <template #header>
        <PageTitle
          class="p-4"
          title="Analytics"
          description="Utilize the visualized on-chain data dashboard to grasp market trends. (Based on Testnet data.)"
        />
      </template>
      <template #card>
        <!--        <AnalyticsCountCardList />-->
        <AnalyticsGradientCardList />
      </template>
      <template #tab>
        <EpTab
          class="analytics-tab"
          :class="[isSticky || 'px-0']"
          :tab-list="tabList"
          @click-tab="changeTabState"
          bold
          :is-sticky="isSticky"
          ref="tabRef"
        />
      </template>
      <template #chart>
        <div class="grid h-full grid-cols-2 gap-4 mobile:grid-cols-1">
          <ClientOnly>
            <NuxtPage />
          </ClientOnly>
        </div>
      </template>
    </Analytics>
  </Common>
  <!-- <MaintenanceAlert /> -->
</template>
<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core'

import AnalyticsGradientCardList from '~/components/@pages/on-chain/analytics/AnalyticsGradientCardList.vue'
import MaintenanceAlert from '~/components/modal/MaintenanceAlert.vue'
import EpTab from '~/components/tab/EpTab.vue'
import { useMedia } from '~/composables/useMedia'
import { ANALYTICS_TAB_LIST } from '~/constants/analytics.constant'
import Common from '~/layouts/common.vue'
import Analytics from '~/layouts/on-chain/analytics/Analytics.vue'

const route = useRoute()
const router = useRouter()

const { isMobile } = useMedia()

const tabList = ref(ANALYTICS_TAB_LIST)
const changeTabState = (param: string, replace = false) => {
  router.push({ path: `/on-chain/analytics/${param}`, replace: replace })
}

// TODO: 탭 안으로 옮기기?
const tabRef = ref<HTMLElement | null>(null)
const isSticky = ref(false)

const top = computed(() => isMobile.value ? 60 : 76)
const stickyTop = computed(() => top.value + 'px')
const rootMargin = computed(() => -top.value - 1 + 'px 0px 0px 0px')

useIntersectionObserver(
  tabRef,
  ([ { intersectionRatio } ]) => {
    isSticky.value = intersectionRatio < 1
  },
  { threshold: [ 1 ], rootMargin: rootMargin.value }
)

watch(
  () => route.path,
  () => {
    const path = route.path.split('/')
    if (path.length > 0) {
      if (path.at(-1) === 'analytics') {
        tabList.value[0].isActive = true
        changeTabState('overview', true)
      } else {
        tabList.value.forEach((item) => {
          item.isActive = item.value === path.at(-1)
        })
      }
    }
  },
  { immediate: true }
)
</script>

<style scoped lang="scss">
.analytics-tab {
  @apply sticky z-[4000] -my-4 overflow-x-auto;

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