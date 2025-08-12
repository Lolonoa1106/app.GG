<template>
  <div class="content-block">
    <!-- title -->
    <div class="item-title">
      1. {{ translate('common.title') }}
    </div>
    <div class="item-content">
      {{ data.title }}
    </div>

    <!-- date (to be accomplished) -->
    <div class="item-title">
      2. {{ translate('content.disclosure.date_to_be_accomplished') }}
    </div>
    <div class="item-content">
      {{ parsedDate }}
    </div>

    <!-- details -->
    <div class="item-title">
      3. {{ translate('content.disclosure.details') }}
    </div>
    <div
      class="item-content"
      v-html="data.details"
    />

    <!-- disclosure url -->
    <div class="item-title">
      4. {{ translate('content.disclosure.roadmap_update_disclosure_url') }}
    </div>
    <div class="item-content">
      {{ data.disclosure_url }}
    </div>
  </div>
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
