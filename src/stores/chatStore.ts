import { create } from 'zustand'
import type { ChatMessage, ChatSession } from 'src/types/chat.types'

export interface ChatState {
  messages: ChatMessage[]
  currentSessionId: string | null
  isLoading: boolean
  error: string | null

  // Actions
  addMessage: (message: ChatMessage) => void
  updateMessage: (id: string, content: string, isLoading?: boolean) => void
  setMessages: (messages: ChatMessage[]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearMessages: () => void
  setCurrentSessionId: (id: string | null) => void
}

const useChatStore = create<ChatState>((set) => ({
  messages: [],
  currentSessionId: null,
  isLoading: false,
  error: null,

  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),

  updateMessage: (id, content, isLoading) =>
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === id ? { ...msg, content, isLoading: isLoading ?? false } : msg
      ),
    })),

  setMessages: (messages) => set({ messages }),

  setLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),

  clearMessages: () => set({ messages: [] }),

  setCurrentSessionId: (id) => set({ currentSessionId: id }),
}))

export default useChatStore
