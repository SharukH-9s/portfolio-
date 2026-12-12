(() => {
  'use strict';

  const {
    el,
    safeUrl,
    safeImageUrl,
    externalLink,
    renderPostCard,
    renderMarkdownInto,
    setMessage,
    setLoading,
    setPageMeta,
    getProject,
    getNotes,
  } = window.Content;

  const root = document.getElementById('project-root');
  const TABS = ['overview', 'notes'];
  const TOPICS = [
    { label: 'Architecture & Design', match: /architecture|system-design|outbox-pattern|distributed-systems|microservices/ },
    { label: 'Performance & Caching', match: /performance|caching|redis|rate-limiting|moka/ },
    { label: 'Reliability & Background Jobs', match: /rabbitmq|outbox|worker|email|idempotency|jobs/ },
    { label: 'Security & Authentication', match: /security|jwt|authentication|rbac|waf|ddos/ },
    { label: 'Observability', match: /observability|opentelemetry|prometheus|tracing|metrics/ },
    { label: 'Rust & Database Engineering', match: /rust|postgresql|sqlx|database|rls/ },
    { label: 'Infrastructure & Deployment', match: /infrastructure|devops|docker|cicd|caddy|vps|deployment/ },
  ];

  function showNotFound() {
    setPageMeta('Project not found');
    setMessage(
      root,
      'Sorry, that project does not exist.',
      el('a', { class: 'btn btn-primary', href: 'index.html#projects', text: 'See all projects' })
    );
  }

  function showError() {
    const retry = el('button', { class: 'btn', type: 'button', text: 'Try again' });
    retry.addEventListener('click', load);
    setMessage(root, 'Sorry, this project could not be loaded.', retry);
  }

  function section(title, ...nodes) {
    return el('section', { class: 'detail-section' }, el('h2', { text: title }), ...nodes);
  }

  function buildGallery(project) {
    const screenshots = (Array.isArray(project.screenshots) ? project.screenshots : [])
      .map((image) => ({ ...image, src: safeImageUrl(image.src) }))
      .filter((image) => image.src);
    if (!screenshots.length) return null;

    const gallery = el('div', { class: 'project-gallery' });
    screenshots.forEach((image) => {
      const picture = el('img', {
        src: image.src,
        alt: image.alt || `${project.title} screenshot`,
        loading: 'lazy',
        decoding: 'async',
      });
      const figure = el('figure', { class: 'project-figure' }, picture);
      if (image.caption) figure.append(el('figcaption', { text: image.caption }));
      gallery.append(figure);
    });
    return gallery;
  }

  function buildAtGlance(project) {
    const facts = el('dl', { class: 'project-facts' });
    const add = (label, value) => facts.append(el('div', {}, el('dt', { text: label }), el('dd', {}, value)));
    if (project.summary) add('Project', el('span', { text: project.summary }));

    const tags = Array.isArray(project.tags) ? project.tags : [];
    const groups = [
      ['Backend & frontend', /rust|axum|react|typescript|javascript|c#|python/i],
      ['Data & caching', /postgres|sqlx|redis|valkey|database/i],
      ['Messaging', /rabbitmq|kafka|nats/i],
      ['Delivery & infrastructure', /docker|github actions|caddy|nginx|ci\/cd/i],
    ];
    groups.forEach(([label, matcher]) => {
      const values = tags.filter((tag) => matcher.test(tag));
      if (values.length) add(label, el('span', { text: values.join(' · ') }));
    });

    const github = safeUrl(project.github_url);
    const demo = safeUrl(project.demo_url);
    if (github) add('Repository', externalLink(github, 'Inspect the source'));
    if (demo) add('Demo', externalLink(demo, 'Open the live demo'));
    return section('Project at a glance', facts);
  }

  function findRelatedNote(highlight, notes) {
    const text = highlight.toLowerCase();
    const patterns = [
      [/profile|markdown|pdf|distillation/, /profile|export|pdf|markdown/],
      [/privacy|diagnostic|skeleton|github report/, /privacy|diagnostic|skeleton/],
      [/chatgpt|gemini|extract|shadow dom|virtual scroll|normalize|validation/, /extraction|extractor|cascade/],
      [/rate limit|token bucket|redis lua/, /rate.?limiter|token.?bucket/],
      [/outbox|background job|idempotenc/, /outbox|background.?job/],
      [/invoice|email|pdf/, /invoice|email|typst|lettre/],
      [/observability|tracing|metrics/, /observability|tracing|prometheus/],
      [/cache|stampede/, /cache|redis/],
      [/rbac|role-based/, /rbac|role/],
      [/jwt|revocation|session/, /jwt|revocation/],
    ];
    const rule = patterns.find(([highlightPattern]) => highlightPattern.test(text));
    return rule ? notes.find((note) => rule[1].test(`${note.id} ${note.title}`)) : null;
  }

  function buildHighlights(project, notes) {
    const highlights = Array.isArray(project.highlights) ? project.highlights : [];
    if (!highlights.length) return null;
    const list = el('ul', { class: 'highlight-list' });
    highlights.forEach((text) => {
      const item = el('li', {}, el('p', { text: String(text) }));
      const note = findRelatedNote(String(text), notes);
      if (note) {
        item.append(el('a', {
          class: 'highlight-link',
          href: `post.html?source=project&project=${encodeURIComponent(project.id)}&id=${encodeURIComponent(note.id)}`,
          text: `Read: ${note.title}`,
        }));
      }
      list.append(item);
    });
    return section('Engineering highlights', list);
  }

  function parseArchitectureDiagram(source) {
    return String(source || '').split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => line.split(/\s*->\s*/).map((node) => node.trim()))
      .filter((nodes) => nodes.length >= 2 && nodes.every(Boolean));
  }

  function buildArchitecture(project) {
    const flows = parseArchitectureDiagram(project.architecture_diagram);
    if (!flows.length) return null;

    const diagram = el('figure', { class: 'architecture-figure' });
    const routes = el('div', { class: 'architecture-diagram', 'aria-label': `${project.title} architecture diagram` });
    flows.forEach((nodes, index) => {
      const route = el('div', { class: 'architecture-route', role: 'group', 'aria-label': `Architecture flow ${index + 1}` });
      nodes.forEach((name, nodeIndex) => {
        if (nodeIndex) route.append(el('span', { class: 'architecture-arrow', 'aria-hidden': 'true', text: '→' }));
        route.append(el('div', { class: 'architecture-node' }, el('strong', { text: name })));
      });
      routes.append(route);
    });
    diagram.append(routes);
    if (project.architecture_caption) diagram.append(el('figcaption', { text: project.architecture_caption }));
    return section('Architecture', diagram);
  }

  function topicFor(note) {
    const tags = (Array.isArray(note.tags) ? note.tags : []).join(' ').toLowerCase();
    const matches = TOPICS.filter((topic) => topic.match.test(tags)).map((topic) => topic.label);
    return matches.length ? matches : ['Other'];
  }

  function buildNotes(project, notes) {
    const panel = el('section', { id: 'panel-notes', class: 'panel', role: 'tabpanel', tabindex: '0', 'aria-labelledby': 'tab-notes' });
    const intro = el('header', { class: 'notes-intro' },
      el('h2', { id: 'notes-title', text: 'Engineering notes' }),
      el('p', { text: 'Implementation decisions, architecture, performance work, and trade-offs behind this project.' })
    );
    panel.append(intro);
    if (!notes.length) {
      panel.append(el('div', { class: 'state-box' }, el('p', { text: 'No notes for this project yet.' })));
      return panel;
    }

    const controls = el('div', { class: 'note-controls', role: 'search' });
    const search = el('input', { type: 'search', id: 'note-search', placeholder: 'Search titles, summaries, and tags', autocomplete: 'off' });
    const topic = el('select', { id: 'note-topic' }, el('option', { value: '', text: 'All topics' }));
    TOPICS.forEach(({ label }) => topic.append(el('option', { value: label, text: label })));
    topic.append(el('option', { value: 'Other', text: 'Other' }));
    const reset = el('button', { class: 'btn', type: 'button', text: 'Reset filters' });
    controls.append(el('label', { class: 'note-search-field' }, el('span', { text: 'Search notes' }), search),
      el('label', {}, el('span', { text: 'Filter by topic' }), topic), reset);

    const resultText = el('p', { class: 'meta', role: 'status', 'aria-live': 'polite' });
    const list = el('div', { class: 'post-list note-grid' });
    const featured = notes.filter((note) => note.featured === true);
    const featuredSection = featured.length
      ? section('Featured notes', el('div', { class: 'post-list featured-note-grid' }, ...featured.map((note) => renderPostCard(note,
          `post.html?source=project&project=${encodeURIComponent(project.id)}&id=${encodeURIComponent(note.id)}`))))
      : null;

    function update() {
      const query = search.value.trim().toLowerCase();
      const selectedTopic = topic.value;
      const matches = notes.filter((note) => {
        const searchable = `${note.title} ${note.summary} ${(note.tags || []).join(' ')}`.toLowerCase();
        return (!query || searchable.includes(query)) && (!selectedTopic || topicFor(note).includes(selectedTopic));
      });
      list.replaceChildren(...matches.map((note) => renderPostCard(note,
        `post.html?source=project&project=${encodeURIComponent(project.id)}&id=${encodeURIComponent(note.id)}`)));
      resultText.textContent = `${matches.length} ${matches.length === 1 ? 'note' : 'notes'}`;
      if (!matches.length) list.append(el('div', { class: 'state-box note-empty' },
        el('p', { text: 'No notes match these filters.' }), buttonReset()));
    }
    function buttonReset() {
      const button = el('button', { class: 'btn', type: 'button', text: 'Clear filters' });
      button.addEventListener('click', () => { search.value = ''; topic.value = ''; update(); search.focus(); });
      return button;
    }
    search.addEventListener('input', update);
    topic.addEventListener('change', update);
    reset.addEventListener('click', () => { search.value = ''; topic.value = ''; update(); search.focus(); });
    update();
    panel.append(controls, resultText);
    if (featuredSection) panel.append(featuredSection);
    panel.append(section('All notes', list));
    return panel;
  }

  function buildOverview(project, notes) {
    const panel = el('section', { id: 'panel-overview', class: 'panel', role: 'tabpanel', tabindex: '0', 'aria-labelledby': 'tab-overview' });
    const prose = el('div', { class: 'prose project-overview-copy' });
    renderMarkdownInto(prose, project.description || project.summary || '');
    panel.append(el('h2', { id: 'overview-title', class: 'visually-hidden', text: 'Overview' }), prose);

    const gallery = buildGallery(project);
    if (gallery) panel.append(section('Product screenshots', gallery));
    panel.append(buildAtGlance(project));

    const architecture = buildArchitecture(project);
    if (architecture) panel.append(architecture);
    const highlights = buildHighlights(project, notes);
    if (highlights) panel.append(highlights);

    const tags = Array.isArray(project.tags) ? project.tags : [];
    if (tags.length) {
      const list = el('ul', { class: 'pills', 'aria-label': 'Technology stack' });
      tags.forEach((tag) => list.append(el('li', { class: 'pill', text: String(tag) })));
      panel.append(section('Technology stack', list));
    }
    return panel;
  }

  function render(project, notes) {
    const cover = Array.isArray(project.screenshots) ? project.screenshots[0] : null;
    setPageMeta(project.title, project.summary, cover ? safeImageUrl(cover.src) : '');

    const header = el('header', { class: 'page-header project-page-header' },
      el('nav', { class: 'breadcrumbs', 'aria-label': 'Breadcrumb' },
        el('a', { href: 'index.html#projects', text: 'All projects' }),
        el('span', { 'aria-hidden': 'true', text: '/' }),
        el('span', { 'aria-current': 'page', text: project.title })
      ),
      el('p', { class: 'eyebrow', text: project.featured ? 'Featured case study' : 'Project' }),
      el('h1', { text: project.title })
    );
    if (project.summary) header.append(el('p', { class: 'lead', text: project.summary }));

    const github = safeUrl(project.github_url);
    const demo = safeUrl(project.demo_url);
    if (github || demo) {
      const links = el('div', { class: 'detail-links' });
      if (github) links.append(externalLink(github, 'GitHub'));
      if (demo) links.append(externalLink(demo, 'Live Demo'));
      header.append(links);
    }

    const tabs = el('nav', { class: 'tabs', 'aria-label': 'Project sections', role: 'tablist' });
    const overviewTab = el('a', { class: 'tab', href: '#overview', role: 'tab', id: 'tab-overview', 'aria-controls': 'panel-overview', 'data-tab': 'overview', text: 'Overview' });
    const notesTab = el('a', { class: 'tab', href: '#notes', role: 'tab', id: 'tab-notes', 'aria-controls': 'panel-notes', 'data-tab': 'notes' },
      `Technical notes (${notes.length})`);
    tabs.append(overviewTab, notesTab);

    const panels = {
      overview: buildOverview(project, notes),
      notes: buildNotes(project, notes),
    };

    root.replaceChildren(header, tabs, panels.overview, panels.notes);
    root.setAttribute('aria-busy', 'false');

    function showTab() {
      const requested = window.location.hash.replace('#', '');
      const active = TABS.includes(requested) ? requested : 'overview';
      TABS.forEach((name) => {
        panels[name].hidden = name !== active;
      });
      [[overviewTab, 'overview'], [notesTab, 'notes']].forEach(([tab, name]) => {
        tab.setAttribute('aria-selected', String(name === active));
        tab.setAttribute('tabindex', name === active ? '0' : '-1');
        if (name === active) tab.setAttribute('aria-current', 'page');
        else tab.removeAttribute('aria-current');
      });
    }

    tabs.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? overviewTab : event.key === 'End' ? notesTab
        : event.key === 'ArrowRight' ? (event.target === overviewTab ? notesTab : overviewTab)
          : (event.target === notesTab ? overviewTab : notesTab);
      next.focus();
      next.click();
    });
    window.addEventListener('hashchange', showTab);
    showTab();
  }

  async function load() {
    const id = new URLSearchParams(window.location.search).get('id');
    if (!id) {
      showNotFound();
      return;
    }

    setLoading(root, 'Loading project…');
    try {
      const project = await getProject(id);
      if (!project) {
        showNotFound();
        return;
      }
      const notes = await getNotes(project.id);
      render(project, notes);
    } catch (error) {
      console.error('Failed to load project:', error);
      showError();
    }
  }

  load();
})();
