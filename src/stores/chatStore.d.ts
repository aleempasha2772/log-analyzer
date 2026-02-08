import type { ChatMessage } from 'src/types/chat.types';
export interface ChatState {
    messages: ChatMessage[];
    currentSessionId: string | null;
    isLoading: boolean;
    error: string | null;
    addMessage: (message: ChatMessage) => void;
    updateMessage: (id: string, content: string, isLoading?: boolean) => void;
    setMessages: (messages: ChatMessage[]) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    clearMessages: () => void;
    setCurrentSessionId: (id: string | null) => void;
}
declare const useChatStore: import("zustand").UseBoundStore<import("zustand").StoreApi<ChatState>>;
export default useChatStore;
//# sourceMappingURL=chatStore.d.ts.map