import { lazy, Suspense, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Sparkles, Terminal, X } from 'lucide-react'
import { UI } from '../data/i18n'
import type { Lang, ProjectItem, SetupItem } from '../data/types'
import { EASE_PREMIUM } from '../lib/motion'
import { SetupIcon } from './Icons'

const OppoPhone3D = lazy(() =>
  import('./OppoPhone3D').then((m) => ({ default: m.OppoPhone3D }))
)

interface DetailModalProps {
  lang: Lang
  setupItem: SetupItem | null
  projectItem: ProjectItem | null
  onClose: () => void
  onOpenAlice: () => void
  onToggleRainbow: () => void
}

export function DetailModal({
  lang,
  setupItem,
  projectItem,
  onClose,
  onOpenAlice,
  onToggleRainbow,
}: DetailModalProps) {
  const open = Boolean(setupItem || projectItem)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={setupItem ? setupItem.name : projectItem?.title[lang]}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: EASE_PREMIUM }}
            className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[#0e0e13] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-muted transition-colors hover:border-[var(--accent)] hover:text-bone"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            {setupItem && (
              <div>
                {/* Full Blender 3D viewer for Oppo K13 Turbo Pro, or studio cutout for every other device */}
                {setupItem.easterEgg === 'phone3d' ? (
                  <div className="mb-5 pt-2">
                    <Suspense
                      fallback={
                        <div className="flex h-[490px] w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[#07070a] font-mono text-xs text-muted">
                          {lang === 'ru' ? 'Загружаю 3D-модель…' : 'Loading 3D model…'}
                        </div>
                      }
                    >
                      <OppoPhone3D lang={lang} size="large" />
                    </Suspense>
                  </div>
                ) : setupItem.image && setupItem.category !== 'ai' ? (
                  <div className="mb-5 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[#09090d] p-4">
                    <img
                      src={setupItem.image}
                      alt={setupItem.name}
                      decoding="async"
                      className={
                        setupItem.id === 'alice'
                          ? 'h-full w-auto rounded-xl object-cover'
                          : 'max-h-full max-w-full object-contain'
                      }
                    />
                  </div>
                ) : null}

                <div className="mb-4 flex items-center gap-3.5 pr-10">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border ${
                      setupItem.category === 'ai' && (setupItem.id === 'chatgpt' || setupItem.id === 'astra' || setupItem.id === 'zcode' || setupItem.id === 'opencode')
                        ? 'p-0'
                        : 'p-2'
                    }`}
                    style={{
                      backgroundColor:
                        setupItem.id === 'chatgpt'
                          ? '#74aa9c'
                          : setupItem.brandColor
                            ? `${setupItem.brandColor}1a`
                            : 'rgba(var(--accent-rgb), 0.14)',
                      borderColor: setupItem.brandColor
                        ? `${setupItem.brandColor}44`
                        : 'var(--border)',
                      color: setupItem.brandColor ?? 'var(--accent)',
                    }}
                  >
                    {setupItem.category === 'ai' && setupItem.image ? (
                      <img
                        src={setupItem.image}
                        alt={setupItem.name}
                        className="h-full w-full rounded-lg object-contain"
                      />
                    ) : (
                      <SetupIcon name={setupItem.icon} className="h-5 w-5" />
                    )}
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {setupItem.badge[lang]}
                    </span>
                    <h3 className="text-lg font-extrabold text-bone">{setupItem.name}</h3>
                    <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                      {setupItem.subtitle[lang]}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-soft">{setupItem.details[lang]}</p>

                <div className="mt-5 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[#09090d]">
                  {setupItem.specs.map((spec) => (
                    <div
                      key={spec.label.en}
                      className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs"
                    >
                      <span className="font-mono text-muted">{spec.label[lang]}</span>
                      <span className="text-right font-mono text-bone">{spec.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {setupItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] text-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {setupItem.url && (
                    <a
                      href={setupItem.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-[#08080a]"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      <span>{UI.setup.openSite[lang]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {setupItem.easterEgg === 'alice' && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose()
                        onOpenAlice()
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-bone hover:border-[var(--accent)]"
                    >
                      <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      {UI.setup.openAlice[lang]}
                    </button>
                  )}
                  {setupItem.easterEgg === 'rgb' && (
                    <button
                      type="button"
                      onClick={onToggleRainbow}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-bone hover:border-[var(--accent)]"
                    >
                      <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      {UI.setup.toggleRgb[lang]}
                    </button>
                  )}
                </div>
              </div>
            )}

            {projectItem && (
              <div>
                <div className="mb-4 pr-10">
                  <div className="mb-2 flex items-center gap-2">
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[10px]"
                      style={{
                        borderColor: 'rgba(var(--accent-rgb), 0.45)',
                        backgroundColor: 'rgba(var(--accent-rgb), 0.12)',
                        color: 'var(--accent)',
                      }}
                    >
                      {projectItem.status[lang]}
                    </span>
                    <span className="font-mono text-[11px] text-subtle">{projectItem.year}</span>
                  </div>
                  <h3 className="text-xl font-extrabold leading-snug text-bone">
                    {projectItem.title[lang]}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-soft">{projectItem.description[lang]}</p>

                <div
                  className="mt-5 rounded-xl border border-[var(--border)] bg-[#09090d] p-4"
                  style={{ borderLeft: '3px solid var(--accent)' }}
                >
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                    {UI.projects.highlightsTitle[lang]}
                  </p>
                  <ul className="space-y-1.5 text-xs text-soft">
                    {projectItem.highlights[lang].map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {projectItem.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {projectItem.easterEgg === 'alice' && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose()
                        onOpenAlice()
                      }}
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-[#08080a]"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      <Terminal className="h-3.5 w-3.5" />
                      {UI.setup.openAlice[lang]}
                    </button>
                  )}
                  {projectItem.link && (
                    <a
                      href={projectItem.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-bone hover:border-[var(--accent)]"
                    >
                      <span>{projectItem.linkLabel?.[lang] ?? UI.setup.openSite[lang]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    </a>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
