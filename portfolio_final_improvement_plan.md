# Portfolio Website — Final Improvement Plan

**Subject:** Mohaiminul Hassan Sharukh — Backend & Full-Stack Developer
**Review basis:** The portfolio homepage, TurfBD project overview, TurfBD technical notes index, and an individual technical note/article page shown in the supplied screenshots.

---

## 1. Executive assessment

The portfolio already has a coherent visual identity: warm off-white backgrounds, dark green typography, restrained borders, compact tags, and a minimal editorial feel. Keep that direction. It is more credible for a backend-focused engineer than a heavily animated, neon-colored developer template.

The strongest differentiator is not the visual design alone. It is the combination of:

- A substantial backend project (TurfBD).
- Specific engineering work: distributed rate limiting, transactional outbox, reliable background jobs, caching, RBAC, JWT revocation, observability, and SQL verification.
- Technical notes that explain implementation choices and trade-offs.
- A consistent stack spanning Rust, PostgreSQL, Redis, RabbitMQ, Docker, and supporting tools.

The main improvement should be to make this evidence easier to discover, understand, and verify. The site should lead visitors from **who you are → what you built → how it works → what you learned → how to contact you**.

### Overall priorities

1. Make the project pages more visual and easier to scan.
2. Turn technical notes into a first-class strength of the portfolio.
3. Improve article readability, code presentation, and navigation.
4. Fix or verify sticky navigation/footer overlap on long pages.
5. Improve responsive behavior, accessibility, SEO, and performance.
6. Keep the existing visual identity while refining spacing and hierarchy.

---

## 2. What is already working

### Visual identity

- The off-white and muted green palette is consistent across the homepage and project pages.
- Typography is restrained and professional.
- Borders, cards, and tags are used without excessive decoration.
- The layout feels appropriate for an engineer rather than a generic creative portfolio.

### Project presentation

- TurfBD has a clear name and descriptive title.
- The project overview explains the Rust backend and its supporting technologies.
- The highlights identify real engineering work rather than only listing CRUD features.
- The technology stack is visible.
- The Notes tab connects the project to deeper technical writing.

### Technical notes

The notes index is one of the strongest parts of the site. It shows that the project involved more than a list of technologies. The topics include:

- In-process PDF and email generation.
- Transactional outbox and reliable background jobs.
- Local production-like infrastructure with Docker and CI/CD.
- Edge security and DDoS mitigation.
- Multi-level caching and stampede protection.
- Distributed token-bucket rate limiting.
- Structured logging, tracing, and metrics.
- Router-level RBAC.
- JWT revocation and session invalidation.
- PostgreSQL Row Level Security trade-offs.
- Compile-time SQL verification in Rust.

Keep this material. Improve its presentation rather than hiding it.

---

## 3. Homepage improvements

### 3.1 Hero section

**Current issue:** The hero is clean, but the decorative layered illustration does not demonstrate the actual engineering work. The introduction and supporting text could communicate the backend focus more directly.

**Recommended changes:**

- Keep the name as the main heading.
- Use a clear, outcome-oriented statement.
- Keep Rust, distributed systems, PostgreSQL, and React visible as supporting context.
- Replace the generic illustration with a real project screenshot, a simplified architecture visual, or a carefully designed project preview.
- Keep the primary action as “View Projects”.
- Retain “Download CV”, GitHub, and LinkedIn as secondary actions.
- Make sure the hero does not become too tall on mobile.

**Suggested headline:**

> I build reliable backend systems and full-stack products for real-world problems.

**Suggested supporting copy:**

> Focused on Rust, distributed systems, PostgreSQL, and practical developer tools — with React when the product needs a frontend.

Avoid claiming production experience, scale, or performance figures unless they are demonstrably true.

### 3.2 About section

**Current issue:** The biography is useful but visually compact. The portrait, paragraph, and small badges compete for limited space.

**Recommended changes:**

- Keep the personal photo, but use a consistent crop and enough size to be recognizable.
- Split the biography into two short paragraphs.
- Explain what kinds of engineering problems interest you.
- Keep education and availability details as compact metadata.
- Add a link to the CV and, if relevant, the education or experience section.

Do not add generic claims such as “passionate developer” unless they are followed by concrete evidence.

### 3.3 Homepage project cards

**Current issue:** The cards contain useful technical details, but the small text and percentage bars make them dense. The cards do not immediately show what the products look like.

