/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CommonEmptyRequest } from '../models/CommonEmptyRequest';
import type { EcosystemFeaturedDetailInfo } from '../models/EcosystemFeaturedDetailInfo';
import type { EcosystemGeneralInfo } from '../models/EcosystemGeneralInfo';
import type { EcosystemKaiaProjectDetailInfo } from '../models/EcosystemKaiaProjectDetailInfo';
import type { EcosystemProjectDetailInfo } from '../models/EcosystemProjectDetailInfo';
import type { KiteEcosystemPinnedProjectListInfo } from '../models/KiteEcosystemPinnedProjectListInfo';
import type { KiteEcosystemProjectCategoryListInfo } from '../models/KiteEcosystemProjectCategoryListInfo';
import type { KiteEcosystemProjectDetailInfo } from '../models/KiteEcosystemProjectDetailInfo';
import type { KiteEcosystemProjectDetailRequest } from '../models/KiteEcosystemProjectDetailRequest';
import type { KiteEcosystemProjectListInfo } from '../models/KiteEcosystemProjectListInfo';
import type { KiteEcosystemProjectSearchRequest } from '../models/KiteEcosystemProjectSearchRequest';
import type { LlamaChartInfo } from '../models/LlamaChartInfo';
import type { ProjectCategoryInfo } from '../models/ProjectCategoryInfo';
import type { ProjectCategoryInfoV2 } from '../models/ProjectCategoryInfoV2';
import type { ProjectSortInfo } from '../models/ProjectSortInfo';
import type { ProjectSummaryListInfo } from '../models/ProjectSummaryListInfo';
import type { ProjectTrendListInfo } from '../models/ProjectTrendListInfo';
import type { ProtocolCategoryListInfo } from '../models/ProtocolCategoryListInfo';
import type { ProtocolListInfo } from '../models/ProtocolListInfo';

import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';

export class EcosystemControllerService {

    constructor(public readonly httpRequest: BaseHttpRequest) {}

    /**
     * @returns any OK
     * @throws ApiError
     */
    public getPinnedProjectList({
        requestBody,
    }: {
        requestBody: CommonEmptyRequest,
    }): CancelablePromise<KiteEcosystemPinnedProjectListInfo> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/ecosystem/project/pinned',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * @returns any OK
     * @throws ApiError
     */
    public getProjectList({
        requestBody,
    }: {
        requestBody: KiteEcosystemProjectSearchRequest,
    }): CancelablePromise<KiteEcosystemProjectListInfo> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/ecosystem/project/list',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * @returns any OK
     * @throws ApiError
     */
    public getProjectDetail({
        requestBody,
    }: {
        requestBody: KiteEcosystemProjectDetailRequest,
    }): CancelablePromise<KiteEcosystemProjectDetailInfo> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/ecosystem/project/detail',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * @returns any OK
     * @throws ApiError
     */
    public getProjectCategoryList({
        requestBody,
    }: {
        requestBody: CommonEmptyRequest,
    }): CancelablePromise<KiteEcosystemProjectCategoryListInfo> {
        return this.httpRequest.request({
            method: 'POST',
            url: '/ecosystem/project/category',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * @returns ProjectSummaryListInfo OK
     * @throws ApiError
     */
    public getEcosystemProjectSearch({
        pid = '62f5e692c3202ff4a9d9095d',
        term = '',
        category = 'ALL',
        sort = 'RECENT',
        page = 1,
        size = 12,
    }: {
        pid?: string,
        term?: string,
        category?: string,
        sort?: 'RECENT' | 'ALPHABETICAL',
        page?: number,
        size?: number,
    }): CancelablePromise<ProjectSummaryListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/ecosystem/search',
            query: {
                'pid': pid,
                'term': term,
                'category': category,
                'sort': sort,
                'page': page,
                'size': size,
            },
        });
    }

