

import { fetchPhotos } from "./data.js";
import { displayPhotos, showFavouritePhotos } from "./gallery.js";
import { createFilters } from "./filters.js";
import { getFavourites } from "./favourites.js";
import { setupSearch } from "./search.js";

const gallery = document.getElementById("gallery-grid");
const status = document.getElementById("status");
const count = document.getElementById("photo-count");
const title = document.getElementById("gallery-title");
const filterContainer = document.getElementById("category-filters");
const loadMore = document.getElementById("load-more");
const favouritesButton = document.getElementById("show-favourites");

let currentQuery = "nature";
let currentPage = 1;
let totalPages = 1;
let loading = false;
let showingFavourites = false;

async function loadGallery(query, page = 1) {
  if (loading) return;

  loading = true;
  showingFavourites = false;
  status.textContent = "Loading photographs...";
  loadMore.hidden = true;

  try {
    const data = await fetchPhotos(query, page);

    displayPhotos(data.results, page === 1);

    currentQuery = query;
    currentPage = page;
    totalPages = Math.ceil(data.totalHits / 20);

    count.textContent = `${data.total} photos`;
    status.textContent = data.results.length
      ? ""
      : "No photographs found. Try another search.";

    loadMore.hidden = currentPage >= totalPages || !data.results.length;
    title.textContent = query === "nature"
      ? "Discover photos"
      : `Explore ${query}`;

  } catch (error) {
    console.error(error);
    status.textContent = "Could not load photographs. Check your connection.";
  } finally {
    loading = false;
  }
}

createFilters(filterContainer, query => {
  document.getElementById("search-input").value = "";
  loadGallery(query);
});

setupSearch(query => {
  filterContainer.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  loadGallery(query);
});

loadMore.addEventListener("click", () => {
  if (!loading && currentPage < totalPages) {
    loadGallery(currentQuery, currentPage + 1);
  }
});

favouritesButton.addEventListener("click", () => {
  showingFavourites = true;

  const favourites = getFavourites();

  title.textContent = "Your favourites";
  count.textContent = `${favourites.length} saved`;
  status.textContent = "";
  loadMore.hidden = true;

  showFavouritePhotos(favourites);
});

loadGallery("nature");
