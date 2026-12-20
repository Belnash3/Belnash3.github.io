import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FileCode2,
  Files,
  Search,
  Settings,
  Terminal,
} from 'lucide-react'
import type { AccentPresetId, Lang } from '../data/types'
import { ACCENT_PRESETS } from '../lib/theme'
import { EASE_PREMIUM } from '../lib/motion'

export interface WorkbenchTab {
  id: string
  filename: string
  label: { ru: string; en: string }
  accentColor?: string
}

export const WORKBENCH_TABS: WorkbenchTab[] = [
  { id: 'main', filename: 'main.tsx', label: { ru: 'Главная', en: 'Main' }, accentColor: '#ff5a00' },
  { id: 'setup', filename: 'devices.tsx', label: { ru: 'Устройства и ИИ', en: 'Setup & AI' }, accentColor: '#59d5ec' },
  { id: 'projects', filename: 'projects.tsx', label: { ru: 'Проекты', en: 'Projects' }, accentColor: '#f5ba62' },
  { id: 'games', filename: 'games.tsx', label: { ru: 'Игры', en: 'Games' }, accentColor: '#65d6a0' },
  { id: 'services', filename: 'services.tsx', label: { ru: 'Услуги', en: 'Services' }, accentColor: '#b388ff' },
  { id: 'contacts', filename: 'contacts.tsx', label: { ru: 'Контакты', en: 'Contacts' }, accentColor: '#ff79c6' },
]

interface ActivityBarProps {
  lang: Lang
  onLangChange: (lang: Lang) => void
  accentId: AccentPresetId
  onAccentChange: (id: AccentPresetId) => void
  activeSection: string
  onJump: (id: string) => void
  onOpenSearch: () => void
  onOpenTerminal: () => void
}

