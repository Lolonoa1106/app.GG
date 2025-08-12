import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { readContract, switchChain, writeContract } from '@wagmi/core'
import axios from 'axios'
import type { Ref } from 'vue'

import { explorerPlusApi } from '~/api/client'
import { MintNftStatusRequestBody, type PortfolioNFTListInfo } from '~/api/repository'
import {
  MINTING_CHAIN_ID,
  ONE_GRAVITY_ABI,
  ONE_GRAVITY_CONTRACT_ADDRESS,
} from '~/constants/config.constant'
import {
  MINT_CONFIG_QUERY_KEY,
  MINT_FCFS_WHITELIST_QUERY_KEY,
  MINT_GTD_WHITELIST_QUERY_KEY,
  MINT_NFT_BALANCE_QUERY_KEY,
  MINT_NFT_METADATA_QUERY_KEY,
  MINT_NFT_MINTING_STATE_QUERY_KEY, MINT_NFT_PORTFOLIO_QUERY_KEY,
  MINT_NFT_PURCHASABLE_QUERY_KEY,
  MINT_TOTAL_SUPPLY_QUERY_KEY,
} from '~/constants/query-keys/mint-query-keys.constant'
import { wagmiAdapter } from '~/constants/wagmi.constant'
import { CNFTListModel, CNFTModel } from '~/model/nft.model'
import type { IAddressType } from '~/types/address.type'
import {
  CMintConfigModel,
  IMintConfig,
} from '~/types/model/mint/mint-config.model'
import { CMintStateModel } from '~/types/model/mint/mint-state.model'
import { CPurchasableModel } from '~/types/model/mint/purchasable.model'
import { type INFTPortfolioModel, toNFTPortfolioModel } from '~/types/model/portfolio/nft-portfolio.model'
import { CNFTPortfolioModel } from '~/types/model/portfolio/nft-portfolio.model'
import type { IAddNFTToWalletParam } from '~/types/nft.type'

