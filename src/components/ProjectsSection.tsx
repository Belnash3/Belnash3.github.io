import { ArrowRight, ArrowUpRight, Terminal } from 'lucide-react'
import { PROJECTS, SERVICES } from '../data/profile'
import type { Lang, ProjectItem } from '../data/types'
import { ServiceIcon } from './Icons'

interface ProjectsSectionProps {
  lang: Lang
  onSelectProject: (project: ProjectItem) => void
  onSelectServiceOrder: (serviceId: string) => void
  onOpenAlice: () => void
}

const PROJECT_VISUALS: Record<string, { src: string; mode: 'contain' | 'cover' | 'icon' }> = {
  'alice-mini-3': { src: './devices/alice.webp', mode: 'cover' },
  'macos-linux-ports': { src: './logos/archlinux.svg', mode: 'icon' },
  'orange-pi-smart-home': { src: './devices/orange-pi.webp', mode: 'contain' },
  'sapphire-pro-3d': { src: './devices/printer.webp', mode: 'contain' },
  'shared-ai-memory': { src: './logos/antigravity.svg', mode: 'icon' },
  'bots-and-sites': { src: './logos/telegram.svg', mode: 'icon' },
}

const SERVICE_META: Record<
  string,
  { logo?: string; samples: { ru: string; en: string }; eta: { ru: string; en: string } }
> = {
  websites: {
    logo: './logos/react.svg',
    samples: { ru: 'Визитки, лендинги, портфолио, панели', en: 'Bio sites, landings, portfolios, dashboards' },
    eta: { ru: 'от 1–3 дней', en: '1–3 days' },
  },
  'tg-bots': {
    logo: './logos/telegram.svg',
    samples: { ru: 'Заявки, каталоги, парсеры, автоуведомления', en: 'Orders, catalogs, scrapers, alerts' },
    eta: { ru: 'от 1–2 дней', en: '1–2 days' },
  },
  vpn: {
    samples: { ru: 'Личный сервер, конфиги на ПК/телефон, роутинг', en: 'Private node, PC/phone configs, routing' },
    eta: { ru: 'в тот же день', en: 'same day' },
  },
  'ai-agents': {
    logo: './logos/antigravity.svg',
    samples: { ru: 'MCP, скиллы, локальная память, связки агентов', en: 'MCP, skills, shared memory, multi-agent' },
    eta: { ru: 'от 1 дня', en: 'from 1 day' },
  },
  'os-install': {
    logo: './logos/archlinux.svg',
    samples: { ru: 'Arch, Omarchy, Ubuntu, Windows + драйверы', en: 'Arch, Omarchy, Ubuntu, Windows + drivers' },
    eta: { ru: 'от пары часов', en: 'few hours' },
  },
  '3d-models': {
    samples: { ru: 'Кронштейны, корпуса, переходники STL / STEP', en: 'Brackets, enclosures, adapters STL / STEP' },
    eta: { ru: 'от 1 дня', en: 'from 1 day' },
  },
}

/**
 * Rich, packed "Чем занимаюсь" container matching Sasha's Excalidraw layout:
 * - Row 1 (6 rich R&D project cards in balanced 3×2 grid with real visuals, status, summary, bullets & stack)
 * - Centered divider: "проекты"
 * - Row 2 (6 rich freelance service cards in balanced 3×2 grid with logos, examples, ETA & instant Order action)
 */
