/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type KiteEcosystemPinnedProjectInfo = {
    PID: string;
    CATGLIST: string;
    TAGLIST: Array<string>;
    NAME: string;
    LGURL: string;
    OFFLK: string;
    STS: KiteEcosystemPinnedProjectInfo.STS;
    DESC: string;
};

export namespace KiteEcosystemPinnedProjectInfo {

    export enum STS {
        RUNNING_ON_KITE = 'RUNNING_ON_KITE',
        LIVE_ON_KITE = 'LIVE_ON_KITE',
        COMING_TO_KITE = 'COMING_TO_KITE',
        ECOSYSTEM_PARTNER = 'ECOSYSTEM_PARTNER',
    }


}

