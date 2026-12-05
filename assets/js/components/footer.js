import { config } from "../config.js";
export function footerMarkup() {
  return `<footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div><div class="brand" style="color:white"><span class="brand-mark">ESL</span><span>${config.academyName}</span></div><p>${config.tagline}</p><p data-i18n="footer.purpose">Student-centered education and academic guidance.</p></div>
        <div><h3 data-i18n="footer.academy">Academy</h3><a href="about.html" data-i18n="nav.about">About</a><a href="approach.html" data-i18n="nav.approach">Approach</a><a href="courses.html" data-i18n="nav.programmes">Programmes</a><a href="teachers.html">Teaching Panel</a></div>
        <div><h3 data-i18n="footer.community">Community</h3><a href="parents.html" data-i18n="nav.parents">Parents</a><a href="students.html" data-i18n="nav.students">Students</a><a href="events.html">Events</a><a href="resources.html">Resources</a></div>
        <div><h3 data-i18n="footer.contact">Contact</h3><a href="tel:${config.phone}">${config.phoneDisplay}</a><a href="mailto:${config.email}">${config.email}</a><a href="${config.facebook}" target="_blank" rel="noopener">Facebook</a></div>
      </div>
      <div class="footer-bottom"><span>&copy; <span id="year"></span> ${config.academyName}</span><div><a href="privacy.html" style="display:inline;margin-right:16px">Privacy</a><a href="terms.html" style="display:inline">Terms</a></div></div>
    </div>
  </footer><a class="back-top" href="#top" aria-label="Back to top"><i class="bi bi-arrow-up"></i></a><div class="scroll-progress" aria-hidden="true"></div>`;
}
