import { DateTime } from 'luxon'

import { FAUCET_ERROR_CODE, TWITTER_LOGIN_URL_PARAM_KEY, TWITTER_RESPONSE } from '~/constants/0g.constant'
import type { IResTwitterUserInfo } from '~/types/twitter.type'

export interface TwitterAuthState {
  isLoading: boolean
  isAuthenticated: boolean
  userInfo: IResTwitterUserInfo | null
  error: string | null
  qualification: boolean | null
}

export const useTwitterAuth = () => {
  const runtimeConfig = useRuntimeConfig()
  const router = useRouter()
  const route = useRoute()

  const state = reactive<TwitterAuthState>({
    isLoading: false,
    isAuthenticated: false,
    userInfo: null,
    error: null,
    qualification: null,
  })

  // Twitter 로그인 URL 요청
  const requestTwitterLoginUrl = async (): Promise<string | null> => {
    try {
      state.isLoading = true
      state.error = null

      const response = await $fetch<{ url: string }>('https://992dkn4ph6.execute-api.us-west-1.amazonaws.com/request-token', {
        method: 'POST',
        body: {
          domain: runtimeConfig.public.serviceEnv === 'production' ? 'hub' : 'hub-dev',
        },
      })

      if (response?.url) {
        return response.url
      } else {
        throw new Error('Failed to get Twitter login URL')
      }
    } catch (error) {
      console.error('Error requesting Twitter login URL:', error)
      state.error = `Error code: ${FAUCET_ERROR_CODE.FAIL_TO_GET_AUTH_DOMAIN}`
      return null
    } finally {
      state.isLoading = false
    }
  }

  // Twitter 로그인 시작
  const startTwitterLogin = async () => {
    const loginUrl = await requestTwitterLoginUrl()
    if (loginUrl) {
      // 현재 페이지 URL을 세션 스토리지에 저장 (콜백 후 돌아오기 위해)
      if (process.client) {
        sessionStorage.setItem('twitter_auth_return_url', window.location.href)
        window.location.href = loginUrl
      }
    }
  }

  // Twitter 사용자 정보 가져오기
  const fetchTwitterUserInfo = async (oauthToken: string, oauthVerifier: string): Promise<boolean> => {
    try {
      state.isLoading = true
      state.error = null

      const userInfo = await $fetch<IResTwitterUserInfo>(
        `https://992dkn4ph6.execute-api.us-west-1.amazonaws.com/user-x-profile?oauth_token=${oauthToken}&oauth_verifier=${oauthVerifier}`
      )

      if (!userInfo) {
        state.error = `Error code: ${FAUCET_ERROR_CODE.FAIL_TO_GET_USER_IFNO}`
        return false
      }

      state.userInfo = userInfo
      state.isAuthenticated = true

      // 자격 요건 확인
      const nowDate = DateTime.now()
      const userCreatedAt = DateTime.fromJSDate(new Date(userInfo.created_at))
      const daysDiff = nowDate.diff(userCreatedAt, 'days').days

      const isQualified = daysDiff >= userInfo.min_creation_days && 
                         userInfo.following_count >= userInfo.min_followers_count

      state.qualification = isQualified

      return true
    } catch (error) {
      console.error('Error fetching Twitter user info:', error)
      state.error = `Error code: ${FAUCET_ERROR_CODE.FAIL_TO_GET_USER_IFNO}`
      return false
    } finally {
      state.isLoading = false
    }
  }

  // URL 파라미터에서 OAuth 토큰 처리
  const handleTwitterCallback = async () => {

    const urlParams = new URLSearchParams(window.location.search)
    const oauthToken = urlParams.get('oauth_token')
    const oauthVerifier = urlParams.get('oauth_verifier')

    if (oauthToken && oauthVerifier) {
      return await fetchTwitterUserInfo(oauthToken, oauthVerifier)
    }
  }

  // 로그아웃
  const logout = () => {
    state.isAuthenticated = false
    state.userInfo = null
    state.error = null
    state.qualification = null
  }

  return {
    state: readonly(state),
    startTwitterLogin,
    handleTwitterCallback,
    logout,
  }
}
