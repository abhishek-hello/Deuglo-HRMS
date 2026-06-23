'use client';

import { AlertDialog, Button, Flex, Text } from '@radix-ui/themes';
import { ExclamationTriangleIcon } from '@radix-ui/react-icons';
import toast from 'react-hot-toast';
import { useDeleteEmployee } from '../api/employees.hooks';
import { useEmployeesUi } from '../store/employees.store';
import type { Employee } from '../types/employee.types';

interface Props {
  employee: Employee | null;
}

export function DeleteEmployeeDialog({ employee }: Props): JSX.Element {
  const closeDelete = useEmployeesUi((s) => s.closeDelete);
  const { mutateAsync, isPending } = useDeleteEmployee();

  const open = !!employee;

  async function handleConfirm(): Promise<void> {
    if (!employee) return;
    try {
      await mutateAsync(employee.id);
      toast.success(`${employee.firstName} ${employee.lastName} removed`);
      closeDelete();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete');
    }
  }

  return (
    <AlertDialog.Root open={open} onOpenChange={(v) => (v ? null : closeDelete())}>
      <AlertDialog.Content maxWidth='460px'>
        <Flex gap='4' align='start'>
          <Flex
            align='center'
            justify='center'
            style={{
              width: 44,
              height: 44,
              flexShrink: 0,
              borderRadius: 999,
              backgroundColor: 'var(--red-3)',
              color: 'var(--red-11)',
            }}
          >
            <ExclamationTriangleIcon width={22} height={22} />
          </Flex>
          <Flex direction='column' gap='1' style={{ minWidth: 0, flex: 1 }}>
            <AlertDialog.Title>Delete employee record</AlertDialog.Title>
            <AlertDialog.Description size='2' color='gray'>
              Permanently remove{' '}
              <Text weight='medium' color='gray' highContrast>
                {employee ? `${employee.firstName} ${employee.lastName}` : 'this employee'}
              </Text>
              {employee ? ` (#${employee.employeeNumber})` : ''}. This action cannot be undone.
            </AlertDialog.Description>
          </Flex>
        </Flex>
        <Flex justify='end' gap='3' mt='5'>
          <AlertDialog.Cancel>
            <Button variant='soft' color='gray'>
              Cancel
            </Button>
          </AlertDialog.Cancel>
          <Button color='red' disabled={isPending} onClick={handleConfirm}>
            {isPending ? 'Deleting…' : 'Delete'}
          </Button>
        </Flex>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}
