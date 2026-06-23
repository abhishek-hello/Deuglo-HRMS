'use client';

import { Box, Flex, Tabs, Text } from '@radix-ui/themes';
import { useEmployeesUi, type StatusTab } from '../store/employees.store';

const TABS: { value: StatusTab; label: string }[] = [
  { value: 'all', label: 'All Employees' },
  { value: 'active', label: 'Active' },
  { value: 'on_leave', label: 'On Leave' },
  { value: 'archived', label: 'Archived' },
];

interface Props {
  rangeLabel: string;
}

export function EmployeeStatusTabs({ rangeLabel }: Props): JSX.Element {
  const statusTab = useEmployeesUi((s) => s.statusTab);
  const setStatusTab = useEmployeesUi((s) => s.setStatusTab);

  return (
    <Tabs.Root value={statusTab} onValueChange={(v) => setStatusTab(v as StatusTab)}>
      <Flex align='end' justify='between' px='5' pt='2' gap='4' wrap='wrap'>
        <Tabs.List aria-label='Filter employees by status'>
          {TABS.map((t) => (
            <Tabs.Trigger key={t.value} value={t.value}>
              {t.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Box pb='3'>
          <Text size='2' color='gray'>
            {rangeLabel}
          </Text>
        </Box>
      </Flex>
    </Tabs.Root>
  );
}
