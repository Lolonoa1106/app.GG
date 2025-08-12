<template>
  <!-- applicable dates -->
  <div class="item-title">
    1. {{ translate('content.disclosure.applicable_dates') }}
  </div>
  <div
    class="item-content"
    v-if="startDate || endDate"
  >
    {{ startDate }}<span v-if="data.date_end"> ~ {{ endDate }}</span>
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>

  <!-- announcement type -->
  <div class="item-title">
    2. {{ translate('content.disclosure.announcement_type') }}
  </div>
  <div class="item-content">
    {{ announcementType }}
  </div>

  <!-- fork type -->
  <div class="item-title">
    3. {{ translate('content.disclosure.fork_type') }}
  </div>
  <div class="item-content">
    {{ forkType }}
  </div>

  <!-- purpose of token fork -->
  <div class="item-title">
    4. {{ translate('content.disclosure.fork_purpose') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
  />

  <!-- details -->
  <div class="item-title">
    5. {{ translate('content.disclosure.details') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />

  <!-- other information -->
  <div class="item-title">
    6. {{ translate('content.disclosure.other_important_issues') }}
  </div>
  <div
    class="item-content"
    v-html="data.other_important_issues"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { capitalizeFirstLetterWithDelimiter } from '~/utils/string'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const startDate = computed(() => {
  if (!props.data.date_start) {
    return ''
  }
  return formatAbbrDate(props.data.date_start)
})

const endDate = computed(() => {
  if (!props.data.date_end) {
    return ''
  }
  return formatAbbrDate(props.data.date_end)
})

const announcementType = computed(() => {
  return capitalizeFirstLetterWithDelimiter(props.data.announcement_type, '_')
})

const forkType = computed(() => {
  return capitalizeFirstLetterWithDelimiter(props.data.fork_type, '_')
})
</script>

<style scoped lang="scss">

</style>
