# Security and Privacy

The Phase 1 website has no backend, credentials, database or client-side API keys. Admission details are used only to prepare an external WhatsApp or email draft and are not stored.

The Students' Corner stores only non-sensitive study entries and preferences in Local Storage. It provides a reset control.

Before production:

- Replace example canonical and sitemap domains.
- Obtain approval for legal/privacy text.
- Add approved analytics only if the institution authorizes it.
- Review all photographs and testimonials for permissions.
- Use HTTPS on the deployed domain.
- Audit external dependencies and CSP if a CSP is later introduced.
