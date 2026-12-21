import styled from 'styled-components';
import { formatDayTitle, formatDuration, formatTimeSpan } from '../utils/date';
import { getSleepMinutes } from '../utils/sleep';

export const DayCell = ({ day, entry, isSelected, isToday, onSelect }) => {
  const sleepMinutes = entry ? getSleepMinutes(entry) : 0;

  const label = entry
    ? `${formatDayTitle(day.iso)}: сон ${formatDuration(sleepMinutes)}, качество ${entry.quality} из 5, экран ${formatDuration(entry.screenMinutes)}`
    : `${formatDayTitle(day.iso)}: без записи`;

  return (
    <Cell
      type="button"
      aria-label={label}
      aria-pressed={isSelected}
      onClick={() => onSelect(day.iso)}
      $hasEntry={Boolean(entry)}
      $selected={isSelected}
    >
      <DayNumber $today={isToday} $outside={!day.inCurrentMonth}>
        {day.day}
      </DayNumber>

      {entry && (
        <Times $outside={!day.inCurrentMonth}>
          <SleepTime>{formatTimeSpan(sleepMinutes)}</SleepTime>
          <ScreenTime>{formatTimeSpan(entry.screenMinutes)}</ScreenTime>
        </Times>
      )}
    </Cell>
  );
};

const Cell = styled.button`
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 66px;
  padding: 6px 8px;
  text-align: left;
  background: ${({ $selected, $hasEntry }) =>
    $selected ? '#eaf3fb' : $hasEntry ? '#fafafa' : 'transparent'};
  border: 1px solid
    ${({ $selected, $hasEntry }) =>
      $selected ? '#137bcc' : $hasEntry ? '#ededed' : 'transparent'};
  border-radius: 10px;

  &:hover {
    background: ${({ $selected }) => ($selected ? '#e2effa' : '#f5f5f5')};
  }

  @media (max-width: 520px) {
    min-height: 58px;
    padding: 4px;
    border-radius: 8px;
  }
`;

const DayNumber = styled.span`
  font-size: 13px;
  font-weight: 500;
  color: ${({ $today, $outside }) =>
    $today ? '#137bcc' : $outside ? '#b5b5b5' : '#1f1f1f'};

  @media (max-width: 520px) {
    font-size: 12px;
  }
`;

const Times = styled.span`
  display: flex;
  flex-direction: column;
  margin-top: auto;
  padding-top: 4px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.3;
  opacity: ${({ $outside }) => ($outside ? 0.55 : 1)};

  @media (max-width: 520px) {
    padding-top: 2px;
    font-size: 10px;
  }
`;

const SleepTime = styled.span`
  color: #555555;
`;

const ScreenTime = styled.span`
  color: #137bcc;
`;
