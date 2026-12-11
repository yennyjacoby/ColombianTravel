const apiKey = import.meta.env.VITE_OPENTRIPMAP_KEY;

export async function getAttractions(lat, lon) {
  const response = await fetch(
    `https://api.opentripmap.com/0.1/en/places/radius?radius=5000&lon=${lon}&lat=${lat}&rate=2&limit=5&apikey=${apiKey}`
  );

  if (!response.ok) {
    throw new Error("Failed to load attractions");
  }

  return await response.json();
}



