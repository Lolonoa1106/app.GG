<template>
  <div
    class="top-featured-container"
  >
    <EpBadge
      class="absolute left-8 top-[-14px] !px-4 py-1"
      bg-color="skyblue-radius-gradient"
      label="Featured"
      text-color="white"
      padding-x="4"
    />
    <template
      v-if="data"
    >
      <ProjectCard
        class="w-full"
        v-for="project in data"
        :key="project.projectId"
        :project="project"
      />
    </template>
  </div>
</template>
<script setup lang="ts">
import { useEcosystemGetTopFeatured } from '~/api/service/ecosystem.service'
import EpBadge from '~/components/badge/EpBadge.vue'
import ProjectCard from '~/components/card/ProjectCard.vue'
import { PID } from '~/constants/default.constants'


const { data } = useEcosystemGetTopFeatured(PID)

const swiperApi = ref<Swiper>()

const swiperReady = (param: Swiper) => {
  swiperApi.value = param
}
</script>
<style scoped lang="scss">
.top-featured-container {
  //@apply relative p-8 flex gap-4 mobile:hidden;
  @apply relative p-8 grid grid-cols-3 gap-4 mobile:hidden;

  &::before {
    @apply absolute inset-0 rounded-8e p-[2px];
    content: "";
    background: linear-gradient(90deg, #B14EFF, #3FB2FF, #6BE5FF);
    -webkit-mask: linear-gradient(white 0 0) content-box, linear-gradient(white 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
  }
}

:deep(.project-card-wrapper) {
  @apply border-xangle-banner z-[1] hover:bg-xangle-banner/10;

  .badge-wrapper {
    @apply bg-xangle-banner/20;

    .badge {
      @apply text-xangle-banner;
    }
  }

  .material-icons-round {
    @apply text-xangle-banner;
  }
}
</style>