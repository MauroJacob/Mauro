export enum EmotionColor {
  RED = 'red',
  ORANGE = 'orange',
  YELLOW = 'yellow',
  GREEN = 'green',
  PURPLE = 'purple',
  GRAY = 'gray',
  BLUE = 'blue' // Sometimes used for Surprise depending on interpretation, usually Light Yellow/Orange in this wheel, but we map loosely
}

export interface Emotion {
  id: string;
  name: string;
  emoji: string;
  color: EmotionColor;
  description: string; // Child-friendly definition
  children?: Emotion[];
}

export interface HistoryItem {
  level: number;
  emotion: Emotion;
}