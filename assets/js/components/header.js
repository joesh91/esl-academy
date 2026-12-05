import { config } from "../config.js";
import { whatsappUrl } from "../core/utils.js";
export function headerMarkup(active = "") {
  const nav = [
    ["index.html","nav.home"],["about.html","nav.about"],["courses.html","nav.programmes"],
    ["approach.html","nav.approach"],["students.html","nav.students"],["parents.html","nav.parents"],
    ["admissions.html","nav.admissions"],["contact.html","nav.contact"]
  ];
  return `<header class="header" id="top">
    <div class="container nav-wrap">
      <a class="brand" href="index.html" aria-label="${config.academyName} home">
        <span class="brand-mark">ESL</span><span class="brand-name">${config.academyName}</span>
      </a>
      <nav class="nav-links" id="main-nav" aria-label="Primary navigation">
        ${nav.map(([href,key]) => `<a href="${href}" class="${active === href ? "active" : ""}" data-i18n="${key}">${key.replace("nav.","")}</a>`).join("")}
      </nav>
      <div class="nav-actions">
        <div class="lang-switch" aria-label="Language">
          <button type="button" data-lang="en" aria-label="English">EN</button>
          <button type="button" data-lang="si" aria-label="සිංහල">සිං</button>
        </div>
        <a class="btn btn-primary btn-small" href="${whatsappUrl("Hello ESL Academy, I would like to know more about admissions.")}" target="_blank" rel="noopener" data-i18n="nav.inquire">Inquire</a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu"><i class="bi bi-list"></i></button>
      </div>
    </div>
  </header>`;
}
