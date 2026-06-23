import { MOCK_EMPLOYEES } from './employees.mock';
import type { Employee, EmployeeCreateInput, EmployeeUpdateInput } from '../types/employee.types';

interface MockEmployeeStoreState {
  employees: Employee[];
  nextSequence: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __employeeStoreV2: MockEmployeeStoreState | undefined;
}

function isValidState(value: unknown): value is MockEmployeeStoreState {
  return (
    typeof value === 'object' &&
    value !== null &&
    Array.isArray((value as MockEmployeeStoreState).employees) &&
    typeof (value as MockEmployeeStoreState).nextSequence === 'number'
  );
}

function getState(): MockEmployeeStoreState {
  if (!isValidState(globalThis.__employeeStoreV2)) {
    const seeded = MOCK_EMPLOYEES.map((emp) => ({ ...emp }));
    globalThis.__employeeStoreV2 = {
      employees: seeded,
      nextSequence: seeded.length,
    };
  }
  return globalThis.__employeeStoreV2;
}

function buildNextId(state: MockEmployeeStoreState): string {
  state.nextSequence += 1;
  return `emp_${state.nextSequence.toString().padStart(6, '0')}`;
}

export class DuplicateEmployeeNumberError extends Error {
  constructor(employeeNumber: string) {
    super(`Employee number "${employeeNumber}" already in use`);
    this.name = 'DuplicateEmployeeNumberError';
  }
}

export const employeeStore = {
  all(): Employee[] {
    return getState().employees;
  },
  byId(id: string): Employee | undefined {
    return getState().employees.find((emp) => emp.id === id);
  },
  create(input: EmployeeCreateInput): Employee {
    const state = getState();
    const normalizedNumber = input.employeeNumber.trim().toUpperCase();
    const exists = state.employees.some(
      (emp) => emp.employeeNumber.toUpperCase() === normalizedNumber,
    );
    if (exists) throw new DuplicateEmployeeNumberError(normalizedNumber);

    const now = new Date().toISOString();
    const created: Employee = {
      ...input,
      employeeNumber: normalizedNumber,
      id: buildNextId(state),
      createdAt: now,
      updatedAt: now,
    };
    state.employees.unshift(created);
    return created;
  },
  update(id: string, patch: EmployeeUpdateInput): Employee | null {
    const state = getState();
    const index = state.employees.findIndex((emp) => emp.id === id);
    if (index === -1) return null;
    const current = state.employees[index];
    if (!current) return null;

    if (patch.employeeNumber) {
      const normalizedNumber = patch.employeeNumber.trim().toUpperCase();
      const collision = state.employees.some(
        (emp) => emp.id !== id && emp.employeeNumber.toUpperCase() === normalizedNumber,
      );
      if (collision) throw new DuplicateEmployeeNumberError(normalizedNumber);
      patch = { ...patch, employeeNumber: normalizedNumber };
    }

    const updated: Employee = {
      ...current,
      ...patch,
      id,
      updatedAt: new Date().toISOString(),
    };
    state.employees[index] = updated;
    return updated;
  },
  remove(id: string): boolean {
    const state = getState();
    const index = state.employees.findIndex((emp) => emp.id === id);
    if (index === -1) return false;
    state.employees.splice(index, 1);
    return true;
  },
};
