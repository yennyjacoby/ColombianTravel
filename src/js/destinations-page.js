import { getDestinations } from "./destinations.js";

async function displayAllDestinations() {
  const destinations = await getDestinations();

  const container =
    document.querySelector("#destination-details");

  container.innerHTML = "";

  destinations.forEach(destination => {
    container.innerHTML += `
      <article class="destination-card">
        <img
          src="${destination.image}"
          alt="${destination.name}"
        >

        <h2>${destination.name}</h2>

        <p>${destination.description}</p>

        <a
          href="/destination.html?id=${destination.id}">
          View Details
        </a>
      </article>
    `;
  });
}

displayAllDestinations();