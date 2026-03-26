import { ingestDocument } from '../services/ingest';
import * as vectorStore from '../services/vectorStore';
import DocumentModel from '../models/Document';

jest.mock('../services/vectorStore');
jest.mock('../models/Document', () => ({
  findOne: jest.fn().mockResolvedValue(null),
  create:  jest.fn().mockResolvedValue({}),
}));
jest.mock('langchain/document_loaders/fs/pdf', () => ({
  PDFLoader: jest.fn().mockImplementation(() => ({
    load: jest.fn().mockResolvedValue([
      { pageContent: 'Sample text from PDF page one.', metadata: { source: 'test.pdf', loc: { pageNumber: 1 } } },
      { pageContent: 'Sample text from PDF page two.', metadata: { source: 'test.pdf', loc: { pageNumber: 2 } } },
    ]),
  })),
}));

describe('ingestDocument', () => {
  beforeEach(() => jest.clearAllMocks());

  it('returns docId and chunk count greater than 0', async () => {
    (vectorStore.addDocumentsToVectorStore as jest.Mock).mockResolvedValue(undefined);

    const result = await ingestDocument('/fake/path/test.pdf', 'test.pdf');

    expect(result).toHaveProperty('docId');
    expect(result.docId).toMatch(/^doc_/);
    expect(result.chunks).toBeGreaterThan(0);
  });

  it('calls addDocumentsToVectorStore with the chunked documents', async () => {
    (vectorStore.addDocumentsToVectorStore as jest.Mock).mockResolvedValue(undefined);

    await ingestDocument('/fake/path/test.pdf', 'test.pdf');

    expect(vectorStore.addDocumentsToVectorStore).toHaveBeenCalledTimes(1);
    const calledWith = (vectorStore.addDocumentsToVectorStore as jest.Mock).mock.calls[0][0];
    expect(Array.isArray(calledWith)).toBe(true);
    calledWith.forEach((chunk: { metadata: { fileName: string } }) => {
      expect(chunk.metadata.fileName).toBe('test.pdf');
    });
  });

  it('saves document metadata to MongoDB', async () => {
    (vectorStore.addDocumentsToVectorStore as jest.Mock).mockResolvedValue(undefined);

    await ingestDocument('/fake/path/test.pdf', 'test.pdf');

    expect(DocumentModel.create).toHaveBeenCalledWith(
      expect.objectContaining({ fileName: 'test.pdf' })
    );
  });
});
