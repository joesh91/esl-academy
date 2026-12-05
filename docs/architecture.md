# Architecture

The site is a modular static frontend. HTML pages provide semantic document structure. CSS is separated into variables, base, component, layout, animation and responsive layers. JavaScript ES modules provide the shared application shell, data loading and page-specific behaviour.

Data is stored in JSON under `data/`; translations are stored in `locales/`. `assets/js/config.js` is the central institutional configuration source.

Shared header and footer markup is rendered from JavaScript. Critical contact links also remain available on public page HTML where appropriate. Optional component failures do not remove static page content.
