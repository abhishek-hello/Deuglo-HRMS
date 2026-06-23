import { NextResponse } from 'next/server';
import { employeeStore } from '@/src/features/employees/mock/employees.store';
import type { EmployeeStats } from '@/src/features/employees/types/employee.types';

export const dynamic = 'force-dynamic';

export async function GET(): Promise<NextResponse<EmployeeStats>> {
  const all = employeeStore.all();
  const total = all.length;
  const onboarding = all.filter((e) => e.status === 'onboarding').length;
  const onLeave = all.filter((e) => e.status === 'on_leave').length;
  const departments = new Set(all.map((e) => e.department)).size;
  const severity: EmployeeStats['currentLeavesSeverity'] =
    onLeave > total * 0.1 ? 'high' : onLeave > total * 0.05 ? 'medium' : 'low';

  return NextResponse.json({
    totalEmployees: total,
    totalEmployeesDelta: 12,
    onboarding,
    onboardingNew: Math.min(onboarding, 4),
    currentLeaves: onLeave,
    currentLeavesSeverity: severity,
    departments,
  });
}
