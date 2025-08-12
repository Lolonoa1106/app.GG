/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type KiteEcosystemProjectInfo = {
    PID: string;
    CATGLIST: string;
    TAGLIST: Array<string>;
    NAME: string;
    LGURL: string;
    OFFLK: string;
    STS: KiteEcosystemProjectInfo.STS;
    DESC: string;
};

export namespace KiteEcosystemProjectInfo {

    export enum STS {
        RUNNING_ON_KITE = 'RUNNING_ON_KITE',
        LIVE_ON_KITE = 'LIVE_ON_KITE',
        COMING_TO_KITE = 'COMING_TO_KITE',
        ECOSYSTEM_PARTNER = 'ECOSYSTEM_PARTNER',
    }


}

