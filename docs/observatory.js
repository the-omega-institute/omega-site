// Display Live's public department counters without interpreting individual events.
(() => {
  const url = "https://raw.githubusercontent.com/the-omega-institute/trureturing-live/live-data/live.json";
  const observation = document.querySelector("#observation");
  const clock = observation.querySelector("time");
  const counters = observation.querySelectorAll("b");
  const ids = ["research", "verification", "books"];
  const maxAge = 10 * 60 * 1000;
  let updated = 0;
  let loading = false;
  let visible = false;

  function expire() {
    updated = 0;
    clock.removeAttribute("datetime");
    clock.textContent = "";
    counters.forEach(el => el.textContent = "–");
  }

  async function refresh() {
    if (updated && Date.now() - updated >= maxAge) expire();
    if (loading || !visible || document.hidden ||
        navigator.connection?.saveData || Date.now() - updated < 300000) return;
    loading = true;
    try {
      const response = await fetch(url, { credentials: "omit", referrerPolicy: "no-referrer",
        signal: AbortSignal.timeout(8000) });
      if (!response.ok) return;
      const data = await response.json();
      const org = data.organization;
      if (data.schema !== "trureturing-live-stream.v1" || org?.schema !== "ai-org.live.v1" ||
          data.errors?.length !== 0 || !Array.isArray(org.departments)) return;
      const timestamp = Date.parse(org.observed_at);
      const age = Date.now() - timestamp;
      if (!Number.isFinite(age) || age < -60000 || age >= maxAge) return;
      const counts = ids.map(id => org.departments.find(d => d.id === id)?.observed_activities);
      if (counts.some(n => !Number.isSafeInteger(n) || n < 0)) return;

      updated = timestamp;
      const lang = document.documentElement.lang;
      clock.dateTime = org.observed_at;
      clock.textContent = new Date(updated).toLocaleTimeString(lang,
        { hour: "2-digit", minute: "2-digit", hour12: false });
      counters.forEach((el, i) => el.textContent = counts[i].toLocaleString(lang));
    } catch {
      // The observatory link remains usable if the optional snapshot is unavailable.
    } finally {
      loading = false;
    }
  }
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) refresh();
  }).observe(document.querySelector(".observatory"));
  document.addEventListener("visibilitychange", refresh);
  setInterval(refresh, 60000);
})();
