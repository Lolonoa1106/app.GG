<template>
  <!-- total amount -->
  <div class="item-title">
    1. {{ translate('content.disclosure.total_lockup') }}
  </div>
  <div class="item-content">
    {{ lockupTotalAmount }}
    <!--      {v} % of current circulating supply-->
    <span class="ml-1">({{ translate('content.disclosure.current_supply', {v: currentCirculatingSupply}) }})</span>
  </div>

  <!-- token supply -->
  <div class="item-title">
    2. {{ translate('content.disclosure.general_information') }}
  </div>

  <div class="pl-4">
    <LabelAndValue
      :label="translate('content.disclosure.total_issuance_amount')"
      :value="totalTokenSupply"
    />

    <LabelAndValue
      :label="translate('content.disclosure.circulating_amount_before')"
      :value="beforeCirculatingSupply"
    />

    <LabelAndValue
      :label="translate('content.disclosure.circulating_amount_after')"
      :value="afterCirculatingSupply"
    />
  </div>

  <div class="item-title">
    3. {{ translate('content.disclosure.lockup_period') }}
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

  <div class="item-title">
    4. {{ translate('content.disclosure.lockup_details') }}
  </div>
  <div class="pl-4">
    <LabelAndValue
      :label="translate('content.disclosure.lockup_token_name_symbol')"
      :value="data.token_name + ` (${data.token_symbol})`"
    />

    <LabelAndValue
      :label="translate('content.disclosure.lockup_wallet_address')"
      :value="afterCirculatingSupply"
    />
  </div>

  <!-- purpose of token lockup -->
  <div class="item-title">
    5. {{ translate('content.disclosure.lockup_other_information') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import LabelAndValue from '~/components/@pages/content/disclosure/components/LabelAndValue.vue'
import { setComma, setFixed } from '~/utils/number'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const lockupTotalAmount = computed(() => {
  if (!props.data.lockup_total_amount) {
    return '-'
  }
  return setComma(props.data.lockup_total_amount)
})

const totalTokenSupply = computed(() => {
  if (!props.data.total_token_supply) {
    return '-'
  }
  return setComma(props.data.total_token_supply)
})

const beforeCirculatingSupply = computed(() => {
  if (!props.data.before_circulating_supply) {
    return '-'
  }
  return setComma(props.data.before_circulating_supply)
})

const afterCirculatingSupply = computed(() => {
  if (!props.data.after_circulating_supply) {
    return '-'
  }
  return setComma(props.data.after_circulating_supply)
})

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

const currentCirculatingSupply = computed(() => {
  if (!props.data.lockup_total_amount || !props.data.before_circulating_supply) {
    return '-'
  }
  return setComma(setFixed(props.data.lockup_total_amount / props.data.before_circulating_supply * 100, 2))
})
</script>

<style scoped lang="scss">

</style>
