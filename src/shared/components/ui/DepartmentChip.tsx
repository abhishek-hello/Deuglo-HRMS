export function DepartmentChip({ children }: { children: string }): JSX.Element {
  return (
    <span className='inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700'>
      {children}
    </span>
  );
}
