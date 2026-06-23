'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm, Controller, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  RadioGroup,
  Select,
  Text,
  TextField,
} from '@radix-ui/themes';
import { BackpackIcon, IdCardIcon, PersonIcon, FileTextIcon } from '@radix-ui/react-icons';
import toast from 'react-hot-toast';
import { DatePicker } from '@/src/shared/components/ui/DatePicker';
import { employeeSchema, type EmployeeFormValues } from '../schemas/employee.schema';
import { defaultFormValues, employeeToForm, formToCreateInput } from '../utils/bind-employee';
import { useCreateEmployee, useUpdateEmployee } from '../api/employees.hooks';
import {
  COMPANIES,
  CONTRACT_CATEGORIES,
  DEPARTMENTS,
  EMPLOYEE_STATUSES,
  SEXES,
  WAGE_TYPES,
} from '../types/employee.types';
import type { Employee } from '../types/employee.types';

interface Props {
  mode: 'create' | 'edit';
  initial?: Employee;
}

const NATIONALITY_OPTIONS = [
  'United States',
  'United Kingdom',
  'Japan',
  'India',
  'Germany',
  'Brazil',
  'Canada',
  'Australia',
  'France',
  'Singapore',
];

const PHONE_CHAR_RE = /^[0-9+()\-\s]$/;

function maskPhone(raw: string): string {
  return raw.replace(/[^0-9+()\-\s]/g, '').slice(0, 20);
}

const SEX_LABEL: Record<EmployeeFormValues['sex'], string> = {
  male: 'Male',
  female: 'Female',
  other: 'Other',
  prefer_not_to_say: 'Prefer not to say',
};

const STATUS_LABEL: Record<EmployeeFormValues['status'], string> = {
  active: 'Active',
  on_leave: 'On Leave',
  onboarding: 'Onboarding',
  archived: 'Archived',
};

