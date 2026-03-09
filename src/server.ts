import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import { getCurrentWeather, getForecast, searchLocations } from './api.js';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.get('/api/current', async (req: Request, res: Response) => {
  const city = req.query.city as string | undefined;
  if (!city) {
    res.status(400).json({ ok: false, error: 'Missing required query param: city' });
    return;
  }
  try {
    const data = await getCurrentWeather(city);
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, error: (err as Error).message });
  }
});

app.get('/api/forecast', async (req: Request, res: Response) => {
  const city = req.query.city as string | undefined;
  if (!city) {
    res.status(400).json({ ok: false, error: 'Missing required query param: city' });
    return;
  }
  const days = req.query.days ? parseInt(req.query.days as string, 10) : 3;
  try {
    const data = await getForecast(city, days);
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, error: (err as Error).message });
  }
});

app.get('/api/search', async (req: Request, res: Response) => {
  const query = req.query.query as string | undefined;
  if (!query) {
    res.status(400).json({ ok: false, error: 'Missing required query param: query' });
    return;
  }
  try {
    const data = await searchLocations(query);
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, error: (err as Error).message });
  }
});

app.listen(PORT, () => {
  console.log(`Weather API server running on http://localhost:${PORT}`);
});
