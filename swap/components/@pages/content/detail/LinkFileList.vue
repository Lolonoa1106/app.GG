<script setup lang="ts">
import { BcIcon } from 'xangle-ui'

import EpIcon from '~/components/icon/EpIcon.vue'
import InfoTooltip from '~/components/tooltip/InfoTooltip.vue'
import { LinkModel } from '~/types/model/content/detail.model'

interface IProps {
  linkList: Array<LinkModel>;
  fileList: Array<LinkModel>;
  timestamp?: string;
}

defineProps<IProps>()

const { height } = useWindowSize()

const linkFileRef = ref()

const isBelow = computed(() => {
  if (!linkFileRef.value) {
    return false
  }
  const { y } = linkFileRef.value.getBoundingClientRect()
  return y > height.value * 0.8
})
</script>

<template>
  <div
    class="flex"
    ref="linkFileRef"
  >
    <div
      v-if="linkList.length"
      class="link-container"
    >
      <button class="list-button">
        Links
        <EpIcon
          name="link"
          :size="16"
        />
      </button>
      <ul
        class="link-list"
        :class="[isBelow ? 'bottom-full' : 'top-full']"
      >
        <li
          v-for="(link, index) in linkList"
          :key="index"
        >
          <NuxtLink
            :to="link.url || null"
            target="_blank"
            class="link"
          >
            <BcIcon
              :icon="
                ['WebLink', 'Foundation website'].includes(link.name)
                  ? 'web'
                  : `social/${link.name?.toLowerCase()}`
              "
              size="20"
              color="primary"
            />
            <span>{{ link.name }}</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
    <div
      v-if="fileList.length"
      class="link-container"
    >
      <button class="list-button">
        Attachments
        <EpIcon name="link" />
      </button>
      <ul
        class="link-list"
        :class="[isBelow ? 'bottom-full' : 'top-full']"
      >
        <li
          v-for="(file, index) in fileList"
          :key="index"
        >
          <NuxtLink
            :to="file.url"
            target="_blank"
            class="link"
          >
            <EpIcon
              name="file_present"
              :size="20"
            />
            <span>{{ file.name }}</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
    <div
      v-if="timestamp"
      class="ml-auto flex items-center gap-x-1"
    >
      <span class="text-xs text-default">Written by: Xangle</span>
      <InfoTooltip :tooltip-text="timestamp" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.link-container {
  @apply relative;

  &:hover {
    @apply text-default;
    .link-list {
      @apply opacity-100 z-50;
    }
  }

  .list-button {
    @apply flex items-center gap-x-1 text-default;
    transition: all 0.3s ease;

    //&:hover {
    //  @apply text-default;
    //
    //  .link-list {
    //    @apply opacity-100;
    //  }
    //
    //}
  }

  .link-list {
    @apply absolute left-[calc(100%-1rem)] opacity-0 flex flex-col -z-10 bg-white rounded-xl;
    transition: all 0.3s ease;

    &:hover {
      @apply opacity-100 z-50;
    }

    .link {
      @apply p-2 flex gap-x-1 items-center whitespace-nowrap text-sm font-bold rounded-xl shadow-primary/20 shadow-[0_16px_32px_0];

      &:hover {
        @apply bg-default/10;
      }

      &:focus,
      &:active {
        @apply bg-primary/20 text-primary;
      }
    }
  }
}
</style>