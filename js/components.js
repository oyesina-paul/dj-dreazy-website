// ================================================================
//  SHARED COMPONENTS — renders navbar, footer, cards on every page
// ================================================================

const ICONS = {
  instagram: '<svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.15-3.23 1.66-4.77 4.92-4.92 1.27-.06 1.65-.07 4.85-.07zM12 0C8.74 0 8.33.01 7.05.07c-4.35.2-6.78 2.62-6.98 6.98C0.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm6.41-10.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z"/></svg>',
  twitter: '<svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.59l5.25 6.93zm-1.3 19.5h2.04L6.5 3.24H4.3z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59 2.5 2.5 0 0 1 .79.13V9.66a5.86 5.86 0 0 0-.79-.05 5.8 5.8 0 1 0 5.8 5.8V8.36a7.6 7.6 0 0 0 4.43 1.41V6.69a4.27 4.27 0 0 1-3.49-.87z"/></svg>',
  spotify: '<svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><path d="M12 0a12 12 0 1 0 12 12A12 12 0 0 0 12 0zm5.5 17.3a.75.75 0 0 1-1 .25c-2.8-1.7-6.3-2.1-10.4-1.1a.75.75 0 1 1-.36-1.46c4.5-1.05 8.3-.6 11.4 1.3a.75.75 0 0 1 .26 1.01zm1.47-3.27a.94.94 0 0 1-1.28.31c-3.2-2-8.1-2.55-11.9-1.4a.94.94 0 1 1-.55-1.8c4.3-1.3 9.7-.7 13.4 1.6a.94.94 0 0 1 .33 1.29zm.13-3.4C15.7 8.4 9.6 8.2 6.1 9.27a1.13 1.13 0 1 1-.66-2.16c4-1.22 10.7-1 14.9 1.45a1.13 1.13 0 0 1-1.14 1.95z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="1em" height="1em"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6 12 13 2 6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="1em" height="1em"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="1em" height="1em"><path d="M2 9a3 3 0 0 1 0 6v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a3 3 0 0 1 0-6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><path d="M8 5v14l11-7z"/></svg>',
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="1em" height="1em"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="1em" height="1em"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
  arrowDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="1em" height="1em"><path d="M12 5v14M5 12l7 7 7-7"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="1em" height="1em"><path d="M3 12h18M3 6h18M3 18h18"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="1em" height="1em"><path d="M18 6 6 18M6 6l12 12"/></svg>',
};

const NAV_PAGES = [
  { label: "Home", href: "index.html" },
  { label: "About", href: "about.html" },
  { label: "Music", href: "music.html" },
  { label: "Videos", href: "videos.html" },
  { label: "Tour", href: "tour.html" },
  { label: "Contact", href: "contact.html" },
];

function getSocialIcons() {
  const map = [
    ["instagram", DJ.socials.instagram],
    ["twitter", DJ.socials.twitter],
    ["youtube", DJ.socials.youtube],
    ["tiktok", DJ.socials.tiktok],
    ["facebook", DJ.socials.facebook],
    ["spotify", DJ.socials.spotify],
  ];
  return map.filter(([, url]) => url);
}

// ── Render Navbar ──────────────────────────────
function renderNavbar(activePage) {
  const mount = document.getElementById("navbar-mount");
  if (!mount) return;

  const links = NAV_PAGES.map(p =>
    `<a href="${p.href}" class="${p.href === activePage ? 'active' : ''}">${p.label}</a>`
  ).join("");

  const mobileLinks = NAV_PAGES.map(p =>
    `<a href="${p.href}" class="${p.href === activePage ? 'active' : ''}">${p.label}</a>`
  ).join("");

  mount.innerHTML = `
    <header class="navbar" id="navbar">
      <div class="navbar-inner">
        <a href="index.html" class="logo split-text">${DJ.name}</a>
        <nav class="nav-links">${links}</nav>
        <a href="contact.html" class="btn-outline nav-book">Book Now</a>
        <button class="hamburger" id="hamburger-btn">${ICONS.menu}</button>
      </div>
    </header>
    <div class="mobile-menu" id="mobile-menu">
      <button class="mobile-close" id="mobile-close-btn">${ICONS.close}</button>
      ${mobileLinks}
      <a href="contact.html" class="btn-solid" style="margin-top:16px;">Book Now</a>
    </div>
  `;

  window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 30);
  });

  const menu = document.getElementById("mobile-menu");
  document.getElementById("hamburger-btn").addEventListener("click", () => menu.classList.add("open"));
  document.getElementById("mobile-close-btn").addEventListener("click", () => menu.classList.remove("open"));
}

