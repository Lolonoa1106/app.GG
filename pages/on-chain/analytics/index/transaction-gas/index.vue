<template>
  <AnalyticsChart
    v-for="api in ANALYTICS_TRANSACTION_GAS_API"
    :key="api"
    :api-url="api"
  />
</template>

<script setup lang="ts">
import AnalyticsChart from '~/components/@pages/on-chain/analytics/AnalyticsChart.vue'
import { useMeta } from '~/composables/useMeta'
import { ANALYTICS_TRANSACTION_GAS_API } from '~/constants/analytics.constant'

useMeta({ title: 'Analytics Transaction/Gas' })
</script>

<style scoped lang="scss">

</style>