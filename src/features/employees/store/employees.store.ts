import { create } from 'zustand';
import type { Employee, EmployeeListQuery, EmployeeStatus } from '../types/employee.types';

export type StatusTab = EmployeeStatus | 'all';
export type SortKey = NonNullable<EmployeeListQuery['sort']>;

interface EmployeesUiState {
  page: number;
  pageSize: number;
  statusTab: StatusTab;
  sort: SortKey;
  search: string;
  deleteTarget: Employee | null;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  setStatusTab: (tab: StatusTab) => void;
  setSort: (sort: SortKey) => void;
  setSearch: (search: string) => void;
  openDelete: (employee: Employee) => void;
  closeDelete: () => void;
}

export const useEmployeesUi = create<EmployeesUiState>((set) => ({
  page: 1,
  pageSize: 10,
  statusTab: 'all',
  sort: 'name_asc',
  search: '',
  deleteTarget: null,
  setPage: (page) => set({ page }),
  setPageSize: (pageSize) => set({ pageSize, page: 1 }),
  setStatusTab: (statusTab) => set({ statusTab, page: 1 }),
  setSort: (sort) => set({ sort }),
  setSearch: (search) => set({ search, page: 1 }),
  openDelete: (deleteTarget) => set({ deleteTarget }),
  closeDelete: () => set({ deleteTarget: null }),
}));

export function selectListQuery(state: EmployeesUiState): EmployeeListQuery {
  return {
    page: state.page,
    pageSize: state.pageSize,
    status: state.statusTab,
    sort: state.sort,
    search: state.search || undefined,
  };
}
