<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <!-- category -->
  <div class="item-title">
    1. {{ translate('content.disclosure.category') }}
  </div>
  <div class="item-content">
    <span v-if="isOtherCategory">{{ translate('content.disclosure.others') }}: </span>{{
      supportCategory
    }}
  </div>

  <!-- applicable date -->
  <div class="item-title">
    2. {{ translate('content.disclosure.applicable_date') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- token service provider -->
  <div class="item-title">
    3. {{ translate('content.disclosure.service_provider') }}
  </div>

  <div class="item-content">
    <b>{{ translate('common.name') }}: </b>{{ data.provider_name }}
  </div>
  <div class="item-content">
    <b>{{ translate('common.company_website') }}: </b>{{ data.provider_website }}
  </div>

  <div class="item-content first ">
    <strong>{{ translate('content.disclosure.company_details') }}: </strong>
  </div>
  <div
    class="item-content depth auto-translation"
    v-html="data.provider_details"
  />

  <!-- details -->
  <div class="item-title">
    4. {{ translate('content.disclosure.details') }}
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

const isOtherCategory = computed(() => {
  return props.data.support_category === 'others'
})

const supportCategory = computed(() => {
  if (props.data.support_category === 'others') {
    return capitalizeFirstLetterWithDelimiter(props.data.support_category_others, '_')
  }
  return capitalizeFirstLetterWithDelimiter(props.data.support_category, '_')
})

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.applicable_date)
})
</script>

<style scoped lang="scss">

</style>