**Recommended changes:**

- Use a real screenshot for each project where one exists.
- Put the project name and one-line purpose first.
- Show three or four high-value engineering highlights, not every implementation detail.
- Use technology tags without proficiency percentages.
- Add “Case Study”, “GitHub”, and “Live Demo” links only when those destinations exist.
- Make TurfBD the featured project and give it more visual space than the other projects.
- Keep the other projects in a consistent grid.

**Important:** Remove skill/proficiency percentage bars unless they represent a clearly defined, meaningful measurement. A language-share chart from a repository is not the same as a measure of engineering proficiency. If repository language composition is useful, label it accurately as “Repository language composition”.

### 3.4 Skills section

Keep the categorized layout, but improve its hierarchy and readability.

Suggested categories:

| Category | Technologies |
|---|---|
| Languages | Rust, Python, TypeScript, JavaScript, C# |
| Backend | Axum, FastAPI, Node.js |
| Frontend | React |
| Databases & Caching | PostgreSQL, Redis |
| Messaging | RabbitMQ |
| DevOps & Infrastructure | Docker, Nginx, GitHub Actions, CI/CD |
| Observability | OpenTelemetry, Prometheus, k6 |
| AI & Platforms | Gemini API, Chrome MV3, Unity |

Only list technologies you can comfortably discuss and demonstrate. Do not imply professional or production usage if the experience was from personal projects or coursework.

### 3.5 Contact section

- Keep the email address prominent.
- Make the email address a working `mailto:` link.
- Keep GitHub and LinkedIn links visible.
- Use one clear call to action, such as “Get in touch”.
- Check that “Copy email” provides feedback after copying.
- Check that “Open in Gmail” opens a correctly addressed compose window.
- Keep the footer simple.

---

## 4. TurfBD project page improvements

The project detail page is a key destination. It should explain the product and the engineering decisions behind it without making visitors read a long article immediately.

### 4.1 Improve the project header

The current page shows the title, a short description, a GitHub link, and tabs. This is a good foundation.

Recommended header structure:

1. Breadcrumb: All Projects → TurfBD.
2. Project title.
3. Short description explaining the product.
4. Project status, if useful and accurate.
5. Primary links: GitHub, Live Demo, and Case Study/Architecture.
6. A real screenshot or product preview.
7. A compact technology summary.

Suggested description:

> A multi-tenant sports turf booking platform with a Rust backend, PostgreSQL persistence, Redis-backed rate limiting, and reliable background job processing.

Use a product screenshot if the application has a usable interface. If it is primarily a backend project, use a clear system architecture diagram instead of a fabricated dashboard image.

### 4.2 Add a project-at-a-glance section

Use a compact information block:

- **Project type:** Multi-tenant sports booking platform.
- **Backend:** Rust with Axum.
- **Data:** PostgreSQL and Redis.
- **Background processing:** RabbitMQ, if this is the actual deployed/implemented design.
- **Infrastructure:** Docker and CI/CD.
- **Repository:** Link to the source code.
- **Demo:** Link only if a working demo is available.

Do not list RabbitMQ or any other component as part of the live architecture unless the project actually uses it. The screenshots mention RabbitMQ for background work, so make the implementation and current status clear.

### 4.3 Strengthen the Overview tab

The overview should answer these questions quickly:

- What does TurfBD do?
- Who is it for?
- What problem does it solve?
- What are the main system components?
- What were the hardest engineering problems?
- Where can someone inspect the implementation?

Suggested sections:

1. **Overview** — short product explanation.
2. **Architecture** — diagram and explanation of the major components.
3. **Engineering Highlights** — rate limiting, outbox, idempotency, background jobs, and other implemented features.
4. **Technology Stack** — grouped by responsibility.
5. **Technical Notes** — links to relevant articles.
6. **Links** — GitHub, demo, and related resources.

The page does not need to reproduce every article. It should summarize the project and direct interested readers to the deeper notes.

### 4.4 Add an architecture diagram

A clear architecture diagram would add more value than another decorative illustration.

Show only components that exist in the implementation. For example, if accurate:

- Client / frontend.
- Rust API (Axum).
- PostgreSQL.
- Redis.
- Background worker.
- RabbitMQ or the actual queue mechanism.
- External services, if relevant.

Show important data flows such as booking creation, background invoice generation, email dispatch, and retry/dead-letter handling. Include a short legend and make the diagram readable on mobile.

