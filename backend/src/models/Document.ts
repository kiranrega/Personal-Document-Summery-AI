import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IDocument extends Document {
  docId: string;
  fileName: string;
  chunks: number;
  uploadedAt: Date;
}

const documentSchema = new Schema<IDocument>({
  docId:      { type: String, required: true, unique: true },
  fileName:   { type: String, required: true },
  chunks:     { type: Number, required: true, min: 0 },
  uploadedAt: { type: Date, default: Date.now },
});

const DocumentModel: Model<IDocument> = mongoose.model<IDocument>('Document', documentSchema);
export default DocumentModel;
