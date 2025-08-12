<template>
  <header class="header-container">
    <EpIconButton
      :icon-name="isSidebarOpen ? 'close' : 'menu'"
      :icon-size="20"
      @click="emits('update:setSidebarOpen')"
    />
    <h1 class="logo">
      <NuxtLink
        :to="routes.getRootPage()"
        class="flex items-center gap-x-2"
      >
        <NuxtImg
          class="h-5"
          :src="IMAGE.logo"
          :alt="`${CHAIN} Hub`"
        />
      </NuxtLink>
    </h1>
    <WalletConnectBtn
      class="ml-auto"
      :show-copy-btn="false"
    />
  </header>
</template>
<script setup lang="ts">
import EpIconButton from '~/components/button/EpIconButton.vue'
import WalletConnectBtn from '~/components/button/WalletConnectBtn.vue'
import { CHAIN } from '~/constants/default.constants'
import { IMAGE } from '~/constants/image.constants'
import { routes } from '~/routes'

interface IProps {
  isSidebarOpen: boolean
}
defineProps<IProps>()

const emits = defineEmits([ 'update:setMobileSearchOpen', 'update:setSidebarOpen' ])
</script>
<style scoped lang="scss">
.header-container {
  @apply flex w-full items-center py-2 px-4 bg-white gap-2;
  //border-image: linear-gradient(90deg, $secondary-color, $primary-color, $secondary-color) 1;

  .logo {
    @apply shrink-0;
    //@apply shrink-0 mr-auto;
  }
}

</style>