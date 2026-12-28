/** Inicia una única secuencia de comandos al entrar la terminal en pantalla. */
export function initTerminal(terminal: HTMLElement | null, onReveal?: () => void): void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (terminal && !reducedMotion.matches) {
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
          await pause(180);
          for (const character of texts[index]) {
            await pause(45);
            animatedTexts[index].textContent += character;
          }
          await pause(220);
          commands[index].dataset.typing = "done";
          outputs[index].style.opacity = "1";
          onReveal?.();
          await pause(450);
        }
      } finally {
        showAll();
      }
    }

    // Observar el primer comando funciona también cuando la sección supera el alto de pantalla.
    const observer = new IntersectionObserver((entries) => {
      if (!started && entries.some((entry) => entry.isIntersecting)) {
        started = true;
        observer.disconnect();
        void play().catch(() => { /* La cancelación muestra el contenido completo. */ });
      }
    }, { rootMargin: "0px 0px -15% 0px" });
    observer.observe(prompts[0]);
    reducedMotion.addEventListener("change", onMotionChange);
  }
}
