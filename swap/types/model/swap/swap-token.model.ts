export type IUniSwapToken = {
  name: string
  symbol: string
  logoURI: string
  chainId: number
  address: string
  decimals: number
  extensions: {
    bridgeInfo: Record<string, { tokenAddress: string }>
  }
}

export type IZeroGToken = {
  address: string
  logo: string
  name: string
}

// export type IZeroGTokenJson = Record<string, IZeroGToken>
export type IZeroGTokenJson = Array<IZeroGToken>

export type IBridgeInfo = {
  chainId: number
  address: string
}

export class CSwapTokenModel {
  name: string
  symbol: string
  logoUrl: string
  chainId: number
  address: string
  decimals: number
  bridgeInfo: IBridgeInfo[]

  constructor(param: IUniSwapToken) {
    this.name = param.name
    this.symbol = param.symbol
    this.logoUrl = param.logoURI
    this.chainId = param.chainId
    this.address = param.address
    this.decimals = param.decimals
    this.bridgeInfo = Object.keys(param.extensions.bridgeInfo).map((key) => {
      return {
        chainId: Number(key),
        address: param.extensions.bridgeInfo[key].tokenAddress
      }
    })
  }
}