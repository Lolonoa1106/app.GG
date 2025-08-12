<template>
  <div
    v-for="(fd, idx) in data.fields"
    :key="idx"
  >
    <div
      class="item-title item-caption"
      v-if="data.fields.length > 1"
    >
      Field {{ idx + 1 }}
    </div>

    <!-- field name -->
    <div class="item-title">
      {{ translate('content.disclosure.field_name') }}
    </div>
    <div class="item-content">
      {{ fd.name }}
    </div>

    <!-- reason for amending statements -->
    <div class="item-title">
      {{ translate('content.disclosure.amending_reason') }}
    </div>
    <div
      class="item-content"
      v-html="data.fields[idx].reason"
      v-if="isFieldsParam"
    />

    <!--amended -->
    <div class="item-title">
      {{ translate('content.disclosure.amended_field') }}
    </div>
    <div
      class="item-content"
      v-html="data.fields[idx].amended"
      v-if="isFieldsParam"
    />

    <!-- original -->
    <div class="item-title">
      {{ translate('content.disclosure.original_field') }}
    </div>
    <div
      class="item-content"
      v-html="data.fields[idx].original"
      v-if="isFieldsParam"
    />
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const isFieldsParam = computed(() => {
  return props.data.fields && props.data.fields.length > 0
})
</script>

<style scoped lang="scss">
.divide-line {
  margin-top: 40px;
  @apply border-b-2 border-dotted border-default/40;
}
</style>
