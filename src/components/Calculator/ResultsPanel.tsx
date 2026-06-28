import { useCountUp } from '../../hooks/useScrollAnimation'
import { formatPower, formatPowerMW, formatNumber } from '../../utils/formatPower'
import { RHO, G, type CalcParams, type CalcResult } from '../../utils/constants'
import EnergyFlowBar from './EnergyFlowBar'
import PowerChart from './PowerChart'

interface ResultsPanelProps {
  params: CalcParams
  result: CalcResult
}

function CountUpPower({ watts }: { watts: number }) {
  const animated = useCountUp(watts)
  return <span>{formatPower(animated)}</span>
}

export default function ResultsPanel({ params, result }: ResultsPanelProps) {
  const breakdown = [
    { dot: 'bg-gravitational', label: 'Gravitational PE stored', value: result.theoretical, tag: 'G' },
    { dot: 'bg-gravitational', label: 'Kinetic energy (water flow)', value: result.theoretical, tag: 'M' },
    { dot: 'bg-mechanical', label: 'After turbine conversion', value: result.afterTurbine, tag: 'M' },
    { dot: 'bg-electrical', label: 'Final electrical output', value: result.electrical, tag: 'E' },
  ]

  const metricCards = [
    { label: 'Theoretical Power', sub: 'ρgHQ', value: result.theoretical, color: 'gravitational' as const },
    { label: 'After Turbine', sub: '×η_t', value: result.afterTurbine, color: 'mechanical' as const },
    { label: 'Electrical Output', sub: '×η_g', value: result.electrical, color: 'electrical' as const },
  ]

  const cardStyles = {
    gravitational: 'bg-gravitational-light border-gravitational/20 text-gravitational',
    mechanical: 'bg-mechanical-light border-mechanical/20 text-mechanical',
    electrical: 'bg-electrical-light border-electrical/20 text-electrical',
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {metricCards.map((card) => (
          <div
            key={card.label}
            className={`rounded-xl border p-4 ${cardStyles[card.color]}`}
          >
            <p className="text-xs font-medium opacity-80 mb-1">{card.label}</p>
            <p className="font-formula text-xs opacity-60 mb-2">{card.sub}</p>
            <p className="text-lg font-semibold tabular-nums">{formatPowerMW(card.value)}</p>
          </div>
        ))}
      </div>

      <div className="text-center mb-8 py-6 rounded-xl bg-white border border-[#e0e0de]">
        <p className="text-4xl md:text-5xl font-semibold tabular-nums text-text-primary">
          <CountUpPower watts={result.electrical} />
        </p>
        <p className="text-text-secondary mt-2">
          Approx. homes powered:{' '}
          <span className="font-medium tabular-nums text-text-primary">
            {formatNumber(Math.round(result.homesPowered))}
          </span>
        </p>
      </div>

      <EnergyFlowBar result={result} />

      <div className="mt-6 p-4 rounded-xl bg-physics-light border border-[#e0e0de]">
        <h4 className="text-sm font-semibold text-text-primary mb-2">Live Formula</h4>
        <p className="font-formula text-xs md:text-sm text-text-secondary leading-relaxed break-all">
          P = {RHO} × {G} × {params.H} × {params.Q} × {params.etaTurbine.toFixed(2)} × {params.etaGenerator.toFixed(2)} ={' '}
          <span className="text-gravitational font-medium">{formatPower(result.electrical)}</span>
        </p>
      </div>

      <div className="mt-6">
        <h4 className="text-sm font-semibold text-text-primary mb-3">Step-by-Step Breakdown</h4>
        <div className="rounded-xl border border-[#e0e0de] overflow-hidden">
          {breakdown.map((row, i) => (
            <div
              key={row.label}
              className={`flex items-center justify-between px-4 py-3 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-bg'}`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-2.5 h-2.5 rounded-full ${row.dot}`} />
                <span className="text-text-secondary">{row.label}</span>
                <span className="text-xs text-physics font-formula">({row.tag})</span>
              </div>
              <span className="font-formula tabular-nums font-medium">{formatPowerMW(row.value)}</span>
            </div>
          ))}
        </div>
      </div>

      <PowerChart result={result} />
    </div>
  )
}
