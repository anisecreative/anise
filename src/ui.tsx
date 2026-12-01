import { motion, useReducedMotion, useScroll, useTransform, MotionValue } from 'framer-motion'
import { ReactNode, useEffect, useMemo, useRef, useState } from 'react'

type FadeProps = { children: ReactNode; delay?: number; duration?: number; x?: number; y?: number; as?: 'div' | 'p' | 'h2' | 'h1' | 'span'; className?: string }
export function FadeIn({ children, delay = 0, duration = 0.7, x = 0, y = 30, as = 'div', className }: FadeProps) {
  const reduce = useReducedMotion()
  const C = useMemo(() => motion.create(as), [as])
  return (
    <C className={className} initial={reduce ? false : { opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }} transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}>
      {children}
    </C>
  )
}

/** Mouse-following magnetic effect. Disabled on touch and for reduced motion. */
export function Magnet({ children, padding = 150, strength = 3 }: { children: ReactNode; padding?: number; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [s, set] = useState({ x: 0, y: 0, on: false })
  useEffect(() => {
    if (matchMedia('(pointer:coarse)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const move = (e: MouseEvent) => {
      const el = ref.current; if (!el) return
      const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2
      if (Math.abs(cx - e.clientX) < r.width / 2 + padding && Math.abs(cy - e.clientY) < r.height / 2 + padding)
        set({ x: (e.clientX - cx) / strength, y: (e.clientY - cy) / strength, on: true })
      else set(p => (p.on ? { x: 0, y: 0, on: false } : p))
    }
    addEventListener('mousemove', move)
    return () => removeEventListener('mousemove', move)
  }, [padding, strength])
  return (
    <div ref={ref} style={{ transform: `translate3d(${s.x}px,${s.y}px,0)`, willChange: 'transform',
      transition: s.on ? 'transform 0.3s ease-out' : 'transform 0.6s ease-in-out' }}>{children}</div>
  )
}

function Ch({ c, p, a, b }: { c: string; p: MotionValue<number>; a: number; b: number }) {
  const o = useTransform(p, [a, b], [0.2, 1])
  return <motion.span style={{ opacity: o }}>{c}</motion.span>
}
/** Character-by-character, scroll-driven reveal. */
export function AnimatedText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] })
  if (reduce) return <p ref={ref} className={className}>{text}</p>
  const n = text.length; let i = 0
  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((w, wi, arr) => {
        const chars = [...w].map(ch => { const k = i++; return <Ch key={k} c={ch} p={scrollYProgress} a={k / n} b={Math.min(1, (k + 10) / n)} /> })
        i++
        return <span key={wi}><span className="inline-block whitespace-nowrap">{chars}</span>{wi < arr.length - 1 ? ' ' : ''}</span>
      })}
    </p>
  )
}

type BtnProps = { label: string; href?: string; type?: 'button' | 'submit'; disabled?: boolean; className?: string }
export function ContactButton({ label = 'Build My Website', href = '#contact', className = '' }: Partial<BtnProps>) {
  return (
    <a href={href} className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-6 py-3 text-xs font-medium uppercase tracking-widest text-white transition-transform hover:-translate-y-0.5 sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
      style={{ background: 'linear-gradient(123deg,#2a0d00 7%,#C73A00 37%,#FF4D00 72%,#FF8A3D 100%)',
        boxShadow: '0px 4px 4px rgba(255,77,0,0.25), 4px 4px 12px rgba(255,138,61,0.55) inset', outline: '2px solid #fff', outlineOffset: '-3px' }}>
      {label}
    </a>
  )
}
export function GhostButton({ label, href = '#contact' }: { label: string; href?: string }) {
  return (
    <a href={href} className="inline-flex items-center rounded-full border-2 border-bone px-6 py-2.5 text-sm font-medium uppercase tracking-widest text-bone transition-colors hover:bg-bone/10 sm:px-10 sm:py-3.5 sm:text-base">{label}</a>
  )
}
