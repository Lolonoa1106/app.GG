/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type MintNftStatusRequestBody = {
    projectId?: string;
    collectionAddress?: string;
    address?: string;
    trxHash?: string;
    mintSubmitType?: MintNftStatusRequestBody.mintSubmitType;
    mintProcessType?: MintNftStatusRequestBody.mintProcessType;
    nftId?: string;
    price?: string;
};

export namespace MintNftStatusRequestBody {

    export enum mintSubmitType {
        GTD = 'GTD',
        FCFS = 'FCFS',
        PUBLIC = 'PUBLIC',
        NONE = 'NONE',
    }

    export enum mintProcessType {
        SUCCESS = 'SUCCESS',
        NONE = 'NONE',
        PROCESS = 'PROCESS',
    }


}

