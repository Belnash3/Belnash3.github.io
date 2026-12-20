import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw, Speaker, X } from 'lucide-react'
import { UI } from '../data/i18n'
import type { Lang } from '../data/types'
import { EASE_PREMIUM } from '../lib/motion'

interface AliceLabModalProps {
  open: boolean
  lang: Lang
  onClose: () => void
}

const BOOT_LINES = [
  { delay: 120, text: '[0.000] station-mini3-lab :: initializing virtual console...' },
  { delay: 420, text: '[0.142] probing local overlay [SIMULATION MODE] -> OK' },
  { delay: 780, text: '[0.318] audio pipeline check: PCM 16kHz mono -> READY' },
  { delay: 1120, text: '[0.504] linking Orange Pi Zero 2 W bridge -> LINK UP (mock)' },
  { delay: 1480, text: '[0.711] OpenRGB sACN sync ring -> COPPER #FF5A00' },
  { delay: 1840, text: '[0.930] AI voice hook: sandbox ready' },
  { delay: 2200, text: '[1.024] STATUS: CUSTOM LAB READY — Say hi to Be1lnash!' },
]

export function AliceLabModal({ open, lang, onClose }: AliceLabModalProps) {
  const [visibleCount, setVisibleCount] = useState(0)
  const [runKey, setRunKey] = useState(0)

  useEffect(() => {
    if (!open) {
      setVisibleCount(0)
      return
    }
    const timers: number[] = []
    BOOT_LINES.forEach((step, idx) => {
      const id = window.setTimeout(() => setVisibleCount(idx + 1), step.delay)
      timers.push(id)
    })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      window.removeEventListener('keydown', onKey)
    }
  }, [open, runKey, onClose])

  const progress = Math.round((visibleCount / BOOT_LINES.length) * 100)

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Alice Mini 3 Lab"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: EASE_PREMIUM }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0e0e13] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'rgba(var(--accent-rgb), 0.14)',
                    color: 'var(--accent)',
                  }}
                >
                  <Speaker className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-bone">{UI.alice.title[lang]}</h3>
                  <p className="text-[11px] text-muted">{UI.alice.subtitle[lang]}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border)] text-muted hover:text-bone"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between bg-[#0a0a0e] px-5 py-3 font-mono text-xs">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                <span className="text-bone">
                  {progress === 100 ? 'READY' : 'FLASHING (SIM)'}
                </span>
              </div>
              <span className="tabular-nums" style={{ color: 'var(--accent)' }}>
                {progress}%
              </span>
            </div>

            <div className="h-[2px] w-full bg-[var(--border)]">
              <motion.div
                className="h-full"
                style={{ backgroundColor: 'var(--accent)' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25, ease: EASE_PREMIUM }}
              />
            </div>

            <div className="min-h-[210px] space-y-2 bg-[#08080b] p-5 font-mono text-[11.5px] leading-relaxed">
              {BOOT_LINES.slice(0, visibleCount).map((step, i) => (
                <motion.div
                  key={`${runKey}-${i}`}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.18 }}
                  className={i === BOOT_LINES.length - 1 ? 'font-semibold' : 'text-muted'}
                  style={
                    i === BOOT_LINES.length - 1
                      ? { color: 'var(--accent)' }
                      : undefined
                  }
                >
                  {step.text}
                </motion.div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] px-5 py-3.5">
              <button
                type="button"
                onClick={() => {
                  setVisibleCount(0)
                  setRunKey((k) => k + 1)
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs text-bone hover:border-[var(--accent)]"
              >
                <RotateCcw className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                {UI.alice.runAgain[lang]}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl px-4 py-2 font-mono text-xs font-bold text-[#08080a]"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                {UI.alice.close[lang]}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
