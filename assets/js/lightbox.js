// Click-to-enlarge modal for every screenshot on the site.
// Wraps any <img> inside a .doc-shot figure; caption text comes from the figure's <figcaption>.
(function () {
  function buildModal() {
    const modal = document.createElement("div");
    modal.id = "lightbox-modal";
    modal.className = "fixed inset-0 z-[100] hidden items-center justify-center bg-black/85 p-4 sm:p-10";
    modal.innerHTML = [
      '<button type="button" aria-label="Close" class="btn btn-circle btn-sm sm:btn-md absolute top-4 right-4 sm:top-6 sm:right-6 bg-base-100/90 border-none hover:bg-base-100">',
      '<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>',
      "</button>",
      '<figure class="max-w-full max-h-full flex flex-col items-center gap-3">',
      '<img src="" alt="" class="max-h-[85vh] max-w-full rounded-lg shadow-2xl object-contain" />',
      '<figcaption class="text-white/80 text-sm text-center max-w-2xl px-4"></figcaption>',
      "</figure>",
    ].join("");
    document.body.appendChild(modal);
    return modal;
  }

  document.addEventListener("DOMContentLoaded", function () {
    const modal = buildModal();
    const img = modal.querySelector("img");
    const caption = modal.querySelector("figcaption");
    const closeBtn = modal.querySelector("button");

    function open(src, alt) {
      img.src = src;
      img.alt = alt || "";
      caption.textContent = alt || "";
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.documentElement.style.overflow = "hidden";
    }

    function close() {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.documentElement.style.overflow = "";
      img.src = "";
    }

    modal.addEventListener("click", function (e) {
      if (e.target === img) return;
      close();
    });
    closeBtn.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    document.querySelectorAll(".doc-shot img").forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        const fig = thumb.closest(".doc-shot");
        const figcap = fig ? fig.querySelector("figcaption") : null;
        open(thumb.src, figcap ? figcap.textContent.trim() : thumb.alt);
      });
    });
  });
})();
