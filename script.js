const form = document.querySelector("form");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const apiKey = "1b923fe595be4ea2b5a115631251409";

form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  const city = cityInput.value.trim();
  if (!city) {
    weatherResult.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`)
    .then(response => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then(data => {
      const tempC = data.current.temp_c;
      const condition = data.current.condition.text;

      let message = "";

      // Decide message + emoji based on temperature
      if (tempC <= 10) {
        message = `🥶 It's quite chilly in ${data.location.name}.`;
      } else if (tempC >= 11 && tempC <= 29) {
        message = `🌤 The weather in ${data.location.name} is quite pleasant.`;
      } else if (tempC > 29) {
        message = `🔥 Today is quite a scorcher in ${data.location.name}!`;
      }

      weatherResult.innerHTML = `
        <h2>${data.location.name}, ${data.location.country}</h2>
        <p>Temperature: ${tempC}°C</p>
        <p>Condition: ${condition}</p>
        <p>${message}</p>
      `;

      // Convert Unicode emojis to colored Twemoji images
      twemoji.parse(weatherResult);
    })
    .catch(error => {
      weatherResult.innerHTML = `<p>Error: ${error.message}</p>`;
    });
});
