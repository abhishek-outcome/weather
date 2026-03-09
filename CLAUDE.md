# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Setup

1. Install dependencies: `npm install`
2. Add your API key to `.env`: `WEATHER_API_KEY=your_key_here` (get a free key at weatherapi.com/signup)

## Commands

```bash
npm start current <location>            # Current weather
npm start forecast <location> [days]    # Forecast (1-3 days, default 3)
npm start search <query>                # Search locations

# Or run directly:
node src/cli.js current London
node src/cli.js forecast "New York" 3
node src/cli.js search Paris
```

## Architecture

- `src/api.js` — All HTTP calls to `https://api.weatherapi.com/v1`. Exports `getCurrentWeather`, `getForecast`, `searchLocations`. Reads API key from `process.env.WEATHER_API_KEY`.
- `src/formatter.js` — Pure formatting functions: `formatCurrent`, `formatForecast`, `formatSearch`. No dependencies.
- `src/cli.js` — Entry point. Loads dotenv, parses `process.argv`, calls api → formatter → print. Single top-level try/catch.

Uses Node.js built-in `fetch` (requires Node 18+). Only external dependency is `dotenv`.

## New Files

Use TypeScript for any new files added to this project.
