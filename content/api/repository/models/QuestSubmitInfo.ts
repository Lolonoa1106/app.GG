/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type QuestSubmitInfo = {
    QID?: number;
    PNT?: number;
    SUCC?: QuestSubmitInfo.SUCC;
};

export namespace QuestSubmitInfo {

    export enum SUCC {
        Y = 'Y',
        N = 'N',
    }


}

