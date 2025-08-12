<template>
  <AnalyticsChart
    v-for="api in ANALYTICS_TOKEN_API"
    :key="api"
    :api-url="api"
  />
</template>

<script setup lang="ts">
import AnalyticsChart from '~/components/@pages/on-chain/analytics/AnalyticsChart.vue'
import { useMeta } from '~/composables/useMeta'
import { ANALYTICS_TOKEN_API } from '~/constants/analytics.constant'

useMeta({ title: 'Analytics Token' })
</script>

<style scoped lang="scss">

</style>