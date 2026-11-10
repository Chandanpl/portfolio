import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (document.visibilityState === 'hidden') {
      onComplete()
      return undefined
    }

    const duration = reduceMotion ? 250 : 1150
    const started = Date.now()
    const timer = window.setInterval(() => {
      const ratio = Math.min((Date.now() - started) / duration, 1)
      setProgress(Math.round((1 - (1 - ratio) ** 3) * 100))
      if (ratio === 1) {
        window.clearInterval(timer)
        window.setTimeout(onComplete, reduceMotion ? 50 : 800)
      }
    }, 40)

    return () => {
      window.clearInterval(timer)
    }
  }, [onComplete, reduceMotion])

  if (document.visibilityState === 'hidden') return null

  return (
    <AnimatePresence>
      {progress < 100 && (
        <motion.div
          className="loader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.76, 0, 0.24, 1] }}
          aria-label={`Loading portfolio, ${progress}%`}
          role="status"
        >
          <div className="loader__topline">
            <span>CHANDAN P L</span>
            <span>PORTFOLIO / 2026</span>
          </div>
          <motion.div className="loader__monogram" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            C<span>.</span>
          </motion.div>
          <div className="loader__bottom">
            <div className="loader__track"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
            <div className="loader__meta"><span>BUILDING A DIGITAL PRACTICE</span><strong>{String(progress).padStart(3, '0')}%</strong></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
