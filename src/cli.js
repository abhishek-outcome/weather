#!/usr/bin/env node
import 'dotenv/config';
import { getCurrentWeather, getForecast, searchLocations } from './api.js';
import { formatCurrent, formatForecast, formatSearch } from './formatter.js';

const USAGE = `
Usage:
  node src/cli.js current <location>            Show current weather
  node src/cli.js forecast <location> [days]    Show forecast (1-3 days, default 3)
  node src/cli.js search <query>                Search for locations
  node src/cli.js --help                        Show this help

Examples:
  node src/cli.js current London
  node src/cli.js forecast "New York" 3
  node src/cli.js search Paris
`.trim();

async function main() {
  const [command, ...args] = process.argv.slice(2);

  if (!command || command === '--help') {
    console.log(USAGE);
    return;
  }

  switch (command) {
    case 'current': {
      if (!args.length) {
        console.error('Error: Please provide a location.\n');
        console.log(USAGE);
        process.exit(1);
      }
      const data = await getCurrentWeather(args.join(' '));
      console.log(formatCurrent(data));
      break;
    }

    case 'forecast': {
      if (!args.length) {
        console.error('Error: Please provide a location.\n');
        console.log(USAGE);
        process.exit(1);
      }
      // Last arg is days if numeric, otherwise all args are location
      const lastArg = args[args.length - 1];
      const hasDay = /^\d+$/.test(lastArg);
      const days = hasDay ? parseInt(lastArg, 10) : 3;
      const location = hasDay ? args.slice(0, -1).join(' ') : args.join(' ');
      const data = await getForecast(location, days);
      console.log(formatForecast(data));
      break;
    }

    case 'search': {
      if (!args.length) {
        console.error('Error: Please provide a search query.\n');
        console.log(USAGE);
        process.exit(1);
      }
      const results = await searchLocations(args.join(' '));
      console.log(formatSearch(results));
      break;
    }

    default: {
      console.error(`Error: Unknown command "${command}"\n`);
      console.log(USAGE);
      process.exit(1);
    }
  }
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
