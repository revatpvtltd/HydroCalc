import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import type { CalcResult } from '../../utils/constants'

interface PowerChartProps {
  result: CalcResult
}

const COLORS = ['#1D9E75', '#EF9F27', '#7F77DD']

export default function PowerChart({ result }: PowerChartProps) {
  const data = [
    { stage: 'Theoretical', power: result.theoretical / 1e6 },
    { stage: 'After Turbine', power: result.afterTurbine / 1e6 },
    { stage: 'Electrical', power: result.electrical / 1e6 },
  ]

  return (
    <div className="mt-6 h-56">
      <h4 className="text-sm font-semibold text-text-primary mb-3">Power by Stage (MW)</h4>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <XAxis
            dataKey="stage"
            tick={{ fontSize: 11, fill: '#52514e' }}
            axisLine={{ stroke: '#e0e0de' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#52514e' }}
            axisLine={{ stroke: '#e0e0de' }}
            tickLine={false}
            width={50}
          />
          <Tooltip
            formatter={(value) => [`${Number(value).toFixed(2)} MW`, 'Power']}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #e0e0de',
              fontSize: '12px',
            }}
          />
          <Bar dataKey="power" radius={[6, 6, 0, 0]} animationDuration={500}>
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
