<template>
  <div class="hidden mobile:block">
    <EpBadge
      class="mb-4 !px-4 py-1"
      bg-color="skyblue-radius-gradient"
      label="Featured"
      text-color="white"
      padding-x="4"
    />
    <div
      class="-ml-4 w-[calc(100%+2rem)]"
    >
      <Swiper
        class="w-full"
        slides-per-view="1.1"
        space-between="16"
        :slides-offset-before="16"
        :slides-offset-after="16"
        :centered-slides-bounds="true"
        :centered-slides="true"
        @swiper="swiperReady"
      >
        <SwiperSlide
          v-for="project in data"
          :key="project.projectId"
        >
          <ProjectCard
            :project="project"
          />
        </SwiperSlide>
      </Swiper>
    </div>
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
:deep(.project-card-wrapper) {
  @apply border-xangle-banner;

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