
import { isFavourite, toggleFavourite } from "./favourites.js";
import { openModal } from "./modal.js";

const gallery = document.getElementById("gallery-grid");

export function displayPhotos(photos, clear = false) {
  if (clear) gallery.innerHTML = "";

  photos.forEach(photo => {
    const card = document.createElement("article");
    card.className = "image-card";

    const image = document.createElement("img");
    image.src = photo.image;
    image.alt = photo.description || "Pixabay photograph";
    image.loading = "lazy";

    image.addEventListener("click", () => openModal(photo));

    const info = document.createElement("div");
    info.className = "image-info";

    const description = document.createElement("p");
    description.textContent = photo.description || "Beautiful photograph";

    const credit = document.createElement("a");
    credit.href = photo.photoUrl;
    credit.target = "_blank";
    credit.rel = "noopener noreferrer";
    credit.textContent = `Photo by ${photo.photographer} · Pixabay`;

    const favouriteButton = document.createElement("button");
    favouriteButton.className = "favourite-btn";
    favouriteButton.textContent = isFavourite(photo.id) ? "♥" : "♡";
    favouriteButton.setAttribute("aria-label", "Toggle favourite");

    favouriteButton.addEventListener("click", () => {
      toggleFavourite(photo);
      favouriteButton.textContent = isFavourite(photo.id) ? "♥" : "♡";
    });

    info.append(description, credit, favouriteButton);
    card.append(image, info);
    gallery.appendChild(card);
  });
}

export function showFavouritePhotos(photos) {
  gallery.innerHTML = "";

  if (!photos.length) {
    gallery.innerHTML = "<p>You haven't saved any favourites yet.</p>";
    return;
  }

  displayPhotos(photos, true);
}

