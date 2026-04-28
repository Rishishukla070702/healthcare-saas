import { AlertCircle, CheckCircle, Info, AlertTriangle, Check } from 'lucide-react';
import { useNotificationStore } from '../stores/notificationStore';

const typeIcons = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
};

const typeColors = {
  info: '#3b82f6',
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',
};

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

interface Props {
  onClose: () => void;
}

export default function NotificationPanel({ onClose }: Props) {
  const { notifications, markAsRead, markAllAsRead, unreadCount } = useNotificationStore();

  return (
    <div className="notif-panel">
      <div className="notif-panel-header">
        <h3>Notifications</h3>
        {unreadCount() > 0 && (
          <button className="mark-all-btn" onClick={markAllAsRead}>
            <Check size={14} /> Mark all read
          </button>
        )}
      </div>
      <div className="notif-list">
        {notifications.length === 0 ? (
          <p className="notif-empty">No notifications</p>
        ) : (
          notifications.map((notif) => {
            const Icon = typeIcons[notif.type];
            return (
              <div
                key={notif.id}
                className={`notif-item ${!notif.read ? 'unread' : ''}`}
                onClick={() => markAsRead(notif.id)}
              >
                <div
                  className="notif-icon"
                  style={{ color: typeColors[notif.type] }}
                >
                  <Icon size={18} />
                </div>
                <div className="notif-content">
                  <p className="notif-title">{notif.title}</p>
                  <p className="notif-message">{notif.message}</p>
                  <span className="notif-time">{timeAgo(notif.timestamp)}</span>
                </div>
                {!notif.read && <div className="notif-dot" />}
              </div>
            );
          })
        )}
      </div>
      <button className="notif-panel-close" onClick={onClose}>
        Close
      </button>
    </div>
  );
}