export function EmployeeForm({ mode, initial }: Props): JSX.Element {
  const router = useRouter();
  const create = useCreateEmployee();
  const update = useUpdateEmployee();
  const isSubmitting = create.isPending || update.isPending;

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<EmployeeFormValues>({
    resolver: yupResolver(employeeSchema),
    defaultValues: initial ? employeeToForm(initial) : defaultFormValues(),
    mode: 'onBlur',
  });

  const contractCategory = watch('contractCategory');

  const onSubmit: SubmitHandler<EmployeeFormValues> = async (values) => {
    const payload = formToCreateInput(values);
    try {
      if (mode === 'create') {
        await create.mutateAsync(payload);
        toast.success('Employee created');
      } else if (initial) {
        await update.mutateAsync({ id: initial.id, input: payload });
        toast.success('Employee updated');
      }
      router.push('/employees');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Flex direction='column' gap='6'>
        <Section iconNode={<BackpackIcon />} title='Employment & Payroll Information' tone='emerald'>
          <Grid columns={{ initial: '1', md: '2', lg: '4' }} gap='4'>
            <Field label='First Name' error={errors.firstName?.message}>
              <TextField.Root placeholder='e.g. Jonathan' size='3' {...register('firstName')} />
            </Field>
            <Field label='Last Name' error={errors.lastName?.message}>
              <TextField.Root placeholder='e.g. Miller' size='3' {...register('lastName')} />
            </Field>
            <Field label='Employee Number' error={errors.employeeNumber?.message}>
              <TextField.Root placeholder='EMP-2024-001' size='3' {...register('employeeNumber')} />
            </Field>
            <Field label='Position' error={errors.position?.message}>
              <TextField.Root placeholder='e.g. Senior Developer' size='3' {...register('position')} />
            </Field>

            <Field label='Company' error={errors.company?.message}>
              <ControlledSelect
                control={control}
                name='company'
                placeholder='Select company'
                options={COMPANIES.map((c) => ({ value: c, label: c }))}
              />
            </Field>
            <Field label='Agency' error={errors.agency?.message}>
              <TextField.Root placeholder='N/A' size='3' {...register('agency')} />
            </Field>
            <Field label='Date Joined' error={errors.dateJoined?.message}>
              <Controller
                control={control}
                name='dateJoined'
                render={({ field }) => (
                  <DatePicker
                    value={field.value}
                    onChange={field.onChange}
                    ariaLabel='Date Joined'
                    maxYear={new Date().getFullYear() + 1}
                    minYear={1980}
                  />
                )}
              />
            </Field>
            <Field label='Department' error={errors.department?.message}>
              <ControlledSelect
                control={control}
                name='department'
                placeholder='Select department'
                options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
              />
            </Field>

            <Field label='Email' error={errors.email?.message}>
              <TextField.Root type='email' placeholder='name@company.com' size='3' {...register('email')} />
            </Field>
            <Field label='Employment Status' error={errors.status?.message}>
              <ControlledSelect
                control={control}
                name='status'
                placeholder='Select status'
                options={EMPLOYEE_STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
              />
            </Field>
          </Grid>
        </Section>

        <Grid columns={{ initial: '1', lg: '2' }} gap='6'>
          <Section iconNode={<IdCardIcon />} title='Employee Type' tone='indigo'>
            <Field label='Contract Category' error={errors.contractCategory?.message}>
              <ControlledSelect
                control={control}
                name='contractCategory'
                placeholder='Select contract type'
                options={CONTRACT_CATEGORIES.map((c) => ({ value: c, label: c }))}
              />
            </Field>
            <Box
              mt='4'
              p='3'
              style={{
                border: '1px dashed var(--gray-a6)',
                borderRadius: 8,
              }}
            >
              <Text size='1' color='gray'>
                {contractCategory === 'Full-time'
                  ? 'Full-time employees are eligible for full health benefits and 25 days annual PTO.'
                  : contractCategory === 'Part-time'
                    ? 'Part-time employees receive pro-rated benefits and PTO.'
                    : contractCategory === 'Contract'
                      ? 'Contractors are billed by agency. No PTO or benefits.'
                      : 'Interns receive stipend and learning budget. No PTO.'}
              </Text>
            </Box>
          </Section>

          <Section iconNode={<FileTextIcon />} title='Salary Details' tone='emerald'>
            <Grid columns={{ initial: '1', sm: '2' }} gap='4'>
              <Field label='Base Salary (Annual)' error={errors.baseSalary?.message}>
                <TextField.Root
                  type='number'
                  step='1'
                  min={0}
                  placeholder='0.00'
                  size='3'
                  {...register('baseSalary', { valueAsNumber: true })}
                >
                  <TextField.Slot>$</TextField.Slot>
                </TextField.Root>
              </Field>
              <Field label='Wage Type' error={errors.wageType?.message}>
                <Controller
                  control={control}
                  name='wageType'
                  render={({ field }) => (
                    <RadioGroup.Root value={field.value} onValueChange={field.onChange} size='2'>
                      <Flex gap='4' wrap='wrap' pt='2'>
                        {WAGE_TYPES.map((w) => (
                          <Text as='label' size='2' key={w}>
                            <Flex gap='2' align='center'>
                              <RadioGroup.Item value={w} />
                              <span style={{ textTransform: 'capitalize' }}>{w}</span>
                            </Flex>
                          </Text>
                        ))}
                      </Flex>
                    </RadioGroup.Root>
                  )}
                />
              </Field>
            </Grid>
          </Section>
        </Grid>

        <Section iconNode={<PersonIcon />} title='Personal Details' tone='red'>
          <Grid columns={{ initial: '1', md: '3' }} gap='4'>
            <Field label='Mobile Number' error={errors.mobile?.message}>
              <Controller
                control={control}
                name='mobile'
                render={({ field }) => (
                  <TextField.Root
                    placeholder='+1 (555) 000-0000'
                    size='3'
                    inputMode='tel'
                    autoComplete='tel'
                    value={field.value ?? ''}
                    onBlur={field.onBlur}
                    onChange={(e) => field.onChange(maskPhone(e.target.value))}
                    onKeyDown={(e) => {
                      if (e.key.length === 1 && !PHONE_CHAR_RE.test(e.key) && !e.metaKey && !e.ctrlKey) {
                        e.preventDefault();
                      }
                    }}
                  />
                )}
              />
            </Field>
            <Field label='Nationality' error={errors.nationality?.message}>
              <ControlledSelect
                control={control}
                name='nationality'
                placeholder='Select nationality'
                options={NATIONALITY_OPTIONS.map((n) => ({ value: n, label: n }))}
              />
            </Field>
            <Field label='Sex' error={errors.sex?.message}>
              <ControlledSelect
                control={control}
                name='sex'
                placeholder='Select'
                options={SEXES.map((s) => ({ value: s, label: SEX_LABEL[s] }))}
              />
            </Field>
          </Grid>
          <Box mt='4'>
            <Grid columns={{ initial: '1', md: '2' }} gap='4'>
              <Field label='Home Address' error={errors.homeAddress?.message}>
                <TextField.Root placeholder='Street name, City, State, ZIP code' size='3' {...register('homeAddress')} />
              </Field>
              <Field label='Date of Birth' error={errors.dateOfBirth?.message}>
                <Controller
                  control={control}
                  name='dateOfBirth'
                  render={({ field }) => (
                    <DatePicker
                      value={field.value}
                      onChange={field.onChange}
                      ariaLabel='Date of Birth'
                      maxYear={new Date().getFullYear()}
                      minYear={1920}
                    />
                  )}
                />
              </Field>
            </Grid>
          </Box>
        </Section>

        <Flex justify='end' gap='3'>
          <Button asChild variant='outline' color='gray' size='3'>
            <Link href='/employees'>Cancel</Link>
          </Button>
          <Button type='submit' size='3' disabled={isSubmitting} color='green'>
            <FileTextIcon /> {isSubmitting ? 'Saving…' : mode === 'create' ? 'Save Employee Record' : 'Update Employee'}
          </Button>
        </Flex>
      </Flex>
    </form>
  );
}

interface ControlledSelectProps<TName extends keyof EmployeeFormValues> {
  control: ReturnType<typeof useForm<EmployeeFormValues>>['control'];
  name: TName;
  options: { value: string; label: string }[];
}

function ControlledSelect<TName extends keyof EmployeeFormValues>({
  control,
  name,
  placeholder = 'Select…',
  options,
}: ControlledSelectProps<TName> & { placeholder?: string }): JSX.Element {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        const currentValue = field.value === null || field.value === undefined || field.value === ''
          ? undefined
          : String(field.value);
        return (
          <Select.Root value={currentValue} onValueChange={field.onChange} size='3'>
            <Select.Trigger placeholder={placeholder} style={{ width: '100%' }} />
            <Select.Content position='popper'>
              {options.map((opt) => (
                <Select.Item key={opt.value} value={opt.value}>
                  {opt.label}
                </Select.Item>
              ))}
            </Select.Content>
          </Select.Root>
        );
      }}
    />
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}): JSX.Element {
  return (
    <Box>
      <Text as='label' size='1' weight='medium' color='gray' mb='1' style={{ display: 'block' }}>
        {label}
      </Text>
      {children}
      {error ? (
        <Text as='p' size='1' color='red' mt='1'>
          {error}
        </Text>
      ) : null}
    </Box>
  );
}

const TONE: Record<'emerald' | 'indigo' | 'red', { bg: string; fg: string }> = {
  emerald: { bg: '#D1FAE5', fg: '#065F46' },
  indigo: { bg: '#EEF2FF', fg: '#4338CA' },
  red: { bg: '#FEE2E2', fg: '#B91C1C' },
};

function Section({
  iconNode,
  title,
  tone,
  children,
}: {
  iconNode: React.ReactElement;
  title: string;
  tone: 'emerald' | 'indigo' | 'red';
  children: React.ReactNode;
}): JSX.Element {
  const palette = TONE[tone];
  return (
    <Box
      p='6'
      style={{
        backgroundColor: 'white',
        border: '1px solid var(--gray-a4)',
        borderRadius: 16,
        boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)',
      }}
    >
      <Flex align='center' gap='3' pb='4' mb='4' style={{ borderBottom: '1px solid var(--gray-a3)' }}>
        <Flex
          align='center'
          justify='center'
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            backgroundColor: palette.bg,
            color: palette.fg,
          }}
        >
          {iconNode}
        </Flex>
        <Heading size='4' weight='medium'>
          {title}
        </Heading>
      </Flex>
      <Box>{children}</Box>
    </Box>
  );
}
