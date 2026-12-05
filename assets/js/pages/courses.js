import { loadJson } from "../services/data-service.js";
import { escapeHtml, whatsappUrl } from "../core/utils.js";

export async function initCourses() {
  const grid = document.querySelector("#course-grid");
  if (!grid) return;
  const courses = await loadJson("data/courses.json");
  const search = document.querySelector("#course-search");
  const category = document.querySelector("#course-category");
  const sort = document.querySelector("#course-sort");
  const categories = [...new Set(courses.map(course => course.category))];
  category.innerHTML += categories.map(item => `<option value="${escapeHtml(item)}">${escapeHtml(item)}</option>`).join("");
  function render() {
    let filtered = courses.filter(course => {
      const term = search.value.trim().toLower();
      return (!term || `${course.title} ${course.titleSi} ${course.subject} ${course.category}`.toLowerCase().includes(term))
        && (!category.value || course.category === category.value);
    });
    if (sort.value === "title") filtered.sort((a,b) => a.title.localeCompare(b.title));
    grid.innerHTML = filtered.length ? filtered.map(course => `<article class="card course-card reveal">
      <div class="course-cover" aria-hidden="true"><i class="bi bi-mortarboard"></i></div>
      <div class="course-card-body"><span class="badge">${escapeHtml(course.category)}</span><h3>${escapeHtml(course.title)}</h3><p>${escapeHtml(course.description)}</p>
      <div class="d-flex flex-wrap gap-2 mt-3"><a class="btn btn-primary btn-small" href="${whatsappUrl(`Hello ESL Academy, I would like to inquire about ${course.title}.`)}" target="_blank" rel="noopener">Inquire</a><a class="btn btn-secondary btn-small" href="course-details.html?id=${encodeURIComponent(course.slug)}">Details</a></div></div>
    </article>`).join("") : `<div class="empty-state" style="grid-column:1/-1">No programmes match your search. Please adjust the filters or contact ESL Academy.</div>`;
  }
  [search, category, sort].forEach(control => control.addEventListener(control.tagName === "INPUT" ? "input" : "change", render));
  render();
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
}
