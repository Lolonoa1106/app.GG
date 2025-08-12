<template>
  <li
    class="sidebar-item"
    :class="[
      isActive ? 'text-default' : 'text-default',
      { 'bg-active': isActive && !props.children },
      props.preventClick && 'pointer-events-none',
      {'panda-border-radius': props.value === 'mint'},
    ]"
    @click="sidebarClick"
  >
    <!-- <div class="relative flex min-w-0 grow items-center justify-between px-4 py-3">
      <div class="flex w-full items-center gap-2">
        <EpIcon
          v-if="props.icon"
          :class="[isActive ? props.value === 'mint' ? 'text-white' : 'text-white' : props.value === 'mint' ? 'text-gradient' : 'text-default']"
          :name="props.icon"
          size="24"
        />
        <div
          v-if="props.image"
          class="image-mask"
        />
        <p
          class="font-bold leading-normal"
          :class="[{'text-gradient': props.value === 'mint' && !isActive}]"
        >
          {{ props.label }}
        </p>
        <div class="ml-auto flex gap-2">
          <EpBadge
            v-for="tag in props.tagList"
            :key="tag"
            :label="tag"
            :padding-x="1"
            :padding-y="0.5"
            bg-color="gray"
            :bg-opacity="10"
            text-color="gray"
            :text-size="10"
            bold
          />
          <EpIcon
            v-if="props.isExternalLink"
            name="launch"
            :size="20"
            :class="{ 'text-default/40': !isActive }"
          />
        </div>
      </div>
      <NuxtImg
        v-if="props.value === 'mint'"
        class="absolute bottom-0 right-0"
        :src="getGlobalStaticImagesPath('zerog-panda.png')"
        width="64"
        height="64"
      />
    </div> -->
  </li>
  <template v-if="props.children">
    <SidebarSubMenu
      v-for="menu in props.children"
      :key="menu.value"
      v-bind="{
        ...menu,
        parentUrl: `${props.value}`,
        depth: props.depth + 1,
      }"
    />
  </template>
</template>
<script setup lang="ts">
import EpBadge from '~/components/badge/EpBadge.vue'
import EpIcon from '~/components/icon/EpIcon.vue'
import SidebarSubMenu from '~/components/sidebar/SidebarSubMenu.vue'
import { useSidebar } from '~/composables/useSidebar'
import type { IMenuRoute } from '~/types/sidebar-menu.type'
import { getGlobalStaticImagesPath } from '~/utils/global-static.utils'

const props = defineProps<IMenuRoute>()
const { isActive, sidebarClick } = useSidebar(props)

const maskImage = computed(() =>
  props.image ? `url(${props.image})` : 'none'
)
</script>

<style scoped lang="scss">
.sidebar-item {
  @apply flex w-full gap-2 cursor-pointer rounded-full relative;
  transition: all 0.3s ease;

  .image-mask {
    @apply w-4 h-4 bg-default;
    mask-repeat: no-repeat;
    mask-size: cover;
    mask-image: v-bind(maskImage);
    -webkit-mask-image: v-bind(maskImage);
  }

  &:hover:not(.bg-active) {
    @apply bg-default/10 text-default;

    .image-mask {
      @apply bg-default;
    }
  }
}

.panda-border-radius {
  @apply relative;

  &::before {
    @apply absolute inset-0 rounded-full p-[1px];
    content: "";
    background: linear-gradient(90deg, #B14EFF, #3FB2FF, #6BE5FF);
    -webkit-mask: linear-gradient(white 0 0) content-box, linear-gradient(white 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
  }

  &::after {
    content: "";
    @apply absolute inset-0 rounded-full opacity-0;
    background-image: linear-gradient(90deg, rgb(177 78 255 / 10%), rgb(63 178 255 / 10%), #6be5ff);
    transition: opacity 0.3s ease;
    z-index: -2;
  }

  &:hover:not(.bg-active) {
    background-color: transparent !important;

    &::after {
      @apply opacity-100;
    }
  }
}

.bg-active-bar {
  background-color: $primary-color;
}

.bg-active {
  & {
    @apply text-white bg-skyblue-gradient;
    //@include background-gradient;
  }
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
</style>
