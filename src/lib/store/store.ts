import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  permissions?: string[];
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          // This would be replaced with an actual API call
          // Mock authentication for now
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Simulate successful login
          set({
            user: {
              id: '1',
              name: 'John Doe',
              email: email,
              role: 'admin',
              avatar: '/placeholder-avatar.jpg',
              permissions: ['view_dashboard', 'manage_users'],
            },
            accessToken: 'mock-jwt-token',
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: () => {
        set({ user: null, accessToken: null });
      },

      refreshToken: async () => {
        set({ isLoading: true });
        try {
          // Mock token refresh
          await new Promise(resolve => setTimeout(resolve, 500));
          set({
            accessToken: 'refreshed-mock-jwt-token',
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
    }),
    {
      name: 'lms-auth-storage',
    }
  )
);

interface ThemeState {
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'lms-theme-storage',
    }
  )
);

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'read' | 'date'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  date: Date;
}

export const useNotificationStore = create<NotificationState>()((set) => ({
  notifications: [],
  unreadCount: 0,
  
  addNotification: (notification) => set((state) => {
    const newNotification = {
      id: Date.now().toString(),
      ...notification,
      read: false,
      date: new Date(),
    };
    
    return {
      notifications: [newNotification, ...state.notifications],
      unreadCount: state.unreadCount + 1,
    };
  }),
  
  markAsRead: (id) => set((state) => {
    const notifications = state.notifications.map((notification) =>
      notification.id === id ? { ...notification, read: true } : notification
    );
    
    const unreadCount = notifications.filter((notification) => !notification.read).length;
    
    return { notifications, unreadCount };
  }),
  
  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map((notification) => ({
      ...notification,
      read: true,
    })),
    unreadCount: 0,
  })),
  
  removeNotification: (id) => set((state) => {
    const notifications = state.notifications.filter(
      (notification) => notification.id !== id
    );
    
    const unreadCount = notifications.filter((notification) => !notification.read).length;
    
    return { notifications, unreadCount };
  }),
  
  clearAll: () => set({ notifications: [], unreadCount: 0 }),
}));
