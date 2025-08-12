import { UNIT } from '~/constants/default.constants'
import { explorerRoutes, routes } from '~/routes'
import { contentType } from '~/types/content.type'
import type { ITab } from '~/types/tab.type'

// export const HOME_EXPLORER_SECTION = {
//   TTSP: 'Aptos Asset Total Supply',
//   ATV: 'Active Validators',
//   ATS: 'Actively Staked',
//   LBNO: 'Current Block Height',
//   CNTLIST: 'Total Transactions',
// }
// export type HOME_EXPLORER_SECTION = ValueOf<HOME_EXPLORER_SECTION>
// export type HOME_EXPLORER_SECTION_KEY = keyof typeof HOME_EXPLORER_SECTION

// export const HOME_EXPLORER_SECTION_LIST = [
//   {
//     label: HOME_EXPLORER_SECTION.TTSP,
//     value: 0,
//   }
//   HOME_EXPLORER_SECTION.TTSP,
//   HOME_EXPLORER_SECTION.ATV,
//   HOME_EXPLORER_SECTION.ATS,
//   HOME_EXPLORER_SECTION.LBNO,
// ]

export const HOME_CONTENT_BTN_LIST: ITab[] = [
  {
    label: 'Youtube',
    value: contentType.YOUTUBE,
    isActive: true,
  },
  // {
  //   label: 'Research',
  //   value: contentType.RESEARCH,
  //   isActive: true,
  // },
  {
    label: 'Blog',
    value: contentType.BLOG,
    isActive: true,
  },
  {
    label: 'Event',
    value: contentType.EVENT,
    isActive: false,
  },
]

export const HOME_INFO_BOX_LIST = [
  {
    icon: 'dashboard',
    description: 'Check out the latest 0G information and trends through YouTube, Blog and the latest information.',
    // description: '블록체인 데이터에 기반해 토큰의 유통량을 분석하고 안정성을 검증해주는 모니터링 시스템',
    linkTitle: 'Contents',
    linkTo: routes.getContentPage()
  },
  {
    icon: 'insights',
    // description: '메인넷과 디앱에서 발생하는 유의미한 정보를 비교할 수 있도록 대시보드를 제공하는 서비스',
    description: 'A dashboard that allows comparing meaningful data generated on the mainnet and within DApps.',
    linkTitle: 'Analytics',
    linkTo: routes.getAnalyticsPage()
  },
  {
    icon: 'search',
    // description: '블록체인에서 일어나는 모든 활동과 정보를 편리하게 조회할 수 있는 탐색기',
    description: 'An explorer that enables convenient access to all activities and information on the blockchain.',
    linkTitle: 'Explorer',
    linkTo: explorerRoutes.getRootPage(),
    newTab: true,
  },
]

export const HOME_TOKEN_BTN_LIST: ITab[] = [
  {
    label: 'Price',
    value: 'price',
    isActive: true,
  },
  {
    label: 'Release Schedule',
    value: 'schedule',
    isActive: false,
  },
]

export const HOME_TOKEN_TABLE_LEFT_LIST = [
  {
    label: 'Aptos Price',
    value: 102345,
    prefix: '$',
    useContraction: false,
  },
  {
    label: '1H Price Change',
    value: 12.54,
    unit: '%',
    useNumericStyle: true,
    useContraction: false,
  },
  {
    label: '24H Price Change',
    value: 12.54,
    unit: '%',
    useNumericStyle: true,
    useContraction: false,
  },
  {
    label: '7D Price Change',
    value: -12.54,
    unit: '%',
    useNumericStyle: true,
    useContraction: false,
  },
  {
    label: 'Market Cap',
    value: '3241422223',
    prefix: '$',
    useContraction: false,
  },
  {
    label: 'Volume(24H)',
    value: '554322',
    prefix: '$',
    useContraction: false,
  },
]

export const HOME_TOKEN_TABLE_RIGHT_LIST = [
  {
    label: 'Circulating Supply',
    value: 102345,
    unit: UNIT,
    useContraction: false,
  },
  {
    label: 'Total Supply',
    value: 12.54,
    unit: UNIT,
    useContraction: false,
  },
  {
    label: 'Max Supply',
    value: 12.54,
    unit: UNIT,
    useContraction: false,
  },
  {
    label: 'Unlock Progress',
    value: 12.54,
    unit: '%',
    useContraction: false,
  },
  {
    label: 'Fully Diluted Market Cap',
    value: '3241422223',
    prefix: '$',
    useContraction: false,
  },
  {
    label: 'Next Unlock',
    value: '-',
    useContraction: false,
  },
]