<template>
  <Common>
    <PageTitle
      title="Ecosystem"
      :description="`Discover Live projects within the ${CHAIN} Ecosystem.`"
      class="p-4"
    />
    <div class="flex w-full gap-4 pt-8">
      <EcosystemTopFeaturedDesktop class="min-w-0 grow" />
      <EcosystemGradientCardList />
    </div>
    <Divider class="my-4" />
    <EcosystemProjectList />
  </Common>
</template>
<script setup lang="ts">
import EcosystemGradientCardList from '~/components/@pages/ecosystem/EcosystemGradientCardList.vue'
import EcosystemProjectList from '~/components/@pages/ecosystem/EcosystemProjectList.vue'
import EcosystemTopFeaturedDesktop from '~/components/@pages/ecosystem/EcosystemTopFeaturedDesktop.vue'
import { useMeta } from '~/composables/useMeta'
import { CHAIN } from '~/constants/default.constants'
import Common from '~/layouts/common.vue'

useMeta({ title: 'Ecosystem' })
</script>
<style scoped lang="scss"></style>