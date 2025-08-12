<template>
  <div class="flex w-full flex-col items-stretch gap-4">
    <TitleLink
      class="px-4"
      :to="explorerRoutes.getRootPage()"
      label="Explorer"
      new-tab
    />
    <LoadingWithSlot
      :is-loading="isLoading && isFetching"
      height="350"
    >
      <div class="explorer-wrapper">
        <div class="explorer-info-wrapper">
          <template
            v-if="data && data.getViewModel()"
          >
            <HomeExplorerCard
              v-for="(_, index) in data.getViewModel()"
              :key="index"
              v-bind="data.getViewModel()[index]"
            />
          </template>
        </div>

        <div class="card-default flex flex-col gap-2">
          <div class="qhd:p-8 flex flex-col gap-2 p-4">
            <p class="text-default">
              Total Transactions
            </p>
            <p class="text-default text-3xl font-bold">
              {{ data?.getTotalTransactionCount() }}
            </p>
          </div>
          <BcChartBody
            class="h-full max-h-[245px] min-h-[200px]"
            :high-chart-options="highChartOptions"
          />
        </div>
      </div>
    </LoadingWithSlot>
  </div>
</template>

<script setup lang="ts">
import { BcChartBody } from 'xangle-charts'

import { useGeneralExplorer } from '~/api/service/general.service'
import HomeExplorerCard from '~/components/@pages/home/HomeExplorerCard.vue'
import TitleLink from '~/components/link/TitleLink.vue'
import { useExplorerChart } from '~/composables/useExplorerChart'
import { useMedia } from '~/composables/useMedia'
import { explorerRoutes } from '~/routes'

const { data, isLoading, isFetching } = useGeneralExplorer()
const { chartOptions, highChartOptions } = useExplorerChart({
  useNavigator: false,
  showXYAxis: false,
})

watch(
  () => data.value,
  () => {
    if (data.value) {
      chartOptions.chartDataList = data.value.getTotalTransactionList()
    }
  },
  { immediate: true }
)

const { isMobile } = useMedia()
</script>

<style scoped lang="scss">
.explorer-wrapper {
  @apply grid grid-cols-2 gap-4;

  @include mobile {
    @apply grid-cols-1;
  }

  .explorer-info-wrapper {
    @apply grid grid-cols-2 gap-4;

    @include mobile {
      @apply grid-cols-1;
    }
  }
}
</style>