# API Reference

## 📚 Complete API Documentation

---

## 🏪 Zustand Stores

### `useLogStore`

Global state for log management and analytics.

#### State

```typescript
interface LogState {
  // Data
  rawLogs: LogEntry[]
  parsedLogs: ParsedLog[]
  userStats: UserStat[]
  metrics: DashboardMetrics | null
  filteredLogs: LogEntry[]
  currentLogFile: LogFile | null
  
  // Filters
  filters: LogFilters
  searchQuery: string
  selectedUserId: string | null
  
  // UI State
  isLoading: boolean
  isProcessing: boolean
  error: string | null
  uploadProgress: number
}
```

#### Actions

```typescript
// Data setters
setRawLogs(logs: LogEntry[]) => void
setParsedLogs(logs: ParsedLog[]) => void
setUserStats(stats: UserStat[]) => void
setMetrics(metrics: DashboardMetrics) => void
setCurrentLogFile(file: LogFile | null) => void

// Filter actions
setFilters(filters: Partial<LogFilters>) => void
setSearchQuery(query: string) => void
setSelectedUserId(userId: string | null) => void
applyFilters() => void

// UI actions
setLoading(loading: boolean) => void
setProcessing(processing: boolean) => void
setError(error: string | null) => void
setUploadProgress(progress: number) => void

// Utilities
clearAll() => void
filterLogsByUserId(userId: string) => LogEntry[]
getLogsByLevel(level: string) => LogEntry[]
searchLogs(query: string) => LogEntry[]
```

#### Usage Example

```typescript
import useLogStore from '@stores/logStore'

function MyComponent() {
  const { rawLogs, setSearchQuery, applyFilters } = useLogStore()
  
  const handleSearch = (query: string) => {
    setSearchQuery(query)
    applyFilters()
  }
  
  return <input onChange={(e) => handleSearch(e.target.value)} />
}
```

---

### `useUIStore`

UI state management (theme, modals, navigation).

#### State

```typescript
interface UIState {
  // Theme
  isDarkMode: boolean
  
  // Navigation
  activeTab: string
  
  // Modal states
  isFileUploadModalVisible: boolean
  isLogDetailPanelVisible: boolean
  
  // Sidebar
  isSidebarCollapsed: boolean
  
  // View preferences
  logsPerPage: number
  selectedLogId: string | null
  
  // Notifications
  notifications: Array<{
    id: string
    message: string
    type: 'success' | 'error' | 'warning' | 'info'
  }>
}
```

#### Actions

```typescript
setDarkMode(dark: boolean) => void
setActiveTab(tab: string) => void
setFileUploadModalVisible(visible: boolean) => void
setLogDetailPanelVisible(visible: boolean) => void
setSidebarCollapsed(collapsed: boolean) => void
setLogsPerPage(count: number) => void
setSelectedLogId(id: string | null) => void
addNotification(message: string, type: string) => void
removeNotification(id: string) => void
clearNotifications() => void
```

#### Usage Example

```typescript
import useUIStore from '@stores/uiStore'

function NotificationSystem() {
  const { notifications, removeNotification } = useUIStore()
  
  return notifications.map((notif) => (
    <div key={notif.id} className={`notification ${notif.type}`}>
      {notif.message}
      <button onClick={() => removeNotification(notif.id)}>Close</button>
    </div>
  ))
}
```

---

## 🔧 Services

### `LogService`

Core log processing and analysis service.

#### Methods

