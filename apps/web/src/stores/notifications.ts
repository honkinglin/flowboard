import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number; // in milliseconds, 0 means no auto-dismiss
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface NotificationState {
  notifications: Notification[];
  
  // Actions
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
  
  // Convenience methods
  success: (title: string, message?: string, duration?: number) => void;
  error: (title: string, message?: string, duration?: number) => void;
  warning: (title: string, message?: string, duration?: number) => void;
  info: (title: string, message?: string, duration?: number) => void;
}

export const useNotificationStore = create<NotificationState>()(
  devtools(
    (set, get) => ({
      notifications: [],

      addNotification: (notification) => {
        const id = Math.random().toString(36).substring(2, 9);
        const newNotification: Notification = {
          ...notification,
          id,
          duration: notification.duration ?? 5000, // Default 5 seconds
        };

        set(state => ({
          notifications: [...state.notifications, newNotification]
        }));

        // Auto-dismiss if duration is set
        if (newNotification.duration && newNotification.duration > 0) {
          setTimeout(() => {
            get().removeNotification(id);
          }, newNotification.duration);
        }
      },

      removeNotification: (id) => {
        set(state => ({
          notifications: state.notifications.filter(n => n.id !== id)
        }));
      },

      clearAll: () => {
        set({ notifications: [] });
      },

      success: (title, message, duration) => {
        get().addNotification({ type: 'success', title, message, duration });
      },

      error: (title, message, duration) => {
        get().addNotification({ type: 'error', title, message, duration });
      },

      warning: (title, message, duration) => {
        get().addNotification({ type: 'warning', title, message, duration });
      },

      info: (title, message, duration) => {
        get().addNotification({ type: 'info', title, message, duration });
      },
    }),
    {
      name: 'notifications-store',
    }
  )
);
