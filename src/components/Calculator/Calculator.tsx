import { motion } from 'framer-motion'
import SliderInput from './SliderInput'
import ResultsPanel from './ResultsPanel'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useCalculation } from '../../hooks/useCalculation'
import { RHO, G, type CalcParams } from '../../utils/constants'

interface CalculatorProps {
  params: CalcParams
  onChange: (params: CalcParams) => void
}

export default function Calculator({ params, onChange }: CalculatorProps) {
  const result = useCalculation(params)
  const { ref, isVisible } = useScrollAnimation()

  const update = (key: keyof CalcParams, value: number) => {
    onChange({ ...params, [key]: value })
  }

  return (
    <section id="calculator" className="px-6 py-20 bg-white border-y border-[#e0e0de]">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-text-primary mb-3">
            Interactive Calculator
          </h2>
          <p className="text-text-secondary">
            Adjust parameters and watch power output update in real time
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-6">
              Enter your project parameters
            </h3>

            <SliderInput
              label="Height"
              symbol="H"
              value={params.H}
              min={5}
              max={500}
              step={1}
              unit="m"
              color="gravitational"
              hint="Higher elevation = more gravitational potential energy"
              badges={['Gravitational', 'Civil Eng.']}
              onChange={(v) => update('H', v)}
            />

            <SliderInput
              label="Flow Rate"
              symbol="Q"
              value={params.Q}
              min={0.5}
              max={500}
              step={0.5}
              unit="m³/s"
              color="gravitational"
              hint="Controlled by the intake gate and penstock diameter"
              badges={['Mechanical', 'Civil Eng.']}
              onChange={(v) => update('Q', v)}
            />

            <SliderInput
              label="Turbine Efficiency"
              symbol="η_t"
              value={params.etaTurbine * 100}
              min={50}
              max={95}
              step={1}
              unit="%"
              color="mechanical"
              hint="Pelton and Kaplan turbines can reach 85–95%"
              badges={['Mechanical Eng.']}
              displayValue={`${(params.etaTurbine * 100).toFixed(0)}`}
              onChange={(v) => update('etaTurbine', v / 100)}
            />

            <SliderInput
              label="Generator Efficiency"
              symbol="η_g"
              value={params.etaGenerator * 100}
              min={50}
              max={99}
              step={1}
              unit="%"
              color="electrical"
              hint="Modern generators achieve 90–99% efficiency"
              badges={['Electrical Eng.']}
              displayValue={`${(params.etaGenerator * 100).toFixed(0)}`}
              onChange={(v) => update('etaGenerator', v / 100)}
            />

            <div className="mt-6 p-4 rounded-xl bg-physics-light border border-[#e0e0de] text-sm">
              <p className="text-text-secondary mb-1">
                <span className="font-formula text-physics">ρ</span> (water density) ={' '}
                <span className="font-medium tabular-nums">{RHO.toLocaleString()} kg/m³</span>
                <span className="text-xs ml-2 opacity-70">— physics constant</span>
              </p>
              <p className="text-text-secondary">
                <span className="font-formula text-physics">g</span> (gravity) ={' '}
                <span className="font-medium tabular-nums">{G} m/s²</span>
                <span className="text-xs ml-2 opacity-70">— physics constant</span>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-6">Live Results</h3>
            <ResultsPanel params={params} result={result} />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
