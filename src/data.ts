export type AudienceKey = 'developer' | 'executive' | 'champion' | 'technical-writer'

export const AUDIENCE_COLORS: Record<AudienceKey, string> = {
  developer: '#3b82f6',
  executive: '#e11d48',
  champion: '#f59e0b',
  'technical-writer': '#a855f7',
}

export const AUDIENCE_LABELS: Record<AudienceKey, string> = {
  developer: 'Developer',
  executive: 'Executive',
  champion: 'Champion',
  'technical-writer': 'Technical Writer',
}

export const audiences: AudienceKey[] = ['developer', 'executive', 'champion', 'technical-writer']

export interface ModuleMetrics {
  module: string
  moduleShort: string
  audiences: Record<AudienceKey, {
    views: number
    completions: number
    avgTimeMinutes: number
    rating: number
  }>
}

export interface WeeklyTrend {
  week: string
  developer: number
  executive: number
  champion: number
  'technical-writer': number
}

export interface CompletionFunnel {
  stage: string
  developer: number
  executive: number
  champion: number
  'technical-writer': number
}

// Simulated data representing realistic Moodle learner engagement
export const moduleMetrics: ModuleMetrics[] = [
  {
    module: 'What Is Prompt Engineering?',
    moduleShort: '01 — Concept',
    audiences: {
      developer: { views: 342, completions: 289, avgTimeMinutes: 8.2, rating: 4.6 },
      executive: { views: 187, completions: 156, avgTimeMinutes: 5.1, rating: 4.3 },
      champion: { views: 224, completions: 198, avgTimeMinutes: 6.8, rating: 4.5 },
      'technical-writer': { views: 156, completions: 134, avgTimeMinutes: 9.4, rating: 4.7 },
    },
  },
  {
    module: 'Building Your First Prompt',
    moduleShort: '02 — Demo',
    audiences: {
      developer: { views: 318, completions: 274, avgTimeMinutes: 12.6, rating: 4.8 },
      executive: { views: 165, completions: 128, avgTimeMinutes: 7.3, rating: 4.1 },
      champion: { views: 201, completions: 172, avgTimeMinutes: 9.1, rating: 4.4 },
      'technical-writer': { views: 143, completions: 119, avgTimeMinutes: 14.2, rating: 4.6 },
    },
  },
  {
    module: 'Prompt Patterns Workshop',
    moduleShort: '03 — Exercise',
    audiences: {
      developer: { views: 295, completions: 248, avgTimeMinutes: 18.4, rating: 4.7 },
      executive: { views: 142, completions: 98, avgTimeMinutes: 10.2, rating: 3.9 },
      champion: { views: 189, completions: 154, avgTimeMinutes: 13.5, rating: 4.3 },
      'technical-writer': { views: 131, completions: 108, avgTimeMinutes: 16.8, rating: 4.5 },
    },
  },
  {
    module: 'Prompt Engineering Assessment',
    moduleShort: '04 — Assessment',
    audiences: {
      developer: { views: 278, completions: 256, avgTimeMinutes: 22.1, rating: 4.5 },
      executive: { views: 128, completions: 87, avgTimeMinutes: 14.6, rating: 3.8 },
      champion: { views: 176, completions: 141, avgTimeMinutes: 17.3, rating: 4.2 },
      'technical-writer': { views: 118, completions: 96, avgTimeMinutes: 20.5, rating: 4.4 },
    },
  },
]

export const weeklyTrends: WeeklyTrend[] = [
  { week: 'Week 1', developer: 85, executive: 52, champion: 61, 'technical-writer': 42 },
  { week: 'Week 2', developer: 124, executive: 68, champion: 78, 'technical-writer': 55 },
  { week: 'Week 3', developer: 156, executive: 74, champion: 92, 'technical-writer': 63 },
  { week: 'Week 4', developer: 198, executive: 89, champion: 108, 'technical-writer': 78 },
  { week: 'Week 5', developer: 234, executive: 95, champion: 124, 'technical-writer': 86 },
  { week: 'Week 6', developer: 267, executive: 102, champion: 138, 'technical-writer': 94 },
  { week: 'Week 7', developer: 312, executive: 118, champion: 156, 'technical-writer': 108 },
  { week: 'Week 8', developer: 342, executive: 128, champion: 176, 'technical-writer': 118 },
]

export const completionFunnel: CompletionFunnel[] = [
  { stage: 'Enrolled', developer: 342, executive: 187, champion: 224, 'technical-writer': 156 },
  { stage: 'Started Module 1', developer: 338, executive: 182, champion: 220, 'technical-writer': 152 },
  { stage: 'Completed Module 1', developer: 289, executive: 156, champion: 198, 'technical-writer': 134 },
  { stage: 'Completed Module 2', developer: 274, executive: 128, champion: 172, 'technical-writer': 119 },
  { stage: 'Completed Module 3', developer: 248, executive: 98, champion: 154, 'technical-writer': 108 },
  { stage: 'Completed All', developer: 256, executive: 87, champion: 141, 'technical-writer': 96 },
]

// Summary stats
export function getSummaryStats() {
  const totalViews = moduleMetrics.reduce((sum, m) =>
    sum + audiences.reduce((s, a) => s + m.audiences[a].views, 0), 0)
  const totalCompletions = moduleMetrics.reduce((sum, m) =>
    sum + audiences.reduce((s, a) => s + m.audiences[a].completions, 0), 0)
  const avgRating = moduleMetrics.reduce((sum, m) =>
    sum + audiences.reduce((s, a) => s + m.audiences[a].rating, 0), 0) / (moduleMetrics.length * audiences.length)
  const avgTime = moduleMetrics.reduce((sum, m) =>
    sum + audiences.reduce((s, a) => s + m.audiences[a].avgTimeMinutes, 0), 0) / (moduleMetrics.length * audiences.length)

  return {
    totalViews,
    totalCompletions,
    completionRate: Math.round((totalCompletions / totalViews) * 100),
    avgRating: avgRating.toFixed(1),
    avgTimeMinutes: avgTime.toFixed(1),
    totalLearners: 909,
    audienceCount: 4,
    moduleCount: 4,
  }
}

export function getAudienceCompletionRates() {
  return audiences.map(a => {
    const views = moduleMetrics.reduce((s, m) => s + m.audiences[a].views, 0)
    const completions = moduleMetrics.reduce((s, m) => s + m.audiences[a].completions, 0)
    return {
      audience: AUDIENCE_LABELS[a],
      rate: Math.round((completions / views) * 100),
      color: AUDIENCE_COLORS[a],
    }
  })
}
