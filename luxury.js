const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("primary-navigation");
const directionButtons = document.querySelectorAll(".direction-option");
const routeDescription = document.getElementById("route-description");
const citySearch = document.getElementById("city-search");
const cityCards = [...document.querySelectorAll(".city-card")];
const resultCount = document.getElementById("result-count");
const emptyState = document.getElementById("empty-state");
const stateOptions = [...document.querySelectorAll(".state-option")];
const mapPins = [...document.querySelectorAll(".map-pin")];
const stateDescriptions = {
  rajasthan: ["Rajasthan · India", "A craft shaped by place.", "Explore blue pottery and hand-block-printed textiles—distinctive regional crafts with stories in their color, pattern, and making."],
  "uttar-pradesh": ["Uttar Pradesh · India", "Skill in every stitch.", "Discover Lucknow chikankari embroidery and the brassware traditions associated with Moradabad."],
  gujarat: ["Gujarat · India", "Patterns with a pulse.", "Explore Kutch embroidery and bandhani textiles, crafts known for expressive color and intricate handwork."],
  maharashtra: ["Maharashtra · India", "A heritage woven in silk.", "Discover Paithani textiles alongside regional produce, each with its own origin, season, and sourcing considerations."],
  "west-bengal": ["West Bengal · India", "A story steeped in craft.", "Explore Darjeeling tea and kantha textiles, two distinct traditions associated with the region."],
  assam: ["Assam · India", "Woven from land and leaf.", "Discover Assam tea and muga silk, regionally distinctive goods with specific sourcing and product requirements."],
  karnataka: ["Karnataka · India", "Made with quiet distinction.", "Explore coffee and Mysore silk, products associated with the state's growing and textile traditions."],
  "tamil-nadu": ["Tamil Nadu · India", "A legacy on the loom.", "Discover Kanchipuram silk and cotton textiles, with provenance and authenticity to confirm for each maker."],
  kerala: ["Kerala · India", "From the coast, with character.", "Explore spices and coir products, regional goods whose grade, origin, and export rules vary by item."]
};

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

function selectState(state) {
  const option = stateOptions.find((item) => item.dataset.state === state);
  const description = stateDescriptions[state];
  if (!option || !description) return;

  stateOptions.forEach((item) => {
    const selected = item === option;
    item.classList.toggle("selected", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  mapPins.forEach((pin) => {
    const selected = pin.dataset.state === state;
    pin.classList.toggle("selected", selected);
    pin.setAttribute("aria-pressed", String(selected));
  });

  document.getElementById("state-origin").textContent = description[0];
  document.getElementById("state-title").textContent = description[1];
  document.getElementById("state-description").textContent = description[2];
  const requestUrl = new URL("./index.html", window.location.href);
  requestUrl.search = new URLSearchParams({
    direction: "export",
    city: option.dataset.city,
    country: "India",
    item: option.dataset.item
  });
  document.getElementById("state-export-link").href = requestUrl.href;
}

stateOptions.forEach((option) => {
  option.addEventListener("click", () => selectState(option.dataset.state));
});
mapPins.forEach((pin) => {
  pin.addEventListener("click", () => selectState(pin.dataset.state));
  pin.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectState(pin.dataset.state);
    }
  });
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
