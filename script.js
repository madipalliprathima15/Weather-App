async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();

    if (!geoData.results) {
      alert("City not found!");
      return;
    }

    const lat = geoData.results[0].latitude;
    const lon = geoData.results[0].longitude;
    const name = geoData.results[0].name;

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;
    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();
    const current = weatherData.current;

    document.getElementById("cityName").innerText = name;
    document.getElementById("temp").innerText = Math.round(current.temperature_2m) + "°C";
    document.getElementById("desc").innerText = "Weather Code: " + current.weather_code;
    document.getElementById("details").innerText = `Humidity: ${current.relative_humidity_2m}% | Wind: ${current.wind_speed_10m} km/h`;

  } catch (error) {
    alert("Something went wrong. Check internet.");
  }
}