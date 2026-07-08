/**
 * Karawane – Home page script
 * Handles the mobile navigation menu toggle.
 * (Language switching lives in i18n.js, shared across all pages.)
 */
(function () {
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const iconBurger = document.getElementById("iconBurger");
  const iconClose = document.getElementById("iconClose");

  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = !mobileMenu.classList.contains("hidden");

    mobileMenu.classList.toggle("hidden");
    iconBurger.classList.toggle("hidden");
    iconClose.classList.toggle("hidden");
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  // Close mobile menu when a link inside it is tapped
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      iconBurger.classList.remove("hidden");
      iconClose.classList.add("hidden");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
})();
