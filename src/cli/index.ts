import { parseArgs } from 'node:util';
import { printHelp } from './commands/printHelp';
import { printResults } from './commands/printResults';
import { printVersion } from './commands/printVersion';
import { options } from './config/options';

const run = async () => {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2),
    options,
    allowPositionals: true,
  });
  const args = { ...values, _: positionals };

  if (args.version) {
    printVersion();
    return;
  }
  if (args.help) {
    printHelp();
    return;
  }

  if (!args.config) {
    console.log('A config file must be provided.');
    printHelp();
    process.exit(1);
  }

  const hasNoFilePatterns = args._.length === 0;
  if (hasNoFilePatterns) {
    console.log('At least one file pattern must be provided.');
    printHelp();
    process.exit(1);
  }

  await printResults(args._, args.config);
};

try {
  run();
} catch (error) {
  console.error(error);
  process.exit(1);
}
