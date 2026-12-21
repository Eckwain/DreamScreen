import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { LocalStorageService } from '../../services/LocalStorage';

const ENTRIES_KEY = ['entries'];

export const useEntries = () => {
  return useQuery({
    queryKey: ENTRIES_KEY,
    queryFn: LocalStorageService.getEntries,
  });
};

export const useSaveEntry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (entry) => {
      const entries = LocalStorageService.getEntries();
      LocalStorageService.saveEntries({ ...entries, [entry.date]: entry });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ENTRIES_KEY });
    },
  });
};

export const useDeleteEntry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (date) => {
      const entries = { ...LocalStorageService.getEntries() };
      delete entries[date];
      LocalStorageService.saveEntries(entries);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ENTRIES_KEY });
    },
  });
};
