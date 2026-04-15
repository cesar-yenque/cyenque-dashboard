import { fetchWithTimeout } from '../../../common/http/fetch.util';

export async function getWeather(city: string) {

  const url = new URL(process.env.WEATHER_API_URL!);

  url.searchParams.set('key', process.env.WEATHER_API_KEY!);
  url.searchParams.set('q', city);
  url.searchParams.set('aqi', 'no');

  const data = await fetchWithTimeout(url.toString(), 'weather');

  return data;
}