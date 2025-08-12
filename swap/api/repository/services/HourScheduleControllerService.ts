/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class HourScheduleControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns any OK
     * @throws ApiError
     */
    public setTokenChartHourCacheRefresh(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/schedule/hour/token/chart/refresh',
        });
    }

    /**
     * @returns any OK
     * @throws ApiError
     */
    public setLivewatchPlanChartHourCacheRefresh(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/schedule/hour/livewatch/plan/refresh',
        });
    }

    /**
     * @returns any OK
     * @throws ApiError
     */
    public setKaiaPortalDapp(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/schedule/hour/kaia/dapp',
        });
    }

}
