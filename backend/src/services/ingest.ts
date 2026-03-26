import { PDFLoader } from 'langchain/document_loaders/fs/pdf';
import { TextLoader } from 'langchain/document_loaders/fs/text';
import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter';
import path from 'path';
import { addDocumentsToVectorStore } from './vectorStore';
import DocumentModel from '../models/Document';

// ── Text Splitter ─────────────────────────────────────────────────────────────
const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 500,
  chunkOverlap: 50,
  separators: ['\n\n', '\n', '. ', ' ', ''],
});

// ── Main ingestion function ───────────────────────────────────────────────────
export async function ingestDocument(filePath: string, fileName: string) {
  const ext = path.extname(fileName).toLowerCase();

  // 1. Load document based on file type
  let loader: PDFLoader | TextLoader;
  if (ext === '.pdf') {
    loader = new PDFLoader(filePath, { splitPages: true });
  } else {
    loader = new TextLoader(filePath);
  }

  const rawDocs = await loader.load();
  if (!rawDocs.length) throw new Error('Could not extract text from the document');

  // 2. Split into chunks
  const chunks = await splitter.splitDocuments(rawDocs);
  if (!chunks.length) throw new Error('Document produced no chunks after splitting');

  // 3. Attach metadata
  const docId = `doc_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  chunks.forEach((chunk) => {
    chunk.metadata = {
      ...chunk.metadata,
      docId,
      fileName,
      source: fileName,
    };
  });

  // 4. Embed + store in ChromaDB
  await addDocumentsToVectorStore(chunks);

  // 5. Persist metadata to MongoDB
  const existing = await DocumentModel.findOne({ fileName });
  if (existing) {
    existing.chunks = chunks.length;
    existing.uploadedAt = new Date();
    await existing.save();
  } else {
    await DocumentModel.create({ docId, fileName, chunks: chunks.length });
  }

  console.log(`✅ Ingested "${fileName}" → ${chunks.length} chunks (docId: ${docId})`);
  return { docId, chunks: chunks.length };
}
