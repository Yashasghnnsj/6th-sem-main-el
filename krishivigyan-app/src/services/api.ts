const OPENROUTER_API_KEY = 'sk-or-v1-your-key-here'; // Set your OpenRouter API key here

export async function fetchWeather(lat: number, lon: number) {
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code&timezone=auto`);
    if (!res.ok) throw new Error('Weather fetch failed');
    const data = await res.json();
    return {
      temperature: data.current?.temperature_2m ?? '--',
      humidity: data.current?.relative_humidity_2m ?? '--',
      rainfall: data.current?.precipitation ?? 0,
      weather_code: data.current?.weather_code ?? 0,
    };
  } catch {
    return { temperature: 28, humidity: 65, rainfall: 0.5, weather_code: 0 };
  }
}

export async function chatWithVani(message: string, history: { role: string; content: string }[], context = '') {
  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${OPENROUTER_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-lite-preview-02-05:free',
        messages: [
          { role: 'system', content: `You are Vani AI, a smart farming assistant for Karnataka farmers. Provide concise, practical advice on crops, soil, weather, pests, and market prices. Use Kannada or English.${context ? `\nContext: ${context}` : ''}` },
          ...history.slice(-10),
          { role: 'user', content: message },
        ],
      }),
    });
    const data = await res.json();
    return data.choices?.[0]?.message?.content || 'Sorry, I could not process that.';
  } catch {
    return 'Sorry, I am offline. Please try again later.';
  }
}

export async function analyzeDiseaseImage(base64Image: string) {
  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${OPENROUTER_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-lite-preview-02-05:free',
        messages: [
          { role: 'user', content: [
            { type: 'text', text: 'Identify the plant disease in this image. Respond in JSON format: {"disease": "name", "confidence": 0-100, "chemical": "treatment", "organic": "treatment", "description": "brief explanation"}' },
            { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${base64Image}` } },
          ]},
        ],
      }),
    });
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content || '';
    try { return JSON.parse(text.match(/\{[\s\S]*\}/)?.[0] || '{}'); } catch { return null; }
  } catch {
    return null;
  }
}

export function getSimulatedWeather() {
  return { temperature: 28 + Math.floor(Math.random() * 6), humidity: 55 + Math.floor(Math.random() * 20), rainfall: Math.floor(Math.random() * 10) };
}

export function getDiseaseRisk(cropName: string, weather: { temperature: number; humidity: number }) {
  const crops: Record<string, any[]> = {
    'Paddy': [
      { disease_name: 'Blast', risk: weather.humidity > 70 ? 'High' : 'Medium', symptoms: 'Diamond-shaped lesions', treatment: 'Carbendazim 50% WP @ 0.1%' },
      { disease_name: 'Bacterial Leaf Blight', risk: weather.rainfall > 5 ? 'High' : 'Low', symptoms: 'Yellow streaks', treatment: 'Streptocycline @ 100g/200L' },
    ],
    'Tomato': [
      { disease_name: 'Late Blight', risk: weather.humidity > 75 ? 'High' : 'Medium', symptoms: 'Water-soaked lesions', treatment: 'Mancozeb 75% WP @ 2.5g/L' },
    ],
    'Potato': [
      { disease_name: 'Late Blight', risk: weather.humidity > 70 ? 'High' : 'Medium', symptoms: 'Dark lesions on leaves', treatment: 'Chlorothalonil 75% WP @ 2g/L' },
    ],
    'Maize': [
      { disease_name: 'Turcicum Leaf Blight', risk: weather.humidity > 65 ? 'High' : 'Medium', symptoms: 'Cigar-shaped lesions', treatment: 'Mancozeb @ 2.5g/L' },
    ],
    'Sugarcane': [
      { disease_name: 'Red Rot', risk: weather.rainfall > 3 ? 'High' : 'Medium', symptoms: 'Internal stalk reddening', treatment: 'Setch treatment + Carbendazim' },
    ],
  };
  return crops[cropName] || [];
}
