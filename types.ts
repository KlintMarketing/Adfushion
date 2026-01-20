
export interface UploadedFile {
  id: string;
  data: string; // base64
  mimeType: string;
  name: string;
}

export interface GeneratedImage {
  id: string;
  url: string;
  timestamp: number;
}

export interface GenerationRequest {
  modelImage: UploadedFile | null;
  productImages: UploadedFile[];
  prompt: string;
  style: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS'
}

export interface StylePreset {
  id: string;
  name: string;
  description: string;
  promptModifier: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  modelImages: UploadedFile[];
  productImages: UploadedFile[];
  prompt: string;
  styleId: string;
  generatedImages: GeneratedImage[];
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
  isLoggedIn: boolean;
}
