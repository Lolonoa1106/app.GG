<template>
  <div
    v-for="(subject, idx) in data.subjects"
    :key="'subject-' + idx"
  >
    <!-- subject -->
    <div class="item-title">
      {{ 1 + idx * 3 }}. {{ translate('content.disclosure.subject') }}
    </div>
    <div class="item-content">
      {{ data.subjects[idx].subject }}
    </div>

    <!-- applicable dates -->
    <div class="item-title">
      {{ 2 + idx * 3 }}. {{ translate('content.disclosure.applicable_dates') }}
    </div>
    <div
      class="item-content"
      v-if="!subject.date_start && !subject.date_end"
    >
      {{ translate('content.disclosure.no_data') }}
    </div>
    <div
      class="item-content"
      v-else
    >
      {{
        formatAbbrDate(subject.date_start)
      }}<span v-if="subject.date_end">
        ~ {{ formatAbbrDate(subject.date_end) }}</span>
    </div>

    <!-- details -->
    <div class="item-title ">
      {{ 3 + idx * 3 }}. {{ translate('content.disclosure.details') }}
    </div>
    <div
      class="item-content auto-translation"
      v-html="data.subjects[idx].details"
    />
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'

interface IProps {
  data: JsonNode
}

defineProps<IProps>()

const { translate } = useTranslator()
</script>

<style scoped lang="scss">

</style>
