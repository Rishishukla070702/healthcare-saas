import { create } from 'zustand';
import type { Patient, ViewMode } from '../types';
import { patients as mockPatients } from '../data/patients';

interface PatientState {
  patients: Patient[];
  viewMode: ViewMode;
  searchQuery: string;
  statusFilter: string;
  departmentFilter: string;
  setViewMode: (mode: ViewMode) => void;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: string) => void;
  setDepartmentFilter: (department: string) => void;
  getFilteredPatients: () => Patient[];
}

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: mockPatients,
  viewMode: 'grid',
  searchQuery: '',
  statusFilter: 'All',
  departmentFilter: 'All',

  setViewMode: (mode) => set({ viewMode: mode }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setStatusFilter: (status) => set({ statusFilter: status }),
  setDepartmentFilter: (department) => set({ departmentFilter: department }),

  getFilteredPatients: () => {
    const { patients, searchQuery, statusFilter, departmentFilter } = get();
    return patients.filter((p) => {
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.condition.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchesDept = departmentFilter === 'All' || p.department === departmentFilter;
      return matchesSearch && matchesStatus && matchesDept;
    });
  },
}));
