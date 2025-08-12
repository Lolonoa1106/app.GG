<template>
  <div
    class="sidebar-container flex min-w-[267px] flex-col gap-8 bg-absoluteWhite py-4 pl-3 pr-8 mobile:p-4"
  >
    <NuxtLink
      to="/"
      class="flex items-center gap-x-2 px-4 py-2 mobile:hidden"
    >
      <XSvg
        class="h-6"
        :src="getGlobalStaticImagesPath('logo.svg')"
      />
    </NuxtLink>
    <nav>
      <ul class="flex flex-col gap-y-2">
        <SidebarMenu
          v-for="menu in sidebar"
          :key="menu.value"
          v-bind="{
            ...menu,
            depth: 1,
          }"
        />
      </ul>
    </nav>
    <div class="mt-auto flex flex-col gap-4 pb-4 pl-4 mobile:p-0">
      <div class="z-10 flex flex-wrap">
        <BcButton
          class="!rounded-primary p-2"
          v-for="social in socialList"
          :key="social.link"
          :icon="social.icon"
          type="glass"
          color="skyblue"
          @click="openLink(social.link)"
        />
      </div>
      <span class="text-default">Powered by Xangle</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { BcButton, XSvg } from 'xangle-ui'

import { useGeneralSocialInfo } from '~/api/service/general.service'
import { useProjectTokenList } from '~/api/service/profile.service'
import EpIconButton from '~/components/button/EpIconButton.vue'
import SidebarMenu from '~/components/sidebar/SidebarMenu.vue'
import { SIDEBAR } from '~/constants/sidebar.constant'
import { getGlobalStaticImagesPath } from '~/utils/global-static.utils'
import { getPrimaryColor } from '~/utils/style'

const { data: tokenList } = useProjectTokenList()
const { data: socialList } = useGeneralSocialInfo([ 'ALL' ])

const openLink = (url: string) => {
  window.open(url, '_blank')
}

// temp
const sidebar = computed(() => {
  return SIDEBAR.map((sidebarMenu) => {
    if (sidebarMenu.value === 'profile') {
      return {
        ...sidebarMenu,
        children: sidebarMenu.children?.map((sidebarSubMenu) => {
          if (sidebarSubMenu.value === 'token') {
            if (tokenList.value?.length === 1) {
              return {
                ...sidebarSubMenu,
                value: `${sidebarSubMenu.value}/${tokenList.value[0].value}`,
              }
            } else {
              return {
                ...sidebarSubMenu,
                children: tokenList.value?.map((token) => {
                  return {
                    label: token.label,
                    value: token.value,
                  }
                }),
              }
            }
          }
          return sidebarSubMenu
        }),
      }
    }
    return sidebarMenu
  })
})
</script>

<style scoped lang="scss">
.sidebar-container {
  height: 100vh;
  z-index: 1;
  box-shadow: 0 0 128px 0 rgba(254, 62, 170, 0.1);
}

:deep(.bc-button-container) {
  .svg {
    fill: #3fb2ff !important;
  }

  &:hover {
    @apply bg-primary/10 rounded-none;
  }

  :deep(.button-wrapper) {
    :deep(.svg) {
      fill: #3fb2ff !important;
    }
  }
}
</style>
