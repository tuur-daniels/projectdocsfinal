// public/js/site.js
document.addEventListener("DOMContentLoaded", () => {
  const SITE = {
    name: "T. Daniels",
    group: "1GDM2",
    github: "https://github.com/tuur-daniels/projectdocsfinal",
    netlify: "https://projectdocstuurdanielsfinal.netlify.app/",
  };

  // 1) Naam + groep (in sidebar)
  document.querySelectorAll("[data-site-identity]").forEach((el) => {
    el.textContent = `${SITE.name} — ${SITE.group}`;
  });

  // Current week bepalen op basis van bestandsnaam (week1.html, week6.html, week13.html, ...)
  const path = window.location.pathname.split("/").pop() || "";
  const match = path.match(/^week(\d+)\.html$/i);
  const currentWeek = match ? Number(match[1]) : null;

  // 2) Week navigatie (geen week 7/8, week 6 is "Week 06–08")
  const weeks = [
    { n: 1, label: "Week 01", href: "week1.html" },
    { n: 2, label: "Week 02", href: "week2.html" },
    { n: 3, label: "Week 03", href: "week3.html" },
    { n: 4, label: "Week 04", href: "week4.html" },
    { n: 5, label: "Week 05", href: "week5.html" },
    { n: 6, label: "Week 06–08", href: "week6.html" },
    { n: 9, label: "Week 09", href: "week9.html" },
    { n: 10, label: "Week 10", href: "week10.html" },
    { n: 11, label: "Week 11", href: "week11.html" },
    { n: 12, label: "Week 12", href: "week12.html" },
    { n: 13, label: "Week 13", href: "week13.html" },
  ];

  const weeksHtml = weeks
    .map(({ n, label, href }) => {
      const nn = String(n).padStart(2, "0"); // voor kleurvar --week-01 etc.
      const isCurrent = currentWeek === n ? "is-current" : "";
      return `
        <a href="${href}"
           class="week-link ${isCurrent}"
           style="--week-color: var(--week-${nn});"
        >${label}</a>
      `;
    })
    .join("");

  document.querySelectorAll("[data-weeks-nav]").forEach((nav) => {
    nav.innerHTML = `
      <div class="weeks-nav">
        <p class="weeks-nav__title">Weken</p>
        <div class="weeks-nav__grid">
          ${weeksHtml}
        </div>
      </div>
    `;
  });

  // 3) Footer (GitHub + Netlify)
  document.querySelectorAll("[data-site-footer]").forEach((footer) => {
    footer.innerHTML = `
      <footer class="site-footer">
        <span>${SITE.name} — ${SITE.group}</span>
        <span class="site-footer__links">
          <a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a>
          <a href="${SITE.netlify}" target="_blank" rel="noopener">Netlify</a>
        </span>
      </footer>
    `;
  });

  // 4) Lightbox (klik op afbeelding om te vergroten)
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.innerHTML = `
    <button class="lightbox__close" type="button" aria-label="Sluiten">Sluiten ✕</button>
    <img class="lightbox__img" alt="" />
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector(".lightbox__img");
  const closeBtn = lightbox.querySelector(".lightbox__close");

  const openLightbox = (src, alt) => {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightboxImg.src = "";
    document.body.style.overflow = "";
  };

  // Klik op images met data-lightbox (ook als ze later in de DOM komen)
  document.addEventListener("click", (e) => {
    const img = e.target.closest("img[data-lightbox]");
    if (!img) return;
    openLightbox(img.src, img.alt);
  });

  closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
});