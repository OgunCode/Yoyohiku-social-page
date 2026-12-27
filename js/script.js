// Current Cabinet, popups, scroll coin and inquiry copy.
// Wrapped in a function so these names don't leak into the global scope.
(() => {
  'use strict';
  // Public channel data only. Never embed a Twitch token in GitHub Pages.
  const game = document.getElementById("cabinetTitle");
  const description = document.getElementById("cabinetDescription");
  const fallback = [game.textContent, description.textContent];
  const audience = document.getElementById("audience");
  let nextCheck = 0;

  async function readChannel(field) {
    const response = await fetch("https://decapi.me/twitch/" + field + "/yoyohiku", {
      credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store",
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) throw new Error("Channel data unavailable");
    return (await response.text()).trim();
  }

  async function refreshGame() {
    if (document.hidden || Date.now() < nextCheck) return;
    nextCheck = Date.now() + 120000;
    try {
      const name = await readChannel("game");
      if (!name || name.length > 120 || /[<>\r\n]|error|offline|not found|no game|not set|not playing|not currently|could not|unable|invalid|unauthorized|not authorized|rate limit|hasn't|has not|does not exist|^null$/i.test(name)) throw new Error();
      game.textContent = name;
      description.textContent = "Latest Twitch category · Join the Token Hunters for the next run.";
    } catch {
      [game.textContent, description.textContent] = fallback;
    }
  }
  refreshGame();
  document.addEventListener("visibilitychange", refreshGame);
  setInterval(refreshGame, 120000);

  document.getElementById("mediaKit").addEventListener("toggle", async event => {
    if (!event.target.open || audience.dataset.fresh) return;
    try {
      const raw = await readChannel("followcount");
      if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw)) return;
      const total = Number(raw.replaceAll(",", ""));
      if (!Number.isSafeInteger(total) || total < 1) return;
      audience.textContent = total.toLocaleString("en-US") + " followers · refreshed via DecAPI";
      audience.dataset.fresh = "yes";
    } catch { /* Keep the contact link available when stats cannot be verified. */ }
  });
  document.getElementById("currentYear").textContent = new Date().getFullYear();
  // One update per animation frame keeps scrolling smooth.
  const scrollCoin = document.getElementById("scrollCoin");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let coinFrame = 0;

  function updateScrollCoin() {
    coinFrame = 0;
    if (!scrollCoin || reducedMotion.matches) return;
    const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0;
    const travel = Math.max(0, scrollCoin.parentElement.clientWidth - scrollCoin.clientWidth);
    scrollCoin.style.setProperty("--coin-x", `${progress * travel}px`);
  }

  function queueCoinUpdate() {
    if (!coinFrame) coinFrame = requestAnimationFrame(updateScrollCoin);
  }

  window.addEventListener("scroll", queueCoinUpdate, { passive: true });
  window.addEventListener("resize", queueCoinUpdate);
  window.addEventListener("load", queueCoinUpdate);
  reducedMotion.addEventListener("change", queueCoinUpdate);
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(queueCoinUpdate).observe(document.body);
  }
  queueCoinUpdate();


  // Native dialogs handle keyboard focus and Escape automatically.
  document.querySelectorAll("[data-popup]").forEach(button => {
    button.addEventListener("click", () => {
      document.getElementById(button.dataset.popup).showModal();
    });
  });
  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.querySelector(".close-popup").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target === dialog) {
        const box = dialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) dialog.close();
      }
    });
  });
  // Close the popup before following an on-page schedule link.
  document.querySelectorAll('dialog a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => link.closest("dialog").close());
  });

  const copyStatus = document.getElementById("copyStatus");
  document.getElementById("kitInquiry").addEventListener("close", () => {
    copyStatus.textContent = "";
  });
  document.getElementById("copyInquiry").addEventListener("click", async () => {
    const brief = document.getElementById("brief");
    try {
      await navigator.clipboard.writeText(brief.value);
      copyStatus.textContent = "Inquiry copied.";
    } catch {
      brief.focus();
      brief.select();
      copyStatus.textContent = "Your inquiry is selected. Use your device’s Copy command.";
    }
  });
})();
