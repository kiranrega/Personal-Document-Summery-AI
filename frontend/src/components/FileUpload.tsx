import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useDocuments } from '../hooks/useDocuments';

export default function FileUpload() {
  const { upload, uploading, uploadProgress, uploadSuccess, uploadError } = useDocuments();

  const onDrop = useCallback(
    (accepted: File[]) => { if (accepted[0]) upload(accepted[0]); },
    [upload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'text/plain': ['.txt'], 'text/markdown': ['.md'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
    disabled: uploading,
  });

  return (
    <div className="p-4 border-b border-slate-100">
      <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
        Upload Document
      </h2>

      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all
          ${isDragActive  ? 'border-indigo-400 bg-indigo-50'  : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}
          ${uploading     ? 'cursor-not-allowed opacity-70'   : ''}
        `}
      >
        <input {...getInputProps()} />

        {uploading ? (
          <div className="space-y-2">
            <Loader2 className="mx-auto h-8 w-8 text-indigo-500 animate-spin" />
            <p className="text-sm text-slate-600">Uploading… {uploadProgress}%</p>
            <div className="w-full bg-slate-200 rounded-full h-1.5">
              <div
                className="bg-indigo-500 h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        ) : uploadSuccess ? (
          <div className="space-y-1">
            <CheckCircle className="mx-auto h-8 w-8 text-green-500" />
            <p className="text-sm font-medium text-green-700">Upload complete!</p>
            <p className="text-xs text-slate-400">Drop another file to add more</p>
          </div>
        ) : (
          <div className="space-y-2">
            {isDragActive
              ? <Upload className="mx-auto h-8 w-8 text-indigo-500" />
              : <FileText className="mx-auto h-8 w-8 text-slate-300" />
            }
            <div>
              <p className="text-sm font-medium text-slate-600">
                {isDragActive ? 'Drop it here!' : 'Drop a file or click to browse'}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">PDF, TXT, MD · max 10 MB</p>
            </div>
          </div>
        )}
      </div>

      {uploadError && (
        <div className="mt-2 flex items-start gap-1.5 text-red-600">
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <p className="text-xs">{uploadError.message}</p>
        </div>
      )}
    </div>
  );
}
