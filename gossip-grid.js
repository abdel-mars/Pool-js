import { gossips } from "./gossip-grid.data.js";

export function grid() {
  const state = { width: 250, fontSize: 20, background: 50, hue: 280, saturation: 50 };

  function applyStyles() {
    document.querySelectorAll(".gossip").forEach((card) => {
      card.style.width = `${state.width}px`;
      card.style.fontSize = `${state.fontSize}px`;
      card.style.background = `hsl(${state.hue}, ${state.saturation}%, ${state.background}%)`;
      card.classList.add("fade-in");
      setTimeout(() => card.classList.remove("fade-in"), 800);
    });
  }

  function createGossipCard(text) {
    const div = document.createElement("div");
    div.className = "gossip";
    div.textContent = text;
    return div;
  }

  function createRangeControl({ id, label, min, max, value, step = 1, unit = "" }) {
    const wrap = document.createElement("div");
    wrap.className = "range";
    const lab = document.createElement("label");
    lab.setAttribute("for", id);
    lab.textContent = label;
    const input = document.createElement("input");
    input.type = "range";
    input.className = "range";
    input.id = id;
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(value);
    const readout = document.createElement("span");
    readout.textContent = `${value}${unit}`;
    wrap.append(lab, input, readout);
    input.addEventListener("input", () => {
      const v = Number(input.value);
      readout.textContent = `${v}${unit}`;
      state[id] = v;
      applyStyles();
    });
    return wrap;
  }

  const ranges = document.createElement("div");
  ranges.className = "ranges";
  ranges.append(
    createRangeControl({ id: "width", label: "Width", min: 200, max: 800, value: state.width, unit: "px" }),
    createRangeControl({ id: "fontSize", label: "Font size", min: 20, max: 40, value: state.fontSize, unit: "px" }),
    createRangeControl({ id: "background", label: "Lightness", min: 20, max: 75, value: state.background, unit: "%" })
  );
  document.body.appendChild(ranges);

  const form = document.createElement("form");
  form.className = "gossip";
  const textarea = document.createElement("textarea");
  textarea.placeholder = "Share your spicy gossip...";
  textarea.setAttribute("aria-label", "Gossip text");
  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Share gossip!";
  form.append(textarea, button);
  document.body.appendChild(form);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = textarea.value.trim();
    if (!text) return;
    const card = createGossipCard(text);
    form.insertAdjacentElement("afterend", card);
    applyStyles();
    textarea.value = "";
    textarea.focus();
  });

  gossips.forEach((text) => {
    const card = createGossipCard(text);
    document.body.appendChild(card);
  });

  applyStyles();
}
