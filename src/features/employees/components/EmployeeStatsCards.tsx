'use client';

import { Box, Card, Flex, Grid, Heading, Text } from '@radix-ui/themes';
import {
  PersonIcon,
  BackpackIcon,
  CalendarIcon,
  ComponentInstanceIcon,
} from '@radix-ui/react-icons';
import { useEmployeeStats } from '../api/employees.hooks';
import type { EmployeeStats } from '../types/employee.types';

type RadixIcon = typeof PersonIcon;

interface CardSpec {
  iconBg: string;
  iconColor: string;
  Icon: RadixIcon;
  title: string;
  value: string;
  meta: string;
  metaColor: string;
}

function capitalize(value: string): string {
  if (value.length === 0) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function buildCards(stats: EmployeeStats | undefined): CardSpec[] {
  const totals = stats?.totalEmployees ?? 0;
  return [
    {
      iconBg: '#D1FAE5',
      iconColor: '#065F46',
      Icon: PersonIcon,
      title: 'Total Employees',
      value: totals.toLocaleString(),
      meta: stats ? `+${stats.totalEmployeesDelta}%` : '—',
      metaColor: '#065F46',
    },
    {
      iconBg: '#EEF2FF',
      iconColor: '#4338CA',
      Icon: BackpackIcon,
      title: 'Onboarding',
      value: stats ? stats.onboarding.toLocaleString() : '—',
      meta: stats ? `${stats.onboardingNew} New` : '—',
      metaColor: '#4338CA',
    },
    {
      iconBg: '#FEE2E2',
      iconColor: '#B91C1C',
      Icon: CalendarIcon,
      title: 'Current Leaves',
      value: stats ? stats.currentLeaves.toLocaleString() : '—',
      meta: stats ? capitalize(stats.currentLeavesSeverity) : '—',
      metaColor: '#B91C1C',
    },
    {
      iconBg: '#F1F5F9',
      iconColor: '#334155',
      Icon: ComponentInstanceIcon,
      title: 'Departments',
      value: stats ? stats.departments.toLocaleString() : '—',
      meta: stats ? `${stats.departments} Depts` : '—',
      metaColor: '#475569',
    },
  ];
}

export function EmployeeStatsCards(): JSX.Element {
  const { data, isLoading } = useEmployeeStats();
  const cards = buildCards(data);

  return (
    <Grid columns={{ initial: '1', sm: '2', lg: '4' }} gap='4'>
      {cards.map((card) => (
        <Card key={card.title} size='3' variant='surface' aria-busy={isLoading}>
          <Flex direction='column' gap='4'>
            <Flex align='start' justify='between'>
              <Flex
                align='center'
                justify='center'
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: card.iconBg,
                  color: card.iconColor,
                }}
              >
                <card.Icon width='20' height='20' />
              </Flex>
              <Text size='2' weight='bold' style={{ color: card.metaColor }}>
                {card.meta}
              </Text>
            </Flex>
            <Box>
              <Text as='p' size='2' weight='medium' color='gray'>
                {card.title}
              </Text>
              <Heading as='h3' size='7' weight='bold' mt='1'>
                {card.value}
              </Heading>
            </Box>
          </Flex>
        </Card>
      ))}
    </Grid>
  );
}
