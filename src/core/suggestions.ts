import chroma from 'chroma-js';
import { ColorSuggestion } from './models';
import { isValidColor, toHexColor } from './utils';

const MAX_SUGGESTIONS = 5;

const getSuggestions = (
  color: string,
  palette: string[]
): ColorSuggestion[] => {
  if (!isValidColor(color)) {
    throw new Error(`The given color "${color}" is not valid!`);
  }

  color = toHexColor(color);

  const distances = palette
    .map((paletteColor) => ({
      distance: chroma.deltaE(paletteColor, color),
      color: paletteColor,
    }))
    .sort((a, b) => a.distance - b.distance);

  const suggestedColors: ColorSuggestion[] = [];

  const closestDistances = distances.slice(0, MAX_SUGGESTIONS);
  closestDistances.forEach((distance) => {
    const suggestedColor = distance.color;
    suggestedColors.push({
      hex: suggestedColor,
      distance: distance.distance,
    });
  });

  return suggestedColors;
};

export { getSuggestions };
