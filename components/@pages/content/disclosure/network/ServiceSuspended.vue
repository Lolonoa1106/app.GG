<template>
  <!-- suspended business -->
  <div class="item-title">
    1. {{ translate('content.disclosure.suspended_business') }}
  </div>
  <div class="item-content">
    {{ data.suspended_business }}
  </div>

  <!-- applicable dates -->
  <div class="item-title">
    2. {{ translate('content.disclosure.applicable_dates') }}
  </div>
  <div
    class="item-content"
    v-if="startDate || endDate"
  >
    {{ startDate }}<span v-if="endDate"> ~ {{ endDate }}</span>
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>

  <!-- expected_loss_amount -->
  <div class="item-title">
    3. {{ translate('content.disclosure.expected_loss_amount') }}
  </div>
  <div class="item-content">
    {{ expectedLossAmount }}
  </div>
  <!-- reason -->
  <div class="item-title ">
    4. {{ translate('content.disclosure.relevant_info') }}
  </div>
  <div
    class="item-content auto-translation"
    v-html="data.reason"
  />

  <!-- countermeasures -->
  <div class="item-title">
    5. {{ translate('content.disclosure.countermeasures') }}
  </div>
  <div
    class="item-content"
    v-html="data.countermeasures"
  />

  <!-- description -->
  <div class="item-title">
    6. {{ translate('content.disclosure.relevant_info') }}
  </div>
  <div
    class="item-content"
    v-html="data.other_information"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { formatAbbrDate } from '~/utils/date'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const startDate = computed(() => {
  return formatAbbrDate(props.data.start_date)
})

const endDate = computed(() => {
  return formatAbbrDate(props.data.end_date)
})

const expectedLossAmount = computed(() => {
  return setComma(props.data.expected_loss_amount)
})
</script>

<style scoped lang="scss">

</style>
