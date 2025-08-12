/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type QuestUserProgressInfo = {
    QID?: number;
    CTGY?: QuestUserProgressInfo.CTGY;
    TP?: QuestUserProgressInfo.TP;
    TS?: string;
};

export namespace QuestUserProgressInfo {

    export enum CTGY {
        ALL = 'ALL',
        DAILY = 'DAILY',
        REQUIRED = 'REQUIRED',
        REFERRAL = 'REFERRAL',
    }

    export enum TP {
        WALLET_CONNECT = 'WALLET_CONNECT',
        X_CONNECT = 'X_CONNECT',
        X_FOLLOW = 'X_FOLLOW',
        LINK_CLICK = 'LINK_CLICK',
        REFERRAL = 'REFERRAL',
        REFERRAL_NEW_USER = 'REFERRAL_NEW_USER',
        REFERRAL_COMMISSION = 'REFERRAL_COMMISSION',
    }


}

