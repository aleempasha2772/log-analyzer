import type { LogEntry } from 'src/types/log.types'

export class AnalyticsService {
  /**
   * Calculate hourly statistics for trend analysis
   */
  static calculateHourlyTrends(
    logs: LogEntry[]
  ): Array<{ hour: string; count: number; errors: number; warnings: number }> {
    const hourlyData = new Map<string, { count: number; errors: number; warnings: number }>()

    logs.forEach((log) => {
      const date = new Date(log.timestamp)
      const hour = date.toISOString().slice(0, 13) + ':00'

      if (!hourlyData.has(hour)) {
        hourlyData.set(hour, { count: 0, errors: 0, warnings: 0 })
      }

      const data = hourlyData.get(hour)!
      data.count++
      if (log.level === 'ERROR') data.errors++
      if (log.level === 'WARNING') data.warnings++
    })

    return Array.from(hourlyData.entries())
      .map(([hour, data]) => ({ hour, ...data }))
      .sort((a, b) => new Date(a.hour).getTime() - new Date(b.hour).getTime())
  }

  /**
   * Calculate success rate by endpoint or user
   */
  static calculateSuccessRate(
    logs: LogEntry[]
  ): { success: number; failure: number; warning: number } {
    let success = 0
    let failure = 0
    let warning = 0

    logs.forEach((log) => {
      if (log.level === 'ERROR') failure++
      else if (log.level === 'WARNING') warning++
      else success++
    })

    return { success, failure, warning }
  }

  /**
   * Detect anomalies in log patterns
   */
  static detectAnomalies(
    logs: LogEntry[]
  ): Array<{ pattern: string; frequency: number; isAnomaly: boolean }> {
    const patterns = new Map<string, number>()

    logs.forEach((log) => {
      // Extract pattern by removing variable parts
      const pattern = log.message.replace(/\d+/g, 'N').replace(/[a-f0-9-]{36}/g, 'UUID')

      patterns.set(pattern, (patterns.get(pattern) || 0) + 1)
    })

    const avgFrequency = Array.from(patterns.values()).reduce((a, b) => a + b, 0) / patterns.size
    const stdDev = Math.sqrt(
      Array.from(patterns.values()).reduce((sum, freq) => sum + Math.pow(freq - avgFrequency, 2), 0) /
        patterns.size
    )

    return Array.from(patterns.entries())
      .map(([pattern, frequency]) => ({
        pattern,
        frequency,
        isAnomaly: frequency > avgFrequency + 2 * stdDev,
      }))
      .filter((item) => item.isAnomaly)
      .sort((a, b) => b.frequency - a.frequency)
  }

  /**
   * Calculate API performance metrics
   */
  static calculateAPIMetrics(logs: LogEntry[]): Record<string, { avg: number; min: number; max: number }> {
    const metrics = new Map<string, number[]>()

    logs.forEach((log) => {
      // Extract API endpoint and response time from message
      const match = log.message.match(/\/api\/[\w/]+.*?(\d+)ms/i)
      if (match) {
        const endpoint = match[0].split(/\s+/)[0]
        const responseTime = parseInt(match[1])

        if (!metrics.has(endpoint)) {
          metrics.set(endpoint, [])
        }
        metrics.get(endpoint)!.push(responseTime)
      }
    })

    const result: Record<string, { avg: number; min: number; max: number }> = {}

    metrics.forEach((times, endpoint) => {
      result[endpoint] = {
        avg: times.reduce((a, b) => a + b, 0) / times.length,
        min: Math.min(...times),
        max: Math.max(...times),
      }
    })

    return result
  }

  /**
   * Get top error messages
   */
  static getTopErrors(logs: LogEntry[], limit = 10): Array<{ message: string; count: number }> {
    const errorMessages = new Map<string, number>()

    logs.filter((log) => log.level === 'ERROR').forEach((log) => {
      errorMessages.set(log.message, (errorMessages.get(log.message) || 0) + 1)
    })

    return Array.from(errorMessages.entries())
      .map(([message, count]) => ({ message, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit)
  }

  /**
   * Calculate user activity distribution
   */
  static getUserActivity(logs: LogEntry[]): Array<{ userId: string; count: number; percentage: number }> {
    const userActivity = new Map<string, number>()
    const total = logs.length || 1

    logs.forEach((log) => {
      userActivity.set(log.userId, (userActivity.get(log.userId) || 0) + 1)
    })

    return Array.from(userActivity.entries())
      .map(([userId, count]) => ({
        userId,
        count,
        percentage: (count / total) * 100,
      }))
      .sort((a, b) => b.count - a.count)
  }

  /**
   * Predict failure patterns
   */
  static predictFailures(logs: LogEntry[]): Array<{ pattern: string; riskScore: number }> {
    const errorLogs = logs.filter((log) => log.level === 'ERROR')
    const patterns = new Map<string, number>()

    errorLogs.forEach((log) => {
      const pattern = log.message.replace(/\d+/g, 'N').replace(/[a-f0-9-]{36}/g, 'UUID')
      patterns.set(pattern, (patterns.get(pattern) || 0) + 1)
    })

    return Array.from(patterns.entries())
      .map(([pattern, frequency]) => ({
        pattern,
        riskScore: Math.min(100, (frequency / logs.length) * 1000),
      }))
      .sort((a, b) => b.riskScore - a.riskScore)
      .slice(0, 5)
  }
}

export default AnalyticsService
