/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MintNFTMetadataInfo } from '../models/MintNFTMetadataInfo';
import type { MintNftStatusInfo } from '../models/MintNftStatusInfo';
import type { MintNftStatusRequestBody } from '../models/MintNftStatusRequestBody';

import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class MintControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns string OK
     * @throws ApiError
     */
    public addNftMintStatus({
        requestBody,
    }: {
        requestBody: MintNftStatusRequestBody,
    }): CancelablePromise<string> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/mint/nft/status',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * @returns string OK
     * @throws ApiError
     */
    public updateNftMintStatus({
        requestBody,
    }: {
        requestBody: MintNftStatusRequestBody,
    }): CancelablePromise<string> {
        return this.httpRequest.request({
            method: 'PATCH',
            url: '/mint/nft/status',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * @returns MintNftStatusInfo OK
     * @throws ApiError
     */
    public getLatestNftMintStatus({
        collectionAddress,
        address,
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        collectionAddress: string,
        address: string,
        pid?: string,
    }): CancelablePromise<MintNftStatusInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/mint/nft/latest/status',
            query: {
                'pid': pid,
                'collectionAddress': collectionAddress,
                'address': address,
            },
        });
    }

    /**
     * @returns MintNFTMetadataInfo OK
     * @throws ApiError
     */
    public getNftItemMetadata({
        collectionAddress,
        nftId,
    }: {
        collectionAddress: string,
        nftId: string,
    }): CancelablePromise<MintNFTMetadataInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/mint/0g/nft/item/metadata',
            query: {
                'collectionAddress': collectionAddress,
                'nftId': nftId,
            },
        });
    }

}
