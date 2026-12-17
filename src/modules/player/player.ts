import type { Direction } from '@/protocol';

export type Player = {
  id: string;
  name: string;
  x: number;
  y: number;
  facing: Direction;
};
