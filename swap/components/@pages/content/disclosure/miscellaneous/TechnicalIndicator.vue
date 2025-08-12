<template>
  <!-- title -->
  <div class="item-title">
    1. {{ translate('common.title') }}
  </div>
  <div class="item-content">
    {{ data.title }}
  </div>

  <!-- indicator type -->
  <div class="item-title">
    2. {{ translate('common.type') }}
  </div>
  <div class="item-content">
    {{ translate(`content.disclosure.${data.indicator_type}`) }}
  </div>

  <!-- applicable dates -->
  <div class="item-title">
    3. {{ translate('content.disclosure.applicable_date') }}
  </div>
  <div
    class="item-content"
    v-if="!startDate"
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
  <div
    class="item-content"
    v-else
  >
    {{ startDate }}
  </div>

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

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const startDate = computed(() => {
  return formatAbbrDate(props.data.date_start)
})
</script>

<style scoped lang="scss">

</style>
