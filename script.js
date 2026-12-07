const langButton = document.getElementById("language");
const menuButton = document.getElementById("menuButton");
const nav = document.querySelector(".topbar nav");
const stored = localStorage.getItem("mgcode-language");
function setLanguage(language) {
  const english = language === "en";
  document.documentElement.lang = english ? "en" : "ar";
  document.documentElement.dir = english ? "ltr" : "rtl";
  document.body.classList.toggle("english", english);
  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.textContent = english ? element.dataset.en : element.dataset.ar;
  });
  langButton.querySelector("span").textContent = english
    ? "العربية"
    : "English";
  langButton.setAttribute(
    "aria-label",
    english ? "Switch to Arabic" : "Switch to English",
  );
  localStorage.setItem("mgcode-language", language);
}
function activatePage(name, updateHash = true) {
  const pageName = ["accounts", "about", "services", "info"].includes(name)
    ? name
    : "accounts";
  document
    .querySelectorAll(".page")
    .forEach((page) =>
      page.classList.toggle("active", page.dataset.page === pageName),
    );
  if (updateHash && location.hash !== `#${pageName}`)
    history.pushState(null, "", `#${pageName}`);
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
setLanguage(stored === "en" ? "en" : "ar");
activatePage(location.hash.slice(1) || "accounts", false);
langButton.addEventListener("click", () =>
  setLanguage(document.documentElement.lang === "ar" ? "en" : "ar"),
);
menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", nav.classList.contains("open"));
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", (event) => {
    event.preventDefault();
    activatePage(link.hash.slice(1));
  }),
);
window.addEventListener("popstate", () =>
  activatePage(location.hash.slice(1), false),
);
document.getElementById("year").textContent = new Date().getFullYear();
