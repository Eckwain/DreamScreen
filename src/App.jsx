import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import styled from 'styled-components';
import { Calendar } from './components/Calendar';
import { DayPanel } from './components/DayPanel';
import { Header } from './components/Header';
import { useEntries } from './data/hooks/useEntries';
import { fromISODate, getDaysInMonth, toISODate } from './utils/date';

const queryClient = new QueryClient();

function DreamScreen() {
  const { data: entries, isPending, isError } = useEntries();
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [selectedDate, setSelectedDate] = useState(() => toISODate(new Date()));

  function selectDay(iso) {
    setSelectedDate(iso);
    const date = fromISODate(iso);
    if (date.getFullYear() !== visibleMonth.year || date.getMonth() !== visibleMonth.month) {
      setVisibleMonth({ year: date.getFullYear(), month: date.getMonth() });
    }
  }

  // берём день с тем же числом
  function changeMonth(nextMonth) {
    setVisibleMonth(nextMonth);
    const day = Math.min(
      fromISODate(selectedDate).getDate(),
      getDaysInMonth(nextMonth.year, nextMonth.month),
    );
    setSelectedDate(toISODate(new Date(nextMonth.year, nextMonth.month, day)));
  }

  function goToToday() {
    const now = new Date();
    setVisibleMonth({ year: now.getFullYear(), month: now.getMonth() });
    setSelectedDate(toISODate(now));
  }

  return (
    <Wrapper>
      <Card>
        <Header />
        {isPending && <Message>Загрузка…</Message>}
        {isError && <Message>Не удалось загрузить данные</Message>}
        {entries && (
          <>
            <Calendar
              entries={entries}
              visibleMonth={visibleMonth}
              selectedDate={selectedDate}
              onSelectDay={selectDay}
              onChangeMonth={changeMonth}
              onToday={goToToday}
            />
            <Divider />
            <DayPanel key={selectedDate} date={selectedDate} entry={entries[selectedDate]} />
          </>
        )}
      </Card>
    </Wrapper>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <DreamScreen />
    </QueryClientProvider>
  );
}

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  padding: 48px 16px;

  @media (max-width: 520px) {
    padding: 24px 12px;
  }
`;

const Card = styled.main`
  width: 100%;
  max-width: 560px;
  padding: 32px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);

  @media (max-width: 520px) {
    padding: 20px 16px;
  }
`;

const Divider = styled.hr`
  height: 1px;
  margin: 24px 0;
  background: #eeeeee;
`;

const Message = styled.p`
  padding: 8px 0;
  color: #8a8a8a;
`;
