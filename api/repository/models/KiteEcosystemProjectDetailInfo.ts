/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type KiteEcosystemProjectDetailInfo = {
    xurl?: string;
    PID: string;
    NM: string;
    DESC: string;
    CTG: string;
    TAG: Array<string>;
    STS: KiteEcosystemProjectDetailInfo.STS;
    OFFLK: string;
    LGURL: string;
    XURL: string;
    DISURL: string;
    TELURL: string;
    MEURL: string;
};

export namespace KiteEcosystemProjectDetailInfo {

    export enum STS {
        RUNNING_ON_KITE = 'RUNNING_ON_KITE',
        LIVE_ON_KITE = 'LIVE_ON_KITE',
        COMING_TO_KITE = 'COMING_TO_KITE',
        ECOSYSTEM_PARTNER = 'ECOSYSTEM_PARTNER',
    }


}

