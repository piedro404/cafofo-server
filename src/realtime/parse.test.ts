import { describe, expect, it } from 'vitest';
import { parseClientMessage } from './parse';

describe('parseClientMessage', () => {
  it('should parse a valid JSON message', () => {
    const message = '{"type": "hello", "playerId": "123"}';
    const parsed = parseClientMessage(message);
    expect(parsed).toEqual({ type: 'hello', playerId: '123' });
  });

  it('should return null for invalid JSON', () => {
    const message = '{"type": "hello", "playerId": "123"';
    const parsed = parseClientMessage(message);
    expect(parsed).toBeNull();
  });
});
