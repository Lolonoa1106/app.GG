import type { IPagination } from '~/types/pagination.type'

export const usePagination = (defaultPagination: IPagination, replace = false) => {
  const pagination = ref<IPagination>({ ...defaultPagination })
  const route = useRoute()
  const router = useRouter()

  const updatePagination = () => {
    const page = Number.parseInt(route.query.page as string)
    pagination.value.page = page || defaultPagination.page
  }

  onBeforeMount(updatePagination)

  watchEffect(() => {
    updatePagination()
  })

  watch(pagination, () => {
    if (replace) {
      router.replace({
        query: {
          ...route.query,
          page: pagination.value.page,
        }
      })
      return
    }
    router.push({
      query: {
        ...route.query,
        page: pagination.value.page,
      }
    })
  }, { deep: true })

  return { pagination }
}