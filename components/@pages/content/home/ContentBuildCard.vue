<template>
  <NuxtLink
    :to="translate('content.build-link')"
    target="_blank"
    rel="noopener noreferrer"
    class="border-radius-gradient-32 shadow-effect relative flex h-[128px] w-full items-center justify-center overflow-hidden rounded-8e transition-transform hover:scale-[1.01]"
  >
    <NuxtImg
      :src="getGlobalStaticImagesPath('0g-contents-build.png')"
      alt="contents-build"
      fill
      class="object-cover object-center mobile:h-full"
    />
    <div class="absolute inset-0 flex flex-col justify-center gap-2 p-8">
      <strong class="text-8e mobile:text-2xl">Building Better AI</strong>
      <div class="mobile:text-xs">
        <p>
          The first
          <span class="bg-skyblue-gradient bg-clip-text text-transparent">decentralized AI operating system</span>,
        </p>
        <p>
          built by Zero Gravity(0G), designed to power the future of AI.
        </p>
      </div>
      <div
        class="absolute right-8 flex h-[64px] w-[64px] items-center justify-center rounded-full bg-white/40 mobile:right-4 mobile:top-4 mobile:h-[40px] mobile:w-[40px]"
      >
        <NuxtImg
          :src="getGlobalStaticImagesPath('arrow-up-right.png')"
          alt="arrow-up-right"
          :width="isMobile ? '24' : '32'"
          :height="isMobile ? '24' : '32'"
        />
      </div>
    </div>
  </NuxtLink>
</template>
<script setup lang="ts">
import { useMedia } from '~/composables/useMedia'
import { getGlobalStaticImagesPath } from '~/utils/global-static.utils'

const { isMobile } = useMedia()

const { translate } = useTranslator()
</script>
<style scoped lang="scss">
.shadow-effect {
  //fill: linear-gradient(159deg, #FFFBF5 39.3%, rgba(255, 251, 245, 0.00) 54.29%);
  //filter: blur(120.68965911865234px);
}
</style>