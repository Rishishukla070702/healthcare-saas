import { create } from 'zustand';
import type { Notification } from '../types';

interface NotificationState {
  notifications: Notification[];
  permission: NotificationPermission;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  unreadCount: () => number;
  requestPermission: () => Promise<void>;
  sendBrowserNotification: (title: string, body: string) => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [
    {
      id: '1',
      title: 'Critical Alert',
      message: 'Patient James Wilson (P002) vitals are deteriorating. Immediate attention required.',
      type: 'error',
      timestamp: new Date(Date.now() - 5 * 60000),
      read: false,
    },
    {
      id: '2',
      title: 'Appointment Reminder',
      message: 'You have 3 appointments scheduled for this afternoon.',
      type: 'info',
      timestamp: new Date(Date.now() - 30 * 60000),
      read: false,
    },
    {
      id: '3',
      title: 'Lab Results Ready',
      message: 'Lab results for Maria Garcia (P003) are now available.',
      type: 'success',
      timestamp: new Date(Date.now() - 2 * 3600000),
      read: false,
    },
    {
      id: '4',
      title: 'System Maintenance',
      message: 'Scheduled maintenance tonight at 11 PM EST. Expected downtime: 30 minutes.',
      type: 'warning',
      timestamp: new Date(Date.now() - 5 * 3600000),
      read: true,
    },
  ],
  permission: typeof Notification !== 'undefined' ? Notification.permission : 'default',

  addNotification: (notification) => {
    const newNotification: Notification = {
      ...notification,
      id: crypto.randomUUID(),
      timestamp: new Date(),
      read: false,
    };
    set((state) => ({
      notifications: [newNotification, ...state.notifications],
    }));
  },

  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),

  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),

  unreadCount: () => get().notifications.filter((n) => !n.read).length,

  requestPermission: async () => {
    if (typeof Notification === 'undefined') return;
    const permission = await Notification.requestPermission();
    set({ permission });
  },

  sendBrowserNotification: (title: string, body: string) => {
    const { permission } = get();
    if (permission === 'granted' && typeof Notification !== 'undefined') {
      new Notification(title, {
        body,
        icon: '/favicon.svg',
      });
    }
    get().addNotification({
      title,
      message: body,
      type: 'info',
    });
  },
}));
