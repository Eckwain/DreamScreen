import styled from 'styled-components';
import {
  WEEKDAY_LABELS,
  buildMonthGrid,
  formatMonthTitle,
  shiftMonth,
  toISODate,
} from '../utils/date';
import { DayCell } from './DayCell';

export const Calendar = ({
  entries,
  visibleMonth,
  selectedDate,
  onSelectDay,
  onChangeMonth,
  onToday,
}) => {
  const { year, month } = visibleMonth;
  const days = buildMonthGrid(year, month);
  const today = toISODate(new Date());

  return (
    <section aria-label="Календарь">
      <Top>
        <Navigation>
          <NavButton
            type="button"
            aria-label="Предыдущий месяц"
            onClick={() => onChangeMonth(shiftMonth(visibleMonth, -1))}
          >
            ‹
          </NavButton>
          <MonthTitle>{formatMonthTitle(year, month)}</MonthTitle>
          <NavButton
            type="button"
            aria-label="Следующий месяц"
            onClick={() => onChangeMonth(shiftMonth(visibleMonth, 1))}
          >
            ›
          </NavButton>
        </Navigation>
        <TodayButton type="button" onClick={onToday}>
          Сегодня
        </TodayButton>
      </Top>

      <Weekdays aria-hidden="true">
        {WEEKDAY_LABELS.map((label) => (
          <Weekday key={label}>{label}</Weekday>
        ))}
      </Weekdays>

      <Grid>
        {days.map((day) => (
          <DayCell
            key={day.iso}
            day={day}
            entry={entries[day.iso]}
            isSelected={day.iso === selectedDate}
            isToday={day.iso === today}
            onSelect={onSelectDay}
          />
        ))}
      </Grid>
    </section>
  );
};

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 16px;
`;

const Navigation = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const NavButton = styled.button`
  width: 28px;
  height: 28px;
  font-size: 18px;
  line-height: 1;
  color: #555555;
  background: #ffffff;
  border: 1px solid #dcdcdc;
  border-radius: 8px;

  &:hover {
    background: #f5f5f5;
  }
`;

const MonthTitle = styled.h2`
  min-width: 148px;
  font-size: 16px;
  font-weight: 600;
  text-align: center;

  @media (max-width: 520px) {
    min-width: 128px;
    font-size: 15px;
  }
`;

const TodayButton = styled.button`
  height: 28px;
  padding: 0 10px;
  font-size: 12px;
  font-weight: 500;
  color: #137bcc;
  white-space: nowrap;
  background: #ffffff;
  border: 1px solid #cfe3f5;
  border-radius: 8px;

  &:hover {
    background: #f2f8fd;
  }
`;

const Weekdays = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
  margin-bottom: 6px;
`;

const Weekday = styled.span`
  font-size: 11px;
  text-align: center;
  color: #9a9a9a;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
`;
