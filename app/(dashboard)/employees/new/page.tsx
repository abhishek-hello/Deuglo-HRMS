'use client';

import Link from 'next/link';
import { Box, Container, Flex, Heading, Text } from '@radix-ui/themes';
import { EmployeeForm } from '@/src/features/employees/components/EmployeeForm';

export default function NewEmployeePage(): JSX.Element {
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
                Add New Employee
              </Text>
            </Flex>
            <Heading size='8' weight='bold'>
              Employee Registration
            </Heading>
            <Text as='p' size='2' color='gray' mt='1' style={{ maxWidth: 560 }}>
              Enter the complete professional and personal details for the new staff member. Ensure all mandatory
              fields are filled before saving.
            </Text>
          </Box>

          <EmployeeForm mode='create' />
        </Flex>
      </Container>
    </Box>
  );
}
