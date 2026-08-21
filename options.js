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

const ids = [
  "autoRead", "highContrast", "darkMode", "underlineLinks", "largeTargets",
  "reduceMotion", "focusMode", "grayscale", "readingGuide", "visualAlerts"
];

async function load() {
  const prefs = await chrome.storage.sync.get(defaults);
  document.getElementById("fontScale").value = String(prefs.fontScale);
  document.getElementById("colorVisionMode").value = prefs.colorVisionMode;
  ids.forEach(id => document.getElementById(id).checked = Boolean(prefs[id]));
}

async function save() {
  const patch = {
    profile: "custom",
    fontScale: Number(document.getElementById("fontScale").value),
    colorVisionMode: document.getElementById("colorVisionMode").value
  };
  ids.forEach(id => patch[id] = document.getElementById(id).checked);
  await chrome.storage.sync.set(patch);
  document.getElementById("status").textContent = "Configurações salvas.";
}

document.getElementById("save").addEventListener("click", save);

document.getElementById("reset").addEventListener("click", async () => {
  await chrome.storage.sync.set(defaults);
  await load();
  document.getElementById("status").textContent = "Configurações restauradas.";
});

load();