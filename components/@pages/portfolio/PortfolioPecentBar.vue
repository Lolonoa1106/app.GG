<template>
  <div class="h-2 w-full rounded-full bg-dark/[0.05]">
    <div
      class="bg h-2 rounded-full bg-skyblue-gradient"
      :style="cssStyle"
    />
  </div>
</template>
<script setup lang="ts">
type IProps = {
  percent: number | string
}
const props = defineProps<IProps>()

const cssStyle = computed(() => {
  return {
    width: `${props.percent === '-' ? 0 : props.percent}%`
  }
})
</script>

<style scoped lang="scss">

</style>