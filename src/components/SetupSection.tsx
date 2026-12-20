import { lazy, Suspense } from 'react'
import { ArrowUpRight, Sparkles, Terminal } from 'lucide-react'
import { SETUP_ITEMS, STACK_GROUPS } from '../data/profile'
import type { Lang, SetupItem } from '../data/types'
import { SetupIcon } from './Icons'

const OppoPhone3D = lazy(() =>
  import('./OppoPhone3D').then((m) => ({ default: m.OppoPhone3D }))
)

interface SetupSectionProps {
  lang: Lang
  onSelectItem: (item: SetupItem) => void
  onOpenAlice: () => void
  onToggleRainbow: () => void
}

/**
 * Mirrors Sasha's Excalidraw wireframe:
 * Outer rounded container: "Устройства, девайсы и сетап"
 *   1. Sub-container: "Устройства" (transparent product cutouts + interactive Blender 3D Oppo K13 Turbo Pro!)
 *   2. Sub-container: "Девайсы"    (transparent product cutouts)
 *   3. Sub-container: "Сетап и ИИ" (6 brand-tinted AI tiles + stack note)
 */
export function SetupSection({
  lang,
  onSelectItem,
  onOpenAlice,
  onToggleRainbow,
}: SetupSectionProps) {
  const devices = SETUP_ITEMS.filter((i) => i.category === 'device')
  const peripherals = SETUP_ITEMS.filter((i) => i.category === 'peripheral')
  const aiAgents = SETUP_ITEMS.filter((i) => i.category === 'ai')
  const phoneItem = devices.find((d) => d.id === 'phone')

  const setupHighlights = STACK_GROUPS.slice(0, 3)

  return (
    <section id="setup" className="border-b border-[var(--border)] px-4 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-6 flex items-center gap-4">
          <span
            className="shrink-0 font-mono text-xs font-semibold tracking-[0.04em]"
            style={{ color: 'var(--accent)' }}
          >
            {lang === 'ru' ? 'Устройства, девайсы и сетап' : 'Devices, Gear & Setup'}
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
          <span className="hidden font-mono text-[11px] text-subtle sm:inline">
            devices.tsx
          </span>
        </div>

        <div className="wb-container space-y-5 p-4 sm:p-6">
          {/* 1. УСТРОЙСТВА */}
          <div className="wb-subcontainer p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[var(--border)]" />
              <h2 className="text-sm font-bold tracking-wide text-bone">
                {lang === 'ru' ? 'Устройства' : 'Devices'}
              </h2>
              <span className="rounded-full bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-muted">
                {devices.length}
              </span>
              <span className="h-px w-8 bg-[var(--border)]" />
            </div>

            {/* Cards with crisp transparent-background Blender / studio product renders */}
            <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1 snap-x snap-proximity sm:grid sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 sm:overflow-visible">
              {devices.map((item) => (
                <div
                  key={item.id}
                  className="relative flex min-w-[164px] shrink-0 snap-start sm:min-w-0"
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="wb-card flex w-full flex-col justify-between p-3 text-left"
                  >
                    <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-lg bg-[#09090d] p-2">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className={
                            item.id === 'alice'
                              ? 'h-full w-full rounded-md object-cover'
                              : 'max-h-full max-w-full object-contain'
                          }
                        />
                      ) : (
                        <SetupIcon name={item.icon} className="h-8 w-8 text-[var(--accent)]" />
                      )}

                      {item.easterEgg === 'phone3d' && (
                        <span className="absolute right-1.5 top-1.5 rounded-full border border-[#44f275]/45 bg-[#0d0d12]/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#44f275]">
                          3D
                        </span>
                      )}
                    </div>

                    <div className="mt-2.5">
                      <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug text-bone">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 font-mono text-[11px] text-muted">
                        {item.subtitle[lang]}
                      </p>
                    </div>
                  </button>

                  {item.easterEgg === 'alice' && (
                    <button
                      type="button"
                      onClick={onOpenAlice}
                      aria-label="Alice Mini 3 Lab"
                      title="Alice Mini 3 Lab"
                      className="absolute right-4 top-4 z-10 rounded-full border border-[var(--border-strong)] bg-[#0d0d12]/90 p-1.5 text-bone transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Terminal className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Interactive Blender 3D Oppo K13 Turbo Pro Spotlight */}
            {phoneItem && (
              <div className="mt-5 grid items-center gap-6 rounded-2xl border border-[var(--border)] bg-[#0a0a0e] p-4 sm:p-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <Suspense
                    fallback={
                      <div className="flex h-[420px] w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[#07070a] sm:h-[460px]">
                        <img
                          src="./devices/phone.webp"
                          alt="Oppo K13 Turbo Pro"
                          decoding="async"
                          className="h-56 w-auto object-contain opacity-80"
                        />
                      </div>
                    }
                  >
                    <OppoPhone3D lang={lang} size="compact" />
                  </Suspense>
                </div>

                <div className="space-y-4 lg:col-span-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#44f275]/35 bg-[#44f275]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#44f275]">
                      Blender 3D
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-bone sm:text-2xl">
                      Oppo K13 Turbo Pro
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-soft sm:text-sm">
                      {lang === 'ru'
                        ? 'Интерактивная 3D-модель, собранная в Blender 5.3 с твоей реальной задней крышкой, плоской алюминиевой рамкой, кнопками, USB-C портом, решёткой динамика, настоящим рабочим столом на AMOLED-экране и вращающимся кулером с переливающейся подсветкой «Голубой / Сирень» из ColorOS 17.'
                        : 'Interactive 3D model built in Blender 5.3 with your real dark-graphite back plate, CNC aluminum rails, buttons, USB-C port, speaker grille, your actual AMOLED home screen, and a continuously spinning Turbo fan glowing in ColorOS 17 Sky / Lilac.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 font-mono text-xs sm:grid-cols-3">
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                      <span className="block text-[11px] text-subtle">OS</span>
                      <span className="mt-0.5 block font-semibold text-bone">ColorOS 17</span>
                      <span className="block text-[10.5px] text-muted">Android 17</span>
                    </div>
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                      <span className="block text-[11px] text-subtle">SoC</span>
                      <span className="mt-0.5 block font-semibold text-bone">SD 8s Gen 4</span>
                      <span className="block text-[10.5px] tabular-nums text-muted">
                        {lang === 'ru' ? 'SM8735 · 3.21 ГГц' : 'SM8735 · 3.21 GHz'}
                      </span>
                    </div>
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                      <span className="block text-[11px] text-subtle">
                        {lang === 'ru' ? 'Дисплей' : 'Display'}
                      </span>
                      <span className="mt-0.5 block font-semibold tabular-nums text-bone">
                        6.8&quot; 120 Hz
                      </span>
                      <span className="block text-[10.5px] tabular-nums text-muted">
                        AMOLED · 2800×1280
                      </span>
                    </div>
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                      <span className="block text-[11px] text-subtle">
                        {lang === 'ru' ? 'АКБ' : 'Battery'}
                      </span>
                      <span className="mt-0.5 block font-semibold tabular-nums text-bone">
                        7000 mAh
                      </span>
                      <span className="block text-[10.5px] tabular-nums text-muted">
                        {lang === 'ru' ? 'ном. 6830 мА·ч' : 'rated 6830 mAh'}
                      </span>
                    </div>
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                      <span className="block text-[11px] text-subtle">
                        {lang === 'ru' ? 'Память' : 'Memory'}
                      </span>
                      <span className="mt-0.5 block font-semibold tabular-nums text-bone">
                        12 / 256 GB
                      </span>
                      <span className="block text-[10.5px] text-muted">LPDDR5X · UFS 4.0</span>
                    </div>
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                      <span className="block text-[11px] text-subtle">
                        {lang === 'ru' ? 'Кулер' : 'Cooling'}
                      </span>
                      <span className="mt-0.5 block font-semibold text-[#44f275]">Turbo Fan</span>
                      <span className="block text-[10.5px] tabular-nums text-muted">
                        ~18 000 rpm · VC
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectItem(phoneItem)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 font-mono text-xs font-semibold text-bone transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>{lang === 'ru' ? 'Открыть на весь экран' : 'Open full view'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 2. ДЕВАЙСЫ */}
          <div className="wb-subcontainer p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[var(--border)]" />
              <h2 className="text-sm font-bold tracking-wide text-bone">
                {lang === 'ru' ? 'Девайсы' : 'Peripherals'}
              </h2>
              <span className="rounded-full bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-muted">
                {peripherals.length}
              </span>
              <span className="h-px w-8 bg-[var(--border)]" />
            </div>

            <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1 snap-x snap-proximity sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:overflow-visible">
              {peripherals.map((item) => (
                <div
                  key={item.id}
                  className="relative flex min-w-[172px] shrink-0 snap-start sm:min-w-0"
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="wb-card flex w-full flex-col justify-between p-3.5 text-left"
                  >
                    <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-lg bg-[#09090d] p-2">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <SetupIcon name={item.icon} className="h-8 w-8 text-[var(--accent)]" />
                      )}
                    </div>

                    <div className="mt-3">
                      <h3 className="line-clamp-1 text-[13px] font-semibold text-bone">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 font-mono text-[11px] text-muted">
                        {item.subtitle[lang]}
                      </p>
                    </div>
                  </button>

                  {item.easterEgg === 'rgb' && (
                    <button
                      type="button"
                      onClick={onToggleRainbow}
                      aria-label={lang === 'ru' ? 'Переключить AJ820 RGB' : 'Toggle AJ820 RGB'}
                      className="absolute right-5 top-5 z-10 inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[#0d0d12]/90 px-2 py-0.5 font-mono text-[10px] text-bone transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                      RGB
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 3. СЕТАП И ИИ */}
          <div className="wb-subcontainer p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[var(--border)]" />
              <h2 className="text-sm font-bold tracking-wide text-bone">
                {lang === 'ru' ? 'Сетап и ИИ' : 'Setup & AI'}
              </h2>
              <span className="rounded-full bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-muted">
                {aiAgents.length} AI + OS
              </span>
              <span className="h-px w-8 bg-[var(--border)]" />
            </div>

            <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1 snap-x snap-proximity sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible">
              {aiAgents.map((item) => {
                const c = item.brandColor ?? '#FF5A00'
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="wb-card group flex min-w-[225px] shrink-0 snap-start items-center gap-3.5 p-3.5 text-left sm:min-w-0"
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border ${
                        item.id === 'chatgpt' || item.id === 'astra' || item.id === 'zcode' || item.id === 'opencode'
                          ? 'p-0'
                          : 'p-2'
                      }`}
                      style={{
                        borderColor: `${c}44`,
                        backgroundColor: item.id === 'chatgpt' ? '#74aa9c' : `${c}14`,
                      }}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full object-contain ${
                            item.id === 'astra' || item.id === 'zcode' || item.id === 'opencode'
                              ? 'rounded-md'
                              : ''
                          }`}
                        />
                      ) : (
                        <SetupIcon name={item.icon} className="h-5 w-5" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate text-[13.5px] font-bold text-bone">
                          {item.name}
                        </h3>
                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="shrink-0 text-subtle transition-colors hover:text-[var(--accent)]"
                            title={item.url}
                            aria-label={`${item.name} (${lang === 'ru' ? 'сайт' : 'website'})`}
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="mt-0.5 truncate font-mono text-[10px] text-muted">
                        {item.role[lang]}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            <div
              className="mt-4 grid gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-3"
              style={{ borderLeft: '3px solid var(--accent)' }}
            >
              {setupHighlights.map((group) => (
                <div key={group.id}>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                    {group.title[lang]}
                  </p>
                  <p className="mt-1 text-xs font-medium text-soft">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
