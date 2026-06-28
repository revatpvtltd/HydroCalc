import { formatPower, formatPercent } from '../../utils/formatPower'
import type { CalcResult } from '../../utils/constants'

interface EnergyFlowBarProps {
  result: CalcResult
}

export default function EnergyFlowBar({ result }: EnergyFlowBarProps) {
  const total = result.theoretical
  if (total <= 0) return null

  const electricalPct = (result.electrical / total) * 100
  const turbineLossPct = (result.turbineLoss / total) * 100
  const generatorLossPct = (result.generatorLoss / total) * 100

  const segments = [
    { label: 'Electrical output', pct: electricalPct, value: result.electrical, color: 'bg-gravitational', textColor: 'text-gravitational' },
    { label: 'Turbine loss', pct: turbineLossPct, value: result.turbineLoss, color: 'bg-mechanical', textColor: 'text-mechanical' },
    { label: 'Generator loss', pct: generatorLossPct, value: result.generatorLoss, color: 'bg-electrical', textColor: 'text-electrical' },
  ]

  return (
    <div className="mt-6">
      <h4 className="text-sm font-semibold text-text-primary mb-3">Energy Flow</h4>

      <div className="flex h-10 rounded-lg overflow-hidden border border-[#e0e0de]">
        {segments.map((seg) =>
          seg.pct > 0.5 ? (
            <div
              key={seg.label}
              className={`${seg.color} flex items-center justify-center text-white text-xs font-medium transition-all duration-500`}
              style={{ width: `${seg.pct}%` }}
              title={`${seg.label}: ${formatPercent(seg.pct / 100)}`}
            >
              {seg.pct > 12 && `${seg.pct.toFixed(0)}%`}
            </div>
          ) : null,
        )}
      </div>

      <div className="flex flex-wrap gap-4 mt-3">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-2 text-xs">
            <span className={`w-3 h-3 rounded-sm ${seg.color}`} />
            <span className="text-text-secondary">
              {seg.label}:{' '}
              <span className={`font-medium tabular-nums ${seg.textColor}`}>
                {formatPercent(seg.pct / 100)} ({formatPower(seg.value)})
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
