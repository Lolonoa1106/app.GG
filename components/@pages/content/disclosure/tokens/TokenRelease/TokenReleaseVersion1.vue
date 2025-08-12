<template>
  <!-- period -->
  <div class="item-title">
    1. {{ translate('content.disclosure.release_period') }}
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

  <!-- total amount -->
  <div class="item-title">
    2. {{ translate('content.disclosure.total_released') }}
  </div>
  <div class="item-content">
    {{ totalReleasedAmount }}
    <!--      {v} % of current circulating supply-->
    <span class="ml-1">({{ translate('content.disclosure.current_supply', {v: currentCirculatingSupply}) }})</span>
  </div>

  <!-- token supply -->
  <div class="item-title">
    3. {{ translate('content.disclosure.token_supply') }}
  </div>
  <!-- total supply -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.total_supply') }}: </b>{{ totalTokenSupply }}
  </div>
  <!-- circulating supply before -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.before_token_release') }}: </b>{{ beforeCirculatingSupply }}
  </div>
  <!-- circulating supply after -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.after_token_release') }}: </b>{{ afterCirculatingSupply }}
  </div>

  <!-- purpose -->
  <div class="item-title">
    4. {{ translate('content.disclosure.release_purpose') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
  />

  <!-- details -->
  <div class="item-title">
    5. {{ translate('content.disclosure.release_details') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { formatAbbrDate } from '~/utils/date'
import { setComma, setFixed } from '~/utils/number'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const startDate = computed(() => {
  if (!props.data.start_date) {
    return ''
  }
  return formatAbbrDate(props.data.start_date)
})

const endDate = computed(() => {
  if (!props.data.end_date) {
    return ''
  }
  return formatAbbrDate(props.data.end_date)
})

const totalReleasedAmount = computed(() => {
  return setComma(props.data.released_total_amount)
})

const currentCirculatingSupply = computed(() => {
  if (!(props.data.released_total_amount && props.data.before_circulating_supply))
    return '-'
  return setComma(setFixed(props.data.released_total_amount / props.data.before_circulating_supply * 100, 2))
})

const totalTokenSupply = computed(() => {
  return setComma(props.data.total_token_supply)
})

const beforeCirculatingSupply = computed(() => {
  return setComma(props.data.before_circulating_supply)
})

const afterCirculatingSupply = computed(() => {
  return setComma(props.data.after_circulating_supply)
})
</script>

<style scoped lang="scss">

</style>
