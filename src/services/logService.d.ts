import type { LogEntry, ParsedLog, UserStat, DashboardMetrics, LogLevel } from 'src/types/log.types';
export declare class LogService {
    /**
     * Parse raw log file content into structured LogEntry objects
     */
    /**
     * Parse raw log file content into structured LogEntry objects
     */
    static parseLogContent(content: string, fileName: string): ParsedLog[];
    /**
     * Calculate statistics from parsed logs
     */
    static calculateUserStats(logs: LogEntry[]): UserStat[];
    /**
     * Calculate dashboard metrics from logs
     */
    static calculateMetrics(logs: LogEntry[]): DashboardMetrics;
    /**
     * Get unique users from logs (excluding invalid/system user IDs)
     */
    static getUniqueUsers(logs: LogEntry[]): string[];
    /**
     * Search logs with query
     */
    static searchLogs(logs: LogEntry[], query: string): LogEntry[];
    /**
     * Filter logs by level
     */
    static filterByLevel(logs: LogEntry[], level: LogLevel | LogLevel[]): LogEntry[];
    /**
     * Group logs by a specific field
     */
    static groupLogs<K extends keyof LogEntry>(logs: LogEntry[], key: K): Map<any, LogEntry[]>;
}
export default LogService;
//# sourceMappingURL=logService.d.ts.map