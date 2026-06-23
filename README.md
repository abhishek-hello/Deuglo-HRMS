# Deuglo HRMS

Employee management module for Deuglo HRMS. Next.js 14 App Router app with employee list, create, edit, delete, status filtering, search, pagination, and dashboard stats.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI**: Radix UI Themes + Tailwind CSS
- **Data**: TanStack Query v5
- **Forms**: react-hook-form + Yup
- **State**: Zustand (mock data store)
- **Notifications**: react-hot-toast

## Features

- Employee CRUD (mock in-memory store via Zustand)
- Status filter tabs: `active`, `on_leave`, `archived`, `onboarding`
- Search, sort (name asc/desc, recent), and pagination
- Dashboard stats: total employees, onboarding, current leaves, departments
- Form validation with schema (Yup) and typed inputs
- Department chips, status badges, avatars

## Project Structure

```
app/
  (dashboard)/employees/       # list, new, [id]/edit pages
  api/employees/               # route handlers (list, stats, [id])
  components/                  # shared app-level components
  layout.tsx, page.tsx         # / redirects to /employees
  providers.tsx                # React Query + Radix Theme providers
src/
  features/employees/
    api/                       # employees.api.ts, hooks, query keys
    components/                # EmployeeTable, Form, StatsCards, etc.
    schemas/                   # Yup schemas
    store/                     # Zustand store
    mock/                      # seed data
    types/                     # Employee, EmployeeStats, queries
    utils/                     # formatters, bindings
  shared/
    components/ui/             # Avatar, DatePicker, StatusBadge, DepartmentChip
    lib/                       # api-client, query-client
```

## Getting Started

Install:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — root redirects to `/employees`.

## Scripts

| Command         | Action               |
| --------------- | -------------------- |
| `npm run dev`   | Start dev server     |
| `npm run build` | Production build     |
| `npm run start` | Start prod server    |
| `npm run lint`  | Run ESLint           |

## API Routes

- `GET  /api/employees` — paginated list (query: `page`, `pageSize`, `status`, `sort`, `search`)
- `GET  /api/employees/stats` — dashboard stats
- `GET  /api/employees/[id]` — single employee
- `POST /api/employees` — create
- `PATCH /api/employees/[id]` — update
- `DELETE /api/employees/[id]` — delete

Backed by an in-memory Zustand store seeded from mock data. Replace with real persistence in `src/features/employees/store/employees.store.ts`.

## Domain Model

`Employee` includes: `employeeNumber`, name, email, `position`, `department`, `company`, `agency`, `dateJoined`, `contractCategory`, `baseSalary`, `wageType`, `mobile`, `nationality`, `sex`, `homeAddress`, `dateOfBirth`, `status`.

Enums defined in `src/features/employees/types/employee.types.ts`:
- `EmployeeStatus`, `Department`, `Company`, `ContractCategory`, `WageType`, `Sex`

## Deploy

Deploys cleanly on [Vercel](https://vercel.com/new). No env vars required for the mock store.
