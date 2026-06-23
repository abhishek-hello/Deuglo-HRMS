'use client';

import { Box, Flex, Table, Text } from '@radix-ui/themes';
import { CaretDownIcon } from '@radix-ui/react-icons';
import { useShallow } from 'zustand/react/shallow';
import { useEmployees } from '../api/employees.hooks';
import { useEmployeesUi, selectListQuery } from '../store/employees.store';
import { EmployeeStatusTabs } from './EmployeeStatusTabs';
import { EmployeeTableRow } from './EmployeeTableRow';
import { EmployeePagination } from './EmployeePagination';
import { DeleteEmployeeDialog } from './DeleteEmployeeDialog';
import { formatRange } from '../utils/format';

const SKELETON_ROWS = 8;

function HeaderLabel({ children, withCaret }: { children: string; withCaret?: boolean }): JSX.Element {
  return (
    <Flex align='center' gap='1'>
      <Text size='1' weight='bold' color='gray' style={{ letterSpacing: '0.06em', textTransform: 'uppercase' }}>
        {children}
      </Text>
      {withCaret ? <CaretDownIcon /> : null}
    </Flex>
  );
}

export function EmployeeTable(): JSX.Element {
  const query = useEmployeesUi(useShallow(selectListQuery));
  const setPage = useEmployeesUi((s) => s.setPage);
  const openDelete = useEmployeesUi((s) => s.openDelete);
  const deleteTarget = useEmployeesUi((s) => s.deleteTarget);

  const { data, isLoading, isError, error } = useEmployees(query);

  const items = data?.items ?? [];
  const totalPages = data?.totalPages ?? 1;
  const total = data?.total ?? 0;
  const rangeLabel = data ? formatRange(data.page, data.pageSize, data.total) : 'Loading…';

  return (
    <Box
      style={{
        overflow: 'hidden',
        borderRadius: 16,
        border: '1px solid var(--gray-a4)',
        backgroundColor: 'white',
        boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)',
      }}
    >
      <EmployeeStatusTabs rangeLabel={rangeLabel} />

      <Table.Root size='2' layout='fixed'>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell width='28%'>
              <HeaderLabel withCaret>Employee Name</HeaderLabel>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell width='14%'>
              <HeaderLabel>Employee ID</HeaderLabel>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell width='14%'>
              <HeaderLabel>Department</HeaderLabel>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell width='22%'>
              <HeaderLabel>Position</HeaderLabel>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell width='14%'>
              <HeaderLabel>Status</HeaderLabel>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell width='8%' justify='end'>
              <HeaderLabel>Actions</HeaderLabel>
            </Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {isLoading && items.length === 0
            ? Array.from({ length: SKELETON_ROWS }).map((_, i) => (
                <Table.Row key={i} align='center'>
                  <Table.RowHeaderCell>
                    <Flex align='center' gap='3'>
                      <Box style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--gray-a3)' }} />
                      <Flex direction='column' gap='2'>
                        <Box style={{ width: 128, height: 10, borderRadius: 4, background: 'var(--gray-a3)' }} />
                        <Box style={{ width: 160, height: 8, borderRadius: 4, background: 'var(--gray-a3)' }} />
                      </Flex>
                    </Flex>
                  </Table.RowHeaderCell>
                  <Table.Cell>
                    <Box style={{ width: 80, height: 10, borderRadius: 4, background: 'var(--gray-a3)' }} />
                  </Table.Cell>
                  <Table.Cell>
                    <Box style={{ width: 96, height: 20, borderRadius: 6, background: 'var(--gray-a3)' }} />
                  </Table.Cell>
                  <Table.Cell>
                    <Box style={{ width: 128, height: 10, borderRadius: 4, background: 'var(--gray-a3)' }} />
                  </Table.Cell>
                  <Table.Cell>
                    <Box style={{ width: 64, height: 20, borderRadius: 999, background: 'var(--gray-a3)' }} />
                  </Table.Cell>
                  <Table.Cell justify='end'>
                    <Box style={{ width: 32, height: 32, borderRadius: 6, background: 'var(--gray-a3)' }} />
                  </Table.Cell>
                </Table.Row>
              ))
            : items.map((employee) => (
                <EmployeeTableRow key={employee.id} employee={employee} onDelete={openDelete} />
              ))}

          {!isLoading && items.length === 0 && !isError && (
            <Table.Row>
              <Table.Cell colSpan={6}>
                <Text as='p' size='2' color='gray' align='center' my='6'>
                  No employees match the current filters.
                </Text>
              </Table.Cell>
            </Table.Row>
          )}

          {isError && (
            <Table.Row>
              <Table.Cell colSpan={6}>
                <Text as='p' size='2' color='red' align='center' my='6'>
                  Failed to load employees: {error instanceof Error ? error.message : 'Unknown error'}
                </Text>
              </Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table.Root>

      {total > 0 && (
        <EmployeePagination page={data?.page ?? 1} totalPages={totalPages} onChange={setPage} />
      )}

      <DeleteEmployeeDialog employee={deleteTarget} />
    </Box>
  );
}
