<template>
  <div class="card-default card-container">
    <div class="rounded-primary bg-primary/10 flex w-fit items-center justify-center p-2">
      <EpIcon
        :name="props.iconName"
        :size="32"
        color="text-primary"
      />
    </div>
    <div class="flex h-full w-full flex-col overflow-hidden">
      <p class="text-default mt-auto truncate text-sm">
        {{ props.label }}
      </p>
      <div class="flex items-center gap-2">
        <p class="text-xl font-bold">
          {{ props.useComma ? setComma(props.value) : props.value }}
          <span
            v-if="props.unit"
            class="text-default"
          >
            {{ props.unit }}
          </span>
        </p>
        <PercentTag
          v-if="props.percentage"
          :value="props.percentage"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import EpIcon from '~/components/icon/EpIcon.vue'
import PercentTag from '~/components/tag/PercentTag.vue'

export type IHomeExplorerCard = {
  iconName: string;
  label: string;
  value: string | number;
  useComma?: boolean;
  unit?: string;
  percentage?: string;
};

const props = defineProps<IHomeExplorerCard>()
</script>

<style scoped lang="scss">
.card-container {
  @apply flex flex-col gap-2 p-4 qhd:p-8;

  @include mobile {
    @apply flex-row;
  }
}
</style>