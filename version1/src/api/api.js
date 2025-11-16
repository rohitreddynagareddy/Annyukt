const BASE_URL = 'http://127.0.0.1:5001/api';

export const callGeminiApi = async (farmerData) => {
  const response = await fetch(`${BASE_URL}/gemini`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(farmerData),
  });
  const data = await response.json();
  return data.summary;
};

export const api_fetchAgriStack = async (farmerId, setLoadingText) => {
  setLoadingText('Connecting to Agri Stack...');
  const response = await fetch(`${BASE_URL}/agristack/${farmerId}`);
  return await response.json();
};

export const api_fetchAlternativeData = async (location, setLoadingText) => {
  setLoadingText('Fetching satellite & weather data...');
  const response = await fetch(`${BASE_URL}/alternativedata/${location}`);
  return await response.json();
};

export const api_runCreditModel = async (agriData, altData, setLoadingText) => {
  setLoadingText('Running AI Credit Model...');
  const response = await fetch(`${BASE_URL}/creditmodel`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ agriData, altData }),
  });
  return await response.json();
};
