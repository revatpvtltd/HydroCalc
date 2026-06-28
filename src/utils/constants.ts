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
  etaTurbine: 0.85,
  etaGenerator: 0.92,
}

export const EXAMPLE_PROJECTS = [
  {
    id: 'small',
    label: 'Village micro-hydro',
    subtitle: 'Small Hill Project (Kerala / Himachal style)',
    H: 80,
    Q: 5,
    etaTurbine: 0.82,
    etaGenerator: 0.9,
  },
  {
    id: 'medium',
    label: 'District-level supply',
    subtitle: 'Medium Dam Project',
    H: 200,
    Q: 80,
    etaTurbine: 0.88,
    etaGenerator: 0.94,
  },
  {
    id: 'large',
    label: 'Grid-scale generation',
    subtitle: 'Large Hydro Project',
    H: 400,
    Q: 300,
    etaTurbine: 0.92,
    etaGenerator: 0.97,
  },
] as const

export const VARIABLE_TABLE = [
  { symbol: 'ρ', name: 'Water density', value: '1,000 kg/m³ (fixed)', field: 'Physics', control: 'Nature / standard conditions' },
  { symbol: 'g', name: 'Gravitational acceleration', value: '9.81 m/s² (fixed)', field: 'Physics', control: 'Earth\'s gravity' },
  { symbol: 'H', name: 'Head / height', value: '5 – 500 m', field: 'Civil + Gravitational', control: 'Site selection, dam design' },
  { symbol: 'Q', name: 'Flow rate', value: '0.5 – 500 m³/s', field: 'Civil + Mechanical', control: 'Intake gates, penstock diameter' },
  { symbol: 'η_t', name: 'Turbine efficiency', value: '50% – 95%', field: 'Mechanical', control: 'Turbine type & design' },
  { symbol: 'η_g', name: 'Generator efficiency', value: '50% – 99%', field: 'Electrical', control: 'Generator design & maintenance' },
] as const

export const VARIABLE_CARDS = [
  {
    symbol: 'H',
    name: 'Height / Head',
    field: 'Civil + Gravitational',
    range: '5 m to 500 m',
    note: 'Higher head = more potential energy per unit of water',
    color: 'gravitational' as const,
    icon: 'mountain',
  },
  {
    symbol: 'Q',
    name: 'Flow Rate',
    field: 'Civil + Mechanical',
    range: '0.5 to 500 m³/s',
    note: 'Controlled by intake gates and penstock diameter',
    color: 'gravitational' as const,
    icon: 'flow',
  },
  {
    symbol: 'η_t',
    name: 'Turbine Efficiency',
    field: 'Mechanical',
    range: '50% to 95%',
    note: 'Pelton turbines reach 92% efficiency',
    color: 'mechanical' as const,
    icon: 'turbine',
  },
  {
    symbol: 'η_g',
    name: 'Generator Efficiency',
    field: 'Electrical',
    range: '50% to 99%',
    note: 'Modern generators achieve 90–99% efficiency',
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
