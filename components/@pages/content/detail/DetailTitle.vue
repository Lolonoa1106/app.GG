<script setup lang="ts">
import EpBadge from '~/components/badge/EpBadge.vue'
import EpIcon from '~/components/icon/EpIcon.vue'
import { routes } from '~/routes'
import { ProfileModel } from '~/types/model/content/detail.model'
import { capitalizeFirstLetter } from '~/utils/string'

interface IProps {
  title: string
  timestamp: string
  category?: string
  profileList?: Array<ProfileModel>
  type: string
  progress?: string
}

const props = defineProps<IProps>()

const hasMoreProfile = computed(() => {
  if (!props.profileList) {
    return false
  }
  return props.profileList.length > 1
})
</script>

<template>
  <div class="flex flex-col gap-y-1 px-4 leading-normal">
    <NuxtLink
      :to="routes.getContentPage(type)"
      class="w-fit"
    >
      <EpBadge
        :padding-x="4"
        :label="capitalizeFirstLetter(type)"
        :padding-y="0"
        :bg-opacity="20"
        :text-size="12"
        border-radius="4"
        bold
      />
    </NuxtLink>
    <p class="w-full break-words text-[32px] font-bold">
      {{ title }}
    </p>
    <div class="flex items-center gap-x-2 text-xs">
      <time class="text-default">{{ timestamp }}</time>
      <span
        v-if="progress"
        class="font-bold text-primary"
      >{{ progress }}</span>
      <span
        v-if="category"
        class="font-bold"
      >{{ category }}</span>
    </div>
    <div
      v-if="profileList?.length"
      class="mt-2 flex items-center gap-x-2 text-xs"
    >
      <span class="font-bold">{{ profileList[0].name }} | {{ profileList[0].organization }}</span>
      <div
        v-if="hasMoreProfile"
        class="etc-profile-container"
      >
        <div class="etc-profile-count">
          +{{ profileList.length - 1 }}
          <EpIcon name="arrow_drop_down" />
        </div>
        <ul class="etc-profile-list">
          <li
            v-for="profile in profileList.slice(1)"
            class="flex flex-col"
          >
            <span class="whitespace-nowrap text-sm font-bold">{{ profile.name }}</span><span
              class="text-xs text-default"
            >{{
              profile.organization
            }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.etc-profile-container {
  @apply relative z-20;

  &:has(.etc-profile-count:hover) {
    .etc-profile-list {
      @apply opacity-100;
    }
  }

  .etc-profile-count {
    @apply text-sm text-default cursor-default flex items-center;
    transition: all 0.3s ease;

    &:hover {
      @apply text-default;
    }
  }

  .etc-profile-list {
    @apply opacity-0 absolute flex flex-col gap-y-2 bg-default/10 p-2 backdrop-blur-lg;
    transition: all 0.3s ease;
  }
}
</style>