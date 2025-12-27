async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const apiKey = "a6b94798dd00e86393de5ea0d670a03a";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const loader = document.getElementById("loader");
  const weatherInfo = document.getElementById("weatherInfo");

  if (city === "") {
    weatherInfo.innerHTML = "<p>Please enter a city name</p>";
    return;
  }

  loader.style.display = "block"; // show loader
  weatherInfo.innerHTML = ""; // clear previous info

  try {
    const response = await fetch(url);
    const data = await response.json();
    loader.style.display = "none"; // hide loader

    if (data.cod === 200) {
      const currentDate = new Date().toLocaleString();
      const weatherHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
        <p><strong>Feels Like:</strong> ${data.main.feels_like} °C</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
        <p><strong>Weather:</strong> ${data.weather[0].main}</p>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather icon" />
        <p><strong>Date & Time:</strong> ${currentDate}</p>
      `;
      weatherInfo.innerHTML = weatherHTML;
    } else {
      weatherInfo.innerHTML = `<p>City not found!</p>`;
    }
  } catch (error) {
    loader.style.display = "none";
    weatherInfo.innerHTML = `<p>Error fetching weather data</p>`;
  }
}

// Auto focus
document.getElementById("cityInput").focus();

// Enter key support
document.getElementById("cityInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    getWeather();
  }
});