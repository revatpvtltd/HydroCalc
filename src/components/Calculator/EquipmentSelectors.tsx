import { TURBINES, GENERATORS, TURBINE_GROUPS, type TurbineTypeId, type TurbineOrientation, type GeneratorType } from '../../utils/turbines'
import type { CalcParams } from '../../utils/constants'

interface EquipmentSelectorsProps {
  params: CalcParams
  onChange: (params: CalcParams) => void
}

function applyTurbineChange(params: CalcParams, turbineType: TurbineTypeId): CalcParams {
  const turbine = TURBINES[turbineType]
  const H = Math.min(turbine.headMax, Math.max(turbine.headMin, params.H))
  const orientation = turbine.orientations?.[0]
  return {
    ...params,
    turbineType,
    H,
    etaTurbine: turbine.defaultEta,
    orientation: orientation ?? params.orientation,
  }
}

function applyGeneratorChange(params: CalcParams, generatorType: GeneratorType): CalcParams {
  const generator = GENERATORS[generatorType]
  return {
    ...params,
    generatorType,
    etaGenerator: generator.defaultEta,
  }
}

export default function EquipmentSelectors({ params, onChange }: EquipmentSelectorsProps) {
  const selectedTurbine = TURBINES[params.turbineType]
  const selectedGenerator = GENERATORS[params.generatorType]
  const showOrientation = !!selectedTurbine.orientations

  return (
    <div className="mb-8 space-y-6">
      <div>
        <h4 className="text-sm font-semibold text-text-primary mb-3">Turbine Type</h4>
        <div className="space-y-4">
          {TURBINE_GROUPS.map((group) => (
            <div key={group.category}>
              <p className="text-xs font-medium text-text-secondary uppercase tracking-wide mb-2">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.types.map((id) => {
                  const t = TURBINES[id]
                  const active = params.turbineType === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChange(applyTurbineChange(params, id))}
                      className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-mechanical-light border-mechanical text-mechanical'
                          : 'bg-white border-[#e0e0de] text-text-secondary hover:border-mechanical/50'
                      }`}
                    >
                      {t.name}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 p-3 rounded-lg bg-mechanical-light/60 border border-mechanical/20 text-sm">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-medium text-mechanical">{selectedTurbine.headClassLabel}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-white text-mechanical font-formula">
              H: {selectedTurbine.headMin}–{selectedTurbine.headMax} m
            </span>
          </div>
          <p className="text-text-secondary text-xs leading-relaxed">{selectedTurbine.description}</p>
        </div>

        {showOrientation && (
          <div className="mt-3">
            <p className="text-xs font-medium text-text-secondary mb-2">Kaplan orientation</p>
            <div className="flex gap-2">
              {selectedTurbine.orientations!.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => onChange({ ...params, orientation: o as TurbineOrientation })}
                  className={`px-3 py-1.5 rounded-lg text-sm capitalize border cursor-pointer ${
                    params.orientation === o
                      ? 'bg-mechanical-light border-mechanical text-mechanical'
                      : 'bg-white border-[#e0e0de] text-text-secondary'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div>
        <h4 className="text-sm font-semibold text-text-primary mb-3">Generator Type</h4>
        <div className="flex flex-wrap gap-2 mb-3">
          {(Object.keys(GENERATORS) as GeneratorType[]).map((id) => {
            const g = GENERATORS[id]
            const active = params.generatorType === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChange(applyGeneratorChange(params, id))}
                className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-electrical-light border-electrical text-electrical'
                    : 'bg-white border-[#e0e0de] text-text-secondary hover:border-electrical/50'
                }`}
              >
                {g.name}
              </button>
            )
          })}
        </div>
        <div className="p-3 rounded-lg bg-electrical-light/60 border border-electrical/20 text-sm">
          <p className="text-xs text-electrical font-medium mb-1">{selectedGenerator.typicalUse}</p>
          <p className="text-text-secondary text-xs leading-relaxed">{selectedGenerator.description}</p>
        </div>
      </div>
    </div>
  )
}
