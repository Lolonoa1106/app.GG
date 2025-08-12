/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AnalyticsGeneralInfo } from '../models/AnalyticsGeneralInfo';
import type { ChartListInfo } from '../models/ChartListInfo';
import type { MetricInfo } from '../models/MetricInfo';
import type { MetricListInfo } from '../models/MetricListInfo';

import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class AnalyticsControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getValuationRot({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/valuation/rot',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getValuationPsr({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/valuation/psr',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getValuationMarketCapPerTvl({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/valuation/marketcap-per-tvl',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getValuationMarketCapPerTransaction({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/valuation/marketcap-per-transaction',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getUserUniqueAddresses({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/user/unique-addresses',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getUserNewAddresses({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/user/new-addresses',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getUserActiveAddresses({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/user/active-addresses',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTransactionGasTransactionFees({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/transaction-gas/transaction-fees',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns MetricListInfo OK
     * @throws ApiError
     */
    public getTransactionGasTopGasSpenders({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY',
    }): CancelablePromise<MetricListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/transaction-gas/top-gas-spenders',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTransactionGasGasUsed({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/transaction-gas/gas-used',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTransactionGasAverageGasPrice({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/transaction-gas/average-gas-price',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTokenNumberOfTransfer({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/token/transfer',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTokenTradingVolume({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/token/trading-volume',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTokenPrice1({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/token/price',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTokenMarketCap({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/token/marketcap',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTokenHolder({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/token/holder',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTokenHolderRatio({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/token/holder-ratio',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTokenCirculatingSupply({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/token/circulating-supply',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTokenBurned({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/token/burned',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getRevenueFeeRevenue({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/revenue/fee-revenue',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getNetworkTvl({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/network/tvl',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getNetworkTransaction({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/network/transaction',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getTransactionPerSec({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/network/tps',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns MetricListInfo OK
     * @throws ApiError
     */
    public getNetworkTopBurners({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY',
    }): CancelablePromise<MetricListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/network/top-burners',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getFunctionCallCount({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/network/contract-call',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getNetworkBurned({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/network/burned',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getBlockInterval({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/network/block-interval',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getBlockCreation({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/network/block-creation',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns ChartListInfo OK
     * @throws ApiError
     */
    public getAverageTransactionPerAddress({
        pid = 'APT',
        period = 'DAILY',
    }: {
        pid?: string,
        period?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
    }): CancelablePromise<ChartListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/network/avg-trx-address',
            query: {
                'pid': pid,
                'period': period,
            },
        });
    }

    /**
     * @returns MetricInfo OK
     * @throws ApiError
     */
    public getKeyMarketIndicator({
        pid = 'APT',
    }: {
        pid?: string,
    }): CancelablePromise<Array<MetricInfo>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/key-market-indicator',
            query: {
                'pid': pid,
            },
        });
    }

    /**
     * @returns AnalyticsGeneralInfo OK
     * @throws ApiError
     */
    public getAnalyticsGeneral({
        types,
        pid = 'APT',
    }: {
        types: string,
        pid?: string,
    }): CancelablePromise<AnalyticsGeneralInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/analytics/general',
            query: {
                'pid': pid,
                'types': types,
            },
        });
    }

}
