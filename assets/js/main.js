/* ==========================================================================
   Site runtime: shared nav/footer, home grid, project page header.
   Pages set <body data-root=""> (home) or <body data-root="../"> (projects/)
   so relative paths resolve from either level.
   ========================================================================== */

(function () {
  const body = document.body;
  const ROOT = body.dataset.root || "";
  const PROJECTS = window.PROJECTS || [];
  const GITHUB = "https://github.com/verethragna111";

  const STATUS = {
    online: { label: "ONLINE", cls: "st-online" },
    dev: { label: "IN DEV", cls: "st-dev" },
    planned: { label: "PLANNED", cls: "st-planned" },
  };

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  const pad = (n) => String(n).padStart(2, "0");
  const statusBadge = (s) => {
    const st = STATUS[s] || STATUS.planned;
    return `<span class="status ${st.cls}"><i></i>${st.label}</span>`;
  };

  /* ---------- Shared header ---------- */
  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <a class="brand" href="${ROOT}index.html" aria-label="Home">
        <span class="brand-mark">V</span><span class="brand-text">VERETHRAGNA<b>111</b></span>
      </a>
      <nav class="site-nav" aria-label="Main">
        <a href="${ROOT}index.html#about"><span>01</span>about</a>
        <a href="${ROOT}index.html#projects"><span>02</span>projects</a>
        <a href="${ROOT}index.html#contact"><span>03</span>contact</a>
      </nav>`;
  }

  /* ---------- Shared footer ---------- */
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <span>&copy; ${new Date().getFullYear()} VERETHRAGNA111</span>
      <span class="footer-sys">SYS.STATUS <b>NOMINAL</b> // ${PROJECTS.length} PROJECT${PROJECTS.length === 1 ? "" : "S"} INDEXED</span>
      <a href="${GITHUB}" target="_blank" rel="noopener">github ↗</a>`;
  }

  /* ---------- Home: project grid + filters ---------- */
  const grid = document.getElementById("project-grid");
  if (grid) {
    const filterBar = document.getElementById("project-filters");
    const counter = document.getElementById("project-count");

    const card = (p, i) => {
      const hasPage = !!p.page;
      const tag = hasPage ? "a" : "div";
      const href = hasPage ? ` href="${ROOT}${esc(p.page)}"` : "";
      const cover = p.cover
        ? `<img src="${ROOT}${esc(p.cover)}" alt="" loading="lazy">`
        : `<div class="cover-empty">${esc(p.codename || "NO SIGNAL")}</div>`;
      return `
        <${tag} class="card${hasPage ? "" : " card-locked"}"${href} data-status="${esc(p.status)}">
          <div class="card-top">
            <span class="card-idx">${pad(i + 1)}</span>
            <span class="card-code">${esc(p.codename || "")}</span>
            ${statusBadge(p.status)}
          </div>
          <div class="card-cover">${cover}</div>
          <div class="card-body">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <ul class="tags">${(p.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          </div>
          <div class="card-foot">
            <span>${esc(p.year || "")}</span>
            <span class="card-cta">${hasPage ? "ACCESS FILE →" : "ENCRYPTED"}</span>
          </div>
        </${tag}>`;
    };

    const slot = `
      <div class="card card-slot" aria-hidden="true">
        <div class="slot-inner">
          <span class="slot-plus">+</span>
          <span>NEXT PROJECT</span>
          <small>compiling<span class="dots"></span></small>
        </div>
      </div>`;

    const render = (filter) => {
      const list = PROJECTS.map((p, i) => [p, i]).filter(
        ([p]) => filter === "all" || p.status === filter
      );
      grid.innerHTML =
        list.map(([p, i]) => card(p, i)).join("") + (filter === "all" ? slot : "");
      if (!list.length) {
        grid.innerHTML = `<p class="empty">&gt; no records match this filter_</p>`;
      }
      if (counter) counter.textContent = `${pad(list.length)} / ${pad(PROJECTS.length)}`;
    };

    if (filterBar) {
      const present = new Set(PROJECTS.map((p) => p.status));
      const opts = [["all", "ALL"]].concat(
        Object.entries(STATUS)
          .filter(([k]) => present.has(k))
          .map(([k, v]) => [k, v.label])
      );
      filterBar.innerHTML = opts
        .map(
          ([k, l], i) =>
            `<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${l}</button>`
        )
        .join("");
      filterBar.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        filterBar
          .querySelectorAll("button")
          .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        render(b.dataset.filter);
      });
    }
    render("all");
  }

  /* ---------- Project page: hero + prev/next ---------- */
  const id = body.dataset.project;
  if (id) {
    const idx = PROJECTS.findIndex((p) => p.id === id);
    const p = PROJECTS[idx];
    const hero = document.getElementById("project-hero");

    if (p && hero) {
      document.title = `${p.title} | Verethragna111`;
      hero.innerHTML = `
        <div class="crumbs"><a href="${ROOT}index.html#projects">~/projects</a> / <span>${esc(p.id)}</span></div>
        <div class="hero-meta">
          <span class="card-idx">${pad(idx + 1)}</span>
          <span class="card-code">${esc(p.codename || "")}</span>
          ${statusBadge(p.status)}
        </div>
        <h1 class="glitch" data-text="${esc(p.title)}">${esc(p.title)}</h1>
        <p class="lead">${esc(p.summary)}</p>
        <dl class="spec">
          <div><dt>YEAR</dt><dd>${esc(p.year || "—")}</dd></div>
          <div><dt>STACK</dt><dd><ul class="tags">${(p.tags || [])
            .map((t) => `<li>${esc(t)}</li>`)
            .join("")}</ul></dd></div>
        </dl>
        <div class="actions">
          ${p.repo ? `<a class="btn" href="${esc(p.repo)}" target="_blank" rel="noopener">SOURCE CODE ↗</a>` : ""}
          ${p.demo ? `<a class="btn btn-alt" href="${esc(p.demo)}" target="_blank" rel="noopener">LIVE DEMO ↗</a>` : ""}
          <a class="btn btn-ghost" href="${ROOT}index.html#projects">← ALL PROJECTS</a>
        </div>`;
    }

    const nav = document.getElementById("project-nav");
    if (nav && idx !== -1) {
      const linkable = (j) => PROJECTS[j] && PROJECTS[j].page ? PROJECTS[j] : null;
      const prev = linkable(idx - 1);
      const next = linkable(idx + 1);
      const item = (q, dir) =>
        q
          ? `<a class="pn pn-${dir}" href="${ROOT}${esc(q.page)}"><small>${dir === "prev" ? "← PREV" : "NEXT →"}</small><span>${esc(q.title)}</span></a>`
          : `<span class="pn pn-${dir} pn-empty"><small>${dir === "prev" ? "← PREV" : "NEXT →"}</small><span>end of index</span></span>`;
      nav.innerHTML = item(prev, "prev") + item(next, "next");
    }
  }

  /* ---------- Image lightbox (project pages) ---------- */
  document.querySelectorAll(".figure img").forEach((img) => {
    img.addEventListener("click", () => {
      const box = document.createElement("div");
      box.className = "lightbox";
      box.innerHTML = `<img src="${img.src}" alt="${esc(img.alt)}">`;
      box.addEventListener("click", () => box.remove());
      document.addEventListener("keydown", function k(e) {
        if (e.key === "Escape") { box.remove(); document.removeEventListener("keydown", k); }
      });
      document.body.appendChild(box);
    });
  });
})();
