/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type KiteEcosystemProjectSearchRequest = {
    tags?: Array<string>;
    term?: string;
    category?: string;
    sort?: KiteEcosystemProjectSearchRequest.sort;
};

export namespace KiteEcosystemProjectSearchRequest {

    export enum sort {
        ALPHABETICAL = 'ALPHABETICAL',
        ACTIVITY = 'ACTIVITY',
    }


}

