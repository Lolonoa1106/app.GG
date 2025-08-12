<template>
  <div
    class="flex h-[302px] w-[360px] cursor-pointer flex-col gap-2 rounded-primary p-4 transition-[all_0.3s_ease] hover:bg-primary/10 mobile:h-[218px] mobile:w-[224px] mobile:p-2"
  >
    <div>
      <NuxtImg
        :src="props.imgSrc"
        class="h-full w-full rounded-primary object-cover desktop:h-[185px]"
      />
    </div>
    <p class="line-clamp-2 min-h-0 w-full grow text-left text-lg font-bold mobile:text-base">
      {{ props.content }}
    </p>
    <span class="mt-auto text-left text-default">{{ publishedDate }}</span>
  </div>
</template>

<script setup lang="ts">
export type IProps = {
  imgSrc: string
  content: string
  publishedDate: string
}
const props = defineProps<IProps>()
</script>

<style scoped lang="scss">

</style>