export const mintService = {
  getConfig: () => {
    const queryFn = async () => {
      const res = await readContract(wagmiAdapter.wagmiConfig, {
        chainId: MINTING_CHAIN_ID,
        address: ONE_GRAVITY_CONTRACT_ADDRESS,
        functionName: 'getConfig',
        abi: ONE_GRAVITY_ABI,
      })
      //console.log('getConfig', res)
      return new CMintConfigModel(res as IMintConfig)
    }

    return useQuery({ queryKey: MINT_CONFIG_QUERY_KEY, queryFn })
  },
  getTotalSupply: () => {
    const queryFn = async () => {
      const res = await readContract(wagmiAdapter.wagmiConfig, {
        chainId: MINTING_CHAIN_ID,
        address: ONE_GRAVITY_CONTRACT_ADDRESS,
        functionName: 'totalSupply',
        abi: ONE_GRAVITY_ABI,
      })
      //console.log('getTotalSupply', res)
      return Number(String(res))
    }
    return useQuery({ queryKey: MINT_TOTAL_SUPPLY_QUERY_KEY, queryFn })
  },
  checkAddressInGTDWhiteList: (address: Ref<IAddressType | undefined>) => {
    const enabled = computed(() => !!address.value)
    const queryKey = [ MINT_GTD_WHITELIST_QUERY_KEY, address ]
    const queryFn = async () => {
      const res = await readContract(wagmiAdapter.wagmiConfig, {
        chainId: MINTING_CHAIN_ID,
        address: ONE_GRAVITY_CONTRACT_ADDRESS,
        functionName: 'isGTDWhitelisted',
        abi: ONE_GRAVITY_ABI,
        args: [ address.value ],
      })
      //console.log('checkAddressInGTDWhiteList', res)
      return res
    }
    return useQuery({ queryKey, queryFn, enabled })
  },
  checkAddressInFCFSWhiteList: (address: Ref<IAddressType | undefined>) => {
    const enabled = computed(() => !!address.value)
    const queryKey = [ MINT_FCFS_WHITELIST_QUERY_KEY, address ]
    const queryFn = async () => {
      const res = await readContract(wagmiAdapter.wagmiConfig, {
        chainId: MINTING_CHAIN_ID,
        address: ONE_GRAVITY_CONTRACT_ADDRESS,
        functionName: 'isFCFSWhitelisted',
        abi: ONE_GRAVITY_ABI,
        args: [ address.value ],
      })
      //console.log('checkAddressInFCFSWhiteList', res)
      return res
    }
    return useQuery({ queryKey, queryFn, enabled })
  },
  getNFTPurchasable: (address: Ref<IAddressType | undefined>) => {
    const enabled = computed(() => !!address.value)
    const queryKey = [ MINT_NFT_PURCHASABLE_QUERY_KEY, address ]
    const queryFn = async () => {
      const res = await readContract(wagmiAdapter.wagmiConfig, {
        chainId: MINTING_CHAIN_ID,
        address: ONE_GRAVITY_CONTRACT_ADDRESS,
        functionName: 'purchasable',
        abi: ONE_GRAVITY_ABI,
        args: [ address.value ],
      })
      //console.log('getNFTPurchasable', res)
      return new CPurchasableModel(res)
    }
    return useQuery({ queryKey, queryFn, enabled })
  },
  getNFTPurchase: async (price?: bigint) => {
    await switchChain(wagmiAdapter.wagmiConfig, {
      chainId: MINTING_CHAIN_ID
    })
    const res = await writeContract(wagmiAdapter.wagmiConfig, {
      chainId: MINTING_CHAIN_ID,
      address: ONE_GRAVITY_CONTRACT_ADDRESS,
      functionName: 'purchase',
      abi: ONE_GRAVITY_ABI,
      args: [ 1 ],
      value: price,
    })
    //console.log('getNFTPurchase', res)
    return res
  },
  getUserNFTBalance: (userAddress: Ref<string | undefined>) => {
    const queryKey = [ MINT_NFT_BALANCE_QUERY_KEY, userAddress ]
    const queryFn = async () => {
      const balance = await readContract(wagmiAdapter.wagmiConfig, {
        chainId: MINTING_CHAIN_ID,
        address: ONE_GRAVITY_CONTRACT_ADDRESS,
        functionName: 'balanceOf',
        abi: ONE_GRAVITY_ABI,
        args: [ userAddress.value ],
      })
      //console.log('getUserNFTBalance', balance)
      return Number(balance)
    }
    return useQuery({ queryKey, queryFn, enabled: !!userAddress.value })
  },
  getPureNFTMetadata: async (nftId: string) => {
    const res = await explorerPlusApi.mintController.getNftItemMetadata({
      collectionAddress: ONE_GRAVITY_CONTRACT_ADDRESS,
      nftId
    })
    return new CNFTModel({
      tokenId: nftId,
      name: res.NM || '',
      description: res.DESC || '',
      image: res.IMG || '',
    })
  },
  getNFTMetadata: (address: Ref<string | undefined>, isConnected: Ref<boolean>) => {
    const enabled = computed(() => !!address.value && isConnected.value)
    const queryKey = [ MINT_NFT_METADATA_QUERY_KEY, address, isConnected ]
    const queryFn = async () => {
      // 1. 사용자의 NFT 포트폴리오 정보 가져오기
      const portfolioRes = await explorerPlusApi.portfolioController.getNftPortfolio({
        address: address.value,
        page: 1,
        size: 200,
      })
      
      const nftPortfolio = new CNFTPortfolioModel(portfolioRes)            
      const nftIds = (nftPortfolio.getNFTIds() || []).filter(id => id !== undefined) // 유효한 NFT ID만 필터링      
      if (nftIds.length === 0) return []
      
      const userOwnedNFTs = []          
      
      // 2. 각 NFT ID에 대해 메타데이터 가져오기
      for (const tokenId of nftIds) {
        try {
          // be에서 ownerOf를 호출하면서 owner를 체크하므로 주석처리
          // const owner = await readContract(wagmiAdapter.wagmiConfig, {
          //   chainId: MINTING_CHAIN_ID,
          //   address: ONE_GRAVITY_CONTRACT_ADDRESS,
          //   functionName: 'ownerOf',
          //   abi: ONE_GRAVITY_ABI,
          //   args: [ tokenId ],
          // })
          
          // 3. 사용자가 소유한 NFT만 처리
          // if (owner === address.value) {

          try {
            // 4. 메타데이터 가져오기
            const nftData = await mintService.getPureNFTMetadata(String(tokenId))
            userOwnedNFTs.push(nftData)
          } catch (error) {
            console.error(`[getPureNFTMetadata] Error processing NFT ${tokenId}:`, error)
          }
          // }
        } catch (error) {
          console.error(`[ownerOf] Error processing NFT ${tokenId}:`, error)
        }
      }
      
      return userOwnedNFTs
    }
    
    return useQuery({
      queryKey,
      queryFn,
      enabled
    })
  },
  getUserMintingState: (address: Ref<IAddressType | undefined>) => {
    const enabled = computed(() => !!address.value)
    const queryKey = [ ...MINT_NFT_MINTING_STATE_QUERY_KEY, address ]
    const queryFn = async (): Promise<CMintStateModel> => {
      const res = await explorerPlusApi.mintController.getLatestNftMintStatus({
        address: address.value,
        collectionAddress: ONE_GRAVITY_CONTRACT_ADDRESS,
      })
      //console.log('getUserMintingState', res)
      return new CMintStateModel(res)
    }
    return useQuery({ queryKey, queryFn, enabled })
  },
  postUserMintingState: (address: Ref<IAddressType | undefined>) => {
    const queryClient = useQueryClient()
    const mutationFn = (requestBody: MintNftStatusRequestBody) => {
      return explorerPlusApi.mintController.addNftMintStatus({ requestBody })
    }
    return useMutation({
      mutationFn,
      onSuccess: () => {
        //console.log('쿼리 초기화')
        queryClient.invalidateQueries({
          queryKey: [ ...MINT_NFT_MINTING_STATE_QUERY_KEY, address ],
        })
      },
    })
  },
  updateUserMintingState: () => {
    const mutationFn = (requestBody: MintNftStatusRequestBody) => {
      return explorerPlusApi.mintController.updateNftMintStatus({
        requestBody,
      })
    }
    return useMutation({
      mutationFn,
    })
  },
}
