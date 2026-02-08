import type { LogEntry, ParsedLog, UserStat, DashboardMetrics, LogFilters, LogFile } from 'src/types/log.types';
export interface LogState {
    rawLogs: LogEntry[];
    parsedLogs: ParsedLog[];
    userStats: UserStat[];
    metrics: DashboardMetrics | null;
    filteredLogs: LogEntry[];
    currentLogFile: LogFile | null;
    filters: LogFilters;
    searchQuery: string;
    selectedUserId: string | null;
    isLoading: boolean;
    isProcessing: boolean;
    error: string | null;
    uploadProgress: number;
    setRawLogs: (logs: LogEntry[]) => void;
    setParsedLogs: (logs: ParsedLog[]) => void;
    setUserStats: (stats: UserStat[]) => void;
    setMetrics: (metrics: DashboardMetrics) => void;
    setCurrentLogFile: (file: LogFile | null) => void;
    setFilters: (filters: Partial<LogFilters>) => void;
    setSearchQuery: (query: string) => void;
    setSelectedUserId: (userId: string | null) => void;
    applyFilters: () => void;
    setLoading: (loading: boolean) => void;
    setProcessing: (processing: boolean) => void;
    setError: (error: string | null) => void;
    setUploadProgress: (progress: number) => void;
    clearAll: () => void;
    filterLogsByUserId: (userId: string) => LogEntry[];
    getLogsByLevel: (level: string) => LogEntry[];
    searchLogs: (query: string) => LogEntry[];
}
declare const useLogStore: import("zustand").UseBoundStore<Omit<import("zustand").StoreApi<LogState>, "subscribe"> & {
    subscribe: {
        (listener: (selectedState: LogState, previousSelectedState: LogState) => void): () => void;
        <U>(selector: (state: LogState) => U, listener: (selectedState: U, previousSelectedState: U) => void, options?: {
            equalityFn?: (a: U, b: U) => boolean;
            fireImmediately?: boolean;
        }): () => void;
    };
}>;
export default useLogStore;
//# sourceMappingURL=logStore.d.ts.map