import { loadJson } from "../services/data-service.js";
import { escapeHtml, whatsappUrl } from "../core/utils.js";
export async function initCourseDetails() {
  const host = document.querySelector("#course-detail");
  if (!host) return;
  const slug = new URLSearchParams(location.search).get("id");
  const courses = await loadJson("data/courses.json");
  const course = courses.find(item => item.slug === slug);
  if (!course) { host.innerHTML = '<div class="empty-state">This programme could not be found. <a href="courses.html">View all programmes</a>.</div>'; return; }
  host.innerHTML = `<div class="content-grid"><article class="card content-card"><span class="badge">${escapeHtml(course.category)}</span><h2>${escapeHtml(course.title)}</h2><p>${escapeHtml(course.description)}</p><h3>Learning objectives</h3><ul>${course.objectives.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul><h3>Teaching method</h3><p>${escapeHtml(course.method)}</p></article><aside class="card side-card"><h3>Programme information</h3><p><strong>Level:</strong> ${escapeHtml(course.level)}</p><p><strong>Grade:</strong> ${escapeHtml(course.grade)}</p><p><strong>Medium:</strong> ${escapeHtml(course.medium)}</p><p><strong>Schedule:</strong> ${escapeHtml(course.schedule)}</p><p><strong>Fee:</strong> ${course.fee ? escapeHtml(course.fee) : "To be confirmed"}</p><a class="btn btn-primary" href="${whatsappUrl(`Hello ESL Academy, I would like to inquire about ${course.title}.`)}" target="_blank" rel="noopener">Inquire on WhatsApp</a></aside></div>`;
}
