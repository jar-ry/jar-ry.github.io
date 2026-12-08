// Renders the catalog from packs.json: one card per pack, a search box, and a
// filter chip per Snowflake feature. Text is set with textContent, never HTML.

const el = (tag, attrs = {}, text) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (text !== undefined) n.textContent = text;
  return n;
};

const state = { q: "", feature: null, packs: [] };

function matches(p) {
  if (state.feature && !p.features.includes(state.feature)) return false;
  if (!state.q) return true;
  const hay = [p.title, p.summary, p.persona, p.function, ...p.features].join(" ").toLowerCase();
  return state.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
}

function card(p) {
  const c = el("article", { class: "card" });
  const img = p.images?.[0];
  if (img) {
    const frame = el("div", { class: "frame" });
    frame.append(el("img", { src: img.src, alt: img.alt, loading: "lazy", width: "1035", height: "790" }));
    c.append(frame);
  }
  const b = el("div", { class: "body" });
  b.append(el("div", { class: "meta" }, `${p.persona} · ${p.function} · updated ${p.updated}`));
  b.append(el("h2", {}, p.title));
  b.append(el("p", {}, p.summary));
  const tags = el("div", { class: "tags" });
  for (const f of p.features) tags.append(el("span", { class: "tag" }, f));
  b.append(tags);
  const links = el("div", { class: "links" });
  links.append(el("a", { class: "btn primary", href: p.demoUrl }, "Try it"));
  links.append(el("a", { class: "btn ghost", href: p.pagesUrl }, "Overview"));
  links.append(el("a", { class: "btn ghost", href: p.repoUrl }, "GitHub"));
  b.append(links);
  c.append(b);
  return c;
}

function render() {
  const grid = document.getElementById("grid");
  const shown = state.packs.filter(matches);
  grid.replaceChildren(...shown.map(card));
  document.getElementById("count").textContent = `${shown.length} of ${state.packs.length} pack${state.packs.length === 1 ? "" : "s"}`;
  if (!shown.length) grid.append(el("p", { class: "empty" }, "No packs match. Clear the search or the filter."));
  for (const chip of document.querySelectorAll(".chip")) chip.setAttribute("aria-pressed", String(chip.dataset.f === state.feature));
}

function chips() {
  const box = document.getElementById("chips");
  const features = [...new Set(state.packs.flatMap((p) => p.features))].sort();
  for (const f of features) {
    const c = el("button", { class: "chip", type: "button", "aria-pressed": "false" }, f);
    c.dataset.f = f;
    c.addEventListener("click", () => {
      state.feature = state.feature === f ? null : f;
      render();
    });
    box.append(c);
  }
}

fetch("packs.json")
  .then((r) => r.json())
  .then((packs) => {
    state.packs = packs;
    chips();
    render();
  })
  .catch(() => {
    document.getElementById("count").textContent = "The pack list could not be loaded.";
  });

document.getElementById("q").addEventListener("input", (e) => {
  state.q = e.target.value.trim();
  render();
});
