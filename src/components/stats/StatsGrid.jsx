import styled from 'styled-components';
import { formatDuration } from '../../lib/date';
import { formatAverageQuality } from '../../lib/stats';
import { Card } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import { StatCard } from '../ui/StatCard';

export function StatsGrid({ stats }) {
  if (stats.count === 0) {
    return (
      <Card>
        <Card.Body>
          <EmptyState
            title="Пока нет данных"
            description="Добавьте первую запись за этот месяц — здесь появятся средние показатели"
          />
        </Card.Body>
      </Card>
    );
  }

  const percentOfMonth = Math.round((stats.count / stats.daysInMonth) * 100);

  const items = [
    {
      key: 'sleep',
      label: 'Средний сон',
      value: formatDuration(Math.round(stats.averageSleepMinutes)),
      hint: 'в среднем за день с записью',
    },
    {
      key: 'screen',
      label: 'Среднее экранное время',
      value: formatDuration(Math.round(stats.averageScreenMinutes)),
      hint: 'в среднем за день с записью',
    },
    {
      key: 'quality',
      label: 'Среднее качество сна',
      value: `${formatAverageQuality(stats.averageQuality)} из 5`,
      hint: 'по шкале от 1 до 5',
    },
    {
      key: 'filled',
      label: 'Заполнено дней',
      value: `${stats.count} / ${stats.daysInMonth}`,
      hint: `${percentOfMonth}% месяца`,
    },
  ];

  return (
    <Card>
      <Card.Body>
        <Grid>
          {items.map(({ key, ...item }) => (
            <StatCard key={key} {...item} />
          ))}
        </Grid>
      </Card.Body>
    </Card>
  );
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));

  > * {
    padding-left: 24px;
    border-left: 1px solid ${({ theme }) => theme.colors.border};
  }

  > *:first-child {
    padding-left: 0;
    border-left: 0;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 24px;

    > *:nth-child(odd) {
      padding-left: 0;
      border-left: 0;
    }

    > *:nth-child(even) {
      padding-left: 24px;
      border-left: 1px solid ${({ theme }) => theme.colors.border};
    }

    > *:nth-child(n + 3) {
      padding-top: 24px;
      border-top: 1px solid ${({ theme }) => theme.colors.border};
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 20px;

    > *:nth-child(n) {
      padding-left: 0;
      border-left: 0;
    }

    > *:nth-child(n + 2) {
      padding-top: 20px;
      border-top: 1px solid ${({ theme }) => theme.colors.border};
    }
  }
`;
