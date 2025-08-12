<template>
  <div
    v-if="data"
    :class="
      data.tableHelper.wide || data.seriesHelper.wide
        ? 'wide'
        : 'design-container'
    "
  >
    <div class="design-container-inner card-default">
      <LoadingWithSlot
        :is-loading="isLoading && isFetching"
        height="600"
      >
        <div
          class="relative flex h-full w-full flex-col gap-4 p-4 qhd:p-8"
          :class="[isBlur0gChart && 'select-none']"
        >
          <p class="text-lg font-bold mobile:text-base qhd:text-xl">
            {{ data.title }}
          </p>
          <div
            :class="[
              'flex flex-col gap-4',
              { 'pointer-events-none opacity-20 blur': isBlur0gChart },
            ]"
          >
            <div
              v-if="data.isTable"
              class="flex justify-end"
            >
              <BcPeriodPicker
                class="period-picker !w-fit"
                :period-list="ANALYTIC_TABLE_DATA_GROUP_LIST"
                :default-selected-period="period"
                @get-period="setPeriod"
              />
            </div>
            <div
              v-else-if="!data.isIndicator"
              class="flex flex-wrap justify-between gap-2"
            >
              <div class="flex gap-2">
                <EpDropdown
                  v-model="period"
                  :option-list="ANALYTIC_CHART_DATA_GROUP_LIST"
                />
                <EpDropdown
                  v-model="chartOptions.yAxisOptions.right.type"
                  :option-list="ANALYTIC_CHART_YAXIS_TYPE_LIST"
                />
              </div>
              <BcPeriodPicker
                v-if="isDesktop"
                :default-selected-period="
                  chartOptions.viewPeriodOptions.selectedViewPeriod
                "
                width="306px"
                @get-period="setPeriod"
              />
            </div>
            <AnalyticsTable
              v-if="data.isTable"
              :headers="data.tableData.headers"
              :items="data.tableData.items"
              :table-helper="data.tableHelper"
            />
            <template v-else>
              <BcChartBody
                v-if="!data.isIndicator"
                class="!h-[300px] !max-h-[300px]"
                :high-chart-options="highChartOptions"
              />
              <BcPeriodPicker
                v-if="isMobile && !data.isIndicator"
                :default-selected-period="
                  chartOptions.viewPeriodOptions.selectedViewPeriod
                "
                width="100%"
                @get-period="setPeriod"
              />
              <AnalyticsMetricTable
                :headers="data.metricInfo.headers"
                :items="data.metricInfo.items"
                :is-indicator="data.isIndicator"
              />
            </template>
            <div
              v-if="!data.isIndicator"
              class="flex min-h-0 grow flex-col gap-1"
            >
              <p class="text-xs font-bold text-default">
                Description
              </p>
              <p class="text-xs text-default/80">
                {{ data.description }}
              </p>
            </div>
          </div>
          <span
            v-if="isBlur0gChart"
            class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-[32px] font-bold leading-tight text-dark/40 mobile:text-[24px]"
          >Coming soon</span>
          <!--          <p-->
          <!--            v-if="!data.isIndicator"-->
          <!--            class="text-xs font-bold text-default"-->
          <!--          >-->
          <!--            {{ data.source }}-->
          <!--          </p>-->
        </div>
      </LoadingWithSlot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { BcChartBody } from 'xangle-charts'
import { BcPeriodPicker } from 'xangle-ui'

import {
  type AnalyticsApiKey,
  useAnalyticsService,
} from '~/api/service/analytics.service'
import AnalyticsMetricTable from '~/components/@pages/on-chain/analytics/AnalyticsMetricTable.vue'
import AnalyticsTable from '~/components/@pages/on-chain/analytics/AnalyticsTable.vue'
import EpDropdown from '~/components/dropdown/EpDropdown.vue'
import { useExplorerChart } from '~/composables/useExplorerChart'
import { useMedia } from '~/composables/useMedia'
import { useTranslator } from '~/composables/useTranslator'
import {
  ANALYTIC_CHART_DATA_GROUP_LIST,
  ANALYTIC_CHART_YAXIS_TYPE_LIST,
  ANALYTIC_TABLE_DATA_GROUP_LIST,
} from '~/constants/analytics.constant'
import { chartPeriodType, yAxisLeftScaleType } from '~/types/period.type'

interface IProps {
  apiUrl: string;
}

const props = defineProps<IProps>()
const { chartOptions, highChartOptions } = useExplorerChart({
  useNavigator: true,
  showXYAxis: true,
})
const { isDesktop, isMobile } = useMedia()
const { translate } = useTranslator()

const period = ref<chartPeriodType>(chartPeriodType.DAILY)
const scale = ref<string>(yAxisLeftScaleType.LINEAR)
const { data, isLoading, isFetching } =
  useAnalyticsService[props.apiUrl as AnalyticsApiKey](period)

watch(
  () => data.value,
  () => {
    if (!data.value) return
    chartOptions.viewPeriodOptions.selectedViewPeriod =
      data.value.seriesHelper.selectedPeriod
    chartOptions.chartDataList = data.value.chartData.map((ele) => {
      return {
        ...ele,
        name: translate(`analytics.${data.value.title}.${ele.name}`),
      }
    })
    chartOptions.yAxisOptions.right.type = scale.value
    chartOptions.yAxisOptions.right.unit = data.value.seriesHelper.unit
  },
  { deep: true, immediate: true }
)

watch(
  () => period.value,
  () => {
    switch (period.value) {
      case 'DAILY':
        chartOptions.tooltipOptions.dataGroup = 'day'
        break
      case 'WEEKLY':
        chartOptions.tooltipOptions.dataGroup = 'week'
        break
      case 'MONTHLY':
        chartOptions.tooltipOptions.dataGroup = 'month'
        break
    }
  }
)

const setPeriod = (item: {
  selectedTab: string;
  start: string;
  end: string;
}) => {
  if (data.value?.isTable) {
    period.value = item.selectedTab as chartPeriodType
  } else {
    chartOptions.viewPeriodOptions.selectedViewPeriod = item.selectedTab
    chartOptions.viewPeriodOptions.stDate = item.start
    chartOptions.viewPeriodOptions.endDate = item.end
  }
}

const isBlur0gChart = computed(() => {
  const blurApiList = [
    '/analytics/overview/tvl',
    '/analytics/overview/price',
    '/analytics/token/price',
    '/analytics/token/marketcap',
    '/analytics/token/trading-volume',
    '/analytics/token/circulating-supply',
    '/analytics/token/burned',
    '/analytics/network/tvl',
    '/analytics/network/burned',
    '/analytics/network/block-interval',
    '/analytics/network/block-creation',
    '/analytics/user/unique-addresses',
    '/analytics/transaction-gas/average-gas-price',
    '/analytics/transaction-gas/transaction-fees',
    '/analytics/transaction-gas/gas-used',
    '/analytics/revenue/fee-revenue',
    '/analytics/valuation/psr',
    '/analytics/valuation/marketcap-per-tvl',
    '/analytics/valuation/rot',
  ]
  return blurApiList.includes(props.apiUrl)
})
</script>

<style scoped lang="scss">
.design-container {
  .design-container-inner {
    @apply h-full;
  }

  @include mobile {
    @apply w-full;

    .design-container-inner {
      border: none !important;
      padding: 0 !important;
    }
  }
}

.wide {
  @apply col-span-2;

  @include mobile {
    @apply w-full py-2 col-span-1;
  }

  .design-container-inner {
    padding: 0 !important;
    border: none !important;
  }
}
</style>