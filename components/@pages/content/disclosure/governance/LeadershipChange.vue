<template>
  <!-- leadership change : current -->
  <div class="item-title">
    1. {{ translate('content.disclosure.current') }}
  </div>
  <div class="item-content">
    <table class="leader-table w-90">
      <thead>
        <tr>
          <th>{{ translate('content.disclosure.position_title') }}</th>
          <th>{{ translate('content.disclosure.first_name') }}</th>
          <th>{{ translate('content.disclosure.last_name') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(leader, idx) in data.leadership_before"
          :key="'before-' + idx"
        >
          <td>{{ leader.position }}</td>
          <td>{{ leader.first_name }}</td>
          <td>{{ leader.last_name }}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- leadership change : newly -->
  <div class="item-title">
    2. {{ translate('content.disclosure.newly_add') }}
  </div>
  <div class="item-content">
    <table class="leader-table w-90">
      <thead>
        <tr>
          <th>{{ translate('content.disclosure.position_title') }}</th>
          <th>{{ translate('content.disclosure.first_name') }}</th>
          <th>{{ translate('content.disclosure.last_name') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(leader, idx) in data.leadership_after"
          :key="'after-' + idx"
        >
          <td>{{ leader.position }}</td>
          <td>{{ leader.first_name }}</td>
          <td>{{ leader.last_name }}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- applicable date -->
  <div class="item-title">
    3. {{ translate('content.disclosure.applicable_date') }}
  </div>
  <div class="item-content">
    {{ parsedDate }}
  </div>

  <!-- details about the new management -->
  <div class="item-title">
    4. {{ translate('content.disclosure.new_management') }}
  </div>
  <div
    class="item-content"
    v-if="!data.new_leadership_details.length"
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
  <template v-else>
    <div
      v-for="(leader, idx) in data.new_leadership_details"
      :key="'newly-' + idx"
    >
      <div
        class="item-content c-grey-navy fw700"
        v-if="data.new_leadership_details.length > 1"
      >
        Person {{ idx + 1 }}
      </div>
      <div class="item-content">
        <b>{{ translate('common.name') }}: </b>{{ leader.first_name }}
        {{ leader.last_name }}
      </div>
      <div class="item-content">
        <b>{{ translate('content.disclosure.position_title') }}: </b>{{ leader.position }}
      </div>
      <div class="item-content">
        <b>{{ translate('content.disclosure.social') }}: </b>
        <BcIcon
          v-if="leader.social_type"
          :icon="`social/${leader.social_type.toLowerCase()}`"
          :size="14"
        />
        <!--                <social-logo-->
        <!--                  class="inline-box"-->
        <!--                  size="14"-->
        <!--                  :type="leader.social_type.toLowerCase()"-->
        <!--                  v-if="leader.social_type"-->
        <!--                />-->
        {{ getSocialId(leader.social_id) }}
      </div>
      <!-- short bio -->
      <div class="item-content">
        <b>{{ translate('content.disclosure.short_bio') }}: </b>
      </div>
      <div
        class="item-content depth"
        v-html="data.new_leadership_details[idx].short_bio"
      />
    </div>
  </template>
</template>

<script setup lang="ts">
import { BcIcon } from 'xangle-ui'

import type { JsonNode } from '~/api/repository'

interface IProps {
  data: JsonNode
}

defineProps<IProps>()

const { translate } = useTranslator()

const getSocialId = (id: string) => {
  if (!id) return ''
  return id.startsWith('@') ? id : `@${id}`
}
</script>

<style scoped lang="scss">
.w-90 {
  width: 90% !important;
}

.bd-none {
  border: none !important;
}

.inline-box {
  display: inline-block;
}

.leader-table {
  border-collapse: collapse;

  tr th {
    font-weight: bold;
    color: white;
  }

  tr td {
    @apply border border-default/40;
    //border: 1px solid $grey-e5;
    padding: 6px 10px;
    text-align: center;
    color: white;
  }
}
</style>
