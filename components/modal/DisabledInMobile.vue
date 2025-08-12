<template>
  <div class="disable-container">
    <p class="text-5xl font-bold text-primary">
      Notice
    </p>
    <br>
    <p class="text-center text-lg">
      We are currently working on enabling
      Faucet and Swap functionalities on mobile.
    </p>
    <br>
    <p class="text-center text-lg">
      Until this is fully supported,
      please use the PC web browser.
    </p>
  </div>
</template>
<script setup lang="ts">

</script>
<style scoped lang="scss">
.disable-container {
  @apply absolute left-0 top-0 flex h-[calc(100%-68px)] w-full flex-col items-center justify-center gap-4 bg-white/10 p-4;
  //box-shadow: 0px -16px 32px 0px rgba(177, 78, 255, 0.20);
  backdrop-filter: blur(16px);
}
</style>