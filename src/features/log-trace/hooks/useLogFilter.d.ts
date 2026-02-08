import type { LogLevel } from 'src/types/log.types';
export declare const useLogFilter: () => {
    filterByLevel: (level: LogLevel | LogLevel[]) => void;
    filterByDateRange: (startDate: Date | null, endDate: Date | null) => void;
    clearFilters: () => void;
    getFilteredCount: number;
    getActiveFilters: any[];
};
//# sourceMappingURL=useLogFilter.d.ts.map