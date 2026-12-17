import { useSaveEntry } from '../../hooks/useEntryMutations';
import { useEntryForm } from '../../hooks/useEntryForm';
import { formatDayTitle } from '../../lib/date';
import { Alert } from '../ui/Alert';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { EntryForm } from './EntryForm';

export function EntryFormModal({ date, entry, onClose }) {
  const saveEntry = useSaveEntry();
  const isEdit = Boolean(entry);
  const isPending = saveEntry.isPending;

  const handleClose = () => {
    if (!isPending) onClose();
  };

  const { values, errors, setField, handleSubmit } = useEntryForm({
    date,
    entry,
    onSubmit: (payload) => saveEntry.mutate(payload, { onSuccess: onClose }),
  });

  return (
    <Modal onClose={handleClose}>
      <form onSubmit={handleSubmit} noValidate>
        <Modal.Header
          title={isEdit ? 'Редактировать запись' : 'Новая запись'}
          subtitle={formatDayTitle(date)}
        />
        <Modal.Body>
          <EntryForm values={values} errors={errors} onChange={setField} />
          {saveEntry.isError && <Alert>Не удалось сохранить запись. Попробуйте ещё раз.</Alert>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="ghost" onClick={handleClose} disabled={isPending}>
            Отмена
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? 'Сохранение…' : 'Сохранить'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
}
