export interface SermonResponse {
  summary: string;
  questions: string[];
  action: string;
}

export interface SermonHistoryItem {
  id: string;
  timestamp: number;
  originalNotes: string;
  response: SermonResponse;
}

export enum CleanStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}