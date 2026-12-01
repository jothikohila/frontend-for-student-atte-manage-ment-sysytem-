function initDashboardNavigation() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  const backdrop = document.getElementById("nav-backdrop");
  const brand = document.querySelector(".nav-brand");
  const content = document.querySelector(".page-content");
  const sections = Array.from(content.children).filter((child) => child.tagName === "SECTION");
  const links = Array.from(nav.querySelectorAll(".nav-link[href^='#']"))
    .filter((link) => !link.classList.contains("hidden"));

  const closeMenu = () => {
    nav.classList.remove("open");
    backdrop.classList.remove("visible");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  };

  const showPage = () => {
    const requestedId = window.location.hash.slice(1);
    const link = links.find((item) => item.getAttribute("href") === `#${requestedId}`);
    const pageId = link ? requestedId : "overview";
    if (!link && window.location.hash) {
      window.history.replaceState(null, "", "#overview");
    } else if (!window.location.hash) {
      window.history.replaceState(null, "", "#overview");
    }

    const visibleIds = new Set([pageId]);
    if (pageId === "overview") {
      if (document.getElementById("overview-stats")) visibleIds.add("overview-stats");
      else if (document.getElementById("attendance")) visibleIds.add("attendance");
    }
    if (pageId === "notifications" && document.getElementById("recent-records")) {
      visibleIds.add("recent-records");
    }
    sections.forEach((section) => {
      section.classList.toggle("page-hidden", !visibleIds.has(section.id));
    });
    links.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === `#${pageId}`);
      if (item.getAttribute("href") === `#${pageId}`) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
    content.dataset.currentPage = pageId;
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    backdrop.classList.toggle("visible", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  backdrop.addEventListener("click", closeMenu);
  brand.addEventListener("click", closeMenu);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest(".nav-link[href^='#']")) closeMenu();
  });
  window.addEventListener("hashchange", showPage);
  window.addEventListener("popstate", showPage);
  showPage();
}

function renderAttendanceDonut(containerId, segments, centerLabel) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const colors = ["#4c9f83", "#dc6878", "#e6ad4f", "#7d8fca"];
  const total = segments.reduce((sum, segment) => sum + Number(segment.value || 0), 0);
  let position = 0;
  const gradient = segments.map((segment, index) => {
    const start = position;
    position += total ? Number(segment.value || 0) / total * 100 : 0;
    return `${colors[index]} ${start}% ${position}%`;
  }).join(", ");

  const chart = document.createElement("div");
  chart.className = "donut-chart";
  chart.setAttribute("role", "img");
  chart.setAttribute("aria-label", `${centerLabel}: ${segments.map((item) => `${item.label} ${item.value}`).join(", ")}`);
  chart.style.background = total ? `conic-gradient(${gradient})` : "#edf0f5";
  const center = document.createElement("span");
  center.append(document.createTextNode(total ? `${Math.round(Number(centerLabel) || 0)}%` : "0%"));
  const caption = document.createElement("small");
  caption.textContent = "attendance";
  center.append(caption);
  chart.append(center);

  const legend = document.createElement("ul");
  legend.className = "chart-legend";
  segments.forEach((segment, index) => {
    const item = document.createElement("li");
    const swatch = document.createElement("span");
    swatch.className = `chart-swatch ${["present", "absent", "half-day", "incomplete"][index]}`;
    const label = document.createElement("span");
    label.textContent = segment.label;
    const value = document.createElement("b");
    value.textContent = String(segment.value);
    item.append(swatch, label, value);
    legend.append(item);
  });
  container.replaceChildren(chart, legend);
}

function renderMonthlyAttendance(containerId, months) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const bars = document.createElement("div");
  bars.className = "monthly-bars";
  bars.setAttribute("role", "img");
  bars.setAttribute("aria-label", "Monthly attendance percentage for the last six months");
  months.forEach((month) => {
    const column = document.createElement("div");
    column.className = "month-column";
    const value = document.createElement("span");
    value.className = "month-value";
    value.textContent = `${month.percentage}%`;
    const track = document.createElement("div");
    track.className = "month-bar-track";
    const bar = document.createElement("div");
    bar.className = "month-bar";
    bar.style.height = `${Math.max(3, Math.min(100, Number(month.percentage) || 0))}%`;
    bar.title = `${month.month}: ${month.percentage}% attendance`;
    track.append(bar);
    const label = document.createElement("span");
    label.className = "month-label";
    label.textContent = month.month;
    column.append(value, track, label);
    bars.append(column);
  });
  container.replaceChildren(bars);
}

if (window.lucide) window.lucide.createIcons();
