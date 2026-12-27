import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { validateColor } from './validate-color';

describe('Validate colors', () => {
  it('should validate if a given color is part of the color palette', () => {
    const color = '#FFEBEE';
    const result = validateColor(color, [color]);
    assert.strictEqual(result, true);
  });

  it('should validate if a given color is part of the color palette by being case insensitive', () => {
    const color = '#ffebee';
    const result = validateColor(color, ['#FFEBEE']);
    assert.strictEqual(result, true);
  });

  it('should detect if a given color is not part of the color palette', () => {
    const color = '#FFEBEF';
    const result = validateColor(color, []);
    assert.strictEqual(result, false);
  });

  it('should throw an error if the color input value is invalid', () => {
    const color = '#123123123';
    assert.throws(() => validateColor(color, []));
  });
});
