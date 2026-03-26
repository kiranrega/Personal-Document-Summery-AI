import { BrainCircuit } from 'lucide-react';
import FileUpload from './FileUpload';
import DocumentList from './DocumentList';

export default function Sidebar() {
  return (
    <aside className="w-72 shrink-0 h-full flex flex-col border-r border-slate-200 bg-white overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-slate-100">
        <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <BrainCircuit className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="font-bold text-slate-800 text-sm leading-tight">Personal AI</p>
          <p className="text-xs text-slate-400">Document Assistant</p>
        </div>
      </div>

      <FileUpload />
      <DocumentList />

      {/* Footer */}
      <div className="mt-auto px-4 py-4 text-xs text-slate-400 space-y-0.5">
        <p className="font-medium text-slate-500">100% Free Stack</p>
        <p>Gemini Flash · ChromaDB · MongoDB Atlas</p>
        <p>Vercel + Render hosting</p>
      </div>
    </aside>
  );
}
