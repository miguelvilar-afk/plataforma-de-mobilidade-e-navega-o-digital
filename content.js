(() => {
  "use strict";

  const defaults = {
    enabled: true,
    profile: "custom",
    autoRead: false,
    fontScale: 100,
    highContrast: false,
    darkMode: false,
    underlineLinks: false,
    largeTargets: false,
    reduceMotion: false,
    focusMode: false,
    grayscale: false,
    colorVisionMode: "normal",
    readingGuide: false,
    visualAlerts: true
  };

  let prefs = { ...defaults };
  let focusIndex = new Map();
  let toastTimer = null;

  function ensureHelpers() {
    if (!document.getElementById("acessoweb-reading-guide")) {
      const guide = document.createElement("div");
      guide.id = "acessoweb-reading-guide";
      guide.setAttribute("aria-hidden", "true");
      document.documentElement.appendChild(guide);
    }

    if (!document.getElementById("acessoweb-toast")) {
      const toast = document.createElement("div");
      toast.id = "acessoweb-toast";
      toast.hidden = true;
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.documentElement.appendChild(toast);
    }

    if (!document.getElementById("acessoweb-svg-filters")) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.id = "acessoweb-svg-filters";
      svg.setAttribute("aria-hidden", "true");
      svg.style.position = "absolute";
      svg.style.width = "0";
      svg.style.height = "0";
      svg.innerHTML = `
        <filter id="acessoweb-protanopia"><feColorMatrix type="matrix" values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"/></filter>
        <filter id="acessoweb-deuteranopia"><feColorMatrix type="matrix" values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"/></filter>
        <filter id="acessoweb-tritanopia"><feColorMatrix type="matrix" values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"/></filter>
      `;
      document.documentElement.appendChild(svg);
    }
  }

  function toast(message) {
    if (!prefs.visualAlerts) return;
    ensureHelpers();
    const node = document.getElementById("acessoweb-toast");
    node.textContent = message;
    node.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.hidden = true, 3200);
  }

  function pageText() {
    const root = document.querySelector("main, article, [role='main']") || document.body;
    const clone = root.cloneNode(true);
    clone.querySelectorAll("script, style, noscript, svg, canvas, button, input, textarea, select, nav, footer").forEach(n => n.remove());
    return clone.innerText.replace(/\s+/g, " ").trim().slice(0, 18000);
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      toast("Leitura em voz alta não é suportada neste navegador.");
      return;
    }
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = document.documentElement.lang || navigator.language || "pt-BR";
    utterance.rate = 1;
    speechSynthesis.speak(utterance);
  }

  function announcePage() {
    const title = document.title || "página sem título";
    const headings = document.querySelectorAll("h1,h2,h3,h4,h5,h6").length;
    const links = document.querySelectorAll("a[href]").length;
    const buttons = document.querySelectorAll("button,[role='button'],input[type='button'],input[type='submit']").length;
    speak(`Página carregada. ${title}. Há ${headings} títulos, ${links} links e ${buttons} botões. Use a extensão para ler a página ou navegar pelos elementos.`);
  }

  function applyPreferences(nextPrefs = prefs) {
    prefs = { ...defaults, ...nextPrefs };
    ensureHelpers();

    const html = document.documentElement;
    const classes = [
      "acessoweb-high-contrast", "acessoweb-dark", "acessoweb-underline",
      "acessoweb-large-targets", "acessoweb-reduce-motion",
      "acessoweb-focus-mode", "acessoweb-grayscale",
      "acessoweb-protanopia", "acessoweb-deuteranopia", "acessoweb-tritanopia"
    ];
    classes.forEach(cls => html.classList.remove(cls));

    html.style.setProperty("--acessoweb-original-font-size", html.style.fontSize || "");
    html.style.fontSize = `${prefs.fontScale}%`;

    if (prefs.highContrast) html.classList.add("acessoweb-high-contrast");
    if (prefs.darkMode && !prefs.highContrast) html.classList.add("acessoweb-dark");
    if (prefs.underlineLinks) html.classList.add("acessoweb-underline");
    if (prefs.largeTargets) html.classList.add("acessoweb-large-targets");
    if (prefs.reduceMotion) html.classList.add("acessoweb-reduce-motion");
    if (prefs.focusMode) html.classList.add("acessoweb-focus-mode");
    if (prefs.grayscale) html.classList.add("acessoweb-grayscale");
    if (["protanopia", "deuteranopia", "tritanopia"].includes(prefs.colorVisionMode)) {
      html.classList.add(`acessoweb-${prefs.colorVisionMode}`);
    }

    const guide = document.getElementById("acessoweb-reading-guide");
    guide.style.display = prefs.readingGuide ? "block" : "none";
  }

  async function loadPreferences() {
    prefs = await chrome.storage.sync.get(defaults);
    applyPreferences(prefs);
    if (prefs.autoRead) {
      setTimeout(announcePage, 700);
    }
  }

  function focusNext(selector) {
    const items = [...document.querySelectorAll(selector)].filter(node => {
      const style = getComputedStyle(node);
      return !node.hidden && style.display !== "none" && style.visibility !== "hidden";
    });

    if (!items.length) {
      toast("Nenhum elemento encontrado.");
      return;
    }

    const current = focusIndex.get(selector) ?? -1;
    const next = (current + 1) % items.length;
    focusIndex.set(selector, next);

    const node = items[next];
    if (!node.hasAttribute("tabindex") && !["A", "BUTTON", "INPUT", "SELECT", "TEXTAREA"].includes(node.tagName)) {
      node.setAttribute("tabindex", "-1");
    }

    document.querySelectorAll(".acessoweb-focus-ring").forEach(el => el.classList.remove("acessoweb-focus-ring"));
    node.classList.add("acessoweb-focus-ring");
    node.focus({ preventScroll: true });
    node.scrollIntoView({ behavior: prefs.reduceMotion ? "auto" : "smooth", block: "center" });

    const label =
      node.getAttribute("aria-label") ||
      node.innerText ||
      node.value ||
      node.getAttribute("title") ||
      node.tagName.toLowerCase();

    speak(label.trim().slice(0, 250));
  }

  function handleShortcut(event) {
    if (!(event.altKey && event.shiftKey)) return;
    const key = event.key.toLowerCase();

    if (key === "r") {
      event.preventDefault();
      speak(pageText());
    } else if (key === "s") {
      event.preventDefault();
      window.speechSynthesis?.cancel();
    } else if (key === "h") {
      event.preventDefault();
      focusNext("h1,h2,h3,h4,h5,h6");
    } else if (key === "l") {
      event.preventDefault();
      focusNext("a[href]");
    } else if (key === "b") {
      event.preventDefault();
      focusNext("button,[role='button'],input[type='button'],input[type='submit']");
    }
  }

  document.addEventListener("keydown", handleShortcut, true);

  document.addEventListener("mousemove", event => {
    if (!prefs.readingGuide) return;
    const guide = document.getElementById("acessoweb-reading-guide");
    guide.style.top = `${Math.max(0, event.clientY - 2)}px`;
  }, { passive: true });

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "applyPreferences") {
      chrome.storage.sync.get(defaults).then(applyPreferences);
      sendResponse({ ok: true });
      return true;
    }

    if (message.type === "readPage") {
      speak(pageText());
      sendResponse({ ok: true });
    }

    if (message.type === "stopRead") {
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      sendResponse({ ok: true });
    }

    if (message.type === "focusNext") {
      focusNext(message.selector);
      sendResponse({ ok: true });
    }
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync") return;
    chrome.storage.sync.get(defaults).then(applyPreferences);
  });

  loadPreferences();
})();