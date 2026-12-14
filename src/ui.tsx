import { useLayoutEffect, useRef, type ReactNode, type TouchEvent } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

export const ease = [0.22, 1, 0.36, 1] as const

export function Brand() {
  return (
    <a href="#home" aria-label="Aether home" className="brand inline-flex items-center">
      <svg viewBox="0 0 48 42" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="miter">
        <path d="M2 39 24 2 46 39H37.7L24 15.4 10.3 39H2Z" />
        <path d="M16.7 39 24 26.6 31.3 39H16.7Z" />
      </svg>
      AETHER
    </a>
  )
}

export function Reveal({ children, className = '' }: {children: ReactNode, className?: string}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -4% 0px' }}
      transition={{ duration: 0.9, ease }}
    >{children}</motion.div>
  )
}

export function Arrows({ step, label }: {step: (amount: number) => void, label: string}) {
  return (
    <div className="arrows flex gap-3">
      <button className="circle" aria-label={'Previous ' + label} onClick={() => step(-1)}><ArrowLeft /></button>
      <button className="circle" aria-label={'Next ' + label} onClick={() => step(1)}><ArrowRight /></button>
    </div>
  )
}

export function useSwipe(step: (amount: number) => void) {
  const start = useRef<{x:number, y:number} | null>(null)
  return {
    onTouchStart(event: TouchEvent) {
      const point = event.touches[0]
      start.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return
      const end = event.changedTouches[0]
      const dx = start.current.x - end.clientX
      const dy = start.current.y - end.clientY
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.5) step(Math.sign(dx))
      start.current = null
    },
  }
}

export function Overlay({ name, children, close, className, step }: {
  name: string, children: ReactNode, close: () => void, className: string, step?: (amount: number) => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = dialog.current!
    const saved = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    el.showModal()
    return () => {
      el.close()
      document.body.style.overflow = saved
    }
  }, [])

  return (
    <dialog ref={dialog} aria-label={name} className={'overlay ' + className}
      onCancel={e => { e.preventDefault(); close() }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') step?.(-1)
        if (e.key === 'ArrowRight') step?.(1)
      }}
      onClick={e => { if (e.target === e.currentTarget) close() }}
    >
      <button onClick={close} className="circle close" aria-label="Close"><X /></button>
      {children}
    </dialog>
  )
}
