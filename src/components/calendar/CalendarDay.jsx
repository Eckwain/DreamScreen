import styled from 'styled-components';
import { formatDayTitle, formatDuration, formatTimeSpan } from '../../lib/date';
import { getSleepMinutes } from '../../lib/sleep';

export function CalendarDay({ cell, entry, isSelected, isToday, onSelect }) {
  const sleepMinutes = entry ? getSleepMinutes(entry) : 0;

  const ariaLabel = entry
    ? `${formatDayTitle(cell.iso)}: сон ${formatDuration(sleepMinutes)}, качество ${entry.quality} из 5, экран ${formatDuration(entry.screenMinutes)}`
    : `${formatDayTitle(cell.iso)}: без записи`;

  return (
    <Cell
      type="button"
      aria-label={ariaLabel}
      aria-pressed={isSelected}
      onClick={() => onSelect(cell.iso)}
      $hasEntry={Boolean(entry)}
      $selected={isSelected}
    >
      <DayNumber $today={isToday} $outside={!cell.inCurrentMonth}>
        {cell.day}
      </DayNumber>

      {entry && (
        <CellData $outside={!cell.inCurrentMonth}>
          <SleepTime>{formatTimeSpan(sleepMinutes)}</SleepTime>
          <ScreenTime>{formatTimeSpan(entry.screenMinutes)}</ScreenTime>
        </CellData>
      )}
    </Cell>
  );
}

const Cell = styled.button`
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 72px;
  padding: 8px;
  text-align: left;
  cursor: pointer;
  background: ${({ theme, $hasEntry, $selected }) =>
    $selected ? theme.colors.raised : $hasEntry ? 'rgba(238, 240, 245, 0.03)' : 'transparent'};
  border: 1px solid
    ${({ theme, $hasEntry, $selected }) =>
      $selected ? theme.colors.accent : $hasEntry ? theme.colors.border : 'transparent'};
  border-radius: ${({ theme }) => theme.radii.md};
  transition:
    background-color ${({ theme }) => theme.motion.fast},
    border-color ${({ theme }) => theme.motion.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.raised};
    border-color: ${({ theme, $selected }) =>
      $selected ? theme.colors.accent : theme.colors.borderStrong};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    min-height: 60px;
    padding: 4px 2px;
    border-radius: ${({ theme }) => theme.radii.sm};
  }
`;

const DayNumber = styled.span`
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  color: ${({ theme, $today, $outside }) =>
    $today ? theme.colors.accent : $outside ? theme.colors.textMuted : theme.colors.text};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 12px;
  }
`;

const CellData = styled.span`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px;
  margin-top: auto;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  font-weight: 500;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
  opacity: ${({ $outside }) => ($outside ? 0.55 : 1)};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
    font-size: 10px;
  }
`;

const SleepTime = styled.span`
  color: ${({ theme }) => theme.colors.moon};
`;

const ScreenTime = styled.span`
  color: ${({ theme }) => theme.colors.accent};
`;
