<template>
  <div class="flex w-full justify-center desktop:px-[64px] qhd:px-[128px]">
    <div class="content">
      <slot />
    </div>
  </div>
</template>
<script setup lang="ts">
</script>
<style scoped lang="scss">
.content {
  @apply w-full max-w-[1920px] h-full py-8;
  min-height: calc(100vh - 66px - 68px);

  @include mobile {
    @apply mx-4 max-w-[calc(100%-2rem)] py-4;
  }
}
</style>