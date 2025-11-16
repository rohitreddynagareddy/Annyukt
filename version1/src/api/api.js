
export const callGeminiApi = async (prompt, retries = 3, delay = 1000) => {
  const apiKey = ""; // API key is handled by the environment
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    // No tools or system instructions needed for these simple tasks
  };

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const result = await response.json();
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

      if (text) {
        return text;
      } else {
        throw new Error("No text returned from API.");
      }
    } catch (error) {
      console.error("Gemini API call failed:", error);
      if (i === retries - 1) { // Last retry
        return `Error: Could not generate text. ${error.message}`;
      }
      await new Promise(res => setTimeout(res, delay * (i + 1))); // Simple backoff
    }
  }
};

export const api_fetchAgriStack = (farmerId, setLoadingText) => {
  setLoadingText('Connecting to Agri Stack...');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        farmerId: 'UIDF-8923-1234',
        name: 'R. Kumar',
        location: 'Nashik, Maharashtra',
        landRecords: 'Verified (2.5 Hectares, Plot 7A)',
        cropRegistry: 'Verified (Grapes, Pomegranates)',
        consent: 'Granted (KYC, Data Sharing)',
        fpoMember: true,
      });
    }, 800);
  });
};

export const api_fetchAlternativeData = (location, setLoadingText) => {
  setLoadingText('Fetching satellite & weather data...');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        soilMoisture: 'Optimal',
        weatherForecast: 'Clear (Next 7 days)',
        pestRisk: 'Moderate',
      });
    }, 1200);
  });
};

export const api_runCreditModel = (agriData, altData, setLoadingText) => {
  setLoadingText('Running AI Credit Model...');
  return new Promise((resolve) => {
    setTimeout(() => {
      // Model logic would combine data here
      resolve({
        creditScore: 785,
        scoreStatus: 'Pre-Approved',
        creditLimit: '₹1,50,000',
        xaiFactors: [
          { impact: 'positive', text: `Satellite soil moisture data (${altData.soilMoisture})` },
          { impact: 'positive', text: `Verified land records (${agriData.landRecords})` },
          { impact: 'positive', text: `Consistent crop history (${agriData.cropRegistry})` },
          { impact: 'positive', text: 'Strong FPO membership' },
          { impact: 'negative', text: `Moderate pest risk in region` }
        ],
      });
    }, 1000);
  });
};
