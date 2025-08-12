/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BaseHttpRequest } from './core/BaseHttpRequest';
import type { OpenAPIConfig } from './core/OpenAPI';
import { FetchHttpRequest } from './core/FetchHttpRequest';

import { AnalyticsControllerService } from './services/AnalyticsControllerService';
import { CampaignControllerService } from './services/CampaignControllerService';
import { ContentControllerService } from './services/ContentControllerService';
import { DailyScheduleControllerService } from './services/DailyScheduleControllerService';
import { EcosystemControllerService } from './services/EcosystemControllerService';
import { GalxeControllerService } from './services/GalxeControllerService';
import { GeneralControllerService } from './services/GeneralControllerService';
import { HourScheduleControllerService } from './services/HourScheduleControllerService';
import { MintControllerService } from './services/MintControllerService';
import { MinuteScheduleControllerService } from './services/MinuteScheduleControllerService';
import { MonitorControllerService } from './services/MonitorControllerService';
import { PortfolioControllerService } from './services/PortfolioControllerService';
import { ProfileControllerService } from './services/ProfileControllerService';
import { SwapControllerService } from './services/SwapControllerService';
import { TestControllerService } from './services/TestControllerService';
import { UserControllerService } from './services/UserControllerService';

type HttpRequestConstructor = new (config: OpenAPIConfig) => BaseHttpRequest;

export class ExplorerPlus {

    public readonly analyticsController: AnalyticsControllerService;
    public readonly campaignController: CampaignControllerService;
    public readonly contentController: ContentControllerService;
    public readonly dailyScheduleController: DailyScheduleControllerService;
    public readonly ecosystemController: EcosystemControllerService;
    public readonly galxeController: GalxeControllerService;
    public readonly generalController: GeneralControllerService;
    public readonly hourScheduleController: HourScheduleControllerService;
    public readonly mintController: MintControllerService;
    public readonly minuteScheduleController: MinuteScheduleControllerService;
    public readonly monitorController: MonitorControllerService;
    public readonly portfolioController: PortfolioControllerService;
    public readonly profileController: ProfileControllerService;
    public readonly swapController: SwapControllerService;
    public readonly testController: TestControllerService;
    public readonly userController: UserControllerService;

    public readonly request: BaseHttpRequest;

    constructor(config?: Partial<OpenAPIConfig>, HttpRequest: HttpRequestConstructor = FetchHttpRequest) {
        this.request = new HttpRequest({
            BASE: config?.BASE ?? '',
            VERSION: config?.VERSION ?? '0',
            WITH_CREDENTIALS: config?.WITH_CREDENTIALS ?? false,
            CREDENTIALS: config?.CREDENTIALS ?? 'include',
            TOKEN: config?.TOKEN,
            USERNAME: config?.USERNAME,
            PASSWORD: config?.PASSWORD,
            HEADERS: config?.HEADERS,
            ENCODE_PATH: config?.ENCODE_PATH,
        });

        this.analyticsController = new AnalyticsControllerService(this.request);
        this.campaignController = new CampaignControllerService(this.request);
        this.contentController = new ContentControllerService(this.request);
        this.dailyScheduleController = new DailyScheduleControllerService(this.request);
        this.ecosystemController = new EcosystemControllerService(this.request);
        this.galxeController = new GalxeControllerService(this.request);
        this.generalController = new GeneralControllerService(this.request);
        this.hourScheduleController = new HourScheduleControllerService(this.request);
        this.mintController = new MintControllerService(this.request);
        this.minuteScheduleController = new MinuteScheduleControllerService(this.request);
        this.monitorController = new MonitorControllerService(this.request);
        this.portfolioController = new PortfolioControllerService(this.request);
        this.profileController = new ProfileControllerService(this.request);
        this.swapController = new SwapControllerService(this.request);
        this.testController = new TestControllerService(this.request);
        this.userController = new UserControllerService(this.request);
    }
}

