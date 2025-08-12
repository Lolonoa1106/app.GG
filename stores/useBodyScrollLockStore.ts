import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { piniaStores } from '~/stores/pinia.store'

export type ValueMap = {
    [key: string]: any
}

export interface IState {
    scrollTop: number
    style: ValueMap
}

export const useBodyScrollLockStore = defineStore(
  piniaStores.bodyScrollLockStates,
  () => {
    const bodyScrollLockStates = ref<IState[]>([])

    const pushLockStates = (state: IState) => {
      bodyScrollLockStates.value.push(state)
    }

    const popLockStates = () => {
      return bodyScrollLockStates.value.pop()
    }

    const isEmptyLockStates = computed(() => {
      return bodyScrollLockStates.value.length === 0
    })

    return {
      pushLockStates,
      popLockStates,
      isEmptyLockStates,
    }
  },
)
