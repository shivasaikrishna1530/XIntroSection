if (window.__snapNavBound) {
  // Menu and dropdown behavior is bound in index.html so a cached copy of
  // this file cannot toggle the class a second time.
} else {
  const body = document.body;
  const overlay = document.querySelector(".overlay");
  const navLinks = document.querySelectorAll(".nav-links > .nav-link");

  function setMenu(open) {
    body.classList.toggle("menu-open", open);
  }

  document.querySelector(".open-menu")?.addEventListener("click", () => setMenu(true));
  document.querySelector(".close-menu")?.addEventListener("click", () => setMenu(false));
  overlay?.addEventListener("click", () => setMenu(false));

  navLinks.forEach((link) => {
    const button = link.querySelector("button");
    const list = link.querySelector(".dropdown-list");
    if (!button || !list) return;

    link.addEventListener("click", (event) => {
      if (!event.target.closest("a")) event.preventDefault();
      event.stopPropagation();
      const willOpen = !link.classList.contains("link-open");
      navLinks.forEach((other) => {
        if (other === link) return;
        other.classList.remove("link-open", "is-open");
        other.querySelector("button")?.setAttribute("aria-expanded", "false");
      });
      link.classList.toggle("link-open", willOpen);
      link.classList.toggle("is-open", willOpen);
      button.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    setMenu(false);
    navLinks.forEach((link) => {
      link.classList.remove("link-open", "is-open");
      link.querySelector("button")?.setAttribute("aria-expanded", "false");
    });
  });
}