```typescript
class LogService {
  /**
   * Parse raw log file content into structured objects
   * @param content - Raw file content string
   * @param fileName - Name of the log file
   * @returns Array of parsed log entries
   */
  static parseLogContent(content: string, fileName: string): ParsedLog[]
  
  /**
   * Calculate statistics for each user
   * @param logs - Array of log entries
   * @returns Array of user statistics sorted by volume
   */
  static calculateUserStats(logs: LogEntry[]): UserStat[]
  
  /**
   * Calculate dashboard metrics from logs
   * @param logs - Array of log entries
   * @returns Dashboard metrics object
   */
  static calculateMetrics(logs: LogEntry[]): DashboardMetrics
  
  /**
   * Extract unique user IDs from logs
   * @param logs - Array of log entries
   * @returns Sorted array of unique user IDs
   */
  static getUniqueUsers(logs: LogEntry[]): string[]
  
  /**
   * Search logs by query string
   * @param logs - Array to search
   * @param query - Search query
   * @returns Filtered array of matching logs
   */
  static searchLogs(logs: LogEntry[], query: string): LogEntry[]
  
  /**
   * Filter logs by severity level
   * @param logs - Array to filter
   * @param level - Single level or array of levels
   * @returns Filtered array
   */
  static filterByLevel(logs: LogEntry[], level: LogLevel | LogLevel[]): LogEntry[]
  
  /**
   * Group logs by any field
   * @param logs - Array to group
   * @param key - Field to group by
   * @returns Map of grouped logs
   */
  static groupLogs<K extends keyof LogEntry>(
    logs: LogEntry[], 
    key: K
  ): Map<any, LogEntry[]>
}
```

#### Usage Example

```typescript
import LogService from '@services/logService'

// Parse a file
const logs = LogService.parseLogContent(fileContent, 'app.log')

// Get metrics
const metrics = LogService.calculateMetrics(logs)
console.log(`Error rate: ${metrics.errorRate}%`)

// Search logs
const errors = LogService.filterByLevel(logs, 'ERROR')
const results = LogService.searchLogs(errors, 'database')
```

---

### `AnalyticsService`

Advanced analytics and insights service.

#### Methods

```typescript
class AnalyticsService {
  /**
   * Calculate hourly trends with error counts
   */
  static calculateHourlyTrends(
    logs: LogEntry[]
  ): Array<{ hour: string; count: number; errors: number; warnings: number }>
  
  /**
   * Get success/failure/warning breakdown
   */
  static calculateSuccessRate(
    logs: LogEntry[]
  ): { success: number; failure: number; warning: number }
  
  /**
   * Detect anomalous patterns in logs
   */
  static detectAnomalies(
    logs: LogEntry[]
  ): Array<{ pattern: string; frequency: number; isAnomaly: boolean }>
  
  /**
   * Calculate API performance metrics
   */
  static calculateAPIMetrics(
    logs: LogEntry[]
  ): Record<string, { avg: number; min: number; max: number }>
  
  /**
   * Get most common error messages
   */
  static getTopErrors(
    logs: LogEntry[], 
    limit?: number
  ): Array<{ message: string; count: number }>
  
  /**
   * Get user activity distribution
   */
  static getUserActivity(
    logs: LogEntry[]
  ): Array<{ userId: string; count: number; percentage: number }>
  
  /**
   * Predict failure patterns and risk scores
   */
  static predictFailures(
    logs: LogEntry[]
  ): Array<{ pattern: string; riskScore: number }>
}
```

#### Usage Example

```typescript
import AnalyticsService from '@services/analyticsService'

// Get trends
const trends = AnalyticsService.calculateHourlyTrends(logs)
// Use with chart

// Detect issues
const anomalies = AnalyticsService.detectAnomalies(logs)
anomalies.forEach((a) => console.log(`Anomaly: ${a.pattern}`))

// Risk assessment
const risks = AnalyticsService.predictFailures(logs)
const criticalRisks = risks.filter((r) => r.riskScore > 70)
```

---

## 🪝 Custom Hooks

### `useLogParser`

File parsing hook with Web Worker support.

```typescript
function useLogParser() {
  /**
   * Parse a single file
   * @param file - File object to parse
   * @returns Promise resolving to parsed logs
   */
  async parseFile(file: File): Promise<ParsedLog[]>
  
  /**
   * Parse large file in chunks
   * @param file - File to parse
   * @param chunkSize - Size of each chunk (default 1MB)
   * @returns Promise resolving to all parsed logs
   */
  async parseLargeFile(file: File, chunkSize?: number): Promise<ParsedLog[]>
}
```

