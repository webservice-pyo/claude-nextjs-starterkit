import { create } from "zustand"
import { persist } from "zustand/middleware"

// 앱 상태 타입
interface AppState {
  // UI 상태
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void

  // 사용자 정보
  user: { id: string; name: string; email: string } | null
  setUser: (user: AppState["user"]) => void

  // 알림
  notifications: Array<{
    id: string
    message: string
    type: "success" | "error" | "info"
  }>
  addNotification: (message: string, type: "success" | "error" | "info") => void
  removeNotification: (id: string) => void

  // 리셋
  reset: () => void
}

// 기본 상태
const initialState = {
  sidebarOpen: true,
  user: null,
  notifications: [],
}

// Zustand 스토어
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      ...initialState,

      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      setUser: (user) => set({ user }),

      addNotification: (message, type) =>
        set((state) => ({
          notifications: [
            ...state.notifications,
            {
              id: Date.now().toString(),
              message,
              type,
            },
          ],
        })),

      removeNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),

      reset: () => set(initialState),
    }),
    {
      name: "app-store", // localStorage 키
      version: 1,
    }
  )
)