export function ActivityBar({
  lang,
  onLangChange,
  accentId,
  onAccentChange,
  activeSection,
  onJump,
  onOpenSearch,
  onOpenTerminal,
}: ActivityBarProps) {
  const [explorerOpen, setExplorerOpen] = useState(false)
  const [themeOpen, setThemeOpen] = useState(false)
  const explorerRef = useRef<HTMLDivElement>(null)
  const themeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (explorerRef.current && !explorerRef.current.contains(e.target as Node)) {
        setExplorerOpen(false)
      }
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setThemeOpen(false)
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  return (
    <aside
      aria-label="Activity bar"
      className="relative z-40 flex h-full w-12 shrink-0 flex-col items-center justify-between border-r border-[var(--border)] bg-[var(--bg-chrome)] py-2"
    >
      {/* Top icons */}
      <div className="flex w-full flex-col items-center gap-1">
        {/* Explorer */}
        <div className="relative flex w-full justify-center" ref={explorerRef}>
          <button
            type="button"
            onClick={() => {
              setExplorerOpen((v) => !v)
              setThemeOpen(false)
            }}
            title={lang === 'ru' ? 'Разделы' : 'Explorer'}
            aria-label={lang === 'ru' ? 'Разделы сайта' : 'Site sections'}
            aria-expanded={explorerOpen}
            className={`relative flex h-10 w-full items-center justify-center transition-colors ${
              explorerOpen ? 'text-bone' : 'text-muted hover:text-bone'
            }`}
          >
            {explorerOpen && (
              <span
                className="absolute inset-y-1.5 left-0 w-[2px]"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            )}
            <Files className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>

          <AnimatePresence>
            {explorerOpen && (
              <motion.div
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.16, ease: EASE_PREMIUM }}
                className="absolute left-full top-0 z-50 ml-1 w-64 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#0f0f14] p-1.5 shadow-2xl"
              >
                <div className="px-2.5 py-1.5 font-mono text-[11px] text-subtle">
                  be1lnash / src
                </div>
                {WORKBENCH_TABS.map((t) => {
                  const active = activeSection === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        onJump(t.id)
                        setExplorerOpen(false)
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left font-mono text-xs transition-colors ${
                        active
                          ? 'bg-white/[0.08] text-bone'
                          : 'text-muted hover:bg-white/[0.04] hover:text-bone'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <FileCode2
                          className="h-3.5 w-3.5"
                          style={{ color: active ? 'var(--accent)' : t.accentColor }}
                        />
                        {t.filename}
                      </span>
                      <span className="text-[10px] text-subtle">{t.label[lang]}</span>
                    </button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dedicated Site Search */}
        <button
          type="button"
          onClick={onOpenSearch}
          title={lang === 'ru' ? 'Поиск по сайту' : 'Search site'}
          aria-label={lang === 'ru' ? 'Поиск по сайту' : 'Search site'}
          className="flex h-10 w-full items-center justify-center text-muted transition-colors hover:text-[var(--accent)]"
        >
          <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
        </button>

        {/* Terminal */}
        <button
          type="button"
          onClick={onOpenTerminal}
          title={lang === 'ru' ? 'Интерактивный терминал (Ctrl+K)' : 'Interactive terminal (Ctrl+K)'}
          aria-label={lang === 'ru' ? 'Открыть терминал' : 'Open terminal'}
          className="flex h-10 w-full items-center justify-center text-muted transition-colors hover:text-[var(--accent)]"
        >
          <Terminal className="h-[18px] w-[18px]" strokeWidth={1.6} />
        </button>
      </div>

      {/* Bottom utility icons */}
      <div className="flex w-full flex-col items-center gap-1.5 pb-1">
        {/* RU / EN quick button */}
        <button
          type="button"
          onClick={() => onLangChange(lang === 'ru' ? 'en' : 'ru')}
          title={lang === 'ru' ? 'Switch to EN' : 'Переключить на RU'}
          aria-label={lang === 'ru' ? 'Switch language to English' : 'Переключить язык на русский'}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] font-mono text-[11px] font-semibold uppercase text-bone transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          {lang}
        </button>

        {/* Theme / Accent Settings */}
        <div className="relative flex w-full justify-center" ref={themeRef}>
          <button
            type="button"
            onClick={() => {
              setThemeOpen((v) => !v)
              setExplorerOpen(false)
            }}
            title={lang === 'ru' ? 'Цвет акцента / AJ820 RGB' : 'Accent color / AJ820 RGB'}
            aria-label={lang === 'ru' ? 'Настройки цвета акцента' : 'Accent color settings'}
            aria-expanded={themeOpen}
            className={`relative flex h-10 w-full items-center justify-center transition-colors ${
              themeOpen ? 'text-bone' : 'text-muted hover:text-bone'
            }`}
          >
            <Settings className="h-[18px] w-[18px]" strokeWidth={1.6} />
            <span
              className="absolute bottom-2 right-2 h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </button>

          <AnimatePresence>
            {themeOpen && (
              <motion.div
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.16, ease: EASE_PREMIUM }}
                className="absolute bottom-0 left-full z-50 ml-1 w-52 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#0f0f14] p-1.5 shadow-2xl"
              >
                <div className="flex items-center justify-between px-2.5 py-1.5 font-mono text-[11px] text-subtle">
                  <span>{lang === 'ru' ? 'Акцент' : 'Accent'}</span>
                  <span>AJ820</span>
                </div>
                {ACCENT_PRESETS.map((preset) => {
                  const active = preset.id === accentId
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        onAccentChange(preset.id)
                        setThemeOpen(false)
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 font-mono text-xs transition-colors ${
                        active
                          ? 'bg-white/[0.08] text-bone'
                          : 'text-muted hover:bg-white/[0.04] hover:text-bone'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="h-3 w-3 rounded-full border border-white/15"
                          style={{
                            background:
                              preset.id === 'rainbow'
                                ? 'conic-gradient(#ff5a00, #ffb800, #22ff88, #00d4ff, #9d6bff, #ff2e88, #ff5a00)'
                                : preset.hex,
                          }}
                        />
                        {preset.label[lang]}
                      </span>
                      {active && (
                        <span className="text-[10px]" style={{ color: 'var(--accent)' }}>
                          ON
                        </span>
                      )}
                    </button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </aside>
  )
}

interface TopTabBarProps {
  activeSection: string
  onJump: (id: string) => void
  onOpenTerminal: () => void
  lang: Lang
}

export function TopTabBar({ activeSection, onJump, onOpenTerminal, lang }: TopTabBarProps) {
  return (
    <header className="flex h-11 shrink-0 items-stretch justify-between border-b border-[var(--border)] bg-[var(--bg-chrome)]">
      <nav
        aria-label={lang === 'ru' ? 'Разделы' : 'Sections'}
        className="no-scrollbar flex flex-1 items-stretch overflow-x-auto"
      >
        {WORKBENCH_TABS.map((tab) => {
          const active = activeSection === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={active ? 'location' : undefined}
              onClick={() => onJump(tab.id)}
              className={`group relative flex min-w-[126px] shrink-0 items-center gap-2 border-r border-[var(--border)] px-4 font-mono text-[12.5px] transition-colors ${
                active
                  ? 'mb-[-1px] bg-[var(--bg)] text-bone'
                  : 'text-muted hover:bg-white/[0.03] hover:text-bone'
              }`}
              style={
                active
                  ? { boxShadow: 'inset 0 2px 0 var(--accent)' }
                  : undefined
              }
            >
              <FileCode2
                className="h-3.5 w-3.5 shrink-0 opacity-85"
                style={{ color: active ? 'var(--accent)' : tab.accentColor }}
              />
              <span className="truncate">{tab.filename}</span>
            </button>
          )
        })}
      </nav>

      {/* Right quick status / Ctrl+K chip */}
      <button
        type="button"
        onClick={onOpenTerminal}
        className="hidden shrink-0 items-center gap-2 border-l border-[var(--border)] px-3.5 font-mono text-[11px] text-muted transition-colors hover:bg-white/[0.04] hover:text-bone md:flex"
      >
        <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
        <span>{lang === 'ru' ? 'терминал' : 'terminal'}</span>
        <kbd className="rounded border border-[var(--border-strong)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-subtle">
          Ctrl K
        </kbd>
      </button>
    </header>
  )
}

interface MinimapProps {
  scrollProgress: number
  viewportRatio: number
  activeSection: string
  onJump: (id: string) => void
  onScrub: (ratio: number) => void
}

export function Minimap({
  scrollProgress,
  viewportRatio,
  activeSection,
  onJump,
  onScrub,
}: MinimapProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = trackRef.current?.getBoundingClientRect()
    if (!rect) return
    const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height))
    onScrub(ratio)
  }

  const sliderHeightPct = Math.max(10, Math.min(35, viewportRatio * 100))
  const sliderTopPct = scrollProgress * (100 - sliderHeightPct)

  const blockWeights = [
    { id: 'main', h: '14%', bars: [55, 80, 42] },
    { id: 'setup', h: '22%', bars: [92, 92, 92, 68] },
    { id: 'projects', h: '20%', bars: [90, 90, 82, 82] },
    { id: 'games', h: '16%', bars: [65, 85, 72] },
    { id: 'services', h: '18%', bars: [78, 52, 88, 60] },
    { id: 'contacts', h: '10%', bars: [70, 50] },
  ]

  return (
    <div
      aria-hidden="true"
      className="hidden w-[78px] shrink-0 flex-col border-l border-[var(--border)] bg-[#09090c] p-1.5 xl:flex"
    >
      <div
        ref={trackRef}
        onClick={handleClick}
        className="relative flex flex-1 cursor-pointer flex-col gap-1 overflow-hidden"
      >
        {blockWeights.map((b) => {
          const active = activeSection === b.id
          return (
            <button
              key={b.id}
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.stopPropagation()
                onJump(b.id)
              }}
              style={{ height: b.h }}
              className={`flex w-full flex-col justify-center gap-1 rounded-[4px] border px-1.5 transition-colors ${
                active
                  ? 'border-[var(--accent)]/40 bg-white/[0.04]'
                  : 'border-white/[0.04] bg-white/[0.015] hover:bg-white/[0.03]'
              }`}
            >
              {b.bars.map((w, i) => (
                <span
                  key={i}
                  className="block h-[3px] rounded-full"
                  style={{
                    width: `${w}%`,
                    backgroundColor: active
                      ? i === 0
                        ? 'var(--accent)'
                        : 'rgba(242, 239, 233, 0.35)'
                      : 'rgba(242, 239, 233, 0.12)',
                  }}
                />
              ))}
            </button>
          )
        })}

        {/* Viewport highlight indicator */}
        <div
          className="pointer-events-none absolute inset-x-0 rounded-[4px] border transition-[top] duration-75"
          style={{
            top: `${sliderTopPct}%`,
            height: `${sliderHeightPct}%`,
            borderColor: 'rgba(var(--accent-rgb), 0.55)',
            backgroundColor: 'rgba(var(--accent-rgb), 0.08)',
          }}
        />
      </div>
    </div>
  )
}
