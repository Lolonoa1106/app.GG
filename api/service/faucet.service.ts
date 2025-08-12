import { useQuery } from '@tanstack/vue-query'
import { watchAsset, writeContract } from '@wagmi/core'
import axios from 'axios'
import type { IBcDropdownItem } from 'xangle-ui'

import { OG_TOKEN_INFO } from '~/constants/0g.constant'
import { ZG_TESTNET_NETWORK } from '~/constants/network.constant'
import { wagmiAdapter } from '~/constants/wagmi.constant'
import type { IFaucetParam } from '~/types/faucet.type'
import {
  CSwapTokenModel,
  type IZeroGTokenJson,
} from '~/types/model/swap/swap-token.model'

import { ZG_BTC_FAUCET_ABI } from '../../abi/zero-g/zg-btc-faucet'
import { ZG_ETH_FAUCET_ABI } from '../../abi/zero-g/zg-eth-faucet'
import { ZG_FAUCET_ABI } from '../../abi/zero-g/zg-faucet'
import { ZG_USDT_FAUCET_ABI } from '../../abi/zero-g/zg-usdt-faucet'
import { FAUCET_TOKEN_LIST_QUERY_KEY } from '../../constants/query-keys/faucet-query-key.constant'

export const faucetService = {
  useGetFaucetTokenList: () => {
    const queryKey = FAUCET_TOKEN_LIST_QUERY_KEY
    const queryFn = async () => {
      const list:IBcDropdownItem<CSwapTokenModel>[] = []

      const res = await axios.get<IZeroGTokenJson>(
        getGlobalStaticJsonPath('token-list-v3.json')
      )
      res.data.filter(token => token.name !== 'WA0GI').forEach(token => {
        list.push({
          label: token.name,
          value: new CSwapTokenModel({
            name: token.name,
            symbol: token.name,
            logoURI: token.logo,
            chainId: ZG_TESTNET_NETWORK.id,
            address: token.address,
            decimals: 18,
            extensions: {
              bridgeInfo: {},
            },
          }),
          imageSrc: token.logo,
        })
      })
      list.unshift({
        label: OG_TOKEN_INFO.name,
        value: new CSwapTokenModel({
          name: OG_TOKEN_INFO.name,
          symbol: OG_TOKEN_INFO.symbol,
          logoURI: OG_TOKEN_INFO.logoURI,
          chainId: ZG_TESTNET_NETWORK.id,
          address: '',
          decimals: OG_TOKEN_INFO.decimals,
          extensions: {
            bridgeInfo: {},
          },
        }),
        imageSrc: OG_TOKEN_INFO.logoURI,
      })
      return list
    }
    return useQuery({ queryKey, queryFn })
  },
  useGetFaucet: async (param: IFaucetParam) => {
    if (param.token?.name === OG_TOKEN_INFO.name) {
      // SPA 방식으로 클라이언트에서 직접 OAuth 토큰 사용
      const oauthToken = getRouteQuery('oauth_token')
      const oauthVerifier = getRouteQuery('oauth_verifier')
      
      if (!oauthToken || !oauthVerifier) {
        throw new Error('Twitter authentication tokens not found. Please log in with Twitter again.')
      }

      const res = await $fetch('https://992dkn4ph6.execute-api.us-west-1.amazonaws.com', {
        method: 'POST',
        body: {
          address: param.address,
          hcaptchaToken: param.hcaptchaToken,
          oauth_token: oauthToken,
          oauth_verifier: oauthVerifier,
        }
      })
      
      return res.message
    } else {
      let abi = undefined
      switch (param.token?.name) {
        case 'USDT':
          abi = ZG_USDT_FAUCET_ABI
          break
        case 'BTC':
          abi = ZG_BTC_FAUCET_ABI
          break
        case 'ETH':
          abi = ZG_ETH_FAUCET_ABI
          break
      }
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      const minHash = await writeContract(wagmiAdapter.wagmiConfig, {
        address: param.token?.address as `0x${string}`,
        abi: abi?.abi as any,
        functionName: 'mint',
      })
      return minHash
    }
  },
  useAddTokenToWallet: async (token: CSwapTokenModel) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const result = await watchAsset(wagmiAdapter.wagmiConfig, {
      type: 'ERC20',
      options: {
        address: token.address,
        symbol: token.symbol,
        decimals: token.decimals,
        image: token.logoUrl,
      },
    })
    return result
  },
}
