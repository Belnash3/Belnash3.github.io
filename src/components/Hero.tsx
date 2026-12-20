import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Gamepad2,
  Github,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Send,
  Terminal,
} from 'lucide-react'
import { getContacts, PROFILE } from '../data/profile'
import { UI } from '../data/i18n'
import type { Lang } from '../data/types'
import { EASE_PREMIUM } from '../lib/motion'

interface HeroProps {
  lang: Lang
  onOpenTerminal: () => void
  onJump: (id: string) => void
  onEasterEgg: () => void
}

const BRAND_COLORS: Record<string, string> = {
  telegram: '#29A9EB',
  max: '#9B7CFF',
  github: '#F2EFE9',
  steam: '#66C0F4',
  discord: '#5865F2',
  email: '#FF5A00',
}

const CONTACT_LOGOS: Record<string, string> = {
  telegram: './logos/telegram.svg',
  max: './logos/max.svg',
  github: './logos/github.svg',
  steam: './logos/steam.svg',
  discord: './logos/discord.svg',
  email: './logos/gmail.svg',
}

function BrandIcon({ id }: { id: string }) {
  const src = CONTACT_LOGOS[id]
  if (src) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        width={20}
        height={20}
        decoding="async"
        className="h-5 w-5 object-contain"
      />
    )
  }
  switch (id) {
    case 'telegram':
      return <Send className="h-4 w-4" />
    case 'max':
      return <MessageCircle className="h-4 w-4" />
    case 'github':
      return <Github className="h-4 w-4" />
    case 'steam':
      return <Gamepad2 className="h-4 w-4" />
    case 'discord':
      return <MessageSquare className="h-4 w-4" />
    case 'email':
      return <Mail className="h-4 w-4" />
    default:
      return <ArrowUpRight className="h-4 w-4" />
  }
}

function useMoscowClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('ru-RU', {
            timeZone: PROFILE.timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }).format(new Date())
        )
      } catch {
        setTime(new Date().toTimeString().slice(0, 8))
      }
    }
    update()
    const id = window.setInterval(update, 1000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export function Hero({ lang, onOpenTerminal, onJump, onEasterEgg }: HeroProps) {
  const clock = useMoscowClock()
  const contacts = getContacts()
  const [tapCount, setTapCount] = useState(0)
  const tapReset = useRef<number | null>(null)

  const handleTitleClick = () => {
    const next = tapCount + 1
    if (tapReset.current) window.clearTimeout(tapReset.current)
    if (next >= 5) {
      setTapCount(0)
      onEasterEgg()
      return
    }
    setTapCount(next)
    tapReset.current = window.setTimeout(() => setTapCount(0), 2000)
  }

  return (
    <section id="main" className="border-b border-[var(--border)] px-4 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1160px]">
        {/* Centered clean intro — NO avatar, NO floating badges */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: EASE_PREMIUM }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11px] text-soft"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
              aria-hidden="true"
            />
            <span>{PROFILE.status[lang]}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.04, ease: EASE_PREMIUM }}
            onClick={handleTitleClick}
            className="cursor-pointer select-none font-mono text-5xl font-bold tracking-tight text-bone sm:text-6xl"
          >
            {PROFILE.handle}
            <span
              className="wb-caret ml-1 inline-block h-[0.82em] w-[0.14em] rounded-[2px] align-baseline"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: EASE_PREMIUM }}
            className="mt-3 font-mono text-xs tracking-[0.08em]"
            style={{ color: 'var(--accent)' }}
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15, ease: EASE_PREMIUM }}
            className="mt-5 text-[15px] leading-relaxed text-soft sm:text-base"
          >
            {PROFILE.heroIntro[lang]}
          </motion.p>

          {/* Compact meta strip */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              {PROFILE.name[lang]}, {PROFILE.age} {UI.hero.ageYears[lang]} · {PROFILE.location[lang]}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              <span className="tabular-nums text-bone">{clock || '--:--:--'}</span>{' '}
              {UI.hero.timeLabel[lang]}
            </span>
          </div>

          {/* Primary buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: EASE_PREMIUM }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-[#08080a] transition-transform hover:translate-y-[-1px] active:translate-y-0"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Terminal className="h-4 w-4" />
              <span>{UI.hero.terminalBtn[lang]}</span>
            </button>
            <button
              type="button"
              onClick={() => onJump('services')}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-bone transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
            >
              <span>{UI.hero.orderBtn[lang]}</span>
              <ArrowRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            </button>
          </motion.div>
        </div>

        {/* konata.pro-style compact contact link tiles */}
        <div className="mt-12 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {contacts.map((contact) => {
            const color = BRAND_COLORS[contact.id] ?? '#FF5A00'
            return (
              <a
                key={contact.id}
                href={contact.url}
                target={contact.url?.startsWith('mailto:') ? undefined : '_blank'}
                rel={contact.url?.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="wb-card group flex items-center gap-3 p-3"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors"
                  style={{
                    backgroundColor: `${color}1f`,
                    color,
                  }}
                >
                  <BrandIcon id={contact.id} />
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-xs font-bold text-bone">
                    {contact.label}
                  </span>
                  <span className="block truncate font-mono text-[10px] text-muted">
                    {contact.id === 'telegram'
                      ? '@go_minetik'
                      : contact.id === 'discord'
                        ? 'be1lnash'
                        : contact.id === 'max'
                          ? 'max.ru'
                          : contact.id === 'email'
                            ? 'gmail.com'
                            : contact.value}
                  </span>
                </div>
              </a>
            )
          })}
        </div>
      </div>

      {/* Subtle marquee band like konata.pro */}
      <div
        aria-hidden="true"
        className="mx-auto mt-12 max-w-[1160px] overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] py-2"
      >
        <div className="wb-marquee-track font-mono text-[11px] tracking-[0.06em] text-muted">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="mx-6 flex items-center gap-6">
              <span style={{ color: 'var(--accent)' }}>·</span>
              <span>Be1lnash</span>
              <span style={{ color: 'var(--accent)' }}>·</span>
              <span>Code. Flash. Print. Repeat.</span>
              <span style={{ color: 'var(--accent)' }}>·</span>
              <span>Arch Linux + KDE Plasma</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
