import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';
import { getInvalidColorsOfFile } from './get-invalid-colors-of-file';
import { Config, InvalidColorResult } from './models';

describe('getInvalidColorsOfFile', () => {
  const examplePalette = ['#ff0000', '#00ff00', '#0000ff'];
  const mockConfig: Config = {
    colors: examplePalette,
  };

  it('should return an empty array if all colors are valid and in the palette', () => {
    const colors = ['#ff0000', '#00ff00'];
    const fileName = 'test.svg';
    assert.deepStrictEqual(
      getInvalidColorsOfFile(colors, mockConfig, fileName),
      []
    );
  });

  it('should identify invalid colors not in the palette', () => {
    const colors = ['#ff0000', '#invalid'];
    const fileName = 'test.svg';
    const noSuggestionsForUnparsableColor: never[] = [];
    const expected: InvalidColorResult[] = [
      {
        file: fileName,
        invalidColor: '#invalid',
        suggestions: noSuggestionsForUnparsableColor,
      },
    ];
    assert.deepStrictEqual(
      getInvalidColorsOfFile(colors, mockConfig, fileName),
      expected
    );
  });

  it('should exclude specified files from analysis', () => {
    const colors = ['#f0f0f0'];
    const fileName = 'icon1.svg';
    const excludePatterns = ['*.svg'];
    const mockConfigWithExclude: Config = {
      ...mockConfig,
      exclude: excludePatterns,
    };
    assert.deepStrictEqual(
      getInvalidColorsOfFile(colors, mockConfigWithExclude, fileName),
      []
    );
  });
});
