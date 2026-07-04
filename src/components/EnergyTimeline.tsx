import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const steps = [
  {
    id: 'gravitational',
    theme: 'gravitational' as const,
    title: 'Gravitational Potential Energy',
    formula: 'PE = m × g × h',
    formula2: null,
    explanation:
      'Water stored at height in a dam or reservoir holds gravitational potential energy. The higher the hill, the more energy is available. Civil engineers choose the site; physics provides the power.',
    pills: ['H = height in metres', 'g = 9.81 m/s²', 'ρ = 1000 kg/m³'],
    badge: 'Civil Engineering + Physics',
    icon: 'mountain',
  },
  {
    id: 'mechanical',
    theme: 'mechanical' as const,
    title: 'Mechanical (Kinetic) Energy',
    formula: 'KE = ½mv²',
    formula2: 'P_mech = ρgHQ × η_turbine',
    explanation:
      'As water rushes down through the penstock (pipe), it hits turbine blades and makes them spin. Pelton (impulse) suits high head; Francis and Kaplan (reaction) cover medium and low head; PAT and cross-flow serve micro hydel schemes.',
    pills: ['Q = flow rate m³/s', 'η_t = turbine efficiency', 'Pelton · Francis · Kaplan'],
    badge: 'Mechanical Engineering',
    icon: 'turbine',
  },
  {
    id: 'electrical',
    theme: 'electrical' as const,
    title: 'Electrical Energy (EMF)',
    formula: 'EMF = N × dΦ/dt',
    formula2: 'P_elec = P_mech × η_generator',
    explanation:
      "The spinning turbine shaft turns copper coils inside a magnetic field. By Faraday's Law, this induces AC electricity. Synchronous generators serve MW-scale plants; induction generators suit micro and mini schemes.",
    pills: ['η_g = generator efficiency', 'Synchronous · Induction', 'AC output'],
    badge: 'Electrical Engineering',
    icon: 'generator',
  },
]

const themeStyles = {
  gravitational: {
    color: 'text-gravitational',
    bg: 'bg-gravitational-light',
    border: 'border-gravitational',
    dot: 'bg-gravitational',
  },
  mechanical: {
    color: 'text-mechanical',
    bg: 'bg-mechanical-light',
    border: 'border-mechanical',
    dot: 'bg-mechanical',
  },
  electrical: {
    color: 'text-electrical',
    bg: 'bg-electrical-light',
    border: 'border-electrical',
    dot: 'bg-electrical',
  },
}

function StepIcon({ type, className }: { type: string; className?: string }) {
  if (type === 'mountain') {
    return (
      <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M8 48 L24 20 L36 36 L48 16 L56 48 Z" fill="currentColor" opacity="0.2" />
        <path d="M8 48 L24 20 L36 36 L48 16 L56 48" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M30 48 L38 38 L46 48" fill="currentColor" opacity="0.4" />
        <rect x="4" y="48" width="56" height="4" rx="1" fill="currentColor" opacity="0.3" />
      </svg>
    )
  }
  if (type === 'turbine') {
    return (
      <svg className={`${className} turbine-spin`} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2" opacity="0.3" />
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <line
            key={angle}
            x1="32"
            y1="32"
            x2={32 + 24 * Math.cos((angle * Math.PI) / 180)}
            y2={32 + 24 * Math.sin((angle * Math.PI) / 180)}
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
        <circle cx="32" cy="32" r="6" fill="currentColor" />
      </svg>
    )
  }
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="20" y="28" width="24" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M26 28 L32 16 L38 28" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 16 L32 8" stroke="currentColor" strokeWidth="2" />
      <path d="M28 8 L36 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M14 36 L20 36 M44 36 L50 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="38" r="6" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    </svg>
  )
}

function FlowArrow() {
  return (
    <div className="hidden lg:flex items-center justify-center flex-shrink-0 w-16 xl:w-24">
      <svg width="80" height="24" viewBox="0 0 80 24" aria-hidden="true">
        <path
          d="M4 12 H64 M58 6 L70 12 L58 18"
          stroke="#888780"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="flow-arrow"
        />
      </svg>
    </div>
  )
}

function TimelineStep({ step, index }: { step: typeof steps[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 })
  const styles = themeStyles[step.theme]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="flex-1 min-w-[280px] max-w-sm"
    >
      <div className={`rounded-xl border border-[#e0e0de] bg-white p-6 h-full`}>
        <div className={`w-16 h-16 rounded-xl ${styles.bg} ${styles.color} flex items-center justify-center mb-4`}>
          <StepIcon type={step.icon} className="w-10 h-10" />
        </div>

        <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${styles.bg} ${styles.color} mb-3`}>
          Step {index + 1}
        </span>

        <h3 className="text-lg font-semibold text-text-primary mb-2">{step.title}</h3>

        <div className={`font-formula text-sm ${styles.color} mb-1`}>{step.formula}</div>
        {step.formula2 && (
          <div className={`font-formula text-sm ${styles.color} mb-4`}>{step.formula2}</div>
        )}
        {!step.formula2 && <div className="mb-4" />}

        <p className="text-sm text-text-secondary leading-relaxed mb-4">{step.explanation}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {step.pills.map((pill) => (
            <span
              key={pill}
              className="text-xs px-2.5 py-1 rounded-full bg-physics-light text-physics font-formula"
            >
              {pill}
            </span>
          ))}
        </div>

        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${styles.border} ${styles.color}`}>
          {step.badge}
        </span>
      </div>
    </motion.div>
  )
}

export default function EnergyTimeline() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="learn" className="px-6 py-20 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-semibold text-text-primary mb-3">
          The Energy Transformation
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Follow water&apos;s journey from stored potential energy to electricity on the grid
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row items-stretch justify-center gap-6 lg:gap-0">
        {steps.map((step, i) => (
          <div key={step.id} className="flex flex-col lg:flex-row items-center">
            <TimelineStep step={step} index={i} />
            {i < steps.length - 1 && <FlowArrow />}
          </div>
        ))}
      </div>
    </section>
  )
}
