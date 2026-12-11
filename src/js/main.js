import { loadPartial } from "./utils.mjs";
import { getWeather } from "./weather.js";
import {getDestinations, getRandomDestinations} from "./destinations.js";
import {getAttractions} from "./attractions.js";
import { saveCity, getSavedCity } from "./storage.js";

async function init() {
  await loadPartial("main-header", "/partials/header.html");
  await loadPartial("main-footer", "/partials/footer.html");

  const savedCity = getSavedCity();

  if (savedCity) {
    await displayWeather(savedCity);
  } else {
    await displayWeather("Bogota");
  }

  await displayDestinations();
}


init()

// Weather for each city
async function displayWeather(city) {
  const weather = await getWeather(city);

  document.querySelector("#weather-card").innerHTML =`
    <h3>${weather.name}</h3>
    <p>Temperature: ${weather.main.temp}°C</p>
    <p>${weather.weather[0].description}</p>
  `; 

  localStorage.setItem(
    "lastTemperature",
    weather.main.temp
  );
}


// Search button in main page
document.querySelector(".search-form")
  .addEventListener("submit", async (event) => {
    event.preventDefault();

    const city =
      document.querySelector("#city-input").value.trim();

    if (!city) return;

    saveCity(city);


    console.log(city);

    await displayWeather(city);

    const weather = await getWeather(city);

    const attractions = await getAttractions(
      weather.coord.lat,
      weather.coord.lon
    );

    displayAttractions(attractions);
    console.log(attractions);
  });

// Random display Cards destination in main page
async function displayDestinations() {
  const destinations = await getDestinations();

  console.log(destinations);

  const featured = getRandomDestinations(destinations);

  const container = document.querySelector("#destination-container");

  container.innerHTML = "";

  featured.forEach(destination => {
    container.innerHTML += `
      <article 
        class="destination-card"
        data-id="${destination.id}">
          <img src="${destination.image}" alt="${destination.name}">
        <h3>${destination.name}</h3>
        <p>${destination.description}</p>
      </article>
    `;
  });
  

  document.querySelectorAll(".destination-card")
  .forEach(card => {
    card.addEventListener("click", () => {
      const id = card.dataset.id;

      window.location.href =
        `/destination.html?id=${id}`;
    });
  });
}

function displayAttractions(attractions) {
  const container =
    document.querySelector("#attractions-container");

  container.innerHTML = "";

  attractions.features.forEach(place => {
    const name =
      place.properties.name || "Unnamed Attraction";

    container.innerHTML += `
      <article class="attraction-card">
        <h3>${name}</h3>
      </article>
    `;
  });
}


// Event getting into about page
document.addEventListener("click", (event) => {
  if (event.target.id === "about-link") {
    console.log("About page selected");
  }
});