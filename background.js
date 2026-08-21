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

chrome.runtime.onInstalled.addListener(async details => {
  const current = await chrome.storage.sync.get(defaults);
  await chrome.storage.sync.set({ ...defaults, ...current });

  if (details.reason === "install") {
    chrome.runtime.openOptionsPage();
  }
});