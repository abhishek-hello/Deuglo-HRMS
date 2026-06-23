import type {
  Company,
  ContractCategory,
  Department,
  Employee,
  EmployeeStatus,
  Sex,
  WageType,
} from '../types/employee.types';

const FIRST_NAMES = [
  'Julian', 'Elena', 'Marcus', 'Kenji', 'Sandra', 'Aarav', 'Priya', 'Liam', 'Noah', 'Mia',
  'Sofia', 'Ethan', 'Olivia', 'Lucas', 'Amelia', 'Mason', 'Ava', 'Logan', 'Isabella', 'James',
  'Charlotte', 'Benjamin', 'Harper', 'Henry', 'Evelyn', 'Alexander', 'Abigail', 'Daniel', 'Emily', 'Matthew',
  'Hiroshi', 'Yuki', 'Chen', 'Wei', 'Fatima', 'Omar', 'Layla', 'Diego', 'Carmen', 'Mateo',
];

const LAST_NAMES = [
  'Thorne', 'Rodriguez', 'Bennett', 'Sato', 'Williams', 'Patel', 'Sharma', 'Chen', 'Garcia', 'Martinez',
  'Brown', 'Davis', 'Miller', 'Wilson', 'Moore', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White',
  'Harris', 'Martin', 'Thompson', 'Robinson', 'Clark', 'Lewis', 'Walker', 'Hall', 'Young', 'King',
  'Tanaka', 'Yamamoto', 'Liu', 'Zhang', 'Khan', 'Hassan', 'Lopez', 'Hernandez', 'Gonzalez', 'Perez',
];

const POSITIONS_BY_DEPT: Record<Department, string[]> = {
  Engineering: ['Senior Backend Dev', 'Frontend Engineer', 'Staff Engineer', 'DevOps Lead', 'QA Engineer', 'Mobile Engineer'],
  Product: ['Lead UI Designer', 'UX Researcher', 'Product Manager', 'Senior PM', 'Design Lead'],
  Marketing: ['Creative Director', 'Content Strategist', 'SEO Specialist', 'Marketing Manager', 'Brand Lead'],
  Executive: ['VP of People', 'COO', 'CTO', 'CFO', 'VP Engineering'],
  Design: ['Product Designer', 'Senior Designer', 'Illustrator', 'Motion Designer'],
  Sales: ['Account Executive', 'Sales Manager', 'BDR', 'Solutions Engineer'],
  People: ['HR Business Partner', 'Recruiter', 'People Ops Lead'],
  Finance: ['Financial Analyst', 'Controller', 'Accountant'],
  Operations: ['Operations Manager', 'Logistics Coordinator', 'Facilities Lead'],
  Legal: ['Corporate Counsel', 'Compliance Officer', 'Paralegal'],
  Support: ['Customer Success Manager', 'Support Engineer', 'Onboarding Specialist'],
  IT: ['IT Administrator', 'Security Engineer', 'Network Engineer'],
};

const DEPARTMENTS_LIST: Department[] = [
  'Engineering', 'Product', 'Marketing', 'Executive', 'Design',
  'Sales', 'People', 'Finance', 'Operations', 'Legal', 'Support', 'IT',
];

const COMPANY_LIST: Company[] = ['Corporate HQ', 'EU Subsidiary', 'APAC Subsidiary'];
const CONTRACT_LIST: ContractCategory[] = ['Full-time', 'Part-time', 'Contract', 'Intern'];
const WAGE_LIST: WageType[] = ['monthly', 'hourly', 'fixed'];
const SEX_LIST: Sex[] = ['male', 'female', 'other', 'prefer_not_to_say'];
const NATIONALITIES = ['United States', 'United Kingdom', 'Japan', 'India', 'Germany', 'Brazil', 'Canada', 'Australia', 'France', 'Singapore'];

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rng: () => number, arr: readonly T[]): T {
  const item = arr[Math.floor(rng() * arr.length)];
  if (item === undefined) throw new Error('Empty pick array');
  return item;
}

function pad(n: number, width: number): string {
  return n.toString().padStart(width, '0');
}

function generateEmployees(count: number, seed = 42): Employee[] {
  const rng = mulberry32(seed);
  const employees: Employee[] = [];
  for (let i = 0; i < count; i++) {
    const firstName = pick(rng, FIRST_NAMES);
    const lastName = pick(rng, LAST_NAMES);
    const department = pick(rng, DEPARTMENTS_LIST);
    const position = pick(rng, POSITIONS_BY_DEPT[department]);
    const company = pick(rng, COMPANY_LIST);
    const contractCategory = pick(rng, CONTRACT_LIST);
    const wageType = pick(rng, WAGE_LIST);
    const sex = pick(rng, SEX_LIST);
    const nationality = pick(rng, NATIONALITIES);

    const r = rng();
    let status: EmployeeStatus;
    if (r < 0.78) status = 'active';
    else if (r < 0.88) status = 'on_leave';
    else if (r < 0.96) status = 'onboarding';
    else status = 'archived';

    const joinYear = 2018 + Math.floor(rng() * 8);
    const joinMonth = 1 + Math.floor(rng() * 12);
    const joinDay = 1 + Math.floor(rng() * 28);
    const dateJoined = `${joinYear}-${pad(joinMonth, 2)}-${pad(joinDay, 2)}`;

    const dobYear = 1965 + Math.floor(rng() * 35);
    const dobMonth = 1 + Math.floor(rng() * 12);
    const dobDay = 1 + Math.floor(rng() * 28);
    const dateOfBirth = `${dobYear}-${pad(dobMonth, 2)}-${pad(dobDay, 2)}`;

    const baseSalary = Math.round((40000 + rng() * 220000) / 1000) * 1000;
    const empNumber = `EMP-${pad(i + 100, 4)}`;
    const emailSafe = `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${pad(i, 4)}@company.com`;

    employees.push({
      id: `emp_${pad(i, 6)}`,
      employeeNumber: empNumber,
      firstName,
      lastName,
      email: emailSafe,
      position,
      department,
      company,
      agency: contractCategory === 'Contract' ? pick(rng, ['Talent Co', 'HireBridge', 'StaffNow']) : null,
      dateJoined,
      contractCategory,
      baseSalary,
      wageType,
      mobile: `+1 (${200 + Math.floor(rng() * 700)}) ${pad(Math.floor(rng() * 1000), 3)}-${pad(Math.floor(rng() * 10000), 4)}`,
      nationality,
      sex,
      homeAddress: `${1 + Math.floor(rng() * 9999)} ${pick(rng, ['Maple', 'Oak', 'Pine', 'Cedar', 'Elm'])} St, ${pick(rng, ['Austin, TX', 'Seattle, WA', 'NYC, NY', 'Denver, CO', 'Boston, MA'])} ${10000 + Math.floor(rng() * 89999)}`,
      dateOfBirth,
      status,
      createdAt: `${joinYear}-${pad(joinMonth, 2)}-${pad(joinDay, 2)}T09:00:00.000Z`,
      updatedAt: `${joinYear}-${pad(joinMonth, 2)}-${pad(joinDay, 2)}T09:00:00.000Z`,
    });
  }
  return employees;
}

export const MOCK_EMPLOYEES: Employee[] = generateEmployees(1248);
