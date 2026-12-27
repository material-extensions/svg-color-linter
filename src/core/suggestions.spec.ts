import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getSuggestions } from './suggestions';

describe('Get color suggestions', () => {
  it('should give color suggestions for a given color', () => {
    const color = '#FFEBEF';
    const result = getSuggestions(color, [
      '#FFEBEE',
      '#FFCDD2',
      '#EF9A9A',
      '#E57373',
      '#EF5350',
    ]);
    assert.strictEqual(result.length, 5);
  });

  it('should throw an error if the color input value is invalid', () => {
    const color = '#123123123';
    assert.throws(() => getSuggestions(color, []));
  });
});