// ── Render Footer ──────────────────────────────
function renderFooter() {
  const mount = document.getElementById("footer-mount");
  if (!mount) return;

  const pageLinks = NAV_PAGES.map(p => `<a href="${p.href}">${p.label}</a>`).join("");
  const socials = getSocialIcons().map(([key, url]) =>
    `<a href="${url}" target="_blank" rel="noopener noreferrer">${ICONS[key]}</a>`
  ).join("");

  mount.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <p class="footer-logo split-text">${DJ.name}</p>
            <p class="footer-tagline">${DJ.tagline}</p>
          </div>
          <div>
            <p class="footer-label">Pages</p>
            <div class="footer-links">${pageLinks}</div>
          </div>
          <div>
            <p class="footer-label">Follow</p>
            <div class="footer-socials">${socials}</div>
            <p class="footer-label">Bookings</p>
            <a href="mailto:${DJ.booking.general.email}" style="font-family:var(--font-mono);font-size:11px;color:var(--cyan);">${DJ.booking.general.email}</a>
          </div>
        </div>
        <hr class="footer-rule" />
        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} ${DJ.name}. All rights reserved.</p>
          <p>Built with HTML, CSS &amp; JavaScript</p>
        </div>
      </div>
    </footer>
  `;
}

// ── Video Card ──────────────────────────────────
function videoCardHTML(video) {
  const thumb = `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`;
  const url = `https://www.youtube.com/watch?v=${video.id}`;
  const tags = video.genres.map(g => `<span class="tag">${g}</span>`).join("");
  return `
    <a href="${url}" target="_blank" rel="noopener noreferrer" class="video-card reveal">
      <div class="video-thumb">
        <img src="${thumb}" alt="${video.title}" loading="lazy" />
        <div class="video-vignette"></div>
        <div class="video-border"></div>
        <div class="video-play"><div class="video-play-btn">${ICONS.play}</div></div>
        <span class="video-duration">${video.duration}</span>
      </div>
      <div class="video-info">
        <h3 class="video-title">${video.title}</h3>
        <div class="video-tags">${tags}</div>
      </div>
    </a>
  `;
}

// ── Release Card ────────────────────────────────
function releaseCardHTML(release) {
  const cover = release.coverUrl
    ? `<img src="${release.coverUrl}" alt="${release.title}" loading="lazy" />`
    : ICONS.music;
  return `
    <a href="${release.streamUrl || '#'}" ${release.streamUrl ? 'target="_blank" rel="noopener noreferrer"' : ''} class="release-card reveal">
      <div class="release-cover">
        ${cover}
        <div class="release-overlay"><div class="release-play">${ICONS.play}</div></div>
        <div class="release-corner"></div>
      </div>
      <p class="release-title">${release.title}</p>
      <p class="release-meta">${release.type} · ${release.year}</p>
    </a>
  `;
}

// ── Tour Row ────────────────────────────────────
function tourRowHTML(show) {
  const d = new Date(show.date);
  const day = d.toLocaleDateString("en-US", { day: "2-digit" });
  const month = d.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const year = d.getFullYear();

  let ticketHTML;
  if (show.soldOut) {
    ticketHTML = `<span class="tour-ticket sold">Sold Out</span>`;
  } else if (show.ticketUrl) {
    ticketHTML = `<a href="${show.ticketUrl}" target="_blank" rel="noopener noreferrer" class="tour-ticket available">${ICONS.ticket} Tickets</a>`;
  } else {
    ticketHTML = `<span class="tour-ticket tba">TBA</span>`;
  }

  return `
    <div class="tour-row reveal">
      <div class="tour-date">
        <p class="tour-day split-text">${day}</p>
        <p class="tour-month">${month} ${year}</p>
      </div>
      <div class="tour-divider"></div>
      <div class="tour-info">
        <p class="tour-event">${show.event}</p>
        <p class="tour-venue">${ICONS.pin} ${show.venue} · ${show.city}</p>
      </div>
      ${ticketHTML}
    </div>
  `;
}

// ── Scroll reveal animation ─────────────────────
function initRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
}

function refreshReveal() {
  setTimeout(initRevealAnimations, 50);
}
