<script setup lang="ts">
import { BcTooltip } from 'xangle-ui'

import EpBadge from '~/components/badge/EpBadge.vue'
import EpIconButton from '~/components/button/EpIconButton.vue'
import { useTranslator } from '~/composables/useTranslator'
import { routes } from '~/routes'
import { EcosystemProjectSummaryModel } from '~/types/model/ecosystem/project-detail.model'

interface IProps {
  project: EcosystemProjectSummaryModel;
  modelValue?: string;
  vertical?: boolean;
}

const props = withDefaults(defineProps<IProps>(), {
  modelValue: '',
  vertical: false,
})

const emits = defineEmits([ 'update:modelValue' ])

const hasMoreCategory = computed(() => props.project.categoryList.length > 1)

const { translate } = useTranslator()

const firstCategory = computed(() => {
  return translate(
    `ecosystem.category.${props.project.categoryList[0].toLowerCase()}`
  )
})

const router = useRouter()

const changeCategory = (category: string) => {
  if (props.modelValue) {
    emits('update:modelValue', category)
    return
  }
  router.push({
    path: routes.getDefiDashboardListPage(),
    query: {
      category,
    },
  })
}

const movePage = async (to: string, isExternalLink?: boolean) => {
  await navigateTo(to, {
    open: {
      target: isExternalLink ? '_blank' : '_self',
    },
  })
}
</script>

<template>
  <div
    class="project-card-wrapper"
    @click="movePage(routes.getEcosystemProjectPage(project.projectId), false)"
  >
    <div
      class="project-card"
      :class="{ vertical }"
    >
      <div class="min-w-[64px] rounded-xl bg-white">
        <NuxtImg
          :src="project.logoUrl"
          :alt="`${project.name} logo`"
          width="64"
          height="64"
          class="shrink-0 rounded-primary"
        />
      </div>

      <div class="flex size-full flex-col gap-1 truncate">
        <strong class="truncate text-xl font-bold mobile:text-sm">
          {{ project.name }}
        </strong>
        <p class="description">
          {{ project.description }}
        </p>
      </div>
    </div>
    <div class="flex w-full items-center justify-between">
      <div
        v-if="project.categoryList.length"
        class="flex items-center gap-x-2 self-end truncate"
      >
        <EpBadge
          class="px-2 py-1"
          :label="firstCategory"
          :bg-opacity="20"
          :text-size="12"
          :value="project.categoryList[0]"
        />
        <span
          v-if="hasMoreCategory"
          class="text-xs font-bold text-primary"
        >
          +{{ project.categoryList.length - 1 }}
        </span>
      </div>
      <BcTooltip
        tooltip-text="Official Link"
        class="size-[28px] self-end"
      >
        <EpIconButton
          @click="movePage(project.officialLink, true)"
          icon-size="20"
          class="!p-1 text-primary hover:bg-primary/10"
          icon-name="launch"
        />
      </BcTooltip>
    </div>
  </div>
</template>

<style scoped lang="scss">
.project-card-wrapper {
  @apply flex flex-col gap-4 justify-between h-full cursor-pointer rounded-primary p-4 qhd:p-8 border border-primary bg-cream;
  transition: all 0.3s ease;

  &:hover {
    @apply bg-primary/10;
  }

  .project-card {
    @apply flex items-start gap-4 h-full truncate;

    &.vertical {
      @apply flex-col items-start;
    }

    .description {
      @apply truncate text-xs text-default whitespace-normal;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
  }
}
</style>