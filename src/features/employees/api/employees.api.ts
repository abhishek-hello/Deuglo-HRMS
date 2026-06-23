import { apiFetch } from '@/src/shared/lib/api-client';
import type {
  Employee,
  EmployeeCreateInput,
  EmployeeListQuery,
  EmployeeStats,
  EmployeeUpdateInput,
  PaginatedResult,
} from '../types/employee.types';

const BASE = '/api/employees';

export const employeesApi = {
  list(query: EmployeeListQuery): Promise<PaginatedResult<Employee>> {
    return apiFetch<PaginatedResult<Employee>>(BASE, {
      searchParams: {
        page: query.page,
        pageSize: query.pageSize,
        status: query.status,
        sort: query.sort,
        search: query.search,
      },
    });
  },
  get(id: string): Promise<Employee> {
    return apiFetch<Employee>(`${BASE}/${encodeURIComponent(id)}`);
  },
  create(input: EmployeeCreateInput): Promise<Employee> {
    return apiFetch<Employee>(BASE, { method: 'POST', body: input });
  },
  update(id: string, input: EmployeeUpdateInput): Promise<Employee> {
    return apiFetch<Employee>(`${BASE}/${encodeURIComponent(id)}`, { method: 'PATCH', body: input });
  },
  remove(id: string): Promise<void> {
    return apiFetch<void>(`${BASE}/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },
  stats(): Promise<EmployeeStats> {
    return apiFetch<EmployeeStats>(`${BASE}/stats`);
  },
};
