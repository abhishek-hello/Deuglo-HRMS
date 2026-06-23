import type { DefaultValues } from 'react-hook-form';
import type { Employee, EmployeeCreateInput } from '../types/employee.types';
import type { EmployeeFormValues } from '../schemas/employee.schema';

export function employeeToForm(e: Employee): EmployeeFormValues {
  return {
    employeeNumber: e.employeeNumber,
    firstName: e.firstName,
    lastName: e.lastName,
    email: e.email,
    position: e.position,
    department: e.department,
    company: e.company,
    agency: e.agency,
    dateJoined: e.dateJoined,
    contractCategory: e.contractCategory,
    baseSalary: e.baseSalary,
    wageType: e.wageType,
    mobile: e.mobile,
    nationality: e.nationality,
    sex: e.sex,
    homeAddress: e.homeAddress,
    dateOfBirth: e.dateOfBirth,
    status: e.status,
  };
}

export function formToCreateInput(v: EmployeeFormValues): EmployeeCreateInput {
  return {
    employeeNumber: v.employeeNumber.trim().toUpperCase(),
    firstName: v.firstName.trim(),
    lastName: v.lastName.trim(),
    email: v.email.trim().toLowerCase(),
    position: v.position.trim(),
    department: v.department,
    company: v.company,
    agency: v.agency?.trim() ? v.agency.trim() : null,
    dateJoined: v.dateJoined,
    contractCategory: v.contractCategory,
    baseSalary: Number(v.baseSalary),
    wageType: v.wageType,
    mobile: v.mobile.trim(),
    nationality: v.nationality.trim(),
    sex: v.sex,
    homeAddress: v.homeAddress.trim(),
    dateOfBirth: v.dateOfBirth,
    status: v.status,
  };
}

export function defaultFormValues(): DefaultValues<EmployeeFormValues> {
  return {
    employeeNumber: '',
    firstName: '',
    lastName: '',
    email: '',
    position: '',
    department: undefined,
    company: undefined,
    agency: null,
    dateJoined: '',
    contractCategory: undefined,
    baseSalary: undefined,
    wageType: undefined,
    mobile: '',
    nationality: undefined,
    sex: undefined,
    homeAddress: '',
    dateOfBirth: '',
    status: undefined,
  };
}
