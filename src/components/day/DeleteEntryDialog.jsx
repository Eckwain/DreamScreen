import { useDeleteEntry } from '../../hooks/useEntryMutations';
import { formatDateLong } from '../../lib/date';
import { ConfirmDialog } from '../ui/ConfirmDialog';

export function DeleteEntryDialog({ date, onClose }) {
  const deleteEntry = useDeleteEntry();
  const isPending = deleteEntry.isPending;

  const handleClose = () => {
    if (!isPending) onClose();
  };

  return (
    <ConfirmDialog
      title="Удалить запись?"
      description={`Запись за ${formatDateLong(date)} будет удалена без возможности восстановления.`}
      confirmLabel="Удалить"
      pendingLabel="Удаление…"
      isPending={isPending}
      error={deleteEntry.isError ? 'Не удалось удалить запись. Попробуйте ещё раз.' : null}
      onConfirm={() => deleteEntry.mutate(date, { onSuccess: onClose })}
      onClose={handleClose}
    />
  );
}
