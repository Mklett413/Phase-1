(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });
  }

  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    if (!q) return;
    q.addEventListener("click", () => {
      item.classList.toggle("open");
    });
  });

  const filterButtons = document.querySelectorAll(".filter-btn");
  const products = document.querySelectorAll("[data-category]");
  if (filterButtons.length && products.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.dataset.filter;
        products.forEach((p) => {
          const show = target === "all" || p.dataset.category === target;
          p.style.display = show ? "" : "none";
        });
      });
    });
  }
})();
