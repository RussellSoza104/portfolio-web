/** Inicializa el menú móvil y el seguimiento de navegación del encabezado. */
export function initHeader(): void {
  const en = document.documentElement.lang === "en";
  const header = document.getElementById("site-header");
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("icon-open");
  const iconClose = document.getElementById("icon-close");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  // 1. Menú móvil
  function toggleMenu(forceClose = false) {
    const isOpen = !mobileMenu?.classList.contains("hidden");
    const shouldClose = forceClose || isOpen;

    mobileMenu?.classList.toggle("hidden", shouldClose);
    iconOpen?.classList.toggle("hidden", !shouldClose);
    iconClose?.classList.toggle("hidden", shouldClose);
    menuBtn?.setAttribute("aria-expanded", String(!shouldClose));
    menuBtn?.setAttribute("aria-label", shouldClose ? (en ? "Open menu" : "Abrir menú") : (en ? "Close menu" : "Cerrar menú"));
  }

  menuBtn?.addEventListener("click", () => toggleMenu());
  mobileLinks.forEach((link) =>
    link.addEventListener("click", () => toggleMenu(true)),
  );

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuBtn?.getAttribute("aria-expanded") === "true") {
      toggleMenu(true);
      menuBtn.focus();
    }
  });

  const desktop = window.matchMedia("(min-width: 64rem)");
  desktop.addEventListener("change", () => {
    if (desktop.matches) {
      const focusInMenu = mobileMenu?.contains(document.activeElement);
      toggleMenu(true);
      if (focusInMenu) header?.querySelector<HTMLAnchorElement>("a")?.focus();
    }
  });

  // Derivar los destinos de los enlaces evita mantener dos listas distintas.
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-link"));
  const sections = [...new Set(navLinks.map((link) => link.hash))]
    .map((hash) => document.getElementById(hash.slice(1)))
    .filter((section): section is HTMLElement => section !== null);

  function updateNavigation() {
    const scrolled = window.scrollY > 24;
    header?.classList.toggle("bg-[var(--bg-primary)]/75", scrolled);
    header?.classList.toggle("backdrop-blur-md", scrolled);
    header?.classList.toggle("border-b", scrolled);
    header?.classList.toggle("border-[var(--border-color)]/60", scrolled);

    const marker = (header?.offsetHeight ?? 0) + 24;
    const active = sections.find((section) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= marker && rect.bottom > marker;
    });
    navLinks.forEach((link) => {
      if (active && link.hash === `#${active.id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  let scheduled = false;
  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      updateNavigation();
      scheduled = false;
    });
  }
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);
  updateNavigation();
}
