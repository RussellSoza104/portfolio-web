/** Inicia una única secuencia de comandos al entrar la terminal en pantalla. */
export function initTerminal(terminal: HTMLElement | null, onReveal?: () => void): void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (terminal && !reducedMotion.matches) {
    const mobile = window.matchMedia("(max-width: 39.999rem)");
    const prompts = Array.from(terminal.querySelectorAll<HTMLElement>("[data-terminal-prompt]"));
    const outputs = Array.from(terminal.querySelectorAll<HTMLElement>("[data-terminal-output]"));
    const commands = Array.from(terminal.querySelectorAll<HTMLElement>("[data-terminal-command]"));
    const texts = commands.map((command) => command.textContent ?? "");
    const controller = new AbortController();
    let started = false;

    // Mantener el espacio y el contenido accesible evita saltos y anuncios letra a letra.
    const animatedTexts = commands.map((command, index) => {
      const source = document.createElement("span");
      source.className = "command-source";
      source.textContent = texts[index];
      const animation = document.createElement("span");
      animation.className = "command-animation";
      animation.setAttribute("aria-hidden", "true");
      command.replaceChildren(source, animation);
      command.dataset.typing = "waiting";
      return animation;
    });
    [...prompts, ...outputs].forEach((element) => { element.style.opacity = "0"; });

    function pause(ms: number): Promise<void> {
      return new Promise((resolve, reject) => {
        if (controller.signal.aborted) {
          reject(controller.signal.reason);
          return;
        }
        const cancel = () => {
          window.clearTimeout(timer);
          reject(controller.signal.reason);
        };
        const timer = window.setTimeout(() => {
          controller.signal.removeEventListener("abort", cancel);
          resolve();
        }, ms);
        controller.signal.addEventListener("abort", cancel, { once: true });
      });
    }

    function showAll() {
      controller.abort();
      observer.disconnect();
      commands.forEach((command, index) => {
        command.textContent = texts[index];
        delete command.dataset.typing;
      });
      [...prompts, ...outputs].forEach((element) => { element.style.removeProperty("opacity"); });
      reducedMotion.removeEventListener("change", onMotionChange);
    }

    function onMotionChange(event: MediaQueryListEvent) {
      if (event.matches) showAll();
    }

    async function play() {
      try {
        for (let index = 0; index < commands.length; index++) {
          prompts[index].style.opacity = "1";
          commands[index].dataset.typing = "active";
          const compact = mobile.matches;
          await pause(compact ? 50 : 180);
          for (const character of texts[index]) {
            await pause(compact ? 20 : 45);
            animatedTexts[index].textContent += character;
          }
          await pause(compact ? 60 : 220);
          commands[index].dataset.typing = "done";
          outputs[index].style.opacity = "1";
          onReveal?.();
          await pause(compact ? 100 : 450);
        }
      } finally {
        showAll();
      }
    }

    // Si el lector pasa el primer comando o entra desde abajo, revelar todo.
    const observer = new IntersectionObserver((entries) => {
      const first = prompts[0].getBoundingClientRect();
      if (mobile.matches && first.bottom <= 0 && terminal.getBoundingClientRect().bottom > 0) {
        showAll();
        return;
      }
      if (!started && entries.some(entry => entry.target === prompts[0] && entry.isIntersecting)) {
        started = true;
        void play().catch(() => { /* La cancelación muestra el contenido completo. */ });
      }
    }, { rootMargin: "0px 0px -15% 0px" });
    observer.observe(prompts[0]);
    observer.observe(terminal);
    reducedMotion.addEventListener("change", onMotionChange);
  }
}
