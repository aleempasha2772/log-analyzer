import { create } from 'zustand';
const useChatStore = create((set) => ({
    messages: [],
    currentSessionId: null,
    isLoading: false,
    error: null,
    addMessage: (message) => set((state) => ({
        messages: [...state.messages, message],
    })),
    updateMessage: (id, content, isLoading) => set((state) => ({
        messages: state.messages.map((msg) => msg.id === id ? { ...msg, content, isLoading: isLoading ?? false } : msg),
    })),
    setMessages: (messages) => set({ messages }),
    setLoading: (loading) => set({ isLoading: loading }),
    setError: (error) => set({ error }),
    clearMessages: () => set({ messages: [] }),
    setCurrentSessionId: (id) => set({ currentSessionId: id }),
}));
export default useChatStore;
//# sourceMappingURL=chatStore.js.map