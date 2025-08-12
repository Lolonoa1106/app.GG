<template>
  <div class="flex w-full flex-col items-stretch gap-8 py-4">
    <p
      class="px-4 text-center text-[32px] font-bold leading-[150%] mobile:text-2xl"
    >
      <span>0G is the </span>
      <EpGradientLabel label="largest AI Layer 1 ecosystem" />
      <span>, powered by the </span>
      <EpGradientLabel label="fastest DeAIOS." />
      <br>
      <span>With </span>
      <EpGradientLabel label="$325M raised" />
      <span>, 0G is the </span>
      <EpGradientLabel label="ultimate home for DeAI." />
    </p>
    <div class="info-list">
      <HomeInfoBox
        v-for="item in HOME_INFO_BOX_LIST"
        :key="item.linkTo"
        v-bind="item"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { useGeneralExplorer } from '~/api/service/general.service'
import HomeInfoBox from '~/components/@pages/home/HomeInfoBox.vue'
import EpGradientLabel from '~/components/label/EpGradientLabel.vue'
import { useExplorerChart } from '~/composables/useExplorerChart'
import {
  HOME_INFO_BOX_LIST,
  HOME_TOKEN_BTN_LIST,
} from '~/constants/home.constant'

const { data } = useGeneralExplorer()
const { chartOptions, highChartOptions } = useExplorerChart({
  useNavigator: false,
  showXYAxis: true,
})

const chartTabList = ref(HOME_TOKEN_BTN_LIST)

const changeTabState = (param: string) => {
  chartTabList.value.forEach((item) => {
    item.isActive = item.value === param
  })
}

watch(
  () => data.value,
  () => {
    if (data.value) {
      chartOptions.chartDataList = data.value.getTotalTransactionList()
    }
  }
)
</script>

<style scoped lang="scss">
.info-list {
  @apply flex gap-4 px-4 mobile:w-screen mobile:overflow-x-auto;
}
</style>