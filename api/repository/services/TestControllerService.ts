/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class TestControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns any OK
     * @throws ApiError
     */
    public setRedis(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/test/set/redis',
        });
    }

    /**
     * @returns any OK
     * @throws ApiError
     */
    public logging(): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/test/log',
        });
    }

    /**
     * @returns string OK
     * @throws ApiError
     */
    public getRedis(): CancelablePromise<string> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/test/get/redis',
        });
    }

}
