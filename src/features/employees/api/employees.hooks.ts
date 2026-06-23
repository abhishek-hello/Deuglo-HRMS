import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query';
import { employeesApi } from './employees.api';
import { employeeKeys } from './employees.keys';
import type {
  Employee,
  EmployeeCreateInput,
  EmployeeListQuery,
  EmployeeStats,
  EmployeeUpdateInput,
  PaginatedResult,
} from '../types/employee.types';

export function useEmployees(query: EmployeeListQuery): UseQueryResult<PaginatedResult<Employee>, Error> {
  return useQuery({
    queryKey: employeeKeys.list(query),
    queryFn: () => employeesApi.list(query),
    placeholderData: keepPreviousData,
  });
}

export function useEmployee(id: string | undefined): UseQueryResult<Employee, Error> {
  return useQuery({
    queryKey: employeeKeys.detail(id ?? ''),
    queryFn: () => employeesApi.get(id as string),
    enabled: !!id,
  });
}

export function useEmployeeStats(): UseQueryResult<EmployeeStats, Error> {
  return useQuery({
    queryKey: employeeKeys.stats(),
    queryFn: () => employeesApi.stats(),
  });
}

export function useCreateEmployee(): UseMutationResult<Employee, Error, EmployeeCreateInput> {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: EmployeeCreateInput) => employeesApi.create(input),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: employeeKeys.lists() });
      void qc.invalidateQueries({ queryKey: employeeKeys.stats() });
    },
  });
}

export function useUpdateEmployee(): UseMutationResult<
  Employee,
  Error,
  { id: string; input: EmployeeUpdateInput }
> {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: EmployeeUpdateInput }) =>
      employeesApi.update(id, input),
    onSuccess: (data) => {
      qc.setQueryData(employeeKeys.detail(data.id), data);
      void qc.invalidateQueries({ queryKey: employeeKeys.lists() });
      void qc.invalidateQueries({ queryKey: employeeKeys.stats() });
    },
  });
}

export function useDeleteEmployee(): UseMutationResult<void, Error, string> {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => employeesApi.remove(id),
    onSuccess: (_data, id) => {
      qc.removeQueries({ queryKey: employeeKeys.detail(id) });
      void qc.invalidateQueries({ queryKey: employeeKeys.lists() });
      void qc.invalidateQueries({ queryKey: employeeKeys.stats() });
    },
  });
}
