export function formatCurrent(data) {
  const { location, current } = data;
  const lines = [
    `${location.name}, ${location.region}, ${location.country}`,
    `Temperature : ${current.temp_c}°C (feels like ${current.feelslike_c}°C)`,
    `Condition   : ${current.condition.text}`,
    `Humidity    : ${current.humidity}%`,
    `Wind        : ${current.wind_kph} km/h ${current.wind_dir}`,
    `Visibility  : ${current.vis_km} km`,
  ];
  return lines.join('\n');
}

export function formatForecast(data) {
  const { location, forecast } = data;
  const header = `Forecast for ${location.name}, ${location.region}, ${location.country}\n`;
  const days = forecast.forecastday.map((day) => {
    const { date, day: d } = day;
    return [
      `  ${date}`,
      `    High: ${d.maxtemp_c}°C  Low: ${d.mintemp_c}°C`,
      `    Condition: ${d.condition.text}`,
      `    Rain chance: ${d.daily_chance_of_rain}%`,
    ].join('\n');
  });
  return header + days.join('\n');
}

export function formatSearch(results) {
  if (results.length === 0) return 'No locations found.';
  return results.map((r) => `${r.name}, ${r.region}, ${r.country}`).join('\n');
}
