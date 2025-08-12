<template>
  <!-- applicable date -->
  <div class="item-title">
    1. {{ translate('content.disclosure.burn_date') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- announcement type -->
  <div class="item-title">
    2. {{ translate('content.disclosure.announcement_type') }}
  </div>
  <div class="item-content">
    {{ announcementType }}
  </div>

  <div class="item-title">
    3. {{ translate('content.disclosure.general_information') }}
  </div>
  <div class="pl-4">
    <LabelAndValue
      :label="translate('content.disclosure.token_symbol')"
      :value="data.token_symbol"
    />

    <LabelAndValue
      :label="translate('content.disclosure.burn_amount')"
      :value="burnAmount"
    />

    <LabelAndValue
      :label="translate('content.disclosure.value_in_usd')"
      :value="burnAmountUsd"
    />
  </div>

  <div class="item-title">
    4. {{ translate('content.disclosure.burn_details') }}
  </div>
  <div class="pl16">
    <div class="item-content">
      <span class="mr-2 font-bold">{{ translate('content.disclosure.before_the_token_burn') }}</span>
    </div>

    <div class="pl-4">
      <LabelAndValue
        :label="translate('content.disclosure.total_issuance_amount')"
        :value="parseSymbolUnit(data.burn_before_total)"
      />
      <LabelAndValue
        :label="translate('content.disclosure.current_circulation')"
        :value="parseSymbolUnit(data.burn_before_current)"
      />
    </div>

    <div class="item-content mt16">
      <span class="mr-2 font-bold">{{ translate('content.disclosure.after_the_token_burn') }}</span>
    </div>

    <div class="pl-4">
      <LabelAndValue
        :label="translate('content.disclosure.total_issuance_amount')"
        :value="parseSymbolUnit(data.burn_after_total)"
      />
      <LabelAndValue
        :label="translate('content.disclosure.current_circulation')"
        :value="parseSymbolUnit(data.burn_after_current)"
      />

      <LabelAndValue>
        <template #label>
          {{ translate('content.disclosure.burn_transaction_link') }}:
          <span
            class="ml-1"
            v-if="!isBurnTransactionLink"
          >-</span>
        </template>
        <template #value>
          <div
            class="pl16"
            v-for="(item, idx) in data.burn_transaction_link"
            :key="item.title"
          >
            <div>
              <span class="mr-1">{{ idx + 1 }})</span>
              <span
                v-if="item.title"
                class="mr-1"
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
  </div>

  <!-- other information -->
  <div class="item-title">
    5. {{ translate('content.disclosure.burn_other_information') }}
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

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.date)
})

const announcementType = computed(() => {
  return props.data.announcement_type ? capitalizeFirstLetterWithDelimiter(props.data.announcement_type, '_') : translate('content.disclosure.no_data')
})

const isBurnTransactionLink = computed(() => {
  return (
    props.data.burn_transaction_link &&
    props.data.burn_transaction_link.length > 0
  )
})

const burnAmount = computed(() => {
  return setComma(props.data.burn_amount)
})

const burnAmountUsd = computed(() => {
  return setComma(setFixed(props.data.burn_amount_usd, 2))
})

const parseSymbolUnit = (value: number | string) => {
  if (!value) return ''
  return setComma(value) + ` ${props.data.token_symbol}`
}
</script>

<style scoped lang="scss">

</style>
