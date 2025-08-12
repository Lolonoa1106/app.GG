import type { ValueOf } from '~/types/value-of'

export type ISidebarSubMenu = {
  label: string
  value: string
  isExternalLink?: boolean
  externalLink?: string
  children?: ISidebarSubMenu[]
  preventClick?: boolean
  tagList?: Array<IMenuTag>
}

export type ISidebarMenu = ISidebarSubMenu & {
  icon?: string
  image?: string
}

export type IMenuRoute = ISidebarMenu & {
  depth: number
}

export type ISubMenuRoute = ISidebarSubMenu & {
  parentUrl: string
  depth: number
}

export const IMenuTag = {
  SOON: 'Soon',
  NEW: 'New',
}

export type IMenuTag = ValueOf<keyof IMenuTag>