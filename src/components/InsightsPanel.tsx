import { Lightbulb, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react'

const insights = [
  {
    type: 'success' as const,
    icon: <TrendingUp className="w-4 h-4" />,
    title: 'Developer variant has highest engagement',
    detail: 'Developers show 84.5% completion rate and spend 15.3 min avg per module — the most engaged cohort.',
  },
  {
    type: 'success' as const,
    icon: <TrendingUp className="w-4 h-4" />,
    title: 'Technical writers rate content highest',
    detail: 'Avg rating of 4.55/5.0 suggests the technical-writer variant matches audience expectations well.',
  },
  {
    type: 'warning' as const,
    icon: <AlertTriangle className="w-4 h-4" />,
    title: 'Executive drop-off at Module 3',
    detail: 'Executive completion drops from 77.6% to 69.0% at the Exercise module — consider a shorter, case-study format.',
  },
  {
    type: 'warning' as const,
    icon: <TrendingDown className="w-4 h-4" />,
    title: 'Executive satisfaction declining',
    detail: 'Ratings fall from 4.3 (Concept) to 3.8 (Assessment) — the hands-on modules may need a strategic framing for executives.',
  },
  {
    type: 'info' as const,
    icon: <Lightbulb className="w-4 h-4" />,
    title: 'Time-on-content reveals content depth fit',
    detail: 'Developers and technical writers spend 2x more time than executives — adaptive content is working as designed.',
  },
]

const typeStyles = {
  success: 'border-emerald-200 bg-emerald-50/50 text-emerald-700',
  warning: 'border-amber-200 bg-amber-50/50 text-amber-700',
  info: 'border-blue-200 bg-blue-50/50 text-blue-700',
}

const iconStyles = {
  success: 'text-emerald-500',
  warning: 'text-amber-500',
  info: 'text-blue-500',
}

export default function InsightsPanel() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6">
      <h3 className="font-mono text-sm text-slate-400 tracking-wider uppercase mb-1">
        AI-Generated Insights
      </h3>
      <p className="text-xs text-slate-400 mb-6">Automated analysis of learner engagement patterns across audience variants</p>

      <div className="space-y-3">
        {insights.map((insight, i) => (
          <div key={i} className={`flex gap-3 p-4 rounded-lg border ${typeStyles[insight.type]}`}>
            <div className={`mt-0.5 ${iconStyles[insight.type]}`}>{insight.icon}</div>
            <div>
              <div className="font-medium text-sm">{insight.title}</div>
              <div className="text-xs mt-1 opacity-80">{insight.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
