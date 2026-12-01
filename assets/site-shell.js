(function () {
  const pagesByLocale = {
    en: new Set(["index.html", "about.html", "projects.html", "contact.html", "research.html", "opportunities.html", "resources.html", "licensing.html"]),
    fr: new Set(["index.html", "about.html", "projects.html", "contact.html", "research.html", "opportunities.html", "resources.html", "licensing.html"]),
    vi: new Set([
      "index.html",
      "about.html",
      "disclaimer.html",
      "licensing.html",
      "news.html",
      "research.html",
      "opportunities.html",
      "opportunities/graduate-programs.html",
      "opportunities/internships.html",
      "opportunities/scholarships.html",
      "opportunities/summer-schools-workshops-conferences.html",
      "opportunities/competitions.html",
      "resources.html",
      "fields/astrophysics-&-cosmology.html",
      "fields/astrophysics/exoplanets.html",
      "fields/astrophysics/gamma-ray-astronomy.html",
      "fields/astrophysics/microlensing.html",
      "fields/satellite-technology.html",
      "fields/remote-sensing.html",
      "fields/remote-sensing-&-earth-sciences.html",
      "fields/earth-sciences.html",
      "fields/space-physics.html",
      "fields/particle-physics.html",
      "resources/skills.html",
      "resources/scientific-writing-communication.html",
      "resources/profile-building.html",
      "resources/scientific-programming.html",
      "resources/maths.html",
      "resources/CM-SR.html",
      "resources/thermostat.html",
      "resources/electromagnetism.html",
      "resources/optics.html",
      "resources/electronics.html",
      "resources/satellite-technology.html",
      "resources/remote-sensing.html",
      "resources/fluid-mechanics.html",
      "resources/earth-science.html",
      "resources/QM.html",
      "resources/plasma-physics.html",
      "resources/atomic-physics.html",
      "resources/astro-cosmo.html",
      "resources/particle-physics.html",
      "resources/general-relativity.html"
    ])
  };

  const localeConfig = {
    vi: {
      code: "VI",
      flag: "vi.svg",
      topLinks: [
        { label: "GitHub", href: "https://github.com/Thithilia/Space-Verse" },
        { label: "Liên hệ", href: "mailto:contact.space-verse@gmail.com" }
      ],
      footer: {
        title: "Hub for Exploration Opportunities",
        summary: "Nền tảng tài nguyên mở dành cho học sinh, sinh viên Việt Nam quan tâm đến khoa học vũ trụ và công nghệ không gian.",
        quickTitle: "Khám phá",
        contactTitle: "Liên hệ",
        quickLinks: [
          { label: "Về chúng tôi", href: "about.html" },
          { label: "Nghiên cứu", href: "fields/astrophysics-&-cosmology.html" },
          { label: "Tài nguyên", href: "resources.html" }
        ],
        contactLines: [
          "Email: contact.space-verse@gmail.com",
          "GitHub: github.com/Thithilia/Space-Verse"
        ],
        copyright: "Hub for Exploration Opportunities. Nội dung được cập nhật cho cộng đồng học thuật Việt Nam."
      },
      nav: [
        {
          type: "submenu",
          label: "Giới thiệu",
          items: [
            { label: "Về chúng tôi", href: "about.html" },
            { label: "Tuyên bố miễn trừ trách nhiệm", href: "disclaimer.html" }
          ]
        },
        { type: "link", label: "Tin tức", href: "news.html" },
        {
          type: "submenu",
          label: "Nghiên cứu",
          href: "fields/astrophysics-&-cosmology.html",
          items: [
            { label: "Vật lý thiên văn và vũ trụ học", href: "fields/astrophysics-&-cosmology.html" },
            { label: "Công nghệ vệ tinh", href: "fields/satellite-technology.html" },
            { label: "Viễn thám", href: "fields/remote-sensing.html" },
            { label: "Khoa học Trái Đất", href: "fields/earth-sciences.html" },
            { label: "Vật lý không gian", href: "fields/space-physics.html" },
            { label: "Vật lý hạt", href: "fields/particle-physics.html" }
          ]
        },
        {
          type: "submenu",
          label: "Cơ hội",
          href: "opportunities/graduate-programs.html",
          items: [
            { label: "Chương trình học thạc sĩ / tiến sĩ", href: "opportunities/graduate-programs.html" },
            { label: "Cơ hội internship", href: "opportunities/internships.html" },
            { label: "Các chương trình học bổng", href: "opportunities/scholarships.html" },
            { label: "Trường hè/Hội thảo/Hội nghị", href: "opportunities/summer-schools-workshops-conferences.html" },
            { label: "Các cuộc thi", href: "opportunities/competitions.html" }
          ]
        },
        { type: "link", label: "Tài nguyên", href: "resources.html" }
      ]
    },
    en: {
      code: "EN",
      flag: "gb.svg",
      topLinks: [
        { label: "GitHub", href: "https://github.com/Thithilia/Space-Verse" },
        { label: "Contact", href: "mailto:contact.space-verse@gmail.com" }
      ],
      footer: {
        title: "Hub for Exploration Opportunities",
        summary: "Open learning resources for Vietnamese students exploring space science, astrophysics, Earth observation, and satellite technology.",
        quickTitle: "Explore",
        contactTitle: "Contact",
        quickLinks: [
          { label: "About", href: "about.html" },
          { label: "Research", href: "research.html" },
          { label: "Opportunities", href: "opportunities.html" },
          { label: "Resources", href: "resources.html" }
        ],
        contactLines: [
          "Email: contact.space-verse@gmail.com",
          "GitHub: github.com/Thithilia/Space-Verse"
        ],
        copyright: "Hub for Exploration Opportunities. Shared openly for the student community."
      },
      nav: [
        { type: "link", label: "Home", href: "index.html" },
        { type: "link", label: "About", href: "about.html" },
        {
          type: "submenu",
          label: "Research",
          href: "research.html",
          items: [
            { label: "Astrophysics and cosmology · Vietnamese", href: "fields/astrophysics-&-cosmology.html", locale: "vi" },
            { label: "Satellite technology · Vietnamese", href: "fields/satellite-technology.html", locale: "vi" },
            { label: "Remote sensing · Vietnamese", href: "fields/remote-sensing.html", locale: "vi" },
            { label: "Earth science · Vietnamese", href: "fields/earth-sciences.html", locale: "vi" },
            { label: "Space physics · Vietnamese", href: "fields/space-physics.html", locale: "vi" },
            { label: "Particle physics · Vietnamese", href: "fields/particle-physics.html", locale: "vi" }
          ]
        },
        {
          type: "submenu",
          label: "Opportunities",
          href: "opportunities.html",
          items: [
            { label: "Graduate programmes · Vietnamese", href: "opportunities/graduate-programs.html", locale: "vi" },
            { label: "Internships · Vietnamese", href: "opportunities/internships.html", locale: "vi" },
            { label: "Scholarships · Vietnamese", href: "opportunities/scholarships.html", locale: "vi" },
            { label: "Summer schools and conferences · Vietnamese", href: "opportunities/summer-schools-workshops-conferences.html", locale: "vi" },
            { label: "Competitions · Vietnamese", href: "opportunities/competitions.html", locale: "vi" }
          ]
        },
        { type: "link", label: "Resources", href: "resources.html" },
        { type: "link", label: "Contact", href: "contact.html" }
      ]
    },
    fr: {
      code: "FR",
      flag: "fr.svg",
      topLinks: [
        { label: "GitHub", href: "https://github.com/Thithilia/Space-Verse" },
        { label: "Contact", href: "mailto:contact.space-verse@gmail.com" }
      ],
      footer: {
        title: "Hub for Exploration Opportunities",
        summary: "Une plateforme de ressources ouvertes pour les étudiantes et étudiants vietnamiens intéressés par les sciences et technologies spatiales.",
        quickTitle: "Explorer",
        contactTitle: "Contact",
        quickLinks: [
          { label: "À propos", href: "about.html" },
          { label: "Recherche", href: "research.html" },
          { label: "Opportunités", href: "opportunities.html" },
          { label: "Ressources", href: "resources.html" }
        ],
        contactLines: [
          "Email: contact.space-verse@gmail.com",
          "GitHub: github.com/Thithilia/Space-Verse"
        ],
        copyright: "Hub for Exploration Opportunities. Ressources ouvertes pour la communauté étudiante."
      },
      nav: [
        { type: "link", label: "Accueil", href: "index.html" },
        { type: "link", label: "À propos", href: "about.html" },
        {
          type: "submenu",
          label: "Recherche",
          href: "research.html",
          items: [
            { label: "Astrophysique et cosmologie · en vietnamien", href: "fields/astrophysics-&-cosmology.html", locale: "vi" },
            { label: "Technologies satellitaires · en vietnamien", href: "fields/satellite-technology.html", locale: "vi" },
            { label: "Télédétection · en vietnamien", href: "fields/remote-sensing.html", locale: "vi" },
            { label: "Sciences de la Terre · en vietnamien", href: "fields/earth-sciences.html", locale: "vi" },
            { label: "Physique spatiale · en vietnamien", href: "fields/space-physics.html", locale: "vi" },
            { label: "Physique des particules · en vietnamien", href: "fields/particle-physics.html", locale: "vi" }
          ]
        },
        {
          type: "submenu",
          label: "Opportunités",
          href: "opportunities.html",
          items: [
            { label: "Études supérieures · en vietnamien", href: "opportunities/graduate-programs.html", locale: "vi" },
            { label: "Stages · en vietnamien", href: "opportunities/internships.html", locale: "vi" },
            { label: "Bourses · en vietnamien", href: "opportunities/scholarships.html", locale: "vi" },
            { label: "Écoles d’été et conférences · en vietnamien", href: "opportunities/summer-schools-workshops-conferences.html", locale: "vi" },
            { label: "Concours · en vietnamien", href: "opportunities/competitions.html", locale: "vi" }
          ]
        },
        { type: "link", label: "Ressources", href: "resources.html" },
        { type: "link", label: "Contact", href: "contact.html" }
      ]
    }
  };

  const body = document.body;
  const locale = body.dataset.locale || document.documentElement.lang || "en";
  const root = body.dataset.root || "../";
  const page = body.dataset.page || "index.html";
  const headerRoot = document.getElementById("site-header");
  const footerRoot = document.getElementById("site-footer");
  const config = localeConfig[locale] || localeConfig.en;

  function renderFavicon() {
    const favicon = document.querySelector('link[rel~="icon"]') || document.createElement("link");
    favicon.rel = "icon";
    favicon.type = "image/png";
    favicon.href = `${root}assets/favicon.png?v=20260821`;
    favicon.sizes = "96x96";
    if (!favicon.parentNode) document.head.appendChild(favicon);
  }

  function localeHref(targetLocale, targetPage) {
    return root + targetLocale + "/" + targetPage;
  }

  function resolveLocaleTarget(targetLocale) {
    const targetPages = pagesByLocale[targetLocale] || new Set(["index.html"]);
    return targetPages.has(page) ? page : "index.html";
  }

  function renderNav(items) {
    return items.map((item) => {
      if (item.type === "submenu") {
        const submenu = item.items.map((subItem) => {
          const targetLocale = subItem.locale || locale;
          const href = localeHref(targetLocale, subItem.href);
          const current = targetLocale === locale && subItem.href === page ? ' aria-current="page"' : "";
          return `<a href="${href}"${current}>${subItem.label}</a>`;
        }).join("");
        const href = item.href ? ` data-href="${localeHref(locale, item.href)}"` : "";
        const active = item.href === page || (item.href === "fields/astrophysics-&-cosmology.html" && page.startsWith("fields/")) || (["opportunities.html", "opportunities/graduate-programs.html"].includes(item.href) && page.startsWith("opportunities/"));
        return `<div class="nav-item has-submenu" data-active="${active}"><button type="button" aria-expanded="false"${href}>${item.label}</button><div class="submenu">${submenu}</div></div>`;
      }
      const href = localeHref(locale, item.href);
      const current = item.href === page ? ' aria-current="page"' : "";
      return `<a href="${href}"${current}>${item.label}</a>`;
    }).join("");
  }

  function renderHeader() {
    if (!headerRoot) return;
    const renderFlag = (item) => `<img class="lang-flag" src="${root}assets/flags/${item.flag}" alt="" width="24" height="16">`;
    const menu = renderNav(config.nav);
    const langMenu = Object.keys(localeConfig).map((key) => {
      const targetPage = resolveLocaleTarget(key);
      const href = localeHref(key, targetPage);
      const current = key === locale ? ' aria-current="page"' : "";
      const fallbackLabel = targetPage === page ? "" : (key === "vi" ? "Trang chủ" : key === "fr" ? "Accueil" : "Home");
      return `<li><a href="${href}" data-locale="${key}"${current}><span class="lang-menu__identity">${renderFlag(localeConfig[key])}<span class="lang-label">${localeConfig[key].code}</span></span><span>${fallbackLabel}</span></a></li>`;
    }).join("");

    headerRoot.innerHTML = `
      <header class="site-header">
        <div class="site-header__bar">
          <a class="brand" href="${localeHref(locale, "index.html")}" aria-label="Hub for Exploration Opportunities home">
            <span class="brand__mark" aria-hidden="true">
              <img src="${root}assets/space-verse-logo.png" alt="" width="1254" height="1254">
            </span>
            <span class="brand__name">Hub for Exploration Opportunities</span>
          </a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Open navigation">
            <span></span>
            <span></span>
          </button>
        </div>
        <div class="site-menu-panel">
          <nav class="main-nav" aria-label="Main navigation">${menu}</nav>
          <div class="lang-switcher">
            <button class="lang-trigger" type="button" aria-haspopup="true" aria-expanded="false">
              ${renderFlag(config)}
              <span>${config.code}</span>
            </button>
            <ul class="lang-menu" aria-label="Language menu">${langMenu}</ul>
          </div>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    if (!footerRoot) return;
    const researchHref = locale === "vi" ? localeHref(locale, "fields/astrophysics-&-cosmology.html") : localeHref(locale, "research.html");
    const materialHref = locale === "vi" ? localeHref(locale, "resources.html") : localeHref(locale, "resources.html");
    const contactHref = "mailto:contact.space-verse@gmail.com";
    const labels = {
      vi: { material: "Tài liệu", about: "Về chúng tôi", research: "Nghiên cứu", contact: "Liên hệ", mascotAlt: "HEO đeo kính râm" },
      en: { material: "Resources", about: "About Us", research: "Research", contact: "Contact", mascotAlt: "HEO wearing sunglasses" },
      fr: { material: "Ressources", about: "À propos", research: "Recherche", contact: "Contact", mascotAlt: "HEO avec des lunettes de soleil" }
    }[locale] || { material: "Resources", about: "About Us", research: "Research", contact: "Contact", mascotAlt: "HEO wearing sunglasses" };
    footerRoot.innerHTML = `
      <footer class="site-footer">
        <div class="site-footer__inner">
          <div class="site-footer__identity">
          <a class="site-footer__brand" href="${localeHref(locale, "index.html")}" aria-label="Hub for Exploration Opportunities home">
            <span class="site-footer__mark" aria-hidden="true">
              <img src="${root}assets/space-verse-logo.png" alt="" width="1254" height="1254">
            </span>
            <span>Hub for Exploration Opportunities</span>
          </a>
            <img class="site-footer__mascot" src="${root}image/coolheo.png" alt="${labels.mascotAlt}" width="1254" height="1254" loading="lazy">
          </div>

          <div class="site-footer__nav">
            <div class="site-footer__primary-links" aria-label="Footer primary links">
              <a href="${materialHref}">${labels.material}</a>
            </div>
            <div class="site-footer__secondary-links" aria-label="Footer secondary links">
              <a href="${localeHref(locale, "about.html")}">${labels.about}</a>
              <a href="${researchHref}">${labels.research}</a>
              <a href="${contactHref}">${labels.contact}</a>
              <a href="https://github.com/Thithilia/Space-Verse">GitHub</a>
            </div>
          </div>

          <div class="site-footer__copyright">
            © <span id="footer-year"></span> Hub for Exploration Opportunities.<br>
          </div>
        </div>
      </footer>
    `;
    const year = footerRoot.querySelector("#footer-year");
    if (year) year.textContent = new Date().getFullYear();
  }

  function enhanceInteractions() {
    const header = headerRoot.querySelector(".site-header");
    if (!header) return;
    const langTrigger = header.querySelector(".lang-trigger");
    const langMenu = header.querySelector(".lang-menu");
    const menuToggle = header.querySelector(".menu-toggle");
    const submenuParents = Array.from(header.querySelectorAll(".nav-item.has-submenu"));

    langTrigger.addEventListener("click", function () {
      const isOpen = langMenu.classList.toggle("is-open");
      langTrigger.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", function (event) {
      if (!langMenu.contains(event.target) && !langTrigger.contains(event.target)) {
        langMenu.classList.remove("is-open");
        langTrigger.setAttribute("aria-expanded", "false");
      }
    });

    menuToggle.addEventListener("click", function () {
      const isOpen = header.dataset.menuOpen === "true";
      header.dataset.menuOpen = isOpen ? "false" : "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    });

    document.addEventListener("click", function (event) {
      if (header.contains(event.target)) return;
      header.dataset.menuOpen = "false";
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });

    submenuParents.forEach(function (item) {
      const trigger = item.querySelector("button");
      if (!trigger) return;
      trigger.addEventListener("click", function () {
        if (trigger.dataset.href && item.dataset.open === "true") {
          window.location.href = trigger.dataset.href;
          return;
        }
        const open = item.dataset.open === "true";
        submenuParents.forEach((other) => {
          if (other !== item) {
            other.dataset.open = "false";
            other.querySelector("button").setAttribute("aria-expanded", "false");
          }
        });
        item.dataset.open = open ? "false" : "true";
        trigger.setAttribute("aria-expanded", String(!open));
      });
    });
  }

  function updateAlternateLinks() {
    const existing = Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]'));
    existing.forEach((element) => element.remove());
    Object.keys(localeConfig).forEach((key) => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = key;
      link.href = localeHref(key, resolveLocaleTarget(key));
      document.head.appendChild(link);
    });
  }

  renderFavicon();
  const analyticsScript = document.createElement("script");
  analyticsScript.type = "module";
  analyticsScript.src = `${root}assets/analytics.js`;
  document.head.appendChild(analyticsScript);
  renderHeader();
  renderFooter();
  enhanceInteractions();
  updateAlternateLinks();
})();
