
const API_URL = "https://late-water-1fda.wawirepeace04.workers.dev";
// Pixabay API connection
export async function fetchPhotos(query = "nature", page = 1) {
  const url = `${API_URL}/api/photos?q=${encodeURIComponent(query)}&page=${page}&per_page=20`;

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.error || "Could not fetch photographs");
  }

  return data;
}

