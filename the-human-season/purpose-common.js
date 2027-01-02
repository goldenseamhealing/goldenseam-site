/* Golden Seam /the-human-season/ shared UI: mobile nav */
(function () {
  // Mobile menu toggle
  const btn = document.getElementById("gs-menu-btn");
  const nav = document.getElementById("gs-nav");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

})();
