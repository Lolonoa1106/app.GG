<template>
  <!-- subject -->
  <div class="item-title">
    1. {{ translate('content.disclosure.subject') }}
  </div>
  <div
    class="item-content"
    v-html="data.subject"
  />

  <!-- date -->
  <div class="item-title">
    2. {{ translate('common.date') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- rating -->
  <div class="item-title">
    3. {{ translate('content.disclosure.rating') }}
  </div>
  <div class="item-content">
    {{ rating }}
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

const parsedDate = computed(() => {
  return formatAbbrDate(props.data.date)
})

const rating = computed(() => {
  return props.data.rating || ''
})
</script>

<style scoped lang="scss">

</style>
