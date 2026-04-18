function calculateBill() {
  const liters = parseFloat(document.getElementById("liters").value);
  const price = parseFloat(document.getElementById("price").value);
  const totalEl = document.getElementById("total");

  if (Number.isNaN(liters) || Number.isNaN(price) || liters < 0 || price < 0) {
    totalEl.textContent = "Please enter valid liters and price.";
    return;
  }

  const total = liters * price;
  totalEl.textContent = `Total Bill: ${total.toFixed(2)}`;
}

function getTemperatureCondition(temp) {
  if (temp > 35) return "🔥 Hot";
  if (temp > 25) return "☀️ Warm";
  if (temp > 15) return "🌤️ Mild";
  return "❄️ Cold";
}

async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const resultEl = document.getElementById("weatherResult");

  if (!city) {
    resultEl.textContent = "Please enter a city name.";
    return;
  }

  try {
    resultEl.textContent = "Loading weather...";

    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      resultEl.textContent = "City not found.";
      return;
    }

    const place = geoData.results[0];
    const { latitude, longitude, name, country } = place;

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`
    );
    const weatherData = await weatherRes.json();

    if (!weatherData.current) {
      resultEl.textContent = "Weather data unavailable right now.";
      return;
    }

    const current = weatherData.current;
    const condition = getTemperatureCondition(current.temperature_2m);

    resultEl.textContent =
      `${name}, ${country}: ${current.temperature_2m}°C, Wind ${current.wind_speed_10m} km/h | ${condition}`;
  } catch (error) {
    resultEl.textContent = "Could not fetch weather. Please try again.";
    console.error(error);
  }
}
