import { type IState, useBodyScrollLockStore, type ValueMap } from '~/stores/useBodyScrollLockStore'

export const useBodyScrollLock = () => {
  const { pushLockStates, popLockStates, isEmptyLockStates } =
        useBodyScrollLockStore()

  const lockBodyScroll = () => {
    const body = document.body
    const { top, overflow, width, position } = body.style
    const scrollTop =
            window.scrollY ||
            document.documentElement?.scrollTop ||
            body.scrollTop ||
            0

    const state: IState = {
      scrollTop,
      style: { top, overflow, width, position },
    }

    pushLockStates(state)

    window.scrollTo(0, 0)

    body.style.top = `-${scrollTop}px`
    body.style.overflow = 'hidden'
    body.style.width = '100%'
    body.style.position = 'fixed'
  }
  const initBodyScroll = () => {
    const state = popLockStates()

    if (state && isEmptyLockStates) {
      const { scrollTop, style = {} } = state

      for (const [ key, value ] of Object.entries(style)) {
        const body = document.body.style as ValueMap
        body[key] = value ?? ''
      }

      window.scrollTo(0, scrollTop || 0)
    }
  }

  return {
    lockBodyScroll,
    initBodyScroll,
  }
}