#### Usage Example

```typescript
function FileUpload() {
  const { parseFile, parseLargeFile } = useLogParser()
  
  const handleFileSelect = async (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      // Use chunked parsing for large files
      const logs = await parseLargeFile(file)
    } else {
      const logs = await parseFile(file)
    }
  }
}
```

---

### `useLogFilter`

Advanced filtering hook.

```typescript
function useLogFilter() {
  /**
   * Filter logs by severity level(s)
   */
  filterByLevel(level: LogLevel | LogLevel[]): void
  
  /**
   * Filter logs by date range
   */
  filterByDateRange(startDate: Date | null, endDate: Date | null): void
  
  /**
   * Clear all active filters
   */
  clearFilters(): void
  
  /**
   * Get count of filtered logs
   */
  getFilteredCount(): number
  
  /**
   * Get list of active filters
   */
  getActiveFilters(): string[]
}
```

#### Usage Example

```typescript
function FilterPanel() {
  const { filterByLevel, clearFilters, getActiveFilters } = useLogFilter()
  
  return (
    <div>
      <button onClick={() => filterByLevel(['ERROR', 'WARNING'])}>
        Show Errors & Warnings
      </button>
      <button onClick={clearFilters}>Clear All</button>
      <p>Active: {getActiveFilters().join(', ')}</p>
    </div>
  )
}
```

---

## 📊 Type Definitions

### Core Types

```typescript
// Log entry
interface LogEntry {
  id: string
  timestamp: Date
  level: LogLevel
  userId: string
  message: string
  source?: string
  metadata?: Record<string, unknown>
  occurrences?: number
}

// Parsed log (from file)
interface ParsedLog extends LogEntry {
  rawLine: string
  parsedAt: Date
}

// Dashboard metrics
interface DashboardMetrics {
  totalLogs: number
  uniqueUsers: number
  errorRate: number
  warningRate: number
  debugRate: number
  successRate: number
  avgResponseTime: number
  peakLoadTime?: Date
  timeRange: { start: Date; end: Date }
}

// Filter object
interface LogFilters {
  userId?: string
  level?: LogLevel | LogLevel[]
  startDate?: Date
  endDate?: Date
  searchQuery?: string
  source?: string
}

// User statistics
interface UserStat {
  userId: string
  totalLogs: number
  errorCount: number
  warningCount: number
  debugCount: number
  infoCount: number
  firstSeen: Date
  lastSeen: Date
  avgResponseTime?: number
}
```

---

## 🔌 Web Worker

### LogParser Worker

Async log parsing to prevent UI blocking.

```typescript
// Send message to worker
const worker = new Worker(
  new URL('./logParser.worker.ts', import.meta.url),
  { type: 'module' }
)

// Send data to worker
worker.postMessage({
  fileContent: string,
  fileName: string
})

// Receive results
worker.onmessage = (event) => {
  const { success, logs, error } = event.data
  if (success) {
    console.log(`Parsed ${logs.length} log entries`)
  }
}
```

---

## 🛠️ Utility Functions

### Formatters

```typescript
// Format bytes to human-readable size
formatBytes(bytes: number): string
// "1.5 MB"

// Format date
formatDate(date: Date | string, format?: 'short' | 'long' | 'iso'): string
// "Jan 15, 2024, 10:30 AM"

// Format time duration
formatTime(ms: number): string
// "5.2s"

// Format as percentage
formatPercentage(value: number, decimals?: number): string
// "45.2%"

// Highlight text matching query
highlight(text: string, query: string): string[]

// Debounce function
debounce<T>(func: T, wait: number): (...args) => void

// Throttle function
throttle<T>(func: T, limit: number): (...args) => void

// Clamp value between min/max
clamp(value: number, min: number, max: number): number

// Group array by key
groupBy<T>(arr: T[], key: (item: T) => any): Record<any, T[]>

// Get unique items
unique<T>(arr: T[], key?: (item: T) => any): T[]

// Generate unique ID
generateId(prefix?: string): string
```

