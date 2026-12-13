document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("project-grid");
  const count = document.getElementById("project-count");
  const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  if (count) count.textContent = `${String(projects.length).padStart(2, "0")} PROJECT${projects.length === 1 ? "" : "S"}`;
  if (!grid) return;
  if (!projects.length) {
    grid.innerHTML = '<div class="empty-state">Пока проектов нет. Добавь первый в файле <code>projects.js</code>.</div>';
    return;
  }
  grid.innerHTML = projects.map((p, i) => {
    const cover = p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy">` : `<div class="cover-placeholder"><span class="placeholder-symbol">${esc((p.title || "P").slice(0,1).toUpperCase())}</span><span class="placeholder-caption">PROJECT PREVIEW</span></div>`;
    return `<a class="project-card" href="project.html?id=${encodeURIComponent(p.id)}" style="--card-delay:${i * 80}ms">
      <div class="project-cover">${cover}<span class="cover-index">${String(i+1).padStart(2,"0")}</span><span class="cover-open">↗</span></div>
      <div class="project-card-info"><div class="project-card-meta"><span>${esc(p.category || "PROJECT")}</span><span>${esc(p.year || "")}</span></div><h3>${esc(p.title)}</h3><p>${esc(p.description || "")}</p><div class="tag-row">${(p.technologies || []).slice(0,4).map(t=>`<span>${esc(t)}</span>`).join("")}</div></div>
    </a>`;
  }).join("");
  document.getElementById("year").textContent = new Date().getFullYear();
});
function esc(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }