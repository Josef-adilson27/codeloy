export const ALLOWED_FILE_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
  'text/plain', // .txt
  'application/zip',
  'application/x-zip-compressed', // .zip на некоторых Windows-системах
];

export const MAX_CHAT_FILE_SIZE = 5 * 1024 * 1024; // 5 МБ, временно

export const ALLOWED_FILE_EXTENSIONS = ['.pdf', '.docx', '.xlsx', '.txt', '.zip'];