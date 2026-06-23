import * as yup from 'yup';
import {
  COMPANIES,
  CONTRACT_CATEGORIES,
  DEPARTMENTS,
  EMPLOYEE_STATUSES,
  SEXES,
  WAGE_TYPES,
} from '../types/employee.types';

const EMP_NUMBER_RE = /^EMP-[A-Z0-9]+(?:-[A-Z0-9]+)*$/i;
const PHONE_RE = /^\+?[0-9()\-\s]{7,20}$/;

export const employeeSchema = yup.object({
  employeeNumber: yup
    .string()
    .trim()
    .required('Employee number is required')
    .matches(EMP_NUMBER_RE, 'Format: EMP-XXXX (e.g. EMP-1234, EMP-2024-001, EMP-1234ENG)'),
  firstName: yup.string().trim().required('First name is required').max(50),
  lastName: yup.string().trim().required('Last name is required').max(50),
  email: yup.string().trim().email('Invalid email').required('Email is required'),
  position: yup.string().trim().required('Position is required').max(80),
  department: yup.string().oneOf(DEPARTMENTS).required('Department is required'),
  company: yup.string().oneOf(COMPANIES).required('Company is required'),
  agency: yup.string().trim().nullable().defined(),
  dateJoined: yup.string().required('Date joined is required'),
  contractCategory: yup.string().oneOf(CONTRACT_CATEGORIES).required(),
  baseSalary: yup
    .number()
    .typeError('Salary must be a number')
    .min(0, 'Salary cannot be negative')
    .required('Base salary is required'),
  wageType: yup.string().oneOf(WAGE_TYPES).required(),
  mobile: yup.string().trim().matches(PHONE_RE, 'Invalid phone number').required('Mobile is required'),
  nationality: yup.string().trim().required('Nationality is required'),
  sex: yup.string().oneOf(SEXES).required('Sex is required'),
  homeAddress: yup.string().trim().required('Home address is required').max(200),
  dateOfBirth: yup.string().required('Date of birth is required'),
  status: yup.string().oneOf(EMPLOYEE_STATUSES).required(),
});

export type EmployeeFormValues = yup.InferType<typeof employeeSchema>;

export const employeeUpdateSchema = employeeSchema.partial().noUnknown();

