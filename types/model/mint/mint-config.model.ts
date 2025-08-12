import { DateTime } from 'luxon'
import { DateModel } from 'utility-class'

import type { IAddressType } from '~/types/address.type'

export type IMintDistribution = {
  treasury: bigint; // Number of NFTs reserved for treasury
  gtd: bigint; // Number of NFTs for Guaranteed Token Distribution (GTD)
  fcfs: bigint; // Number of NFTs for First Come First Serve (FCFS)
}

/// @dev Defines the timestamps for different event periods
export type IMintEventPeriods = {
  gtd: bigint; // Timestamp when GTD starts
  fcfs: bigint; // Timestamp when FCFS starts
  publicSale: bigint; // Timestamp when public sale starts
}

/// @dev Stores the full configuration of the contract
export type IMintConfig = {
  distribution: IMintDistribution
  events: IMintEventPeriods // Timings for different sales phases
  gtdQty: bigint; // Max NFTs a single address can purchase during GTD
  gtdPrice: bigint; // Price of NFT during GTD
  fcfsQty: bigint; // Max NFTs a single address can purchase during FCFS
  fcfsPrice: bigint; // Price of NFT during FCFS
  publicSalePrice: bigint; // Price of NFT during public sale
  treasury: IAddressType; // Treasury address
}

export class CMintConfigModel {
  origin: {
    gtdQty: bigint
    gtdPrice: bigint
    fcfsQty: bigint
    fcfsPrice: bigint
    publicSalePrice: bigint
    treasury: IAddressType
    distribution: IMintDistribution
    events: IMintEventPeriods
  }
  gtdAmount: number
  gtdPrice: number
  fcfsQty: number
  fcfsPrice: number
  publicSalePrice: number
  distributionModel: {
    gtdAmount: number
    fcfsAmount: number
    treasuryAmount: number
  }
  gtdStartTimeModel: DateModel
  fcfsStartTimeModel: DateModel
  publicStartTimeModel: DateModel

  constructor(param: IMintConfig) {
    this.origin = {
      gtdQty: param.gtdQty,
      gtdPrice: param.gtdPrice,
      fcfsQty: param.fcfsQty,
      fcfsPrice: param.fcfsPrice,
      publicSalePrice: param.publicSalePrice,
      treasury: param.treasury,
      distribution: param.distribution,
      events: param.events,
    }
    this.gtdAmount = Number(param.gtdQty.toString())
    this.gtdPrice = Number(param.gtdPrice.toString())
    this.fcfsQty = Number(param.fcfsQty.toString())
    this.fcfsPrice = Number(param.fcfsPrice.toString())
    this.publicSalePrice = Number(param.publicSalePrice.toString())
    this.distributionModel = {
      gtdAmount: Number(param.distribution.gtd.toString()),
      fcfsAmount: Number(param.distribution.fcfs.toString()),
      treasuryAmount: Number(param.distribution.treasury.toString()),
    }
    this.gtdStartTimeModel = new DateModel(DateTime.fromMillis(Number(this.origin.events.gtd.toString()) * 1000))
    this.fcfsStartTimeModel = new DateModel(DateTime.fromMillis(Number(this.origin.events.fcfs.toString()) * 1000))
    this.publicStartTimeModel = new DateModel(DateTime.fromMillis(Number(this.origin.events.publicSale.toString()) * 1000))
  }

  get maxSupply(): number {
    return this.distributionModel.gtdAmount + this.distributionModel.fcfsAmount + this.distributionModel.treasuryAmount
  }
}