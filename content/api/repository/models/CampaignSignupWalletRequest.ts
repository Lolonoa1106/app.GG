/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type CampaignSignupWalletRequest = {
    wallet_address: string;
    pid: string;
    term_of_use: CampaignSignupWalletRequest.term_of_use;
};

export namespace CampaignSignupWalletRequest {

    export enum term_of_use {
        Y = 'Y',
        N = 'N',
    }


}

