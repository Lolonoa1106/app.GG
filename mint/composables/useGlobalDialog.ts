import {
  Component, computed,
  getCurrentInstance,
  h,
  onBeforeUnmount, render, type VNode, VNodeProps,
} from 'vue'

import GlobalDialogLayout from '~/layouts/GlobalDialogLayout.vue'

export type IGlobalDialog<T> = {
    component: Component,
    componentProps: T,
}

export type IGlobalDialogObject = {
    targetDiv: HTMLDivElement,
    dialog: VNode | null,
    confirmCallback: (value: unknown) => void,
    cancelCallback: (value: unknown) => void,
    closeCallback: (value: unknown) => void,
}

declare global {
    interface Window {
        globalDialogMap: Map<string, IGlobalDialogObject>
    }
}

export const useGlobalDialog = () => {
  const isClient = computed(() => process.client)
  if (isClient.value) {
    if (!window.globalDialogMap) window.globalDialogMap = new Map<string, IGlobalDialogObject>()
  }
  const dialogKeyList:string[] = []
  const instance = getCurrentInstance()

  const getGlobalObject = () => {
    if (isClient.value && instance?.parent?.type.__name === 'GlobalDialogLayout') {
      const key = String(instance.parent.props.randomKey)
      const globalObj = window.globalDialogMap.get(key)
      if (globalObj) {
        return globalObj
      }
    }
  }

  const removeComponent = (globalObj: IGlobalDialogObject) => {
    globalObj.dialog = null
    render(null, globalObj.targetDiv)
    globalObj.targetDiv.remove()
  }

  const onDialogConfirm = (param?: unknown) => {
    const globalObj = getGlobalObject()
    if (globalObj) {
      globalObj.confirmCallback(param)
      removeComponent(globalObj)
    }
  }

  const onDialogCancel = (param?: unknown) => {
    const globalObj = getGlobalObject()
    if (globalObj) {
      globalObj.cancelCallback(param)
      removeComponent(globalObj)
    }
  }

  const onDialogClose = (param?: unknown) => {
    const globalObj = getGlobalObject()
    if (globalObj) {
      globalObj.closeCallback(param)
      removeComponent(globalObj)
    }
  }

  const getRandomKey = (componentName: string): string => {
    if (isClient.value && window.globalDialogMap.get(componentName)) {
      return getRandomKey(`${componentName}_${Math.floor(Math.random() * 10)}`)
    }
    return componentName
  }

  const getResultObj = (key: string) => {
    return {
      onDialogConfirm: (callback?: (value: unknown) => void) => {
        if (callback && isClient.value) {
          const globalObj = window.globalDialogMap.get(key)
          if (globalObj) {
            globalObj.confirmCallback = callback
          }
        }
        return getResultObj(key)
      },
      onDialogCancel: (callback?: (value: unknown) => void) => {
        if (callback && isClient.value) {
          const globalObj = window.globalDialogMap.get(key)
          if (globalObj) {
            globalObj.cancelCallback = callback
          }
        }
        return getResultObj(key)
      },
      onDialogClose: (callback?: (value: unknown) => void) => {
        if (callback && isClient.value) {
          const globalObj = window.globalDialogMap.get(key)
          if (globalObj) {
            globalObj.closeCallback = callback
          }
        }
        return
      }
    }
  }

  const dialog = <T = unknown>(param: IGlobalDialog<T>) => {
    // 컴포넌트 명이 타입추론이 안되서 ignore 처리
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const key = getRandomKey(param.component['__name'] || 'random')
    if (isClient.value) {
      const targetDiv = document.createElement('div')
      dialogKeyList.push(key)

      const vNode = h(GlobalDialogLayout, { randomKey: key }, () => h(param.component, param.componentProps))
      if (instance && instance.appContext) {
        vNode.appContext = instance.appContext
      }
      render(vNode, targetDiv)
      document.body.appendChild(targetDiv)

      window.globalDialogMap.set(key, {
        targetDiv,
        dialog: vNode,
        confirmCallback: () => { return },
        cancelCallback: () => { return },
        closeCallback: () => { return },
      })
    }

    return getResultObj(key)
  }

  onBeforeUnmount(()=> {
    if (isClient.value) {
      dialogKeyList.forEach((key) => {
        window.globalDialogMap.delete(key)
      })
    }
  })

  return {
    dialog,
    onDialogConfirm,
    onDialogCancel,
    onDialogClose,
  }
}