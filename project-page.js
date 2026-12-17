
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("project-detail");
  const id = new URLSearchParams(location.search).get("id");
  const project = (window.PROJECTS || []).find(p => p.id === id);

  document.getElementById("year").textContent = new Date().getFullYear();

  if (!project) {
    root.innerHTML = `
      <a class="back-link" href="index.html#projects">← Все проекты</a>
      <div class="empty-state detail-empty">
        <h1>Проект не найден</h1>
        <p>Возможно, ссылка устарела или проект был удалён.</p>
      </div>`;
    return;
  }

  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[c]);

  // Формируем абсолютный URL относительно корня сайта
  const imageURL = path => {
    if (!path) return "";
    if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) {
      return path;
    }

    const cleanPath = path.replace(/^\/+/, "");
    const base = new URL(".", location.href);

    return new URL(cleanPath, base).href;
  };

  const cover = project.cover
    ? `<img class="detail-cover-image"
         src="${esc(imageURL(project.cover))}"
         alt="${esc(project.title)}">`
    : `<div class="detail-cover-placeholder">
         <span>${esc(project.title.slice(0, 1).toUpperCase())}</span>
       </div>`;

  const gallery = (project.screenshots || [])
    .map((src, i) => `
      <figure class="gallery-item">
        <img
          src="${esc(imageURL(src))}"
          alt="Скриншот ${i + 1} проекта ${esc(project.title)}"
          loading="lazy"
          onerror="this.style.display='none'; this.parentElement.classList.add('image-error')">
        <figcaption>SCREENSHOT / ${String(i + 1).padStart(2, "0")}</figcaption>
      </figure>
    `).join("");

  const video = project.video
    ? `<video class="project-video" controls preload="metadata"
         src="${esc(project.video)}"></video>`
    : "";

  root.innerHTML = `
    <a class="back-link" href="index.html#projects">← Все проекты</a>

    <div class="detail-heading">
      <div class="section-kicker">
        ${esc(project.category || "PROJECT")} / ${esc(project.year || "")}
      </div>
      <h1>${esc(project.title)}</h1>
      <p>${esc(project.description || "")}</p>
      <div class="detail-actions">
        <a class="button button-primary"
           href="${esc(project.github || "https://github.com/RayB263773")}"
           target="_blank" rel="noreferrer">Открыть на GitHub ↗</a>
        <a class="button button-ghost" href="index.html#projects">Другие проекты</a>
      </div>
    </div>

    <div class="detail-cover">${cover}</div>

    <div class="detail-content-grid">
      <section>
        <div class="section-kicker">ABOUT THE PROJECT</div>
        <h2>О проекте<span class="gradient-text">.</span></h2>
        <p class="overview-text">
          ${esc(project.overview || project.description || "")}
        </p>
      </section>

      <aside class="detail-sidebar">
        <div class="section-kicker">STACK</div>
        <div class="detail-tags">
          ${(project.technologies || []).map(t => `<span>${esc(t)}</span>`).join("")}
        </div>
        <div class="sidebar-divider"></div>
        <div class="section-kicker">SOURCE CODE</div>
        <a class="source-link"
           href="${esc(project.github || "https://github.com/RayB263773")}"
           target="_blank" rel="noreferrer">
          GitHub repository <span>↗</span>
        </a>
      </aside>
    </div>

    ${video ? `
      <section class="detail-media">
        <div class="section-kicker">VIDEO / DEMO</div>
        <h2>В действии<span class="gradient-text">.</span></h2>
        ${video}
      </section>` : ""}

    ${gallery ? `
      <section class="detail-media">
        <div class="section-kicker">VISUALS / GALLERY</div>
        <h2>Скриншоты<span class="gradient-text">.</span></h2>
        <div class="gallery-grid">${gallery}</div>
      </section>` : ""}
  `;

  document.title = `${project.title} — owwicd`;

  // Проверяем загрузку обложки
  const coverImg = root.querySelector(".detail-cover-image");

  if (coverImg) {
    coverImg.addEventListener("error", () => {
      console.error("Не удалось загрузить обложку:", coverImg.src);
    });
  }
});
