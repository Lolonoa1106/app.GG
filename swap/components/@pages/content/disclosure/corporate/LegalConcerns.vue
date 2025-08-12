<template>
  <div class="content-block">
    <!-- title -->
    <div class="item-title">
      1. {{ translate('common.title') }}
    </div>
    <div
      class="item-content"
      v-html="data.title"
    />

    <!-- jurisdiction -->
    <div class="item-title">
      2. {{ translate('content.disclosure.jurisdiction') }}
    </div>
    <div class="item-content">
      <span v-if="data.jurisdiction">{{
        translate(`content.disclosure.country.${data.jurisdiction}`)
      }}</span>
    </div>

    <!-- plaintiff -->
    <div class="item-title">
      3. {{ translate('content.disclosure.plaintiff') }}
    </div>
    <div class="item-content">
      {{ data.plaintiff }}
    </div>

    <!-- defendant -->
    <div class="item-title">
      4. {{ translate('content.disclosure.defendant') }}
    </div>
    <div class="item-content">
      {{ data.defendant }}
    </div>

    <!-- description -->
    <div class="item-title">
      5. {{ translate('content.disclosure.description') }}
    </div>
    <div
      class="item-content"
      v-html="data.details"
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
