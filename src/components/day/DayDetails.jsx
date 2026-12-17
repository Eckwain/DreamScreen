import styled from 'styled-components';
import { getQualityLabel } from '../../constants';
import { formatDuration } from '../../lib/date';
import { getSleepMinutes } from '../../lib/sleep';

export function DayDetails({ entry }) {
  const sleepMinutes = getSleepMinutes(entry);

  return (
    <Rows>
      <Row>
        <Label>Окно сна</Label>
        <Window>
          {entry.bedtime} <Arrow aria-hidden="true">→</Arrow> {entry.wakeTime}
        </Window>
      </Row>
      <Row>
        <Label>Длительность сна</Label>
        <Value>{formatDuration(sleepMinutes)}</Value>
      </Row>
      <Row>
        <Label>Качество сна</Label>
        <Value>
          {getQualityLabel(entry.quality)} · {entry.quality} из 5
        </Value>
      </Row>
      <Row>
        <Label>Экранное время</Label>
        <Value $accent>{formatDuration(entry.screenMinutes)}</Value>
      </Row>
    </Rows>
  );
}

const Rows = styled.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 36px;
`;

const Label = styled.dt`
  font-size: 13px;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Window = styled.dd`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
`;

const Arrow = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Value = styled.dd`
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
  text-align: right;
  color: ${({ theme, $accent }) => ($accent ? theme.colors.accent : theme.colors.text)};
`;
