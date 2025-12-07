export interface Photo {
  id: number;
  url: string;
  caption: string;
  message?: string;
  rotation: number;
  x?: number;
  y?: number;
}

export interface RabbitState {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  scale: number;
  type: 'normal' | 'crazy' | 'holding-cake';
  color: string;
  expression: 'happy' | 'crazy' | 'angry' | 'shocked';
}

export interface StickerData {
    id: number;
    type: 'bunny' | 'heart' | 'star' | 'cake' | 'text' | 'crown';
    x: number;
    y: number;
    rotation: number;
    scale: number;
    content?: string;
}

export type RoomType = 'gallery' | 'gift' | 'party';

declare global {
  interface Window {
    confetti: any;
  }
}