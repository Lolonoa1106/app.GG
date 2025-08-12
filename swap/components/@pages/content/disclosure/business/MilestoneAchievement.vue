<template>
  <!-- name -->
  <div class="item-title">
    1. {{ translate('common.name') }}
  </div>
  <div
    class="item-content"
    v-html="data.name"
  />

  <!-- date -->
  <div class="item-title">
    2. {{ translate('common.date') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- accomplished -->
  <div class="item-title">
    3. {{ translate('content.disclosure.is_accomplished') }}
  </div>
  <div class="item-content">
    {{ isAccomplished }}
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

const isAccomplished = computed(() => {
  return props.data.accomplished ? translate('common.yes') : translate('common.no')
})
</script>

<style scoped lang="scss">

</style>
