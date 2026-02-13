const apiKey = "1443d5103a15713873209c986ea0d88e";

async function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (city === "") {
    alert("Enter city name");
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`,
    );

    const data = await response.json();
    console.log(data);

    if (response.status !== 200) {
      document.getElementById("weatherResult").innerText = data.message;
      return;
    }

    document.getElementById("weatherResult").innerHTML = `
      <h2>${data.name}</h2>
      <p>🌡 Temperature: ${data.main.temp} °C</p>
      <p>☁ Weather: ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
  } catch (error) {
    console.error(error);
    alert("Error fetching weather data");
  }
}
