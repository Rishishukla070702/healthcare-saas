import { Search, LayoutGrid, List, Filter } from 'lucide-react';
import { usePatientStore } from '../stores/patientStore';
import PatientCard from '../components/PatientCard';
import PatientRow from '../components/PatientRow';

const statuses = ['All', 'Active', 'Recovered', 'Critical', 'Under Observation'];
const departments = [
  'All',
  'Cardiology',
  'Neurology',
  'Pulmonology',
  'Endocrinology',
  'Rheumatology',
  'Nephrology',
];

export default function Patients() {
  const {
    viewMode,
    searchQuery,
    statusFilter,
    departmentFilter,
    setViewMode,
    setSearchQuery,
    setStatusFilter,
    setDepartmentFilter,
    getFilteredPatients,
  } = usePatientStore();

  const filtered = getFilteredPatients();

  return (
    <div className="patients-page">
      <div className="page-header">
        <div>
          <h1>Patients</h1>
          <p>{filtered.length} patient{filtered.length !== 1 ? 's' : ''} found</p>
        </div>
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
          >
            <LayoutGrid size={18} />
          </button>
          <button
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            aria-label="List view"
          >
            <List size={18} />
          </button>
        </div>
      </div>

      <div className="filters-bar">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search patients by name, ID, or condition..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <Filter size={16} />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            {statuses.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)}>
            {departments.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="patients-grid">
          {filtered.map((patient) => (
            <PatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      ) : (
        <div className="patients-table-wrapper">
          <table className="patients-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Condition</th>
                <th>Department</th>
                <th>Doctor</th>
                <th>Status</th>
                <th>Last Visit</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((patient) => (
                <PatientRow key={patient.id} patient={patient} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No patients match your filters.</p>
        </div>
      )}
    </div>
  );
}
