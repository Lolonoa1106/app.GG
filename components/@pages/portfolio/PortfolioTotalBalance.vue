<template>
  <div class="portfolio-container">
    <div class="flex min-w-0 grow flex-col gap-4 pl-8">
      <h1 class="text-xl text-white mobile:text-sm">
        Your
        <b>0G</b>
        Balance
      </h1>
      <div class="flex items-center gap-2 text-[48px] font-bold mobile:text-2xl">
        <p class="text-white/40">
          <!--          $--> Coming Soon
        </p>
        <!--        <p-->
        <!--          class="leading-[100%] text-white"-->
        <!--        >-->
        <!--          {{ props?.totalBalance }}-->
        <!--        </p>-->
      </div>
    </div>
    <NuxtImg
      v-if="!isMobile"
      :src="getGlobalStaticImagesPath('total-balance-image.png')"
    />
  </div>
</template>
<script setup lang="ts">
import { useMedia } from '~/composables/useMedia'

const { isMobile } = useMedia()

type IProps = {
  totalBalance?: string
}
const props = defineProps<IProps>()
</script>
<style scoped lang="scss">
.portfolio-container {
  @apply flex items-center w-full rounded-8e bg-cover justify-between overflow-hidden min-h-[160px];
  background: url("https://globalstatic.xangle.io/explorer-plus/0g/0g-blue-banner.png");
}
</style>