Do not draw a microservices architecture merely for appearance if the application is a modular monolith or a smaller service-based system.

### 4.5 Improve the Highlights section

The current highlights are technically meaningful but brief. Turn each into a short explanation with a link to the relevant note.

Example format:

**Distributed rate limiting**

> Implemented a distributed token-bucket limiter using Redis Lua scripts to keep token updates atomic across concurrent requests.

**Reliable background processing**

> Used a transactional outbox pattern and idempotent processing to make background work more reliable.

**Background invoice and email pipeline**

> Reworked PDF generation and email dispatch to reduce worker memory use and avoid unnecessary intermediate encoding.

Use exact figures only when they come from repeatable measurements and the test conditions are documented.

---

## 5. Technical Notes index improvements

The Notes tab is a major strength and should be treated as a technical publication area, not merely a list of links.

### 5.1 Improve the page introduction

The current title and project description are repeated from the Overview tab, leaving little context for the Notes page.

Add a small introduction below the project heading:

> Engineering notes documenting the architecture, implementation decisions, performance work, and trade-offs behind TurfBD.

Display the number of notes only if it is maintained automatically. The screenshot shows 11 notes.

### 5.2 Add search and filtering

As the number of notes grows, add:

- Search by title and summary.
- Filter by topic/tag.
- Optional sort by newest or oldest.
- A clear empty state when no notes match.
- A reset-filters action.

Suggested topic groups:

- Architecture & Design
- Performance & Caching
- Reliability & Background Jobs
- Security & Authentication
- Observability
- Rust & Database Engineering
- Infrastructure & Deployment

Do not overcomplicate the first version. Search and a small set of topic filters are enough.

### 5.3 Improve note cards

The current cards are clean, but long titles and tag rows make the index lengthy.

Each card should contain:

- Title.
- Publication date.
- A concise two-line summary.
- Two to four topic tags.
- Optional reading time, if calculated from the actual article content.
- A clear hover/focus state.

Use consistent card spacing and title line-height. Keep the full title accessible even if the visual card clamps it to a few lines.

Consider a two-column layout on wider screens and a single column on mobile. Do not force two columns at tablet widths if the text becomes cramped.

### 5.4 Add featured notes

Feature two or three notes that demonstrate the strongest engineering work. Based on the supplied titles, possible candidates include:

- Guaranteed Background Jobs: The Transactional Outbox Pattern with RabbitMQ.
- Distributed Token Bucket Rate Limiter with Atomic Redis Lua & Identity Extraction.
- Three-Pillar Observability: Structured Logging, OpenTelemetry Tracing & Prometheus Metrics.

Choose featured posts based on the quality and completeness of the articles, not title length alone.

### 5.5 Link notes to the relevant project features

Add contextual links between the project overview and the technical notes. For example:

- The background job highlight should link to the outbox article.
- The rate-limiting highlight should link to the Redis token-bucket article.
- The observability highlight should link to the OpenTelemetry and Prometheus article.
- The invoice/email pipeline highlight should link to its implementation article.

At the bottom of each article, add “Related notes” and a “Back to TurfBD” link.

---

## 6. Individual technical article improvements

The article screenshot demonstrates detailed, substantive writing. It includes a problem statement, an explanation of the previous approach, a comparison table, implementation details, code examples, and measured results. Preserve this depth.

### 6.1 Article structure

The current article begins with a title and date, then uses numbered sections. That is a good structure.

Standardize all notes around a reusable format:

1. Title and short summary.
2. Publication date and updated date, if applicable.
3. Project breadcrumb.
4. Table of contents for longer articles.
5. Problem / context.
6. Constraints and previous approach.
7. Proposed solution.
8. Implementation details.
9. Code examples.
10. Results and measurements.
11. Trade-offs and limitations.
12. Conclusion.
13. Related notes and repository links.

Not every article needs every section. Do not add empty headings just to follow a template.

### 6.2 Improve article typography

The article content is readable but appears small and dense in the supplied mobile screenshot.

Recommended typography:

- Body text: approximately 16–18px on desktop, 15–17px on mobile.
- Body line-height: approximately 1.65–1.8.
- Main article width: approximately 680–760px on desktop.
- Heading spacing: generous space before each major section.
- Paragraph spacing: consistent and large enough to separate ideas.
- Lists: comfortable line-height and indentation.
- Tables: readable text, horizontal scrolling on narrow screens.

