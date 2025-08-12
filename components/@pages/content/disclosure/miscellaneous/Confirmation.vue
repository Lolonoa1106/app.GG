<template>
  <!-- article title or subject matter -->
  <div class="item-title">
    1. {{ translate('content.disclosure.title_subject') }}
  </div>
  <div
    class="item-content"
    v-html="data.title"
  />

  <!-- main associated press or media -->
  <div class="item-title">
    2. {{ translate('content.disclosure.press_media') }}
  </div>
  <div
    class="item-content"
    v-if="data.main_media"
  >
    {{ data.main_media }}
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>

  <!-- response and details -->
  <div class="item-title">
    3. {{ translate('content.disclosure.response_and_details') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />


  <!-- date of occurrence -->
  <div class="item-title">
    4. {{ translate('content.disclosure.date_occur') }}
  </div>
  <div
    class="item-content"
    v-if="data.occurrence_date"
  >
    {{ occurrenceDate }}
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>

  <!-- next scheduled response date to rumors -->
  <div class="item-title">
    5. {{ translate('content.disclosure.next_schedule') }}
  </div>
  <div
    class="item-content"
    v-if="data.next_date"
  >
    {{ nextDate }}
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const occurrenceDate = computed(() => {
  return formatAbbrDate(props.data.occurrence_date)
})

const nextDate = computed(() => {
  return formatAbbrDate(props.data.next_date)
})
</script>

<style scoped lang="scss">

</style>
