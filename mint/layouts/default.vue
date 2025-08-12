<template>
  <MobileHeader
    class="header mobile"
    :is-sidebar-open="isSidebarOpen"
    @update:set-mobile-search-open="setMobileSearchOpen"
    @update:set-sidebar-open="setSidebarOpen"
  />
  <div class="layout-body">
    <Sidebar
      class="sidebar"
      :class="{ show: isSidebarOpen && !isMobileSearchOpen }"
    />
    <div
      class="content-container"
      :class="
        isMobile && (isSidebarOpen || isMobileSearchOpen) ? 'hidden' : 'flex'
      "
    >
      <DesktopHeader class="mobile:hidden desktop:flex" />
      <NuxtImg
        :src="getGlobalStaticImagesPath('main-background.png')"
        class="pointer-events-none absolute bottom-0 -z-[1]"
      />
      <NuxtImg
        :src="backgroundMainImg"
        class="background-img pointer-events-none fixed inset-0 m-auto ml-[235px] size-full opacity-100 mobile:ml-0"
      />
      <NuxtImg
        v-if="!(isPortfolio || isFaucet)"
        :src="backgroundSubImg"
        class="background-img pointer-events-none fixed bottom-20 w-full bg-cover"
      />
      <slot />
      <Footer class="footer" />
    </div>
  </div>

  <MobileSearch
    v-if="isMobileSearchOpen"
    class="mobile-search"
    @update:set-mobile-search-open="setMobileSearchOpen"
  />
  <NuxtImg
    :src="getGlobalStaticImagesPath('sidebar-background.png')"
    alt="sidebar"
    class="sidebar-img pointer-events-none fixed -bottom-8 -left-40 w-[550px] mobile:hidden"
  />
</template>

<script lang="ts" setup>
import { onBeforeRouteUpdate } from '#app'
import Footer from '~/components/footer/Footer.vue'
import DesktopHeader from '~/components/header/desktop/DesktopHeader.vue'
import MobileSearch from '~/components/header/mobile/mobile-search/MobileSearch.vue'
import MobileHeader from '~/components/header/mobile/MobileHeader.vue'
import Sidebar from '~/components/sidebar/Sidebar.vue'
import { useMedia } from '~/composables/useMedia'
import { usePagePath } from '~/composables/usePagePath'
import { getGlobalStaticImagesPath } from '~/utils/global-static.utils'

const route = useRoute()
const { isDesktop, isMobile } = useMedia()

const { isFaucet, isPortfolio } = usePagePath()

const backgroundMainImg = computed(() => {
  if (isPortfolio.value) {
    return getGlobalStaticImagesPath('0g-background-2.png')
  }
  if (isFaucet.value) {
    return getGlobalStaticImagesPath('0g-background.png')
  }

  return getGlobalStaticImagesPath('0g-main-background-1.png')
})

const backgroundSubImg = computed(() => {
  return getGlobalStaticImagesPath('0g-main-background-2.png')
})

const isMobileSearchOpen = ref(false)

const setMobileSearchOpen = (value = !isMobileSearchOpen.value) => {
  isMobileSearchOpen.value = value
}

const isSidebarOpen = ref(false)

const setSidebarOpen = (value = !isSidebarOpen.value) => {
  isSidebarOpen.value = value
}

onBeforeRouteUpdate(() => {
  setMobileSearchOpen(false)
  setSidebarOpen(false)
})

watchEffect(() => {
  if (isDesktop.value) {
    setMobileSearchOpen(false)
    setSidebarOpen(false)
  }
})
</script>

<style lang="scss" scoped>
.header {
  @apply fixed top-0;
  z-index: 2000;

  &.desktop {
    @include mobile {
      @apply hidden;
    }
  }

  &.mobile {
    @apply hidden;
    @include mobile {
      @apply flex;
    }
  }
}

.layout-body {
  @apply flex max-w-full min-h-dvh bg-background;

  @include mobile {
    @apply mt-[52px] min-h-0;
  }

  .sidebar {
    @apply sticky top-0 rounded-br-[32px] rounded-tr-[32px];
    @include mobile {
      @apply hidden;
      &.show {
        @apply flex w-full border-0 z-30;
        height: calc(100dvh - 52px);
        border-radius: 0;
      }
    }
  }

  .content-container {
    //@apply w-full flex-col items-center h-full bg-background relative z-0;
    @apply min-w-0 flex-grow flex-col items-center h-full  relative z-0;

    @include mobile {
      //@apply ml-0 pb-4 z-10;
      @apply ml-0 z-10;
    }
  }

  .background-img {
    z-index: -1;
  }
}

.mobile-search {
  @apply fixed top-0 left-0 w-full hidden;
  z-index: 3000;

  @include mobile {
    @apply block;
  }
}

.sidebar-img {
  @apply z-[2];
  @media screen and (max-height: 960px) {
    display: none;
  }
}
</style>