<template>
  <div
    class="bc-user-image"
    :style="userImageStyle"
  >
    <img
      v-if="!moreCount"
      :src="imageSrc"
      alt="user-image"
      class="image"
    >
    <div
      v-else
      class="more-user"
      :style="moreUserStyle"
    >
      <span>+{{ moreCount }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

import { parseDomSizeValue } from '../../utils/string.utils'


export interface Props {
  size?: string | number
  imageSrc?: string
  moreCount?: number
  fontSize?: number | string
  isDark?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: '32px',
  fontSize: '16px',
  isDark: false,
})

const userImageStyle = computed(() => {
  return {
    width: parseDomSizeValue(props.size),
    height: parseDomSizeValue(props.size),
    borderRadius: parseDomSizeValue(props.size),
  }
})

const moreUserStyle = computed(() => {
  return {
    fontSize: parseDomSizeValue(props.fontSize),
  }
})

const imageSrc = computed(() => {
  if (props.imageSrc) return props.imageSrc
  return props.isDark
    ? 'https://globalstatic.xangle.io/images/default/unknown-dark.png'
    : 'https://globalstatic.xangle.io/images/default/unknown-light.png'
})
</script>

<style lang="scss" scoped>
.bc-user-image {
  .image {
    border: 1px solid rgba(var(--bc-gray), var(--o02));
    width: inherit;
    height: inherit;
    border-radius: inherit;
    backdrop-filter: blur(32px);
    background-color: rgba(var(--bc-white), var(--o08));
  }

  .more-user {
    width: 100%;
    height: 100%;
    border-radius: inherit;
    font-weight: bold;
    color: rgba(var(--bc-dark), var(--o08));
    border: 1px solid rgba(var(--bc-white), var(--o1));
    background-color: rgba(var(--bc-gray), var(--o02));
    backdrop-filter: blur(64px);
        display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
}
</style>