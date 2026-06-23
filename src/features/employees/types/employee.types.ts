export const EMPLOYEE_STATUSES = ['active', 'on_leave', 'archived', 'onboarding'] as const;
export type EmployeeStatus = (typeof EMPLOYEE_STATUSES)[number];

export const DEPARTMENTS = [
  'Engineering',
  'Product',
  'Marketing',
  'Executive',
  'Design',
  'Sales',
  'People',
  'Finance',
  'Operations',
  'Legal',
  'Support',
  'IT',
] as const;
export type Department = (typeof DEPARTMENTS)[number];

export const COMPANIES = ['Corporate HQ', 'EU Subsidiary', 'APAC Subsidiary'] as const;
export type Company = (typeof COMPANIES)[number];

export const CONTRACT_CATEGORIES = ['Full-time', 'Part-time', 'Contract', 'Intern'] as const;
export type ContractCategory = (typeof CONTRACT_CATEGORIES)[number];

export const WAGE_TYPES = ['monthly', 'hourly', 'fixed'] as const;
export type WageType = (typeof WAGE_TYPES)[number];

export const SEXES = ['male', 'female', 'other', 'prefer_not_to_say'] as const;
export type Sex = (typeof SEXES)[number];

export interface Employee {
  id: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  position: string;
  department: Department;
  company: Company;
  agency: string | null;
  dateJoined: string;
  contractCategory: ContractCategory;
  baseSalary: number;
  wageType: WageType;
  mobile: string;
  nationality: string;
  sex: Sex;
  homeAddress: string;
  dateOfBirth: string;
  status: EmployeeStatus;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeListQuery {
  page: number;
  pageSize: number;
  status?: EmployeeStatus | 'all';
  sort?: 'name_asc' | 'name_desc' | 'recent';
  search?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface EmployeeStats {
  totalEmployees: number;
  totalEmployeesDelta: number;
  onboarding: number;
  onboardingNew: number;
  currentLeaves: number;
  currentLeavesSeverity: 'low' | 'medium' | 'high';
  departments: number;
}

export type EmployeeCreateInput = Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>;
export type EmployeeUpdateInput = Partial<EmployeeCreateInput>;
