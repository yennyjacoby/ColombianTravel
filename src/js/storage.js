export function saveCity(city) {
  localStorage.setItem("lastCity", city);
  localStorage.setItem("lastSearchDate", new Date().toLocaleDateString());
}

export function getSavedCity() {
  return localStorage.getItem("lastCity");
}

export function saveTemperature(temp) {
  localStorage.setItem("lastTemperature", temp);
}