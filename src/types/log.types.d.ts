export type LogLevel = 'DEBUG' | 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL';
export interface LogEntry {
    id: string;
    timestamp: Date;
    level: LogLevel;
    userId: string;
    message: string;
    source?: string;
    metadata?: Record<string, unknown>;
    occurrences?: number;
}
export interface ParsedLog extends LogEntry {
    rawLine: string;
    parsedAt: Date;
}
export interface LogFile {
    id: string;
    name: string;
    size: number;
    uploadedAt: Date;
    lineCount: number;
    parsedLines: number;
}
export interface LogFilters {
    userId?: string;
    level?: LogLevel | LogLevel[];
    startDate?: Date;
    endDate?: Date;
    searchQuery?: string;
    source?: string;
}
export interface UserStat {
    userId: string;
    totalLogs: number;
    errorCount: number;
    warningCount: number;
    debugCount: number;
    infoCount: number;
    firstSeen: Date;
    lastSeen: Date;
    avgResponseTime?: number;
}
export interface DashboardMetrics {
    totalLogs: number;
    uniqueUsers: number;
    errorRate: number;
    warningRate: number;
    debugRate: number;
    successRate: number;
    avgResponseTime: number;
    peakLoadTime?: Date;
    timeRange: {
        start: Date;
        end: Date;
    };
}
export interface LogAnalysis {
    pattern: string;
    frequency: number;
    severity: LogLevel;
    affectedUsers: string[];
    timestamp: Date;
}
export interface Anomaly {
    id: string;
    type: 'spike' | 'drop' | 'pattern' | 'threshold';
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    detectedAt: Date;
    affectedMetric: string;
    value: number;
    expectedRange: [number, number];
}
export interface Alert {
    id: string;
    type: 'error' | 'warning' | 'anomaly' | 'threshold';
    title: string;
    message: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    timestamp: Date;
    status: 'active' | 'acknowledged' | 'resolved';
    sourceId?: string;
}
export interface Prediction {
    metric: string;
    forecastedValue: number;
    confidence: number;
    timestamp: Date;
    range: [number, number];
}
//# sourceMappingURL=log.types.d.ts.map