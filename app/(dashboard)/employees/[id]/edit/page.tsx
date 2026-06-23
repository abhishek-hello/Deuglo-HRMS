'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Box, Callout, Container, Flex, Heading, Text } from '@radix-ui/themes';
import { ExclamationTriangleIcon } from '@radix-ui/react-icons';
import { EmployeeForm } from '@/src/features/employees/components/EmployeeForm';
import { useEmployee } from '@/src/features/employees/api/employees.hooks';

export default function EditEmployeePage(): JSX.Element {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const { data, isLoading, isError, error } = useEmployee(id);

  return (
    <Box style={{ minHeight: '100vh', backgroundColor: 'var(--gray-2)' }} px={{ initial: '4', lg: '6' }} py='8'>
      <Container size='3'>
        <Flex direction='column' gap='7'>
          <Box>
            <Flex gap='2' align='center' mb='2'>
              <Text asChild size='2' color='gray'>
                <Link href='/employees'>Employees</Link>
              </Text>
              <Text size='2' color='gray'>
                ›
              </Text>
              <Text size='2' weight='medium' color='green'>
                Edit Employee
              </Text>
            </Flex>
            <Heading size='8' weight='bold'>
              {data ? `${data.firstName} ${data.lastName}` : 'Edit Employee'}
            </Heading>
            <Text as='p' size='2' color='gray' mt='1' style={{ maxWidth: 560 }}>
              Update professional and personal details. Changes are saved immediately upon submission.
            </Text>
          </Box>

          {isLoading && (
            <Box p='6' style={{ backgroundColor: 'white', borderRadius: 16, border: '1px solid var(--gray-a4)' }}>
              <Text size='2' color='gray' align='center' as='p'>
                Loading employee…
              </Text>
            </Box>
          )}

          {isError && (
            <Callout.Root color='red'>
              <Callout.Icon>
                <ExclamationTriangleIcon />
              </Callout.Icon>
              <Callout.Text>
                Failed to load: {error instanceof Error ? error.message : 'Unknown error'}
              </Callout.Text>
            </Callout.Root>
          )}

          {data && <EmployeeForm mode='edit' initial={data} />}
        </Flex>
      </Container>
    </Box>
  );
}
