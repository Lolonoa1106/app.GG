/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserWalletConnectRequestBody } from '../models/UserWalletConnectRequestBody';

import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class UserControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns string OK
     * @throws ApiError
     */
    public walletConnect({
        requestBody,
    }: {
        requestBody: UserWalletConnectRequestBody,
    }): CancelablePromise<string> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/user/wallet/connect',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

}
