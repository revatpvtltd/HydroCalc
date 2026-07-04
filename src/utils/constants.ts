import {
  type TurbineTypeId,
  type TurbineOrientation,
  type GeneratorType,
} from './turbines'

export const RHO = 1000 // kg/m³
export const G = 9.81 // m/s²
export const AVG_HOME_POWER_W = 1200 // 1.2 kW

export const COLORS = {
  gravitational: '#1D9E75',
  mechanical: '#EF9F27',
  electrical: '#7F77DD',
  physics: '#888780',
} as const

export interface CalcParams {
  H: number
  Q: number
  etaTurbine: number
  etaGenerator: number
  turbineType: TurbineTypeId
  orientation?: TurbineOrientation
  generatorType: GeneratorType
}

export interface CalcResult {
  theoretical: number
  afterTurbine: number
  electrical: number
  turbineLoss: number
  generatorLoss: number
  homesPowered: number
}

export function calcPower(
  H: number,
  Q: number,
  etaTurbine: number,
  etaGenerator: number,
): CalcResult {
  const theoretical = RHO * G * H * Q
  const afterTurbine = theoretical * etaTurbine
  const electrical = afterTurbine * etaGenerator
  const turbineLoss = theoretical - afterTurbine
  const generatorLoss = afterTurbine - electrical
  const homesPowered = electrical / AVG_HOME_POWER_W

  return {
    theoretical,
    afterTurbine,
    electrical,
    turbineLoss,
    generatorLoss,
    homesPowered,
  }
}

export const DEFAULT_PARAMS: CalcParams = {
  H: 100,
  Q: 10,
  etaTurbine: 0.90,
  etaGenerator: 0.96,
  turbineType: 'francis',
  generatorType: 'synchronous',
}

export const EXAMPLE_PROJECTS = [
  {
    id: 'micro',
    label: 'Micro Hydel',
    subtitle: 'Village micro-hydel (Cross-Flow)',
    classLabel: '5 kW – 100 kW',
    H: 20,
    Q: 0.6,
    etaTurbine: 0.75,
    etaGenerator: 0.88,
    turbineType: 'crossflow' as TurbineTypeId,
    generatorType: 'induction' as GeneratorType,
  },
  {
    id: 'mini',
    label: 'Mini Hydel',
    subtitle: 'Semi-Kaplan run-of-river',
    classLabel: '100 kW – 750 kW',
    H: 18,
    Q: 3,
    etaTurbine: 0.87,
    etaGenerator: 0.92,
    turbineType: 'kaplan-semi' as TurbineTypeId,
    orientation: 'vertical' as TurbineOrientation,
    generatorType: 'induction' as GeneratorType,
  },
  {
    id: 'small',
    label: 'Small Hydel',
    subtitle: 'Francis turbine district supply',
    classLabel: 'Above 750 kW',
    H: 80,
    Q: 8,
    etaTurbine: 0.90,
    etaGenerator: 0.96,
    turbineType: 'francis' as TurbineTypeId,
    generatorType: 'synchronous' as GeneratorType,
  },
] as const

export const VARIABLE_TABLE = [
  { symbol: 'ρ', name: 'Water density', value: '1,000 kg/m³ (fixed)', field: 'Physics', control: 'Nature / standard conditions' },
  { symbol: 'g', name: 'Gravitational acceleration', value: '9.81 m/s² (fixed)', field: 'Physics', control: 'Earth\'s gravity' },
  { symbol: 'H', name: 'Head / height', value: '5 – 500 m (turbine-dependent)', field: 'Civil + Gravitational', control: 'Site selection, dam design' },
  { symbol: 'Q', name: 'Flow rate', value: '0.1 – 500 m³/s', field: 'Civil + Mechanical', control: 'Intake gates, penstock diameter' },
  { symbol: 'η_t', name: 'Turbine efficiency', value: '60% – 95% (by type)', field: 'Mechanical', control: 'Turbine type & design' },
  { symbol: 'η_g', name: 'Generator efficiency', value: '82% – 99% (by type)', field: 'Electrical', control: 'Synchronous vs induction generator' },
] as const

export const VARIABLE_CARDS = [
  {
    symbol: 'H',
    name: 'Height / Head',
    field: 'Civil + Gravitational',
    range: 'Pelton 180–500 m · Francis 25–200 m · Kaplan 10–25 m',
    note: 'Head class determines which turbine family is suitable',
    color: 'gravitational' as const,
    icon: 'mountain',
  },
  {
    symbol: 'Q',
    name: 'Flow Rate',
    field: 'Civil + Mechanical',
    range: '0.1 to 500 m³/s',
    note: 'Micro schemes use low Q; large Francis/Kaplan plants use high Q',
    color: 'gravitational' as const,
    icon: 'flow',
  },
  {
    symbol: 'η_t',
    name: 'Turbine Efficiency',
    field: 'Mechanical',
    range: 'Pelton ~92% · Francis ~94% · Kaplan ~93% · PAT ~68%',
    note: 'Efficiency varies by turbine type and operating point',
    color: 'mechanical' as const,
    icon: 'turbine',
  },
  {
    symbol: 'η_g',
    name: 'Generator Efficiency',
    field: 'Electrical',
    range: 'Induction ~88% · Synchronous ~96%',
    note: 'Synchronous generators dominate MW-scale projects',
    color: 'electrical' as const,
    icon: 'generator',
  },
  {
    symbol: 'ρ',
    name: 'Water Density',
    field: 'Physics',
    range: '1,000 kg/m³ fixed',
    note: 'Standard value for freshwater at ~4°C',
    color: 'physics' as const,
    icon: 'water',
  },
  {
    symbol: 'g',
    name: 'Gravity',
    field: 'Physics',
    range: '9.81 m/s² fixed',
    note: 'Standard gravitational acceleration on Earth',
    color: 'physics' as const,
    icon: 'gravity',
  },
] as const
