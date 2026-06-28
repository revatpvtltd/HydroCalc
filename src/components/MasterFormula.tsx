import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { VARIABLE_TABLE } from '../utils/constants'

export default function MasterFormula() {
  const [expanded, setExpanded] = useState(false)
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="px-6 py-20 bg-white border-y border-[#e0e0de]">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl font-semibold text-text-primary mb-10">
          The Master Formula
        </h2>

        <div className="font-formula text-2xl md:text-4xl font-medium mb-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span className="text-text-primary">P =</span>
          <span className="text-physics">ρ</span>
          <span className="text-text-secondary">×</span>
          <span className="text-physics">g</span>
          <span className="text-text-secondary">×</span>
          <span className="text-gravitational">H</span>
          <span className="text-text-secondary">×</span>
          <span className="text-gravitational">Q</span>
          <span className="text-text-secondary">×</span>
          <span className="text-mechanical">η<sub>t</sub></span>
          <span className="text-text-secondary">×</span>
          <span className="text-electrical">η<sub>g</sub></span>
        </div>

        <p className="text-text-secondary text-sm md:text-base mb-10 max-w-2xl mx-auto leading-relaxed">
          Power = (water density) × (gravity) × (height) × (flow rate) × (turbine efficiency) × (generator efficiency)
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="inline-flex items-center gap-2 text-sm font-medium text-gravitational hover:opacity-80 transition-opacity cursor-pointer"
        >
          Where does each variable come from?
          <svg
            className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 overflow-x-auto"
          >
            <table className="w-full text-left text-sm border border-[#e0e0de] rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-physics-light">
                  <th className="px-4 py-3 font-semibold">Symbol</th>
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Value/Range</th>
                  <th className="px-4 py-3 font-semibold">Engineering field</th>
                  <th className="px-4 py-3 font-semibold">Who controls it</th>
                </tr>
              </thead>
              <tbody>
                {VARIABLE_TABLE.map((row, i) => (
                  <tr key={row.symbol} className={i % 2 === 0 ? 'bg-white' : 'bg-bg'}>
                    <td className="px-4 py-3 font-formula font-medium">{row.symbol}</td>
                    <td className="px-4 py-3">{row.name}</td>
                    <td className="px-4 py-3 text-text-secondary">{row.value}</td>
                    <td className="px-4 py-3">{row.field}</td>
                    <td className="px-4 py-3 text-text-secondary">{row.control}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
