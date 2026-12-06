import { loadPartial } from "./utils.mjs";
import { getWeather } from "./weather.js";
import {getDestinations, getRandomDestinations} from "./destinations.js";

async function init() {
  await loadPartial("main-header", "/partials/header.html");
  await loadPartial("main-footer", "/partials/footer.html");

  await displayWeather();
  await displayDestinations();

}

init()

async function displayWeather() {
  const weather = await getWeather("Bogota");

  document.querySelector("#weather-card").innerHTML =`
    <h3>${weather.name}</h3>
    <p>Temperature: ${weather.main.temp}°C</p>
    <p>${weather.weather[0].description}</p>
  `;
}
displayWeather();


async function displayDestinations() {
  const destinations = await getDestinations();

  console.log(destinations);


  const featured = getRandomDestinations(destinations);

  const container = document.querySelector("#destination-container");

  featured.forEach(destination => {
    container.innerHTML += `
      <article class="destination-card">
        <img src="${destination.image}" alt="${destination.name}">
        <h3>${destination.name}</h3>
        <p>${destination.description}</p>
      </article>
    `;
  });
}
