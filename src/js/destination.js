import { getDestinations } from "./destinations.js";

const params = new URLSearchParams(window.location.search);

const id = params.get("id");

async function displayDestination() {
  const destinations = await getDestinations();

  const destination = destinations.find(
    item => item.id == id
  );

  if (!destination) {
    document.querySelector("#destination-details").innerHTML =
      "<h2>Destination not found</h2>";
    return;
  }

  document.querySelector("#destination-details").innerHTML = `
    <article class="destination-detail">

      <h1>${destination.name}</h1>

      <img
        src="${destination.image}"
        alt="${destination.name}"
      >

      <p>${destination.description}</p>

      <h2>Location</h2>
      <p><strong>Department:</strong> ${destination.department}</p>
      <p><strong>Region:</strong> ${destination.region}</p>

      <h2>Travel Information</h2>
      <p><strong>Climate:</strong> ${destination.climate}</p>
      <p><strong>Category:</strong> ${destination.category}</p>

      <h2>Highlights</h2>
      <ul>
        ${destination.highlights
          .map(highlight => `<li>${highlight}</li>`)
          .join("")}
      </ul>

    </article>
  `;
}

displayDestination();