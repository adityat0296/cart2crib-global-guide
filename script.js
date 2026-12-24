const modal = document.getElementById("request-modal");
const productLink = document.getElementById("product-link");
const toast = document.getElementById("toast");
const requestParams = new URLSearchParams(window.location.search);
const requestedStore = requestParams.get("store");
const requestedItem = requestParams.get("item");
const requestedDirection = requestParams.get("direction");
const requestedCity = requestParams.get("city");
const requestedCountry = requestParams.get("country");
const pickupArea = document.getElementById("pickup-area");
const deliveryArea = document.getElementById("delivery-area");

if (requestedDirection || requestedStore || requestedItem) {
  const city = [requestedCity, requestedCountry].filter(Boolean).join(", ");
  productLink.value = [requestedItem, requestedStore].filter(Boolean).join(" — ");
  if (requestedDirection === "import") {
    pickupArea.value = city;
    deliveryArea.value = "India";
    document.getElementById("request-heading").textContent = "Plan your import to India";
  } else if (requestedDirection === "export") {
    pickupArea.value = "India";
    deliveryArea.value = city;
    document.getElementById("request-heading").textContent = "Plan your export from India";
  }
  modal.showModal();
}

document.querySelectorAll("[data-open-request]").forEach((button) => {
  button.addEventListener("click", () => modal.showModal());
});

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    productLink.value = button.dataset.product;
    modal.showModal();
  });
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    const category = button.dataset.category;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("hidden", category !== "all" && card.dataset.category !== category);
    });
  });
});

document.querySelectorAll(".heart").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("saved");
    button.textContent = button.classList.contains("saved") ? "♥" : "♡";
  });
});

document.getElementById("request-form").addEventListener("submit", (event) => {
  event.preventDefault();
  modal.close();
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
  event.target.reset();
});

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});
