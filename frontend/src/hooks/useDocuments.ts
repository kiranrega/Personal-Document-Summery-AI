import { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { uploadDocument, fetchDocuments, deleteDocument } from '../services/api';
import type { UploadedDoc } from '../types';

export function useDocuments() {
  const queryClient = useQueryClient();
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  // ── Fetch list ──────────────────────────────────────────────────────────────
  const { data: documents = [], isLoading: docsLoading } = useQuery<UploadedDoc[]>({
    queryKey: ['documents'],
    queryFn: async () => {
      const { data } = await fetchDocuments();
      return data;
    },
  });

  // ── Upload mutation ─────────────────────────────────────────────────────────
  const uploadMutation = useMutation({
    mutationFn: (file: File) =>
      uploadDocument(file, (p) => setUploadProgress(p)),
    onSuccess: () => {
      setUploadProgress(0);
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
    onError: () => setUploadProgress(0),
  });

  // ── Delete mutation ─────────────────────────────────────────────────────────
  const deleteMutation = useMutation({
    mutationFn: (docId: string) => deleteDocument(docId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['documents'] }),
  });

  const upload = useCallback((file: File) => uploadMutation.mutateAsync(file), [uploadMutation]);
  const remove = useCallback((docId: string) => deleteMutation.mutate(docId), [deleteMutation]);

  return {
    documents,
    docsLoading,
    upload,
    remove,
    uploading:      uploadMutation.isPending,
    uploadProgress,
    uploadSuccess:  uploadMutation.isSuccess,
    uploadError:    uploadMutation.error as Error | null,
  };
}
