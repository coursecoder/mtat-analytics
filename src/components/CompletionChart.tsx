import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { getAudienceCompletionRates, moduleMetrics, audiences, AUDIENCE_COLORS, AUDIENCE_LABELS, type AudienceKey } from '../data'

export default function CompletionChart() {
  const rates = getAudienceCompletionRates()

  const moduleCompletion = moduleMetrics.map((m) => {
    const row: Record<string, string | number> = { module: m.moduleShort }
    audiences.forEach((a) => {
      row[a] = Math.round((m.audiences[a].completions / m.audiences[a].views) * 100)
    })
    return row
  })

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6">
      <h3 className="font-mono text-sm text-slate-400 tracking-wider uppercase mb-1">
        Completion Rate by Module
      </h3>
      <p className="text-xs text-slate-400 mb-6">Percentage of learners who completed each module, by audience</p>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={moduleCompletion} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="module" tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} unit="%" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0f172a',
              border: 'none',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#f1f5f9',
            }}
            formatter={(value) => [`${value}%`]}
          />
          <Legend
            formatter={(value: string) => AUDIENCE_LABELS[value as AudienceKey] || value}
            wrapperStyle={{ fontSize: '12px' }}
          />
          {audiences.map((a) => (
            <Bar key={a} dataKey={a} fill={AUDIENCE_COLORS[a]} radius={[4, 4, 0, 0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>

      {/* Summary pills */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
        {rates.map((r) => (
          <div key={r.audience} className="text-center p-3 rounded-lg bg-slate-50 border border-slate-100">
            <div className="font-mono text-2xl font-bold" style={{ color: r.color }}>{r.rate}%</div>
            <div className="text-xs text-slate-500 mt-1">{r.audience}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
