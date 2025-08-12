<template>
  <!-- exchange name -->
  <div class="item-title">
    1. {{ translate('common.exchange_name') }}
  </div>
  <div class="item-content">
    {{ data.exchange_name }}
  </div>

  <!-- date -->
  <div class="item-title">
    2. {{ translate('common.date') }} ({{ translate('content.disclosure.estimated_date') }})
  </div>
  <div class="item-content">
    <span v-if="data.to_be_determined">{{
      translate('content.disclosure.tbd')
    }}</span>
    <span v-else>{{ parsedDate }}</span>
  </div>

  <!-- details -->
  <div class="item-title">
    3. {{ translate('content.disclosure.details') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
  />
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.date)
})
</script>

<style scoped lang="scss">

</style>
