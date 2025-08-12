<template>
  <div
    class="flex flex-col items-center gap-4"
  >
    <p
      class="text-secondary-gradient text-[32px] font-bold leading-normal"
    >
      Not on the Whitelist
    </p>
    <p class="text-center text-base">
      Please stay tuned for the {{ props.stageName }} sale!
    </p>
  </div>
</template>
<script setup lang="ts">
export type IProps = {
  stageName: string
}
const props = defineProps<IProps>()
</script>
<style scoped lang="scss">
.text-secondary-gradient {
  @apply whitespace-nowrap;
  background: linear-gradient(90deg, #ff3ab3 0%, #ff8379 50%, #fcbdce 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>