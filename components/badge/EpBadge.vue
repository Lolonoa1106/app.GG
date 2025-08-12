<script setup lang="ts">
import { getBorderRadius } from '~/utils/style'

interface IProps {
  label: string;
  value?: unknown;
  bold?: boolean;
  borderRadius?: number | string;
  textColor?: string;
  textSize?: number | string;
  bgColor?: string;
  bgOpacity?: number | string;
  opacity?: number | string;
}

const props = withDefaults(defineProps<IProps>(), {
  bold: true,
  textColor: 'primary',
  bgColor: 'primary',
  bgOpacity: 100,
  opacity: 100,
})

const emits = defineEmits([ 'click', 'click.stop' ])

const borderRadius = computed(() => {
  return `${props.borderRadius ?? getBorderRadius()}px`
})

const labelSize = computed(() => {
  return `${props.textSize}px`
})

const labelColor = computed(() => {
  return `text-${props.textColor}`
})

const backgroundColor = computed(() => {
  if (props.bgOpacity === 100) {
    return `bg-${props.bgColor}`
  }
  return `bg-${props.bgColor}/${props.bgOpacity}`
})

const opacity = computed(() => {
  return `opacity-${props.opacity}`
})

</script>

<template>
  <div
    class="badge-wrapper"
    :class="[labelColor, backgroundColor, opacity]"
    @click="emits('click', value)"
    @click.stop="emits('clickStop', value)"
  >
    <span
      class="badge"
      :class="[labelColor, bold && 'font-bold']"
    >{{
      label
    }}</span>
  </div>
</template>

<style scoped lang="scss">
.badge-wrapper {
  @apply max-w-fit truncate px-2;
  border-radius: v-bind(borderRadius);

  .badge {
    @apply truncate;
    font-size: v-bind(labelSize);
  }
}
</style>