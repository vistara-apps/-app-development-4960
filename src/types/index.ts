export interface User {
  userId: string;
  email: string;
  username: string;
  subscriptionTier: 'free' | 'pro' | 'team';
}

export interface Project {
  projectId: string;
  projectName: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface Canvas {
  canvasId: string;
  projectId: string;
  canvasState: string;
  versionHistory: string[];
}

export interface Comment {
  commentId: string;
  canvasId: string;
  elementId?: string;
  authorId: string;
  content: string;
  timestamp: string;
  x?: number;
  y?: number;
}

export interface Asset {
  assetId: string;
  canvasId: string;
  url: string;
  type: 'image' | 'screenshot' | 'recording';
}

export interface CanvasObject {
  id: string;
  type: 'rect' | 'circle' | 'line' | 'text' | 'image';
  x: number;
  y: number;
  width?: number;
  height?: number;
  fill?: string;
  stroke?: string;
  text?: string;
  points?: number[];
}

export interface DrawingEvent {
  type: 'object-added' | 'object-modified' | 'object-removed';
  object: CanvasObject;
  userId: string;
}