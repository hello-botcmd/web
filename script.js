const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

// Optional live member count. Set a real, public endpoint in config.js if you have one.
const config = window.VLR_CONFIG || {};
if (config.memberCount !== undefined && config.memberCount !== null) {
  document.querySelector('[data-stat="members"]').textContent =
    Number(config.memberCount).toLocaleString();
}
// Update links in config.js. This prevents placeholder Telegram links from being overlooked.
document.querySelectorAll("[data-link]").forEach(anchor => {
  const key = anchor.dataset.link;
  if (config.links?.[key]) anchor.href = config.links[key];
});

document.querySelectorAll(".bot-tab").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".bot-tab").forEach(t => t.setAttribute("aria-pressed", String(t === tab)));
  document.querySelectorAll(".bot-panel").forEach(panel => panel.hidden = panel.id !== "bot-" + tab.dataset.bot);
}));
