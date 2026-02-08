export interface UIState {
    isDarkMode: boolean;
    setDarkMode: (dark: boolean) => void;
    activeTab: string;
    setActiveTab: (tab: string) => void;
    isFileUploadModalVisible: boolean;
    setFileUploadModalVisible: (visible: boolean) => void;
    isLogDetailPanelVisible: boolean;
    setLogDetailPanelVisible: (visible: boolean) => void;
    isSidebarCollapsed: boolean;
    setSidebarCollapsed: (collapsed: boolean) => void;
    logsPerPage: number;
    setLogsPerPage: (count: number) => void;
    selectedLogId: string | null;
    setSelectedLogId: (id: string | null) => void;
    notifications: Array<{
        id: string;
        message: string;
        type: 'success' | 'error' | 'warning' | 'info';
    }>;
    addNotification: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
    removeNotification: (id: string) => void;
    clearNotifications: () => void;
}
declare const useUIStore: import("zustand").UseBoundStore<import("zustand").StoreApi<UIState>>;
export default useUIStore;
//# sourceMappingURL=uiStore.d.ts.map