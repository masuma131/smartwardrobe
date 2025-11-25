import type { AnalyticsEvent } from './types'

const STORAGE_KEY = 'smartwardrobe-analytics'

/**
 * Track an analytics event
 * All approaches use this to log user interactions
 */
export function trackEvent(
  approach: string,
  action: string,
  data: Record<string, any> = {}
): void {
  const event: AnalyticsEvent = {
    approach,
    action,
    data,
    timestamp: Date.now()
  }

  // Get existing events
  const events = getEvents()
  events.push(event)

  // Save to localStorage
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events))

  // Log to console for development
  console.log('📊 Analytics:', event)
}

/**
 * Get all tracked events
 */
export function getEvents(): AnalyticsEvent[] {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

/**
 * Clear all analytics data
 */
export function clearEvents(): void {
  localStorage.removeItem(STORAGE_KEY)
}

/**
 * Export analytics data as JSON for download
 */
export function exportAnalytics(): void {
  const events = getEvents()
  const dataStr = JSON.stringify(events, null, 2)
  const dataBlob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(dataBlob)

  const link = document.createElement('a')
  link.href = url
  link.download = `analytics-${Date.now()}.json`
  link.click()

  URL.revokeObjectURL(url)
}

/**
 * Get analytics summary for a specific approach
 */
export function getApproachSummary(approach: string) {
  const events = getEvents().filter(e => e.approach === approach)
  
  const taskCompletions = events.filter(e => e.action === 'outfit_saved')
  const totalTime = taskCompletions.reduce((sum, e) => sum + (e.data.timeElapsed || 0), 0)
  const avgTime = taskCompletions.length > 0 ? totalTime / taskCompletions.length : 0

  return {
    approach,
    totalInteractions: events.length,
    taskCompletions: taskCompletions.length,
    averageCompletionTime: Math.floor(avgTime / 1000), // in seconds
    events
  }
}

/**
 * Get comparison data across all approaches
 */
export function getComparisonData() {
  const approaches = ['avatar', 'flatlay', 'swipe', 'timeline', 'capsule']
  return approaches.map(approach => getApproachSummary(approach))
}
