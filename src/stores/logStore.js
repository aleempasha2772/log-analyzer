import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
const useLogStore = create()(subscribeWithSelector((set, get) => ({
    rawLogs: [],
    parsedLogs: [],
    userStats: [],
    metrics: null,
    filteredLogs: [],
    currentLogFile: null,
    filters: {},
    searchQuery: '',
    selectedUserId: null,
    isLoading: false,
    isProcessing: false,
    error: null,
    uploadProgress: 0,
    setRawLogs: (logs) => set({ rawLogs: logs }),
    setParsedLogs: (logs) => set({ parsedLogs: logs }),
    setUserStats: (stats) => set({ userStats: stats }),
    setMetrics: (metrics) => set({ metrics }),
    setCurrentLogFile: (file) => set({ currentLogFile: file }),
    setFilters: (newFilters) => {
        const state = get();
        set({ filters: { ...state.filters, ...newFilters } });
    },
    setSearchQuery: (query) => set({ searchQuery: query }),
    setSelectedUserId: (userId) => set({ selectedUserId: userId }),
    applyFilters: () => {
        const state = get();
        let filtered = [...state.rawLogs];
        // Filter by userId
        if (state.selectedUserId) {
            filtered = filtered.filter((log) => log.userId === state.selectedUserId);
        }
        // Filter by level
        if (state.filters.level) {
            const levels = Array.isArray(state.filters.level) ? state.filters.level : [state.filters.level];
            filtered = filtered.filter((log) => levels.includes(log.level));
        }
        // Filter by date range
        if (state.filters.startDate) {
            filtered = filtered.filter((log) => log.timestamp >= state.filters.startDate);
        }
        if (state.filters.endDate) {
            filtered = filtered.filter((log) => log.timestamp <= state.filters.endDate);
        }
        // Filter by search query
        if (state.searchQuery) {
            const query = state.searchQuery.toLowerCase();
            filtered = filtered.filter((log) => log.message.toLowerCase().includes(query) ||
                log.userId.toLowerCase().includes(query) ||
                log.source?.toLowerCase().includes(query));
        }
        set({ filteredLogs: filtered });
    },
    setLoading: (loading) => set({ isLoading: loading }),
    setProcessing: (processing) => set({ isProcessing: processing }),
    setError: (error) => set({ error }),
    setUploadProgress: (progress) => set({ uploadProgress: progress }),
    clearAll: () => {
        set({
            rawLogs: [],
            parsedLogs: [],
            userStats: [],
            metrics: null,
            filteredLogs: [],
            currentLogFile: null,
            filters: {},
            searchQuery: '',
            selectedUserId: null,
            isLoading: false,
            isProcessing: false,
            error: null,
            uploadProgress: 0,
        });
    },
    filterLogsByUserId: (userId) => {
        return get().rawLogs.filter((log) => log.userId === userId);
    },
    getLogsByLevel: (level) => {
        return get().rawLogs.filter((log) => log.level === level);
    },
    searchLogs: (query) => {
        if (!query)
            return get().rawLogs;
        const q = query.toLowerCase();
        return get().rawLogs.filter((log) => log.message.toLowerCase().includes(q) ||
            log.userId.toLowerCase().includes(q) ||
            log.source?.toLowerCase().includes(q));
    },
})));
export default useLogStore;
//# sourceMappingURL=logStore.js.map