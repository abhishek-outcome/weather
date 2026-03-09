# Weather Fetcher CLI — Implementation Plan

## API (weatherapi.com)

- **Base URL**: `https://api.weatherapi.com/v1`
- **Auth**: API key as `key` query param (free tier at weatherapi.com/signup)
- **Endpoints**:
  - `/current.json` — current weather (`q` = location)
  - `/forecast.json` — forecast (`q` = location, `days` = 1-3)
  - `/search.json` — location search (`q` = query)
- The `q` param accepts: city name, zip/postcode, IP address, lat/lon, or airport IATA code

## File Structure

```
weather/
  package.json          # type: "module", depends on dotenv only
  .env                  # WEATHER_API_KEY=your_key_here (gitignored)
  .gitignore
  CLAUDE.md
  PLAN.md
  src/
    cli.js              # Entry point — arg parsing, dotenv, orchestration
    api.js              # HTTP calls (getCurrentWeather, getForecast, searchLocations)
    formatter.js        # Format API JSON into readable terminal output
```

## CLI Usage

```
node src/cli.js current <location>          # Current weather
node src/cli.js forecast <location> [days]  # 1-3 day forecast
node src/cli.js search <query>              # Search locations
```

## Implementation Order

### Step 1: Scaffold

- `npm init -y`
- `npm install dotenv`
- Set `"type": "module"` in package.json
- Add `"start": "node src/cli.js"` script
- Create `.gitignore` (node_modules/, .env)
- Create `.env` with `WEATHER_API_KEY=your_key_here`

### Step 2: `src/api.js` — API Client

Three exported async functions using built-in `fetch` (Node 18+):

- `getCurrentWeather(location)` — GET `/current.json`
- `getForecast(location, days)` — GET `/forecast.json`
- `searchLocations(query)` — GET `/search.json`

Helper: `buildUrl(endpoint, params)` to construct full URL with API key.

Key decisions:
- Read `WEATHER_API_KEY` from `process.env`
- Throw on missing API key with setup instructions
- Throw on non-200 responses using error message from API JSON body

### Step 3: `src/formatter.js` — Output Formatting

Pure functions, no dependencies — just string interpolation:

- `formatCurrent(data)` — location, temp, condition, humidity
- `formatForecast(data)` — multi-line: date, high/low, condition per day
- `formatSearch(results)` — list of "Name, Region, Country" lines

### Step 4: `src/cli.js` — CLI Entry Point

- Import `dotenv/config` to load `.env`
- Parse `process.argv.slice(2)` to get `[command, ...args]`
- Switch on command → call api → formatter → print
- Single try/catch around main logic → `console.error` + `process.exit(1)`
- `--help` or no args → print usage text

No argument parsing library needed for three commands.

### Step 5: Test & Document

- Run `node src/cli.js current London`
- Run `node src/cli.js forecast "New York" 3`
- Run `node src/cli.js search Par`
- Update `CLAUDE.md` with setup and usage instructions

## Error Handling

| Layer | Location | Behavior |
|---|---|---|
| Missing API key | `api.js` | Throw with "Set WEATHER_API_KEY in .env" |
| Non-200 response | `api.js` | Extract error message from API JSON, throw |
| Missing CLI args | `cli.js` | Print usage and exit |
| Network/unexpected | `cli.js` | Top-level catch → stderr + exit code 1 |

## Future Enhancements (Out of Scope)

- Unit tests with `node:test`
- Colored terminal output (ANSI escape codes)
- Response caching to avoid rate limits
- Default location from config or IP geolocation
