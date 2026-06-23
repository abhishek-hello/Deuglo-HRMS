'use client';

import Link from 'next/link';
import { Box, Button, Container, Flex, Heading, Text } from '@radix-ui/themes';
import { PlusIcon } from '@radix-ui/react-icons';
import { EmployeeStatsCards } from '@/src/features/employees/components/EmployeeStatsCards';
import { EmployeeTable } from '@/src/features/employees/components/EmployeeTable';

export default function EmployeesPage(): JSX.Element {
  return (
    <Box style={{ minHeight: '100vh', backgroundColor: 'var(--gray-2)' }} px={{ initial: '4', lg: '6' }} py='8'>
      <Container size='4'>
        <Flex direction='column' gap='7'>
          <Flex align='start' justify='between' wrap='wrap' gap='3'>
            <Box>
              <Heading size='8' weight='bold'>
                Employee Directory
              </Heading>
              <Text as='p' size='2' color='gray' mt='1'>
                Manage your organization&apos;s talent and organizational structure.
              </Text>
            </Box>
            <Button asChild size='3' color='green'>
              <Link href='/employees/new'>
                <PlusIcon /> Add Employee
              </Link>
            </Button>
          </Flex>

          <EmployeeStatsCards />
          <EmployeeTable />
        </Flex>
      </Container>
    </Box>
  );
}
