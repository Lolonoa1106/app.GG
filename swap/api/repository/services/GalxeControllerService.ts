/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { GalxeDappInfo } from '../models/GalxeDappInfo';
import type { GalxeMissionInfo } from '../models/GalxeMissionInfo';
import type { GalxeTaskInfo } from '../models/GalxeTaskInfo';

import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class GalxeControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns boolean OK
     * @throws ApiError
     */
    public checkZeroGWalletConnect({
        walletAddress,
    }: {
        walletAddress: string,
    }): CancelablePromise<boolean> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/galxe/zerog/wallet/collect/check',
            query: {
                'wallet_address': walletAddress,
            },
        });
    }

    /**
     * @returns boolean OK
     * @throws ApiError
     */
    public checkZeroGSwap({
        walletAddress,
    }: {
        walletAddress: string,
    }): CancelablePromise<boolean> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/galxe/zerog/swap/check',
            query: {
                'wallet_address': walletAddress,
            },
        });
    }

    /**
     * @returns GalxeTaskInfo OK
     * @throws ApiError
     */
    public getSpaceAllTaskList({
        spaceId,
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        spaceId: string,
        pid?: string,
    }): CancelablePromise<Array<GalxeTaskInfo>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/galxe/space/task/list',
            query: {
                'pid': pid,
                'space_id': spaceId,
            },
        });
    }

    /**
     * @returns GalxeMissionInfo OK
     * @throws ApiError
     */
    public getSpaceMissionList({
        spaceId,
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        spaceId: string,
        pid?: string,
    }): CancelablePromise<Array<GalxeMissionInfo>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/galxe/space/mission/list',
            query: {
                'pid': pid,
                'space_id': spaceId,
            },
        });
    }

    /**
     * @returns GalxeDappInfo OK
     * @throws ApiError
     */
    public getProjectDappList({
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        pid?: string,
    }): CancelablePromise<Array<GalxeDappInfo>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/galxe/dapp/list',
            query: {
                'pid': pid,
            },
        });
    }

}
