export const usePagePath = () => {
  const route = useRoute()
  const isPortfolio = computed(() => route.path.includes('/portfolio'))
  const isFaucet = computed(() => route.path.includes('/faucet'))

  return {
    isPortfolio,
    isFaucet
  }
}