<template>
  <AnalyticsChart
    v-for="api in ANALYTICS_ACCOUNT_WALLET_API"
    :key="api"
    :api-url="api"
  />
</template>

<script setup lang="ts">
import AnalyticsChart from '~/components/@pages/on-chain/analytics/AnalyticsChart.vue'
import { useMeta } from '~/composables/useMeta'
import { ANALYTICS_ACCOUNT_WALLET_API, ANALYTICS_NETWORK_API } from '~/constants/analytics.constant'

useMeta({ title: 'Analytics Account/Wallet' })
</script>

<style scoped lang="scss">

</style>