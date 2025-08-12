<template>
  <div
    class="flex flex-col items-center gap-4"
  >
    <p class="text-gradient text-[32px] font-bold leading-normal">
      Connect to Mint
    </p>
    <p class="text-center text-base">
      To participate in NFT mining, first connect your wallet.
    </p>
    <div class="w-full pt-4">
      <ZgButton
        class="flex w-full !rounded-4e !p-4 font-bold"
        bg-color="skyblue-radius-gradient"
        label="Connect Wallet"
        label-align="center"
        @click="open"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import ZgButton from '~/components/button/ZgButton.vue'
import { useWalletConnect } from '~/composables/useWalletConnect'

const { open } = useWalletConnect()
</script>
<style scoped lang="scss">
.text-gradient {
  background: radial-gradient(
          247.61% 128.74% at 0% 100%,
          #b14eff 6.06%,
          #3fb2ff 55.67%,
          #6be5ff 98.78%
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>