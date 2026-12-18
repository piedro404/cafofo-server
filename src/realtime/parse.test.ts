import { describe, expect, it } from 'vitest';
import { PROTOCOL_VERSION } from '@/protocol';
import { parseClientMessage } from './parse';

describe('parseClientMessage', () => {
  it('returns null for text that is not JSON', () => {
    expect(parseClientMessage('not json')).toBeNull();
  });

  it('returns null for an unknown type', () => {
    expect(parseClientMessage('{"type":"hacker"}')).toBeNull();
  });

  it('returns null for a move with an invalid direction', () => {
    expect(parseClientMessage('{"type":"move","direction":"diagonal"}')).toBeNull();
  });

  it.each(['', '   '])('returns null for a hello with a blank name (%j)', (name) => {
    const raw = JSON.stringify({ type: 'hello', version: PROTOCOL_VERSION, name });

    expect(parseClientMessage(raw)).toBeNull();
  });

  it('returns a valid hello with the name trimmed', () => {
    const raw = JSON.stringify({ type: 'hello', version: PROTOCOL_VERSION, name: '  Pedro  ' });

    expect(parseClientMessage(raw)).toEqual({
      type: 'hello',
      version: PROTOCOL_VERSION,
      name: 'Pedro',
    });
  });
});
