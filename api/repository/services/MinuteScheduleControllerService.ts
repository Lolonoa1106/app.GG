/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class MinuteScheduleControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns any OK
     * @throws ApiError
     */
    public setTokenChartMinuteCacheRefresh(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/schedule/minute/token/chart/refresh',
        });
    }

    /**
     * @returns any OK
     * @throws ApiError
     */
    public setKaiaTokenPriceUpdate(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/schedule/minute/kaia/token/price/update',
        });
    }

    /**
     * @returns any OK
     * @throws ApiError
     */
    public setZeroGfnftOwnerRefresh(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/schedule/minute/0g/nft/owner',
        });
    }

}
