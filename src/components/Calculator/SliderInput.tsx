interface SliderInputProps {
  label: string
  symbol: string
  value: number
  min: number
  max: number
  step: number
  unit: string
  color: 'gravitational' | 'mechanical' | 'electrical'
  hint: string
  badges: string[]
  displayValue?: string
  onChange: (value: number) => void
}

const colorStyles = {
  gravitational: {
    fill: '#1D9E75',
    text: 'text-gravitational',
    badge: 'bg-gravitational-light text-gravitational',
  },
  mechanical: {
    fill: '#EF9F27',
    text: 'text-mechanical',
    badge: 'bg-mechanical-light text-mechanical',
  },
  electrical: {
    fill: '#7F77DD',
    text: 'text-electrical',
    badge: 'bg-electrical-light text-electrical',
  },
}

export default function SliderInput({
  label,
  symbol,
  value,
  min,
  max,
  step,
  unit,
  color,
  hint,
  badges,
  displayValue,
  onChange,
}: SliderInputProps) {
  const styles = colorStyles[color]

  return (
    <div className="mb-6">
      <div className="flex items-baseline justify-between mb-2">
        <label className="font-medium text-text-primary">
          {label}{' '}
          <span className={`font-formula ${styles.text}`}>({symbol})</span>
        </label>
        <span className={`font-formula tabular-nums font-medium ${styles.text}`}>
          {displayValue ?? value} {unit}
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer"
        style={{ background: `linear-gradient(to right, ${styles.fill} ${((value - min) / (max - min)) * 100}%, #e0e0de ${((value - min) / (max - min)) * 100}%)` }}
      />

      <p className="text-xs text-text-secondary mt-2 mb-2">{hint}</p>

      <div className="flex flex-wrap gap-1.5">
        {badges.map((badge) => (
          <span key={badge} className={`text-xs px-2 py-0.5 rounded-full ${styles.badge}`}>
            {badge}
          </span>
        ))}
      </div>
    </div>
  )
}
