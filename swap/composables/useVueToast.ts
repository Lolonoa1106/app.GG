import * as Toast from 'vue-toastification'

export const useVueToast = () => {
  const { useToast } = Toast
  let toast
  if (process.client) {
    toast = useToast()
  }

  return {
    toast
  }
}