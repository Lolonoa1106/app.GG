import { useWindowSize } from '@vueuse/core'

export const useMedia = () => {
  const { width } = useWindowSize()

  const isDesktop = computed(() => width.value >= 1280)
  const isMobile = computed(() => width.value < 1280)

  return { isDesktop, isMobile }
}