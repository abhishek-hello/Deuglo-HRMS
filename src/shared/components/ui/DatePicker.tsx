'use client';

import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { Box, Button, Flex, IconButton, Popover, Text, TextField } from '@radix-ui/themes';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons';

interface DatePickerProps {
  value: string | undefined;
  onChange: (isoDate: string) => void;
  placeholder?: string;
  size?: '1' | '2' | '3';
  minYear?: number;
  maxYear?: number;
  ariaLabel?: string;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

function pad(value: number): string {
  return value.toString().padStart(2, '0');
}

function toIso(year: number, month: number, day: number): string {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

function parseIso(value: string | undefined): { year: number; month: number; day: number } | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)) return null;
  return { year, month, day };
}

function isoToInput(value: string | undefined): string {
  const parsed = parseIso(value);
  if (!parsed) return '';
  return `${pad(parsed.month + 1)}/${pad(parsed.day)}/${parsed.year}`;
}

function parseInputToIso(text: string): string | null {
  const trimmed = text.trim();
  if (!trimmed) return '';
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(trimmed);
  if (!match) return null;
  const month = Number(match[1]);
  const day = Number(match[2]);
  const year = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const daysInMonth = new Date(year, month, 0).getDate();
  if (day > daysInMonth) return null;
  return `${year}-${pad(month)}-${pad(day)}`;
}

function maskInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  const month = digits.slice(0, 2);
  const day = digits.slice(2, 4);
  const year = digits.slice(4, 8);
  if (digits.length <= 2) return month;
  if (digits.length <= 4) return `${month}/${day}`;
  return `${month}/${day}/${year}`;
}

function buildMonthCells(viewYear: number, viewMonth: number): (number | null)[] {
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function DatePicker({
  value,
  onChange,
  placeholder = 'mm/dd/yyyy',
  size = '3',
  minYear = 1900,
  maxYear = new Date().getFullYear() + 10,
  ariaLabel,
}: DatePickerProps): JSX.Element {
  const today = useMemo(() => new Date(), []);
  const parsed = parseIso(value);

  const [open, setOpen] = useState(false);
  const [inputText, setInputText] = useState<string>(isoToInput(value));
  const [viewYear, setViewYear] = useState(parsed?.year ?? today.getFullYear());
  const [viewMonth, setViewMonth] = useState(parsed?.month ?? today.getMonth());

  useEffect(() => {
    setInputText(isoToInput(value));
  }, [value]);

  const cells = buildMonthCells(viewYear, viewMonth);

  function shiftMonth(delta: number): void {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  }

  function selectDay(day: number): void {
    onChange(toIso(viewYear, viewMonth, day));
    setOpen(false);
  }

  function handleInputChange(e: ChangeEvent<HTMLInputElement>): void {
    const masked = maskInput(e.target.value);
    setInputText(masked);
    const iso = parseInputToIso(masked);
    if (iso === null) return;
    if (iso === '') {
      onChange('');
      return;
    }
    onChange(iso);
    const next = parseIso(iso);
    if (next) {
      setViewYear(next.year);
      setViewMonth(next.month);
    }
  }

  function handleInputBlur(): void {
    setInputText(isoToInput(value));
  }

  function openCalendar(): void {
    if (parsed) {
      setViewYear(parsed.year);
      setViewMonth(parsed.month);
    }
    setOpen(true);
  }

  const years: number[] = [];
  for (let y = maxYear; y >= minYear; y--) years.push(y);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <TextField.Root
        value={inputText}
        onChange={handleInputChange}
        onBlur={handleInputBlur}
        placeholder={placeholder}
        size={size}
        aria-label={ariaLabel}
        inputMode='numeric'
        autoComplete='off'
      >
        <TextField.Slot side='right'>
          <Popover.Trigger>
            <IconButton
              type='button'
              variant='ghost'
              color='gray'
              size='1'
              aria-label='Open calendar'
              onClick={openCalendar}
            >
              <CalendarIcon />
            </IconButton>
          </Popover.Trigger>
        </TextField.Slot>
      </TextField.Root>

      <Popover.Content size='2' style={{ width: 320 }}>
        <Flex direction='column' gap='3'>
          <Flex align='center' justify='between' gap='2'>
            <IconButton
              type='button'
              variant='soft'
              color='gray'
              size='1'
              aria-label='Previous month'
              onClick={() => shiftMonth(-1)}
            >
              <ChevronLeftIcon />
            </IconButton>
            <Flex gap='2' align='center'>
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                aria-label='Month'
                style={selectStyle}
              >
                {MONTHS.map((label, idx) => (
                  <option key={label} value={idx}>
                    {label}
                  </option>
                ))}
              </select>
              <select
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                aria-label='Year'
                style={selectStyle}
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </Flex>
            <IconButton
              type='button'
              variant='soft'
              color='gray'
              size='1'
              aria-label='Next month'
              onClick={() => shiftMonth(1)}
            >
              <ChevronRightIcon />
            </IconButton>
          </Flex>

          <Box>
            <Grid7>
              {WEEKDAYS.map((wd) => (
                <Text key={wd} size='1' color='gray' align='center' weight='medium'>
                  {wd}
                </Text>
              ))}
            </Grid7>
            <Grid7>
              {cells.map((day, idx) => {
                if (day === null) return <Box key={`empty-${idx}`} />;
                const iso = toIso(viewYear, viewMonth, day);
                const isSelected = value === iso;
                const isToday =
                  day === today.getDate() &&
                  viewMonth === today.getMonth() &&
                  viewYear === today.getFullYear();
                return (
                  <button
                    key={day}
                    type='button'
                    onClick={() => selectDay(day)}
                    aria-pressed={isSelected}
                    style={dayButtonStyle(isSelected, isToday)}
                  >
                    {day}
                  </button>
                );
              })}
            </Grid7>
          </Box>

          <Flex justify='between' gap='2'>
            <Button
              type='button'
              variant='ghost'
              color='gray'
              size='1'
              onClick={() => {
                onChange(toIso(today.getFullYear(), today.getMonth(), today.getDate()));
                setViewYear(today.getFullYear());
                setViewMonth(today.getMonth());
                setOpen(false);
              }}
            >
              Today
            </Button>
            {value ? (
              <Button
                type='button'
                variant='ghost'
                color='gray'
                size='1'
                onClick={() => {
                  onChange('');
                  setOpen(false);
                }}
              >
                Clear
              </Button>
            ) : null}
          </Flex>
        </Flex>
      </Popover.Content>
    </Popover.Root>
  );
}

function Grid7({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>{children}</Box>
  );
}

const selectStyle: React.CSSProperties = {
  height: 28,
  borderRadius: 6,
  border: '1px solid var(--gray-a5)',
  background: 'var(--color-panel)',
  padding: '0 6px',
  fontSize: 13,
  color: 'var(--gray-12)',
};

function dayButtonStyle(isSelected: boolean, isToday: boolean): React.CSSProperties {
  return {
    height: 36,
    width: '100%',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 13,
    fontWeight: isSelected ? 600 : 500,
    background: isSelected ? 'var(--accent-9)' : isToday ? 'var(--accent-a3)' : 'transparent',
    color: isSelected ? 'var(--accent-contrast)' : isToday ? 'var(--accent-11)' : 'var(--gray-12)',
    outline: 'none',
    transition: 'background-color 120ms ease',
  };
}
