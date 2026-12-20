export type Lang = 'ru' | 'en'

export interface LocalizedText {
  ru: string
  en: string
}

export type AccentPresetId =
  | 'copper'
  | 'cyan'
  | 'emerald'
  | 'violet'
  | 'rose'
  | 'bone'
  | 'rainbow'

export interface AccentPreset {
  id: AccentPresetId
  label: LocalizedText
  hex: string
  rgb: string
}

export type SetupCategory = 'device' | 'peripheral' | 'ai'

export interface SetupItem {
  id: string
  category: SetupCategory
  icon:
    | 'cpu'
    | 'laptop'
    | 'server'
    | 'circuit'
    | 'smartphone'
    | 'printer'
    | 'speaker'
    | 'keyboard'
    | 'mouse'
    | 'mic'
    | 'camera'
    | 'headphones'
    | 'sparkles'
    | 'bot'
    | 'terminal'
    | 'code'
    | 'layers'
    | 'zap'
  name: string
  subtitle: LocalizedText
  role: LocalizedText
  badge: LocalizedText
  specs: { label: LocalizedText; value: string }[]
  details: LocalizedText
  tags: string[]
  url?: string
  image?: string
  brandColor?: string
  featured?: boolean
  easterEgg?: 'alice' | 'rgb' | 'phone3d'
}

export type ProjectCategory = 'hardware' | 'linux-ai' | '3d' | 'client'

export interface ProjectItem {
  id: string
  category: ProjectCategory
  title: LocalizedText
  summary: LocalizedText
  description: LocalizedText
  status: LocalizedText
  year: string
  stack: string[]
  highlights: { ru: string[]; en: string[] }
  link?: string
  linkLabel?: LocalizedText
  easterEgg?: 'alice'
}

export interface ServiceItem {
  id: string
  icon:
    | 'globe'
    | 'bot'
    | 'shield'
    | 'server'
    | 'cpu'
    | 'sparkles'
    | 'hard-drive'
    | 'terminal'
    | 'code'
    | 'box'
    | 'wrench'
  title: LocalizedText
  description: LocalizedText
  tag: LocalizedText
}

export interface GameLoadoutRow {
  label: LocalizedText
  items: string[]
}

export interface GameItem {
  id: string
  title: string
  platform: LocalizedText
  nickname?: string
  gameId?: string
  copyValue?: string
  profileUrl?: string
  note: LocalizedText
  loadouts?: GameLoadoutRow[]
  /** Optional slots — leave empty until you want to display them */
  rank?: string
  mains?: string
}

export interface StackGroup {
  id: string
  title: LocalizedText
  items: string[]
  accentNote: LocalizedText
}

export interface ContactItem {
  id: string
  label: string
  value: string
  display: string
  url?: string
  copyValue?: string
  primary?: boolean
}
