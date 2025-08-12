/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type ContentHomeSummaryInfo = {
    CTTP: ContentHomeSummaryInfo.CTTP;
    EVTTP: string;
    CID: string;
    TB: string;
    TI: string;
    PDT: string;
    SM: string;
    CATG: string;
};

export namespace ContentHomeSummaryInfo {

    export enum CTTP {
        RESEARCH = 'RESEARCH',
        NOTICE = 'NOTICE',
        EVENT = 'EVENT',
        BLOG = 'BLOG',
        YOUTUBE = 'YOUTUBE',
    }


}

