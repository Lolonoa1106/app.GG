import { inject } from 'vue'

export const useInject = <VALUE>(key: string) => {
  const result = inject<VALUE>(key)
  if (!result)
    throw new Error(
      `부모 컴포넌트에 해당 key:${key.toString()}값을 사용하는 provide가 존재하지 않습니다.`,
    )
  return result
}
 