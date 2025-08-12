/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CampaignQuestSubmitRequest } from '../models/CampaignQuestSubmitRequest';
import type { CampaignReferralRequest } from '../models/CampaignReferralRequest';
import type { CampaignSignupWalletRequest } from '../models/CampaignSignupWalletRequest';
import type { CampaignSnsConnectRequest } from '../models/CampaignSnsConnectRequest';
import type { CampaignUserInfo } from '../models/CampaignUserInfo';
import type { QuestLeaderboardListInfo } from '../models/QuestLeaderboardListInfo';
import type { QuestListInfo } from '../models/QuestListInfo';
import type { QuestSubmitInfo } from '../models/QuestSubmitInfo';
import type { QuestUserProgressListInfo } from '../models/QuestUserProgressListInfo';
import type { QuestUserRankInfo } from '../models/QuestUserRankInfo';
import type { QuestUserSummaryInfo } from '../models/QuestUserSummaryInfo';

import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class CampaignControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns CampaignUserInfo OK
     * @throws ApiError
     */
    public addNewUserByWallet({
        requestBody,
    }: {
        requestBody: CampaignSignupWalletRequest,
    }): CancelablePromise<CampaignUserInfo> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/campaign/signup/wallet',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * @returns any OK
     * @throws ApiError
     */
    public submitReferral({
        requestBody,
    }: {
        requestBody: CampaignReferralRequest,
    }): CancelablePromise<any> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/campaign/referral',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * @returns QuestSubmitInfo OK
     * @throws ApiError
     */
    public submitQuest({
        requestBody,
    }: {
        requestBody: CampaignQuestSubmitRequest,
    }): CancelablePromise<QuestSubmitInfo> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/campaign/quest/submit',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * @returns CampaignUserInfo OK
     * @throws ApiError
     */
    public connectTwitter({
        requestBody,
    }: {
        requestBody: CampaignSnsConnectRequest,
    }): CancelablePromise<CampaignUserInfo> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/campaign/connect/sns/wallet',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * @returns QuestUserSummaryInfo OK
     * @throws ApiError
     */
    public getCampaignUserSummary({
        cid,
        walletAddress,
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        cid: number,
        walletAddress: string,
        pid?: string,
    }): CancelablePromise<QuestUserSummaryInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/campaign/quest/user/summary',
            query: {
                'pid': pid,
                'cid': cid,
                'wallet_address': walletAddress,
            },
        });
    }

    /**
     * @returns QuestUserProgressListInfo OK
     * @throws ApiError
     */
    public getCampaignProgress({
        cid,
        walletAddress,
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        cid: number,
        walletAddress: string,
        pid?: string,
    }): CancelablePromise<QuestUserProgressListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/campaign/quest/user/progress/list',
            query: {
                'pid': pid,
                'cid': cid,
                'wallet_address': walletAddress,
            },
        });
    }

    /**
     * @returns QuestListInfo OK
     * @throws ApiError
     */
    public getCampaignQuestList({
        cid,
        category,
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        cid: number,
        category: 'ALL' | 'DAILY' | 'REQUIRED' | 'REFERRAL',
        pid?: string,
    }): CancelablePromise<QuestListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/campaign/quest/list',
            query: {
                'pid': pid,
                'cid': cid,
                'category': category,
            },
        });
    }

    /**
     * @returns QuestUserRankInfo OK
     * @throws ApiError
     */
    public getCampaignLeaderboardRank({
        cid,
        walletAddress,
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        cid: number,
        walletAddress: string,
        pid?: string,
    }): CancelablePromise<QuestUserRankInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/campaign/quest/leaderboard',
            query: {
                'pid': pid,
                'cid': cid,
                'wallet_address': walletAddress,
            },
        });
    }

    /**
     * @returns QuestLeaderboardListInfo OK
     * @throws ApiError
     */
    public getCampaignLeaderboardList({
        cid,
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        cid: number,
        pid?: string,
    }): CancelablePromise<QuestLeaderboardListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/campaign/quest/leaderboard/list',
            query: {
                'pid': pid,
                'cid': cid,
            },
        });
    }

    /**
     * @returns CampaignUserInfo OK
     * @throws ApiError
     */
    public getUserByWallet({
        walletAddress,
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        walletAddress: string,
        pid?: string,
    }): CancelablePromise<CampaignUserInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/campaign/login/wallet',
            query: {
                'pid': pid,
                'wallet_address': walletAddress,
            },
        });
    }

}
