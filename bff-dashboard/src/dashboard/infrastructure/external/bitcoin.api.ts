import { fetchWithTimeout } from '../../../common/http/fetch.util';

export async function getBitcoin() {

  const url = new URL(process.env.BITCOIN_API_URL!);

  url.searchParams.set('api_key', process.env.BITCOIN_API_KEY!);

  const data = await fetchWithTimeout(url.toString(), 'bitcoin');

  const btc = data?.Data['BTC-USD'];

  return btc;
}