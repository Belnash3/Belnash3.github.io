import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CornerDownLeft, Terminal, X } from 'lucide-react'
import { GAMES, PROFILE, PROJECTS, SERVICES, SETUP_ITEMS } from '../data/profile'
import { UI } from '../data/i18n'
import type { AccentPresetId, Lang } from '../data/types'
import { ACCENT_PRESETS } from '../lib/theme'
import { EASE_PREMIUM } from '../lib/motion'

interface TerminalPaletteProps {
  open: boolean
  onClose: () => void
  lang: Lang
  onLangChange: (lang: Lang) => void
  onAccentChange: (id: AccentPresetId) => void
  onOpenAlice: () => void
  onJump: (id: string) => void
}

interface LogEntry {
  id: number
  cmd?: string
  lines: string[]
  tone?: 'normal' | 'accent' | 'error'
}

const QUICK_CHIPS = ['neofetch', 'whoami', 'setup', 'ai', 'projects', 'games', 'contacts', 'alice', 'rgb rainbow', 'cat']

const NEOFETCH = [
  '       /\\         be1lnash@arch-xeon',
  '      /  \\        ──────────────────────────',
  '     /\\   \\       OS: Arch Linux x86_64',
  '    /      \\      DE: KDE Plasma',
  '   /   ,,   \\     CPU: Xeon E5-2650 v4',
  '  /   |  |  -\\    GPU: Radeon RX 5500 XT 8GB',
  ' /_-""    ""-_\\   RAM: 32 GB DDR4',
  '                  Disk: 512 GB SSD',
  '                  Laptop: Omarchy (i5 4th gen)',
  '                  Nodes: J1900 + Orange Pi Zero 2 W',
  '                  AI: AGY · GPT · DSH · Astra · OC · ZCode',
]

