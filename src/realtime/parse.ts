import type { RawData } from 'ws';
import { ClientMessage } from '@/protocol';

// Turns raw bytes from the network into a valid message, or null. Never throws.
export function parseClientMessage(raw: RawData | string): ClientMessage | null {
  try {
    const message = typeof raw === 'string' ? raw : raw.toString();

    return JSON.parse(message) as ClientMessage;
  } catch {
    return null;
  }
}
