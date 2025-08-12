/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PortfolioListInfo } from '../models/PortfolioListInfo';
import type { PortfolioNFTListInfo } from '../models/PortfolioNFTListInfo';

import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class PortfolioControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns PortfolioListInfo OK
     * @throws ApiError
     */
    public getPortfolio({
        address,
        pid = '62f5e692c3202ff4a9d9095d',
        page = 1,
        size = 10,
        sortField = 'VALUE',
        sortDirection = 'DESC',
        filter,
    }: {
        address: string,
        pid?: string,
        page?: number,
        size?: number,
        sortField?: 'BALANCE' | 'VALUE' | 'NAME',
        sortDirection?: 'ASC' | 'DESC',
        filter?: string,
    }): CancelablePromise<PortfolioListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/portfolio',
            query: {
                'pid': pid,
                'address': address,
                'page': page,
                'size': size,
                'sortField': sortField,
                'sortDirection': sortDirection,
                'filter': filter,
            },
        });
    }

    /**
     * @returns PortfolioNFTListInfo OK
     * @throws ApiError
     */
    public getNftPortfolio({
        address,
        pid = '62f5e692c3202ff4a9d9095d',
        page = 1,
        size = 10,
        filter,
    }: {
        address: string,
        pid?: string,
        page?: number,
        size?: number,
        filter?: string,
    }): CancelablePromise<PortfolioNFTListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/portfolio/nft',
            query: {
                'pid': pid,
                'address': address,
                'page': page,
                'size': size,
                'filter': filter,
            },
        });
    }

}
