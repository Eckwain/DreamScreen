import { useState } from 'react';
import styled from 'styled-components';
import { useDeleteEntry } from '../data/hooks/useEntries';
import { formatDateLong, formatDayTitle } from '../utils/date';
import { Button } from './Button';
import { DayDetails } from './DayDetails';
import { EntryForm } from './EntryForm';

export const DayPanel = ({ date, entry }) => {
  const [isEditing, setIsEditing] = useState(false);
  const deleteEntry = useDeleteEntry();

  function handleDelete() {
    if (window.confirm(`Удалить запись за ${formatDateLong(date)}?`)) {
      deleteEntry.mutate(date);
    }
  }

  return (
    <section aria-label="Выбранный день">
      <Title>{formatDayTitle(date)}</Title>

      {isEditing ? (
        <EntryForm
          date={date}
          entry={entry}
          onDone={() => setIsEditing(false)}
          onCancel={() => setIsEditing(false)}
        />
      ) : entry ? (
        <>
          <DayDetails entry={entry} />
          <Actions>
            <Button variant="secondary" onClick={() => setIsEditing(true)}>
              Изменить
            </Button>
            <Button variant="danger" onClick={handleDelete} disabled={deleteEntry.isPending}>
              Удалить
            </Button>
          </Actions>
        </>
      ) : (
        <Empty>
          <Text>За этот день записи нет</Text>
          <Button onClick={() => setIsEditing(true)}>Добавить запись</Button>
        </Empty>
      )}
    </section>
  );
};

const Title = styled.h2`
  margin-bottom: 12px;
  font-size: 16px;
  font-weight: 600;
`;

const Actions = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 16px;
`;

const Empty = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
`;

const Text = styled.p`
  color: #8a8a8a;
`;
