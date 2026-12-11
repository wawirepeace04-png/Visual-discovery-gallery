//image preview

const modal = document.getElementById("photo-modal");
const modalImage = document.getElementById("modal-image");
const modalDescription = document.getElementById("modal-description");
const modalCredit = document.getElementById("modal-credit");

export function openModal(photo) {
  modalImage.src = photo.image;
  modalImage.alt = photo.description || "Photograph";
  modalDescription.textContent = photo.description || "";
  modalCredit.href = photo.photoUrl;

  modal.classList.add("active");
  document.body.classList.add("modal-open");
}

export function closeModal() {
  modal.classList.remove("active");
  modalImage.src = "";
  document.body.classList.remove("modal-open");
}

document.getElementById("modal-close").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});
