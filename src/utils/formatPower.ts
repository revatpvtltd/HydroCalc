export function formatPower(watts: number): string {
  if (watts >= 1e9) return (watts / 1e9).toFixed(2) + ' GW'
  if (watts >= 1e6) return (watts / 1e6).toFixed(2) + ' MW'
  if (watts >= 1e3) return (watts / 1e3).toFixed(1) + ' kW'
  return Math.round(watts) + ' W'
}

export function formatPowerMW(watts: number): string {
  return (watts / 1e6).toFixed(2) + ' MW'
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n)
}

export function formatPercent(decimal: number): string {
  return (decimal * 100).toFixed(0) + '%'
}

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
