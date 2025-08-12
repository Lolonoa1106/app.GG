import type { MintNftStatusInfo } from '~/api/repository'
import { PURCHASABLE_TYPE } from '~/constants/@pages/mint/mint.constant'

export class CMintStateModel {
  walletAddress: string
  txHash: string
  price?: number
  step: string
  status: string

  constructor(param: MintNftStatusInfo) {
    this.walletAddress = param.ADDR || ''
    this.txHash = param.TRXHASH || ''
    this.price = param.P ? Number(param.P) : undefined
    this.step = param.MNTSBMTTP || 'NONE'
    this.status = param.MNTPRCSTP || 'NONE'
  }


  get isProcessing() {
    return this.status === 'PROCESS'
  }
  get isSuccess() {
    return this.status === 'SUCCESS'
  }

  static getEnum = (param: string) => {
    switch (param) {
      case PURCHASABLE_TYPE.NONE:
        return 0
      case PURCHASABLE_TYPE.GTD:
        return 1
      case PURCHASABLE_TYPE.FCFS:
        return 2
      case PURCHASABLE_TYPE.PUBLIC:
        return 3
      default:
        return 0
    }
  }
}