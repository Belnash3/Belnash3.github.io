import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Search, X } from 'lucide-react'
import { GAMES, getContacts, PROJECTS, SERVICES, SETUP_ITEMS } from '../data/profile'
import type { Lang, ProjectItem, SetupItem } from '../data/types'
import { EASE_PREMIUM } from '../lib/motion'

interface SearchModalProps {
  open: boolean
  onClose: () => void
  lang: Lang
  onSelectSetup: (item: SetupItem) => void
  onSelectProject: (project: ProjectItem) => void
  onSelectService: (serviceId: string) => void
  onJump: (sectionId: string) => void
}

interface SearchHit {
  id: string
  kind: string
  title: string
  subtitle: string
  haystack: string
  action: () => void
}

/**
 * Dedicated global site search modal triggered by the magnifying glass icon
 * in the left Activity Bar (distinct from the interactive Ctrl+K terminal).
 */
export function SearchModal({
  open,
  onClose,
  lang,
  onSelectSetup,
  onSelectProject,
  onSelectService,
  onJump,
}: SearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const t = window.setTimeout(() => inputRef.current?.focus(), 40)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const allHits = useMemo<SearchHit[]>(() => {
    const setupHits: SearchHit[] = SETUP_ITEMS.map((item) => ({
      id: `setup-${item.id}`,
      kind:
        item.category === 'device'
          ? lang === 'ru'
            ? 'Устройство'
            : 'Device'
          : item.category === 'peripheral'
            ? lang === 'ru'
              ? 'Девайс'
              : 'Gear'
            : 'AI',
      title: item.name,
      subtitle: item.subtitle[lang],
      haystack: [
        item.name,
        item.subtitle.ru,
        item.subtitle.en,
        item.role.ru,
        item.role.en,
        ...item.tags,
        ...item.specs.map((s) => s.value),
      ]
        .join(' ')
        .toLowerCase(),
      action: () => {
        onClose()
        onSelectSetup(item)
      },
    }))

    const projectHits: SearchHit[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      kind: lang === 'ru' ? 'Проект' : 'Project',
      title: p.title[lang],
      subtitle: p.summary[lang],
      haystack: [p.title.ru, p.title.en, p.summary.ru, p.summary.en, ...p.stack]
        .join(' ')
        .toLowerCase(),
      action: () => {
        onClose()
        onSelectProject(p)
      },
    }))

    const serviceHits: SearchHit[] = SERVICES.map((s) => ({
      id: `srv-${s.id}`,
      kind: lang === 'ru' ? 'Услуга' : 'Service',
      title: s.title[lang],
      subtitle: s.description[lang],
      haystack: [s.title.ru, s.title.en, s.description.ru, s.description.en, s.tag.ru, s.tag.en]
        .join(' ')
        .toLowerCase(),
      action: () => {
        onClose()
        onSelectService(s.id)
      },
    }))

    const gameHits: SearchHit[] = GAMES.map((g) => ({
      id: `game-${g.id}`,
      kind: lang === 'ru' ? 'Игра' : 'Game',
      title: g.title,
      subtitle: g.gameId ?? g.nickname ?? g.platform[lang],
      haystack: [
        g.title,
        g.nickname ?? '',
        g.gameId ?? '',
        g.note.ru,
        g.note.en,
        ...(g.loadouts?.flatMap((l) => [l.label.ru, l.label.en, ...l.items]) ?? []),
      ]
        .join(' ')
        .toLowerCase(),
      action: () => {
        onClose()
        onJump('games')
      },
    }))

    const contactHits: SearchHit[] = getContacts().map((c) => ({
      id: `contact-${c.id}`,
      kind: lang === 'ru' ? 'Контакт' : 'Contact',
      title: c.label,
      subtitle: c.display,
      haystack: [c.label, c.value, c.display].join(' ').toLowerCase(),
      action: () => {
        onClose()
        onJump('contacts')
      },
    }))

    return [...setupHits, ...projectHits, ...serviceHits, ...gameHits, ...contactHits]
  }, [lang, onClose, onSelectSetup, onSelectProject, onSelectService, onJump])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allHits.slice(0, 12)
    return allHits.filter((h) => h.haystack.includes(q))
  }, [allHits, query])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Site search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75"
          />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE_PREMIUM }}
            className="relative z-10 flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0c0c11] shadow-2xl"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5 focus-within:border-[var(--accent)]">
              <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'ru'
                    ? 'Поиск: Xeon, Ajazz, Envonix, PUBG, VPN'
                    : 'Search: Xeon, Ajazz, Envonix, PUBG, VPN'
                }
                aria-label={lang === 'ru' ? 'Поиск по сайту' : 'Search site'}
                className="flex-1 bg-transparent text-sm text-bone placeholder:text-subtle focus-visible:outline-none"
                autoComplete="off"
              />
              <button
                type="button"
                onClick={onClose}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] text-muted hover:text-bone"
                aria-label="Close"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-muted">
                  {lang === 'ru' ? 'Ничего не нашлось.' : 'No matches found.'}
                </div>
              ) : (
                <div className="space-y-0.5">
                  {filtered.map((hit) => (
                    <button
                      key={hit.id}
                      type="button"
                      onClick={hit.action}
                      className="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[9.5px] uppercase"
                            style={{
                              backgroundColor: 'rgba(var(--accent-rgb), 0.14)',
                              color: 'var(--accent)',
                            }}
                          >
                            {hit.kind}
                          </span>
                          <span className="truncate text-sm font-bold text-bone">
                            {hit.title}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
                          {hit.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-subtle transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 font-mono text-[10px] text-subtle">
              <span>
                {filtered.length} / {allHits.length}{' '}
                {lang === 'ru' ? 'элементов' : 'items'}
              </span>
              <span>ESC</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
