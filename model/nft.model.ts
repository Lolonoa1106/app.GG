import type { INFT } from '~/types/nft.type'

export class CNFTModel {
  tokenId: string
  name: string
  description: string
  image: string

  constructor(param: INFT) {
    this.tokenId = param.tokenId ?? ''
    this.name = param.name ?? ''
    this.description = param.description ?? ''
    this.image = param.image ?? '-'
  }
}