import { Phone, Mail, Calendar } from 'lucide-react';
import type { Patient } from '../types';
import StatusBadge from './StatusBadge';

interface Props {
  patient: Patient;
}

export default function PatientCard({ patient }: Props) {
  return (
    <div className="patient-card">
      <div className="patient-card-header">
        <div className="patient-avatar">{patient.avatar}</div>
        <div className="patient-header-info">
          <h3>{patient.name}</h3>
          <span className="patient-id">{patient.id}</span>
        </div>
        <StatusBadge status={patient.status} />
      </div>
      <div className="patient-card-body">
        <div className="patient-detail">
          <span className="detail-label">Condition</span>
          <span className="detail-value">{patient.condition}</span>
        </div>
        <div className="patient-detail">
          <span className="detail-label">Department</span>
          <span className="detail-value">{patient.department}</span>
        </div>
        <div className="patient-detail">
          <span className="detail-label">Doctor</span>
          <span className="detail-value">{patient.doctor}</span>
        </div>
        <div className="patient-detail">
          <span className="detail-label">Blood Type</span>
          <span className="detail-value">{patient.bloodType}</span>
        </div>
      </div>
      <div className="patient-card-footer">
        <span className="patient-contact">
          <Phone size={14} /> {patient.phone}
        </span>
        <span className="patient-contact">
          <Mail size={14} /> {patient.email}
        </span>
        <span className="patient-contact">
          <Calendar size={14} /> Last visit: {patient.lastVisit}
        </span>
      </div>
    </div>
  );
}
