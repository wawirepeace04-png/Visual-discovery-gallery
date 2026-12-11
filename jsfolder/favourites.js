
const STORAGE_KEY = "visualDiscoveryFavourites";
//for saved photos
export function getFavourites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function isFavourite(id) {
  return getFavourites().some(photo => photo.id === id);
}

export function toggleFavourite(photo) {
  let favourites = getFavourites();

  if (favourites.some(item => item.id === photo.id)) {
    favourites = favourites.filter(item => item.id !== photo.id);
  } else {
    favourites.push(photo);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));

  return favourites;
}
