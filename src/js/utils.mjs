export async function loadPartial(elementId, filePath) {
  const response = await fetch(filePath);

  if (!response.ok) {
    throw new Error(`Failed to load ${filePath}`);
  }

  const html = await response.text();

  document.getElementById(elementId).innerHTML = html;
}