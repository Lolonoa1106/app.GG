<template>
  <!-- title -->
  <div class="item-title">
    1. {{ translate('content.disclosure.name_of_business') }}
  </div>
  <div class="item-content">
    {{ data.name }}
  </div>

  <!-- date of termination -->
  <div class="item-title">
    2. {{ translate('content.disclosure.date_of_termination') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- reasons for termination -->
  <div class="item-title">
    3. {{ translate('content.disclosure.reason_for_termination') }}
  </div>
  <div
    class="item-content"
    v-html="data.reason"
  />

  <!-- recommended action (users) -->
  <div class="item-title">
    4. {{ translate('content.disclosure.recommended_action') }}
  </div>
  <div
    class="item-content"
    v-html="data.action"
  />

  <!-- other relevant details -->
  <div class="item-title">
    5. {{ translate('content.disclosure.relevant_info') }}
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
