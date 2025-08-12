<template>
  <!-- applicable dates -->
  <div class="item-title">
    1. {{ translate('content.disclosure.swap_date') }}
  </div>
  <div
    v-if="startDate || endDate"
    class="item-content"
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

  <div class="item-title">
    3. {{ translate('content.disclosure.general_information') }}
  </div>
  <div class="pl-4">
    <LabelAndValue
      :label="translate('content.disclosure.token_name_change')"
      :value="`${data.old_token_name} → ${data.new_token_name}`"
    />
    <LabelAndValue
      :label="translate('content.disclosure.token_symbol_change')"
      :value="`${data.old_token_symbol} → ${data.new_token_symbol}`"
    />
    <LabelAndValue
      :label="translate('content.disclosure.swap_amount')"
      :value="swapAmount"
    />

    <LabelAndValue>
      <template #label>
        {{ translate('content.disclosure.supporting_exchanges') }}:
        <span
          class="ml-1"
          v-if="!isSupportingExchange"
        >-</span>
      </template>
      <template #value>
        <div
          class="pl-4"
          v-for="(item, idx) in data.supporting_exchanges"
          :key="item.name"
        >
          <div>
            <span class="mr-1">{{ idx + 1 }})</span>
            <span
              v-if="item.name"
              class="mr-1"
            >{{ item.name }}:</span>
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

  <div class="item-title">
    4. {{ translate('token_swap_details') }}
  </div>
  <div class="pl-4">
    <LabelAndValue
      :label="translate('issuance_amount_change')"
      :value="`${oldIssuanceAmount} → ${newIssuanceAmount}`"
    />

    <LabelAndValue
      :label="translate('circulating_amount_change')"
      :value="`${oldCirculatingAmount} → ${newCirculatingAmount}`"
    />

    <LabelAndValue
      :label="translate('token_swap_ratio')"
      :value="`${data.old_swap_ratio}:${data.new_swap_ratio}`"
    />
  </div>

  <!-- other information -->
  <div class="item-title">
    5. {{ translate('content.disclosure.swap_other_details') }}
  </div>
  <div
    class="item-content"
    v-html="data.purpose"
    v-if="data.purpose"
  />
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
</template>

<script setup lang="ts">
import { useI18n } from '#imports'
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

const swapAmount = computed(() => {
  return setComma(props.data.swap_amount)
})

const isSupportingExchange = computed(() => {
  if (!Array.isArray(props.data.supporting_exchanges)) return false
  return props.data.supporting_exchanges.some(i => {
    return i.name && i.url
  })
})

const oldIssuanceAmount = computed(() => {
  return setComma(props.data.old_issuance_amount)
})

const newIssuanceAmount = computed(() => {
  return setComma(props.data.new_issuance_amount)
})

const oldCirculatingAmount = computed(() => {
  return setComma(props.data.old_circulating_amount)
})

const newCirculatingAmount = computed(() => {
  return setComma(props.data.new_circulating_amount)
})
</script>

<style scoped lang="scss">

</style>
