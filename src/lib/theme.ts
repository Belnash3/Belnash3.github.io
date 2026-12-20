import type { AccentPreset } from '../data/types'

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: 'copper',
    label: { ru: 'Медь', en: 'Copper' },
    hex: '#FF5A00',
    rgb: '255, 90, 0',
  },
  {
    id: 'cyan',
    label: { ru: 'Arch Cyan', en: 'Arch Cyan' },
    hex: '#00D4FF',
    rgb: '0, 212, 255',
  },
  {
    id: 'emerald',
    label: { ru: 'Терминал', en: 'Terminal' },
    hex: '#22FF88',
    rgb: '34, 255, 136',
  },
  {
    id: 'violet',
    label: { ru: 'Синтвейв', en: 'Synth' },
    hex: '#9D6BFF',
    rgb: '157, 107, 255',
  },
  {
    id: 'rose',
    label: { ru: 'Неон', en: 'Rose' },
    hex: '#FF2E88',
    rgb: '255, 46, 136',
  },
  {
    id: 'bone',
    label: { ru: 'Моно', en: 'Mono' },
    hex: '#F2EFE9',
    rgb: '242, 239, 233',
  },
  {
    id: 'rainbow',
    label: { ru: 'AJ820 RGB', en: 'AJ820 RGB' },
    hex: '#FF5A00',
    rgb: '255, 90, 0',
  },
]

export const RAINBOW_STOPS: { hex: string; rgb: string }[] = [
  { hex: '#FF5A00', rgb: '255, 90, 0' },
  { hex: '#FFB800', rgb: '255, 184, 0' },
  { hex: '#22FF88', rgb: '34, 255, 136' },
  { hex: '#00D4FF', rgb: '0, 212, 255' },
  { hex: '#9D6BFF', rgb: '157, 107, 255' },
  { hex: '#FF2E88', rgb: '255, 46, 136' },
]

export function applyAccentVariables(hex: string, rgb: string) {
  const root = document.documentElement
  root.style.setProperty('--accent', hex)
  root.style.setProperty('--accent-rgb', rgb)
  root.style.setProperty('--accent-soft', `rgba(${rgb}, 0.14)`)
  root.style.setProperty('--accent-glow', `rgba(${rgb}, 0.30)`)
}
