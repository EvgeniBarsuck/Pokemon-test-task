import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { listsApi } from '../api';

export function useListsQuery() {
  return useQuery({ queryKey: ['lists'], queryFn: listsApi.listAll });
}

export function useListQuery(id: string | undefined) {
  return useQuery({
    queryKey: ['list', id],
    queryFn: () => listsApi.getOne(id!),
    enabled: Boolean(id),
  });
}

export function useDeleteList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => listsApi.delete(id),
    onSuccess: (_data, id) => {
      void qc.invalidateQueries({ queryKey: ['lists'] });
      qc.removeQueries({ queryKey: ['list', id] });
    },
  });
}

export function useCreateList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: { name: string; pokemonNames: string[] }) => listsApi.create(payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['lists'] }),
  });
}

export function useUploadList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => listsApi.upload(file),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['lists'] }),
  });
}
