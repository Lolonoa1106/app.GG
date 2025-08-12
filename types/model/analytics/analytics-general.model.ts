import { currencyFormatter } from 'xangle-charts'

import {
  AnalyticsGeneralInfo,
  FlagAdapterCountInfo,
  FlagAdapterCountPercentageInfo,
  FlagAdapterPriceInfo
} from '~/api/repository'

export class CAnalyticsGeneralModel {
  private readonly _totalAddresses: FlagAdapterCountInfo
  private readonly _averageDAA: FlagAdapterCountPercentageInfo
  private readonly _averageDailyTx: FlagAdapterCountPercentageInfo
  private readonly _price: FlagAdapterPriceInfo
  private readonly _totalTransactions: FlagAdapterCountInfo
  private readonly _totalContracts: FlagAdapterCountInfo
  private readonly _blockNumbers: FlagAdapterCountInfo

  constructor(param: AnalyticsGeneralInfo) {
    this._totalAddresses = param.FADDRINFO ?? { OBJ: { CNT: '0' }, EN: true }
    this._averageDAA = param.FATADDRINFO ?? { OBJ: { CNT: '0', PRTG: '0' }, EN: true }
    this._averageDailyTx = param.FAVGTRXINFO ?? { OBJ: { CNT: '0', PRTG: '0' }, EN: true }
    this._price = param.FPINFO ?? { OBJ: { P: '0', PRTG: '0' }, EN: true }
    this._totalTransactions = param.FTOTALTRXINFO ?? { OBJ: { CNT: '0' }, EN: true }
    this._totalContracts = param.FTOTALCAINFO ?? { OBJ: { CNT: '0' }, EN: true }
    this._blockNumbers = param.FBLNUMINFO ?? { OBJ: { CNT: '0' }, EN: true }
  }

  get totalAddresses() {
    const CNT = currencyFormatter({
      number: this._totalAddresses.OBJ.CNT,
      unit: '',
      decimalPoint: 2,
    })
    return {
      CNT,
    }
  }

  get averageDAA() {
    const CNT = currencyFormatter({
      number: this._averageDAA.OBJ.CNT,
      unit: '',
      decimalPoint: 2,
    })
    return {
      CNT,
      PRTG: this._averageDAA.OBJ.PRTG,
    }
  }

  get averageDailyTx() {
    const CNT = currencyFormatter({
      number: this._averageDailyTx.OBJ.CNT,
      unit: '',
      decimalPoint: 2,
    })
    return {
      CNT,
      PRTG: this._averageDailyTx.OBJ.PRTG,
    }
  }

  get price() {
    const CNT = currencyFormatter({
      number: this._price.OBJ.P,
      unit: '',
      decimalPoint: 2,
    })
    return {
      CNT,
      PRTG: this._price.OBJ.PRTG,
    }
  }

  get totalTransactions() {
    const CNT = currencyFormatter({
      number: this._totalTransactions.OBJ.CNT,
      unit: '',
      decimalPoint: 2,
    })
    return {
      CNT,
    }
  }

  get totalContracts() {
    const CNT = currencyFormatter({
      number: this._totalContracts.OBJ.CNT,
      unit: '',
      decimalPoint: 2,
    })
    return {
      CNT,
    }
  }

  get blockNumbers() {
    // const CNT = currencyFormatter({
    //   number: this._blockNumbers.OBJ.CNT,
    //   unit: '',
    //   decimalPoint: 2,
    //   contraction: false,
    // })
    return {
      CNT: this._blockNumbers.OBJ.CNT,
    }
  }
}