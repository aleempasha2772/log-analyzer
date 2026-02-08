import type { LogEntry } from 'src/types/log.types';
export declare class AnalyticsService {
    /**
     * Calculate hourly statistics for trend analysis
     */
    static calculateHourlyTrends(logs: LogEntry[]): Array<{
        hour: string;
        count: number;
        errors: number;
        warnings: number;
    }>;
    /**
     * Calculate success rate by endpoint or user
     */
    static calculateSuccessRate(logs: LogEntry[]): {
        success: number;
        failure: number;
        warning: number;
    };
    /**
     * Detect anomalies in log patterns
     */
    static detectAnomalies(logs: LogEntry[]): Array<{
        pattern: string;
        frequency: number;
        isAnomaly: boolean;
    }>;
    /**
     * Calculate API performance metrics
     */
    static calculateAPIMetrics(logs: LogEntry[]): Record<string, {
        avg: number;
        min: number;
        max: number;
    }>;
    /**
     * Get top error messages
     */
    static getTopErrors(logs: LogEntry[], limit?: number): Array<{
        message: string;
        count: number;
    }>;
    /**
     * Calculate user activity distribution
     */
    static getUserActivity(logs: LogEntry[]): Array<{
        userId: string;
        count: number;
        percentage: number;
    }>;
    /**
     * Predict failure patterns
     */
    static predictFailures(logs: LogEntry[]): Array<{
        pattern: string;
        riskScore: number;
    }>;
}
export default AnalyticsService;
//# sourceMappingURL=analyticsService.d.ts.map