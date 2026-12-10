/* KaeruTrack — landing page interactions */
(() => {
  "use strict";

  const ready = () => {
    document.body.classList.add("is-ready");
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      requestAnimationFrame(() => requestAnimationFrame(ready));
    });
  } else {
    requestAnimationFrame(() => requestAnimationFrame(ready));
  }

  // Copiar o código de exemplo do waybill
  const copyButton = document.querySelector("[data-copy]");
  if (copyButton) {
    const code = copyButton.querySelector("[data-code]");
    const original = code ? code.textContent : "";
    const originalLabel = copyButton.getAttribute("aria-label") || "";
    let timer = 0;

    copyButton.addEventListener("click", async () => {
      const value = copyButton.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(value);
      } catch (error) {
        const field = document.createElement("textarea");
        field.value = value;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        field.remove();
      }

      copyButton.classList.add("is-done");
      copyButton.setAttribute("aria-label", "Código copiado");
      if (code) code.textContent = "copiado";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        copyButton.classList.remove("is-done");
        copyButton.setAttribute("aria-label", originalLabel);
        if (code) code.textContent = original;
      }, 1600);
    });
  }

  // Ano do rodapé
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
  const frog = document.getElementById("frog");
  const frogData = window.__FROG;
  if (frog && frogData && frogData.frames && frogData.frames.length) {
    const frames = frogData.frames;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const first = frames.length > 24 ? 24 : 0; // 90°: profile reads best
    frog.textContent = frames[first];
    if (!still.matches) {
      let i = first;
      let timer = 0;
      const tick = () => {
        frog.textContent = frames[++i % frames.length];
      };
      const start = () => {
        timer = timer || setInterval(tick, 50);
      };
      const stop = () => {
        clearInterval(timer);
        timer = 0;
      };
      new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(frog);
      document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    }
  }

  // Downloads reais do GitHub; o HTML traz um número de reserva
  const downloads = document.querySelector("[data-downloads]");
  if (downloads) {
    fetch("https://api.github.com/repos/kkyago/KaeruTrack/releases")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("api"))))
      .then((releases) => {
        const total = releases.reduce(
          (sum, rel) => sum + (rel.assets || []).reduce((n, asset) => n + (asset.download_count || 0), 0),
          0
        );
        if (total) downloads.textContent = total.toLocaleString("pt-BR");
      })
      .catch(() => {});
  }

  // Telas: o aparelho mostra a captura do passo aberto
  const stack = document.querySelector(".stack");
  if (stack) {
    const phone = stack.closest(".stage").querySelector(".stage-phone .shot");
    const items = [...stack.querySelectorAll("details")];
    items.forEach((item) =>
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        items.forEach((other) => {
          if (other !== item) other.open = false;
        });
        phone.src = item.dataset.screen;
      })
    );
  }
})();
