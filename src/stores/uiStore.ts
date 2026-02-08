import { create } from 'zustand'

export interface UIState {
  // Theme
  isDarkMode: boolean
  setDarkMode: (dark: boolean) => void

  // Navigation
  activeTab: string
  setActiveTab: (tab: string) => void

  // Modal states
  isFileUploadModalVisible: boolean
  setFileUploadModalVisible: (visible: boolean) => void

  isLogDetailPanelVisible: boolean
  setLogDetailPanelVisible: (visible: boolean) => void

  // Sidebar
  isSidebarCollapsed: boolean
  setSidebarCollapsed: (collapsed: boolean) => void

  // View preferences
  logsPerPage: number
  setLogsPerPage: (count: number) => void

  selectedLogId: string | null
  setSelectedLogId: (id: string | null) => void

  // Notifications
  notifications: Array<{ id: string; message: string; type: 'success' | 'error' | 'warning' | 'info' }>
  addNotification: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void
  removeNotification: (id: string) => void
  clearNotifications: () => void
}

const useUIStore = create<UIState>((set) => ({
  isDarkMode: true,
  setDarkMode: (dark) => set({ isDarkMode: dark }),

  activeTab: 'trace',
  setActiveTab: (tab) => set({ activeTab: tab }),

  isFileUploadModalVisible: false,
  setFileUploadModalVisible: (visible) => set({ isFileUploadModalVisible: visible }),

  isLogDetailPanelVisible: false,
  setLogDetailPanelVisible: (visible) => set({ isLogDetailPanelVisible: visible }),

  isSidebarCollapsed: false,
  setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),

  logsPerPage: 100,
  setLogsPerPage: (count) => set({ logsPerPage: count }),

  selectedLogId: null,
  setSelectedLogId: (id) => set({ selectedLogId: id }),

  notifications: [],
  addNotification: (message, type) =>
    set((state) => ({
      notifications: [
        ...state.notifications,
        {
          id: `${Date.now()}-${Math.random()}`,
          message,
          type,
        },
      ],
    })),

  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),

  clearNotifications: () => set({ notifications: [] }),
}))

export default useUIStore
