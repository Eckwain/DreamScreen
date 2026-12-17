import { useQuery } from '@tanstack/react-query';
import { fetchEntries } from '../api/entriesApi';

export const ENTRIES_QUERY_KEY = ['entries'];

export function useEntries() {
  return useQuery({
    queryKey: ENTRIES_QUERY_KEY,
    queryFn: fetchEntries,
  });
}
