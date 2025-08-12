<template>
  <!-- timeline type -->
  <div class="item-title">
    1. {{ translate('content.disclosure.timeline') }}
  </div>
  <div class="item-content">
    {{ timelineType }}
  </div>

  <!-- announcement date -->
  <div class="item-title">
    2. {{ translate('content.disclosure.announcement_date') }}
  </div>
  <div
    class="item-content"
    v-if="!parsedDate"
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ parsedDate }}
  </div>

  <!-- report type -->
  <div class="item-title">
    3. {{ translate('content.disclosure.report_type') }}
  </div>
  <div class="item-content">
    {{ reportType }}
  </div>

  <!-- details -->
  <div class="item-title">
    4. {{ translate('content.disclosure.key_information') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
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

const timelineType = computed(() => {
  return props.data.timeline_type ? capitalizeFirstLetterWithDelimiter(props.data.timeline_type, '_') : translate('content.disclosure.no_data')
})

const parsedDate = computed(() => {
  if (!props.data.date) {
    return ''
  }
  return formatAbbrDate(props.data.date)
})

const reportType = computed(() => {
  return capitalizeFirstLetterWithDelimiter(props.data.report_type, '_')
})
</script>

<style scoped lang="scss">

</style>
