# 📝 Changelog

All notable changes to the `ai-claude-pm` project will be documented in this file.

---

## [v0.2.0] — 2026-05-26

This release restructures the project from a monolithic single-file application into a modular, production-ready open-source repository under the branding of Atiq Israk, complete with automated workflows, SEO/GEO metadata, and support widgets.

### 🛠️ Refactoring & Code Separation
- Separated the single monolithic HTML file (`pm_skills_cheatsheet.html`) into distinct, manageable files:
  - `index.html` (DOM layout & structure)
  - `style.css` (CSS variables, themes, animations, & layouts)
  - `script.js` (prompt databases, search logic, theme toggles, & event controllers)
- Deleted the obsolete monolithic file to clean up the workspace.

### 🎨 Rebranding & Credits
- Completely removed `pmprompt` naming from all primary UI elements, document titles, and logo tags.
- Re-styled headers and banners to feature the new **ai-claude-pm** branding.
- Added explicit **Credits & Acknowledgments** in the `README.md` and the app UI footer attributing the underlying PM skills dataset to the original open-source `pmprompt/claude-plugin-product-management` repository.

### 🌐 Portfolio & Sponsorship Integration
- Integrated links to the creator's portfolio (`https://atiqisrak.vercel.app/`) into the app header avatar and the sidebar profile footer.
- Added a Vercel Portfolio badge near the top of the README.
- Added **Buy Me A Coffee** support widgets:
  - An inline script button rendered in the "About" box footer.
  - A floating widget badge anchored to the bottom-right corner of the viewport.
  - Configured `.github/FUNDING.yml` to support the "Sponsor" button on GitHub.

### 🚀 Generative Engine Optimization (GEO) & SEO
- Added a structured **JSON-LD Schema block** (`WebApplication`) in the HTML head to optimize indexing and extraction by AI search engines (like Claude, Gemini, ChatGPT, and Perplexity) globally.
- Integrated standard HTML SEO meta tags (description, keywords, author, and canonical references), Open Graph tags, and Twitter Cards to maximize social sharing previews.
- Removed local geographical metadata to keep target search positioning global.

### 📱 Spacing & Mobile Responsiveness
- Redesigned card layouts (`.skill-card` / `.cmd-card`) to resolve crowding:
  - Removed redundant visual code footer bars (`sc-bottom` / `cmd-footer`) to save height and visual noise.
  - Refactored `.sc-when` (use cases) to use a clean left vertical accent border with inline text instead of bulky gradients and borders.
  - Configured flex properties on cards so category tag lists align perfectly at the bottom across grid cards.
- Fixed mobile navigation menu bugs on screen sizes under `700px`:
  - Added a modern slide-out drawer animation for the sidebar.
  - Implemented a blurred screen backdrop overlay (`.sidebar-overlay`) to allow tap-to-close behavior.
  - Configured category link clicks to automatically collapse the sidebar menu on mobile after navigation.

### ⚙️ Professional GitHub Setup
- Created Git community documents: `LICENSE` (MIT) and `CODE_OF_CONDUCT.md` (Contributor Covenant v2.1).
- Created a `SECURITY.md` vulnerability disclosure policy.
- Added structured GitHub issue templates for bug reports (`bug_report.md`) and feature recommendations (`feature_request.md`).
- Added a pull request template (`PULL_REQUEST_TEMPLATE.md`) to establish quality standards for code review.
- Configured `.github/workflows/lint.yml` to run automated JavaScript syntax validation checks on all incoming pull requests targeting the `main` branch.
