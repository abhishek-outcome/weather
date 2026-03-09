const BASE_URL = 'https://api.weatherapi.com/v1';

function getApiKey() {
  const key = process.env.WEATHER_API_KEY;
  if (!key || key === 'your_key_here') {
    throw new Error('Missing API key. Set WEATHER_API_KEY in your .env file.');
  }
  return key;
}

function buildUrl(endpoint, params) {
  const url = new URL(`${BASE_URL}/${endpoint}`);
  url.searchParams.set('key', getApiKey());
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, v);
  }
  return url.toString();
}

async function request(endpoint, params) {
  const url = buildUrl(endpoint, params);
  const res = await fetch(url);
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error?.message ?? `Request failed with status ${res.status}`);
  }
  return json;
}

export async function getCurrentWeather(location) {
  return request('current.json', { q: location });
}

export async function getForecast(location, days = 3) {
  const clampedDays = Math.min(3, Math.max(1, days));
  return request('forecast.json', { q: location, days: clampedDays });
}

export async function searchLocations(query) {
  return request('search.json', { q: query });
}
