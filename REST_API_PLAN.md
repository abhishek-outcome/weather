# REST API Plan

## Goal
Add a REST API server that returns weather forecast data by city. No authentication required.

## Endpoints

| Method | Path | Query Params | Description |
|--------|------|-------------|-------------|
| GET | `/api/current` | `city` (required) | Current weather for a city |
| GET | `/api/forecast` | `city` (required), `days` (optional, 1-3, default 3) | Forecast for a city |
| GET | `/api/search` | `query` (required) | Search for matching locations |

## Example Requests

```
GET /api/current?city=London
GET /api/forecast?city=New+York&days=2
GET /api/search?query=Paris
```

## Response Format
- Success: `{ "ok": true, "data": <weather API response> }`
- Error: `{ "ok": false, "error": "<message>" }` with appropriate HTTP status (400 for missing params, 500 for upstream failures)

## New Files
- `tsconfig.json` — TypeScript config (required per CLAUDE.md: new files must be TypeScript)
- `src/server.ts` — Express server with the three endpoints above

## Changes to Existing Files
- `package.json` — Add `serve` script: `ts-node src/server.ts`

## How It Works
1. Server loads `dotenv` and starts Express on port `3000` (or `PORT` env var)
2. Each endpoint validates the required query param, calls the existing functions from `src/api.js`, and returns the raw JSON data from weatherapi.com wrapped in `{ ok, data }`
3. Errors (missing params, upstream API failures) return `{ ok: false, error }` with appropriate status code

## Dependencies to Install
- `express` — HTTP server
- `typescript`, `ts-node`, `@types/express`, `@types/node` — TypeScript support
