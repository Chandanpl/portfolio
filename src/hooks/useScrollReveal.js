import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useScrollReveal(containerRef) {
  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches || document.visibilityState === 'hidden') {
      gsap.set(container.querySelectorAll('.reveal'), { clearProps: 'all', opacity: 1, y: 0 })
      return undefined
    }

    const context = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.fromTo(element,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 91%', once: true },
          },
        )
      })
    }, container)

    return () => context.revert()
  }, [containerRef])
}
