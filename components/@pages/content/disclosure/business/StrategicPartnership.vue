<template>
  <!-- name -->
  <div class="item-title">
    1. {{ translate('content.disclosure.partner_name') }}
  </div>
  <div class="item-content">
    {{ data.partner_name }}
  </div>

  <!-- counter-party website -->
  <div class="item-title">
    2. {{ translate('content.disclosure.counterparty_website') }}
  </div>
  <div class="item-content">
    {{ data.website_url }}
  </div>

  <!-- counter-party details -->
  <div class="item-title">
    3. {{ translate('content.disclosure.counterparty_details') }}
  </div>
  <div
    class="item-content"
    v-html="data.counterparty_details"
  />

  <!-- generate revenue -->
  <div class="item-title">
    4. {{ translate('content.disclosure.generate_revenue') }}
  </div>
  <div
    v-if="hasRevenue"
    class="item-content"
  >
    {{ hasRevenue }}
  </div>

  <!-- logo -->
  <div class="item-title">
    5. {{ translate('content.disclosure.logo') }}
  </div>
  <div class="item-content">
    <NuxtImg
      v-if="data.logo_url"
      :src="data.logo_url"
      width="120"
    />
  </div>

  <!-- applicable dates -->
  <div class="item-title">
    6. {{ translate('content.disclosure.applicable_dates') }}
  </div>
  <div
    v-if="startDate || endDate"
    class="item-content"
  >
    {{ startDate }}
    <span v-if="endDate">~ {{ endDate }}</span>
  </div>
  <div
    v-else
    class="item-content"
  >
    {{ translate('content.disclosure.no_data') }}
  </div>

  <!-- partnership details -->
  <div class="item-title">
    7. {{ translate('content.disclosure.partnership_details') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />
</template>

<script setup lang="ts">
import { useI18n } from '#imports'
import type { JsonNode } from '~/api/repository'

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

const hasRevenue = computed(() => {
  if (props.data.has_revenue === null) {
    return ''
  }
  return props.data.has_revenue ? translate('common.yes') : translate('common.no')
})
</script>

<style scoped lang="scss">

</style>
