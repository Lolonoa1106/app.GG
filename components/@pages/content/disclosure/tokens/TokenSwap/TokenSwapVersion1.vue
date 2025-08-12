<template>
  <!-- applicable dates -->
  <div class="item-title">
    1. {{ translate('content.disclosure.applicable_dates') }}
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

  <!-- purpose of token swap -->
  <div class="item-title">
    3. {{ translate('content.disclosure.swap_purpose') }}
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

  <!-- details -->
  <div class="item-title">
    4. {{ translate('content.disclosure.details') }}
  </div>
  <!-- token name -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.token_name') }}: </b>{{ data.token_name }}
  </div>
  <!-- swap amount -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.swap_amount') }}: </b>{{ swapAmount }}
  </div>
  <!-- supporting exchange -->
  <div class="item-content">
    <b>{{ translate('content.disclosure.supporting_exchanges') }} </b>
    <span class="text-xs">({{ translate('common.exchange_name') }}: {{ translate('common.url') }})</span>
    <b>: </b>
    <span v-if="!isSupportingExchange"> {{ '-' }}</span>
  </div>
  <template v-if="isSupportingExchange">
    <div
      class="item-content depth"
      v-for="(exchange, idx) in data.supporting_exchanges"
      :key="exchange.name"
    >
      <span>{{ idx + 1 }}) {{ exchange.name }}: {{ exchange.url }}</span>
    </div>
  </template>

  <!-- other information -->
  <div class="item-title">
    5. {{ translate('content.disclosure.other_important_issues') }}
  </div>
  <div
    class="item-content"
    v-html="data.other_important_issues"
    v-if="data.other_important_issues"
  />
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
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
</script>

<style scoped lang="scss">

</style>
