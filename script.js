document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  const quickSearchForm = document.querySelector("#quickSearchForm");
  if (quickSearchForm) {
    quickSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      window.location.href = "tours.html";
    });
  }

  const searchInput = document.querySelector("#tourSearch");
  const typeSelect = document.querySelector("#tourType");
  const cards = Array.from(document.querySelectorAll(".offer"));

  function filterTours() {
    const query = (searchInput?.value || "").toLowerCase().trim();
    const type = typeSelect?.value || "";

    cards.forEach((card) => {
      const text = card.dataset.text || "";
      const cardType = card.dataset.type || "";
      const matchesText = !query || text.includes(query);
      const matchesType = !type || cardType === type;
      card.classList.toggle("hidden", !(matchesText && matchesType));
    });
  }

  if (searchInput) searchInput.addEventListener("input", filterTours);
  if (typeSelect) typeSelect.addEventListener("change", filterTours);

  const bookingForm = document.querySelector("#bookingForm");
  const formNote = document.querySelector("#formNote");

  if (bookingForm && formNote) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formNote.textContent = "Дякуємо! Заявку сформовано. Для реального сайту можна підключити відправку на email або CRM.";
      bookingForm.reset();
    });
  }
});
