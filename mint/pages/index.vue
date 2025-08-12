<template>
  <Home>
    <div class="flex h-full w-full flex-col items-center gap-32 mobile:gap-16">
      <HomeContent />
      <HomeInfo />
      <HomeEcosystem />
      <ClientOnly>
        <HomeExplorer />
      </ClientOnly>
      <!--      <ClientOnly>-->
      <!--        <HomeToken />-->
      <!--      </ClientOnly>-->
    </div>
  </Home>
</template>

<script setup lang="ts">
import HomeContent from '~/components/@pages/home/HomeContent.vue'
import HomeEcosystem from '~/components/@pages/home/HomeEcosystem.vue'
import HomeExplorer from '~/components/@pages/home/HomeExplorer.vue'
import HomeInfo from '~/components/@pages/home/HomeInfo.vue'
import { useMeta } from '~/composables/useMeta'
import Home from '~/layouts/home.vue'

useMeta({ title: 'Hub' })

// const router = useRouter()
// onBeforeMount(async ()=> {
//   await router.replace('/portfolio')
// })
</script>

<style scoped lang="scss"></style>