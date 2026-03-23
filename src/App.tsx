import { Eye, CheckCircle, Clock, Star, BarChart3, Github, ExternalLink } from 'lucide-react'
import StatCard from './components/StatCard'
import EngagementChart from './components/EngagementChart'
import CompletionChart from './components/CompletionChart'
import TimeOnContent from './components/TimeOnContent'
import FunnelChart from './components/FunnelChart'
import RatingsTable from './components/RatingsTable'
import InsightsPanel from './components/InsightsPanel'
import { getSummaryStats } from './data'

function App() {
  const stats = getSummaryStats()

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-xs text-slate-400 tracking-wider">MTAT ANALYTICS</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 font-mono">
                Learner Engagement Dashboard
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Prompt Engineering Fundamentals — 4 audience variants, 4 modules, {stats.totalLearners} learners
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/coursecoder/mtat"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono text-slate-600 border border-slate-200 rounded-lg hover:border-rose-200 hover:text-rose-600 transition-colors"
              >
                <Github className="w-4 h-4" /> MTAT Repo
              </a>
              <a
                href="http://18.190.241.69:8080/course/view.php?id=2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono text-white bg-rose-600 rounded-lg hover:bg-rose-700 transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> Live Moodle
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="Total Views"
            value={stats.totalViews.toLocaleString()}
            icon={<Eye className="w-5 h-5" />}
            subtitle="Across all modules"
          />
          <StatCard
            label="Completions"
            value={`${stats.completionRate}%`}
            icon={<CheckCircle className="w-5 h-5" />}
            subtitle={`${stats.totalCompletions.toLocaleString()} total`}
          />
          <StatCard
            label="Avg. Time"
            value={`${stats.avgTimeMinutes}m`}
            icon={<Clock className="w-5 h-5" />}
            subtitle="Per module"
          />
          <StatCard
            label="Avg. Rating"
            value={stats.avgRating}
            icon={<Star className="w-5 h-5" />}
            subtitle="Out of 5.0"
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <EngagementChart />
          <CompletionChart />
        </div>

        {/* Charts Row 2 */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <TimeOnContent />
          <FunnelChart />
        </div>

        {/* Ratings + Insights */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <RatingsTable />
          <InsightsPanel />
        </div>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-slate-200 mt-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-rose-600" />
            <span className="font-mono text-xs text-slate-400 tracking-wider">
              MTAT — MODULAR TRAINING ARCHITECTURE TEMPLATE
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Analytics dashboard for AI-adaptive learning content.
            Data sourced from Moodle LMS via REST API.
          </p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <a
              href="https://github.com/coursecoder/mtat-analytics"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-400 hover:text-rose-600 transition-colors font-mono"
            >
              Source Code
            </a>
            <span className="text-slate-300">|</span>
            <a
              href="https://github.com/coursecoder/mtat"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-400 hover:text-rose-600 transition-colors font-mono"
            >
              MTAT Core
            </a>
            <span className="text-slate-300">|</span>
            <a
              href="https://coursecoder.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-400 hover:text-rose-600 transition-colors font-mono"
            >
              Portfolio
            </a>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
