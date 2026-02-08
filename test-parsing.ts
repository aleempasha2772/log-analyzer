import LogService from '../src/services/logService'
import * as fs from 'fs'

// Test the log parsing
const sampleLogs = `2024-01-15T10:30:45.123Z [ERROR] user=a1f4g5 API request failed
2024-01-15T10:31:00.456Z [INFO] user=a1f4g5 Login successful
2024-01-15T10:32:15.789Z [WARNING] user=ef0f0610 Database timeout
2024-01-15T10:33:20.123Z [DEBUG] user=ef0f0610 Cache miss
2024-01-15T10:34:30.456Z [ERROR] user=xyz9876 Transaction failed
2024-01-15T10:35:45.789Z [INFO] user=xyz9876 Payment processed
2024-01-15T10:36:00.123Z [WARNING] user=a1f4g5 High memory usage`

console.log('Testing log parsing...\n')

const parsed = LogService.parseLogContent(sampleLogs, 'test-file.log')
console.log(`\nTotal logs parsed: ${parsed.length}`)

console.log('\nParsed logs:')
parsed.forEach((log) => {
  console.log(`  - ${log.timestamp.toISOString()} [${log.level}] user=${log.userId} ${log.message.substring(0, 50)}`)
})

const uniqueUsers = LogService.getUniqueUsers(parsed)
console.log(`\nUnique users: ${uniqueUsers.join(', ')}`)

const userStats = LogService.calculateUserStats(parsed)
console.log(`\nUser statistics:`)
userStats.forEach((stat) => {
  console.log(`  - ${stat.userId}: ${stat.totalLogs} logs (${stat.errorCount} errors, ${stat.warningCount} warnings)`)
})
