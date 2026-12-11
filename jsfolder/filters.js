//category filters

const categories = [
  "All",
  "Nature",
  "Travel",
  "Fashion",
  "Architecture",
  "Food",
  "Animals",
  "Technology",
  "Art",
  "People"
];

export function createFilters(container, onSelect) {
  container.innerHTML = "";

  categories.forEach(category => {
    const button = document.createElement("button");

    button.textContent = category;
    button.className = category === "All" ? "filter-btn active" : "filter-btn";

    button.addEventListener("click", () => {
      container.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");
      onSelect(category === "All" ? "nature" : category.toLowerCase());
    });

    container.appendChild(button);
  });
}