export function ProjectsSection({
  lang,
  onSelectProject,
  onSelectServiceOrder,
  onOpenAlice,
}: ProjectsSectionProps) {
  const rowOne = PROJECTS.slice(0, 6)
  const rowTwoIds = ['websites', 'tg-bots', 'vpn', 'ai-agents', 'os-install', '3d-models']
  const rowTwo = rowTwoIds
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))

  return (
    <section id="projects" className="border-b border-[var(--border)] px-4 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-6 flex items-center gap-4">
          <span
            className="shrink-0 font-mono text-xs font-semibold tracking-[0.04em]"
            style={{ color: 'var(--accent)' }}
          >
            {lang === 'ru' ? 'Чем занимаюсь' : 'What I Do'}
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
          <span className="hidden font-mono text-[11px] text-subtle sm:inline">
            projects.tsx
          </span>
        </div>

        <div className="wb-container p-4 sm:p-6">
          <div className="wb-subcontainer p-4 sm:p-5">
            {/* ROW 1: 6 RICH PROJECT CARDS (zero empty boxes!) */}
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {rowOne.map((project, idx) => {
                const vis = PROJECT_VISUALS[project.id]
                return (
                  <div key={project.id} className="relative flex">
                    <article
                      role="button"
                      tabIndex={0}
                      onClick={() => onSelectProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          onSelectProject(project)
                        }
                      }}
                      className="wb-card wb-sheen group flex w-full cursor-pointer flex-col justify-between p-4 text-left sm:p-5"
                    >
                      <div>
                        {/* Header with real photo/logo thumbnail + status + year */}
                        <div className="mb-3.5 flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[#09090d]">
                              {vis ? (
                                <img
                                  src={vis.src}
                                  alt=""
                                  aria-hidden="true"
                                  loading="lazy"
                                  decoding="async"
                                  className={
                                    vis.mode === 'cover'
                                      ? 'h-full w-full object-cover'
                                      : vis.mode === 'contain'
                                        ? 'max-h-10 max-w-10 object-contain'
                                        : 'h-7 w-7 object-contain'
                                  }
                                />
                              ) : (
                                <span
                                  className="font-mono text-xs font-bold"
                                  style={{ color: 'var(--accent)' }}
                                >
                                  0{idx + 1}
                                </span>
                              )}
                            </div>
                            <div>
                              <span
                                className="inline-block rounded-full border px-2 py-0.5 font-mono text-[10px]"
                                style={{
                                  borderColor: 'rgba(var(--accent-rgb), 0.35)',
                                  backgroundColor: 'rgba(var(--accent-rgb), 0.1)',
                                  color: 'var(--accent)',
                                }}
                              >
                                {project.status[lang]}
                              </span>
                              <span className="mt-0.5 block font-mono text-[11px] tabular-nums text-subtle">
                                0{idx + 1} · {project.year}
                              </span>
                            </div>
                          </div>

                          {project.easterEgg !== 'alice' && (
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-[transform,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                          )}
                        </div>

                        <h3 className="text-[15px] font-bold leading-snug text-bone">
                          {project.title[lang]}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-soft">
                          {project.summary[lang]}
                        </p>

                        {/* Concrete highlight bullets */}
                        <ul className="mt-3 space-y-1 border-t border-[var(--border)] pt-3 text-[11px] leading-snug text-muted">
                          {project.highlights[lang].slice(0, 2).map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span
                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                                style={{ backgroundColor: 'var(--accent)' }}
                                aria-hidden="true"
                              />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Stack chips */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border)] bg-[#0a0a0e] px-2 py-0.5 font-mono text-[10px] text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </article>

                    {project.easterEgg === 'alice' && (
                      <button
                        type="button"
                        onClick={onOpenAlice}
                        className="absolute right-4 top-4 z-10 inline-flex h-7 items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2 font-mono text-[11px] text-bone transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:right-5 sm:top-5"
                        title="Alice Mini 3 Lab"
                      >
                        <Terminal className="h-3 w-3" aria-hidden="true" />
                        Lab
                      </button>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Centered divider label right BETWEEN Row 1 and Row 2 (exact Excalidraw touch!) */}
            <div className="my-6 flex items-center gap-4">
              <span className="h-px flex-1 bg-[var(--border)]" />
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1 font-mono text-xs font-semibold tracking-[0.06em] text-bone">
                {lang === 'ru' ? 'проекты' : 'projects'}
              </span>
              <span className="h-px flex-1 bg-[var(--border)]" />
            </div>

            {/* ROW 2: 6 RICH FREELANCE SERVICE CARDS */}
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {rowTwo.map((service) => {
                const meta = SERVICE_META[service.id]
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onSelectServiceOrder(service.id)}
                    className="wb-card group flex flex-col justify-between p-4 text-left sm:p-5"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[#09090d]"
                          style={!meta?.logo ? { color: 'var(--accent)' } : undefined}
                        >
                          {meta?.logo ? (
                            <img src={meta.logo} alt="" className="h-5 w-5 object-contain" />
                          ) : (
                            <ServiceIcon name={service.icon} className="h-5 w-5" />
                          )}
                        </span>
                        <div className="flex items-center gap-2">
                          {meta && (
                            <span className="rounded-full border border-[var(--border)] bg-[#0a0a0e] px-2 py-0.5 font-mono text-[9.5px] text-muted">
                              {meta.eta[lang]}
                            </span>
                          )}
                          <span
                            className="rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold"
                            style={{
                              backgroundColor: 'rgba(var(--accent-rgb), 0.12)',
                              color: 'var(--accent)',
                            }}
                          >
                            {lang === 'ru' ? 'на заказ' : 'hire'}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-[15px] font-bold text-bone">
                        {service.title[lang]}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-soft">
                        {service.description[lang]}
                      </p>
                      {meta && (
                        <p className="mt-2.5 border-t border-[var(--border)] pt-2.5 font-mono text-[10.5px] text-muted">
                          {meta.samples[lang]}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between font-mono text-[11px] font-semibold text-bone transition-colors group-hover:text-[var(--accent)]">
                      <span>{lang === 'ru' ? 'Добавить в заказ' : 'Add to brief'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
