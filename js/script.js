// Theme menu. applyTheme() and `theme` are defined in index.html.
const button = document.getElementById("theme-button");
const menu = document.getElementById("theme-menu");
const items = [...menu.children];

const current = () =>
  items.find((item) => item.dataset.theme === theme) || items[2];

function toggle(open) {
  items.forEach((item) =>
    item.setAttribute("aria-checked", item === current()),
  );

  menu.hidden = !open;
  button.setAttribute("aria-expanded", open);
}

button.addEventListener("click", () => {
  toggle(menu.hidden);
  if (!menu.hidden) current().focus();
});

menu.addEventListener("click", (event) => {
  const choice = event.target.dataset.theme;
  if (!choice) return;
  theme = choice;

  try {
    localStorage.setItem("vite-ui-theme", theme);
  } catch {}

  applyTheme();
  toggle(false);
  button.focus();
});

menu.addEventListener("keydown", (event) => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];

  if (step) {
    event.preventDefault();
    const next = items.indexOf(document.activeElement) + step;
    items[(next + items.length) % items.length].focus();
  } else if (event.key === "Escape") {
    toggle(false);
    button.focus();
  } else if (event.key === "Tab") {
    toggle(false);
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".theme")) toggle(false);
});

dark.addEventListener("change", applyTheme);
