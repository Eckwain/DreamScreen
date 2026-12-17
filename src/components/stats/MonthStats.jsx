import styled from 'styled-components';
import { useEntries } from '../../hooks/useEntries';
import { formatMonthTitle } from '../../lib/date';
import { getMonthStats } from '../../lib/stats';
import { StatsGrid } from './StatsGrid';

export function MonthStats({ year, month }) {
  const { data: entries } = useEntries();
  const stats = getMonthStats(entries ?? {}, year, month);

  return (
    <Section aria-label="Статистика за месяц">
      <Heading>
        <Title>Статистика</Title>
        <Period>за {formatMonthTitle(year, month).toLowerCase()}</Period>
      </Heading>
      <StatsGrid stats={stats} />
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
`;

const Heading = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 8px;
`;

const Title = styled.h2`
  font-size: 16px;
  font-weight: 500;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.text};
`;

const Period = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
`;
