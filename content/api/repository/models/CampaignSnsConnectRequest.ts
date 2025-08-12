/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type CampaignSnsConnectRequest = {
    code?: string;
    wallet_address: string;
    pid: string;
    sns_type: CampaignSnsConnectRequest.sns_type;
    code_verifier?: string;
    redirectUri?: string;
    json_param_str?: string;
};

export namespace CampaignSnsConnectRequest {

    export enum sns_type {
        TWITTER = 'TWITTER',
    }


}

