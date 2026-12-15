// Reading aids shared by every page:
// - gives each section heading an anchor (same rule as tools/build-search-index.py),
// - "On this page" contents: a sticky column on wide screens, a collapsible list on small ones,
// - previous / next links that follow the sidebar order,
// - keeps the current page visible in the sidebar.
(function () {
  function slug(s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  function anchors(main) {
    const used = {};
    const heads = [...main.querySelectorAll("h2")].filter((h) => !h.closest(".page-nav-footer"));
    return heads.map((h) => {
      const sec = h.parentElement;
      let id;
      if (sec && sec.tagName === "SECTION" && sec.id) {
        id = sec.id;
      } else {
        id = slug(h.textContent);
        used[id] = (used[id] || 0) + 1;
        if (used[id] > 1) id = id + "-" + used[id];
        if (!h.id) h.id = id;
        id = h.id;
      }
      (sec && sec.tagName === "SECTION" ? sec : h).classList.add("anchor-target");
      return { h, id, label: h.textContent.trim() };
    });
  }

  function buildToc(main, items) {
    if (items.length < 3) return;
    // Pages set <base href="../">, so a bare "#id" would point at the site root: use this page's URL.
    const here = window.location.href.split("#")[0];
    const links = items.map((it) => `<li><a href="${here}#${it.id}" data-toc="${it.id}">${it.label.replace(/</g, "&lt;")}</a></li>`).join("");

    const side = document.createElement("nav");
    side.className = "page-toc";
    side.setAttribute("aria-label", "On this page");
    side.innerHTML = `<p class="page-toc-title">On this page</p><ul>${links}</ul>`;
    document.body.appendChild(side);
    document.body.classList.add("has-toc");

    const inline = document.createElement("details");
    inline.className = "page-toc-inline";
    inline.innerHTML = `<summary>On this page <span class="opacity-60">(${items.length} sections)</span></summary><ul>${links}</ul>`;
    const article = main.querySelector("article");
    if (article) article.before(inline);
    inline.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { inline.open = false; }));

    // Highlight the section being read.
    const map = new Map(items.map((it) => [it.id, side.querySelector(`[data-toc="${CSS.escape(it.id)}"]`)]));
    let current = null;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const id = en.target.id || (en.target.parentElement && en.target.parentElement.id);
            if (current) current.removeAttribute("aria-current");
            current = map.get(id) || current;
            if (current) current.setAttribute("aria-current", "true");
          }
        });
      },
      { rootMargin: "-80px 0px -70% 0px" }
    );
    items.forEach((it) => obs.observe(it.h));
  }

  function buildPager(main) {
    if (typeof AERIX_NAV === "undefined") return;
    const flat = AERIX_NAV.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group })));
    const here = window.location.pathname.replace(/\/+$/, "");
    const idx = flat.findIndex((i) => new URL(i.href, document.baseURI).pathname.replace(/\/+$/, "") === here);
    const isIndex = idx === -1 && /\/(index\.html)?$/.test(window.location.pathname);
    const i = isIndex ? 0 : idx;
    if (i === -1) return;
    const prev = flat[i - 1];
    const next = flat[i + 1];

    // Replace any hand-written prev/next row so the order always matches the sidebar.
    main.querySelectorAll(":scope > div.flex.justify-between.mt-12").forEach((d) => d.remove());
    const nav = document.createElement("nav");
    nav.className = "page-nav-footer";
    nav.setAttribute("aria-label", "Previous and next page");
    nav.innerHTML =
      (prev ? `<a class="pager prev" href="${prev.href}"><span class="pager-dir">Previous</span><span class="pager-label">${prev.label}</span></a>` : "<span></span>") +
      (next ? `<a class="pager next" href="${next.href}"><span class="pager-dir">Next</span><span class="pager-label">${next.label}</span></a>` : "<span></span>");
    main.appendChild(nav);
  }

  function revealActiveInSidebar() {
    const a = document.querySelector("#sidebar-nav a.active");
    if (a) {
      a.setAttribute("aria-current", "page");
      const side = a.closest(".drawer-side");
      if (side && a.getBoundingClientRect().bottom > window.innerHeight - 40) a.scrollIntoView({ block: "center" });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const main = document.querySelector("main");
    if (!main) return;
    const items = anchors(main);
    buildToc(main, items);
    buildPager(main);
    // nav.js renders the sidebar on DOMContentLoaded too; wait a tick for it.
    setTimeout(revealActiveInSidebar, 0);
    // Re-apply the hash now that ids exist.
    if (window.location.hash) {
      const t = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (t) t.scrollIntoView();
    }
  });
})();
