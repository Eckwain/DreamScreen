import { useMutation, useQueryClient } from '@tanstack/react-query';
import { clearEntries, deleteEntry, saveEntry } from '../api/entriesApi';
import { ENTRIES_QUERY_KEY } from './useEntries';

function useInvalidateEntries() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ENTRIES_QUERY_KEY });
}

export function useSaveEntry() {
  const invalidate = useInvalidateEntries();
  return useMutation({ mutationFn: saveEntry, onSuccess: invalidate });
}

export function useDeleteEntry() {
  const invalidate = useInvalidateEntries();
  return useMutation({ mutationFn: deleteEntry, onSuccess: invalidate });
}

export function useClearEntries() {
  const invalidate = useInvalidateEntries();
  return useMutation({ mutationFn: clearEntries, onSuccess: invalidate });
}
