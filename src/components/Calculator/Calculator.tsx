import { motion } from 'framer-motion'
import SliderInput from './SliderInput'
import ResultsPanel from './ResultsPanel'
import EquipmentSelectors from './EquipmentSelectors'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useCalculation } from '../../hooks/useCalculation'
import { RHO, G, type CalcParams } from '../../utils/constants'
import { TURBINES, GENERATORS, isHeadInRange } from '../../utils/turbines'

interface CalculatorProps {
  params: CalcParams
  onChange: (params: CalcParams) => void
}

export default function Calculator({ params, onChange }: CalculatorProps) {
  const result = useCalculation(params)
  const { ref, isVisible } = useScrollAnimation()
  const turbine = TURBINES[params.turbineType]
  const generator = GENERATORS[params.generatorType]
  const headOk = isHeadInRange(params.H, params.turbineType)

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
            Select turbine and generator type, then adjust head and flow for live results
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Equipment &amp; project parameters
            </h3>

            <EquipmentSelectors params={params} onChange={onChange} />

            <SliderInput
              label="Height"
              symbol="H"
              value={params.H}
              min={turbine.headMin}
              max={turbine.headMax}
              step={1}
              unit="m"
              color="gravitational"
              hint={`${turbine.headClassLabel} — valid range for ${turbine.name}`}
              badges={['Gravitational', 'Civil Eng.']}
              onChange={(v) => update('H', v)}
            />

            {!headOk && (
              <p className="text-xs text-mechanical -mt-4 mb-4 px-3 py-2 rounded-lg bg-mechanical-light">
                Head {params.H} m is outside the {turbine.headMin}–{turbine.headMax} m range for {turbine.name}.
              </p>
            )}

            <SliderInput
              label="Flow Rate"
              symbol="Q"
              value={params.Q}
              min={0.1}
              max={500}
              step={0.1}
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
              min={turbine.etaMin * 100}
              max={turbine.etaMax * 100}
              step={1}
              unit="%"
              color="mechanical"
              hint={`Typical for ${turbine.name}: ${(turbine.etaMin * 100).toFixed(0)}–${(turbine.etaMax * 100).toFixed(0)}%`}
              badges={['Mechanical Eng.']}
              displayValue={`${(params.etaTurbine * 100).toFixed(0)}`}
              onChange={(v) => update('etaTurbine', v / 100)}
            />

            <SliderInput
              label="Generator Efficiency"
              symbol="η_g"
              value={params.etaGenerator * 100}
              min={generator.etaMin * 100}
              max={generator.etaMax * 100}
              step={1}
              unit="%"
              color="electrical"
              hint={`Typical for ${generator.name}: ${(generator.etaMin * 100).toFixed(0)}–${(generator.etaMax * 100).toFixed(0)}%`}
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
