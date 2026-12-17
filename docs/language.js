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
if (english) {
  document.documentElement.lang = "en";
  document.querySelectorAll("[data-en]").forEach(el => {
    el.dataset.zh = el.textContent;
    el.textContent = el.dataset.en;
  });
  document.querySelectorAll("[data-en-href]").forEach(link => link.href = link.dataset.enHref);
  language.lang = "zh";
  language.querySelector("span").textContent = "中文";
}
language.href = english ? "?lang=zh" : "?lang=en";
language.hidden = false;
for (const link of document.querySelectorAll('a[href^="./"], a[href^="../"]')) {
  const destination = new URL(link.href);
  destination.searchParams.set("lang", lang);
  link.href = destination.href;
}
