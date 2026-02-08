import { useCallback, useMemo } from 'react';
import useLogStore from '@stores/logStore';
export const useLogFilter = () => {
    const { rawLogs, filters, setFilters, applyFilters } = useLogStore();
    const filterByLevel = useCallback((level) => {
        setFilters({ level });
        applyFilters();
    }, [setFilters, applyFilters]);
    const filterByDateRange = useCallback((startDate, endDate) => {
        setFilters({ startDate: startDate || undefined, endDate: endDate || undefined });
        applyFilters();
    }, [setFilters, applyFilters]);
    const clearFilters = useCallback(() => {
        setFilters({});
        applyFilters();
    }, [setFilters, applyFilters]);
    const getFilteredCount = useMemo(() => {
        let count = rawLogs.length;
        if (filters.level) {
            const levels = Array.isArray(filters.level) ? filters.level : [filters.level];
            count = rawLogs.filter((log) => levels.includes(log.level)).length;
        }
        if (filters.startDate) {
            count = rawLogs.filter((log) => log.timestamp >= filters.startDate).length;
        }
        if (filters.endDate) {
            count = rawLogs.filter((log) => log.timestamp <= filters.endDate).length;
        }
        return count;
    }, [rawLogs, filters]);
    const getActiveFilters = useMemo(() => {
        const active = [];
        if (filters.level) {
            active.push(`Level: ${Array.isArray(filters.level) ? filters.level.join(', ') : filters.level}`);
        }
        if (filters.startDate) {
            active.push(`Start: ${filters.startDate.toLocaleDateString()}`);
        }
        if (filters.endDate) {
            active.push(`End: ${filters.endDate.toLocaleDateString()}`);
        }
        return active;
    }, [filters]);
    return {
        filterByLevel,
        filterByDateRange,
        clearFilters,
        getFilteredCount,
        getActiveFilters,
    };
};
//# sourceMappingURL=useLogFilter.js.map