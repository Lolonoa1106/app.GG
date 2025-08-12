import { IMenuTag, type ISidebarMenu } from '~/types/sidebar-menu.type'

export const SIDEBAR: ISidebarMenu[] = [
  // {
  //   icon: 'home',
  //   label: 'Home',
  //   value: '',
  // },
  // {
  //   icon: 'summarize',
  //   label: CHAIN,
  //   value: 'profile/project',
  //   // children: [
  //   //   {
  //   //     label: CHAIN,
  //   //     value: 'project',
  //   //   },
  //   // {
  //   //   label: UNIT,
  //   //   value: 'token',
  //   // },
  //   // ]
  // },
  {
    icon: 'auto_awesome',
    label: 'One Gravity',
    value: 'mint',
  },
  {
    icon: 'price_change',
    label: 'Portfolio',
    value: 'portfolio',
  },
  {
    icon: 'menu_book',
    label: 'Contents',
    value: 'content',
  },
  {
    icon: 'token',
    label: 'Ecosystem',
    value: 'ecosystem',
  },
  // {
  //   icon: 'token',
  //   label: 'DeFi Dashboard',
  //   value: 'defi-dashboard',
  // },
  {
    icon: 'insert_chart',
    label: 'On-Chain Analytics',
    value: 'on-chain/analytics',
  },
  // {
  //   icon: 'donut_small',
  //   label: 'Circulating Supply',
  //   value: 'circulating-supply',
  // },
  {
    icon: 'local_drink',
    label: 'Faucet',
    value: 'faucet',
    // isExternalLink: true,
    // externalLink: 'https://faucet.0g.ai/',
  },
  {
    icon: 'swap_horizontal_circle',
    label: 'Swap',
    value: 'swap',
    // preventClick: true,
    // tagList: [ IMenuTag.SOON ]
  },
  {
    icon: 'settings_ethernet',
    label: 'Bridge',
    value: 'bridge',
    preventClick: true,
    tagList: [ IMenuTag.SOON ],
  },
  {
    image: 'https://globalstatic.xangle.io/svg/xangle.svg',
    label: 'Explorer',
    value: 'explorer',
    isExternalLink: true,
    externalLink: import.meta.env.VITE_APP_EXPLORER_URL,
  },
]
