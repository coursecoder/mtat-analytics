import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { completionFunnel, AUDIENCE_COLORS, AUDIENCE_LABELS, audiences, type AudienceKey } from '../data'

export default function FunnelChart() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6">
      <h3 className="font-mono text-sm text-slate-400 tracking-wider uppercase mb-1">
        Learner Retention Funnel
      </h3>
      <p className="text-xs text-slate-400 mb-6">Drop-off at each stage shows where each audience disengages</p>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={completionFunnel}
          layout="vertical"
          margin={{ top: 5, right: 20, bottom: 5, left: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} />
          <YAxis
            type="category"
            dataKey="stage"
            tick={{ fontSize: 11, fill: '#64748b' }}
            width={130}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0f172a',
              border: 'none',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#f1f5f9',
            }}
          />
          <Legend
            formatter={(value: string) => AUDIENCE_LABELS[value as AudienceKey] || value}
            wrapperStyle={{ fontSize: '12px' }}
          />
          {audiences.map((a) => (
            <Bar key={a} dataKey={a} fill={AUDIENCE_COLORS[a]} radius={[0, 4, 4, 0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
