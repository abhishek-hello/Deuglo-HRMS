'use client';

import Link from 'next/link';
import { Box, DropdownMenu, Flex, IconButton, Table, Text } from '@radix-ui/themes';
import { DotsHorizontalIcon, Pencil1Icon, TrashIcon } from '@radix-ui/react-icons';
import { Avatar } from '@/src/shared/components/ui/Avatar';
import { StatusBadge } from '@/src/shared/components/ui/StatusBadge';
import { DepartmentChip } from '@/src/shared/components/ui/DepartmentChip';
import type { Employee } from '../types/employee.types';

interface Props {
  employee: Employee;
  onDelete: (employee: Employee) => void;
}

export function EmployeeTableRow({ employee, onDelete }: Props): JSX.Element {
  return (
    <Table.Row align='center'>
      <Table.RowHeaderCell>
        <Flex align='center' gap='3'>
          <Avatar firstName={employee.firstName} lastName={employee.lastName} />
          <Box style={{ minWidth: 0 }}>
            <Text as='p' size='2' weight='bold' truncate>
              {employee.firstName} {employee.lastName}
            </Text>
            <Text as='p' size='1' color='gray' truncate>
              {employee.email}
            </Text>
          </Box>
        </Flex>
      </Table.RowHeaderCell>
      <Table.Cell>
        <Text size='2' color='gray'>
          #{employee.employeeNumber}
        </Text>
      </Table.Cell>
      <Table.Cell>
        <DepartmentChip>{employee.department}</DepartmentChip>
      </Table.Cell>
      <Table.Cell>
        <Text size='2'>{employee.position}</Text>
      </Table.Cell>
      <Table.Cell>
        <StatusBadge status={employee.status} />
      </Table.Cell>
      <Table.Cell justify='end'>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            <IconButton variant='ghost' color='gray' aria-label='Row actions' size='2'>
              <DotsHorizontalIcon />
            </IconButton>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content align='end'>
            <DropdownMenu.Item asChild>
              <Link href={`/employees/${employee.id}/edit`}>
                <Pencil1Icon /> Edit
              </Link>
            </DropdownMenu.Item>
            <DropdownMenu.Separator />
            <DropdownMenu.Item color='red' onSelect={() => onDelete(employee)}>
              <TrashIcon /> Delete
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </Table.Cell>
    </Table.Row>
  );
}
