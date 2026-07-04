export type HeadClass = 'high' | 'medium' | 'low' | 'micro'
export type TurbineCategory = 'impulse' | 'reaction' | 'other'
export type TurbineTypeId =
  | 'pelton'
  | 'francis'
  | 'kaplan-full'
  | 'kaplan-semi'
  | 'pat'
  | 'crossflow'

export type TurbineOrientation = 'vertical' | 'horizontal'
export type GeneratorType = 'synchronous' | 'induction'
export type ProjectClass = 'micro' | 'mini' | 'small'

export interface TurbineDefinition {
  id: TurbineTypeId
  name: string
  category: TurbineCategory
  reactionFamily?: 'francis' | 'kaplan'
  headMin: number
  headMax: number
  headClass: HeadClass
  headClassLabel: string
  defaultEta: number
  etaMin: number
  etaMax: number
  description: string
  orientations?: TurbineOrientation[]
  typicalUse: string
}

export interface GeneratorDefinition {
  id: GeneratorType
  name: string
  defaultEta: number
  etaMin: number
  etaMax: number
  description: string
  typicalUse: string
}

export interface ProjectClassDefinition {
  id: ProjectClass
  name: string
  minW: number
  maxW: number
  label: string
  description: string
}

export const TURBINES: Record<TurbineTypeId, TurbineDefinition> = {
  pelton: {
    id: 'pelton',
    name: 'Pelton Turbine',
    category: 'impulse',
    headMin: 180,
    headMax: 500,
    headClass: 'high',
    headClassLabel: 'High-head turbine',
    defaultEta: 0.90,
    etaMin: 0.85,
    etaMax: 0.92,
    description:
      'Impulse turbine using jet impingement on bucket-shaped runners. Ideal for high-head, low-flow sites.',
    typicalUse: 'High-head mountain schemes and large penstock installations',
  },
  francis: {
    id: 'francis',
    name: 'Francis Turbine',
    category: 'reaction',
    reactionFamily: 'francis',
    headMin: 25,
    headMax: 200,
    headClass: 'medium',
    headClassLabel: 'Medium-head turbine',
    defaultEta: 0.90,
    etaMin: 0.88,
    etaMax: 0.94,
    description:
      'Mixed-flow reaction turbine with fixed or adjustable guide vanes. The workhorse of medium-head hydropower.',
    typicalUse: 'Medium-head dams and run-of-river plants (MW scale)',
  },
  'kaplan-full': {
    id: 'kaplan-full',
    name: 'Full Kaplan Turbine',
    category: 'reaction',
    reactionFamily: 'kaplan',
    headMin: 10,
    headMax: 25,
    headClass: 'low',
    headClassLabel: 'Low-head turbine',
    defaultEta: 0.90,
    etaMin: 0.85,
    etaMax: 0.93,
    description:
      'Axial-flow reaction turbine with adjustable runner blades and guide vanes for peak efficiency across varying flow.',
    orientations: ['vertical', 'horizontal'],
    typicalUse: 'Low-head rivers; full Kaplan for wide flow variation',
  },
  'kaplan-semi': {
    id: 'kaplan-semi',
    name: 'Semi-Kaplan Turbine',
    category: 'reaction',
    reactionFamily: 'kaplan',
    headMin: 10,
    headMax: 25,
    headClass: 'low',
    headClassLabel: 'Low-head turbine',
    defaultEta: 0.87,
    etaMin: 0.82,
    etaMax: 0.90,
    description:
      'Kaplan variant with fixed or partially adjustable blades — simpler and lower cost than full Kaplan.',
    orientations: ['vertical', 'horizontal'],
    typicalUse: 'Low-head sites with relatively stable flow',
  },
  pat: {
    id: 'pat',
    name: 'Pump-as-Turbine (PAT)',
    category: 'other',
    headMin: 5,
    headMax: 80,
    headClass: 'micro',
    headClassLabel: 'Micro-hydel turbine',
    defaultEta: 0.68,
    etaMin: 0.60,
    etaMax: 0.75,
    description:
      'Centrifugal pump operated in reverse. Low cost and widely used where standard turbines are uneconomical.',
    typicalUse: 'Micro hydel schemes in the kW range',
  },
  crossflow: {
    id: 'crossflow',
    name: 'Cross-Flow Turbine',
    category: 'other',
    headMin: 5,
    headMax: 80,
    headClass: 'micro',
    headClassLabel: 'Micro-hydel turbine',
    defaultEta: 0.75,
    etaMin: 0.65,
    etaMax: 0.85,
    description:
      'Banki-Michell turbine with tangential water entry. Simple construction, tolerant of debris and variable flow.',
    typicalUse: 'Village micro-hydel and small run-of-stream projects (kW)',
  },
}

