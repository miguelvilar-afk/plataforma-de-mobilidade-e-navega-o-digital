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

const status = document.getElementById("status");

async function getPrefs() {
  return await chrome.storage.sync.get(defaults);
}

async function setPrefs(patch) {
  const current = await getPrefs();
  await chrome.storage.sync.set({ ...current, ...patch });
  await send({ type: "applyPreferences" });
}

async function send(message) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;
  try {
    return await chrome.tabs.sendMessage(tab.id, message);
  } catch (error) {
    status.textContent = "Este tipo de página não permite que a extensão seja executada.";
  }
}

function syncForm(prefs) {
  for (const id of ["autoRead", "highContrast", "largeTargets", "reduceMotion", "focusMode"]) {
    document.getElementById(id).checked = Boolean(prefs[id]);
  }
}

document.querySelectorAll("[data-profile]").forEach(button => {
  button.addEventListener("click", async () => {
    const profile = button.dataset.profile;
    let patch = { profile };

    if (profile === "blind") {
      patch = {
        ...patch,
        autoRead: true,
        highContrast: true,
        underlineLinks: true,
        largeTargets: true,
        fontScale: 120
      };
      status.textContent = "Modo cego ativado. Novas páginas serão anunciadas em voz alta.";
    }

    if (profile === "lowVision") {
      patch = {
        ...patch,
        fontScale: 130,
        highContrast: true,
        underlineLinks: true,
        largeTargets: true
      };
      status.textContent = "Modo baixa visão ativado.";
    }

    if (profile === "hearing") {
      patch = {
        ...patch,
        visualAlerts: true,
        reduceMotion: true,
        largeTargets: true
      };
      status.textContent = "Modo de apoio visual ativado.";
    }

    if (profile === "motor") {
      patch = {
        ...patch,
        largeTargets: true,
        underlineLinks: true,
        reduceMotion: true
      };
      status.textContent = "Modo de navegação motora ativado.";
    }

    if (profile === "cognitive") {
      patch = {
        ...patch,
        focusMode: true,
        reduceMotion: true,
        fontScale: 115
      };
      status.textContent = "Modo foco ativado.";
    }

    if (profile === "color") {
      patch = {
        ...patch,
        highContrast: true,
        underlineLinks: true
      };
      status.textContent = "Apoio para visão de cores ativado. Escolha um filtro específico em Mais opções.";
    }

    await setPrefs(patch);
    syncForm(await getPrefs());
  });
});

for (const id of ["autoRead", "highContrast", "largeTargets", "reduceMotion", "focusMode"]) {
  document.getElementById(id).addEventListener("change", async event => {
    await setPrefs({ [id]: event.target.checked, profile: "custom" });
    status.textContent = "Preferência atualizada.";
  });
}

document.getElementById("readPage").addEventListener("click", () => send({ type: "readPage" }));
document.getElementById("stopRead").addEventListener("click", () => send({ type: "stopRead" }));
document.getElementById("nextHeading").addEventListener("click", () => send({ type: "focusNext", selector: "h1,h2,h3,h4,h5,h6" }));
document.getElementById("nextLink").addEventListener("click", () => send({ type: "focusNext", selector: "a[href]" }));
document.getElementById("nextButton").addEventListener("click", () => send({ type: "focusNext", selector: "button,[role='button'],input[type='button'],input[type='submit']" }));

document.getElementById("reset").addEventListener("click", async () => {
  await chrome.storage.sync.set(defaults);
  await send({ type: "applyPreferences" });
  syncForm(defaults);
  status.textContent = "Configurações restauradas.";
});

document.getElementById("openOptions").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});

getPrefs().then(syncForm);