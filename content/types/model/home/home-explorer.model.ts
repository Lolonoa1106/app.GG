import { DateTime } from 'luxon'
import { currencyFormatter } from 'xangle-charts'

import { ExplorerHomeInfo } from '~/api/repository'
import { IHomeExplorerCard } from '~/components/@pages/home/HomeExplorerCard.vue'
import { CHAIN, UNIT } from '~/constants/default.constants'
import { setComma } from '~/utils/number'

export class CHomeExplorer {
  private readonly _avgTrx: string
  private readonly _avgTrxChange: string
  private readonly _avgDaa: string
  private readonly _avgDaaChange: string
  private readonly _totalContract: string
  private readonly _currentBlockHeight: string
  private readonly _totalTransactionCount: string
  private readonly _totalTransactionList: {
    DT: string
    CNT: number
  }[]
  private readonly _unit: string
  private readonly _chartDataName: string

  constructor(data: ExplorerHomeInfo, chartDataName: string) {
    this._avgTrx = data.AVGTX
    this._avgTrxChange = data.AVGTXPER
    this._avgDaa = data.AVGDAA
    this._avgDaaChange = data.AVGDAAPER
    this._totalContract = data.TCA
    this._currentBlockHeight = data.LBNO
    this._totalTransactionCount = data.TTRXCNT
    this._totalTransactionList = data.CNTLIST
    this._unit = UNIT
    this._chartDataName = chartDataName
  }

  get avgTrx() {
    return currencyFormatter({
      number: this._avgTrx,
      decimalPoint: 2,
      contraction: true
    })
  }

  get avgTrxChange() {
    return currencyFormatter({
      number: this._avgTrxChange,
      decimalPoint: 2,
    })
  }

  get avgDaa() {
    return currencyFormatter({
      number: this._avgDaa,
      decimalPoint: 2,
      contraction: true
    })
  }

  get avgDaaChange() {
    return currencyFormatter({
      number: this._avgDaaChange,
      decimalPoint: 2,
    })
  }

  get totalContract() {
    return currencyFormatter({
      number: this._totalContract,
      contraction: true
    })
  }

  get currentBlockHeight() {
    return this._currentBlockHeight || '-'
  }

  getTotalTransactionCount() {
    return setComma(this._totalTransactionCount)
  }

  getTotalTransactionList() {
    return [
      {
        name: this._chartDataName,
        type: 'area',
        yAxis: 1,
        unit: '',
        stacking: '',
        decimalPoint: 2,
        data: this._totalTransactionList.map((item) => {
          return {
            day: DateTime.fromFormat(item.DT, 'yyyyMMdd').toFormat('yyyy-MM-dd'),
            value: Number(item.CNT)
          }
        })
      }
    ]
  }

  getUnit() {
    return this._unit
  }

  getViewModel(): IHomeExplorerCard[] {
    return [
      {
        iconName: 'swap_horiz',
        label: 'Avg. Daily Tx (30D)',
        value: this.avgTrx,
        percentage: this.avgTrxChange,
      },
      {
        iconName: 'dns',
        label: 'Total Contract',
        value: this.totalContract,
      },
      {
        iconName: 'people',
        label: 'Avg. DAA (30D)',
        value: this.avgDaa,
        percentage: this.avgDaaChange,
      },
      {
        iconName: 'view_in_ar',
        label: 'Current Block Height',
        value: this.currentBlockHeight,
      }
    ]
  }
}