export function TerminalPalette({
  open,
  onClose,
  lang,
  onLangChange,
  onAccentChange,
  onOpenAlice,
  onJump,
}: TerminalPaletteProps) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 0,
      lines: [UI.terminal.welcome[lang]],
      tone: 'accent',
    },
  ])
  const nextId = useRef(1)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [logs])

  const appendLog = (cmd: string, lines: string[], tone: LogEntry['tone'] = 'normal') => {
    setLogs((prev) => [...prev, { id: nextId.current++, cmd, lines, tone }])
  }

  const jumpTo = (sectionId: string) => {
    onClose()
    window.setTimeout(() => onJump(sectionId), 80)
  }

  const runCommand = (raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) return
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)])
    setHistoryIdx(-1)
    setInput('')

    const parts = trimmed.toLowerCase().split(/\s+/)
    const cmd = parts[0]
    const arg = parts[1]

    switch (cmd) {
      case 'help':
        appendLog(trimmed, [
          'Commands:',
          '  neofetch    — Arch + KDE + Xeon fetch',
          '  whoami      — short bio about Sasha',
          '  setup       — devices & peripherals summary',
          '  ai          — all 6 AI agents & URLs',
          '  projects    — R&D & projects list',
          '  services    — jump to order builder',
          '  games       — Rob Run / PUBG Mobile / MLBB',
          '  contacts    — Telegram, MAX, GitHub, Steam, Discord, Email',
          '  rgb <name>  — copper | cyan | emerald | violet | rose | bone | rainbow',
          '  lang <ru|en>',
          '  alice       — Alice Mini 3 FW Lab simulator',
          '  cat / meow  — cozy vibe check',
          '  clear | exit',
        ])
        break

      case 'neofetch':
      case 'fetch':
        appendLog(trimmed, NEOFETCH, 'accent')
        break

      case 'whoami':
        appendLog(trimmed, [
          `${PROFILE.handle} — ${PROFILE.name[lang]}, ${PROFILE.age} ${UI.hero.ageYears[lang]}`,
          `${PROFILE.location[lang]} (${PROFILE.coords})`,
          `"${PROFILE.tagline}"`,
          PROFILE.aboutLead[lang],
        ])
        break

      case 'setup':
        appendLog(trimmed, [
          ...SETUP_ITEMS.filter((i) => i.category === 'device').map(
            (i) => `  • ${i.name} — ${i.subtitle[lang]}`
          ),
          '',
          ...SETUP_ITEMS.filter((i) => i.category === 'peripheral').map((i) => `  • ${i.name}`),
        ])
        break

      case 'ai':
        appendLog(
          trimmed,
          SETUP_ITEMS.filter((i) => i.category === 'ai').map(
            (i) => `  • ${i.name} → ${i.url ?? ''}`
          ),
          'accent'
        )
        break

      case 'projects':
        appendLog(
          trimmed,
          PROJECTS.map((p) => `  • [${p.year}] ${p.title[lang]}`)
        )
        break

      case 'services':
        appendLog(trimmed, SERVICES.map((s) => `  • ${s.title[lang]}`), 'accent')
        jumpTo('services')
        break

      case 'games':
        appendLog(
          trimmed,
          GAMES.flatMap((g) => {
            const lines = [
              `  • ${g.title}: ${g.nickname ?? ''} ${g.gameId ?? g.profileUrl ?? ''}`.trim(),
            ]
            if (g.loadouts) {
              g.loadouts.forEach((l) => lines.push(`      ${l.label[lang]}: ${l.items.join(', ')}`))
            }
            return lines
          })
        )
        break

      case 'contacts':
        appendLog(trimmed, [
          `  • Telegram: @${PROFILE.telegramHandle} (${PROFILE.telegramUrl})`,
          `  • MAX:      ${PROFILE.maxUrl}`,
          `  • GitHub:   ${PROFILE.githubUrl}`,
          `  • Steam:    ${PROFILE.steamUrl}`,
          `  • Discord:  ${PROFILE.discordUsername} (${PROFILE.discordId})`,
          `  • Email:    ${PROFILE.email}`,
        ])
        break

      case 'rgb': {
        const match = ACCENT_PRESETS.find((p) => p.id === arg)
        if (!match) {
          appendLog(
            trimmed,
            [`Usage: rgb <${ACCENT_PRESETS.map((p) => p.id).join('|')}>`],
            'error'
          )
          return
        }
        onAccentChange(match.id)
        appendLog(trimmed, [`Accent → ${match.label[lang]}`], 'accent')
        break
      }

      case 'lang':
        if (arg === 'ru' || arg === 'en') {
          onLangChange(arg)
          appendLog(trimmed, [`Language → ${arg.toUpperCase()}`], 'accent')
        } else {
          appendLog(trimmed, ['Usage: lang <ru|en>'], 'error')
        }
        break

      case 'alice':
        appendLog(trimmed, ['Launching Alice Mini 3 Lab…'], 'accent')
        onClose()
        window.setTimeout(() => onOpenAlice(), 100)
        break

      case 'cat':
      case 'meow':
        appendLog(
          trimmed,
          [
            '  /\\_/\\  ',
            ' ( o.o )  purr... local services nominal.',
            '  > ^ <   Orange Pi: chill | Buds2 Pro: playing',
          ],
          'accent'
        )
        break

      case 'clear':
        setLogs([])
        break

      case 'exit':
      case 'quit':
        onClose()
        break

      default:
        appendLog(
          trimmed,
          [
            lang === 'ru'
              ? `Неизвестная команда: "${cmd}". Введи help.`
              : `Unknown command: "${cmd}". Type help.`,
          ],
          'error'
        )
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    runCommand(input)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const next = Math.min(historyIdx + 1, history.length - 1)
      setHistoryIdx(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx <= 0) {
        setHistoryIdx(-1)
        setInput('')
        return
      }
      const next = historyIdx - 1
      setHistoryIdx(next)
      setInput(history[next])
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive terminal"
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
            className="relative z-10 flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0c0c10] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 font-mono text-xs">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span className="text-bone">be1lnash@arch-xeon:~</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] text-muted hover:text-bone"
                aria-label="Close"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="max-h-[42vh] min-h-[210px] space-y-3 overflow-y-auto bg-[#08080b] p-4 font-mono text-xs leading-relaxed"
            >
              {logs.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  {entry.cmd && (
                    <div className="flex items-center gap-2 text-bone">
                      <span style={{ color: 'var(--accent)' }}>❯</span>
                      <span>{entry.cmd}</span>
                    </div>
                  )}
                  <pre
                    className={`whitespace-pre-wrap pl-4 font-mono text-[11.5px] ${
                      entry.tone === 'error'
                        ? 'text-red-400'
                        : entry.tone === 'accent'
                          ? 'text-bone'
                          : 'text-muted'
                    }`}
                  >
                    {entry.lines.join('\n')}
                  </pre>
                </div>
              ))}
            </div>

            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-[var(--border)] px-3 py-2">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => runCommand(chip)}
                  className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10px] text-muted transition-colors hover:border-[var(--accent)] hover:text-bone"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[var(--border)] bg-[#09090c] px-4 py-3 focus-within:border-[var(--accent)]"
            >
              <span className="font-mono text-sm" style={{ color: 'var(--accent)' }}>
                $
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={UI.terminal.placeholder[lang]}
                aria-label={lang === 'ru' ? 'Команда терминала' : 'Terminal command'}
                className="flex-1 bg-transparent font-mono text-xs text-bone placeholder:text-subtle focus-visible:outline-none"
                autoComplete="off"
                spellCheck={false}
              />
              <button
                type="submit"
                className="inline-flex h-7 items-center gap-1 rounded-lg px-2.5 font-mono text-[10px] font-bold text-[#08080a]"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <CornerDownLeft className="h-3 w-3" />
                Run
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] px-4 py-2 font-mono text-[10px] text-subtle">
              <span>{UI.terminal.quickNav[lang]}:</span>
              {(['main', 'setup', 'projects', 'games', 'services', 'contacts'] as const).map(
                (id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => jumpTo(id)}
                    className="rounded px-1.5 py-0.5 text-muted hover:bg-white/[0.05] hover:text-[var(--accent)]"
                  >
                    #{id}
                  </button>
                )
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
