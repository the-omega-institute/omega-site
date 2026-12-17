const current = new URL(location.href);
const validLanguage = lang => lang === "zh" || lang === "en";
let lang = current.searchParams.get("lang");
try {
  if (validLanguage(lang)) localStorage.setItem("omega-lang", lang);
  else lang = localStorage.getItem("omega-lang");
} catch {
  // Storage can be disabled in private browsing.
}
if (!validLanguage(lang)) lang = navigator.language.startsWith("zh") ? "zh" : "en";
const english = lang === "en";
const language = document.querySelector("#language");
const search = document.querySelector("search");
const query = document.querySelector("#query");
const clear = document.querySelector("#clear");
const categories = document.querySelector(".categories");
const tabs = [...categories.querySelectorAll("button")];
const sections = [...document.querySelectorAll("main section")];
const empty = document.querySelector("#empty");
const statusLine = document.querySelector('[role="status"]');
const entries = [...document.querySelectorAll(".entry")].map(link => {
  const section = link.closest("section");
  const destination = link.matches("a") ? link : link.querySelector("a");
  const words = [link.textContent, destination.href, link.dataset.keywords, section.querySelector("h2").textContent,
    section.querySelector("h2").dataset.en, ...[...link.querySelectorAll("[data-en]")].map(el => el.dataset.en)];
  return { link, section, text: words.join(" ").toLowerCase() };
});

if (english) {
  document.documentElement.lang = "en";
  document.querySelectorAll("[data-en]").forEach(el => el.textContent = el.dataset.en);
  document.querySelectorAll("[data-en-href]").forEach(link => link.href = link.dataset.enHref);
  language.lang = "zh";
  language.querySelector("span").textContent = "中文";
  query.placeholder = "Search sites, tools or topics";
  query.setAttribute("aria-label", query.placeholder);
  clear.setAttribute("aria-label", "Clear search");
  categories.setAttribute("aria-label", "Category");
}
let group;
const gallery = document.querySelector(".gallery");
gallery.classList.add("loading");
function loadExperiments() {
  const script = document.createElement("script");
  script.src = "./experiments.js";
  script.onload = script.onerror = () => gallery.classList.remove("loading");
  document.head.append(script);
}
if ("IntersectionObserver" in window) {
  const nearGallery = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    nearGallery.disconnect();
    loadExperiments();
  }, { rootMargin: "400px 0px" });
  nearGallery.observe(gallery);
} else {
  loadExperiments();
}

function readFilters() {
  const url = new URL(location.href);
  group = url.searchParams.get("group");
  if (!tabs.some(tab => tab.dataset.group === group)) group = "all";
  const fragment = new URLSearchParams(url.hash.slice(1));
  query.value = fragment.get("q") ?? url.searchParams.get("q") ?? "";
  filter();
}

function filter() {
  const terms = query.value.toLowerCase().trim().split(/\s+/);
  let count = 0;
  for (const { link, section, text } of entries) {
    link.hidden = (group !== "all" && group !== section.id) || !terms.every(word => text.includes(word));
    if (!link.hidden) count++;
  }
  for (const section of sections) section.hidden = !section.querySelector(".entry:not([hidden])");
  for (const tab of tabs) tab.setAttribute("aria-pressed", tab.dataset.group === group);
  clear.hidden = !query.value;
  empty.hidden = count > 0;
  statusLine.textContent = english ? count + (count === 1 ? " result" : " results") : "找到 " + count + " 个入口";

  const next = new URL(location.href);
  next.searchParams.delete("q");
  if (query.value) next.hash = new URLSearchParams({ q: query.value });
  else if (next.hash.startsWith("#q=")) next.hash = "";
  if (group !== "all") next.searchParams.set("group", group);
  else next.searchParams.delete("group");
  if (location.protocol !== "file:" && location.href !== next.href) {
    history.replaceState(null, "", next);
  }
  next.searchParams.set("lang", english ? "zh" : "en");
  language.href = next.href;
}

for (const tab of tabs) {
  tab.addEventListener("click", () => {
    group = tab.dataset.group;
    filter();
  });
}
query.addEventListener("input", filter);
function resetSearch() {
  query.value = "";
  query.focus();
  filter();
}
clear.addEventListener("click", resetSearch);
empty.querySelector("button").addEventListener("click", () => {
  group = "all";
  resetSearch();
});
window.addEventListener("pageshow", event => {
  if (event.persisted) readFilters();
});
window.addEventListener("hashchange", readFilters);
readFilters();
language.hidden = search.hidden = categories.hidden = false;
