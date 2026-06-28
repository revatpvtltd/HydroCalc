import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { VARIABLE_CARDS } from '../utils/constants'

const colorMap = {
  gravitational: {
    border: 'border-t-gravitational',
    badge: 'bg-gravitational-light text-gravitational',
    text: 'text-gravitational',
  },
  mechanical: {
    border: 'border-t-mechanical',
    badge: 'bg-mechanical-light text-mechanical',
    text: 'text-mechanical',
  },
  electrical: {
    border: 'border-t-electrical',
    badge: 'bg-electrical-light text-electrical',
    text: 'text-electrical',
  },
  physics: {
    border: 'border-t-physics',
    badge: 'bg-physics-light text-physics',
    text: 'text-physics',
  },
}

function CardIcon({ type, className }: { type: string; className?: string }) {
  const icons: Record<string, ReactNode> = {
    mountain: (
      <path d="M4 20 L10 10 L14 14 L20 6 L26 20 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
    flow: (
      <>
        <path d="M4 14 Q10 8 16 14 T28 14" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M4 18 Q10 12 16 18 T28 18" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" />
      </>
    ),
    turbine: (
      <>
        {[0, 72, 144, 216, 288].map((a) => (
          <line key={a} x1="16" y1="16" x2={16 + 10 * Math.cos((a * Math.PI) / 180)} y2={16 + 10 * Math.sin((a * Math.PI) / 180)} stroke="currentColor" strokeWidth="2" />
        ))}
        <circle cx="16" cy="16" r="3" fill="currentColor" />
      </>
    ),
    generator: (
      <>
        <rect x="8" y="10" width="16" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M12 10 L16 4 L20 10" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </>
    ),
    water: (
      <path d="M16 4 C16 4 8 12 8 18 C8 22 11.5 26 16 26 C20.5 26 24 22 24 18 C24 12 16 4 16 4Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
    gravity: (
      <>
        <circle cx="16" cy="16" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M16 8 L16 24 M8 16 L24 16" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <path d="M16 24 L13 20 M16 24 L19 20" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  }

  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {icons[type]}
    </svg>
  )
}

export default function VariableCards() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-20">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="px-6 mb-10 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-semibold text-text-primary mb-3">
          Variable Deep-Dive
        </h2>
        <p className="text-text-secondary">
          Six parameters that determine hydroelectric output
        </p>
      </motion.div>

      <div className="flex gap-5 overflow-x-auto px-6 pb-4 snap-x snap-mandatory scrollbar-thin">
        {VARIABLE_CARDS.map((card, i) => {
          const colors = colorMap[card.color]
          return (
            <motion.div
              key={card.symbol}
              initial={{ opacity: 0, x: 30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`flex-shrink-0 w-72 snap-start rounded-xl border border-[#e0e0de] border-t-4 ${colors.border} bg-white p-6`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className={`text-4xl font-semibold font-formula ${colors.text}`}>
                  {card.symbol}
                </span>
                <CardIcon type={card.icon} className={`w-8 h-8 ${colors.text} opacity-60`} />
              </div>

              <h3 className="font-semibold text-text-primary mb-2">{card.name}</h3>

              <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${colors.badge} mb-3`}>
                {card.field}
              </span>

              <p className="text-sm font-formula text-text-secondary mb-3">{card.range}</p>
              <p className="text-sm text-text-secondary leading-relaxed">{card.note}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
