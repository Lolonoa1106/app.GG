/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class DailyScheduleControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns any OK
     * @throws ApiError
     */
    public setTokenChartDayCacheRefresh(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/schedule/daily/token/chart/refresh',
        });
    }

    /**
     * @returns any OK
     * @throws ApiError
     */
    public summaryAllCampaignPoint(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/schedule/daily/campaign/summary',
        });
    }

    /**
     * @returns any OK
     * @throws ApiError
     */
    public setAnalyticsChartCacheRefresh(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/schedule/daily/analytics/chart/refresh',
        });
    }

}
