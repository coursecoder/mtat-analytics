import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Legend, Tooltip,
} from 'recharts'
import { moduleMetrics, audiences, AUDIENCE_COLORS, AUDIENCE_LABELS, type AudienceKey } from '../data'

export default function TimeOnContent() {
  const radarData = moduleMetrics.map((m) => {
    const row: Record<string, string | number> = { module: m.moduleShort }
    audiences.forEach((a) => {
      row[a] = m.audiences[a].avgTimeMinutes
    })
    return row
  })

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6">
      <h3 className="font-mono text-sm text-slate-400 tracking-wider uppercase mb-1">
        Avg. Time on Content (min)
      </h3>
      <p className="text-xs text-slate-400 mb-6">How long each audience spends per module — reveals content depth fit</p>

      <ResponsiveContainer width="100%" height={360}>
        <RadarChart data={radarData}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis dataKey="module" tick={{ fontSize: 11, fill: '#64748b' }} />
          <PolarRadiusAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0f172a',
              border: 'none',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#f1f5f9',
            }}
            formatter={(value) => [`${value} min`]}
          />
          <Legend
            formatter={(value: string) => AUDIENCE_LABELS[value as AudienceKey] || value}
            wrapperStyle={{ fontSize: '12px' }}
          />
          {audiences.map((a) => (
            <Radar
              key={a}
              name={a}
              dataKey={a}
              stroke={AUDIENCE_COLORS[a]}
              fill={AUDIENCE_COLORS[a]}
              fillOpacity={0.15}
              strokeWidth={2}
            />
          ))}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
