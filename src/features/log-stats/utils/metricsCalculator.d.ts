import type { LogEntry, LogLevel } from 'src/types/log.types';
export declare class MetricsCalculator {
    /**
     * Calculate error rate percentage
     */
    static calculateErrorRate(logs: LogEntry[]): number;
    /**
     * Calculate success rate percentage
     */
    static calculateSuccessRate(logs: LogEntry[]): number;
    /**
     * Calculate warning rate percentage
     */
    static calculateWarningRate(logs: LogEntry[]): number;
    /**
     * Get count of logs by level
     */
    static getCountByLevel(logs: LogEntry[]): Record<LogLevel, number>;
    /**
     * Calculate peak activity time
     */
    static calculatePeakActivityTime(logs: LogEntry[]): Date | null;
    /**
     * Calculate average response time (mock - would need response time data)
     */
    static calculateAvgResponseTime(logs: LogEntry[]): number;
    /**
     * Get most common error message
     */
    static getMostCommonError(logs: LogEntry[]): string | null;
    /**
     * Calculate time spent per user
     */
    static getTimeSpentPerUser(logs: LogEntry[]): Record<string, number>;
}
export default MetricsCalculator;
//# sourceMappingURL=metricsCalculator.d.ts.map