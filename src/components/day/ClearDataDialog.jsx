import { useClearEntries } from '../../hooks/useEntryMutations';
import { ConfirmDialog } from '../ui/ConfirmDialog';

export function ClearDataDialog({ onClose }) {
  const clearEntries = useClearEntries();
  const isPending = clearEntries.isPending;

  const handleClose = () => {
    if (!isPending) onClose();
  };

  return (
    <ConfirmDialog
      title="Очистить все данные?"
      description="Все записи о сне и экранном времени будут удалены без возможности восстановления. Демо-данные после очистки не вернутся."
      confirmLabel="Очистить"
      pendingLabel="Очистка…"
      isPending={isPending}
      error={clearEntries.isError ? 'Не удалось очистить данные. Попробуйте ещё раз.' : null}
      onConfirm={() => clearEntries.mutate(undefined, { onSuccess: onClose })}
      onClose={handleClose}
    />
  );
}
