// Connectors directory — search, filter, and demo connect flow.
(function () {
  "use strict";

  const grid = document.getElementById("grid");
  const cards = Array.from(grid.querySelectorAll(".card"));
  const search = document.getElementById("search");
  const empty = document.getElementById("empty");
  const chips = Array.from(document.querySelectorAll(".chip"));
  const dialog = document.getElementById("connect-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogBody = document.getElementById("dialog-body");

  let activeFilter = "all";

  function applyFilters() {
    const term = search.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const matchesCategory =
        activeFilter === "all" || card.dataset.category === activeFilter;
      const haystack = (
        card.dataset.name + " " + card.textContent
      ).toLowerCase();
      const matchesTerm = term === "" || haystack.includes(term);
      const show = matchesCategory && matchesTerm;
      card.hidden = !show;
      if (show) visible++;
    });

    empty.hidden = visible !== 0;
  }

  search.addEventListener("input", applyFilters);

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeFilter = chip.dataset.filter;
      applyFilters();
    });
  });

  // Demo connect flow — opens a dialog (falls back gracefully if unsupported).
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".connect-btn");
    if (!btn) return;
    const name = btn.dataset.connector;
    dialogTitle.textContent = "Connect " + name;
    dialogBody.textContent =
      "You'll be redirected to authenticate with " +
      name +
      " and authorize access.";
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      alert("Connect " + name);
    }
  });
})();
