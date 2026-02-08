import { LogEntry, LogFilters, DashboardMetrics, UserStat } from './log.types';
export interface APIResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    timestamp: Date;
}
export interface FileUploadResponse {
    fileId: string;
    fileName: string;
    size: number;
    lineCount: number;
    parsedCount: number;
    errors: string[];
}
export interface SearchQuery {
    q: string;
    filters?: LogFilters;
    limit?: number;
    offset?: number;
}
export interface SearchResponse {
    results: LogEntry[];
    total: number;
    executionTime: number;
}
export interface MetricsResponse {
    metrics: DashboardMetrics;
    timeRange: {
        start: Date;
        end: Date;
    };
    generatedAt: Date;
}
export interface UserStatsResponse {
    stats: UserStat[];
    totalUsers: number;
    generatedAt: Date;
}
export interface ErrorResponse {
    code: string;
    message: string;
    details?: Record<string, unknown>;
    timestamp: Date;
}
//# sourceMappingURL=api.types.d.ts.map