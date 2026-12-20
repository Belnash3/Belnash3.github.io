import { useMemo, useState } from 'react'
import { Check, Copy, RotateCcw, Send } from 'lucide-react'
import { PROFILE, SERVICES } from '../data/profile'
import { UI } from '../data/i18n'
import type { Lang } from '../data/types'
import { ServiceIcon } from './Icons'

interface ServicesSectionProps {
  lang: Lang
  selectedIds: string[]
  onToggleService: (id: string) => void
  onResetServices: () => void
  onCopy: (text: string, label: string) => void
}

export function ServicesSection({
  lang,
  selectedIds,
  onToggleService,
  onResetServices,
  onCopy,
}: ServicesSectionProps) {
  const [urgencyId, setUrgencyId] = useState<string>('normal')
  const [budgetId, setBudgetId] = useState<string>('negotiable')
  const [device, setDevice] = useState('')
  const [note, setNote] = useState('')
  const [copied, setCopied] = useState(false)

  const urgency =
    UI.services.urgencies.find((u) => u.id === urgencyId) ?? UI.services.urgencies[1]
  const budget =
    UI.services.budgets.find((b) => b.id === budgetId) ?? UI.services.budgets[0]

  const message = useMemo(() => {
    const picked = SERVICES.filter((s) => selectedIds.includes(s.id)).map(
      (s) => `• ${s.title[lang]}`
    )
    const lines: string[] = []
    if (lang === 'ru') {
      lines.push('Привет, Саша! Пришёл с сайта Be1lnash.')
      lines.push('')
      if (picked.length > 0) {
        lines.push('Нужно сделать:')
        lines.push(...picked)
      } else {
        lines.push('Задача: (укажу ниже)')
      }
      lines.push('')
      lines.push(`Срочность: ${urgency.ru}`)
      lines.push(`Бюджет: ${budget.ru}`)
      if (device.trim()) lines.push(`Устройство / ОС: ${device.trim()}`)
      if (note.trim()) {
        lines.push('')
        lines.push(`Детали: ${note.trim()}`)
      }
    } else {
      lines.push('Hey Sasha! Reaching out from your Be1lnash site.')
      lines.push('')
      if (picked.length > 0) {
        lines.push('Services:')
        lines.push(...picked)
      } else {
        lines.push('Task: (details below)')
      }
      lines.push('')
      lines.push(`Urgency: ${urgency.en}`)
      lines.push(`Budget: ${budget.en}`)
      if (device.trim()) lines.push(`Device / OS: ${device.trim()}`)
      if (note.trim()) {
        lines.push('')
        lines.push(`Details: ${note.trim()}`)
      }
    }
    return lines.join('\n')
  }, [selectedIds, urgency, budget, device, note, lang])

  const telegramHref = `${PROFILE.telegramUrl}?text=${encodeURIComponent(message)}`

  const handleCopy = () => {
    onCopy(message, lang === 'ru' ? 'Заявка для Telegram' : 'Telegram brief')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="services" className="border-b border-[var(--border)] px-4 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-6 flex items-center gap-4">
          <span
            className="shrink-0 font-mono text-xs font-semibold tracking-[0.04em]"
            style={{ color: 'var(--accent)' }}
          >
            {lang === 'ru' ? 'Услуги и заказ' : 'Services & Order'}
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
          <span className="hidden font-mono text-[11px] text-subtle sm:inline">
            services.tsx
          </span>
        </div>

        <div className="wb-container p-4 sm:p-6">
          <div className="grid items-start gap-5 lg:grid-cols-12">
            {/* Left service cards */}
            <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7">
              {SERVICES.map((service, idx) => {
                const active = selectedIds.includes(service.id)
                const isLastOdd = idx === SERVICES.length - 1 && SERVICES.length % 2 === 1
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggleService(service.id)}
                    className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-colors ${
                      isLastOdd ? 'sm:col-span-2' : ''
                    } ${
                      active
                        ? 'bg-[var(--surface-hover)]'
                        : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]'
                    }`}
                    style={
                      active
                        ? { borderColor: 'var(--accent)' }
                        : undefined
                    }
                  >
                    <div className="mb-2.5 flex w-full items-center justify-between gap-2">
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: active
                            ? 'rgba(var(--accent-rgb), 0.18)'
                            : 'rgba(255,255,255,0.04)',
                          color: active ? 'var(--accent)' : 'var(--muted)',
                        }}
                      >
                        <ServiceIcon name={service.icon} className="h-4 w-4" />
                      </span>
                      <span
                        className="flex h-5 w-5 items-center justify-center rounded-md border"
                        style={{
                          borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                          backgroundColor: active ? 'var(--accent)' : 'transparent',
                          color: '#08080a',
                        }}
                      >
                        {active && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                    </div>
                    <h3 className="text-[13.5px] font-bold text-bone">{service.title[lang]}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {service.description[lang]}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Right Brief Builder */}
            <div className="wb-subcontainer p-5 lg:sticky lg:top-6 lg:col-span-5">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-bone">
                    {UI.services.builderTitle[lang]}
                  </h3>
                  <p className="font-mono text-[11px] text-muted" aria-live="polite">
                    {UI.services.selectedCount[lang]}:{' '}
                    <span className="tabular-nums" style={{ color: 'var(--accent)' }}>
                      {selectedIds.length}
                    </span>
                  </p>
                </div>
                {(selectedIds.length > 0 || note || device) && (
                  <button
                    type="button"
                    onClick={() => {
                      onResetServices()
                      setDevice('')
                      setNote('')
                      setUrgencyId('normal')
                      setBudgetId('negotiable')
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-[10px] text-muted hover:text-bone"
                  >
                    <RotateCcw className="h-3 w-3" />
                    {UI.services.clearAll[lang]}
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {/* Urgency */}
                <div>
                  <span className="mb-1.5 block font-mono text-[11px] text-muted">
                    {UI.services.urgencyLabel[lang]}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {UI.services.urgencies.map((opt) => {
                      const active = opt.id === urgencyId
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setUrgencyId(opt.id)}
                          className={`rounded-xl border px-2 py-2 text-[11px] font-semibold transition-colors ${
                            active
                              ? 'text-[#08080a]'
                              : 'border-[var(--border)] bg-[var(--surface)] text-muted hover:text-bone'
                          }`}
                          style={
                            active
                              ? {
                                  backgroundColor: 'var(--accent)',
                                  borderColor: 'var(--accent)',
                                }
                              : undefined
                          }
                        >
                          {opt[lang]}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <span className="mb-1.5 block font-mono text-[11px] text-muted">
                    {UI.services.budgetLabel[lang]}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {UI.services.budgets.map((opt) => {
                      const active = opt.id === budgetId
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setBudgetId(opt.id)}
                          className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                            active
                              ? 'text-[#08080a]'
                              : 'border-[var(--border)] bg-[var(--surface)] text-muted hover:text-bone'
                          }`}
                          style={
                            active
                              ? {
                                  backgroundColor: 'var(--accent)',
                                  borderColor: 'var(--accent)',
                                }
                              : undefined
                          }
                        >
                          {opt[lang]}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Device */}
                <div>
                  <label
                    htmlFor="wb-device"
                    className="mb-1.5 block font-mono text-[11px] text-muted"
                  >
                    {UI.services.deviceLabel[lang]}
                  </label>
                  <input
                    id="wb-device"
                    type="text"
                    value={device}
                    onChange={(e) => setDevice(e.target.value)}
                    placeholder={UI.services.devicePlaceholder[lang]}
                    className="w-full rounded-xl border border-[var(--border)] bg-[#09090c] px-3 py-2 text-xs text-bone placeholder:text-subtle focus:border-[var(--accent)]"
                  />
                </div>

                {/* Note */}
                <div>
                  <label
                    htmlFor="wb-note"
                    className="mb-1.5 block font-mono text-[11px] text-muted"
                  >
                    {UI.services.noteLabel[lang]}
                  </label>
                  <textarea
                    id="wb-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={UI.services.notePlaceholder[lang]}
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-[#09090c] px-3 py-2 text-xs leading-relaxed text-bone placeholder:text-subtle focus:border-[var(--accent)]"
                  />
                </div>

                {/* Preview */}
                <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[var(--border)] bg-[#09090c] p-3 font-mono text-[11px] leading-relaxed text-soft">
                  {message}
                </pre>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-[#08080a]"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{UI.services.sendTg[lang]}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-bone hover:border-[var(--accent)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                        <span>OK</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-subtle" />
                        <span>{UI.contacts.copy[lang]}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
