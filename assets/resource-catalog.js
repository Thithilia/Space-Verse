(function () {
  const catalog = [
    { slug: "skills", href: "resources/skills.html", title: "Liêm chính Học thuật và Khoa học", level: "foundation", tags: ["liem-chinh", "hoc-thuat", "khoa-hoc"], summary: "Nguyên tắc liêm chính, trích dẫn, chống đạo văn, sử dụng AI có trách nhiệm và đạo đức khoa học." },
    { slug: "scientific-writing-communication", href: "resources/scientific-writing-communication.html", title: "Scientific writing and communication", level: "foundation", tags: ["viet-khoa-hoc", "giao-tiep", "hoc-thuat"], summary: "Nguồn hướng dẫn viết học thuật, truyền đạt khoa học và phát triển kỹ năng học tập." },
    { slug: "profile-building", href: "resources/profile-building.html", title: "Xây dựng hồ sơ", level: "foundation", tags: ["ho-so", "cv", "thu", "email"], summary: "Hướng dẫn chuẩn bị CV, motivation letter, cover letter và email liên hệ giáo sư." },
    { slug: "scientific-programming", href: "resources/scientific-programming.html", title: "Lập trình khoa học với Python", level: "foundation", tags: ["lap-trinh", "python", "du-lieu"], summary: "Chuỗi tài nguyên cho Python, notebook, mô phỏng số và xử lý dữ liệu khoa học." },
    { slug: "maths", href: "resources/maths.html", title: "Toán nền tảng", level: "foundation", tags: ["toan", "phan-tich", "dai-so"], summary: "Các môn toán cần thiết để theo học vật lý, thiên văn và kỹ thuật không gian." },
    { slug: "CM-SR", href: "resources/CM-SR.html", title: "Cơ học cổ điển và thuyết tương đối hẹp", level: "foundation", tags: ["vat-ly", "co-hoc"], summary: "Nhập môn động lực học, Lagrangian, Hamiltonian và nền tảng của thuyết tương đối hẹp." },
    { slug: "thermostat", href: "resources/thermostat.html", title: "Nhiệt động lực học và cơ học thống kê", level: "foundation", tags: ["vat-ly", "nhiet-dong"], summary: "Các chủ đề về entropy, hàm phân bố và mô tả vi mô của hệ nhiều hạt." },
    { slug: "electromagnetism", href: "resources/electromagnetism.html", title: "Điện từ học", level: "foundation", tags: ["vat-ly", "dien-tu"], summary: "Trường điện từ, phương trình Maxwell và ứng dụng trong khoa học không gian." },
    { slug: "optics", href: "resources/optics.html", title: "Quang học", level: "foundation", tags: ["vat-ly", "quang-hoc"], summary: "Quang học sóng, quang học lượng tử cơ bản và thiết bị quang trong quan sát thiên văn." },
    { slug: "electronics", href: "resources/electronics.html", title: "Điện tử", level: "foundation", tags: ["dien-tu", "ky-thuat"], summary: "Mạch điện, thiết bị bán dẫn và nền tảng phần cứng cho cảm biến và vệ tinh." },
    { slug: "satellite-technology", href: "resources/satellite-technology.html", title: "Công nghệ vệ tinh", level: "advanced", tags: ["ve-tinh", "ky-thuat"], summary: "Kiến thức hệ thống cho payload, bus vệ tinh, điều khiển và thiết kế sứ mệnh." },
    { slug: "remote-sensing", href: "resources/remote-sensing.html", title: "Viễn thám", level: "advanced", tags: ["vien-tham", "quan-sat-trai-dat", "sar"], summary: "Cơ sở vật lý bức xạ, xử lý ảnh quang học, siêu phổ, radar khẩu độ tổng hợp (SAR) và LiDAR." },
    { slug: "fluid-mechanics", href: "resources/fluid-mechanics.html", title: "Cơ học chất lưu", level: "foundation", tags: ["vat-ly", "dong-luc-hoc"], summary: "Dòng chảy, khí động học và cơ sở cho mô phỏng môi trường và phương tiện bay." },
    { slug: "earth-science", href: "resources/earth-science.html", title: "Khoa học Trái Đất", level: "advanced", tags: ["trai-dat", "vien-tham"], summary: "Địa chất, môi trường, hệ thống Trái Đất và các nguồn dữ liệu phục vụ viễn thám." },
    { slug: "QM", href: "resources/QM.html", title: "Cơ học lượng tử", level: "advanced", tags: ["vat-ly", "luong-tu"], summary: "Nguyên lý lượng tử, toán tử, trạng thái lượng tử và ứng dụng trong vật lý hiện đại." },
    { slug: "plasma-physics", href: "resources/plasma-physics.html", title: "Vật lý plasma", level: "advanced", tags: ["vat-ly", "plasma"], summary: "Môi trường plasma trong vật lý không gian, MHD và tương tác sóng-hạt." },
    { slug: "atomic-physics", href: "resources/atomic-physics.html", title: "Vật lý nguyên tử", level: "advanced", tags: ["vat-ly", "nguyen-tu"], summary: "Cấu trúc nguyên tử, phổ học và nền tảng cho quang phổ thiên văn." },
    { slug: "astro-cosmo", href: "resources/astro-cosmo.html", title: "Thiên văn học, vật lý thiên văn và vũ trụ học", level: "advanced", tags: ["thien-van", "vu-tru"], summary: "Tổng quan tài nguyên để học từ quan sát bầu trời đến cấu trúc và tiến hóa của vũ trụ." },
    { slug: "particle-physics", href: "resources/particle-physics.html", title: "Vật lý hạt", level: "advanced", tags: ["vat-ly", "hat"], summary: "Mô hình chuẩn, detector và mối liên hệ với vật lý thiên văn năng lượng cao." },
    { slug: "general-relativity", href: "resources/general-relativity.html", title: "Thuyết tương đối rộng", level: "advanced", tags: ["vat-ly", "hap-dan"], summary: "Không-thời gian cong, hình học vi phân và ứng dụng trong thiên văn, vũ trụ học." }
  ];

  const body = document.body;
  const locale = body.dataset.locale;
  const page = body.dataset.page || "";
  const root = body.dataset.root || "../";

  if (locale !== "vi") return;
  if (!(page === "resources.html" || page.startsWith("resources/"))) return;

  const resourceLayout = document.querySelector(".resource-layout");
  const sidebarTarget = document.getElementById("resource-sidebar");
  const overviewTarget = document.getElementById("resource-overview");
  if (!resourceLayout || !sidebarTarget) return;

  const currentSlug = page === "resources.html" ? null : page.split("/").pop().replace(".html", "");
  const state = { query: "", level: "all" };
  const compactNavigation = window.matchMedia("(max-width: 1199px), (hover: none) and (pointer: coarse)");

  function tagLabel(tag) {
    return tag.replaceAll("-", " ");
  }

  function filterResources() {
    return catalog.filter((item) => {
      const haystack = [item.title, item.summary, item.tags.join(" ")].join(" ").toLowerCase();
      const queryOk = !state.query || haystack.includes(state.query.toLowerCase());
      const levelOk = state.level === "all" || item.level === state.level;
      return queryOk && levelOk;
    });
  }

  function groupedResources(items) {
    return [
      { key: "foundation", items: items.filter((item) => item.level === "foundation") },
      { key: "advanced", items: items.filter((item) => item.level === "advanced") }
    ];
  }

  function renderSidebar() {
    const filtered = filterResources();
    const currentItem = catalog.find((item) => item.slug === currentSlug);
    const groupsHtml = groupedResources(filtered).map((group) => {
      if (!group.items.length) return "";
      const links = group.items.map((item) => {
        const activeClass = item.slug === currentSlug ? " is-active" : "";
        const currentAttr = item.slug === currentSlug ? ' aria-current="page"' : "";
        return `<a class="resource-link${activeClass}" href="${root}vi/${item.href}"${currentAttr}><span>${item.title}</span><span aria-hidden="true">›</span></a>`;
      }).join("");
      return `<div class="resource-list__group">${links}</div>`;
    }).join("");

    sidebarTarget.innerHTML = `
      <div class="resource-sidebar">
        <details class="resource-sidebar__disclosure"${compactNavigation.matches ? "" : " open"}>
          <summary class="resource-sidebar__heading">
            <h2>Study Resources</h2>
            <span class="resource-sidebar__mobile-label">
              <span class="resource-sidebar__prompt">Chọn chủ đề</span>
              <span class="resource-sidebar__current">${currentItem ? currentItem.title : "Tất cả tài nguyên"}</span>
            </span>
          </summary>
          <nav class="resource-list" aria-label="Study resources">
            ${groupsHtml || '<div class="resource-empty">Không có mục nào khớp bộ lọc hiện tại.</div>'}
          </nav>
        </details>
      </div>
    `;

    const disclosure = sidebarTarget.querySelector("details");
    const summary = disclosure.querySelector("summary");
    function syncSidebar() {
      disclosure.open = !compactNavigation.matches;
      summary.tabIndex = compactNavigation.matches ? 0 : -1;
    }
    summary.addEventListener("click", (event) => {
      if (!compactNavigation.matches) event.preventDefault();
    });
    disclosure.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && compactNavigation.matches && disclosure.open) {
        disclosure.open = false;
        summary.focus();
        event.preventDefault();
      }
    });
    compactNavigation.addEventListener("change", syncSidebar);
    syncSidebar();
  }

  function renderOverview() {
    if (!overviewTarget) return;
    const filtered = filterResources();
    const cards = filtered.map((item) => {
      return `<a class="resource-overview-link" href="${root}vi/${item.href}"><span>${item.title}</span><span>${item.summary}</span></a>`;
    }).join("");

    overviewTarget.innerHTML = `
      <section class="resource-summary">
        <p>Danh mục này được nhóm theo mức độ để người mới bắt đầu có thể đi từ các môn nền tảng trước, sau đó chuyển dần sang các chủ đề chuyên sâu.</p>
        <div class="resource-overview-list">${cards || '<div class="resource-empty">Không tìm thấy tài nguyên phù hợp.</div>'}</div>
      </section>
    `;
  }

  function enhanceDetailPage() {
    if (!currentSlug) return;
    const currentItem = catalog.find((item) => item.slug === currentSlug);
    if (!currentItem) return;
    const title = document.querySelector(".hero-banner h1");
    if (title) title.textContent = currentItem.title;
    const breadcrumbCurrent = document.querySelector("[data-resource-current]");
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = currentItem.title;
    const detailMeta = document.getElementById("resource-detail-meta");
    if (detailMeta) {
      detailMeta.innerHTML = currentItem.tags.map((tag) => `<span class="resource-pill">${tagLabel(tag)}</span>`).join("");
    }
  }

  renderSidebar();
  if (page === "resources.html" && overviewTarget) renderOverview();
  enhanceDetailPage();
})();
