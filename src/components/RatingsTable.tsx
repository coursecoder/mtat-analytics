import { Star } from 'lucide-react'
import { moduleMetrics, audiences, AUDIENCE_LABELS, AUDIENCE_COLORS } from '../data'

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className="w-3.5 h-3.5"
          fill={star <= Math.round(rating) ? '#fbbf24' : 'none'}
          stroke={star <= Math.round(rating) ? '#fbbf24' : '#cbd5e1'}
        />
      ))}
      <span className="text-xs text-slate-500 ml-1">{rating.toFixed(1)}</span>
    </div>
  )
}

export default function RatingsTable() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6">
      <h3 className="font-mono text-sm text-slate-400 tracking-wider uppercase mb-1">
        Content Satisfaction Ratings
      </h3>
      <p className="text-xs text-slate-400 mb-6">Learner-reported ratings per module and audience variant</p>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-3 px-2 font-mono text-xs text-slate-400 tracking-wider">Module</th>
              {audiences.map((a) => (
                <th key={a} className="text-center py-3 px-2 font-mono text-xs tracking-wider" style={{ color: AUDIENCE_COLORS[a] }}>
                  {AUDIENCE_LABELS[a]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {moduleMetrics.map((m, i) => (
              <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="py-3 px-2 text-slate-700 font-medium text-xs">{m.module}</td>
                {audiences.map((a) => (
                  <td key={a} className="py-3 px-2">
                    <div className="flex justify-center">
                      <RatingStars rating={m.audiences[a].rating} />
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
