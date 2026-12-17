const filters = document.querySelector(".categories");
const buttons = [...filters.querySelectorAll("button")];
const stories = [...document.querySelectorAll("[data-kind]")];
if (english) filters.setAttribute("aria-label", "News categories");

function showCategory(type) {
  if (!buttons.some(button => button.dataset.type === type)) type = "all";
  for (const button of buttons) button.setAttribute("aria-pressed", button.dataset.type === type);
  for (const story of stories) story.hidden = type !== "all" && type !== story.dataset.kind;
  const translated = new URL(location.href);
  translated.searchParams.set("lang", english ? "zh" : "en");
  language.href = translated.href;
}
for (const button of buttons) {
  button.addEventListener("click", () => {
    const next = new URL(location.href);
    const type = button.dataset.type;
    next.hash = "";
    if (type === "all") next.searchParams.delete("type");
    else next.searchParams.set("type", type);
    if (location.protocol !== "file:") history.replaceState(null, "", next);
    showCategory(type);
  });
}
function restore() {
  const story = document.getElementById(location.hash.slice(1));
  showCategory(story?.dataset.kind ? "all" : new URL(location.href).searchParams.get("type"));
}
filters.hidden = false;
window.addEventListener("hashchange", restore);
restore();
