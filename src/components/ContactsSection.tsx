import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Gamepad2,
  Github,
  Mail,
  MessageCircle,
  MessageSquare,
  Send,
} from 'lucide-react'
import { getContacts, PROFILE } from '../data/profile'
import { UI } from '../data/i18n'
import type { Lang } from '../data/types'

interface ContactsSectionProps {
  lang: Lang
  onCopy: (text: string, label: string) => void
  onOpenTerminal: () => void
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

function ContactIcon({ id }: { id: string }) {
  const src = CONTACT_LOGOS[id]
  if (src) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        width={24}
        height={24}
        decoding="async"
        className="h-6 w-6 object-contain"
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

export function ContactsSection({ lang, onCopy, onOpenTerminal }: ContactsSectionProps) {
  const contacts = getContacts()
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = (id: string, value: string, label: string) => {
    onCopy(value, label)
    setCopiedId(id)
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500)
  }

  return (
    <section id="contacts" className="px-4 pb-10 pt-12 sm:px-8 sm:pt-16">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-6 flex items-center gap-4">
          <span
            className="shrink-0 font-mono text-xs font-semibold tracking-[0.04em]"
            style={{ color: 'var(--accent)' }}
          >
            {lang === 'ru' ? 'Контакты' : 'Contacts'}
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
          <span className="hidden font-mono text-[11px] text-subtle sm:inline">
            contacts.tsx
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map((contact) => {
            const color = BRAND_COLORS[contact.id] ?? '#FF5A00'
            return (
              <div
                key={contact.id}
                className="wb-card flex flex-col justify-between gap-4 p-4"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${color}22`, color }}
                  >
                    <ContactIcon id={contact.id} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-bone">{contact.label}</p>
                    <p className="truncate font-mono text-[11px] text-muted">
                      {contact.display}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {contact.url && (
                    <a
                      href={contact.url}
                      target={contact.url.startsWith('mailto:') ? undefined : '_blank'}
                      rel={contact.url.startsWith('mailto:') ? undefined : 'noreferrer'}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs font-semibold transition-colors ${
                        contact.primary
                          ? 'text-[#08080a]'
                          : 'border border-[var(--border-strong)] bg-[#0b0b10] text-bone hover:border-[var(--accent)]'
                      }`}
                      style={contact.primary ? { backgroundColor: 'var(--accent)' } : undefined}
                    >
                      <span>{UI.contacts.open[lang]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {contact.copyValue && (
                    <button
                      type="button"
                      onClick={() => handleCopy(contact.id, contact.copyValue!, contact.label)}
                      title={lang === 'ru' ? `Скопировать ${contact.label}` : `Copy ${contact.label}`}
                      aria-label={lang === 'ru' ? `Скопировать ${contact.label}` : `Copy ${contact.label}`}
                      className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[#0b0b10] px-3 py-2 font-mono text-xs text-muted hover:text-bone"
                    >
                      {copiedId === contact.id ? (
                        <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* konata.pro EOF marker + footer */}
        <footer className="mt-14 flex flex-col items-center gap-3 border-t border-[var(--border)] pt-8 text-center font-mono text-[11px] text-subtle">
          <span
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1 text-[10px] tracking-[0.25em]"
            style={{ color: 'var(--accent)' }}
          >
            EOF
          </span>
          <p>
            {PROFILE.handle} · {PROFILE.name[lang]} · 2026 · {PROFILE.location[lang]}
          </p>
          <button
            type="button"
            onClick={onOpenTerminal}
            className="text-muted underline decoration-dotted underline-offset-4 hover:text-[var(--accent)]"
          >
            {UI.footer.easterHint[lang]}
          </button>
        </footer>
      </div>
    </section>
  )
}
