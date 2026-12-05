# Testing Record

## Static validation completed

- 11 JSON/locale files parsed successfully.
- 22 HTML pages returned HTTP 200 through a local static HTTP server.
- JavaScript syntax checks completed for the application, course modules and student tools.
- `data/courses.json`, `data/faq.json`, `data/resources.json` and locale files were served successfully.

Automated browser automation was not available during this build, so the following items require manual replay in a real browser.

## Verify

- Every navigation link
- English/Sinhala language switching and persistence
- Course search and filtering
- Course detail rendering
- Multi-step admission validation and external draft links
- Student tools and Local Storage reset
- Search and FAQ interactions
- Mobile navigation at 360, 390, 576, 768, 1024, 1440 and 1920px
- Keyboard focus and screen-reader structure
- Console errors and network failures
- GitHub Pages relative path behaviour
