'use client';

import { Button, Flex, IconButton, Text } from '@radix-ui/themes';
import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons';

interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

function buildPages(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | 'ellipsis')[] = [];
  pages.push(1);
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('ellipsis');
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function EmployeePagination({ page, totalPages, onChange }: Props): JSX.Element {
  const pages = buildPages(page, totalPages);
  const prevDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <Flex
      align='center'
      justify='between'
      px='5'
      py='4'
      asChild
      style={{ borderTop: '1px solid var(--gray-a4)' }}
    >
      <nav aria-label='Pagination'>
        <Button
          type='button'
          variant='ghost'
          color='gray'
          size='2'
          disabled={prevDisabled}
          onClick={() => onChange(page - 1)}
        >
          <ChevronLeftIcon /> Previous
        </Button>

        <Flex align='center' gap='4' asChild>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {pages.map((p, i) =>
              p === 'ellipsis' ? (
                <li key={`e-${i}`}>
                  <Text size='2' color='gray' mx='2'>
                    …
                  </Text>
                </li>
              ) : (
                <li key={p}>
                  <IconButton
                    type='button'
                    size='2'
                    radius='medium'
                    variant={p === page ? 'solid' : 'ghost'}
                    color={p === page ? 'green' : 'gray'}
                    aria-current={p === page ? 'page' : undefined}
                    onClick={() => onChange(p)}
                  >
                    {p}
                  </IconButton>
                </li>
              ),
            )}
          </ul>
        </Flex>

        <Button
          type='button'
          variant='ghost'
          color='gray'
          size='2'
          disabled={nextDisabled}
          onClick={() => onChange(page + 1)}
        >
          Next <ChevronRightIcon />
        </Button>
      </nav>
    </Flex>
  );
}
