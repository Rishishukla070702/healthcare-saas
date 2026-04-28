export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  email: string;
  phone: string;
  condition: string;
  status: 'Active' | 'Recovered' | 'Critical' | 'Under Observation';
  admissionDate: string;
  doctor: string;
  department: string;
  avatar: string;
  bloodType: string;
  lastVisit: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: Date;
  read: boolean;
}

export interface DashboardStats {
  totalPatients: number;
  activeCases: number;
  recoveredToday: number;
  criticalCases: number;
  appointmentsToday: number;
  revenue: number;
}

export type ViewMode = 'grid' | 'list';
