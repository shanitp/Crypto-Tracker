// During development we proxy `/api` to CoinGecko via Vite dev server
// so we can avoid CORS issues. In production use the real API base.
const BASE_URL = import.meta.env.DEV ? '/api' : 'https://api.coingecko.com/api/v3';

const handleResponse = async (response, contextMessage) => {
  if (!response.ok) {
    let details = '';
    try {
      const text = await response.text();
      details = ` - ${response.status} ${response.statusText}: ${text}`;
    } catch (e) {
      details = ` - ${response.status} ${response.statusText}`;
    }
    throw new Error(`${contextMessage}${details}`);
  }
  return response.json();
};

export const fetchCryptos = async () => {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false`
    );
    return await handleResponse(response, 'Failed to fetch cryptos');
  } catch (err) {
    // rethrow to preserve original stack and message
    throw err;
  }
};

export const fetchCoinData = async (id) => {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`
    );
    return await handleResponse(response, 'Failed to fetch coin data');
  } catch (err) {
    throw err;
  }
};

export const fetchChartData = async (id) => {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/${id}/market_chart?vs_currency=usd&days=7`
    );
    return await handleResponse(response, 'Failed to fetch chart data');
  } catch (err) {
    throw err;
  }
};
