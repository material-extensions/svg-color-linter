import { glob, readFile } from 'node:fs/promises';
import { basename, matchesGlob } from 'node:path';
import * as yaml from 'js-yaml';
import isSvg from 'is-svg';
import {
  Config,
  getColorsOfFile,
  getInvalidColorsOfFile,
  Results,
} from '../core';
import { containsBase64EncodedString, readSvgFile } from './utils';

const GLOB_SPECIAL_CHARACTERS = /[*?[\]{}()!]/;

const isLiteralPath = (filePattern: string): boolean =>
  !GLOB_SPECIAL_CHARACTERS.test(filePattern);

export const analyzeFiles = async (
  filePatterns: string[],
  configFilePath: string
): Promise<Results> => {
  const result: Results = {
    invalidColorResults: [],
    base64Results: [],
    invalidSvgResults: [],
  };

  const config = yaml.load(await readFile(configFilePath, 'utf8')) as Config;

  const excludePatterns: string[] = config?.exclude || [];

  for (const filePattern of filePatterns) {
    const globFiles: string[] = [];
    for await (const entry of glob(filePattern)) {
      globFiles.push(entry);
    }
    if (globFiles.length === 0 && isLiteralPath(filePattern)) {
      globFiles.push(filePattern);
    }

    for (const fileName of globFiles) {
      if (excludePatterns.some((pattern) => matchesGlob(fileName, pattern))) {
        continue;
      }

      const svgFileContent = await readSvgFile(fileName);
      const colors = getColorsOfFile(svgFileContent);

      const fileBasename = basename(fileName);

      if (containsBase64EncodedString(svgFileContent)) {
        result.base64Results.push({ file: fileBasename, base64Error: true });
      } else if (!isSvg(svgFileContent)) {
        result.invalidSvgResults.push({ file: fileBasename, invalidSvg: true });
      } else {
        result.invalidColorResults.push(
          ...getInvalidColorsOfFile(colors, config, fileBasename)
        );
      }
    }
  }
  return result;
};
