<template>
  <div
    class="flex w-[128px] items-center justify-center text-base font-bold mobile:max-h-[44px] mobile:w-full mobile:text-xs"
    :class="[
      props.active
        ? 'active-badge rounded-full bg-skyblue-radius-gradient text-white'
        : 'border-radius-gradient-32 text-gradient',
      // `w-[${props.width}px] h-[${props.height}px] text-base mobile:max-h-[44px] mobile:w-full mobile:text-xs`,
    ]"
    :style="{ height: `${props.height}px` }"
  >
    <span
      class="text-ellipsis whitespace-nowrap"
      v-if="label"
    >{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
import { useBrowserResize } from 'xangle-ui/src/composables/useBrowserResize'

type IProps = {
  width?: number;
  height?: number;
  active: boolean;
  label: string;
};
const props = withDefaults(defineProps<IProps>(), {
  width: 128,
  height: 48,
  active: false,
  label: '',
})
</script>

<style scoped lang="scss">
.bg-gradient {
  background: linear-gradient(90deg, #6667ab 0%, #8fb5ff 100%);
  color: white;
}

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

.active-badge {
  position: relative;
  z-index: 1;

  &::before {
    @apply absolute rounded-full z-[-1];
    content: "";
    background: radial-gradient(
      247.61% 128.74% at 0% 100%,
      #b14eff 6.06%,
      #3fb2ff 55.67%,
      #6be5ff 98.78%
    );
    animation: pulse infinite 1s ease;
  }
}

@keyframes pulse {
  0% {
    width: 100%;
    height: 100%;
    opacity: 1;
  }
  100% {
    width: calc(100% + 32px);
    height: calc(100% + 32px);
    opacity: 0;
  }
}
</style>
