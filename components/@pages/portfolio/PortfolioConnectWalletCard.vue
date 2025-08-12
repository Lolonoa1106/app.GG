<template>
  <div
    class="border-radius-gradient-32 z-20 flex min-h-[716px] w-full flex-col items-center justify-center gap-[64px] rounded-8e bg-white/80 p-10 backdrop-blur-lg"
  >
    <div class="wallet-img-wrapper">
      <div class="wallet-img-effect" />
      <NuxtImg
        class="wallet-img"
        :src="getGlobalStaticImagesPath('0g-wallet.png')"
        :width="isMobile ? 160 : 240"
        :height="isMobile ? 160 : 240"
      />
    </div>
    <div class="z-10 flex flex-col items-center gap-8">
      <div class="flex flex-col items-center">
        <p class="text-2xl font-bold">
          Connect Your Wallet
        </p>
        <p class="text-sm">
          Connect your wallet to view your assets
        </p>
      </div>
      <EpButton
        class="w-40 bg-skyblue-gradient !text-white transition-transform hover:scale-105"
        label="Connect"
        @click="open"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import EpButton from '~/components/button/EpButton.vue'
import { useMedia } from '~/composables/useMedia'
import { useWalletConnect } from '~/composables/useWalletConnect'

const { isMobile } = useMedia()
const { open, } = useWalletConnect()
</script>
<style scoped lang="scss">
.wallet-img-wrapper {
  position: relative;
  display: inline-block;

  .wallet-img {
    position: relative;
    z-index: 2;
  }

  .wallet-img-effect {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 320px;
    height: 320px;
    border-radius: 320px;
    background: #B14EFF;
    opacity: 0.2;
    filter: blur(64px);
    z-index: 1;
  }
}
</style>