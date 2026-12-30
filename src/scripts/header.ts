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
  function dismissOutsideMenu(event: Event) {
    if (menuBtn?.getAttribute("aria-expanded") !== "true" || !(event.target instanceof Node)) return;
    if (!menuBtn.contains(event.target) && !mobileMenu?.contains(event.target)) toggleMenu(true);
  }
  document.addEventListener("pointerdown", dismissOutsideMenu);
  document.addEventListener("focusin", dismissOutsideMenu);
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

  // El navegador restaura píxeles al recargar. Mantener el destino del enlace
  // mientras cambian las alturas, hasta que el visitante decida desplazarse.
  const anchors = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
  let target: HTMLElement | undefined;
  let lastTop = 0;

  function anchorTop(section: HTMLElement) {
    const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
    return Math.max(0, section.getBoundingClientRect().top + window.scrollY - margin);
  }

  function alignTarget(force = false) {
    if (!target) return;
    const top = anchorTop(target);
    if (!force && Math.abs(top - lastTop) < 1) return;
    lastTop = top;
    if (Math.abs(window.scrollY - top) >= 1) {
      window.scrollTo({ top, behavior: "instant" });
    }
  }

  function trackAnchor() {
    target = anchors.find(section => location.hash === "#" + section.id);
    lastTop = target ? anchorTop(target) : 0;
  }

  function releaseAnchor() {
    target = undefined;
  }

  trackAnchor();
  window.addEventListener("hashchange", trackAnchor);
  window.addEventListener("pageshow", event => {
    if (!event.persisted) requestAnimationFrame(() => alignTarget(true));
  });
  document.addEventListener("click", event => {
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    if (link?.getAttribute("href") === location.hash) trackAnchor();
  });
  window.addEventListener("wheel", releaseAnchor, { passive: true });
  window.addEventListener("touchmove", releaseAnchor, { passive: true });
  window.addEventListener("pointerdown", event => {
    if (event.clientX >= document.documentElement.clientWidth) releaseAnchor();
  });
  window.addEventListener("keydown", event => {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Tab"].includes(event.key)) {
      releaseAnchor();
    }
  });
  const layoutObserver = new ResizeObserver(() => {
    alignTarget();
    scheduleUpdate();
  });
  anchors.forEach(section => layoutObserver.observe(section));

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