export const GENERATORS: Record<GeneratorType, GeneratorDefinition> = {
  synchronous: {
    id: 'synchronous',
    name: 'Synchronous Generator',
    defaultEta: 0.96,
    etaMin: 0.92,
    etaMax: 0.99,
    description:
      'Grid-synchronised machine running at fixed speed. Standard for MW-scale and grid-connected hydro plants.',
    typicalUse: 'Mini (upper range), small, and large MW projects',
  },
  induction: {
    id: 'induction',
    name: 'Induction Generator',
    defaultEta: 0.88,
    etaMin: 0.82,
    etaMax: 0.92,
    description:
      'Asynchronous generator — rarely used at utility scale but practical for isolated micro and mini schemes.',
    typicalUse: 'Micro hydel and small off-grid / rural electrification',
  },
}

export const PROJECT_CLASSES: ProjectClassDefinition[] = [
  {
    id: 'micro',
    name: 'Micro Hydel',
    minW: 5_000,
    maxW: 100_000,
    label: '5 kW – 100 kW',
    description: 'Village electrification, single-community supply',
  },
  {
    id: 'mini',
    name: 'Mini Hydel',
    minW: 100_000,
    maxW: 750_000,
    label: '100 kW – 750 kW',
    description: 'Cluster of villages or small industrial load',
  },
  {
    id: 'small',
    name: 'Small Hydel',
    minW: 750_000,
    maxW: Infinity,
    label: 'Above 750 kW',
    description: 'District-level or grid-connected small hydro',
  },
]

export const TURBINE_GROUPS = [
  {
    category: 'impulse' as const,
    label: 'Impulse Turbine',
    types: ['pelton'] as TurbineTypeId[],
  },
  {
    category: 'reaction' as const,
    label: 'Reaction Turbine',
    types: ['francis', 'kaplan-full', 'kaplan-semi'] as TurbineTypeId[],
  },
  {
    category: 'other' as const,
    label: 'Micro-Hydel Turbines',
    types: ['pat', 'crossflow'] as TurbineTypeId[],
  },
]

export function classifyProject(powerW: number): ProjectClassDefinition | null {
  if (powerW < 5_000) return null
  for (const pc of PROJECT_CLASSES) {
    if (powerW >= pc.minW && powerW < pc.maxW) return pc
  }
  if (powerW >= 750_000) return PROJECT_CLASSES[2]
  return null
}

export function recommendTurbineForHead(H: number): TurbineTypeId {
  if (H >= 180) return 'pelton'
  if (H >= 25) return 'francis'
  if (H >= 10) return 'kaplan-full'
  return 'crossflow'
}

export function isHeadInRange(H: number, turbineId: TurbineTypeId): boolean {
  const t = TURBINES[turbineId]
  return H >= t.headMin && H <= t.headMax
}

export function clampHead(H: number, turbineId: TurbineTypeId): number {
  const t = TURBINES[turbineId]
  return Math.min(t.headMax, Math.max(t.headMin, H))
}

export function recommendGenerator(projectClass: ProjectClass | null): GeneratorType {
  if (projectClass === 'micro') return 'induction'
  if (projectClass === 'mini') return 'induction'
  return 'synchronous'
}

export function getTurbineLabel(id: TurbineTypeId, orientation?: TurbineOrientation): string {
  const t = TURBINES[id]
  if (orientation && t.orientations?.includes(orientation)) {
    return `${t.name} (${orientation})`
  }
  return t.name
}
