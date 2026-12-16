// Inyecta el script de atajos en una pesta\u00f1a (todas sus frames si se puede).
async function inject(tabId) {
  await chrome.scripting.executeScript({ target: { tabId, allFrames: true }, files: ["content.js"] })
    .catch(() => chrome.scripting.executeScript({ target: { tabId }, files: ["content.js"] }));
}

// Al instalar o recargar la extensi\u00f3n, conecta las pesta\u00f1as ya abiertas sin tener que recargarlas.
chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  // En la primera instalaci\u00f3n se abre la p\u00e1gina con los avisos importantes.
  if (reason === "install") chrome.tabs.create({ url: chrome.runtime.getURL("welcome.html") });
  const tabs = await chrome.tabs.query({ url: ["http://*/*", "https://*/*"] });
  await Promise.all(tabs.map((tab) => inject(tab.id).catch(() => {})));
});

async function openPanel(tabId) {
  await chrome.tabs.sendMessage(tabId, { type: "open-panel" }, { frameId: 0 });
}

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) return;
  try {
    try {
      await openPanel(tab.id);
    } catch {
      // La p\u00e1gina no ten\u00eda el script (pesta\u00f1a abierta antes de recargar la extensi\u00f3n): se inyecta ahora.
      await inject(tab.id);
      await openPanel(tab.id);
    }
    await chrome.action.setBadgeText({ tabId: tab.id, text: "" });
    await chrome.action.setTitle({ tabId: tab.id, title: "Abrir panel de atajos" });
  } catch {
    await chrome.action.setBadgeBackgroundColor({ tabId: tab.id, color: "#b3261e" });
    await chrome.action.setBadgeText({ tabId: tab.id, text: "!" });
    await chrome.action.setTitle({ tabId: tab.id,
      title: "Chrome no permite extensiones en esta p\u00e1gina (chrome://, nueva pesta\u00f1a o Chrome Web Store). Abre una p\u00e1gina web normal." });
  }
});