Use a comfortable reading width. Do not stretch long paragraphs across the entire desktop viewport.

### 6.3 Add a table of contents for long notes

For longer articles, provide a small table of contents with anchor links. On desktop it can sit beside the article or above it. On mobile, use a collapsible “On this page” control.

Highlight the current section only if it can be implemented accessibly and reliably. A simple anchor list is preferable to a broken scroll-tracking feature.

### 6.4 Improve code blocks

The dark code blocks provide good contrast against the light article background. Keep the visual contrast, but improve usability:

- Syntax highlighting appropriate to the language.
- A visible language label, such as Rust or TOML.
- A copy button with success feedback.
- Horizontal scrolling rather than wrapping long code lines.
- A sensible maximum height only when a “show more” control is provided.
- Accessible contrast and keyboard focus.
- Line numbers only when they help explain the code.
- Optional line highlighting for important lines.

Make sure code blocks do not overflow the viewport on mobile. The page should never develop horizontal scrolling because of a long code line.

### 6.5 Improve comparison tables

The “Old Stack / New Native Stack / Benefit” table is useful. Keep tables for genuine comparisons, but:

- Give each column enough width.
- Use readable font sizes.
- Align text consistently.
- Provide a horizontal-scroll container on small screens.
- Avoid shrinking table text until it becomes unreadable.
- Explain abbreviations such as SMTP or MIME when the intended audience may not know them.

### 6.6 Make performance claims reproducible

The article includes claims such as worker memory falling from around 520 MB to under 25 MB and generation time dropping from 1.2 seconds to under 8 ms.

These are compelling, but they need context. For each performance claim, explain:

- Hardware or VPS specifications.
- Runtime and build mode.
- Input size and test workload.
- Number of runs or measurement method.
- Whether the result is average, median, peak, or a single observation.
- Whether the comparison used the same conditions.

If the figures are approximate, label them as approximate. Avoid presenting a single local benchmark as a universal production result.

### 6.7 Improve article navigation

The screenshots show the site identity/header appearing over content in long-page captures. This may be an artifact of full-page screenshot capture. Verify the actual browser behavior.

If the header is sticky:

- Give it a stable height.
- Ensure it does not cover anchor-linked headings.
- Add appropriate scroll offset for anchor navigation.
- Keep its background opaque enough for text contrast.
- Avoid adding a second fixed project bar unless necessary.

At the bottom of an article, provide:

- Previous article.
- Next article.
- Related notes.
- Back to TurfBD Notes.
- Back to All Projects.

---

## 7. Navigation and sticky element behavior

The supplied long screenshots appear to show the site header or footer overlapping page content in the middle of the Notes index and article. This could be caused by full-page screenshot capture, but it should be tested in a normal browser viewport.

### Required checks

- Scroll through the Notes index slowly and check whether the header covers a note card.
- Scroll through an article and check whether the header covers text or code.
- Check whether the footer appears only after the content ends.
- Confirm that fixed elements reserve enough space and do not cover interactive controls.
- Test browser zoom at 200%.
- Test a short viewport height as well as a narrow width.

### Recommended behavior

- Use a simple sticky top navigation only if it adds value.
- Avoid a fixed footer.
- Let the footer remain in normal document flow.
- If a sticky header is used, add the correct top scroll margin to anchor targets.
- On mobile, keep navigation compact and provide a clear menu control if needed.

A fixed element should never hide article text, code, buttons, or the last note card.

---

## 8. Responsive design

The supplied screenshots are narrow, so mobile behavior deserves special attention.

### Mobile requirements

- Use a single-column layout for project cards and notes.
- Keep the main content padding consistent, around 20–26px where space allows.
- Avoid tiny metadata and tag text.
- Ensure buttons have comfortable touch targets (roughly 44px high).
- Allow long titles to wrap naturally.
- Keep code blocks within the viewport.
- Make tables horizontally scrollable when necessary.
- Avoid fixed-width content containers.
- Keep the navigation usable at narrow widths.
- Ensure the footer does not overlap the last content item.

### Tablet and desktop requirements

- Use a centered content container with a sensible maximum width.
- Use two columns for notes only when each card remains comfortably readable.
- Use a wider project overview layout where an architecture diagram or product screenshot can sit beside the summary.
- Keep long-form articles narrower than the general page container.
- Avoid excessive empty space on medium-width screens.

