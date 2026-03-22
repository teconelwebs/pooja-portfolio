import { createElement, useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react'

type ScrollRevealProps = {
  as?: 'section' | 'footer'
  className?: string
  children?: ReactNode
} & HTMLAttributes<HTMLElement>

/**
 * Framer-style scroll entrance: fade + slight translateY when the block enters the viewport.
 * English: scroll reveal / fade-up / viewport entrance animation.
 */
export function ScrollReveal({ as = 'section', className, children, ...rest }: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const show = () => {
      el.classList.add('scroll-reveal--visible')
    }

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      show()
      return
    }

    const rect = el.getBoundingClientRect()
    const vh = window.innerHeight
    if (rect.top < vh * 0.92 && rect.bottom > -40) {
      show()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show()
          }
        })
      },
      {
        root: null,
        /* Positive bottom = trigger a bit earlier while section is still lower, so the “rise from below” reads clearly */
        rootMargin: '0px 0px 12% 0px',
        threshold: [0, 0.04, 0.1],
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return createElement(
    as,
    {
      ref,
      className: ['scroll-reveal', className].filter(Boolean).join(' '),
      ...rest,
    },
    children
  )
}
