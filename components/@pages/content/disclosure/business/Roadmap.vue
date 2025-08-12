<template>
  <div class="content-block">
    <!-- title -->
    <div class="item-title">
      1. {{ translate('common.title') }}
    </div>
    <div class="item-content">
      {{ data.title }}
    </div>

    <!-- timeline type -->
    <div class="item-title">
      2. {{ translate('content.disclosure.timeline') }}
    </div>
    <div class="item-content">
      {{ timelineType }}
    </div>
    <!-- announcement date -->
    <div class="item-title">
      3. {{ translate('content.disclosure.announcement_date') }}
    </div>
    <div
      class="item-content"
      v-if="!announcementDate"
    >
      {{ translate('content.disclosure.no_data') }}
    </div>
    <div
      class="item-content"
      v-else
    >
      {{ announcementDate }}
    </div>
    <!-- details -->
    <div class="item-title">
      4. {{ translate('content.disclosure.details') }}
    </div>
    <div
      class="item-content"
      v-html="data.details"
    />
  </div>
</template>

<script setup lang="ts">
import { capitalizeFirstLetterWithDelimiter, useI18n } from '#imports'
import type { JsonNode } from '~/api/repository'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const timelineType = computed(() => {
  return props.data.timeline_type ? capitalizeFirstLetterWithDelimiter(props.data.timeline_type, '_') : translate('content.disclosure.no_data')
})

const announcementDate = computed(() => {
  if (!props.data.announcement_date) {
    return ''
  }
  return formatAbbrDate(props.data.announcement_date)
})
</script>

<style scoped lang="scss">

</style>
