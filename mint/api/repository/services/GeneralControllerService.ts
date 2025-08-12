/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BannerInfo } from '../models/BannerInfo';
import type { ExplorerHomeInfo } from '../models/ExplorerHomeInfo';
import type { HomeBannerInfo } from '../models/HomeBannerInfo';
import type { SearchHandlerInfo } from '../models/SearchHandlerInfo';
import type { SocialInfo } from '../models/SocialInfo';

import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class GeneralControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns SocialInfo OK
     * @throws ApiError
     */
    public getGeneralSocialInfo({
        pid = '62f5e692c3202ff4a9d9095d',
        types,
    }: {
        pid?: string,
        types?: string,
    }): CancelablePromise<SocialInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/general/social',
            query: {
                'pid': pid,
                'types': types,
            },
        });
    }

    /**
     * @returns SearchHandlerInfo OK
     * @throws ApiError
     */
    public getSearchHandler({
        term,
        pid = '62f5e692c3202ff4a9d9095d',
        filterBy = 'ALL',
    }: {
        term: string,
        pid?: string,
        filterBy?: 'ALL' | 'BLOCK' | 'TRANSACTION' | 'ADDRESS' | 'TOKEN' | 'MODULE' | 'COIN' | 'FUNGIBLE_ASSET' | 'COLLECTION' | 'OBJECT',
    }): CancelablePromise<Array<SearchHandlerInfo>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/general/search/handler',
            query: {
                'pid': pid,
                'filterBy': filterBy,
                'term': term,
            },
        });
    }

    /**
     * @returns HomeBannerInfo OK
     * @throws ApiError
     */
    public getHomeBannerList({
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        pid?: string,
    }): CancelablePromise<Array<HomeBannerInfo>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/general/home/banner/list',
            query: {
                'pid': pid,
            },
        });
    }

    /**
     * @returns ExplorerHomeInfo OK
     * @throws ApiError
     */
    public getExplorerHomeInfo({
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        pid?: string,
    }): CancelablePromise<ExplorerHomeInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/general/explorer',
            query: {
                'pid': pid,
            },
        });
    }

    /**
     * @returns BannerInfo OK
     * @throws ApiError
     */
    public getBannerInfo({
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        pid?: string,
    }): CancelablePromise<Array<BannerInfo>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/general/banner/list',
            query: {
                'pid': pid,
            },
        });
    }

}
