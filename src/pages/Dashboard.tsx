import {
  Users,
  Activity,
  HeartPulse,
  AlertTriangle,
  CalendarCheck,
  DollarSign,
  TrendingUp,
  Bell,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { dashboardStats, monthlyData, patients } from '../data/patients';
import { useNotificationStore } from '../stores/notificationStore';
import StatusBadge from '../components/StatusBadge';

const stats = [
  {
    label: 'Total Patients',
    value: dashboardStats.totalPatients.toLocaleString(),
    change: 12.5,
    icon: Users,
    color: '#6366f1',
    bg: '#eef2ff',
  },
  {
    label: 'Active Cases',
    value: dashboardStats.activeCases.toLocaleString(),
    change: -3.2,
    icon: Activity,
    color: '#22c55e',
    bg: '#f0fdf4',
  },
  {
    label: 'Recovered Today',
    value: dashboardStats.recoveredToday.toString(),
    change: 8.1,
    icon: HeartPulse,
    color: '#3b82f6',
    bg: '#eff6ff',
  },
  {
    label: 'Critical Cases',
    value: dashboardStats.criticalCases.toString(),
    change: -5.4,
    icon: AlertTriangle,
    color: '#ef4444',
    bg: '#fef2f2',
  },
  {
    label: 'Appointments Today',
    value: dashboardStats.appointmentsToday.toString(),
    change: 15.3,
    icon: CalendarCheck,
    color: '#f59e0b',
    bg: '#fffbeb',
  },
  {
    label: 'Monthly Revenue',
    value: `$${(dashboardStats.revenue / 1000).toFixed(0)}K`,
    change: 9.7,
    icon: DollarSign,
    color: '#8b5cf6',
    bg: '#f5f3ff',
  },
];

export default function Dashboard() {
  const { sendBrowserNotification, requestPermission, permission } =
    useNotificationStore();

  const handleTestNotification = async () => {
    if (permission !== 'granted') {
      await requestPermission();
    }
    sendBrowserNotification(
      'New Appointment',
      'Patient Sarah Johnson has a checkup scheduled at 2:30 PM today.'
    );
  };

  const recentPatients = patients.slice(0, 5);

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back. Here's your healthcare overview.</p>
        </div>
        <button className="btn btn-primary" onClick={handleTestNotification}>
          <Bell size={16} /> Test Notification
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: stat.bg }}>
              <stat.icon size={22} style={{ color: stat.color }} />
            </div>
            <div className="stat-info">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
              <span className={`stat-change ${stat.change >= 0 ? 'positive' : 'negative'}`}>
                <TrendingUp size={14} />
                {stat.change >= 0 ? '+' : ''}
                {stat.change}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-charts">
        <div className="chart-card">
          <h2>Patient Admissions</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                }}
              />
              <Area
                type="monotone"
                dataKey="patients"
                stroke="#6366f1"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPatients)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2>Recent Patients</h2>
          <div className="recent-patients-list">
            {recentPatients.map((patient) => (
              <div key={patient.id} className="recent-patient-item">
                <div className="patient-avatar-sm">{patient.avatar}</div>
                <div className="recent-patient-info">
                  <span className="recent-patient-name">{patient.name}</span>
                  <span className="recent-patient-condition">{patient.condition}</span>
                </div>
                <StatusBadge status={patient.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
