"use strict";

const root = document.documentElement;
const themeButton = document.querySelector(".theme-toggle");
const themeIcon = themeButton.querySelector("span");

function applyTheme(theme) {
  const dark = theme === "dark";
  root.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeIcon.textContent = dark ? "☀" : "☾";
}

try {
  applyTheme(localStorage.getItem("globalTheme"));
} catch {
  applyTheme("light");
}

themeButton.hidden = false;
themeButton.addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem("globalTheme", theme);
  } catch {
    // The theme still works for this page if storage is unavailable.
  }
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const mobile = matchMedia("(max-width: 640px)");

function setMenu(open) {
  navigation.toggleAttribute("data-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.hidden = false;
root.classList.add("js");
menuButton.addEventListener("click", () => setMenu(!navigation.hasAttribute("data-open")));
mobile.addEventListener("change", () => setMenu(false));

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !navigation.hasAttribute("data-open")) return;
  setMenu(false);
  const href = link.getAttribute("href");
  const section = href.startsWith("#") && document.getElementById(href.slice(1));
  if (section) {
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.hasAttribute("data-open")) {
    setMenu(false);
    menuButton.focus();
  }
});

const progress = document.querySelector(".progress");

function updateProgress() {
  const distance = root.scrollHeight - root.clientHeight;
  const fraction = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
  progress.style.transform = `scaleX(${fraction})`;
}

addEventListener("scroll", updateProgress, { passive: true });
addEventListener("resize", updateProgress);
addEventListener("load", updateProgress);
updateProgress();
document.querySelector(".year").textContent = new Date().getFullYear();