Test at a minimum of these viewport widths:

| Device class | Width |
|---|---:|
| Small mobile | 320px |
| Typical mobile | 375px |
| Large mobile | 430px |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1440px |

---

## 9. Design system refinements

Keep the existing color identity and make the design more consistent through a small set of reusable tokens.

### Suggested design direction

- Background: warm off-white.
- Primary text: deep green-charcoal.
- Secondary text: muted gray-green.
- Accent: restrained forest green.
- Borders: subtle neutral gray-green.
- Cards: white or slightly lighter than the page background.
- Code blocks: deep navy/charcoal with accessible syntax colors.

### Spacing and shape

- Use a consistent spacing scale.
- Use one or two card radii, not a different radius on every component.
- Keep borders subtle.
- Use shadows sparingly.
- Increase whitespace between major sections.
- Avoid tiny text for important content.
- Keep tag styles consistent across the homepage, project pages, and articles.

### Motion

Use only subtle interactions:

- Slight card border or background change on hover.
- Underline or color transition for links.
- Small button state transitions.
- No large scroll animations or distracting moving backgrounds.

Respect `prefers-reduced-motion`.

---

## 10. Accessibility and usability

Treat accessibility as part of implementation, not a final cosmetic pass.

- Use semantic `header`, `nav`, `main`, `article`, `section`, and `footer` elements.
- Maintain a logical heading hierarchy.
- Use descriptive link text rather than repeated “Read more”.
- Add meaningful alt text to project screenshots.
- Use empty alt text for purely decorative images.
- Ensure every control is keyboard accessible.
- Provide visible focus states.
- Ensure text and controls meet WCAG contrast requirements.
- Do not rely on color alone to communicate status or categories.
- Label search and filter controls.
- Make tabs keyboard accessible and expose their selected state.
- Add copy-to-clipboard feedback that is announced accessibly.
- Ensure code blocks and tables can be navigated without a mouse.

---

## 11. SEO and sharing

### Homepage

- Use a descriptive page title, for example: `Mohai​minul Hassan Sharukh | Backend & Full-Stack Developer`.
- Write a unique meta description.
- Add a canonical URL.
- Add Open Graph and social preview metadata.
- Use a custom social preview image with the name and developer focus.
- Add a favicon and web app metadata.

### Project page

- Give TurfBD a unique title and description.
- Use a descriptive URL slug.
- Add Open Graph metadata with a project-specific image.
- Include links to the repository and relevant technical notes.

### Technical notes

- Give every article a unique title and meta description.
- Use clean, stable URLs.
- Add canonical URLs.
- Include publication and update dates where appropriate.
- Use structured data only when it accurately represents the page.
- Ensure articles are indexable and are not blocked by accidental robots or noindex settings.
- Generate a sitemap and keep it updated.

---

## 12. Performance and implementation quality

- Use responsive image sizes and modern image formats.
- Lazy-load below-the-fold images.
- Avoid loading large screenshots before they are needed.
- Set image width and height or aspect ratio to prevent layout shift.
- Minimize client-side JavaScript on content-heavy pages.
- Generate article pages statically where the chosen framework supports it.
- Keep code highlighting efficient; avoid loading every language bundle if only a few are used.
- Use caching for static assets.
- Compress and cache fonts appropriately.
- Check Core Web Vitals, especially LCP, CLS, and INP.
- Avoid unnecessary animation libraries.
- Add a custom 404 page and sensible empty states.
- Ensure all external links use safe attributes where applicable.

---

## 13. Content improvements

The technical notes already have specific titles and useful summaries. Make the writing even more valuable by consistently including:

- The problem and why it mattered.
- The constraints.
- The options considered.
- Why the chosen approach was selected.
- A concise implementation example.
- The trade-offs and limitations.
- How the result was tested.
- What you would change next time.

Avoid writing articles that only list tools or paste large code blocks. Explain the engineering decision behind the code.

For security-related articles, avoid exposing secrets, live infrastructure details, private endpoints, credentials, or exploitable configuration details.

For articles about trade-offs, such as the PostgreSQL RLS decision, explain the context and constraints. Do not present a project-specific decision as a universal rule.

---

## 14. Suggested information architecture

A practical final structure:

