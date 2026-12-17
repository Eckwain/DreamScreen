import { formatDayTitle } from '../../lib/date';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import { MoonIcon } from '../ui/icons';
import { DayDetails } from './DayDetails';

export function DayPanel({ date, entry, onAdd, onEdit, onDelete }) {
  return (
    <Card as="aside" aria-label="Выбранный день">
      <Card.Header>
        <div>
          <Card.Eyebrow>Выбранный день</Card.Eyebrow>
          <Card.Title as="h2">{formatDayTitle(date)}</Card.Title>
        </div>
      </Card.Header>

      <Card.Body>
        {entry ? (
          <DayDetails entry={entry} />
        ) : (
          <EmptyState
            icon={<MoonIcon $size={18} />}
            title="Записей нет"
            description="Отметьте время сна, его качество и часы за экраном"
            action={<Button onClick={onAdd}>Добавить запись</Button>}
          />
        )}
      </Card.Body>

      {entry && (
        <Card.Footer>
          <Button variant="secondary" onClick={onEdit}>
            Изменить
          </Button>
          <Button variant="danger" onClick={onDelete}>
            Удалить
          </Button>
        </Card.Footer>
      )}
    </Card>
  );
}
