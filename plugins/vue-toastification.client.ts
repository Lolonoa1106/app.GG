import 'vue-toastification/dist/index.css'

import { defineNuxtPlugin } from 'nuxt/app'
import Toast from 'vue-toastification'

export default defineNuxtPlugin((nuxtApp) => {
  // const options: PluginOptions = {
  const options = {
    icon: false,
    timeout: 1000 * 5,
    hideProgressBar: true,
    shareAppContext: true,
    closeButton: false,
    toastClassName: 'toast-container',
    bodyClassName: 'toast-body',
  }
  nuxtApp.vueApp.use(Toast, options)
})