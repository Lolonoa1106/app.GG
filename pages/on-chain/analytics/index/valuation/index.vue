<template>
  <AnalyticsChart
    class="analytics-item"
    v-for="api in ANALYTICS_VALUATION_API"
    :key="api"
    :api-url="api"
  />
</template>

<script setup lang="ts">
import AnalyticsChart from '~/components/@pages/on-chain/analytics/AnalyticsChart.vue'
import { useMeta } from '~/composables/useMeta'
import { ANALYTICS_VALUATION_API } from '~/constants/analytics.constant'

useMeta({ title: 'Analytics Valuation' })
</script>

<style scoped lang="scss">

</style>