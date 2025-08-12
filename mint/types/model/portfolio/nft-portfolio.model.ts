import type { PortfolioNFTListInfo, PortfolioNFTListItemInfo } from '~/api/repository'
import { hubCurrencyFormatter } from '~/utils/currency-formatter.utils'

export class CNFTItemModel {
  nftId: number
  collectionAddress: string
  mintTransactionHash: string
  price: string

  constructor(param: PortfolioNFTListItemInfo) {
    this.nftId = param.NFTID ? Number(param.NFTID) : undefined
    this.collectionAddress = param.CLCTADDR
    this.mintTransactionHash = param.MNTTRXHASH
    this.price = param.P
  }

  formattedPrice(): string {
    return this.price === '-' ? '-' : hubCurrencyFormatter({
      number: this.price,
      decimalPoint: 2,
      unit: 'USD',
      contraction: false,
      showZero: false,
      showDecimalZero: true,
    })
  }
}

export class CNFTPortfolioModel {
  nftList: CNFTItemModel[]
  totalCount: string
  totalBalance: string

  constructor(param: PortfolioNFTListInfo) {
    this.nftList = param.PTFLINFTLIST?.length > 0
      ? param.PTFLINFTLIST.map((nft) => new CNFTItemModel(nft))
      : []
    this.totalCount = param.TCNT
    this.totalBalance = param.TBLC
  }

  formattedTotalBalance(): string {
    return this.totalBalance === '-' ? '-' : hubCurrencyFormatter({
      number: this.totalBalance,
      decimalPoint: 2,
      unit: 'USD',
      contraction: false,
      showZero: false,
      showDecimalZero: true,
    })
  }

  getNFTIds(): number[] {
    return this.nftList.map(nft => nft.nftId)
  }
}
