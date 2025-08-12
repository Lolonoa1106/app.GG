import { QueryCache, VueQueryPlugin, type VueQueryPluginOptions } from '@tanstack/vue-query'

import { defineNuxtPlugin } from '#imports'

export default defineNuxtPlugin(nuxtApp => {
  const queryPluginOptions: VueQueryPluginOptions = {
    queryClientConfig: {
      queryCache: new QueryCache(),
      defaultOptions: {
        queries: {
          refetchOnMount: false,
          refetchOnWindowFocus: false,
          refetchOnReconnect: false,
          refetchInterval: false,
        },
      },
    },
  }
  nuxtApp.vueApp.use(VueQueryPlugin, queryPluginOptions)
})