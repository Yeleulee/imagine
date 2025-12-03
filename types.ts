export interface GeneratedImage {
  id: string;
  dataUrl: string;
  prompt: string;
  timestamp: number;
  type: 'generated' | 'edited';
}

export enum AppMode {
  GENERATE = 'GENERATE',
  EDIT = 'EDIT'
}

export interface ProcessingState {
  isProcessing: boolean;
  error: string | null;
}

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';