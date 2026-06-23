import { NextResponse, type NextRequest } from 'next/server';
import { DuplicateEmployeeNumberError, employeeStore } from '@/src/features/employees/mock/employees.store';
import type {
  Employee,
  EmployeeStatus,
  PaginatedResult,
} from '@/src/features/employees/types/employee.types';
import { EMPLOYEE_STATUSES } from '@/src/features/employees/types/employee.types';
import { employeeSchema } from '@/src/features/employees/schemas/employee.schema';

export const dynamic = 'force-dynamic';

function isStatus(value: string): value is EmployeeStatus {
  return (EMPLOYEE_STATUSES as readonly string[]).includes(value);
}

export async function GET(req: NextRequest): Promise<NextResponse<PaginatedResult<Employee>>> {
  const url = req.nextUrl;
  const page = Math.max(1, parseInt(url.searchParams.get('page') ?? '1', 10) || 1);
  const pageSize = Math.min(100, Math.max(1, parseInt(url.searchParams.get('pageSize') ?? '10', 10) || 10));
  const statusParam = url.searchParams.get('status');
  const sort = url.searchParams.get('sort') ?? 'name_asc';
  const search = url.searchParams.get('search')?.toLowerCase().trim() ?? '';

  let items = employeeStore.all();

  if (statusParam && statusParam !== 'all' && isStatus(statusParam)) {
    items = items.filter((e) => e.status === statusParam);
  }

  if (search) {
    items = items.filter(
      (e) =>
        e.firstName.toLowerCase().includes(search) ||
        e.lastName.toLowerCase().includes(search) ||
        e.email.toLowerCase().includes(search) ||
        e.employeeNumber.toLowerCase().includes(search),
    );
  }

  const sorted = [...items];
  switch (sort) {
    case 'name_desc':
      sorted.sort((a, b) => `${b.firstName} ${b.lastName}`.localeCompare(`${a.firstName} ${a.lastName}`));
      break;
    case 'recent':
      sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
    case 'name_asc':
    default:
      sorted.sort((a, b) => `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`));
      break;
  }

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const paged = sorted.slice(start, start + pageSize);

  return NextResponse.json({
    items: paged,
    total,
    page: safePage,
    pageSize,
    totalPages,
  });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json();
    const validated = await employeeSchema.validate(body, { abortEarly: false, stripUnknown: true });
    const created = employeeStore.create(validated);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    if (err instanceof DuplicateEmployeeNumberError) {
      return NextResponse.json({ error: err.message }, { status: 409 });
    }
    const message = err instanceof Error ? err.message : 'Validation error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
