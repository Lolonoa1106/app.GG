import { computed, onMounted, ref } from 'vue'

export const useTimerWorker = (mode: 'timer' | 'interval') => {
  const worker = ref<Worker | null>(null)
  const isWorking = computed(() => !!worker.value)
  const pendingWorkerConfig = ref<{ callback: () => void; time: number } | null>(null)

  // SSR과 클라이언트 모두에서 호출 가능한 함수
  const startWorker = (callback: () => void, time: number) => {
    // 브라우저 환경이 아닌 경우 설정만 저장해두고 리턴
    if (typeof window === 'undefined') {
      pendingWorkerConfig.value = { callback, time }
      return
    }
    
    // 브라우저 환경인 경우 바로 Worker 생성
    createWorker(callback, time)
  }

  // 실제로 Worker를 생성하는 함수
  const createWorker = (callback: () => void, time: number) => {
    try {
      worker.value = new Worker(`/workers/${mode}.worker.js`)
      worker.value.onmessage = callback
      worker.value.postMessage(time)
    } catch (error) {
      console.error('Worker 생성 중 오류 발생:', error)
    }
  }

  const terminateWorker = () => {
    if (worker.value) {
      worker.value.postMessage('terminate')
      worker.value.terminate()
      worker.value = null
    }
    // 대기 중인 Worker 설정도 제거
    pendingWorkerConfig.value = null
  }

  // 클라이언트 사이드로 전환된 후 실행
  onMounted(() => {
    // SSR에서 호출되어 대기 중인 Worker 설정이 있으면 생성
    if (pendingWorkerConfig.value) {
      const { callback, time } = pendingWorkerConfig.value
      createWorker(callback, time)
      pendingWorkerConfig.value = null
    }
  })

  return {
    isWorking,
    startWorker,
    terminateWorker
  }
}