document.addEventListener("DOMContentLoaded", () => {
  const pageSections = document.querySelectorAll(".page-view");
  const pageLinks = document.querySelectorAll("[data-page]");
  const nav = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");

  // Show one section at a time while keeping all page content inside index.html.
  function showPage(pageName) {
    const validPage = document.getElementById(pageName) ? pageName : "home";

    pageSections.forEach((section) => {
      const isCurrent = section.id === validPage;
      section.hidden = !isCurrent;
      section.classList.toggle("active", isCurrent);
    });

    document.querySelectorAll(".nav-links a[data-page]").forEach((link) => {
      const isCurrent = link.dataset.page === validPage;
      link.classList.toggle("active", isCurrent);
      if (isCurrent) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    if (nav) nav.classList.remove("open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  pageLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const pageName = link.dataset.page;
      if (!pageName) return;
      event.preventDefault();
      history.pushState({ page: pageName }, "", `#${pageName}`);
      showPage(pageName);
    });
  });

  window.addEventListener("popstate", () => {
    showPage(window.location.hash.slice(1) || "home");
  });

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("staticForm");
  const status = document.getElementById("staticStatus");
  if (form && status) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      status.hidden = false;
      status.textContent =
        "This is a static website. Your message has not been sent. Please use the school email or phone number shown on this page.";
      form.reset();
    });
  }

  // Load the section requested in the URL, or show the homepage by default.
  showPage(window.location.hash.slice(1) || "home");
});
