import { useMemo } from 'react'
import { calcPower, type CalcParams } from '../utils/constants'

export function useCalculation(params: CalcParams) {
  return useMemo(
    () => calcPower(params.H, params.Q, params.etaTurbine, params.etaGenerator),
    [params.H, params.Q, params.etaTurbine, params.etaGenerator],
  )
}
