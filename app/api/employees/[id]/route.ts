import { NextResponse, type NextRequest } from 'next/server';
import { DuplicateEmployeeNumberError, employeeStore } from '@/src/features/employees/mock/employees.store';
import { employeeUpdateSchema } from '@/src/features/employees/schemas/employee.schema';

export const dynamic = 'force-dynamic';

interface RouteContext {
  params: { id: string };
}

export async function GET(_req: NextRequest, { params }: RouteContext): Promise<NextResponse> {
  const employee = employeeStore.byId(params.id);
  if (!employee) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(employee);
}

export async function PATCH(req: NextRequest, { params }: RouteContext): Promise<NextResponse> {
  try {
    const body = await req.json();
    const validated = await employeeUpdateSchema.validate(body, {
      abortEarly: false,
      stripUnknown: true,
    });
    const updated = employeeStore.update(params.id, validated);
    if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(updated);
  } catch (err) {
    if (err instanceof DuplicateEmployeeNumberError) {
      return NextResponse.json({ error: err.message }, { status: 409 });
    }
    const message = err instanceof Error ? err.message : 'Validation error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: RouteContext): Promise<NextResponse> {
  const ok = employeeStore.remove(params.id);
  if (!ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return new NextResponse(null, { status: 204 });
}
