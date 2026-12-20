export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const

export const TRANSITION_QUICK = { duration: 0.16, ease: EASE_PREMIUM }
export const TRANSITION_STANDARD = { duration: 0.32, ease: EASE_PREMIUM }
export const TRANSITION_SLOW = { duration: 0.52, ease: EASE_PREMIUM }

export const REVEAL_VIEWPORT = { once: true, amount: 0.04 } as const

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 14 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.34,
      delay: Math.min(index * 0.035, 0.16),
      ease: EASE_PREMIUM,
    },
  }),
}
