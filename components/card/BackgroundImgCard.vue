<template>
  <div
    class="background-img-card-container relative flex justify-between overflow-hidden rounded-2xl p-8 mobile:p-4"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">

</script>

<style scoped lang="scss">
.background-img-card-container{
  :deep(.value) {
    background: linear-gradient(180deg, #FFF 50%, rgba(255, 255, 255, 0.20) 100%);
    background-clip: text;
  }
}
</style>