import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { GAMES } from '../data/profile'
import { UI } from '../data/i18n'
import type { Lang } from '../data/types'

interface GamesSectionProps {
  lang: Lang
  onCopy: (text: string, label: string) => void
}

const GAME_MEDIA: Record<string, { type: 'banner' | 'logo' | 'icon'; src: string; bg: string }> = {
  'rob-run': {
    type: 'banner',
    src: './games/rob-run.webp',
    bg: '#09090d',
  },
  'pubg-mobile': {
    type: 'logo',
    src: './games/pubg-mobile.webp',
    bg: '#09090d',
  },
  mlbb: {
    type: 'icon',
    src: './games/mlbb.webp',
    bg: '#09090d',
  },
}

/**
 * Big rounded "игры" container with REAL official Steam / PUBG Mobile / MLBB artwork.
 */
export function GamesSection({ lang, onCopy }: GamesSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = (id: string, value: string, label: string) => {
    onCopy(value, label)
    setCopiedId(id)
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600)
  }

  return (
    <section id="games" className="border-b border-[var(--border)] px-4 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-6 flex items-center gap-4">
          <span
            className="shrink-0 font-mono text-xs font-semibold tracking-[0.04em]"
            style={{ color: 'var(--accent)' }}
          >
            {lang === 'ru' ? 'Игры' : 'Games'}
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
          <span className="hidden font-mono text-[11px] text-subtle sm:inline">
            games.tsx
          </span>
        </div>

        <div className="wb-container p-4 sm:p-6">
          <div className="wb-subcontainer p-5 sm:p-6">
            <div className="mb-6 text-center">
              <h2 className="text-xl font-bold tracking-tight text-bone sm:text-2xl">
                {UI.games.title[lang]}
              </h2>
              <p className="mt-1.5 text-xs text-muted sm:text-sm">
                {UI.games.subtitle[lang]}
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {GAMES.map((game) => {
                const media = GAME_MEDIA[game.id]
                return (
                  <article
                    key={game.id}
                    className="wb-card wb-sheen flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      {/* Official Game Art Header */}
                      <div
                        className="relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[var(--border)]"
                        style={{ background: media?.bg ?? '#09090d' }}
                      >
                        {media?.type === 'banner' && (
                          <img
                            src={media.src}
                            alt={game.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        )}
                        {media?.type === 'logo' && (
                          <img
                            src={media.src}
                            alt={game.title}
                            loading="lazy"
                            decoding="async"
                            className="max-h-24 w-auto object-contain"
                          />
                        )}
                        {media?.type === 'icon' && (
                          <img
                            src={media.src}
                            alt={game.title}
                            loading="lazy"
                            decoding="async"
                            width={96}
                            height={96}
                            className="h-24 w-24 rounded-2xl border border-white/10 object-cover"
                          />
                        )}

                        <span className="absolute right-2.5 top-2.5 z-10 rounded-full border border-white/10 bg-[#08080a]/85 px-2.5 py-0.5 font-mono text-[10px] text-bone">
                          {game.platform[lang]}
                        </span>
                      </div>

                      <div className="p-5 pb-0">
                        <h3 className="text-lg font-bold tracking-tight text-bone">
                          {game.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-soft sm:text-[13px]">
                          {game.note[lang]}
                        </p>

                        {/* Nick / ID */}
                        <div className="mt-4 space-y-2 rounded-xl border border-[var(--border)] bg-[#0a0a0e] p-3 font-mono text-xs">
                          {game.nickname && (
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-subtle">{UI.games.nickLabel[lang]}</span>
                              <span className="text-bone">{game.nickname}</span>
                            </div>
                          )}
                          {game.gameId && (
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-subtle">{UI.games.idLabel[lang]}</span>
                              <span className="tabular-nums text-bone">{game.gameId}</span>
                            </div>
                          )}
                        </div>

                        {/* Weapons / Hero Pool */}
                        {game.loadouts && game.loadouts.length > 0 && (
                          <div className="mt-4 space-y-3">
                            {game.loadouts.map((row) => (
                              <div key={row.label.en}>
                                <span className="block font-mono text-[11px] text-muted">
                                  {row.label[lang]}
                                </span>
                                <div className="mt-1.5 flex flex-wrap gap-1.5">
                                  {row.items.map((item) => (
                                    <span
                                      key={item}
                                      className="rounded-full border border-[var(--border-strong)] bg-[#0b0b10] px-2.5 py-1 font-mono text-[11px] font-medium text-bone"
                                    >
                                      {item}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-5 pt-4">
                      {game.copyValue && (
                        <button
                          type="button"
                          onClick={() => handleCopy(game.id, game.copyValue!, game.title)}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[#0b0b10] px-4 py-2.5 font-mono text-xs font-medium text-bone transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          {copiedId === game.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                              <span>{UI.games.copied[lang]}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-subtle" />
                              <span>{UI.games.copyId[lang]}</span>
                            </>
                          )}
                        </button>
                      )}

                      {game.profileUrl && (
                        <a
                          href={game.profileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-bold text-[#08080a] transition-transform hover:translate-y-[-1px]"
                          style={{ backgroundColor: 'var(--accent)' }}
                        >
                          <img src="./logos/steam.svg" alt="" className="h-3.5 w-3.5 brightness-0" />
                          <span>{UI.games.openSteam[lang]}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
