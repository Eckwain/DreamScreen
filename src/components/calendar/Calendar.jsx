import styled from 'styled-components';
import {
  WEEKDAY_LABELS,
  buildMonthGrid,
  formatMonthTitle,
  shiftMonth,
  toISODate,
} from '../../lib/date';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { CalendarDay } from './CalendarDay';
import { MonthNavigator } from './MonthNavigator';

export function Calendar({ entries, visibleMonth, selectedDate, onSelectDay, onMonthChange, onToday }) {
  const { year, month } = visibleMonth;
  const cells = buildMonthGrid(year, month);
  const todayISO = toISODate(new Date());

  return (
    <Card aria-label="Календарь">
      <Card.Header>
        <MonthNavigator
          year={year}
          month={month}
          onPrev={() => onMonthChange(shiftMonth(visibleMonth, -1))}
          onNext={() => onMonthChange(shiftMonth(visibleMonth, 1))}
        />
        <Card.Actions>
          <Button variant="secondary" size="sm" onClick={onToday}>
            Сегодня
          </Button>
        </Card.Actions>
      </Card.Header>

      <Card.Body>
        <Weekdays aria-hidden="true">
          {WEEKDAY_LABELS.map((label) => (
            <Weekday key={label}>{label}</Weekday>
          ))}
        </Weekdays>

        <Grid role="group" aria-label={`Дни месяца: ${formatMonthTitle(year, month)}`}>
          {cells.map((cell) => (
            <CalendarDay
              key={cell.iso}
              cell={cell}
              entry={entries[cell.iso]}
              isSelected={cell.iso === selectedDate}
              isToday={cell.iso === todayISO}
              onSelect={onSelectDay}
            />
          ))}
        </Grid>
      </Card.Body>
    </Card>
  );
}

const Weekdays = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
  margin-bottom: 8px;
`;

const Weekday = styled.span`
  font-size: 11px;
  font-weight: 500;
  line-height: 1.4;
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 10px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
`;
