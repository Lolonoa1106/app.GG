import { PURCHASABLE_TYPE } from '~/constants/@pages/mint/mint.constant'

export class CPurchasableModel {
  origin: any[]
  type: PURCHASABLE_TYPE
  amount: number
  price: number

  constructor(param: Array<bigint | number>) {
    this.origin = param
    this.type = CPurchasableModel.getType(Number(param[0].toString()))
    this.amount = Number(param[1].toString())
    this.price = Number(param[2].toString())
  }

  static getType(param: number) {
    switch (param) {
      case 0:
        return PURCHASABLE_TYPE.NONE
      case 1:
        return PURCHASABLE_TYPE.GTD
      case 2:
        return PURCHASABLE_TYPE.FCFS
      case 3:
        return PURCHASABLE_TYPE.PUBLIC
      default:
        return PURCHASABLE_TYPE.NONE
    }
  }
}