<template>
  <!-- token supply -->
  <div class="item-title">
    1. {{ translate('content.disclosure.token_supply') }}
  </div>
  <!-- total supply -->
  <div class="item-content">
    {{ translate('content.disclosure.total_supply') }}: {{ totalSupply }}
  </div>
  <!-- circulating supply -->
  <div class="item-content">
    {{ translate('content.disclosure.circulating_supply') }}: {{ circulatingSupply }}
  </div>

  <!-- date -->
  <div class="item-title">
    2. {{ translate('common.date') }}
  </div>
  <div class="item-content">
    Q{{ data.allocation_quarter }} {{ data.allocation_year }}
  </div>

  <!-- details of allocation -->
  <div class="item-title">
    3. {{ translate('content.disclosure.allocation_details') }}
  </div>

  <template v-if="isSupportingAllocation">
    <div class="item-content">
      <table class="allocation-table mt-2">
        <thead>
          <tr class="bc-greyd2">
            <th>{{ translate('common.name') }}</th>
            <th>{{ translate('common.amount') }}</th>
            <th>{{ translate('common.percentage') }} (%)</th>
            <th>{{ translate('common.wallet_addresses') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(allocation, idx) in data.allocation_details"
            :key="idx"
          >
            <td class="col w-[100px]">
              {{ allocation.name }}
            </td>
            <td class="col w-20">
              {{
                setComma(allocation.amount)
              }}
            </td>
            <td class="col w-[60px]">
              {{ allocation.percentage }}
            </td>
            <td class="col w-40">
              {{ allocation.address }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
  <div
    v-else
    class="item-content depth"
  >
    {{ translate('content.disclosure.no_data') }}
  </div>

  <!-- other information -->
  <div class="item-title">
    4. {{ translate('content.disclosure.relevant_info') }}
  </div>
  <div
    class="item-content"
    v-html="data.details"
    v-if="data.details"
  />
  <div
    class="item-content"
    v-else
  >
    {{ translate('content.disclosure.no_data') }}
  </div>
</template>

<script setup lang="ts">
import type { JsonNode } from '~/api/repository'
import { setComma } from '~/utils/number'

interface IProps {
  data: JsonNode
}

const props = defineProps<IProps>()

const { translate } = useTranslator()

const totalSupply = computed(() => {
  return setComma(props.data.total_supply)
})

const circulatingSupply = computed(() => {
  return setComma(props.data.circulating_supply)
})

const isSupportingAllocation = computed(() => {
  return Array.isArray(props.data.allocation_details)
})
</script>

<style scoped lang="scss">
.allocation-table {
  border-collapse: collapse;
  width: 100%;

  tr th {
    border: 1px solid #d2d2d2;
    //@include setFont(13px, bold, #707070);
  }

  tr td {
    border: 1px solid #e5e5e5;
    padding: 6px 10px;
    text-align: center;
    color: #707070;
  }
}

.allocation-block {
  display: grid;
  grid-template-columns: 25% 15% 15% 40% 5%;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 4px;
  padding: 12px 4px 12px 16px;

  .actor {
    //@include flexRow(center, center);
    @apply flex items-center justify-center;
  }
}
</style>
