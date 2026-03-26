export const sendMessage = jest.fn();
export const uploadDocument = jest.fn();
export const fetchDocuments = jest.fn().mockResolvedValue({ data: [] });
export const deleteDocument = jest.fn();
export const fetchHistory = jest.fn().mockResolvedValue({ data: [] });
export const clearHistory = jest.fn();
export const healthCheck = jest.fn();
