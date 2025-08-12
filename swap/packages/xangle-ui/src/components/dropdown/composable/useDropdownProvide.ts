import type { Ref } from 'vue'
import { computed, provide, ref } from 'vue'

import { DROPDOWN_PROVIDE } from '../../../constant/provide.constant'
import type { IBcDropdownItem } from '../dropdown.type'

export type DropdownProvide<T = any> = {
  list: Ref<IBcDropdownItem[] | undefined>
  value: Ref<T>
  selectedItem: Ref<IBcDropdownItem>
  isShow: Ref<boolean>
}

export type DropdownProvideParams<T = any> = Pick<DropdownProvide<T>, 'list' | 'value'>

export const useDropdownProvide = <T = any>({ value, list }: DropdownProvideParams<T>) =>{
  const isShow = ref(false)
  const defaultSelectedItem = {
    label: '',
    value: ''
  }
  
  const selectedItem = computed<IBcDropdownItem>(()=> {
    if (!list.value){
      return defaultSelectedItem
    }
    for (const item of list.value) {
      if (JSON.stringify(item.value) === JSON.stringify(value.value)) return item
      if (item.subItems) {
        const subItem = item.subItems.find(subItem => JSON.stringify(subItem.value) === JSON.stringify(value.value))
        if (subItem) return subItem
      }
    }
    return defaultSelectedItem
  })

  provide<DropdownProvide>(DROPDOWN_PROVIDE, {
    list,
    value,
    selectedItem,
    isShow
  })

  return {
    isShow,
    selectedItem
  }
}