<template>
  <LoadingWithSlot
    :is-loading="isLoading && isFetching"
    height="97"
  >
    <div
      v-if="data"
      class="count-card-container w-full gap-4 mobile:gap-2"
    >
      <AnalyticsGradientCard
        label="Total Addresses"
        :value="data.totalAddresses.CNT"
        :icon-src="getGlobalStaticImagesPath('wallet.png')"
      />
      <!-- <AnalyticsGradientCard
        label="Daily Avg Addresses"
        :value="data.averageDAA.CNT"
        :tooltip="TOOLTIP.analytics.avgDAA"
        :icon-src="getGlobalStaticImagesPath('Investor.png')"
      /> -->
      <!-- <AnalyticsGradientCard
        label="Daily Avg Transactions"
        :value="data.averageDailyTx.CNT"
        :tooltip="TOOLTIP.analytics.avgDailyTx"
        :icon-src="getGlobalStaticImagesPath('transaction.png')"
      /> -->
      <!--  TODO: 추후 원복  -->
      <!-- <AnalyticsGradientCard
        label="Price"
        value="-"
        :icon-src="getGlobalStaticImagesPath('candle-chart.png')"
      /> -->
      <AnalyticsGradientCard
        label="Total Transactions"
        :value="data.totalTransactions.CNT"
        :icon-src="getGlobalStaticImagesPath('Investor.png')"
      />
      <AnalyticsGradientCard
        label="Total Contracts"
        :value="data.totalContracts.CNT"
        :icon-src="getGlobalStaticImagesPath('icon-chart-report.png')"
      />
      <AnalyticsGradientCard
        label="Block Number"
        :value="data.blockNumbers.CNT"
        :icon-src="getGlobalStaticImagesPath('icon-blockchain.png')"
      />
    </div>
  </LoadingWithSlot>
</template>
<script setup lang="ts">
import { useAnalyticsGeneral } from '~/api/service/analytics.service'
import AnalyticsGradientCard from '~/components/card/AnalyticsGradientCard.vue'
import { TOOLTIP } from '~/constants/tooltip.constants'

const { data, isLoading, isFetching } = useAnalyticsGeneral('ALL')
</script>

<style scoped lang="scss">
.count-card-container {
  @apply grid grid-cols-4;

  @include mobile {
    @apply grid-cols-1 grid-rows-4;
  }
}
</style>