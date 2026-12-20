import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import type { AccentPresetId, Lang, ProjectItem, SetupItem } from './data/types'
import { ACCENT_PRESETS, applyAccentVariables, RAINBOW_STOPS } from './lib/theme'
import { EASE_PREMIUM } from './lib/motion'
import { ActivityBar, Minimap, TopTabBar, WORKBENCH_TABS } from './components/WorkbenchChrome'
import { Hero } from './components/Hero'
import { SetupSection } from './components/SetupSection'
import { ProjectsSection } from './components/ProjectsSection'
import { GamesSection } from './components/GamesSection'
import { ServicesSection } from './components/ServicesSection'
import { ContactsSection } from './components/ContactsSection'
import { DetailModal } from './components/DetailModal'
import { TerminalPalette } from './components/TerminalPalette'
import { SearchModal } from './components/SearchModal'
import { AliceLabModal } from './components/AliceLabModal'

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('b1-lang') : null
    return saved === 'en' ? 'en' : 'ru'
  })

  const [accentId, setAccentId] = useState<AccentPresetId>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('b1-accent') : null
    return ACCENT_PRESETS.some((p) => p.id === saved) ? (saved as AccentPresetId) : 'copper'
  })

  const [activeSection, setActiveSection] = useState<string>('main')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [viewportRatio, setViewportRatio] = useState(0.25)

  const [selectedServices, setSelectedServices] = useState<string[]>(['tg-bots'])
  const [searchOpen, setSearchOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [aliceOpen, setAliceOpen] = useState(false)
  const [selectedSetup, setSelectedSetup] = useState<SetupItem | null>(null)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const scrollPaneRef = useRef<HTMLDivElement>(null)
  const toastTimer = useRef<number | null>(null)
  const scrollRafRef = useRef<number | null>(null)
  const konamiBuffer = useRef<string[]>([])

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2400)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem('b1-lang', lang)
  }, [lang])

  useEffect(() => {
    window.localStorage.setItem('b1-accent', accentId)
    if (accentId !== 'rainbow') {
      const preset = ACCENT_PRESETS.find((p) => p.id === accentId) ?? ACCENT_PRESETS[0]
      applyAccentVariables(preset.hex, preset.rgb)
      return
    }
    let idx = 0
    applyAccentVariables(RAINBOW_STOPS[0].hex, RAINBOW_STOPS[0].rgb)
    const id = window.setInterval(() => {
      idx = (idx + 1) % RAINBOW_STOPS.length
      applyAccentVariables(RAINBOW_STOPS[idx].hex, RAINBOW_STOPS[idx].rgb)
    }, 1800)
    return () => window.clearInterval(id)
  }, [accentId])

  // Workbench scroll-spy + minimap sync (rAF-throttled for smooth 60/120fps scrolling)
  const updateScrollSpy = useCallback(() => {
    const pane = scrollPaneRef.current
    if (!pane) return
    const scrollTop = pane.scrollTop
    const clientHeight = pane.clientHeight
    const scrollHeight = pane.scrollHeight
    const maxScroll = Math.max(1, scrollHeight - clientHeight)
    const probeY = scrollTop + Math.min(200, clientHeight * 0.35)

    let current = WORKBENCH_TABS[0].id
    for (const tab of WORKBENCH_TABS) {
      const el = document.getElementById(tab.id)
      if (el && el.offsetTop <= probeY) {
        current = tab.id
      }
    }

    setScrollProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)))
    setViewportRatio(clientHeight / Math.max(1, scrollHeight))
    setActiveSection(current)
  }, [])

  const scheduleScrollSpy = useCallback(() => {
    if (scrollRafRef.current !== null) return
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null
      updateScrollSpy()
    })
  }, [updateScrollSpy])

  useEffect(() => {
    updateScrollSpy()
    window.addEventListener('resize', scheduleScrollSpy, { passive: true })
    return () => {
      window.removeEventListener('resize', scheduleScrollSpy)
      if (scrollRafRef.current !== null) window.cancelAnimationFrame(scrollRafRef.current)
    }
  }, [updateScrollSpy, scheduleScrollSpy])

  const jumpToSection = useCallback((id: string) => {
    const pane = scrollPaneRef.current
    const el = document.getElementById(id)
    if (pane && el) {
      pane.scrollTo({ top: Math.max(0, el.offsetTop), behavior: 'smooth' })
      setActiveSection(id)
    }
  }, [])

  const scrubToRatio = useCallback((ratio: number) => {
    const pane = scrollPaneRef.current
    if (!pane) return
    const maxScroll = Math.max(0, pane.scrollHeight - pane.clientHeight)
    pane.scrollTo({ top: ratio * maxScroll, behavior: 'smooth' })
  }, [])

  // Keyboard shortcuts: Ctrl+K + Konami code
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setTerminalOpen((v) => !v)
        return
      }
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      konamiBuffer.current = [...konamiBuffer.current, key].slice(-KONAMI_SEQUENCE.length)
      const matched = KONAMI_SEQUENCE.every((k, i) => konamiBuffer.current[i] === k)
      if (matched) {
        konamiBuffer.current = []
        setAccentId('rainbow')
        showToast('SUDO OVERDRIVE — AJ820 DIY RGB')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showToast])

  const handleCopy = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      showToast(lang === 'ru' ? `Скопировано: ${label}` : `Copied: ${label}`)
    },
    [lang, showToast]
  )

  const handleToggleRainbow = useCallback(() => {
    setAccentId((prev) => {
      const next = prev === 'rainbow' ? 'copper' : 'rainbow'
      showToast(
        next === 'rainbow'
          ? 'AJ820 DIY RGB: ON'
          : lang === 'ru'
            ? 'Акцент: медь #FF5A00'
            : 'Accent: Copper #FF5A00'
      )
      return next
    })
  }, [lang, showToast])

  const handleToggleService = useCallback((id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }, [])

  const handleSelectServiceFromProjects = useCallback(
    (id: string) => {
      setSelectedServices((prev) => (prev.includes(id) ? prev : [...prev, id]))
      jumpToSection('services')
      showToast(
        lang === 'ru'
          ? 'Добавлено в конструктор заявки'
          : 'Added to Telegram brief builder'
      )
    },
    [jumpToSection, lang, showToast]
  )

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-14 focus:top-2 focus:z-[70] focus:rounded-lg focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#08080a]"
      >
        {lang === 'ru' ? 'Перейти к основному контенту' : 'Skip to main content'}
      </a>

      {/* Full-viewport IDE Workbench Shell (inspired by konata.pro) */}
      <div className="grid h-[100dvh] w-screen grid-cols-[48px_minmax(0,1fr)] overflow-hidden bg-[var(--bg)] text-bone">
        <ActivityBar
          lang={lang}
          onLangChange={setLang}
          accentId={accentId}
          onAccentChange={setAccentId}
          activeSection={activeSection}
          onJump={jumpToSection}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <div className="flex min-w-0 flex-col overflow-hidden">
          <TopTabBar
            activeSection={activeSection}
            onJump={jumpToSection}
            onOpenTerminal={() => setTerminalOpen(true)}
            lang={lang}
          />

          <div className="flex min-h-0 flex-1 overflow-hidden">
            {/* Scrollable editor canvas */}
            <main
              id="main-content"
              tabIndex={-1}
              ref={scrollPaneRef}
              onScroll={scheduleScrollSpy}
              className="relative flex-1 overflow-y-auto overflow-x-hidden scroll-smooth bg-[var(--bg)] focus:outline-none"
            >
              <Hero
                lang={lang}
                onOpenTerminal={() => setTerminalOpen(true)}
                onJump={jumpToSection}
                onEasterEgg={() => {
                  setAliceOpen(true)
                  showToast('Alice Mini 3 Lab')
                }}
              />
              <SetupSection
                lang={lang}
                onSelectItem={(item) => {
                  setSelectedProject(null)
                  setSelectedSetup(item)
                }}
                onOpenAlice={() => setAliceOpen(true)}
                onToggleRainbow={handleToggleRainbow}
              />
              <ProjectsSection
                lang={lang}
                onSelectProject={(project) => {
                  setSelectedSetup(null)
                  setSelectedProject(project)
                }}
                onSelectServiceOrder={handleSelectServiceFromProjects}
                onOpenAlice={() => setAliceOpen(true)}
              />
              <GamesSection lang={lang} onCopy={handleCopy} />
              <ServicesSection
                lang={lang}
                selectedIds={selectedServices}
                onToggleService={handleToggleService}
                onResetServices={() => setSelectedServices([])}
                onCopy={handleCopy}
              />
              <ContactsSection
                lang={lang}
                onCopy={handleCopy}
                onOpenTerminal={() => setTerminalOpen(true)}
              />
            </main>

            <Minimap
              scrollProgress={scrollProgress}
              viewportRatio={viewportRatio}
              activeSection={activeSection}
              onJump={jumpToSection}
              onScrub={scrubToRatio}
            />
          </div>
        </div>

        <DetailModal
          lang={lang}
          setupItem={selectedSetup}
          projectItem={selectedProject}
          onClose={() => {
            setSelectedSetup(null)
            setSelectedProject(null)
          }}
          onOpenAlice={() => setAliceOpen(true)}
          onToggleRainbow={handleToggleRainbow}
        />

        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          lang={lang}
          onSelectSetup={(item) => {
            setSelectedProject(null)
            setSelectedSetup(item)
          }}
          onSelectProject={(project) => {
            setSelectedSetup(null)
            setSelectedProject(project)
          }}
          onSelectService={handleSelectServiceFromProjects}
          onJump={jumpToSection}
        />

        <TerminalPalette
          open={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          lang={lang}
          onLangChange={setLang}
          onAccentChange={setAccentId}
          onOpenAlice={() => setAliceOpen(true)}
          onJump={jumpToSection}
        />

        <AliceLabModal open={aliceOpen} lang={lang} onClose={() => setAliceOpen(false)} />

        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_PREMIUM }}
              className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-xl border border-[var(--accent)] bg-[#101016] px-4 py-2.5 font-mono text-xs text-bone shadow-2xl"
            >
              {toast.includes('OVERDRIVE') || toast.includes('RGB') || toast.includes('Lab') ? (
                <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              ) : (
                <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              )}
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
