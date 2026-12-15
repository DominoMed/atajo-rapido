// Si ya hay una copia anterior del script en la p\u00e1gina, se reemplaza.
(() => {
globalThis.__atajosCleanup?.();

// En Windows con Bloq Num activo, Shift+teclado num\u00e9rico suelta Shift y env\u00eda teclas de navegaci\u00f3n.
const numpadNav = new Set(["Insert", "End", "ArrowDown", "PageDown", "ArrowLeft",
  "Clear", "ArrowRight", "Home", "ArrowUp", "PageUp", "Unidentified"]);

function shortcut(event) {
  const numpadShift = /^Numpad\d$/.test(event.code) && event.getModifierState?.("NumLock")
    && numpadNav.has(event.key);
  return [event.ctrlKey && "Ctrl", event.altKey && "Alt", (event.shiftKey || numpadShift) && "Shift",
    event.metaKey && "Meta", event.code].filter(Boolean).join("+");
}

const isMac = /mac|iphone|ipad/i.test(navigator.userAgentData?.platform || navigator.platform || "");

// En Mac se usan los nombres que aparecen en sus teclas: Control, Option, Shift, Cmd.
const macNames = { Ctrl: "Control", Alt: "Option", Shift: "Shift", Meta: "Cmd" };
const winNames = { Ctrl: "Ctrl", Alt: "Alt", Shift: "Shift", Meta: "Win" };

function label(key) {
  const parts = key.split("+");
  const main = parts.pop().replace(/^Digit(?=\d)|^Key(?=[A-Z])/, "")
    .replace(/^Arrow/, "").replace(/^Numpad/, "Num ");
  const names = isMac ? macNames : winNames;
  return [...parts.map((part) => names[part]), main].join("+");
}

const defaults = [..."1234567890"].map((digit) => ({ key: "Shift+Digit" + digit, value: "" }));

// Combinaciones que Chrome o el sistema ya usan.
const commonReserved = ["Shift+Enter", "Shift+Delete", "Shift+Escape", "Shift+Space",
  "Shift+ArrowLeft", "Shift+ArrowRight", "Shift+ArrowUp", "Shift+ArrowDown", "Shift+Home",
  "Shift+End", "Shift+PageUp", "Shift+PageDown", "Shift+Backspace", "Shift+Insert", "Shift+Tab"];
const winReserved = ["Alt+KeyD", "Alt+KeyE", "Alt+KeyF", "Alt+Home", "Alt+ArrowLeft",
  "Alt+ArrowRight", "Alt+F4", "Alt+Space", "Alt+Enter", "Alt+Tab", "Alt+Shift+KeyA",
  "Alt+Shift+KeyB", "Alt+Shift+KeyI", "Alt+Shift+KeyT", "Shift+F5"];
const macReserved = ["Ctrl+Tab", "Ctrl+Shift+Tab", "Ctrl+Space", "Ctrl+Alt+Space", "Ctrl+ArrowLeft",
  "Ctrl+ArrowRight", "Ctrl+ArrowUp", "Ctrl+ArrowDown", "Alt+ArrowLeft", "Alt+ArrowRight",
  "Alt+ArrowUp", "Alt+ArrowDown", "Alt+Backspace", "Alt+Delete", "Alt+Shift+ArrowLeft",
  "Alt+Shift+ArrowRight", "Alt+Shift+ArrowUp", "Alt+Shift+ArrowDown"];
const reserved = new Set([...commonReserved, ...(isMac ? macReserved : winReserved)]);

function conflict(key) {
  if (/(^|\+)Meta\+/.test(key)) {
    return isMac ? "Chrome y macOS usan Cmd. Usa Control, Option o Shift." : "Windows usa esa tecla. Usa Shift o Alt.";
  }
  if (!isMac && /(^|\+)Ctrl\+/.test(key)) return "Chrome usa Ctrl. Usa Shift o Alt.";
  if (reserved.has(key)) return "Chrome o el sistema ya usan ese atajo. Prueba otro.";
  if (/(^|\+)F\d+$/.test(key)) return "Chrome usa las teclas F. Prueba otro.";
  if (!/(^|\+)(Shift|Alt|Ctrl)\+/.test(key)) {
    return isMac ? "A\u00f1ade Control, Option o Shift para no bloquear la escritura."
      : "A\u00f1ade Shift o Alt para no bloquear la escritura.";
  }
  return null;
}

// Sugerencias para atajos nuevos. Mac: Control+Option+n\u00famero y luego Control+Option+letra (Chrome no los usa).
// Windows/Linux: Alt+Shift+n\u00famero y luego Alt+Shift+letra.
const prefix = isMac ? "Ctrl+Alt+" : "Alt+Shift+";
const suggestions = [..."1234567890"].map((d) => prefix + "Digit" + d)
  .concat([...(isMac ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ" : "CGHJKLMNOPQRSUVWXYZ")]
    .map((l) => prefix + "Key" + l));
const maxSlots = 40;

let slots = defaults;
let panel;
let refresh;
let capture = -1;
chrome.storage.local.get({ slots: defaults }, (settings) => { slots = settings.slots; refresh?.(); });
function onStorage(changes, area) {
  if (area === "local" && changes.slots) {
    slots = changes.slots.newValue ?? defaults;
    refresh?.();
  }
}
chrome.storage.onChanged.addListener(onStorage);

function addSlot() {
  const key = suggestions.find((candidate) => !slots.some((slot) => slot.key === candidate));
  if (!key || slots.length >= maxSlots) return false;
  slots = [...slots, { key, value: "" }];
  chrome.storage.local.set({ slots });
  return true;
}

function removeSlot(index) {
  slots = slots.filter((_, position) => position !== index);
  chrome.storage.local.set({ slots });
}

function save(index, change) {
  slots = slots.map((slot, position) => position === index ? { ...slot, ...change } : slot);
  chrome.storage.local.set({ slots });
}

function onMessage(message) {
  if (message.type !== "open-panel") return;
  if (panel) { panel.hidden = false; return; }
  panel = document.createElement("div");
  const root = panel.attachShadow({ mode: "open" });
  root.innerHTML = `
    <style>
      :host { all: initial; position: fixed; top: 12px; right: 12px; z-index: 2147483647;
        width: min(310px, calc(100vw - 24px)); font: 14px system-ui; color: #172945; }
      :host([hidden]) { display: none; }
      section { background: white; border: 1px solid #adc1de; border-radius: 12px;
        box-shadow: 0 6px 24px #1234; max-height: calc(100dvh - 24px); overflow: auto; }
      header { display: flex; justify-content: space-between; align-items: center; padding: 10px;
        background: #eef5ff; cursor: grab; touch-action: none; }
      form { display: grid; gap: 6px; padding: 10px; }
      label { display: grid; grid-template-columns: minmax(0, 1fr) minmax(105px, auto) auto; gap: 6px; }
      .remove { padding: 6px 9px; color: #8a2232; }
      .add { margin-top: 4px; }
      input, button { font: inherit; border: 1px solid #adc1de; border-radius: 6px; padding: 6px; }
      input { min-width: 0; }
      button { cursor: pointer; background: #eef5ff; color: #164786; }
      p { margin: 0; min-height: 1.3em; }
    </style>
    <section aria-label="Panel de atajos">
      <header><strong>Atajos de c\u00f3digos</strong><button type="button" aria-label="Cerrar panel">\u00d7</button></header>
      <form><p role="status">Pulsa un atajo para cambiarlo.</p><div class="rows" style="display:grid;gap:6px"></div>
        <button type="button" class="add">+ A\u00f1adir atajo</button>
        <small style="color:#5a6b85;text-align:center">Hecho por: Dr. Emilio Alvarado</small></form>
    </section>`;
  const header = root.querySelector("header");
  const form = root.querySelector("form");
  const status = root.querySelector("p");
  header.querySelector("button").onclick = () => { panel.hidden = true; capture = -1; refresh(); };
  form.onsubmit = (event) => event.preventDefault();
  let offset;
  function position(x, y) {
    panel.style.left = Math.max(0, Math.min(x, innerWidth - panel.offsetWidth)) + "px";
    panel.style.top = Math.max(0, Math.min(y, innerHeight - panel.offsetHeight)) + "px";
    panel.style.right = "auto";
  }
  header.onpointerdown = (event) => {
    if (event.target.closest("button") || event.button !== 0) return;
    const rect = panel.getBoundingClientRect();
    offset = [event.clientX - rect.left, event.clientY - rect.top];
    header.setPointerCapture(event.pointerId);
  };
  header.onpointermove = (event) => {
    if (offset) position(event.clientX - offset[0], event.clientY - offset[1]);
  };
  header.onlostpointercapture = () => { offset = null; };
  window.addEventListener("resize", onResize);
  panel.onResize = onResize;
  function onResize() {
    if (!panel.hidden) position(panel.offsetLeft, panel.offsetTop);
  }
  const list = root.querySelector(".rows");
  root.querySelector(".add").onclick = () => {
    status.textContent = addSlot() ? "Atajo a\u00f1adido. Escribe su c\u00f3digo." : "No quedan atajos libres.";
    refresh();
    rows.at(-1)?.input.focus();
  };
  let rows = [];
  function build() {
    list.replaceChildren();
    rows = slots.map((_, index) => {
      const row = document.createElement("label");
      const input = document.createElement("input");
      input.placeholder = "C\u00f3digo " + (index + 1);
      input.setAttribute("aria-label", input.placeholder);
      input.oninput = () => save(index, { value: input.value });
      const button = document.createElement("button");
      button.type = "button";
      button.onclick = () => {
        capture = index;
        status.textContent = "Pulsa el nuevo atajo o Esc para cancelar.";
        button.focus();
        refresh();
      };
      button.onblur = () => {
        if (capture !== index) return;
        capture = -1;
        status.textContent = "Pulsa un atajo para cambiarlo.";
        refresh();
      };
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove";
      remove.textContent = "\u00d7";
      remove.setAttribute("aria-label", "Eliminar c\u00f3digo " + (index + 1));
      remove.onclick = () => {
        capture = -1;
        removeSlot(index);
        status.textContent = "Atajo eliminado.";
        refresh();
      };
      row.append(input, button, remove);
      list.append(row);
      return { input, button };
    });
  }
  refresh = () => {
    if (rows.length !== slots.length) build();
    rows.forEach(({ input, button }, index) => {
      if (root.activeElement !== input) input.value = slots[index].value;
      button.textContent = index === capture ? "Pulsa teclas\u2026" : label(slots[index].key);
    });
  };
  refresh();
  panel.captureShortcut = (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.repeat || /^(Shift|Control|Alt|Meta)(Left|Right)$/.test(event.code)) return;
    if (event.code !== "Escape") {
      if (!event.code || event.code === "Unidentified" || event.code === "Tab") return;
      const key = shortcut(event);
      const problem = conflict(key);
      if (problem) {
        status.textContent = problem;
        return;
      }
      if (slots.some((slot, index) => index !== capture && slot.key === key)) {
        status.textContent = "Ese atajo ya est\u00e1 asignado. Prueba otro.";
        return;
      }
      save(capture, { key });
    }
    capture = -1;
    status.textContent = "Pulsa un atajo para cambiarlo.";
    refresh();
  };
  document.documentElement.append(panel);
}
chrome.runtime.onMessage.addListener(onMessage);

function onKeydown(event) {
  if (!chrome.runtime?.id) { cleanup(); return; }
  if (event.isComposing) return;
  const path = event.composedPath();
  if (panel && path.includes(panel)) {
    if (capture >= 0) panel.captureShortcut(event);
    return;
  }
  const pressed = shortcut(event);
  const alt = /Numpad\d$/.test(pressed) ? pressed.replace(/Numpad(\d)$/, "Digit$1") : null;
  const slot = slots.find(({ key, value }) => value && key === pressed)
    || (alt && slots.find(({ key, value }) => value && key === alt));
  if (!slot) return;
  const field = path[0];
  const input = field instanceof HTMLInputElement && ["text", "search", "tel", "number", "url"].includes(field.type);
  if (!(input || field instanceof HTMLTextAreaElement || field?.isContentEditable)) return;
  if (field.disabled || field.readOnly) return;
  if (input && field.type === "number" && !/^-?\d+(\.\d+)?$/.test(slot.value)) return;
  event.preventDefault();
  event.stopPropagation();
  if (event.repeat || document.execCommand("insertText", false, slot.value)) return;
  if (input && field.type === "number") {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(field, slot.value);
    field.dispatchEvent(new Event("input", { bubbles: true }));
  }
}
window.addEventListener("keydown", onKeydown, true);

// Quita esta copia del script (al recargar la extensi\u00f3n se inyecta una nueva).
function cleanup() {
  window.removeEventListener("keydown", onKeydown, true);
  if (panel) {
    window.removeEventListener("resize", panel.onResize);
    panel.remove();
  }
  try {
    chrome.storage.onChanged.removeListener(onStorage);
    chrome.runtime.onMessage.removeListener(onMessage);
  } catch {}
}
globalThis.__atajosCleanup = cleanup;
})();
