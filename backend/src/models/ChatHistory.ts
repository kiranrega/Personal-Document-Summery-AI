import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IChatHistory extends Document {
  sessionId: string;
  question:  string;
  answer:    string;
  sources:   string[];
  createdAt: Date;
}

const chatHistorySchema = new Schema<IChatHistory>({
  sessionId: { type: String, required: true, index: true },
  question:  { type: String, required: true },
  answer:    { type: String, required: true },
  sources:   [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

const ChatHistory: Model<IChatHistory> = mongoose.model<IChatHistory>('ChatHistory', chatHistorySchema);
export default ChatHistory;
