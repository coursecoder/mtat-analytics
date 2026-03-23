import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: string | number
  icon: ReactNode
  subtitle?: string
}

export default function StatCard({ label, value, icon, subtitle }: StatCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 hover:border-rose-200 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-xs text-slate-400 tracking-wider uppercase">{label}</span>
        <div className="text-slate-400">{icon}</div>
      </div>
      <div className="font-mono text-3xl font-bold text-slate-900">{value}</div>
      {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
    </div>
  )
}
