const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("primary-navigation");
const directionButtons = document.querySelectorAll(".direction-option");
const routeDescription = document.getElementById("route-description");
const citySearch = document.getElementById("city-search");
const cityCards = [...document.querySelectorAll(".city-card")];
const resultCount = document.getElementById("result-count");
const emptyState = document.getElementById("empty-state");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.querySelector(".menu-icon").textContent = isOpen ? "−" : "+";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.querySelector(".menu-icon").textContent = "+";
  });
});

function setDirection(direction) {
  const isImport = direction === "import";
  directionButtons.forEach((button) => {
    const selected = button.dataset.direction === direction;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelectorAll(".direction-link").forEach((link) => {
    link.href = isImport ? link.dataset.importHref : link.dataset.exportHref;
    link.firstChild.textContent = isImport ? "Explore import route " : "Explore export route ";
  });
  document.querySelectorAll(".product-link").forEach((link) => {
    link.firstChild.textContent = isImport ? "Explore this edit " : "Request export ";
  });
  routeDescription.textContent = isImport
    ? "Bring a find from abroad to India."
    : "Send Indian goods to a destination abroad.";
}

directionButtons.forEach((button) => {
  button.addEventListener("click", () => setDirection(button.dataset.direction));
});

function filterCities() {
  const query = citySearch.value.trim().toLocaleLowerCase();
  let visibleCount = 0;
  cityCards.forEach((card) => {
    const haystack = `${card.dataset.city} ${card.dataset.country} ${card.dataset.region} ${card.dataset.city === "Seoul" ? "korea" : ""}`.toLocaleLowerCase();
    const matches = haystack.includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });
  resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "destination" : "destinations"}`;
  emptyState.hidden = visibleCount !== 0;
}

citySearch.addEventListener("input", filterCities);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    citySearch.focus();
  }
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.querySelector(".menu-icon").textContent = "+";
    menuButton.focus();
  }
});
