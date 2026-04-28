import type { Patient } from '../types';
import StatusBadge from './StatusBadge';

interface Props {
  patient: Patient;
}

export default function PatientRow({ patient }: Props) {
  return (
    <tr className="patient-row">
      <td>
        <div className="patient-row-name">
          <div className="patient-avatar-sm">{patient.avatar}</div>
          <div>
            <span className="row-name">{patient.name}</span>
            <span className="row-id">{patient.id}</span>
          </div>
        </div>
      </td>
      <td>{patient.age}</td>
      <td>{patient.gender}</td>
      <td>{patient.condition}</td>
      <td>{patient.department}</td>
      <td>{patient.doctor}</td>
      <td><StatusBadge status={patient.status} /></td>
      <td>{patient.lastVisit}</td>
    </tr>
  );
}
