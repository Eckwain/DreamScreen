import { useState } from 'react';
import styled from 'styled-components';
import { Calendar } from './components/calendar/Calendar';
import { ClearDataDialog } from './components/day/ClearDataDialog';
import { DeleteEntryDialog } from './components/day/DeleteEntryDialog';
import { DayPanel } from './components/day/DayPanel';
import { EntryFormModal } from './components/day/EntryFormModal';
import { AppFooter } from './components/layout/AppFooter';
import { AppHeader } from './components/layout/AppHeader';
import { MonthStats } from './components/stats/MonthStats';
import { Alert } from './components/ui/Alert';
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';
import { useEntries } from './hooks/useEntries';
import { fromISODate, getCurrentMonth, getDaysInMonth, toISODate } from './lib/date';

export default function App() {
  const { data: entries, isPending, isError, refetch } = useEntries();

  const [visibleMonth, setVisibleMonth] = useState(getCurrentMonth);
  const [selectedDate, setSelectedDate] = useState(() => toISODate(new Date()));
  const [dialog, setDialog] = useState(null);

  function closeDialog() {
    setDialog(null);
  }

  function handleSelectDay(iso) {
    setSelectedDate(iso);
    const date = fromISODate(iso);
    if (date.getFullYear() !== visibleMonth.year || date.getMonth() !== visibleMonth.month) {
      setVisibleMonth({ year: date.getFullYear(), month: date.getMonth() });
    }
  }

  // при переключении месяца выбираем день с тем же числом
  function handleMonthChange(nextMonth) {
    setVisibleMonth(nextMonth);
    const day = Math.min(
      fromISODate(selectedDate).getDate(),
      getDaysInMonth(nextMonth.year, nextMonth.month),
    );
    setSelectedDate(toISODate(new Date(nextMonth.year, nextMonth.month, day)));
  }

  function handleToday() {
    const now = new Date();
    setVisibleMonth({ year: now.getFullYear(), month: now.getMonth() });
    setSelectedDate(toISODate(now));
  }

  return (
    <Page>
      <AppHeader />

      <Container>
        <Main>
          {isPending && (
            <Card>
              <Card.Body>
                <StateText>Загружаем дневник…</StateText>
              </Card.Body>
            </Card>
          )}

          {isError && (
            <Card>
              <Card.Body>
                <StateContent>
                  <Alert>Не удалось загрузить данные из локального хранилища.</Alert>
                  <Button onClick={() => refetch()}>Повторить</Button>
                </StateContent>
              </Card.Body>
            </Card>
          )}

          {entries && (
            <Layout>
              <CalendarArea>
                <Calendar
                  entries={entries}
                  visibleMonth={visibleMonth}
                  selectedDate={selectedDate}
                  onSelectDay={handleSelectDay}
                  onMonthChange={handleMonthChange}
                  onToday={handleToday}
                />
              </CalendarArea>

              <DayArea>
                <DayPanel
                  date={selectedDate}
                  entry={entries[selectedDate]}
                  onAdd={() => setDialog({ type: 'entry' })}
                  onEdit={() => setDialog({ type: 'entry' })}
                  onDelete={() => setDialog({ type: 'delete' })}
                />
              </DayArea>

              <StatsArea>
                <MonthStats year={visibleMonth.year} month={visibleMonth.month} />
              </StatsArea>
            </Layout>
          )}
        </Main>

        <AppFooter onClear={() => setDialog({ type: 'clear' })} disabled={!entries} />
      </Container>

      {dialog?.type === 'entry' && entries && (
        <EntryFormModal
          key={selectedDate}
          date={selectedDate}
          entry={entries[selectedDate]}
          onClose={closeDialog}
        />
      )}
      {dialog?.type === 'delete' && <DeleteEntryDialog date={selectedDate} onClose={closeDialog} />}
      {dialog?.type === 'clear' && <ClearDataDialog onClose={closeDialog} />}
    </Page>
  );
}

const Page = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.bg};
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.layout.pagePadding} 32px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 0 16px 24px;
  }
`;

const Main = styled.main`
  padding-top: 32px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding-top: 24px;
  }
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  grid-template-areas:
    'calendar day'
    'stats day';
  column-gap: 24px;
  row-gap: 32px;
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      'calendar'
      'day'
      'stats';
    row-gap: 24px;
  }
`;

const CalendarArea = styled.div`
  grid-area: calendar;
  min-width: 0;
`;

const DayArea = styled.div`
  position: sticky;
  top: 24px;
  grid-area: day;
  min-width: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    position: static;
  }
`;

const StatsArea = styled.div`
  grid-area: stats;
  min-width: 0;
`;

const StateText = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const StateContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
`;