```text
/
├── Home
├── About
├── Projects
│   ├── /projects/turfbd
│   │   ├── Overview
│   │   ├── Architecture
│   │   └── Notes
│   │       ├── /projects/turfbd/notes/in-process-invoice-email-pipeline
│   │       ├── /projects/turfbd/notes/transactional-outbox
│   │       ├── /projects/turfbd/notes/local-production-vps
│   │       ├── /projects/turfbd/notes/edge-security
│   │       ├── /projects/turfbd/notes/multi-level-caching
│   │       ├── /projects/turfbd/notes/distributed-rate-limiter
│   │       ├── /projects/turfbd/notes/observability
│   │       ├── /projects/turfbd/notes/router-level-rbac
│   │       ├── /projects/turfbd/notes/jwt-revocation
│   │       ├── /projects/turfbd/notes/postgresql-rls-tradeoff
│   │       └── /projects/turfbd/notes/compile-time-sql-verification
│   ├── /projects/chatdistill
│   └── /projects/adaptiveworld2d
├── Blog
├── CV
└── Contact
```

This is a suggested structure, not a requirement to create every route immediately. Keep project-specific notes grouped under their project unless there is a clear reason to make them global blog posts.

---

## 15. Implementation roadmap

### Phase 1 — High impact, low risk

- [ ] Preserve the current color palette and overall visual identity.
- [ ] Improve hero copy and make the primary CTA clear.
- [ ] Replace or supplement the generic hero illustration with a real project visual.
- [ ] Improve homepage project cards with screenshots and concise highlights.
- [ ] Remove misleading proficiency percentages.
- [ ] Improve typography and spacing on mobile.
- [ ] Verify sticky header/footer behavior and eliminate any content overlap.
- [ ] Check every navigation, email, CV, GitHub, and LinkedIn link.

### Phase 2 — Make TurfBD the flagship case study

- [ ] Improve the TurfBD project header and summary.
- [ ] Add a real product screenshot or accurate architecture diagram.
- [ ] Add a project-at-a-glance section.
- [ ] Expand the engineering highlights with links to relevant notes.
- [ ] Group the technology stack by responsibility.
- [ ] Clearly distinguish implemented features from planned features.
- [ ] Add a live demo only if it is genuinely usable.

### Phase 3 — Improve the technical publication experience

- [ ] Add a short introduction to the Notes index.
- [ ] Improve note-card spacing and typography.
- [ ] Add search and topic filters.
- [ ] Feature selected technical notes.
- [ ] Add a table of contents to long articles.
- [ ] Improve code syntax highlighting and copy controls.
- [ ] Make comparison tables responsive.
- [ ] Add related articles and previous/next navigation.
- [ ] Add context and reproducible methodology for performance claims.

### Phase 4 — Quality and discoverability

- [ ] Test all target viewport widths.
- [ ] Test keyboard navigation and visible focus.
- [ ] Check color contrast and semantic HTML.
- [ ] Add page-specific metadata and social previews.
- [ ] Generate sitemap and robots configuration.
- [ ] Optimize images, fonts, and code highlighting.
- [ ] Measure Core Web Vitals.
- [ ] Add 404 and empty states.
- [ ] Test browser zoom and reduced-motion preferences.

---

## 16. Acceptance checklist

The redesign should not be considered complete until:

- [ ] A first-time visitor can understand the developer focus within a few seconds.
- [ ] TurfBD is clearly the flagship project.
- [ ] A visitor can understand what TurfBD does without reading a technical article.
- [ ] The project page links to relevant technical evidence.
- [ ] The Notes index is searchable or otherwise easy to navigate as it grows.
- [ ] Long articles are comfortable to read on mobile and desktop.
- [ ] Code blocks and tables do not break the mobile layout.
- [ ] Sticky navigation does not cover content or anchor headings.
- [ ] The footer appears after the content and never overlays it.
- [ ] Every visible CTA and social link works.
- [ ] No unsupported performance, production, or scale claims are presented as facts.
- [ ] The site remains fast, accessible, and visually consistent.

---

## Final direction

Do not rebuild the site into a flashy template. Keep the calm off-white and dark-green identity, but make the content more substantial and the hierarchy clearer.

The homepage should quickly establish who you are. The TurfBD page should prove what you can build. The technical notes should demonstrate how you think, investigate problems, make trade-offs, and validate engineering decisions.

**The strongest version of this portfolio is an engineering portfolio supported by real project evidence and technical writing — not just a résumé with a list of technologies.**