### Validators

```typescript
// Validate log file
validateLogFile(file: File): { valid: boolean; error?: string }

// Check if line looks like a valid log
isValidLogLine(line: string): boolean

// Validate search query
validateSearchQuery(query: string): { valid: boolean; error?: string }

// Validate date range
validateDateRange(
  startDate: Date | null, 
  endDate: Date | null
): { valid: boolean; error?: string }

// Sanitize user input
sanitizeInput(input: string): string
```

---

## 🎯 Component Props

### FileDropzone

No props (uses store)

```typescript
<FileDropzone />
```

### UserSelector

No props (uses store)

```typescript
<UserSelector />
```

### LogSearch

No props (uses store)

```typescript
<LogSearch />
```

### LogTable

No props (uses store)

```typescript
<LogTable />
```

### MetricsDashboard

No props (uses store)

```typescript
<MetricsDashboard />
```

### SuccessRateChart

No props (uses store)

```typescript
<SuccessRateChart />
```

### APIPerformanceChart

No props (uses store)

```typescript
<APIPerformanceChart />
```

---

## 📡 Data Flow

```
File Upload
    ↓
FileDropzone (UI)
    ↓
useLogParser Hook
    ↓
Web Worker.parseLogContent()
    ↓
LogService Methods
    ↓
useLogStore.setters()
    ↓
Components Subscribe
    ↓
Re-render with New Data
```

---

## ⚙️ Configuration

### Environment Variables

```env
VITE_API_BASE_URL=https://api.example.com
VITE_LOG_RETENTION_DAYS=30
VITE_ANALYTICS_ENABLED=true
VITE_ENABLE_WORKER=true
```

### Paths (tsconfig.json)

```json
{
  "paths": {
    "@/*": ["src/*"],
    "@features/*": ["src/features/*"],
    "@stores/*": ["src/stores/*"],
    "@services/*": ["src/services/*"],
    "@types/*": ["src/types/*"],
    "@utils/*": ["src/utils/*"]
  }
}
```

---

## 🔒 Error Handling

All services return errors through:

1. **LogStore**
   ```typescript
   const { error, setError } = useLogStore()
   // Check error state in UI
   ```

2. **Exceptions**
   ```typescript
   try {
     const logs = await parseFile(file)
   } catch (error) {
     console.error('Parse failed:', error.message)
   }
   ```

3. **User Feedback**
   ```typescript
   message.error('Failed to upload file')
   ```

---

## 📝 Examples

### Complete Upload Flow

```typescript
import { useLogParser } from '@features/file-upload/hooks/useLogParser'
import useLogStore from '@stores/logStore'

function UploadExample() {
  const { parseFile } = useLogParser()
  const { metrics, isProcessing, error } = useLogStore()
  
  const handleUpload = async (file: File) => {
    try {
      const logs = await parseFile(file)
      console.log(`Uploaded ${logs.length} logs`)
    } catch (err) {
      console.error('Upload failed:', err)
    }
  }
  
  return (
    <div>
      {isProcessing && <p>Processing...</p>}
      {error && <p className='error'>{error}</p>}
      {metrics && <p>Success rate: {metrics.successRate.toFixed(1)}%</p>}
    </div>
  )
}
```

### Filter and Search

```typescript
function SearchExample() {
  const { setSearchQuery, applyFilters } = useLogStore()
  const { filterByLevel } = useLogFilter()
  
  const handleFilter = () => {
    filterByLevel(['ERROR', 'WARNING'])  // By level
    setSearchQuery('database')             // By text
    applyFilters()                         // Apply all
  }
  
  return <button onClick={handleFilter}>Filter</button>
}
```

---

**For more examples, check the component files in `src/features/`**
