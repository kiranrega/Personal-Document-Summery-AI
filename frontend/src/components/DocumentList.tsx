import { FileText, Trash2, Loader2 } from 'lucide-react';
import { useDocuments } from '../hooks/useDocuments';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export default function DocumentList() {
  const { documents, docsLoading, remove } = useDocuments();

  if (docsLoading) {
    return (
      <div className="p-4 flex items-center gap-2 text-slate-400 text-sm">
        <Loader2 className="h-4 w-4 animate-spin" /> Loading documents…
      </div>
    );
  }

  if (!documents.length) {
    return (
      <div className="p-4 text-center text-xs text-slate-400">
        No documents yet. Upload one above to get started.
      </div>
    );
  }

  return (
    <div className="p-4 border-b border-slate-100">
      <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
        Your Documents ({documents.length})
      </h2>
      <ul className="space-y-2">
        {documents.map((doc) => (
          <li
            key={doc.docId}
            className="flex items-center gap-2 group rounded-lg p-2 hover:bg-slate-50 transition-colors"
          >
            <FileText className="h-4 w-4 text-indigo-400 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-slate-700 truncate">{doc.fileName}</p>
              <p className="text-xs text-slate-400">{doc.chunks} chunks · {formatDate(doc.uploadedAt)}</p>
            </div>
            <button
              onClick={() => remove(doc.docId)}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded text-slate-400
                         hover:text-red-500 hover:bg-red-50"
              title="Remove document"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
