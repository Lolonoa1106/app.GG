<template>
  <!-- applicable dates -->
  <div class="item-title">
    1. {{ translate('content.disclosure.mint_date') }}
  </div>
  <div
    class="item-content"
    v-if="startDate && endDate"
  >
    {{ startDate }}<span v-if="endDate"> ~ {{ endDate }}</span>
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

  <!-- mint type -->
  <div class="item-title">
    3. {{ translate('content.disclosure.mint_type') }}
  </div>
  <div class="item-content">
    {{ mintType }}
  </div>

  <!-- purpose of token mint -->
  <div class="item-title">
    4. {{ translate('content.disclosure.general_information') }}
  </div>
  <div class="pl-4">
    <LabelAndValue
      :label="translate('content.disclosure.token_symbol')"
      :value="data.token_symbol"
    />
    <LabelAndValue
      :label="translate('content.disclosure.mint_amount')"
      :value="mintAmount"
    />
    <LabelAndValue
      v-if="data.mint_amount_usd"
      :label="translate('content.disclosure.value_in_usd')"
      :value="mintAmountUsd"
    />
  </div>

  <!-- details -->
  <div class="item-title">
    5. {{ translate('content.disclosure.mint_details') }}
  </div>

  <div class="pl16">
    <LabelAndValue
      :label="translate('content.disclosure.mint_before_amount')"
      :value="beforeAmount"
    />

    <LabelAndValue
      :label="translate('content.disclosure.mint_accumulate_amount')"
      :value="accumulateAmount"
    />

    <LabelAndValue>
      <template #label>
        {{ translate('content.disclosure.mint_transaction_link') }}:
        <span
          class="ml-1"
          v-if="!isMintTransactionLink"
        >-</span>
      </template>
      <template #value>
        <div
          class="pl16"
          v-for="(item, idx) in data.mint_transaction_link"
          :key="item.title"
        >
          <div>
            <span class="mr4">{{ idx + 1 }})</span>
            <span
              v-if="item.title"
              class="mr4"
            >{{ item.title }}:</span>
            <NuxtLink
              target="_blank"
              :href="item.url"
            >
              {{ item.url }}
            </NuxtLink>
          </div>
        </div>
      </template>
    </LabelAndValue>
  </div>

  <!-- other information -->
  <div class="item-title">
    6. {{ translate('content.disclosure.mint_other_information') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import LabelAndValue from '~/components/@pages/content/disclosure/components/LabelAndValue.vue'
import { setComma } from '~/utils/number'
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
  return props.data.announcement_type ? capitalizeFirstLetterWithDelimiter(props.data.announcement_type, '_') : translate('content.disclosure.no_data')
})

const mintType = computed(() => {
  return props.data.mint_type ? capitalizeFirstLetterWithDelimiter(props.data.mint_type, '_') : translate('content.disclosure.no_data')
})

const isMintTransactionLink = computed(() => {
  return (
    props.data.mint_transaction_link &&
    props.data.mint_transaction_link.length > 0
  )
})

const mintAmount = computed(() => {
  return setComma(props.data.mint_amount)
})

const mintAmountUsd = computed(() => {
  return setComma(setFixed(props.data.mint_amount_usd, 2))
})

const beforeAmount = computed(() => {
  return setComma(props.data.mint_before_amount)
})

const accumulateAmount = computed(() => {
  return setComma(props.data.mint_accumulate_amount)
})
</script>

<style scoped lang="scss">

</style>