    /**
     * @returns ProtocolListInfo OK
     * @throws ApiError
     */
    public getProtocolList({
        pid = '62f5e692c3202ff4a9d9095d',
        search = '',
        category = '',
        field = 'TVL',
        direction = 'DESC',
        page = 1,
        size = 1000,
    }: {
        pid?: string,
        search?: string,
        category?: string,
        field?: 'TVL' | 'D1' | 'D7' | 'M1' | 'MCAPTVL',
        direction?: 'ASC' | 'DESC',
        page?: number,
        size?: number,
    }): CancelablePromise<ProtocolListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/ecosystem/protocol/list',
            query: {
                'pid': pid,
                'search': search,
                'category': category,
                'field': field,
                'direction': direction,
                'page': page,
                'size': size,
            },
        });
    }

    /**
     * @returns ProtocolCategoryListInfo OK
     * @throws ApiError
     */
    public getProtocolCategoryList({
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        pid?: string,
    }): CancelablePromise<ProtocolCategoryListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/ecosystem/protocol/category/list',
            query: {
                'pid': pid,
            },
        });
    }

    /**
     * @returns any default response
     * @throws ApiError
     */
    public getEcosystemProjectDetail({
        id,
        pid = '',
    }: {
        id: string,
        pid?: string,
    }): CancelablePromise<(EcosystemProjectDetailInfo | EcosystemKaiaProjectDetailInfo)> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/ecosystem/project',
            query: {
                'pid': pid,
                'id': id,
            },
        });
    }

    /**
     * @returns ProjectTrendListInfo OK
     * @throws ApiError
     */
    public getTrendingProjectList({
        pid,
        page = 1,
        size = 10,
    }: {
        pid: string,
        page?: number,
        size?: number,
    }): CancelablePromise<ProjectTrendListInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/ecosystem/project/trend/list',
            query: {
                'pid': pid,
                'page': page,
                'size': size,
            },
        });
    }

    /**
     * @returns ProjectSortInfo OK
     * @throws ApiError
     */
    public getEcosystemProjectSortList(): CancelablePromise<Array<ProjectSortInfo>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/ecosystem/project/sort/list',
        });
    }

    /**
     * @returns EcosystemFeaturedDetailInfo OK
     * @throws ApiError
     */
    public getEcosystemFeatured({
        id,
        featuredId,
    }: {
        id: string,
        featuredId: string,
    }): CancelablePromise<EcosystemFeaturedDetailInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/ecosystem/project/featured',
            query: {
                'id': id,
                'featuredId': featuredId,
            },
        });
    }

    /**
     * @returns ProjectCategoryInfo OK
     * @throws ApiError
     */
    public getEcosystemProjectCategoryList({
        pid = '',
    }: {
        pid?: string,
    }): CancelablePromise<Array<ProjectCategoryInfo>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/ecosystem/project/category/list',
            query: {
                'pid': pid,
            },
        });
    }

    /**
     * @returns ProjectCategoryInfoV2 OK
     * @throws ApiError
     */
    public getEcosystemProjectCategoryListWithCount({
        pid = '',
    }: {
        pid?: string,
    }): CancelablePromise<Array<ProjectCategoryInfoV2>> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/ecosystem/project/category/list/v2',
            query: {
                'pid': pid,
            },
        });
    }

    /**
     * @returns EcosystemGeneralInfo OK
     * @throws ApiError
     */
    public getEcosystemGeneral({
        types,
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        types: string,
        pid?: string,
    }): CancelablePromise<EcosystemGeneralInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/ecosystem/general',
            query: {
                'pid': pid,
                'types': types,
            },
        });
    }

    /**
     * @returns LlamaChartInfo OK
     * @throws ApiError
     */
    public getTvlChartList({
        pid = '62f5e692c3202ff4a9d9095d',
    }: {
        pid?: string,
    }): CancelablePromise<LlamaChartInfo> {
        return this.httpRequest.request({
            method: 'GET',
            url: '/ecosystem/chart/tvl',
            query: {
                'pid': pid,
            },
        });
    }

}
