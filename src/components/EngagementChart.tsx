import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { weeklyTrends, AUDIENCE_COLORS, AUDIENCE_LABELS, type AudienceKey } from '../data'

export default function EngagementChart() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6">
      <h3 className="font-mono text-sm text-slate-400 tracking-wider uppercase mb-1">
        Cumulative Enrollment
      </h3>
      <p className="text-xs text-slate-400 mb-6">Learner enrollment growth by audience over 8 weeks</p>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={weeklyTrends} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#94a3b8' }} />
          <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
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
          {(Object.keys(AUDIENCE_COLORS) as AudienceKey[]).map((key) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={AUDIENCE_COLORS[key]}
              fill={AUDIENCE_COLORS[key]}
              fillOpacity={0.1}
              strokeWidth={2}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
