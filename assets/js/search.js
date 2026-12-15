// Site search: a button in the top bar opens a dialog that searches every page.
// Shortcuts: Ctrl+K / Cmd+K or "/" to open, arrows to move, Enter to open a result, Esc to close.
// Data comes from assets/js/search-index.js (rebuild with tools/build-search-index.py).
(function () {
  const MAX_RESULTS = 30;

  function esc(s) {
    return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function norm(s) {
    return s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
  }

  function terms(q) {
    return norm(q).split(/\s+/).filter((t) => t.length > 0);
  }

  function score(entry, ts) {
    const t = norm(entry.t), h = norm(entry.h), x = norm(entry.x), g = norm(entry.g);
    let s = 0;
    for (const term of ts) {
      let hit = false;
      if (h.includes(term)) { s += h.split(/\W+/).includes(term) ? 12 : 8; hit = true; }
      if (t.includes(term)) { s += 6; hit = true; }
      if (g.includes(term)) { s += 2; hit = true; }
      if (x.includes(term)) { s += 1 + Math.min(3, x.split(term).length - 1); hit = true; }
      if (!hit) return 0;
    }
    return s;
  }

  function highlight(str, ts) {
    let out = esc(str);
    for (const term of ts) {
      if (term.length < 2) continue;
      const re = new RegExp("(" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
      out = out.replace(/(<[^>]*>)|([^<]+)/g, (m, tag, txt) => (tag ? tag : txt.replace(re, "<mark>$1</mark>")));
    }
    return out;
  }

  function snippet(text, ts) {
    if (!text) return "";
    const lower = norm(text);
    let at = -1;
    for (const term of ts) {
      const i = lower.indexOf(term);
      if (i >= 0 && (at < 0 || i < at)) at = i;
    }
    if (at < 0) return text.slice(0, 150) + (text.length > 150 ? "…" : "");
    const start = Math.max(0, at - 50);
    const end = Math.min(text.length, at + 110);
    return (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
  }

  function buildUi() {
    // Trigger button in the top bar, next to the theme toggle.
    const slot = document.querySelector(".navbar .flex-none:last-child");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "search-trigger btn btn-ghost btn-sm gap-2 font-normal mr-1";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.innerHTML =
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z"/></svg>' +
      '<span class="search-trigger-label">Search the guide</span>' +
      '<kbd class="kbd kbd-sm hidden md:inline-flex">Ctrl K</kbd>';
    btn.setAttribute("aria-label", "Search the guide");
    if (slot) slot.prepend(btn);

    const dlg = document.createElement("dialog");
    dlg.id = "search-dialog";
    dlg.className = "modal modal-top sm:modal-middle";
    dlg.setAttribute("aria-label", "Search the guide");
    dlg.innerHTML = `
      <div class="modal-box search-box p-0 max-w-2xl">
        <div class="search-field">
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 opacity-60 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z"/></svg>
          <label for="search-input" class="sr-only">Search the guide</label>
          <input id="search-input" type="search" autocomplete="off" spellcheck="false"
            placeholder="Search, for example: PIN, bulk grading, certificate"
            role="combobox" aria-expanded="false" aria-controls="search-results" aria-autocomplete="list" />
          <button type="button" class="btn btn-ghost btn-sm" data-close>Esc</button>
        </div>
        <p id="search-status" class="search-status" role="status" aria-live="polite"></p>
        <ul id="search-results" class="search-results" role="listbox" aria-label="Results"></ul>
        <div class="search-foot"><span><kbd class="kbd kbd-xs">↑</kbd> <kbd class="kbd kbd-xs">↓</kbd> to move</span><span><kbd class="kbd kbd-xs">Enter</kbd> to open</span><span><kbd class="kbd kbd-xs">Esc</kbd> to close</span></div>
      </div>
      <form method="dialog" class="modal-backdrop"><button aria-label="Close search">close</button></form>`;
    document.body.appendChild(dlg);
    return { btn, dlg };
  }

  document.addEventListener("DOMContentLoaded", function () {
    const index = window.AERIX_SEARCH_INDEX || [];
    const { btn, dlg } = buildUi();
    const input = dlg.querySelector("#search-input");
    const list = dlg.querySelector("#search-results");
    const status = dlg.querySelector("#search-status");
    let results = [];
    let active = -1;
    let opener = null;

    const SUGGEST = ["Class PIN", "join link", "bulk grading", "submission tracker", "final exam", "certificate", "withdrawal"];

    function showSuggestions() {
      results = [];
      active = -1;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      status.textContent = "";
      list.innerHTML =
        '<li class="search-hint" role="presentation"><span class="opacity-70">Popular searches</span><div class="flex flex-wrap gap-2 mt-2">' +
        SUGGEST.map((s) => `<button type="button" class="btn btn-xs btn-outline search-chip">${esc(s)}</button>`).join("") +
        "</div></li>";
      list.querySelectorAll(".search-chip").forEach((b) =>
        b.addEventListener("click", () => { input.value = b.textContent; run(); input.focus(); })
      );
    }

    function setActive(i) {
      const items = list.querySelectorAll("[role=option]");
      items.forEach((el, k) => el.setAttribute("aria-selected", k === i ? "true" : "false"));
      active = i;
      if (items[i]) {
        input.setAttribute("aria-activedescendant", items[i].id);
        items[i].scrollIntoView({ block: "nearest" });
      }
    }

    function run() {
      const q = input.value.trim();
      const ts = terms(q);
      if (!ts.length) return showSuggestions();
      results = index
        .map((e) => ({ e, s: score(e, ts) }))
        .filter((r) => r.s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, MAX_RESULTS);
      input.setAttribute("aria-expanded", results.length ? "true" : "false");
      if (!results.length) {
        status.textContent = "";
        list.innerHTML = `<li class="search-empty" role="presentation"><b>No results for “${esc(q)}”.</b><br>Try a shorter word, or check the <a class="link link-primary" href="help/faq.html">FAQ &amp; Troubleshooting</a> page.</li>`;
        active = -1;
        input.removeAttribute("aria-activedescendant");
        return;
      }
      status.textContent = results.length === MAX_RESULTS ? `Top ${MAX_RESULTS} results` : `${results.length} result${results.length > 1 ? "s" : ""}`;
      list.innerHTML = results
        .map(({ e }, i) => {
          const href = e.p + (e.a ? "#" + e.a : "");
          const title = e.h || e.t;
          return `<li id="sr-${i}" role="option" aria-selected="false"><a href="${esc(href)}" tabindex="-1">
            <span class="sr-path">${esc(e.g)} › ${esc(e.t)}</span>
            <span class="sr-title">${highlight(title, ts)}</span>
            <span class="sr-text">${highlight(snippet(e.x, ts), ts)}</span></a></li>`;
        })
        .join("");
      list.querySelectorAll("[role=option]").forEach((li, i) => {
        li.addEventListener("mousemove", () => { if (active !== i) setActive(i); });
        li.querySelector("a").addEventListener("click", () => dlg.close());
      });
      setActive(0);
    }

    function open() {
      opener = document.activeElement;
      if (!dlg.open) dlg.showModal();
      input.select();
      if (!input.value) showSuggestions();
    }

    btn.addEventListener("click", open);
    dlg.querySelector("[data-close]").addEventListener("click", () => dlg.close());
    dlg.addEventListener("close", () => { if (opener && opener.focus) opener.focus(); });
    input.addEventListener("input", run);
    input.addEventListener("keydown", (ev) => {
      // A search field would only clear itself on the first Esc; close the dialog at once.
      if (ev.key === "Escape") { ev.preventDefault(); dlg.close(); return; }
      if (ev.key === "ArrowDown" && results.length) { ev.preventDefault(); setActive((active + 1) % results.length); }
      else if (ev.key === "ArrowUp" && results.length) { ev.preventDefault(); setActive((active - 1 + results.length) % results.length); }
      else if (ev.key === "Enter" && active >= 0) {
        ev.preventDefault();
        const a = list.querySelectorAll("[role=option] a")[active];
        if (a) { dlg.close(); window.location.href = a.href; }
      }
    });

    document.addEventListener("keydown", (ev) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
      if ((ev.key === "k" || ev.key === "K") && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); open(); }
      else if (ev.key === "/" && !typing && !dlg.open) { ev.preventDefault(); open(); }
    });

    if (/Mac|iPhone|iPad/.test(navigator.platform)) {
      const k = btn.querySelector("kbd");
      if (k) k.textContent = "⌘ K";
    }
  });
})();
