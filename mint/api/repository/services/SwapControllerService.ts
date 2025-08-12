/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SwapHistoryRequestBody } from '../models/SwapHistoryRequestBody';

import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class SwapControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns string OK
     * @throws ApiError
     */
    public addSwapHistory({
        requestBody,
    }: {
        requestBody: SwapHistoryRequestBody,
    }): CancelablePromise<string> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/swap/history',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

}
